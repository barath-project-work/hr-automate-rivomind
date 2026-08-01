"use client";

import React, { useState } from "react";
import { AlertTriangle, X, Trash2 } from "lucide-react";
import { AdminUser } from "./AdminTable";

interface DeleteAdminModalProps {
  isOpen: boolean;
  admin: AdminUser | null;
  onClose: () => void;
  onConfirmDelete: (adminId: string) => void;
}

export function DeleteAdminModal({
  isOpen,
  admin,
  onClose,
  onConfirmDelete,
}: DeleteAdminModalProps) {
  const [loading, setLoading] = useState(false);

  if (!isOpen || !admin) return null;

  const handleDelete = () => {
    setLoading(true);
    setTimeout(() => {
      onConfirmDelete(admin.id);
      setLoading(false);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full p-7 border border-slate-200 shadow-2xl relative">
        {/* Header Icon */}
        <div className="flex items-center justify-between pb-4">
          <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center border border-red-100 shadow-sm">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="mt-2 space-y-2">
          <h3 className="text-xl font-bold text-slate-900">
            Delete Admin Account?
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Are you sure you want to delete admin{" "}
            <span className="font-bold text-slate-900">{admin.name}</span> (
            <span className="font-semibold text-slate-700">{admin.email}</span>)?
          </p>
          <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs font-semibold text-red-700 mt-3">
            ⚠️ This will revoke access for this Admin and remove their associated company HR seat allocation. This action cannot be undone.
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={handleDelete}
            className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-lg shadow-red-600/30 transition-all duration-200 disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            <span>{loading ? "Deleting..." : "Confirm Delete"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
