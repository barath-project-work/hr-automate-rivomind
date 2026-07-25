import { getSupabaseAdminClient } from '@/lib/supabase';

export interface ColumnMapping {
  full_name: string;
  email: string;
  phone: string;
  resume_url?: string;
}

export interface SyncResult {
  success: boolean;
  totalProcessed: number;
  insertedCount: number;
  updatedCount: number;
  skippedCount: number;
  errors: string[];
  sampleProcessed?: Array<{ full_name: string; email: string; status: string }>;
}

/**
 * Extracts the unique spreadsheet ID from a Google Sheets URL
 */
export function extractSpreadsheetId(url: string): string | null {
  if (!url || typeof url !== 'string') return null;
  const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
  return match ? match[1] : null;
}

/**
 * Converts a Google Sheet web URL to its public CSV export URL format
 */
export function buildGoogleSheetCSVUrl(urlOrId: string): string {
  const sheetId = extractSpreadsheetId(urlOrId) || urlOrId.trim();
  return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`;
}

/**
 * Robust CSV parser that handles quotes, escaped quotes, and newlines
 */
export function parseCSV(csvText: string): string[][] {
  const lines: string[][] = [];
  let currentRow: string[] = [];
  let currentToken = '';
  let insideQuote = false;

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (char === '"') {
      if (insideQuote && nextChar === '"') {
        currentToken += '"';
        i++; // skip next quote
      } else {
        insideQuote = !insideQuote;
      }
    } else if (char === ',' && !insideQuote) {
      currentRow.push(currentToken.trim());
      currentToken = '';
    } else if ((char === '\r' || char === '\n') && !insideQuote) {
      if (char === '\r' && nextChar === '\n') i++; // Skip \n after \r
      currentRow.push(currentToken.trim());
      if (currentRow.some(cell => cell.length > 0)) {
        lines.push(currentRow);
      }
      currentRow = [];
      currentToken = '';
    } else {
      currentToken += char;
    }
  }

  if (currentToken || currentRow.length > 0) {
    currentRow.push(currentToken.trim());
    if (currentRow.some(cell => cell.length > 0)) {
      lines.push(currentRow);
    }
  }

  return lines;
}

/**
 * Smart automatic column header matching heuristic
 */
export function detectColumnMapping(headers: string[]): ColumnMapping {
  const mapping: ColumnMapping = {
    full_name: '',
    email: '',
    phone: '',
    resume_url: '',
  };

  headers.forEach((header) => {
    const cleanHeader = header.toLowerCase().replace(/[^a-z0-9]/g, '');

    if (!mapping.full_name && (cleanHeader.includes('name') || cleanHeader.includes('applicant') || cleanHeader.includes('candidate'))) {
      mapping.full_name = header;
    } else if (!mapping.email && (cleanHeader.includes('email') || cleanHeader.includes('mail'))) {
      mapping.email = header;
    } else if (!mapping.phone && (cleanHeader.includes('phone') || cleanHeader.includes('mobile') || cleanHeader.includes('contact') || cleanHeader.includes('whatsapp') || cleanHeader.includes('number'))) {
      mapping.phone = header;
    } else if (!mapping.resume_url && (cleanHeader.includes('resume') || cleanHeader.includes('cv') || cleanHeader.includes('drive') || cleanHeader.includes('link') || cleanHeader.includes('portfolio') || cleanHeader.includes('file'))) {
      mapping.resume_url = header;
    }
  });

  return mapping;
}

/**
 * Syncs rows from a parsed Google Sheet to Supabase DB for a given HR user
 */
export async function syncSheetRowsToDatabase(
  hrId: string,
  rows: string[][],
  mapping: ColumnMapping
): Promise<SyncResult> {
  if (rows.length < 2) {
    return {
      success: false,
      totalProcessed: 0,
      insertedCount: 0,
      updatedCount: 0,
      skippedCount: 0,
      errors: ['Sheet must contain a header row and at least one data row.'],
    };
  }

  const headers = rows[0];
  const nameIdx = headers.findIndex(h => h.trim().toLowerCase() === mapping.full_name.trim().toLowerCase());
  const emailIdx = headers.findIndex(h => h.trim().toLowerCase() === mapping.email.trim().toLowerCase());
  const phoneIdx = headers.findIndex(h => h.trim().toLowerCase() === mapping.phone.trim().toLowerCase());
  const resumeIdx = mapping.resume_url
    ? headers.findIndex(h => h.trim().toLowerCase() === mapping.resume_url!.trim().toLowerCase())
    : -1;

  if (nameIdx === -1 || emailIdx === -1) {
    return {
      success: false,
      totalProcessed: 0,
      insertedCount: 0,
      updatedCount: 0,
      skippedCount: 0,
      errors: [
        `Could not find column mappings for ${nameIdx === -1 ? 'Full Name' : ''} ${emailIdx === -1 ? 'Email' : ''}. Please specify column names accurately.`,
      ],
    };
  }

  const supabase = getSupabaseAdminClient();
  let insertedCount = 0;
  let updatedCount = 0;
  let skippedCount = 0;
  const errors: string[] = [];
  const sampleProcessed: Array<{ full_name: string; email: string; status: string }> = [];

  const dataRows = rows.slice(1);

  for (let i = 0; i < dataRows.length; i++) {
    const row = dataRows[i];
    const sheetRowNumber = i + 2;

    const full_name = row[nameIdx]?.trim() || '';
    const email = row[emailIdx]?.trim() || '';
    const phone = phoneIdx !== -1 ? row[phoneIdx]?.trim() || '' : '';
    const resume_url = resumeIdx !== -1 ? row[resumeIdx]?.trim() || null : null;

    if (!email || !email.includes('@')) {
      skippedCount++;
      errors.push(`Row ${sheetRowNumber}: Skipped due to invalid/missing email '${email}'`);
      continue;
    }

    if (!full_name) {
      skippedCount++;
      errors.push(`Row ${sheetRowNumber}: Skipped due to missing candidate name`);
      continue;
    }

    try {
      // Check if applicant already exists in database by email
      const { data: existing } = await supabase
        .from('applicants')
        .select('id, status')
        .eq('email', email)
        .maybeSingle();

      if (existing) {
        // Update existing applicant details while keeping existing status
        const { error: updateError } = await supabase
          .from('applicants')
          .update({
            full_name,
            phone: phone || undefined,
            resume_url: resume_url || undefined,
            google_sheet_row: sheetRowNumber,
            updated_at: new Date().toISOString(),
          })
          .eq('id', existing.id);

        if (updateError) {
          errors.push(`Row ${sheetRowNumber} (${email}): ${updateError.message}`);
        } else {
          updatedCount++;
          if (sampleProcessed.length < 5) {
            sampleProcessed.push({ full_name, email, status: 'Updated' });
          }
        }
      } else {
        // Insert new applicant with default status 'pending'
        const { error: insertError } = await supabase.from('applicants').insert({
          hr_id: hrId,
          google_sheet_row: sheetRowNumber,
          full_name,
          email,
          phone,
          resume_url,
          status: 'pending',
        });

        if (insertError) {
          errors.push(`Row ${sheetRowNumber} (${email}): ${insertError.message}`);
        } else {
          insertedCount++;
          if (sampleProcessed.length < 5) {
            sampleProcessed.push({ full_name, email, status: 'Inserted' });
          }
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(`Row ${sheetRowNumber}: ${msg}`);
    }
  }

  return {
    success: true,
    totalProcessed: dataRows.length,
    insertedCount,
    updatedCount,
    skippedCount,
    errors,
    sampleProcessed,
  };
}

/**
 * Apps Script template for users to paste into Google Forms or Sheets
 */
export function generateGoogleAppsScript(webhookUrl: string): string {
  return `/**
 * Google Apps Script for Rivomind HR Automation Platform
 * Copy and paste this script into your Google Sheet / Form Apps Script editor:
 * Extensions -> Apps Script
 *
 * Trigger Setup:
 * 1. Click Triggers (clock icon on left menu)
 * 2. Click "+ Add Trigger"
 * 3. Choose function: "onFormSubmit"
 * 4. Event type: "On form submit"
 * 5. Click Save
 */

function onFormSubmit(e) {
  var webhookUrl = "${webhookUrl}";

  var itemResponses = [];
  var candidateName = "";
  var candidateEmail = "";
  var candidatePhone = "";
  var resumeUrl = "";

  if (e && e.response) {
    // Triggered directly from Google Form
    var responses = e.response.getItemResponses();
    for (var i = 0; i < responses.length; i++) {
      var item = responses[i];
      var title = item.getItem().getTitle().toLowerCase();
      var answer = item.getResponse();

      if (title.indexOf("name") !== -1 || title.indexOf("applicant") !== -1) {
        candidateName = answer;
      } else if (title.indexOf("email") !== -1 || title.indexOf("mail") !== -1) {
        candidateEmail = answer;
      } else if (title.indexOf("phone") !== -1 || title.indexOf("mobile") !== -1 || title.indexOf("contact") !== -1) {
        candidatePhone = answer;
      } else if (title.indexOf("resume") !== -1 || title.indexOf("cv") !== -1 || title.indexOf("drive") !== -1 || title.indexOf("link") !== -1) {
        candidateResumeUrl = Array.isArray(answer) ? answer[0] : answer;
      }

      itemResponses.push({
        question: item.getItem().getTitle(),
        answer: answer
      });
    }
  } else if (e && e.values) {
    // Triggered from Google Sheet linked to form
    var row = e.values;
    // Assume columns: [Timestamp, Name, Email, Phone, Resume]
    candidateName = row[1] || "";
    candidateEmail = row[2] || "";
    candidatePhone = row[3] || "";
    resumeUrl = row[4] || "";
  }

  var payload = {
    full_name: candidateName,
    email: candidateEmail,
    phone: candidatePhone,
    resume_url: resumeUrl,
    form_data: itemResponses,
    submitted_at: new Date().toISOString()
  };

  var options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  try {
    var response = UrlFetchApp.fetch(webhookUrl, options);
    Logger.log("HR Webhook Response: " + response.getContentText());
  } catch (err) {
    Logger.log("Error sending webhook to HR portal: " + err.toString());
  }
}
`;
}
