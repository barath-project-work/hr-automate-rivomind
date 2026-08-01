"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Clock,
  Shield,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  GitPullRequest,
  AlertCircle,
} from "lucide-react";

export default function ReviewRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);

  // Password fields state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Sample Request Details matching Figma screenshot
  const requestDetails = {
    id: resolvedParams.id || "REQ-001",
    hrName: "Rahul Sharma",
    username: "rahul.sharma",
    email: "rahul.sharma@company.com",
    phone: "+91 85745 34546",
    type: "Password Reset",
    submittedOn: "22 July, 2026, 10:20AM",
    status: "Pending",
    lastLogin: "21 July, 2026, 09:34AM",
    accountCreatedOn: "10 Feb, 2026 10:12 AM",
    accountStatus: "Active",
  };

  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword) {
      alert("Please enter a new password.");
      return;
    }
    showToast(`Password reset successfully for ${requestDetails.hrName}!`);
    setTimeout(() => {
      router.push("/admin/requests");
    }, 1500);
  };

  const handleRejectRequest = () => {
    showToast(`Request ${requestDetails.id} rejected.`);
    setTimeout(() => {
      router.push("/admin/requests");
    }, 1500);
  };

  return (
    <div className="max-w-6xl space-y-8 animate-in fade-in duration-200 pb-16 font-sans">
      {/* Top Header Title */}
      <div>
        <h2 className="text-[24px] font-bold text-[#000000] tracking-tight">
          Review Request
        </h2>
        <p className="text-[14px] font-normal text-slate-500 mt-1">
          Review the request and verify the HR's identity before resetting password
        </p>
      </div>

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[14px] font-medium flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Card 1: Request Details */}
      <div className="bg-white rounded-[16px] p-8 sm:p-10 border border-[#B3B3B3]/40 shadow-sm space-y-8">
        <h3 className="text-[16px] font-bold text-[#000000]">
          Request Details
        </h3>

        <div className="space-y-8">
          {/* Top Row: HR Name, Username, Email Address */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-100">
            {/* HR Name */}
            <div className="flex items-center gap-4">
              <User className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <div>
                <p className="text-[13px] font-medium text-slate-500 mb-0.5">
                  HR Name
                </p>
                <h4 className="text-[14px] font-bold text-[#000000]">
                  {requestDetails.hrName}
                </h4>
              </div>
            </div>

            {/* Username */}
            <div className="flex items-center gap-4 md:border-l md:border-slate-100 md:pl-8">
              <User className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <div>
                <p className="text-[13px] font-medium text-slate-500 mb-0.5">
                  Username
                </p>
                <h4 className="text-[14px] font-bold text-[#000000]">
                  {requestDetails.username}
                </h4>
              </div>
            </div>

            {/* Email Address */}
            <div className="flex items-center gap-4 md:border-l md:border-slate-100 md:pl-8">
              <Mail className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <div>
                <p className="text-[13px] font-medium text-slate-500 mb-0.5">
                  Email Address
                </p>
                <h4 className="text-[14px] font-bold text-[#000000]">
                  {requestDetails.email}
                </h4>
              </div>
            </div>
          </div>

          {/* Bottom Row: Phone Number, Request Type, Submitted On, Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {/* Phone Number */}
            <div className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <div>
                <p className="text-[13px] font-medium text-slate-500 mb-0.5">
                  Phone Number
                </p>
                <h4 className="text-[14px] font-bold text-[#000000]">
                  {requestDetails.phone}
                </h4>
              </div>
            </div>

            {/* Request Type */}
            <div className="flex items-center gap-4 sm:border-l sm:border-slate-100 sm:pl-8">
              <GitPullRequest className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <div>
                <p className="text-[13px] font-medium text-slate-500 mb-0.5">
                  Request Type
                </p>
                <h4 className="text-[14px] font-bold text-[#000000]">
                  {requestDetails.type}
                </h4>
              </div>
            </div>

            {/* Submitted On */}
            <div className="flex items-center gap-4 md:border-l md:border-slate-100 md:pl-8">
              <Calendar className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <div>
                <p className="text-[13px] font-medium text-slate-500 mb-0.5">
                  Submitted On
                </p>
                <h4 className="text-[14px] font-bold text-[#000000]">
                  {requestDetails.submittedOn}
                </h4>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between sm:justify-start gap-4 md:border-l md:border-slate-100 md:pl-8">
              <div>
                <p className="text-[13px] font-medium text-slate-500 mb-1.5">
                  Status
                </p>
                <span className="bg-amber-50 text-amber-600 font-semibold text-[13px] px-4 py-1 rounded-full">
                  {requestDetails.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Account Information */}
      <div className="bg-white rounded-[16px] p-8 sm:p-10 border border-[#B3B3B3]/40 shadow-sm space-y-6">
        <h3 className="text-[16px] font-bold text-[#000000]">
          Account Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-1">
          {/* Last Login */}
          <div className="flex items-center gap-4">
            <Clock className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <div>
              <p className="text-[13px] font-medium text-slate-500 mb-0.5">
                Last Login
              </p>
              <h4 className="text-[14px] font-bold text-[#000000]">
                {requestDetails.lastLogin}
              </h4>
            </div>
          </div>

          {/* Account created on */}
          <div className="flex items-center gap-4 md:border-l md:border-slate-100 md:pl-8">
            <Calendar className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <div>
              <p className="text-[13px] font-medium text-slate-500 mb-0.5">
                Account created on
              </p>
              <h4 className="text-[14px] font-bold text-[#000000]">
                {requestDetails.accountCreatedOn}
              </h4>
            </div>
          </div>

          {/* Account Status */}
          <div className="flex items-center gap-4 md:border-l md:border-slate-100 md:pl-8">
            <Shield className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <div>
              <p className="text-[13px] font-medium text-slate-500 mb-1">
                Account Status
              </p>
              <span className="bg-[#34C759]/15 text-[#34C759] font-bold text-[13px] px-4 py-1 rounded-full">
                {requestDetails.accountStatus}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Card 3: Reset Password Form */}
      <form onSubmit={handleResetPasswordSubmit} className="bg-white rounded-[16px] p-8 sm:p-10 border border-[#B3B3B3]/40 shadow-sm space-y-6">
        <h3 className="text-[16px] font-bold text-[#000000]">
          Reset Password
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* New Password Field 1 */}
          <div>
            <label className="block text-[14px] font-normal text-[#000000] mb-2">
              New Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#000000]/40 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type={showNewPassword ? "text" : "password"}
                placeholder="Enter new Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full pl-11 pr-11 py-3 rounded-[8px] border border-[#B3B3B3]/60 text-[14px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                {showNewPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* New Password Field 2 / Confirm */}
          <div>
            <label className="block text-[14px] font-normal text-[#000000] mb-2">
              New Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#000000]/40 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Enter new Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-11 pr-11 py-3 rounded-[8px] border border-[#B3B3B3]/60 text-[14px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        <p className="text-[12px] font-normal text-slate-400 pt-1">
          Password must be at least 8 characters long and include a number and a special character
        </p>

        {/* Footer Action Buttons */}
        <div className="flex items-center justify-end gap-5 pt-6 border-t border-slate-100">
          {/* Cancel Button */}
          <button
            type="button"
            onClick={() => router.push("/admin/requests")}
            className="px-8 py-3 rounded-[8px] bg-white border border-[#B3B3B3] font-medium text-[14px] text-[#000000] hover:bg-slate-50 transition-all shadow-sm cursor-pointer"
          >
            Cancel
          </button>

          {/* Reject Request Button */}
          <button
            type="button"
            onClick={handleRejectRequest}
            className="px-8 py-3 rounded-[8px] bg-white border border-red-400 font-bold text-[14px] text-red-600 hover:bg-red-50 transition-all shadow-sm cursor-pointer"
          >
            Reject Request
          </button>

          {/* Reset Password Button */}
          <button
            type="submit"
            className="px-8 py-3 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[14px] text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
          >
            Reset Password
          </button>
        </div>
      </form>
    </div>
  );
}
