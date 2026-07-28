import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase';

// POST /api/hr/interns/[id]/workspace — setup or update workspace for an intern
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Not authenticated.' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    let { folder_url, sheet_url } = body;

    // Verify applicant belongs to logged-in HR
    const { data: applicant } = await supabase
      .from('applicants')
      .select('id, full_name, status')
      .eq('id', id)
      .eq('hr_id', user.id)
      .single();

    if (!applicant) {
      return NextResponse.json({ success: false, error: 'Intern not found.' }, { status: 404 });
    }

    // Default workspace URLs if not provided
    if (!folder_url || !folder_url.trim()) {
      folder_url = `https://drive.google.com/drive/folders/intern-${id.slice(0, 8)}`;
    }

    if (!sheet_url || !sheet_url.trim()) {
      sheet_url = `https://docs.google.com/spreadsheets/d/intern-tracker-${id.slice(0, 8)}`;
    }

    const folder_id = `folder-${id.slice(0, 8)}`;
    const sheet_id  = `sheet-${id.slice(0, 8)}`;

    // Upsert workspace record
    const { error: wsError } = await supabase
      .from('workspaces')
      .upsert(
        {
          applicant_id: id,
          folder_id,
          folder_url,
          sheet_id,
          sheet_url,
          created_by: user.id,
        },
        { onConflict: 'applicant_id' }
      );

    if (wsError) {
      return NextResponse.json({ success: false, error: wsError.message }, { status: 500 });
    }

    // Update applicant status to workspace_created
    await supabase
      .from('applicants')
      .update({
        status: 'workspace_created',
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .eq('hr_id', user.id);

    // Log status history
    await supabase.from('status_history').insert({
      applicant_id: id,
      old_status: applicant.status,
      new_status: 'workspace_created',
      changed_by: user.id,
      notes: 'Workspace created & folder links assigned.',
    });

    // Create notification
    await supabase.from('notifications').insert({
      user_id: user.id,
      notification_type: 'workspace_created',
      title: 'Workspace Created',
      message: `Workspace created for ${applicant.full_name}.`,
      link: `/hr/interns`,
    });

    return NextResponse.json({
      success: true,
      message: `Workspace created successfully for ${applicant.full_name}!`,
      data: { folder_url, sheet_url },
    });
  } catch (err) {
    console.error('POST /api/hr/interns/[id]/workspace error:', err);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}
