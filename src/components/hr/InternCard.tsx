'use client';

import React from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import type { ApplicantStatus } from '@/lib/types';
import { STATUS_CONFIG } from '@/lib/types';

export interface InternCardProps {
  intern: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    status?: ApplicantStatus;
    joined_date: string;
    workspace_url: string | null;
    tracker_url: string | null;
    upload_url?: string | null;
    notes?: string | null;
    resume_url?: string | null;
    docs_summary?: { verified: number; total: number };
  };
  onViewDetails?: () => void;
  onSetupWorkspace?: () => void;
}

export function InternCard({ intern, onViewDetails, onSetupWorkspace }: InternCardProps) {
  const statusCfg = intern.status ? STATUS_CONFIG[intern.status] : null;

  return (
    <div
      className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between space-y-4 hover:shadow-md transition-all cursor-pointer group"
      onClick={onViewDetails}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <Avatar name={intern.name} size="lg" />
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold text-gray-900 group-hover:text-black truncate transition-colors">
                {intern.name}
              </h3>
              <p className="text-xs text-gray-500 truncate">{intern.email}</p>
              <p className="text-[11px] text-gray-400 mt-1">Joined {formatDate(intern.joined_date)}</p>
            </div>
          </div>
          {statusCfg && (
            <Badge variant={statusCfg.variant} size="sm">
              {statusCfg.label}
            </Badge>
          )}
        </div>

        {intern.docs_summary && (
          <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>
              Documents: <strong>{intern.docs_summary.verified} / 3 Verified</strong>
            </span>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-gray-100 space-y-2" onClick={(e) => e.stopPropagation()}>
        <div className="flex gap-2">
          {intern.workspace_url ? (
            <a
              href={intern.workspace_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-900 text-white text-xs font-medium rounded-xl hover:bg-gray-800 transition-colors"
            >
              Folder
            </a>
          ) : (
            <span className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-gray-100 text-gray-400 text-xs font-medium rounded-xl cursor-not-allowed">
              Folder pending
            </span>
          )}

          {intern.tracker_url ? (
            <a
              href={intern.tracker_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-gray-200 text-gray-700 text-xs font-medium rounded-xl hover:bg-gray-50 transition-colors"
            >
              Tracker
            </a>
          ) : (
            <span className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-gray-100 text-gray-300 text-xs font-medium rounded-xl cursor-not-allowed">
              Tracker pending
            </span>
          )}
        </div>

        <div className="flex gap-2">
          {!intern.workspace_url && onSetupWorkspace && (
            <Button
              variant="outline"
              size="sm"
              className="w-full text-xs"
              onClick={onSetupWorkspace}
            >
              Setup Workspace
            </Button>
          )}
          {onViewDetails && (
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-xs text-gray-600 hover:text-gray-900"
              onClick={onViewDetails}
            >
              View Full Profile &rarr;
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}


