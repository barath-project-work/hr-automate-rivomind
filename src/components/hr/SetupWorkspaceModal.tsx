'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';

export interface SetupWorkspaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  intern: {
    id: string;
    name: string;
    workspace_url?: string | null;
    tracker_url?: string | null;
  };
  onSuccess: () => void;
}

export function SetupWorkspaceModal({
  isOpen,
  onClose,
  intern,
  onSuccess,
}: SetupWorkspaceModalProps) {
  const [folderUrl, setFolderUrl] = useState(intern.workspace_url ?? '');
  const [trackerUrl, setTrackerUrl] = useState(intern.tracker_url ?? '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleAutoGenerate = () => {
    setFolderUrl(`https://drive.google.com/drive/folders/intern-${intern.id.slice(0, 8)}`);
    setTrackerUrl(`https://docs.google.com/spreadsheets/d/intern-tracker-${intern.id.slice(0, 8)}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const res = await fetch(`/api/hr/interns/${intern.id}/workspace`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          folder_url: folderUrl.trim(),
          sheet_url: trackerUrl.trim(),
        }),
      });

      const json = await res.json();
      if (json.success) {
        onSuccess();
        onClose();
      } else {
        setError(json.error ?? 'Failed to update workspace.');
      }
    } catch {
      setError('Connection error. Failed to save workspace.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 space-y-6 animate-scale-up">
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Setup Workspace Access</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Assign Drive Folder &amp; Tracker for <span className="font-semibold text-gray-800">{intern.name}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {error && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="folderUrl" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
                Google Drive Folder URL
              </label>
            </div>
            <input
              id="folderUrl"
              type="url"
              value={folderUrl}
              onChange={(e) => setFolderUrl(e.target.value)}
              placeholder="https://drive.google.com/drive/folders/..."
              className="w-full text-xs text-gray-900 bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all placeholder:text-gray-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="trackerUrl" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
                Google Sheet Tracker URL
              </label>
            </div>
            <input
              id="trackerUrl"
              type="url"
              value={trackerUrl}
              onChange={(e) => setTrackerUrl(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/d/..."
              className="w-full text-xs text-gray-900 bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all placeholder:text-gray-400"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAutoGenerate}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium underline transition-colors"
            >
              Auto-generate demo URLs
            </button>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
            <Button variant="outline" type="button" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" isLoading={isSubmitting}>
              Save &amp; Activate Workspace
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
