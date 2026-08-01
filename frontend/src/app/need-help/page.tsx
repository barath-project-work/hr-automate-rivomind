"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function NeedHelpPage() {
  const router = useRouter();

  const faqs = [
    {
      id: "q1",
      question: "Q1. I forgot my password?",
      answer:
        "If your account is managed by your administrator, click request Password Reset on the login page. Your request will sent to the administrator for approval.",
    },
    {
      id: "q2",
      question: "Q2. I don't know my Employee ID?",
      answer: "Contact your HR Automation administrator.",
    },
    {
      id: "q3",
      question: "Q3. My account is locked what should i do ?",
      answer:
        "If you have entered the wrong password multiple times, your account may be temporarily locked. Contact your administrator to unlock your account.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F0F5FD] text-[#000000] flex flex-col justify-between p-6 sm:p-10 lg:p-14 font-sans relative overflow-x-hidden">
      {/* Top Navigation Header Bar */}
      <header className="max-w-4xl w-full mx-auto flex items-center justify-between z-10 pb-4">
        {/* Prominent Brand Logo & Tagline */}
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:opacity-90 transition-opacity">
            <img
              src="/hr-automate-image.png"
              alt="HR Automate Logo"
              className="w-12 h-12 lg:w-14 lg:h-14 object-contain flex-shrink-0"
            />
          </Link>
          <div>
            <Link href="/" className="hover:opacity-90">
              <h1 className="text-2xl lg:text-3xl font-extrabold text-[#000000] leading-none tracking-tight">
                HR Automate
              </h1>
            </Link>
            <p className="text-xs lg:text-sm font-medium text-slate-500 tracking-normal mt-1">
              Smart HR Better workplaces
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Area: Dedicated White FAQs Container Card */}
      <main className="max-w-4xl w-full mx-auto my-6 z-10">
        <div className="bg-white rounded-[12px] p-8 sm:p-10 border border-[#B3B3B3]/30 shadow-xl shadow-blue-500/5 space-y-6">
          {/* Header Title Section */}
          <div>
            <h2 className="text-[20px] font-bold text-[#000000] tracking-tight">
              Need Help Signing In?
            </h2>
            <p className="text-[13px] font-medium text-[#000000]/60 mt-1">
              We are here to help you access your HR Automation account.
            </p>
          </div>

          {/* FAQs List Section */}
          <div className="space-y-4 pt-2">
            <h3 className="text-[15px] font-bold text-[#000000]">FAQs</h3>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white rounded-[10px] p-5 border border-[#B3B3B3]/40 shadow-sm space-y-2"
                >
                  <h4 className="text-[14px] font-bold text-[#000000]">
                    {faq.question}
                  </h4>
                  <p className="text-[13px] font-normal text-[#000000]/80 leading-relaxed">
                    <span className="font-bold text-[#000000]">Ans.</span>{" "}
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Back Button */}
        <div className="pt-6">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-white border border-[#B3B3B3] font-bold text-[13px] text-[#000000] hover:bg-slate-50 transition-all shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>
      </main>

      {/* Footer Bar */}
      <footer className="max-w-4xl w-full mx-auto pt-6 border-t border-[#B3B3B3]/20 text-center z-10">
        <p className="text-xs font-medium text-slate-500">
          © 2026 Rivo Mind Technologies Pvt. Ltd. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
