import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase';

// GET /api/hr/interviews — list interviews for logged-in HR
// Query params: ?status=scheduled|completed|cancelled|all
export async function GET(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Not authenticated.' }, { status: 401 });
    }

    const { searchParams } = request.nextUrl;
    const status = searchParams.get('status') ?? 'scheduled';

    // Auto-sync/backfill applicants with status 'interview_scheduled' missing from interviews table
    const { data: scheduledApplicants } = await supabase
      .from('applicants')
      .select('id, hr_id, interview_date, interview_time, meet_link')
      .eq('hr_id', user.id)
      .eq('status', 'interview_scheduled');

    if (scheduledApplicants && scheduledApplicants.length > 0) {
      for (const app of scheduledApplicants) {
        const { data: existingInterview } = await supabase
          .from('interviews')
          .select('id')
          .eq('applicant_id', app.id)
          .maybeSingle();

        if (!existingInterview && app.interview_date) {
          const meetLink = app.meet_link || `https://meet.google.com/placeholder-${app.id.slice(0, 8)}`;
          await supabase.from('interviews').insert({
            applicant_id: app.id,
            hr_id: user.id,
            interview_date: app.interview_date,
            interview_time: app.interview_time || '10:00',
            meet_link: meetLink,
            status: 'scheduled',
          });
        }
      }
    }

    let query = supabase
      .from('interviews')
      .select(`
        *,
        applicants(full_name, email, phone)
      `)
      .eq('hr_id', user.id)
      .order('interview_date', { ascending: true })
      .order('interview_time', { ascending: true });

    if (status !== 'all') {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    // Flatten the join for easier consumption
    const interviews = (data ?? []).map((i) => ({
      ...i,
      applicant_name:  (i.applicants as { full_name?: string } | null)?.full_name ?? 'Unknown',
      applicant_email: (i.applicants as { email?: string } | null)?.email ?? '',
      applicant_phone: (i.applicants as { phone?: string } | null)?.phone ?? '',
    }));

    return NextResponse.json({ success: true, data: interviews });
  } catch (err) {
    console.error('GET /api/hr/interviews error:', err);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}
