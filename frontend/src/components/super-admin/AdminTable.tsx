"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  status: "Active" | "Inactive";
  createdAt: string;
  companyName?: string;
  maxHrQuota?: number;
}

interface AdminTableProps {
  admins: AdminUser[];
  title?: string;
  onAddNewAdmin?: () => void;
  onViewAdmin?: (admin: AdminUser) => void;
  onEditAdmin?: (admin: AdminUser) => void;
  onDeleteAdmin?: (admin: AdminUser) => void;
  showPagination?: boolean;
  pageSize?: number;
  viewAllHref?: string;
  showSearch?: boolean;
}

export function AdminTable({
  admins,
  title = "Recently Added Admin",
  onAddNewAdmin,
  onViewAdmin,
  onEditAdmin,
  onDeleteAdmin,
  showPagination = false,
  pageSize = 5,
  viewAllHref,
  showSearch = true,
}: AdminTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Real-time filtering logic
  const filteredAdmins = admins.filter((admin) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase().trim();
    return (
      admin.name.toLowerCase().includes(query) ||
      admin.email.toLowerCase().includes(query) ||
      (admin.companyName && admin.companyName.toLowerCase().includes(query)) ||
      admin.status.toLowerCase().includes(query)
    );
  });

  // Pagination logic based on filtered list
  const totalItems = filteredAdmins.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // Ensure current page stays valid
  const activePage = Math.min(currentPage, totalPages);

  const displayedAdmins = showPagination
    ? filteredAdmins.slice((activePage - 1) * pageSize, activePage * pageSize)
    : filteredAdmins;

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      setActiveMenuId(null);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
    setActiveMenuId(null);
  };

  const startItem = totalItems === 0 ? 0 : (activePage - 1) * pageSize + 1;
  const endItem = Math.min(activePage * pageSize, totalItems);

  return (
    <div className="bg-white rounded-[12px] border border-[#B3B3B3]/40 shadow-figma-subtle overflow-hidden">
      {/* Table Header Section Bar */}
      <div className="p-6 border-b border-[#B3B3B3]/30 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-[20px] font-bold text-[#000000] tracking-tight">
            {title}
          </h3>
          {showPagination && (
            <p className="text-[12px] text-[#000000]/50 font-medium mt-0.5">
              {searchQuery ? (
                <>Found <span className="font-bold text-[#3B5BFE]">{totalItems}</span> matching admin records</>
              ) : (
                <>Showing total of {admins.length} provisioned client company admins</>
              )}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Live Auto-Search Input */}
          {showSearch && (
            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search admin name, email, company..."
                className="w-full pl-9 pr-8 py-2 text-[13px] font-medium bg-[#F6F6F6] border border-[#B3B3B3]/40 rounded-[8px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="text-[14px] font-semibold text-[#3B5BFE] hover:underline px-3 py-2"
            >
              View All Admins →
            </Link>
          )}
          <Link
            href="/super-admin/admins/new"
            className="flex items-center gap-2 bg-[#3B5BFE] hover:bg-blue-700 text-white font-semibold text-[14px] px-5 py-2.5 rounded-[8px] shadow-figma-medium transition-all duration-200 hover:scale-[1.01]"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add New Admin</span>
          </Link>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto min-h-[300px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F6F6F6] border-b border-[#B3B3B3]/30 text-[12px] font-semibold text-[#000000]/60 uppercase tracking-wider">
              <th className="py-4 px-6">ADMIN</th>
              <th className="py-4 px-6">EMAIL</th>
              <th className="py-4 px-6">STATUS</th>
              <th className="py-4 px-6">CREATED ON</th>
              <th className="py-4 px-6 text-center">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#B3B3B3]/20 text-[14px]">
            {displayedAdmins.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-[#000000]/50 font-medium">
                  {searchQuery ? (
                    <div className="space-y-2">
                      <p className="text-slate-600">
                        No provisioned admins found matching &quot;<span className="font-bold text-slate-900">{searchQuery}</span>&quot;
                      </p>
                      <button
                        onClick={() => setSearchQuery("")}
                        className="text-xs text-[#3B5BFE] font-bold hover:underline"
                      >
                        Clear search filter
                      </button>
                    </div>
                  ) : (
                    "No Admins provisioned yet. Click \"+ Add New Admin\" to get started."
                  )}
                </td>
              </tr>
            ) : (

              displayedAdmins.map((admin) => (
                <tr
                  key={admin.id}
                  className="hover:bg-[#EFF6FD]/50 transition-colors duration-150 group"
                >
                  {/* Admin Name */}
                  <td className="py-4 px-6 font-bold text-[#000000] lowercase">
                    {admin.name}
                  </td>

                  {/* Email */}
                  <td className="py-4 px-6 text-[#000000]/80 font-normal lowercase">
                    {admin.email}
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold ${
                        admin.status === "Active"
                          ? "bg-[#34C759]/15 text-[#34C759]"
                          : "bg-[#FF8D28]/15 text-[#FF8D28]"
                      }`}
                    >
                      {admin.status}
                    </span>
                  </td>

                  {/* Created On */}
                  <td className="py-4 px-6 text-[12px] font-semibold text-[#000000]/60 uppercase tracking-wide">
                    {admin.createdAt}
                  </td>

                  {/* Three Dots Menu Action Column */}
                  <td className="py-4 px-6 text-center relative">
                    <div className="relative inline-block text-left">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenuId(activeMenuId === admin.id ? null : admin.id);
                        }}
                        className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-all focus:outline-none"
                        title="Admin Actions"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>

                      {/* Dropdown Popup Menu */}
                      {activeMenuId === admin.id && (
                        <>
                          {/* Backdrop to close menu when clicking outside */}
                          <div
                            className="fixed inset-0 z-30"
                            onClick={() => setActiveMenuId(null)}
                          />

                          <div className="origin-top-right absolute right-0 mt-1 w-44 rounded-xl bg-white shadow-2xl border border-slate-200 z-40 py-1.5 animate-in fade-in zoom-in-95 duration-150">
                            {/* View Option -> Redirects to dedicated View Admin Page */}
                            <Link
                              href={`/super-admin/admins/${admin.id}`}
                              onClick={() => setActiveMenuId(null)}
                              className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2.5 transition-colors"
                            >
                              <Eye className="w-4 h-4 text-blue-600" />
                              <span>View Admin</span>
                            </Link>

                            {/* Edit Option -> Redirects to dedicated Edit Admin Page */}
                            <Link
                              href={`/super-admin/admins/${admin.id}/edit`}
                              onClick={() => setActiveMenuId(null)}
                              className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 flex items-center gap-2.5 transition-colors"
                            >
                              <Pencil className="w-4 h-4 text-emerald-600" />
                              <span>Edit Admin</span>
                            </Link>

                            <div className="my-1 border-t border-slate-100" />

                            {/* Delete Option */}
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                onDeleteAdmin?.(admin);
                              }}
                              className="w-full text-left px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors"
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                              <span>Delete Admin</span>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {showPagination && totalPages > 0 && (
        <div className="px-6 py-4 bg-[#FDFDFD] border-t border-[#B3B3B3]/30 flex flex-wrap items-center justify-between gap-4">
          <div className="text-[13px] text-[#000000]/60 font-medium">
            Showing <span className="font-bold text-[#000000]">{startItem}</span> to{" "}
            <span className="font-bold text-[#000000]">{endItem}</span> of{" "}
            <span className="font-bold text-[#000000]">{totalItems}</span> Admins
          </div>

          <div className="flex items-center gap-1.5">
            {/* Previous Page Button */}
            <button
              onClick={() => handlePageChange(activePage - 1)}
              disabled={activePage === 1}
              className={`flex items-center justify-center p-2 rounded-[6px] border transition-all ${
                activePage === 1
                  ? "border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50"
                  : "border-[#B3B3B3]/40 text-slate-700 hover:bg-[#EFF6FD] hover:border-[#3B5BFE]/40"
              }`}
              title="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Page Number Buttons: 1, 2, 3, 4 ... */}
            {Array.from({ length: totalPages }, (_, index) => {
              const pageNum = index + 1;
              const isActive = pageNum === activePage;
              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`min-w-[34px] h-[34px] px-2.5 rounded-[6px] text-[13px] font-semibold transition-all ${
                    isActive
                      ? "bg-[#3B5BFE] text-white shadow-sm"
                      : "bg-white border border-[#B3B3B3]/40 text-slate-700 hover:bg-[#EFF6FD] hover:text-[#3B5BFE]"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {/* Next Page Button */}
            <button
              onClick={() => handlePageChange(activePage + 1)}
              disabled={activePage === totalPages}
              className={`flex items-center justify-center p-2 rounded-[6px] border transition-all ${
                activePage === totalPages
                  ? "border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50"
                  : "border-[#B3B3B3]/40 text-slate-700 hover:bg-[#EFF6FD] hover:border-[#3B5BFE]/40"
              }`}
              title="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

