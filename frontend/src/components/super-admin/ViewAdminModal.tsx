"use client";

import React from "react";
import { X, Eye, ShieldCheck, Mail, Building, Users, Calendar } from "lucide-react";
import { AdminUser } from "./AdminTable";

interface ViewAdminModalProps {
  isOpen: boolean;
  admin: AdminUser | null;
  onClose: () => void;
  onEditRequested?: (admin: AdminUser) => void;
}

export function ViewAdminModal({
  isOpen,
  admin,
  onClose,
  onEditRequested,
}: ViewAdminModalProps) {
  if (!isOpen || !admin) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full p-7 border border-slate-200 shadow-2xl relative">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Admin Details
              </h3>
              <p className="text-xs font-medium text-slate-500">
                Provisioned Client Company Admin
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Card Summary */}
        <div className="mt-5 space-y-4">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-lg uppercase shadow-md">
                {admin.name.slice(0, 2)}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 capitalize text-base">
                  {admin.name}
                </h4>
                <p className="text-xs text-slate-500">{admin.email}</p>
              </div>
            </div>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                admin.status === "Active"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {admin.status}
            </span>
          </div>

          {/* Details Grid */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
              <span className="text-slate-500 font-medium flex items-center gap-2">
                <Building className="w-4 h-4 text-slate-400" /> Organization:
              </span>
              <span className="font-semibold text-slate-900">
                {admin.companyName || "N/A"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
              <span className="text-slate-500 font-medium flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-400" /> Max HR Quota:
              </span>
              <span className="font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-100">
                {admin.maxHrQuota || 5} Seats
              </span>
            </div>

            <div className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
              <span className="text-slate-500 font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" /> Provisioned Date:
              </span>
              <span className="font-semibold text-slate-900">
                {admin.createdAt}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm py-2">
              <span className="text-slate-500 font-medium flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-400" /> System Role:
              </span>
              <span className="font-bold text-slate-800 uppercase text-xs tracking-wider">
                Client Admin (Tier 2)
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-5 flex items-center justify-end gap-3 border-t border-slate-100 mt-6">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
          >
            Close
          </button>
          {onEditRequested && (
            <button
              onClick={() => {
                onClose();
                onEditRequested(admin);
              }}
              className="px-5 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-600/20 transition-all"
            >
              Edit Admin
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
