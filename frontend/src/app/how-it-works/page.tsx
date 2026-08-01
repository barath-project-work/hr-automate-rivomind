"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  ArrowRight,
  User,
  Lock,
  ClipboardList,
} from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      stepNumber: "01",
      icon: User,
      title: "Admin creates HR account",
      description: "Admin add HRs and provide secure login access",
    },
    {
      stepNumber: "02",
      icon: Lock,
      title: "HR Log In and manages tasks",
      description: "HRs can manage employees, raise requests and perform daily operations",
    },
    {
      stepNumber: "03",
      icon: ClipboardList,
      title: "Admin reviews requests and monitor activites",
      description: "Admin review requests, takes action and monitors all activities",
    },
  ];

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

        {/* Center Menu Links with Active "How It works" underline */}
        <nav className="hidden md:flex items-center gap-8 text-[14px] font-semibold text-slate-700">
          <Link href="/features" className="hover:text-[#3B5BFE] transition-colors">
            Features
          </Link>
          <Link href="/about-us" className="hover:text-[#3B5BFE] transition-colors">
            About Us
          </Link>
          <Link
            href="/how-it-works"
            className="text-[#000000] font-bold border-b-2 border-[#3B5BFE] pb-1"
          >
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

      {/* Main Content Area: White How It Works Container Card */}
      <main className="max-w-6xl w-full mx-auto my-8 z-10">
        <div className="bg-white rounded-[16px] border border-[#B3B3B3]/30 shadow-xl shadow-blue-500/5 p-8 sm:p-14 lg:p-16">
          {/* Header Title */}
          <div className="text-center mb-14 sm:mb-16">
            <h2 className="text-3xl font-black text-[#000000] tracking-tight">
              How it works
            </h2>
            <p className="text-[14px] font-medium text-slate-500 mt-2">
              A simple process to streamline HR operations.
            </p>
          </div>

          {/* Stepper Workflow sequence matching exact screenshot */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 relative max-w-4xl mx-auto">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <React.Fragment key={step.stepNumber}>
                  {/* Step Item Box */}
                  <div className="flex flex-col items-center text-center flex-1 max-w-xs z-10">
                    {/* Circle Icon Badge */}
                    <div className="w-24 h-24 rounded-full bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/30 shadow-sm flex items-center justify-center mb-6 hover:scale-105 transition-transform">
                      <StepIcon className="w-9 h-9 stroke-[2]" />
                    </div>

                    {/* Step Number */}
                    <span className="text-[18px] font-extrabold text-[#3B5BFE] tracking-wide mb-2">
                      {step.stepNumber}
                    </span>

                    {/* Step Title */}
                    <h3 className="text-[16px] font-bold text-[#000000] tracking-tight leading-snug mb-2.5 max-w-[210px]">
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p className="text-[13px] font-medium text-[#000000]/60 leading-relaxed max-w-[230px]">
                      {step.description}
                    </p>
                  </div>

                  {/* Horizontal Connecting Dashed Line between steps */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block w-24 sm:w-32 border-t-2 border-dashed border-[#B3B3B3]/60 self-center -mt-24 flex-shrink-0" />
                  )}
                </React.Fragment>
              );
            })}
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
