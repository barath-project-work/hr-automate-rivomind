import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase';

// GET /api/hr/applicants — list applicants for logged-in HR
// Query params: ?status=pending|on_hold|... ?page=1 ?limit=25 ?search=name
export async function GET(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Not authenticated.' }, { status: 401 });
    }

    const { searchParams } = request.nextUrl;
    const status    = searchParams.get('status');
    const search    = searchParams.get('search');
    const page      = parseInt(searchParams.get('page') ?? '1', 10);
    const limit     = Math.min(parseInt(searchParams.get('limit') ?? '25', 10), 100);
    const offset    = (page - 1) * limit;

    // Build query — RLS ensures hr_id = auth.uid()
    let query = supabase
      .from('applicants')
      .select(
        'id, hr_id, full_name, email, phone, resume_url, status, interview_date, interview_time, meet_link, notes, created_at, updated_at',
        { count: 'exact' }
      )
      .eq('hr_id', user.id)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (status && status !== 'all') {
      query = query.eq('status', status);
    }

    if (search) {
      query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`);
    }

    const { data, count, error } = await query;

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const totalPages = Math.ceil((count ?? 0) / limit);

    return NextResponse.json({
      success: true,
      data,
      total: count ?? 0,
      page,
      pageSize: limit,
      totalPages,
    });
  } catch (err) {
    console.error('GET /api/hr/applicants error:', err);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}

// POST /api/hr/applicants — create a new applicant for the logged-in HR
// Body: { full_name, email, phone, resume_url? }
export async function POST(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Not authenticated.' }, { status: 401 });
    }

    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid or missing JSON body.' }, { status: 400 });
    }

    const { full_name, email, phone, resume_url } = body as {
      full_name?: string;
      email?: string;
      phone?: string;
      resume_url?: string;
    };

    if (!full_name?.trim()) {
      return NextResponse.json({ success: false, error: 'full_name is required.' }, { status: 400 });
    }
    if (!email?.trim()) {
      return NextResponse.json({ success: false, error: 'email is required.' }, { status: 400 });
    }
    if (!phone?.trim()) {
      return NextResponse.json({ success: false, error: 'phone is required.' }, { status: 400 });
    }

    const { data: applicant, error: insertError } = await supabase
      .from('applicants')
      .insert({
        hr_id:      user.id,
        full_name:  full_name.trim(),
        email:      email.trim().toLowerCase(),
        phone:      phone.trim(),
        resume_url: resume_url?.trim() || null,
        status:     'pending',
      })
      .select('id, hr_id, full_name, email, phone, resume_url, status, created_at, updated_at')
      .single();

    if (insertError) {
      // Friendly duplicate email message
      if (insertError.message.includes('unique') || insertError.message.includes('duplicate')) {
        return NextResponse.json(
          { success: false, error: 'An applicant with this email already exists.' },
          { status: 409 }
        );
      }
      return NextResponse.json({ success: false, error: insertError.message }, { status: 500 });
    }

    // Log initial status history entry
    await supabase.from('status_history').insert({
      applicant_id: applicant.id,
      old_status:   null,
      new_status:   'pending',
      changed_by:   user.id,
      notes:        'Applicant created',
    });

    return NextResponse.json(
      { success: true, data: applicant, message: 'Applicant created successfully.' },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/hr/applicants error:', err);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}
