"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Settings, LogOut } from "lucide-react";

export function SuperAdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      name: "Dashboard",
      href: "/super-admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Admins",
      href: "/super-admin/admins",
      icon: Users,
    },
    {
      name: "Settings",
      href: "/super-admin/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-[#B3B3B3]/40 min-h-screen flex flex-col justify-between p-6">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-10 pl-2">
          <img
            src="/hr-automate-image.png"
            alt="HR Automate Logo"
            className="w-9 h-9 object-contain flex-shrink-0"
          />
          <div>
            <h1 className="text-[18px] font-bold text-[#000000] leading-tight">
              HR Automate
            </h1>
            <p className="text-[12px] text-[#3B5BFE] font-semibold tracking-wide">
              by Rivo Mind
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-[8px] font-medium text-[14px] transition-all duration-200 ${
                  isActive
                    ? "bg-[#3B5BFE] text-white shadow-figma-medium font-semibold"
                    : "text-[#000000]/70 hover:bg-[#EFF6FD] hover:text-[#3B5BFE]"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? "text-white" : "text-[#000000]/60"
                  }`}
                />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer & Logout */}
      <div className="pt-6 border-t border-[#B3B3B3]/40 space-y-4">
        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-2.5 rounded-[8px] font-bold text-[14px] text-red-600 hover:bg-red-50 transition-all border border-red-100"
        >
          <LogOut className="w-4.5 h-4.5 text-red-600" />
          <span>Logout</span>
        </Link>

        <div className="text-[12px] text-[#000000]/50 pl-1">
          <p className="font-semibold text-[#000000]/70">Super Admin Edition</p>
          <p>Rivomind HR Engine v2.0</p>
        </div>
      </div>
    </aside>
  );
}
