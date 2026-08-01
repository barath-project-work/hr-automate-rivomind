"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  ArrowRight,
  GitPullRequest,
  Shield,
  FileText,
  Clock,
  UserCheck,
} from "lucide-react";

export default function FeaturesPage() {
  const featureCards = [
    {
      id: "hr-management",
      icon: Users,
      title: "HR Management",
      description: "Create, manage and organize HR accounts in one place.",
    },
    {
      id: "request-management",
      icon: GitPullRequest,
      title: "Request Management",
      description: "HR can raise requests and admin review and act.",
    },
    {
      id: "employee-overview",
      icon: UserCheck,
      title: "Employee overview",
      description: "Get a quick overview of all employees and HRs.",
    },
    {
      id: "secure-access",
      icon: Shield,
      title: "Secure Access",
      description: "Role based access ensures data privacy and security.",
    },
    {
      id: "reports-insights",
      icon: FileText,
      title: "Reports and Insights",
      description: "Generate reports and gain valuable insights.",
    },
    {
      id: "real-time-dashboard",
      icon: Clock,
      title: "Real Time Dashboard",
      description: "Track key metrics and activities in real time",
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

        {/* Center Menu Links with Active "Features" underline */}
        <nav className="hidden md:flex items-center gap-8 text-[14px] font-semibold text-slate-700">
          <Link
            href="/features"
            className="text-[#000000] font-bold border-b-2 border-[#3B5BFE] pb-1"
          >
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

      {/* Main Content Area: Large White Features Container Card */}
      <main className="max-w-6xl w-full mx-auto my-8 z-10">
        <div className="bg-white rounded-[16px] border border-[#B3B3B3]/30 shadow-xl shadow-blue-500/5 p-8 sm:p-12 lg:p-14">
          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-[#000000] tracking-tight">
              Features
            </h2>
            <p className="text-[14px] font-medium text-slate-500 mt-2">
              Everything you need to manage HR operations with ease
            </p>
          </div>

          {/* 3x2 Feature Cards Grid matching screenshot layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featureCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.id}
                  className="bg-white rounded-[12px] p-7 border border-[#B3B3B3]/40 shadow-sm flex flex-col justify-start hover:shadow-md hover:border-[#3B5BFE]/40 transition-all duration-200 group"
                >
                  {/* Icon Badge */}
                  <div className="w-10 h-10 rounded-[10px] bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/30 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <IconComponent className="w-5 h-5 stroke-[2]" />
                  </div>

                  {/* Card Title */}
                  <h3 className="text-[16px] font-bold text-[#000000] tracking-tight mb-2">
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-[13px] font-medium text-[#000000]/60 leading-relaxed">
                    {card.description}
                  </p>
                </div>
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
