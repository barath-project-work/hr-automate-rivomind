"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  ArrowRight,
  FileText,
  CheckCircle2,
  Clock,
} from "lucide-react";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#F2F7FD] text-[#000000] flex flex-col justify-between p-6 sm:p-10 lg:p-14 font-sans relative overflow-x-hidden">
      {/* Top Header Navigation Bar */}
      <header className="max-w-7xl w-full mx-auto flex items-center justify-between z-10 pb-4">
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

        {/* Center Menu Links with Active "About Us" underline */}
        <nav className="hidden md:flex items-center gap-8 text-[14px] font-semibold text-slate-700">
          <Link href="/features" className="hover:text-[#3B5BFE] transition-colors">
            Features
          </Link>
          <Link
            href="/about-us"
            className="text-[#000000] font-bold border-b-2 border-[#3B5BFE] pb-1"
          >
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

      {/* Main Content Area: Large White About Container Card */}
      <main className="max-w-6xl w-full mx-auto my-6 z-10">
        <div className="bg-white rounded-[16px] border border-[#B3B3B3]/30 shadow-xl shadow-blue-500/5 p-8 sm:p-12 lg:p-14 space-y-12">
          {/* Top Section: Left Text + Right Illustration */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Description Column */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl font-black text-[#000000] tracking-tight">
                About Rivo Mind
              </h2>

              <div className="space-y-4 text-[14px] font-medium text-slate-600 leading-relaxed max-w-xl">
                <p>
                  Rivo Mind develops modern solutions that simplify workplace operations.
                </p>
                <p>
                  HR Automation is built to help organizations manage HR process efficiently through a secure, user friendly and streamlined platform.
                </p>
              </div>
            </div>

            {/* Right Illustration Column using connected image5.png from public */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="w-full max-w-lg">
                <img
                  src="/image5.png"
                  alt="About Rivo Mind Team & Workspace Operations"
                  className="w-full h-auto object-contain transition-transform duration-300 hover:scale-[1.01]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/image 5.png";
                  }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Section: 3 Metric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            {/* Metric Card 1: 10+ Project Delivered */}
            <div className="bg-white rounded-[12px] p-6 border border-[#B3B3B3]/40 shadow-sm text-center flex flex-col items-center justify-center space-y-2 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#EFF6FD] text-[#3B5BFE] flex items-center justify-center">
                <FileText className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-2xl font-black text-[#3B5BFE] tracking-tight">
                10+
              </h3>
              <p className="text-[13px] font-bold text-[#000000]">
                Project Delivered
              </p>
            </div>

            {/* Metric Card 2: 100% Client Satisfaction */}
            <div className="bg-white rounded-[12px] p-6 border border-[#B3B3B3]/40 shadow-sm text-center flex flex-col items-center justify-center space-y-2 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#EFF6FD] text-[#3B5BFE] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-2xl font-black text-[#3B5BFE] tracking-tight">
                100%
              </h3>
              <p className="text-[13px] font-bold text-[#000000]">
                Client Satisfaction
              </p>
            </div>

            {/* Metric Card 3: 24*7 Support */}
            <div className="bg-white rounded-[12px] p-6 border border-[#B3B3B3]/40 shadow-sm text-center flex flex-col items-center justify-center space-y-2 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#EFF6FD] text-[#3B5BFE] flex items-center justify-center">
                <Clock className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-2xl font-black text-[#3B5BFE] tracking-tight">
                24*7
              </h3>
              <p className="text-[13px] font-bold text-[#000000]">
                Support
              </p>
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
