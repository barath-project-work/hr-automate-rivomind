'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { InternCard } from '@/components/hr/InternCard';
import { SetupWorkspaceModal } from '@/components/hr/SetupWorkspaceModal';
import { InternDetailModal } from '@/components/hr/InternDetailModal';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/providers';
import type { ApplicantStatus } from '@/lib/types';

interface Intern {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  status: ApplicantStatus;
  joined_date: string;
  workspace_url: string | null;
  tracker_url: string | null;
  upload_url?: string | null;
  notes?: string | null;
  resume_url?: string | null;
  docs_summary?: { verified: number; total: number };
}

export default function InternsPage() {
  const { addToast } = useToast();
  const [interns, setInterns] = useState<Intern[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedIntern, setSelectedIntern] = useState<Intern | null>(null);
  const [setupWorkspaceIntern, setSetupWorkspaceIntern] = useState<Intern | null>(null);

  const loadInterns = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/hr/interns');
      const json = await res.json();
      if (json.success) {
        setInterns(json.data ?? []);
      } else {
        addToast({ message: json.error ?? 'Failed to load interns.', type: 'error' });
      }
    } catch {
      addToast({ message: 'Failed to load interns.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { loadInterns(); }, [loadInterns]);

  // Filtered interns list
  const filteredInterns = useMemo(() => {
    return interns.filter((intern) => {
      const matchesSearch =
        intern.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        intern.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'workspace_created' && intern.status === 'workspace_created') ||
        (statusFilter === 'selected' && (intern.status === 'selected' || intern.status === 'document_collection')) ||
        (statusFilter === 'verified' && intern.status === 'documents_verified');

      return matchesSearch && matchesStatus;
    });
  }, [interns, searchQuery, statusFilter]);

  // Statistics
  const stats = useMemo(() => {
    const total = interns.length;
    const activeWorkspaces = interns.filter((i) => i.status === 'workspace_created' || i.workspace_url).length;
    const docsVerified = interns.filter((i) => i.status === 'documents_verified').length;
    const onboardingPending = total - activeWorkspaces;
    return { total, activeWorkspaces, docsVerified, onboardingPending };
  }, [interns]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Interns &amp; Onboarding</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage approved candidates, track document verification, and assign workspace access.
          </p>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Interns</span>
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">Workspaces Active</span>
          <p className="text-2xl font-bold text-emerald-600">{stats.activeWorkspaces}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Docs Verified</span>
          <p className="text-2xl font-bold text-blue-600">{stats.docsVerified}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Setup Pending</span>
          <p className="text-2xl font-bold text-amber-600">{stats.onboardingPending}</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-gray-200">
        <div className="relative flex-1">
          <svg
            className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search intern by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs text-gray-900 bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl text-xs font-medium self-start sm:self-auto overflow-x-auto">
          {[
            { key: 'all', label: 'All Interns' },
            { key: 'selected', label: 'Selected' },
            { key: 'verified', label: 'Verified' },
            { key: 'workspace_created', label: 'Workspace Created' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key)}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                statusFilter === tab.key
                  ? 'bg-white text-gray-900 shadow-sm font-semibold'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interns Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Spinner size="lg" />
        </div>
      ) : filteredInterns.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-center bg-white rounded-2xl border border-gray-200 p-8">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-600 font-semibold text-sm">No interns found</p>
          <p className="text-gray-400 text-xs mt-1">
            {searchQuery
              ? `No interns match "${searchQuery}".`
              : 'Approved candidates will appear here during onboarding and workspace setup.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredInterns.map((intern) => (
            <InternCard
              key={intern.id}
              intern={intern}
              onViewDetails={() => setSelectedIntern(intern)}
              onSetupWorkspace={() => setSetupWorkspaceIntern(intern)}
            />
          ))}
        </div>
      )}

      {/* Workspace Setup Modal */}
      {setupWorkspaceIntern && (
        <SetupWorkspaceModal
          isOpen={!!setupWorkspaceIntern}
          onClose={() => setSetupWorkspaceIntern(null)}
          intern={{
            id: setupWorkspaceIntern.id,
            name: setupWorkspaceIntern.name,
            workspace_url: setupWorkspaceIntern.workspace_url,
            tracker_url: setupWorkspaceIntern.tracker_url,
          }}
          onSuccess={() => {
            addToast({ message: 'Workspace links updated successfully!', type: 'success' });
            loadInterns();
          }}
        />
      )}

      {/* Intern Detail Drawer / Modal */}
      {selectedIntern && (
        <InternDetailModal
          isOpen={!!selectedIntern}
          onClose={() => setSelectedIntern(null)}
          intern={selectedIntern}
          onSetupWorkspace={() => {
            const internToSetup = selectedIntern;
            setSelectedIntern(null);
            setSetupWorkspaceIntern(internToSetup);
          }}
        />
      )}
    </div>
  );
}
