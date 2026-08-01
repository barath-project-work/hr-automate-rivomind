"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  Plus,
  Search,
  Eye,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [openActionId, setOpenActionId] = useState<string | null>(null);

  // Sample HRs Data matching the Figma design screenshot
  const [hrsData] = useState([
    {
      id: "1",
      name: "rahul",
      email: "rahul@gmail.com",
      phone: "94343 7856",
      joinedOn: "22 JULY 2026",
    },
    {
      id: "2",
      name: "rahul",
      email: "rahul@gmail.com",
      phone: "94343 7856",
      joinedOn: "22 JULY 2026",
    },
    {
      id: "3",
      name: "rahul",
      email: "rahul@gmail.com",
      phone: "94343 7856",
      joinedOn: "22 JULY 2026",
    },
    {
      id: "4",
      name: "rahul",
      email: "rahul@gmail.com",
      phone: "94343 7856",
      joinedOn: "22 JULY 2026",
    },
  ]);

  // Live search filtering
  const filteredHRs = hrsData.filter((hr) => {
    const q = searchQuery.toLowerCase();
    return (
      hr.name.toLowerCase().includes(q) ||
      hr.email.toLowerCase().includes(q) ||
      hr.phone.includes(q)
    );
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* 3 Top Metrics Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              <h3 className="text-3xl font-black text-[#000000] mt-0.5">3</h3>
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
              <h3 className="text-3xl font-black text-[#000000] mt-0.5">3</h3>
              <p className="text-[11px] font-bold text-[#34C759] mt-1">
                100% this month
              </p>
            </div>
          </div>
        </div>

        {/* Card 3: Total Employees */}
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
          className="w-full pl-10 pr-4 py-2 rounded-[8px] border border-[#B3B3B3]/40 text-[13px] text-[#000000] placeholder:text-[#000000]/40 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white shadow-sm"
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

                      {/* Dropdown Menu */}
                      {openActionId === hr.id && (
                        <div className="absolute right-6 mt-1 w-36 bg-white rounded-lg border border-slate-200 shadow-lg z-20 py-1 text-left animate-in fade-in duration-150">
                          <Link
                            href={`/admin/hrs/${hr.id}`}
                            className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            View HR
                          </Link>
                          <Link
                            href={`/admin/hrs/${hr.id}/edit`}
                            className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            Edit HR
                          </Link>
                          <button
                            onClick={() => {
                              setOpenActionId(null);
                              alert(`Delete HR ${hr.name}`);
                            }}
                            className="w-full text-left px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            Delete HR
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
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
    </div>
  );
}
