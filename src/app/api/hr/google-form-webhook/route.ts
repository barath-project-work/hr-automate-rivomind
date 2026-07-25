import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdminClient } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);

    if (!body) {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON payload.' },
        { status: 400 }
      );
    }

    // Extract fields with multiple alias support
    const full_name = body.full_name || body.name || body.applicant_name || body.candidateName || '';
    const email = body.email || body.email_address || body.candidateEmail || '';
    const phone = body.phone || body.mobile || body.contact || body.candidatePhone || '';
    const resume_url = body.resume_url || body.resume || body.cv || body.candidateResumeUrl || null;
    const additional_data = body.form_data || body.answers || body.data || null;

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid candidate email address.' },
        { status: 400 }
      );
    }

    if (!full_name || !full_name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Missing candidate full name.' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdminClient();

    // Determine target HR ID
    let hrId = body.hr_id;
    if (!hrId) {
      const { data: hrUser } = await supabase
        .from('profiles')
        .select('id')
        .eq('role_id', 2) // HR role
        .eq('is_active', true)
        .limit(1)
        .maybeSingle();

      hrId = hrUser?.id;
    }

    if (!hrId) {
      return NextResponse.json(
        { success: false, error: 'No active HR account found to assign candidate.' },
        { status: 500 }
      );
    }

    // Check existing candidate by email
    const { data: existing } = await supabase
      .from('applicants')
      .select('id, full_name, status')
      .eq('email', email.trim().toLowerCase())
      .maybeSingle();

    let applicantId = existing?.id;
    let isNew = false;

    if (existing) {
      // Update existing record with fresh information
      await supabase
        .from('applicants')
        .update({
          full_name: full_name.trim(),
          phone: phone ? phone.trim() : undefined,
          resume_url: resume_url ? resume_url.trim() : undefined,
          additional_data: additional_data ? { responses: additional_data } : undefined,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id);
    } else {
      // Insert brand new candidate
      const { data: inserted, error: insertError } = await supabase
        .from('applicants')
        .insert({
          hr_id: hrId,
          full_name: full_name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          resume_url: resume_url ? resume_url.trim() : null,
          additional_data: additional_data ? { responses: additional_data } : null,
          status: 'pending',
        })
        .select('id')
        .single();

      if (insertError) {
        console.error('Failed to insert applicant from Google Form:', insertError);
        return NextResponse.json(
          { success: false, error: insertError.message },
          { status: 500 }
        );
      }

      applicantId = inserted.id;
      isNew = true;
    }

    // Trigger in-app notification for HR team
    await supabase.from('notifications').insert({
      user_id: hrId,
      notification_type: 'applicant_registered',
      title: '📋 New Google Form Application',
      message: `${full_name} submitted an application via Google Form (${email}).`,
      link: `/hr/applicants/${applicantId}`,
    });

    return NextResponse.json({
      success: true,
      action: isNew ? 'created' : 'updated',
      applicant_id: applicantId,
      message: `Candidate application ${isNew ? 'received and created' : 'updated'} successfully.`,
    });
  } catch (err: unknown) {
    console.error('Google Form Webhook Error:', err);
    const msg = err instanceof Error ? err.message : 'Internal Server Error';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
