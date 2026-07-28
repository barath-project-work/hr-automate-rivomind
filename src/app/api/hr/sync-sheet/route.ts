import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient, getSupabaseAdminClient } from '@/lib/supabase';
import {
  buildGoogleSheetCSVUrl,
  parseCSV,
  detectColumnMapping,
  syncSheetRowsToDatabase,
  ColumnMapping,
} from '@/lib/google-sync';

export async function POST(req: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    const body = await req.json().catch(() => ({}));
    const { sheetUrl, rawCsv, columnMapping, hrId: passedHrId } = body;

    // Determine HR user ID
    let hrId = passedHrId;
    if (!hrId && user?.id) {
      hrId = user.id;
    }

    if (!hrId) {
      // Fallback: search for active HR profile if no explicit session
      const adminDb = getSupabaseAdminClient();
      const { data: defaultHr } = await adminDb
        .from('profiles')
        .select('id')
        .eq('role_id', 2)
        .limit(1)
        .maybeSingle();

      if (defaultHr) {
        hrId = defaultHr.id;
      } else {
        return NextResponse.json(
          { success: false, error: 'Unauthorized: Valid HR session or user ID is required.' },
          { status: 401 }
        );
      }
    }

    let csvText = rawCsv || '';

    if (!csvText && sheetUrl) {
      const csvExportUrl = buildGoogleSheetCSVUrl(sheetUrl);
      const res = await fetch(csvExportUrl, {
        headers: {
          'User-Agent': 'Rivomind-HR-Automation/1.0',
        },
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            success: false,
            error: `Failed to fetch Google Sheet (Status ${res.status}). Please check that the Google Sheet link sharing is set to 'Anyone with the link can view'.`,
          },
          { status: 400 }
        );
      }

      csvText = await res.text();

      // Check if Google returned an HTML login redirect page instead of CSV
      const trimmed = csvText.trim().toLowerCase();
      if (trimmed.startsWith('<!doctype') || trimmed.startsWith('<html') || res.headers.get('content-type')?.includes('text/html')) {
        return NextResponse.json(
          {
            success: false,
            error: "Google Sheet access denied. The sheet link returned an HTML sign-in page. Please set access permissions to 'Anyone with the link can view' in Google Sheets.",
          },
          { status: 403 }
        );
      }
    }

    if (!csvText || !csvText.trim()) {
      return NextResponse.json(
        { success: false, error: 'No Google Sheet URL or CSV content provided.' },
        { status: 400 }
      );
    }

    const rows = parseCSV(csvText);

    if (rows.length < 2) {
      return NextResponse.json(
        { success: false, error: 'The Google Sheet appears empty or has no data rows.' },
        { status: 400 }
      );
    }

    const headers = rows[0];
    const mapping: ColumnMapping = columnMapping || detectColumnMapping(headers);

    if (!mapping.full_name || !mapping.email) {
      return NextResponse.json(
        {
          success: false,
          error: 'Required columns (Full Name and Email) could not be mapped automatically from sheet headers.',
          headers,
          detectedMapping: mapping,
        },
        { status: 422 }
      );
    }

    const result = await syncSheetRowsToDatabase(hrId, rows, mapping);

    // Create system notification for HR
    const adminDb = getSupabaseAdminClient();
    await adminDb.from('notifications').insert({
      user_id: hrId,
      notification_type: 'system',
      title: '📊 Google Sheet Synced',
      message: `Synced ${result.insertedCount} new applicant(s) and updated ${result.updatedCount} candidate record(s) from Google Sheet.`,
    });

    return NextResponse.json({
      message: `Sync completed: ${result.insertedCount} inserted, ${result.updatedCount} updated, ${result.skippedCount} skipped.`,
      headers,
      mapping,
      ...result,
    });
  } catch (err: unknown) {
    console.error('Google Sheet sync error:', err);
    const errorMsg = err instanceof Error ? err.message : 'Internal Server Error';
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}
