"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Bell, LogOut } from "lucide-react";
import Link from "next/link";

export function SuperAdminHeader() {
  const pathname = usePathname();
  const isDashboard =
    pathname === "/super-admin/dashboard" || pathname === "/super-admin";

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="flex items-center justify-between py-6 px-8 bg-transparent">
      <div>
        {isDashboard ? (
          <>
            <h2 className="text-[24px] font-bold text-[#000000] tracking-tight">
              Welcome back, Super Admin!
            </h2>
            <p className="text-[14px] font-normal text-[#000000]/60 mt-0.5">
              {currentDate || "Wednesday, 22 July, 2026"}
            </p>
          </>
        ) : (
          <div />
        )}
      </div>

      <div className="flex items-center gap-4">
        {/* Notification Bell */}
        <button
          className="relative p-2.5 rounded-full bg-white text-[#000000]/70 hover:text-[#3B5BFE] border border-[#B3B3B3]/40 shadow-figma-subtle transition-all duration-200"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#EF6B6B] rounded-full ring-2 ring-white" />
        </button>

        {/* User Profile Chip */}
        <div className="flex items-center gap-3 px-3.5 py-1.5 bg-white rounded-full border border-[#B3B3B3]/40 shadow-figma-subtle">
          <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden border border-slate-300 flex items-center justify-center text-slate-700 font-bold text-sm">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
              alt="Super Admin"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
            <span className="hidden">SA</span>
          </div>
          <span className="text-[12px] font-bold text-[#000000] pr-2">
            Super Admin
          </span>
        </div>

        {/* Logout Quick Action Button */}
        <Link
          href="/login"
          title="Logout"
          className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 text-xs font-bold transition-all shadow-sm"
        >
          <LogOut className="w-4 h-4 text-red-600" />
          <span className="hidden sm:inline">Logout</span>
        </Link>
      </div>
    </header>
  );
}

