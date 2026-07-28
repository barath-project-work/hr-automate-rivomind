'use client';

import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth, useToast } from '@/providers';
import { generateGoogleAppsScript, ColumnMapping } from '@/lib/google-sync';

interface GoogleSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSyncComplete?: () => void;
}

export function GoogleSyncModal({ isOpen, onClose, onSyncComplete }: GoogleSyncModalProps) {
  const { addToast } = useToast();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'sheet' | 'webhook'>('sheet');

  // Sheet sync state
  const [sheetUrl, setSheetUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [detectedHeaders, setDetectedHeaders] = useState<string[]>([]);
  const [columnMap, setColumnMap] = useState<ColumnMapping>({
    full_name: '',
    email: '',
    phone: '',
    resume_url: '',
  });

  const [syncResults, setSyncResults] = useState<{
    insertedCount: number;
    updatedCount: number;
    skippedCount: number;
    errors: string[];
    sampleProcessed?: Array<{ full_name: string; email: string; status: string }>;
  } | null>(null);

  // Webhook state
  const [origin, setOrigin] = useState('');
  const [copiedWebhook, setCopiedWebhook] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
  }, []);

  const webhookUrl = `${origin || 'http://localhost:3000'}/api/hr/google-form-webhook`;
  const appsScriptCode = generateGoogleAppsScript(webhookUrl);

  const handleTestAndFetch = async () => {
    if (!sheetUrl.trim()) {
      addToast({ message: 'Please enter a valid Google Sheet URL.', type: 'error' });
      return;
    }

    setIsLoading(true);
    setSyncResults(null);

    try {
      const res = await fetch('/api/hr/sync-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sheetUrl, hrId: user?.id }),
      });

      const data = await res.json();

      if (data.success) {
        setDetectedHeaders(data.headers || []);
        if (data.mapping) {
          setColumnMap(data.mapping);
        }
        setSyncResults({
          insertedCount: data.insertedCount,
          updatedCount: data.updatedCount,
          skippedCount: data.skippedCount,
          errors: data.errors || [],
          sampleProcessed: data.sampleProcessed || [],
        });
        addToast({
          message: `Successfully synced ${data.insertedCount} new candidate(s) and updated ${data.updatedCount}!`,
          type: 'success',
        });
        if (onSyncComplete) onSyncComplete();
      } else {
        if (data.headers) {
          setDetectedHeaders(data.headers);
        }
        addToast({ message: data.error || 'Failed to sync Google Sheet.', type: 'error' });
      }
    } catch {
      addToast({ message: 'Network error connecting to Google Sheet sync API.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomSync = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sheetUrl.trim()) {
      addToast({ message: 'Please enter a Google Sheet URL.', type: 'error' });
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/hr/sync-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sheetUrl,
          columnMapping: columnMap,
          hrId: user?.id,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSyncResults({
          insertedCount: data.insertedCount,
          updatedCount: data.updatedCount,
          skippedCount: data.skippedCount,
          errors: data.errors || [],
          sampleProcessed: data.sampleProcessed || [],
        });
        addToast({
          message: `Sync completed: ${data.insertedCount} added, ${data.updatedCount} updated.`,
          type: 'success',
        });
        if (onSyncComplete) onSyncComplete();
      } else {
        addToast({ message: data.error || 'Sync failed.', type: 'error' });
      }
    } catch {
      addToast({ message: 'Error triggering sheet sync.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, setCopied: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    addToast({ message: 'Copied to clipboard!', type: 'success' });
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Google Forms & Sheets Integration" size="lg">
      <div className="space-y-5">
        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            type="button"
            onClick={() => setActiveTab('sheet')}
            className={`py-2.5 px-4 font-medium text-sm border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'sheet'
                ? 'border-gray-900 text-gray-900 font-semibold'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Sync Google Sheet
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('webhook')}
            className={`py-2.5 px-4 font-medium text-sm border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'webhook'
                ? 'border-gray-900 text-gray-900 font-semibold'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Google Form Real-Time Webhook
          </button>
        </div>

        {/* Tab 1: Google Sheet Sync */}
        {activeTab === 'sheet' && (
          <div className="space-y-4">
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3.5 text-xs text-emerald-800 space-y-1">
              <p className="font-semibold text-emerald-900 flex items-center gap-1.5">
                <span>💡</span> How Google Sheet Sync Works:
              </p>
              <p>
                Paste any Google Sheet URL (ensure sharing is set to &ldquo;Anyone with the link can view&rdquo; or published). The portal will extract rows, map column headers, and import applicants automatically.
              </p>
            </div>

            <form onSubmit={handleCustomSync} className="space-y-4">
              <Input
                label="Google Sheet Link"
                type="url"
                placeholder="https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit"
                value={sheetUrl}
                onChange={(e) => setSheetUrl(e.target.value)}
                disabled={isLoading}
              />

              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleTestAndFetch}
                  isLoading={isLoading}
                >
                  ⚡ Fetch &amp; Sync Sheet Now
                </Button>
              </div>

              {detectedHeaders.length > 0 && (
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
                  <h4 className="text-xs font-semibold text-gray-800 uppercase tracking-wider">
                    Column Mapping Setup
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-medium text-gray-700 mb-1">Full Name Column *</label>
                      <select
                        value={columnMap.full_name}
                        onChange={(e) => setColumnMap({ ...columnMap, full_name: e.target.value })}
                        className="w-full rounded-xl border-gray-300 bg-white text-xs p-2.5 border focus:ring-2 focus:ring-gray-900"
                      >
                        <option value="">-- Select Header --</option>
                        {detectedHeaders.map((h, i) => (
                          <option key={i} value={h}>{h}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-medium text-gray-700 mb-1">Email Address Column *</label>
                      <select
                        value={columnMap.email}
                        onChange={(e) => setColumnMap({ ...columnMap, email: e.target.value })}
                        className="w-full rounded-xl border-gray-300 bg-white text-xs p-2.5 border focus:ring-2 focus:ring-gray-900"
                      >
                        <option value="">-- Select Header --</option>
                        {detectedHeaders.map((h, i) => (
                          <option key={i} value={h}>{h}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-medium text-gray-700 mb-1">Phone Number Column</label>
                      <select
                        value={columnMap.phone}
                        onChange={(e) => setColumnMap({ ...columnMap, phone: e.target.value })}
                        className="w-full rounded-xl border-gray-300 bg-white text-xs p-2.5 border focus:ring-2 focus:ring-gray-900"
                      >
                        <option value="">-- Optional --</option>
                        {detectedHeaders.map((h, i) => (
                          <option key={i} value={h}>{h}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-medium text-gray-700 mb-1">Resume Link Column</label>
                      <select
                        value={columnMap.resume_url || ''}
                        onChange={(e) => setColumnMap({ ...columnMap, resume_url: e.target.value })}
                        className="w-full rounded-xl border-gray-300 bg-white text-xs p-2.5 border focus:ring-2 focus:ring-gray-900"
                      >
                        <option value="">-- Optional --</option>
                        {detectedHeaders.map((h, i) => (
                          <option key={i} value={h}>{h}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <Button type="submit" variant="primary" size="sm" isLoading={isLoading} className="w-full mt-2">
                    Execute Sync with Selected Mappings
                  </Button>
                </div>
              )}
            </form>

            {/* Sync Results Banner */}
            {syncResults && (
              <div className="p-4 bg-gray-900 text-white rounded-2xl space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-emerald-400">Sync Execution Summary</span>
                  <span className="text-gray-400">Processed</span>
                </div>
                <div className="grid grid-cols-3 gap-2 py-2 border-y border-gray-800 text-center">
                  <div>
                    <p className="text-lg font-bold text-emerald-400">{syncResults.insertedCount}</p>
                    <p className="text-[10px] text-gray-400">New Applicants</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-blue-400">{syncResults.updatedCount}</p>
                    <p className="text-[10px] text-gray-400">Updated Records</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-amber-400">{syncResults.skippedCount}</p>
                    <p className="text-[10px] text-gray-400">Skipped Rows</p>
                  </div>
                </div>

                {syncResults.sampleProcessed && syncResults.sampleProcessed.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[11px] font-medium text-gray-300">Synced Candidates Sample:</p>
                    <ul className="space-y-1">
                      {syncResults.sampleProcessed.map((s, idx) => (
                        <li key={idx} className="flex justify-between text-[11px] text-gray-400">
                          <span>{s.full_name} ({s.email})</span>
                          <span className="text-emerald-400 font-semibold">{s.status}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Webhook Setup */}
        {activeTab === 'webhook' && (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-100 rounded-xl p-3.5 text-xs text-purple-900 space-y-1.5">
              <p className="font-semibold text-purple-950 flex items-center gap-1.5">
                <span>⚡</span> Real-Time Google Form Webhook Automation
              </p>
              <p>
                Connect your Google Form or Google Sheet to automatically push new candidate submissions directly to your HR Portal in real time!
              </p>
            </div>

            {/* Webhook Endpoint */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Your HR Portal Webhook URL
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={webhookUrl}
                  className="flex-1 bg-gray-100 border border-gray-300 rounded-xl px-3 py-2 text-xs font-mono text-gray-800"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => copyToClipboard(webhookUrl, setCopiedWebhook)}
                >
                  {copiedWebhook ? '✓ Copied' : 'Copy URL'}
                </Button>
              </div>
            </div>

            {/* Apps Script Setup Steps */}
            <div className="space-y-2 text-xs text-gray-600">
              <h4 className="font-semibold text-gray-900">Setup Instructions (3 Simple Steps):</h4>
              <ol className="list-decimal list-inside space-y-1 text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-200">
                <li>Open your <strong>Google Form</strong> or linked <strong>Google Sheet</strong>.</li>
                <li>Go to <strong>Extensions &rarr; Apps Script</strong> from the top menu.</li>
                <li>Delete any default code, paste the script below, and click <strong>Save</strong> &amp; <strong>Add Trigger (On form submit)</strong>.</li>
              </ol>
            </div>

            {/* Apps Script Code snippet */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Google Apps Script Snippet
                </label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(appsScriptCode, setCopiedScript)}
                >
                  {copiedScript ? '✓ Copied Code' : 'Copy Apps Script'}
                </Button>
              </div>
              <textarea
                readOnly
                rows={8}
                value={appsScriptCode}
                className="w-full bg-gray-900 text-gray-100 font-mono text-[11px] p-3 rounded-xl border border-gray-800 focus:outline-none"
              />
            </div>
          </div>
        )}

        <div className="flex justify-end pt-3 border-t border-gray-200">
          <Button variant="secondary" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </Modal>
  );
}
