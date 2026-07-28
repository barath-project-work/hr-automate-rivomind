'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';

export interface CompleteInterviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  interview: {
    id: string;
    applicant_name: string;
    date: string;
    time: string;
  };
  onSubmit: (data: { decision: 'approve' | 'reject' | 'hold'; notes?: string }) => Promise<void>;
}

export function CompleteInterviewModal({
  isOpen,
  onClose,
  interview,
  onSubmit,
}: CompleteInterviewModalProps) {
  const [decision, setDecision] = useState<'approve' | 'reject' | 'hold'>('approve');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit({ decision, notes: notes.trim() || undefined });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 space-y-6 animate-scale-up">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Mark Interview Completed</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Select outcome for candidate <span className="font-semibold text-gray-800">{interview.applicant_name}</span>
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

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Decision Cards */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
              Select Candidate Outcome
            </label>

            <div className="grid grid-cols-1 gap-3">
              {/* Approve Option */}
              <div
                onClick={() => setDecision('approve')}
                className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 ${
                  decision === 'approve'
                    ? 'border-emerald-500 bg-emerald-50/50 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  decision === 'approve' ? 'border-emerald-600 bg-emerald-600' : 'border-gray-300'
                }`}>
                  {decision === 'approve' && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900 text-sm">Approve Candidate</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">
                      Moves to Interns
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Selects the candidate, generates document upload link, and adds them directly to the <strong>Interns</strong> section.
                  </p>
                </div>
              </div>

              {/* Hold Option */}
              <div
                onClick={() => setDecision('hold')}
                className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 ${
                  decision === 'hold'
                    ? 'border-amber-500 bg-amber-50/50 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  decision === 'hold' ? 'border-amber-600 bg-amber-600' : 'border-gray-300'
                }`}>
                  {decision === 'hold' && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900 text-sm">Put On Hold</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full">
                      On Hold
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Places candidate on hold for future review without adding to active interns.
                  </p>
                </div>
              </div>

              {/* Reject Option */}
              <div
                onClick={() => setDecision('reject')}
                className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 ${
                  decision === 'reject'
                    ? 'border-rose-500 bg-rose-50/50 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  decision === 'reject' ? 'border-rose-600 bg-rose-600' : 'border-gray-300'
                }`}>
                  {decision === 'reject' && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900 text-sm">Reject Candidate</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-rose-100 text-rose-800 rounded-full">
                      Rejected
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Marks candidate as rejected post-interview.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
              Evaluation Notes (Optional)
            </label>
            <textarea
              id="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add feedback or notes about the interview performance..."
              className="w-full text-xs text-gray-900 bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all placeholder:text-gray-400"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
            <Button variant="outline" type="button" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              variant={decision === 'reject' ? 'danger' : 'primary'}
              type="submit"
              isLoading={isSubmitting}
            >
              Complete &amp; Submit Decision
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
