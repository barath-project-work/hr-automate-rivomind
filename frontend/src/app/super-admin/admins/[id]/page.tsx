"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  AlertCircle,
  Calendar,
  Clock,
  Building2,
  Briefcase,
  CalendarCheck,
  Edit,
  Ban,
  User,
  ShieldCheck,
} from "lucide-react";

export default function ViewAdminPage() {
  const params = useParams();
  const router = useRouter();

  // Admin Data state
  const [adminData, setAdminData] = useState({
    id: params?.id || "1",
    fullName: "Rahul Sharma",
    username: "rahul.sharma",
    email: "rahul@company.com",
    phoneNumber: "+91 98765 43210",
    initials: "RS",
    role: "Client Admin",
    status: "Active",
    createdOn: "01 July, 2026, 10:30 AM",
    lastLogin: "25 July, 2026, 01:30 PM",
    companyName: "ABC Technologies Pvt. Ltd",
    plan: "Enterprise SaaS Tier",
    licenseStatus: "Active",
  });

  const handleDeactivate = () => {
    if (
      confirm(
        `Are you sure you want to ${
          adminData.status === "Active" ? "deactivate" : "activate"
        } ${adminData.fullName}?`
      )
    ) {
      setAdminData((prev) => ({
        ...prev,
        status: prev.status === "Active" ? "Inactive" : "Active",
        licenseStatus: prev.licenseStatus === "Active" ? "Inactive" : "Active",
      }));
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header & Navigation Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
            <Link href="/super-admin/admins" className="hover:text-blue-600">
              Admins Directory
            </Link>
            <span>/</span>
            <span className="text-slate-900">Admin Details</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            View Admin Profile
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Full account specifications, role access, and organization status
          </p>
        </div>

        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-blue-600 px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Directory</span>
        </button>
      </div>

      {/* Profile Banner Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-blue-50 text-blue-600 border-2 border-blue-200 flex items-center justify-center font-bold text-2xl tracking-wider flex-shrink-0 shadow-sm">
            {adminData.initials}
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold text-slate-900 capitalize">
                {adminData.fullName}
              </h3>
              <span
                className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-bold ${
                  adminData.status === "Active"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {adminData.status}
              </span>
            </div>
            <p className="text-sm font-medium text-slate-500 mt-0.5">
              @{adminData.username} • {adminData.email}
            </p>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              Company: <span className="text-slate-700 font-semibold">{adminData.companyName}</span>
            </p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href={`/super-admin/admins/${adminData.id}/edit`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold text-xs text-white shadow-md shadow-blue-600/20 transition-all"
          >
            <Edit className="w-4 h-4" />
            <span>Edit Admin</span>
          </Link>

          <Link
            href={`/super-admin/admins/${adminData.id}/deactivate`}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border font-bold text-xs transition-all ${
              adminData.status === "Active"
                ? "border-red-200 text-red-600 bg-red-50 hover:bg-red-100"
                : "border-emerald-200 text-emerald-600 bg-emerald-50 hover:bg-emerald-100"
            }`}
          >
            <Ban className="w-4 h-4" />
            <span>
              {adminData.status === "Active"
                ? "Deactivate Account"
                : "Activate Account"}
            </span>
          </Link>
        </div>
      </div>

      {/* Grid: Admin Information & Account Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CARD 1: Personal & Contact Information */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" />
            <span>Personal & Contact Information</span>
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500 font-medium">Full Name:</span>
              <span className="font-semibold text-slate-900 text-right">{adminData.fullName}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500 font-medium">Username:</span>
              <span className="font-semibold text-slate-900 text-right">@{adminData.username}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500 font-medium">Email Address:</span>
              <span className="font-semibold text-slate-900 text-right break-all ml-4">{adminData.email}</span>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-slate-500 font-medium">Phone Number:</span>
              <span className="font-semibold text-slate-900 text-right">{adminData.phoneNumber}</span>
            </div>
          </div>
        </div>

        {/* CARD 2: System Role & Activity Details */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>System Role & Activity</span>
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500 font-medium flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-400" /> System Role:
              </span>
              <span className="px-3 py-0.5 rounded-full bg-blue-50 text-blue-600 font-bold text-xs border border-blue-100">
                {adminData.role} (Tier 2)
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500 font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-slate-400" /> Account Status:
              </span>
              <span
                className={`px-3 py-0.5 rounded-full text-xs font-bold ${
                  adminData.status === "Active"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {adminData.status}
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500 font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" /> Created On:
              </span>
              <span className="font-semibold text-slate-900">{adminData.createdOn}</span>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-slate-500 font-medium flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" /> Last Active Login:
              </span>
              <span className="font-semibold text-slate-900">{adminData.lastLogin}</span>
            </div>
          </div>
        </div>
      </div>

      {/* CARD 3: Organization & Quota Details */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-blue-600" />
          <span>Organization & Seat Allocation</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Company Name</p>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">{adminData.companyName}</h4>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">SaaS Tier Plan</p>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">{adminData.plan}</h4>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">License Status</p>
              <span className={`inline-block mt-0.5 text-xs font-bold ${
                adminData.licenseStatus === "Active" ? "text-emerald-600" : "text-red-600"
              }`}>
                ● {adminData.licenseStatus} License
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

