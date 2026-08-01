"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  ArrowRight,
  Sparkles,
  Bell,
  ChevronDown,
  LayoutDashboard,
  UserCheck,
  ClipboardList,
  Settings,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F2F7FD] text-[#000000] flex flex-col justify-between p-6 sm:p-10 lg:p-14 font-sans relative overflow-x-hidden">
      {/* Top Header Navigation Bar */}
      <header className="max-w-7xl w-full mx-auto flex items-center justify-between z-10 pb-6">
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <Link href="/" className="hover:opacity-90 transition-opacity">
            <img
              src="/hr-automate-image.png"
              alt="HR Automate Logo"
              className="w-12 h-12 object-contain flex-shrink-0"
            />
          </Link>
          <div>
            <Link href="/" className="hover:opacity-90">
              <h1 className="text-2xl font-bold text-[#000000] leading-none tracking-tight">
                HR Automate
              </h1>
            </Link>
            <p className="text-[13px] font-semibold text-[#3B5BFE] tracking-normal mt-0.5">
              by Rivo Mind
            </p>
          </div>
        </div>

        {/* Center Menu Links pointing to dedicated separate pages */}
        <nav className="hidden md:flex items-center gap-8 text-[14px] font-semibold text-slate-700">
          <Link href="/features" className="hover:text-[#3B5BFE] transition-colors">
            Features
          </Link>
          <Link href="/about-us" className="hover:text-[#3B5BFE] transition-colors">
            About Us
          </Link>
          <Link href="/how-it-works" className="hover:text-[#3B5BFE] transition-colors">
            How It works
          </Link>
          <Link href="/contact-us" className="hover:text-[#3B5BFE] transition-colors">
            Contact Us
          </Link>
        </nav>

        {/* Top Right Login Action Button -> Navigates to /login */}
        <Link
          href="/login"
          className="flex items-center gap-2 bg-[#3B5BFE] hover:bg-blue-700 text-white font-bold text-[14px] px-6 py-2.5 rounded-xl shadow-lg shadow-blue-600/25 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
        >
          <span>Login</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-8 z-10">
        {/* Left Hero Content */}
        <div className="lg:col-span-5 space-y-6">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 bg-[#EFF6FD] text-[#3B5BFE] font-semibold text-[13px] px-4 py-1.5 rounded-full border border-[#A5CBF0]/40 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#3B5BFE]" />
            <span>Smart HR. Better Workplaces.</span>
          </div>

          {/* Headline */}
          <div className="space-y-1">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#000000] tracking-tight leading-[1.1]">
              Simplify HR,
            </h2>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#3B5BFE] tracking-tight leading-[1.1]">
              Focus on People.
            </h2>
          </div>

          {/* Description */}
          <p className="text-base text-slate-600 font-normal leading-relaxed max-w-md pt-1">
            HR Automate by Rivo Mind helps you manage HRs, requests and workplace operations with ease. Save time, reduce manual work and focus on what matters most.
          </p>

          {/* Action Button Row */}
          <div className="pt-2 flex items-center gap-4">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-[#3B5BFE] hover:bg-blue-700 text-white font-bold text-[15px] px-7 py-3.5 rounded-xl shadow-xl shadow-blue-600/30 transition-all duration-200 hover:scale-[1.02]"
            >
              <span>Get Started & Login</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </Link>
          </div>
        </div>

        {/* Right Hero Preview Mockup Graphic */}
        <div className="lg:col-span-7 relative flex justify-center lg:justify-end">
          {/* Soft circular blue background accent shape */}
          <div className="w-[420px] h-[420px] sm:w-[500px] sm:h-[500px] bg-[#A5CBF0]/40 rounded-full absolute -right-4 -bottom-6 -z-10 blur-xl" />

          {/* Floating UI Dashboard Mockup Card */}
          <div className="bg-white rounded-[20px] border border-slate-200/80 shadow-2xl shadow-blue-600/15 p-6 w-full max-w-2xl text-xs space-y-5 animate-in fade-in duration-300">
            {/* Top Mockup Header Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <img
                  src="/hr-automate-image.png"
                  alt="HR Automate Logo"
                  className="w-6 h-6 object-contain"
                />
                <span className="font-bold text-slate-900 text-sm">HR Automate</span>
              </div>

              <div className="font-bold text-slate-900 text-xs flex items-center gap-1">
                <span>Welcome back, Admin!</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-full bg-slate-100 text-slate-600">
                  <Bell className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-full border border-slate-200 font-semibold text-[11px]">
                  <div className="w-5 h-5 rounded-full bg-slate-300 flex items-center justify-center text-[9px] font-bold">
                    A
                  </div>
                  <span>Admin</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Sidebar + Main Grid Mockup View */}
            <div className="grid grid-cols-12 gap-4">
              {/* Mini Sidebar */}
              <div className="col-span-3 space-y-2 pr-2 border-r border-slate-100">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-[#EFF6FD] text-[#3B5BFE] font-bold">
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </div>
                <div className="flex items-center gap-2 p-2 text-slate-600 font-medium">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>HRs</span>
                </div>
                <div className="flex items-center gap-2 p-2 text-slate-600 font-medium">
                  <ClipboardList className="w-3.5 h-3.5" />
                  <span>Requests</span>
                </div>
                <div className="flex items-center gap-2 p-2 text-slate-600 font-medium">
                  <Settings className="w-3.5 h-3.5" />
                  <span>Settings</span>
                </div>
              </div>

              {/* Mini Main Content Area */}
              <div className="col-span-9 space-y-4">
                {/* 4 Cards Grid */}
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <p className="text-[9px] text-slate-500 font-medium">Total HRs</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">3</p>
                    <p className="text-[8px] text-emerald-600 font-semibold">+2 this month</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <p className="text-[9px] text-slate-500 font-medium">Active HRs</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">3</p>
                    <p className="text-[8px] text-emerald-600 font-semibold">100% this month</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <p className="text-[9px] text-slate-500 font-medium">Total Employees</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">24</p>
                    <p className="text-[8px] text-[#3B5BFE] font-semibold">+2 this month</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <p className="text-[9px] text-slate-500 font-medium">Pending Requests</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">2</p>
                    <p className="text-[8px] text-amber-600 font-semibold">+2 this month</p>
                  </div>
                </div>

                {/* Table Mockup */}
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 mb-2">
                    <span className="font-bold text-slate-900 text-[11px]">Pending Requests</span>
                    <span className="text-[9px] font-bold text-[#3B5BFE]">View All Requests</span>
                  </div>
                  <table className="w-full text-left text-[9px]">
                    <thead>
                      <tr className="text-slate-400 font-bold border-b border-slate-200/60">
                        <th className="pb-1">USER</th>
                        <th className="pb-1">TYPE</th>
                        <th className="pb-1">SUBMITTED</th>
                        <th className="pb-1 text-center">ACTION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/40 text-slate-700 font-medium">
                      <tr>
                        <td className="py-1">abc_hr</td>
                        <td className="py-1">Password request</td>
                        <td className="py-1">22 JULY 2026</td>
                        <td className="py-1 text-center">
                          <span className="bg-[#3B5BFE] text-white px-2 py-0.5 rounded text-[8px] font-bold">Review</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-1">abc_hr</td>
                        <td className="py-1">Password request</td>
                        <td className="py-1">22 JULY 2026</td>
                        <td className="py-1 text-center">
                          <span className="bg-[#3B5BFE] text-white px-2 py-0.5 rounded text-[8px] font-bold">Review</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-1">abc_hr</td>
                        <td className="py-1">Password request</td>
                        <td className="py-1">22 JULY 2026</td>
                        <td className="py-1 text-center">
                          <span className="bg-[#3B5BFE] text-white px-2 py-0.5 rounded text-[8px] font-bold">Review</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Bar */}
      <footer className="max-w-7xl w-full mx-auto pt-6 border-t border-[#B3B3B3]/30 text-center z-10">
        <p className="text-xs font-medium text-slate-500">
          © 2026 Rivo Mind Technologies Pvt. Ltd. All rights reserved
        </p>
      </footer>
    </div>
  );
}
