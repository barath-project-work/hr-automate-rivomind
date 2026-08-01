"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  Plus,
  Search,
  Eye,
  EyeOff,
  Lock,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  KeyRound,
  Trash2,
  X,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

export default function AdminHRsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Dropdown & Modal states
  const [openActionId, setOpenActionId] = useState<string | null>(null);
  const [editPasswordHR, setEditPasswordHR] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [deleteHR, setDeleteHR] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Sample HRs list data matching the Figma design screenshot
  const [hrsData, setHrsData] = useState([
    {
      id: "1",
      name: "rahul",
      email: "rahul@gmail.com",
      phone: "94343 7856",
      joinedOn: "22 JULY 2026",
      status: "Active",
    },
    {
      id: "2",
      name: "rahul",
      email: "rahul@gmail.com",
      phone: "94343 7856",
      joinedOn: "22 JULY 2026",
      status: "Active",
    },
    {
      id: "3",
      name: "rahul",
      email: "rahul@gmail.com",
      phone: "94343 7856",
      joinedOn: "22 JULY 2026",
      status: "Active",
    },
    {
      id: "4",
      name: "rahul",
      email: "rahul@gmail.com",
      phone: "94343 7856",
      joinedOn: "22 JULY 2026",
      status: "Active",
    },
    {
      id: "5",
      name: "ananya",
      email: "ananya@company.com",
      phone: "98765 43210",
      joinedOn: "15 JULY 2026",
      status: "Inactive",
    },
  ]);

  const showSuccessToast = (msg: string) => {
    setActionSuccess(msg);
    setTimeout(() => setActionSuccess(null), 3000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editPasswordHR) {
      showSuccessToast(`Password updated for ${editPasswordHR.name}!`);
      setEditPasswordHR(null);
      setNewPassword("");
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteHR) {
      setHrsData(hrsData.filter((hr) => hr.id !== deleteHR.id));
      showSuccessToast(`HR account "${deleteHR.name}" deleted successfully.`);
      setDeleteHR(null);
    }
  };

  // Filtered HRs list based on search input
  const filteredHRs = hrsData.filter((hr) => {
    const q = searchQuery.toLowerCase();
    return (
      hr.name.toLowerCase().includes(q) ||
      hr.email.toLowerCase().includes(q) ||
      hr.phone.includes(q) ||
      hr.status.toLowerCase().includes(q)
    );
  });

  const activeCount = hrsData.filter((h) => h.status === "Active").length;
  const inactiveCount = hrsData.filter((h) => h.status === "Inactive").length;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Toast Notification */}
      {actionSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* 4 Top Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Total HRs */}
        <div className="bg-white rounded-[16px] p-6 border border-[#B3B3B3]/30 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-[14px] bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/30 flex items-center justify-center flex-shrink-0">
              <Users className="w-7 h-7 stroke-[2]" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#000000]/60">
                Total HRs
              </p>
              <h3 className="text-3xl font-black text-[#000000] mt-0.5">
                {hrsData.length}
              </h3>
              <p className="text-[11px] font-bold text-[#34C759] mt-1">
                +2 this month
              </p>
            </div>
          </div>
        </div>

        {/* Card 2: Active HRs */}
        <div className="bg-white rounded-[16px] p-6 border border-[#B3B3B3]/30 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-[14px] bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/30 flex items-center justify-center flex-shrink-0">
              <Users className="w-7 h-7 stroke-[2]" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#000000]/60">
                Active HRs
              </p>
              <h3 className="text-3xl font-black text-[#000000] mt-0.5">
                {activeCount}
              </h3>
              <p className="text-[11px] font-bold text-[#34C759] mt-1">
                100% this month
              </p>
            </div>
          </div>
        </div>

        {/* Card 3: Inactive HRs */}
        <div className="bg-white rounded-[16px] p-6 border border-[#B3B3B3]/30 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-[14px] bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/30 flex items-center justify-center flex-shrink-0">
              <Users className="w-7 h-7 stroke-[2]" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#000000]/60">
                Inactive HRs
              </p>
              <h3 className="text-3xl font-black text-[#000000] mt-0.5">
                {inactiveCount}
              </h3>
              <p className="text-[11px] font-bold text-[#F97316] mt-1">
                +1 this month
              </p>
            </div>
          </div>
        </div>

        {/* Card 4: Total Employees */}
        <div className="bg-white rounded-[16px] p-6 border border-[#B3B3B3]/30 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-[14px] bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/30 flex items-center justify-center flex-shrink-0">
              <Users className="w-7 h-7 stroke-[2]" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#000000]/60">
                Total Employees
              </p>
              <h3 className="text-3xl font-black text-[#000000] mt-0.5">24</h3>
              <p className="text-[11px] font-bold text-[#34C759] mt-1">
                +2 this month
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main HRs List Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-[#000000] tracking-tight">
            HRs List
          </h2>
          <p className="text-[13px] font-normal text-[#000000]/60 mt-0.5">
            View and manage all HRs in your organization
          </p>
        </div>

        {/* Add New HR Button */}
        <Link
          href="/admin/hrs/new"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[10px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[14px] text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add New HR</span>
        </Link>
      </div>

      {/* Search Input Bar */}
      <div className="max-w-xs relative">
        <Search className="w-4 h-4 text-[#000000]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search HR"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-[8px] border border-[#B3B3B3]/40 text-[13px] text-[#000000] placeholder:text-[#000000]/40 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white shadow-sm font-medium"
        />
      </div>

      {/* HRs List Table Surface */}
      <div className="bg-white rounded-[12px] border border-[#B3B3B3]/40 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-[#F8FAFC] border-b border-[#B3B3B3]/30 text-[#000000]/70 font-bold tracking-wide uppercase text-[11px]">
              <tr>
                <th className="py-4 px-6">HR NAME</th>
                <th className="py-4 px-6">EMAIL</th>
                <th className="py-4 px-6">PHONE NUMBER</th>
                <th className="py-4 px-6">JOINED ON</th>
                <th className="py-4 px-6">STATUS</th>
                <th className="py-4 px-6 text-center">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#B3B3B3]/20">
              {filteredHRs.length > 0 ? (
                filteredHRs.map((hr) => (
                  <tr
                    key={hr.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    {/* HR Name */}
                    <td className="py-4 px-6 font-bold text-[#000000]">
                      {hr.name}
                    </td>

                    {/* Email */}
                    <td className="py-4 px-6 font-medium text-[#000000]/80">
                      {hr.email}
                    </td>

                    {/* Phone Number */}
                    <td className="py-4 px-6 font-medium text-[#000000]/80">
                      {hr.phone}
                    </td>

                    {/* Joined On */}
                    <td className="py-4 px-6 font-medium text-[#000000]/80">
                      {hr.joinedOn}
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-3.5 py-1 rounded-full font-semibold text-[12px] ${
                          hr.status === "Active"
                            ? "bg-[#34C759]/15 text-[#34C759]"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {hr.status}
                      </span>
                    </td>

                    {/* Action Column */}
                    <td className="py-4 px-6 text-center relative">
                      <div className="flex items-center justify-center gap-2">
                        {/* View Button */}
                        <Link
                          href={`/admin/hrs/${hr.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] border border-[#3B5BFE] text-[#3B5BFE] font-semibold text-[12px] hover:bg-[#3B5BFE]/10 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </Link>

                        {/* Three Dots Menu Button */}
                        <button
                          onClick={() =>
                            setOpenActionId(
                              openActionId === hr.id ? null : hr.id
                            )
                          }
                          className="p-1.5 rounded-[6px] border border-slate-200 text-slate-600 hover:bg-slate-100 transition-all"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Dropdown Menu matching screenshot (Edit Password, Delete) */}
                      {openActionId === hr.id && (
                        <div className="absolute right-6 mt-1 w-36 bg-white rounded-lg border border-slate-200 shadow-lg z-20 py-1 text-left animate-in fade-in duration-150">
                          <button
                            onClick={() => {
                              setOpenActionId(null);
                              setEditPasswordHR({ id: hr.id, name: hr.name });
                            }}
                            className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            <KeyRound className="w-3.5 h-3.5 text-slate-400" />
                            <span>Edit Password</span>
                          </button>

                          <button
                            onClick={() => {
                              setOpenActionId(null);
                              setDeleteHR({ id: hr.id, name: hr.name });
                            }}
                            className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-600" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-[#000000]/60 font-medium text-xs"
                  >
                    No HR profiles found matching "{searchQuery}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Bottom Footer / Pagination */}
        <div className="px-6 py-3 bg-white border-t border-[#B3B3B3]/20 flex flex-wrap items-center justify-between gap-4 text-[12px] font-medium text-[#000000]/60">
          <span>Showing 1 to 7 of HRs profiles</span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              className="p-1.5 rounded-[4px] border border-slate-200 hover:bg-slate-50 transition-all text-slate-600"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCurrentPage(1)}
              className={`w-7 h-7 rounded-[4px] font-bold transition-all text-xs ${
                currentPage === 1
                  ? "bg-[#3B5BFE] text-white"
                  : "border border-slate-200 hover:bg-slate-50 text-slate-700"
              }`}
            >
              1
            </button>
            <button
              onClick={() => setCurrentPage(2)}
              className={`w-7 h-7 rounded-[4px] font-bold transition-all text-xs ${
                currentPage === 2
                  ? "bg-[#3B5BFE] text-white"
                  : "border border-slate-200 hover:bg-slate-50 text-slate-700"
              }`}
            >
              2
            </button>
            <button
              onClick={() => setCurrentPage(3)}
              className={`w-7 h-7 rounded-[4px] font-bold transition-all text-xs ${
                currentPage === 3
                  ? "bg-[#3B5BFE] text-white"
                  : "border border-slate-200 hover:bg-slate-50 text-slate-700"
              }`}
            >
              3
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}
              className="p-1.5 rounded-[4px] border border-slate-200 hover:bg-slate-50 transition-all text-slate-600"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Change Password Modal matching exact screenshot design */}
      {editPasswordHR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[16px] max-w-[520px] w-full p-8 border border-[#B3B3B3]/40 shadow-2xl space-y-6 relative">
            {/* Header */}
            <div>
              <h3 className="text-[24px] font-extrabold text-[#000000] tracking-tight">
                Change Password
              </h3>
              <p className="text-[13px] font-medium text-slate-500 mt-1">
                You can update the password for{" "}
                <span className="text-[#3B5BFE] font-bold">
                  {editPasswordHR.name === "rahul" ? "Rahul Sharma" : editPasswordHR.name}
                </span>
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              {/* Field 1: New Password */}
              <div>
                <label className="block text-[13px] font-bold text-[#000000] mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#000000]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    required
                    placeholder="Enter New Password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded-[8px] border border-[#B3B3B3]/60 text-[13px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    {showNewPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-[11px] font-medium text-slate-400 mt-1.5 leading-tight">
                  Password must be at least 8 characters long and include a number and a special character
                </p>
              </div>

              {/* Field 2: Confirm New Password */}
              <div>
                <label className="block text-[13px] font-bold text-[#000000] mb-1.5">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#000000]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    placeholder="Re Enter New Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded-[8px] border border-[#B3B3B3]/60 text-[13px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-[11px] font-medium text-slate-400 mt-1.5 leading-tight">
                  Password must be at least 8 characters long and include a number and a special character
                </p>
              </div>

              {/* Soft Blue Info Callout Box */}
              <div className="bg-[#EFF6FD] border border-[#A5CBF0]/50 rounded-[12px] p-4 flex items-center gap-3.5">
                <div className="w-7 h-7 rounded-full bg-[#3B5BFE]/15 text-[#3B5BFE] flex items-center justify-center flex-shrink-0 font-bold border border-[#3B5BFE]/30">
                  !
                </div>
                <p className="text-[13px] font-bold text-[#000000] leading-snug">
                  The new password will be used by{" "}
                  {editPasswordHR.name === "rahul" ? "Rahul Sharma" : editPasswordHR.name} to login to the system
                </p>
              </div>

              {/* Modal Footer Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditPasswordHR(null);
                    setNewPassword("");
                    setConfirmPassword("");
                  }}
                  className="px-7 py-2.5 rounded-[8px] bg-white border border-[#B3B3B3] font-semibold text-[13px] text-[#000000]/80 hover:bg-slate-50 transition-all shadow-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[13px] text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                >
                  Update password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete HR Confirmation Modal */}
      {deleteHR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl relative space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h4 className="text-base font-bold text-slate-900">
                Delete HR Account?
              </h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Are you sure you want to delete <span className="font-bold text-slate-800">{deleteHR.name}</span>? This action cannot be undone.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeleteHR(null)}
                className="px-5 py-2 text-xs font-semibold text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
