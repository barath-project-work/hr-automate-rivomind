"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  GitPullRequest,
  Settings,
  LogOut,
} from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "HRs",
      href: "/admin/hrs",
      icon: Users,
    },
    {
      name: "Requests",
      href: "/admin/requests",
      icon: GitPullRequest,
    },
    {
      name: "Settings",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-[#B3B3B3]/30 min-h-screen p-6 flex flex-col justify-between flex-shrink-0">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-10 pl-1">
          <img
            src="/hr-automate-image.png"
            alt="HR Automate Logo"
            className="w-10 h-10 object-contain flex-shrink-0"
          />
          <div>
            <h1 className="text-[18px] font-bold text-[#000000] leading-tight">
              HR Automate
            </h1>
            <p className="text-[12px] text-[#3B5BFE] font-semibold tracking-wide">
              Smart HR Better workplaces
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-[12px] text-[15px] font-bold transition-all duration-150 ${
                  isActive
                    ? "bg-[#3B5BFE] text-white shadow-md shadow-blue-500/20"
                    : "text-[#000000]/70 hover:text-[#000000] hover:bg-slate-50"
                }`}
              >
                <Icon className="w-5 h-5 stroke-[2.2]" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Branding & Logout */}
      <div className="pt-6 border-t border-slate-100 space-y-4">
        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-2.5 rounded-[12px] font-bold text-[14px] text-red-600 hover:bg-red-50 transition-all border border-red-100"
        >
          <LogOut className="w-4.5 h-4.5 text-red-600" />
          <span>Logout</span>
        </Link>

        <div className="text-[11px] font-medium text-slate-400 pl-1">
          Company Admin Portal
        </div>
      </div>
    </aside>
  );
}
