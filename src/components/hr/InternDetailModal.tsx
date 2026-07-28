'use client';

import React from 'react';
import Link from 'next/link';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StatusTimeline } from '@/components/shared/StatusTimeline';
import { formatDate } from '@/lib/utils';
import type { ApplicantStatus } from '@/lib/types';
import { STATUS_CONFIG } from '@/lib/types';
import { useToast } from '@/providers';

export interface InternDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  intern: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    status: ApplicantStatus;
    joined_date: string;
    workspace_url?: string | null;
    tracker_url?: string | null;
    upload_url?: string | null;
    notes?: string | null;
    resume_url?: string | null;
    docs_summary?: { verified: number; total: number };
  };
  onSetupWorkspace: () => void;
}

export function InternDetailModal({
  isOpen,
  onClose,
  intern,
  onSetupWorkspace,
}: InternDetailModalProps) {
  const { addToast } = useToast();

  if (!isOpen) return null;

  const statusCfg = STATUS_CONFIG[intern.status];

  const handleCopyUploadLink = () => {
    if (intern.upload_url) {
      navigator.clipboard.writeText(intern.upload_url).catch(() => {});
      addToast({ message: 'Document submission link copied to clipboard!', type: 'success' });
    } else {
      addToast({ message: 'No active document upload link available.', type: 'error' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-gray-100 space-y-6 max-h-[90vh] overflow-y-auto animate-scale-up">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3.5">
            <Avatar name={intern.name} size="xl" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-gray-900">{intern.name}</h2>
                <Badge variant={statusCfg.variant} size="sm">
                  {statusCfg.label}
                </Badge>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{intern.email}</p>
              {intern.phone && <p className="text-xs text-gray-400">{intern.phone}</p>}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Quick Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100 text-xs">
          <div>
            <span className="text-gray-400 uppercase tracking-wider block font-semibold text-[10px]">Joined Date</span>
            <span className="font-medium text-gray-900 mt-0.5 block">{formatDate(intern.joined_date)}</span>
          </div>
          <div>
            <span className="text-gray-400 uppercase tracking-wider block font-semibold text-[10px]">Verified Docs</span>
            <span className="font-medium text-gray-900 mt-0.5 block">
              {intern.docs_summary ? `${intern.docs_summary.verified} / 3 Verified` : '0 / 3'}
            </span>
          </div>
          <div>
            <span className="text-gray-400 uppercase tracking-wider block font-semibold text-[10px]">Workspace</span>
            <span className="font-medium text-gray-900 mt-0.5 block">
              {intern.workspace_url ? 'Active' : 'Pending Setup'}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Quick Actions
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {intern.upload_url && (
              <Button variant="outline" size="sm" onClick={handleCopyUploadLink} className="justify-start gap-2">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Upload Link
              </Button>
            )}

            <Button variant="primary" size="sm" onClick={onSetupWorkspace} className="justify-start gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {intern.workspace_url ? 'Edit Workspace Links' : 'Setup Workspace Links'}
            </Button>

            <Link href="/hr/documents" className="sm:col-span-2">
              <Button variant="outline" size="sm" className="w-full justify-center gap-2">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Manage Verification Documents
              </Button>
            </Link>
          </div>
        </div>

        {/* Workspace Links Box */}
        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 text-xs">
          <span className="font-semibold text-gray-700 block">Assigned Workspace Links</span>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 w-16">Folder:</span>
            {intern.workspace_url ? (
              <a href={intern.workspace_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline truncate font-mono">
                {intern.workspace_url}
              </a>
            ) : (
              <span className="text-gray-400 italic">Not set</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 w-16">Tracker:</span>
            {intern.tracker_url ? (
              <a href={intern.tracker_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline truncate font-mono">
                {intern.tracker_url}
              </a>
            ) : (
              <span className="text-gray-400 italic">Not set</span>
            )}
          </div>
        </div>

        {/* Progress Timeline */}
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Onboarding Timeline
          </span>
          <StatusTimeline currentStatus={intern.status} items={[]} />
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-3 border-t border-gray-100">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
