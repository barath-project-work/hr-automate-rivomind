"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  X,
  User,
  Calendar,
  AlertCircle,
} from "lucide-react";

export default function AdminRequestsPage() {
  // Requests State Data matching Figma screenshot
  const [requests, setRequests] = useState([
    {
      id: "REQ-001",
      user: "rahul",
      fullName: "Rahul Sharma",
      email: "rahul@gmail.com",
      type: "Password request",
      submittedOn: "22 JULY 2026",
      status: "Pending",
      notes: "Forgot password and cannot access employee management portal.",
    },
    {
      id: "REQ-002",
      user: "rahul",
      fullName: "Rahul Sharma",
      email: "rahul@gmail.com",
      type: "Password request",
      submittedOn: "20 JULY 2026",
      status: "Approved",
      notes: "Password reset approved and sent via secure email.",
    },
    {
      id: "REQ-003",
      user: "rahul",
      fullName: "Rahul Sharma",
      email: "rahul@gmail.com",
      type: "Password request",
      submittedOn: "18 JULY 2026",
      status: "Pending",
      notes: "User requested temporary credentials.",
    },
    {
      id: "REQ-004",
      user: "rahul",
      fullName: "Rahul Sharma",
      email: "rahul@gmail.com",
      type: "Password request",
      submittedOn: "12 JULY 2026",
      status: "Approved",
      notes: "Approved by Admin on 12 July.",
    },
    {
      id: "REQ-005",
      user: "rahul",
      fullName: "Rahul Sharma",
      email: "rahul@gmail.com",
      type: "Password request",
      submittedOn: "10 JULY 2026",
      status: "Rejected",
      notes: "Request rejected due to unverified user identity.",
    },
  ]);

  // Selected request for Review/View modal
  const [selectedRequest, setSelectedRequest] = useState<(typeof requests)[0] | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApprove = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Approved" } : r))
    );
    showToast(`Request ${id} approved successfully!`);
    setSelectedRequest(null);
  };

  const handleReject = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Rejected" } : r))
    );
    showToast(`Request ${id} rejected.`);
    setSelectedRequest(null);
  };

  return (
    <div className="max-w-6xl space-y-8 animate-in fade-in duration-200 pb-16 font-sans">
      {/* Header Bar */}
      <div>
        <h2 className="text-[24px] font-bold text-[#000000] tracking-tight">
          All Request
        </h2>
        <p className="text-[14px] font-normal text-slate-500 mt-1">
          View and manage all requests raised by HRs
        </p>
      </div>

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[14px] font-medium flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main White Requests Table Container Card */}
      <div className="bg-white rounded-[16px] border border-[#B3B3B3]/40 shadow-sm p-8 sm:p-10 space-y-8">
        {/* Section Header */}
        <h3 className="text-[16px] font-bold text-[#000000]">
          All Requests
        </h3>

        {/* Requests Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-[#F8FAFC] border-b border-[#B3B3B3]/30 text-[#000000]/70 font-bold tracking-wide uppercase text-[12px]">
              <tr>
                <th className="py-4.5 px-6">USER</th>
                <th className="py-4.5 px-6">TYPE</th>
                <th className="py-4.5 px-6">SUBMITTED ON</th>
                <th className="py-4.5 px-6">STATUS</th>
                <th className="py-4.5 px-6 text-center">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#B3B3B3]/20">
              {requests.map((req) => (
                <tr
                  key={req.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  {/* User Column */}
                  <td className="py-5 px-6 font-bold text-[#000000]">
                    {req.user}
                  </td>

                  {/* Request Type Column */}
                  <td className="py-5 px-6">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-[#EFF6FD] text-[#3B5BFE] font-semibold text-[13px]">
                      {req.type}
                    </span>
                  </td>

                  {/* Submitted On Column */}
                  <td className="py-5 px-6 font-normal text-[#000000]">
                    {req.submittedOn}
                  </td>

                  {/* Status Column */}
                  <td className="py-5 px-6">
                    <span
                      className={`inline-block px-4.5 py-1.5 rounded-full font-semibold text-[13px] ${
                        req.status === "Approved"
                          ? "bg-emerald-50 text-emerald-600"
                          : req.status === "Pending"
                          ? "bg-amber-50 text-amber-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {req.status}
                    </span>
                  </td>

                  {/* Action Column */}
                  <td className="py-4.5 px-6 text-center">
                    {req.status === "Pending" ? (
                      <Link
                        href={`/admin/requests/${req.id}`}
                        className="inline-block px-6 py-1.5 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[13px] text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                      >
                        Review
                      </Link>
                    ) : (
                      <Link
                        href={`/admin/requests/${req.id}`}
                        className="inline-block px-6 py-1 rounded-[8px] bg-white border border-[#3B5BFE] text-[#3B5BFE] hover:bg-[#3B5BFE]/10 font-bold text-[13px] transition-all cursor-pointer"
                      >
                        View
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review / View Request Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[16px] max-w-lg w-full p-7 border border-[#B3B3B3]/40 shadow-2xl space-y-6 relative">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <h3 className="text-[18px] font-extrabold text-[#000000]">
                  Request Details
                </h3>
                <p className="text-[12px] font-medium text-slate-500 mt-0.5">
                  ID: {selectedRequest.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedRequest(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Request Info Fields */}
            <div className="space-y-4 text-[13px]">
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500 font-medium">Submitted By</span>
                <span className="font-bold text-[#000000]">
                  {selectedRequest.fullName} ({selectedRequest.email})
                </span>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500 font-medium">Request Type</span>
                <span className="bg-[#EFF6FD] text-[#3B5BFE] font-bold text-[12px] px-3 py-0.5 rounded-full">
                  {selectedRequest.type}
                </span>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500 font-medium">Submitted On</span>
                <span className="font-bold text-[#000000]">
                  {selectedRequest.submittedOn}
                </span>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500 font-medium">Current Status</span>
                <span
                  className={`font-bold text-[12px] px-3 py-0.5 rounded-full ${
                    selectedRequest.status === "Approved"
                      ? "bg-emerald-50 text-emerald-600"
                      : selectedRequest.status === "Pending"
                      ? "bg-amber-50 text-amber-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {selectedRequest.status}
                </span>
              </div>

              <div className="pt-2">
                <label className="block text-[12px] font-bold text-slate-700 mb-1">
                  Request Notes
                </label>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-slate-700 font-medium leading-relaxed">
                  {selectedRequest.notes}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t">
              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="px-5 py-2 rounded-[8px] bg-white border border-[#B3B3B3] font-semibold text-[13px] text-[#000000] hover:bg-slate-50 transition-all"
              >
                Close
              </button>

              {selectedRequest.status === "Pending" && (
                <>
                  <button
                    type="button"
                    onClick={() => handleReject(selectedRequest.id)}
                    className="px-5 py-2 rounded-[8px] bg-red-50 border border-red-200 text-red-600 font-bold text-[13px] hover:bg-red-100 transition-all"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApprove(selectedRequest.id)}
                    className="px-6 py-2 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 text-white font-bold text-[13px] shadow-md transition-all cursor-pointer"
                  >
                    Approve
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
