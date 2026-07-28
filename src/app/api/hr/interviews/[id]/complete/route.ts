import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient, getSupabaseAdminClient } from '@/lib/supabase';
import type { ApplicantStatus } from '@/lib/types';

// POST /api/hr/interviews/[id]/complete — mark interview as completed with outcome decision (approve, reject, hold)
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Not authenticated.' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const decision: 'approve' | 'reject' | 'hold' | undefined = body.decision;
    const notes: string | undefined = body.notes;

    // Fetch the interview to get applicant_id
    const { data: interview } = await supabase
      .from('interviews')
      .select('applicant_id, status')
      .eq('id', id)
      .eq('hr_id', user.id)
      .single();

    if (!interview) {
      return NextResponse.json({ success: false, error: 'Interview not found.' }, { status: 404 });
    }

    if (interview.status === 'completed') {
      return NextResponse.json({ success: false, error: 'Interview is already marked as completed.' }, { status: 400 });
    }

    // Update interview status to completed
    const { error: interviewError } = await supabase
      .from('interviews')
      .update({ status: 'completed', completed_at: new Date().toISOString() })
      .eq('id', id)
      .eq('hr_id', user.id);

    if (interviewError) {
      return NextResponse.json({ success: false, error: interviewError.message }, { status: 500 });
    }

    // Fetch current applicant status
    const { data: applicant } = await supabase
      .from('applicants')
      .select('status, full_name')
      .eq('id', interview.applicant_id)
      .single();

    let newApplicantStatus: ApplicantStatus = 'interview_completed';
    let responseMessage = 'Interview marked as completed.';
    let uploadUrl: string | null = null;

    if (decision === 'approve') {
      newApplicantStatus = 'selected';
      responseMessage = `${applicant?.full_name ?? 'Candidate'} approved and added to Interns!`;

      // Generate upload token for document submission
      const adminClient = getSupabaseAdminClient();
      const { data: tokenData, error: tokenError } = await adminClient
        .from('upload_tokens')
        .insert({ applicant_id: interview.applicant_id })
        .select('token')
        .single();

      if (!tokenError && tokenData) {
        const baseUrl =
          process.env.NEXT_PUBLIC_SITE_URL ??
          (process.env.VERCEL_URL
            ? `https://${process.env.VERCEL_URL}`
            : 'http://localhost:3000');
        uploadUrl = `${baseUrl}/upload/${tokenData.token}`;
      }
    } else if (decision === 'reject') {
      newApplicantStatus = 'rejected';
      responseMessage = `${applicant?.full_name ?? 'Candidate'} rejected post-interview.`;
    } else if (decision === 'hold') {
      newApplicantStatus = 'on_hold';
      responseMessage = `${applicant?.full_name ?? 'Candidate'} placed on hold.`;
    }

    // Update applicant status and optional notes
    await supabase
      .from('applicants')
      .update({
        status: newApplicantStatus,
        notes: notes ?? null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', interview.applicant_id)
      .eq('hr_id', user.id);

    // Log status history
    await supabase.from('status_history').insert({
      applicant_id: interview.applicant_id,
      old_status: applicant?.status ?? 'interview_scheduled',
      new_status: newApplicantStatus,
      changed_by: user.id,
      notes: notes ?? (decision ? `Interview completed with outcome: ${decision}` : 'Interview marked as completed'),
    });

    return NextResponse.json({
      success: true,
      message: responseMessage,
      data: {
        applicantStatus: newApplicantStatus,
        uploadUrl,
      },
    });
  } catch (err) {
    console.error('POST /api/hr/interviews/[id]/complete error:', err);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}

