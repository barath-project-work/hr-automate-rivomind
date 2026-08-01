"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Bell, LogOut } from "lucide-react";

export default function AdminHeader() {
  const pathname = usePathname();

  const isDashboard =
    pathname === "/admin/dashboard" || pathname === "/admin";

  return (
    <header className="bg-transparent px-8 py-6 flex items-center justify-between">
      {/* Title Scoped strictly to Dashboard */}
      <div>
        {isDashboard && (
          <>
            <h2 className="text-[24px] font-bold text-[#000000] tracking-tight">
              Welcome back, Admin!
            </h2>
            <p className="text-[13px] font-normal text-[#000000]/60 mt-0.5">
              Wednesday, 22 July, 2026
            </p>
          </>
        )}
      </div>

      {/* Right User & Notification Controls */}
      <div className="flex items-center gap-4 ml-auto">
        {/* Notification Bell */}
        <button className="relative p-2.5 rounded-full bg-white border border-[#B3B3B3]/30 text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </button>

        {/* Profile Chip */}
        <div className="flex items-center gap-3 bg-white px-3.5 py-1.5 rounded-full border border-[#B3B3B3]/30 shadow-sm">
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center border border-slate-300">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
              alt="Admin Avatar"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to text initials avatar
                (e.target as HTMLElement).style.display = "none";
              }}
            />
            <span className="font-bold text-xs text-slate-700">A</span>
          </div>
          <span className="text-[14px] font-bold text-[#000000]">Admin</span>
        </div>

        {/* Logout Quick Action Button */}
        <Link
          href="/login"
          title="Logout"
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 text-xs font-bold transition-all shadow-sm"
        >
          <LogOut className="w-4 h-4 text-red-600" />
          <span className="hidden sm:inline">Logout</span>
        </Link>
      </div>
    </header>
  );
}
