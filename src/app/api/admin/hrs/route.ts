import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient, getSupabaseAdminClient } from '@/lib/supabase';
import { createHR } from '@/lib/auth';

// GET /api/admin/hrs — returns all HR profiles (admin only)
export async function GET() {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Not authenticated.' }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role_id')
      .eq('id', user.id)
      .single();

    if (!profile || profile.role_id !== 1) {
      return NextResponse.json({ success: false, error: 'Forbidden.' }, { status: 403 });
    }

    const adminClient = getSupabaseAdminClient();
    const { data: hrs, error } = await adminClient
      .from('profiles')
      .select('id, username, full_name, email, phone, avatar_url, role_id, is_active, created_at, updated_at')
      .eq('role_id', 2)
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data: hrs });
  } catch (err) {
    console.error('GET /api/admin/hrs error:', err);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}

// POST /api/admin/hrs — create a new HR account (admin only)
export async function POST(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Not authenticated.' }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role_id')
      .eq('id', user.id)
      .single();

    if (!profile || profile.role_id !== 1) {
      return NextResponse.json({ success: false, error: 'Forbidden.' }, { status: 403 });
    }

    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid or missing JSON body.' }, { status: 400 });
    }
    const result = await createHR((body as unknown) as Parameters<typeof createHR>[0]);

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: result.data, message: result.message }, { status: 201 });
  } catch (err) {
    console.error('POST /api/admin/hrs error:', err);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}
