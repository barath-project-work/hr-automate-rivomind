"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Clock,
  Ban,
  ArrowLeft,
  Info,
} from "lucide-react";

export default function DeactivateAdminPage() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [isDeactivated, setIsDeactivated] = useState(false);

  // Admin Data matching the Figma Deactivate Admin design
  const [adminData] = useState({
    id: params?.id || "1",
    fullName: "Rahul Sharma",
    username: "rahul.sharma",
    email: "rahul@company.com",
    phoneNumber: "+91 3456 7867",
    initials: "RS",
    role: "Admin",
    status: "Active",
    createdOn: "01 July, 2026, 10:30AM",
    lastLogin: "25 July, 2026, 1:30PM",
  });

  const handleConfirmDeactivate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsDeactivated(true);

      // Return back to View Admin after confirmation delay
      setTimeout(() => {
        router.push(`/super-admin/admins/${adminData.id}`);
      }, 1000);
    }, 600);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[24px] font-bold text-[#000000] tracking-tight">
            Deactivate Admin
          </h2>
          <p className="text-[14px] font-normal text-[#000000]/60 mt-0.5">
            You are about to deactivate the account of this admin
          </p>
        </div>

        <Link
          href={`/super-admin/admins/${adminData.id}`}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-blue-600 px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to View Admin</span>
        </Link>
      </div>

      {/* Main Form Surface Card matching screenshot layout */}
      <div className="bg-white rounded-[12px] p-8 border border-[#B3B3B3]/40 shadow-figma-subtle space-y-6">
        {/* Top Warning Banner Card */}
        <div className="bg-[#FFF5F5] border border-[#FFE2E2] rounded-[12px] p-8 text-center flex flex-col items-center justify-center space-y-3">
          <div className="w-14 h-14 rounded-full bg-red-100/60 text-[#EF4444] flex items-center justify-center mb-1">
            <AlertTriangle className="w-8 h-8 stroke-[2]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#000000] tracking-tight">
            Are you sure you want to deactivate this admin ?
          </h3>
          <p className="text-[13px] font-normal text-[#000000]/60 max-w-lg leading-relaxed">
            Once deactivated, the admin will not able to login or access the system until reactivated
          </p>
        </div>

        {/* 2-Column Admin Info & Account Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Admin Information */}
          <div className="bg-white rounded-[12px] p-6 border border-[#B3B3B3]/30 flex flex-col justify-between">
            <h4 className="text-[16px] font-bold text-[#000000] border-b border-[#B3B3B3]/20 pb-3 mb-5">
              Admin Information
            </h4>

            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0] flex items-center justify-center font-bold text-xl flex-shrink-0 tracking-wider">
                {adminData.initials}
              </div>

              <div className="flex-1 space-y-3 text-[14px]">
                <div className="flex items-center justify-between">
                  <span className="font-normal text-[#000000]/60">Full Name</span>
                  <span className="font-semibold text-[#000000]">{adminData.fullName}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-normal text-[#000000]/60">Username</span>
                  <span className="font-semibold text-[#000000]">{adminData.username}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-normal text-[#000000]/60">Email</span>
                  <span className="font-semibold text-[#000000] break-all">{adminData.email}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-normal text-[#000000]/60">Phone Number</span>
                  <span className="font-semibold text-[#000000]">{adminData.phoneNumber}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Account Information */}
          <div className="bg-white rounded-[12px] p-6 border border-[#B3B3B3]/30 flex flex-col justify-between">
            <h4 className="text-[16px] font-bold text-[#000000] border-b border-[#B3B3B3]/20 pb-3 mb-5">
              Account Information
            </h4>

            <div className="space-y-4 text-[14px]">
              {/* Role */}
              <div className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2.5 text-[#000000]/60">
                  <CheckCircle2 className="w-4 h-4 text-[#000000]/40" />
                  <span className="font-normal text-[#000000]/70">Role</span>
                </div>
                <span className="px-3.5 py-0.5 rounded-full bg-[#EFF6FD] text-[#3B5BFE] font-semibold text-[12px]">
                  {adminData.role}
                </span>
              </div>

              {/* Status */}
              <div className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2.5 text-[#000000]/60">
                  <AlertCircle className="w-4 h-4 text-[#000000]/40" />
                  <span className="font-normal text-[#000000]/70">Status</span>
                </div>
                <span className="px-3.5 py-0.5 rounded-full bg-[#34C759]/15 text-[#34C759] font-semibold text-[12px]">
                  {adminData.status}
                </span>
              </div>

              {/* Created On */}
              <div className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2.5 text-[#000000]/60">
                  <Calendar className="w-4 h-4 text-[#000000]/40" />
                  <span className="font-normal text-[#000000]/70">Created On</span>
                </div>
                <span className="font-semibold text-[#000000]">
                  {adminData.createdOn}
                </span>
              </div>

              {/* Last Login */}
              <div className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2.5 text-[#000000]/60">
                  <Clock className="w-4 h-4 text-[#000000]/40" />
                  <span className="font-normal text-[#000000]/70">Last Login</span>
                </div>
                <span className="font-semibold text-[#000000]">
                  {adminData.lastLogin}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Orange "Important to know" Box */}
        <div className="bg-[#FFF8F0] border border-[#FFE4C4] rounded-[12px] p-5 space-y-2">
          <div className="flex items-center gap-2 text-[#F97316] font-bold text-[14px]">
            <Info className="w-5 h-5 text-[#F97316]" />
            <span>Important to know</span>
          </div>
          <ul className="list-disc list-inside text-[13px] text-[#000000]/80 space-y-1 pl-1 font-medium">
            <li>All data created by this admin will remain safe.</li>
            <li>You can reactivate the admin account anytime from the admin list.</li>
          </ul>
        </div>

        {/* Action Footer Buttons Bar */}
        <div className="flex items-center justify-end gap-4 pt-4 border-t border-[#B3B3B3]/20">
          <Link
            href={`/super-admin/admins/${adminData.id}`}
            className="px-7 py-2.5 rounded-[8px] bg-white border border-[#B3B3B3] font-semibold text-[14px] text-[#000000]/80 hover:bg-slate-50 transition-all shadow-figma-subtle"
          >
            Cancel
          </Link>

          <button
            onClick={handleConfirmDeactivate}
            disabled={loading || isDeactivated}
            className="flex items-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#FF2B2B] hover:bg-red-700 font-bold text-[14px] text-white shadow-md shadow-red-500/20 transition-all disabled:opacity-50"
          >
            <Ban className="w-4 h-4" />
            <span>
              {isDeactivated
                ? "Deactivated!"
                : loading
                ? "Deactivating..."
                : "Deactivate Admin"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
