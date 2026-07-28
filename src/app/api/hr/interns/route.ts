import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase';

// GET /api/hr/interns — active & onboarding interns
export async function GET() {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Not authenticated.' }, { status: 401 });
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'http://localhost:3000');

    const { data: applicants, error } = await supabase
      .from('applicants')
      .select(`
        id, full_name, email, phone, status, resume_url, notes, updated_at, created_at,
        workspaces(folder_url, sheet_url, created_at),
        upload_tokens(token, created_at),
        documents(id, status)
      `)
      .eq('hr_id', user.id)
      .in('status', ['selected', 'document_collection', 'documents_received', 'documents_verified', 'workspace_created'])
      .order('updated_at', { ascending: false });

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const interns = (applicants ?? []).map((a) => {
      const workspace = Array.isArray(a.workspaces) ? a.workspaces[0] : a.workspaces;
      const tokens = Array.isArray(a.upload_tokens) ? a.upload_tokens : (a.upload_tokens ? [a.upload_tokens] : []);
      const latestToken = tokens.length > 0 ? tokens[tokens.length - 1]?.token : null;

      const docs = Array.isArray(a.documents) ? a.documents : [];
      const verifiedDocsCount = docs.filter((d: { status: string }) => d.status === 'verified').length;
      const totalDocsCount = docs.length;

      return {
        id:                   a.id,
        name:                 a.full_name,
        email:                a.email,
        phone:                a.phone ?? null,
        status:               a.status,
        resume_url:           a.resume_url ?? null,
        notes:                a.notes ?? null,
        joined_date:          a.updated_at,
        workspace_url:        (workspace as { folder_url?: string } | null)?.folder_url ?? null,
        tracker_url:          (workspace as { sheet_url?: string } | null)?.sheet_url ?? null,
        workspace_created_at: (workspace as { created_at?: string } | null)?.created_at ?? null,
        upload_url:           latestToken ? `${baseUrl}/upload/${latestToken}` : null,
        docs_summary:         { verified: verifiedDocsCount, total: totalDocsCount },
      };
    });

    return NextResponse.json({ success: true, data: interns });
  } catch (err) {
    console.error('GET /api/hr/interns error:', err);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}


