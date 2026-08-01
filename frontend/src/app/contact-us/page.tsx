"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setName("");
        setEmail("");
        setMessage("");
      }, 3000);
    }, 600);
  };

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

        {/* Center Menu Links with Active "Contact Us" underline */}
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
          <Link
            href="/contact-us"
            className="text-[#000000] font-bold border-b-2 border-[#3B5BFE] pb-1"
          >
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

      {/* Main Content Area: Large White Contact Container Card */}
      <main className="max-w-6xl w-full mx-auto my-6 z-10">
        <div className="bg-white rounded-[16px] border border-[#B3B3B3]/30 shadow-xl shadow-blue-500/5 p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Contact Us Info */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="text-3xl font-black text-[#000000] tracking-tight mb-3">
                  Contact Us
                </h2>
                <div className="text-[14px] font-medium text-slate-600 space-y-1">
                  <p>we’d love to hear from you.</p>
                  <p>Reach out to us for any queries or support.</p>
                </div>
              </div>

              {/* 3 Contact Details List matching screenshot */}
              <div className="space-y-4 pt-4">
                {/* Email Item */}
                <div className="flex items-center gap-3.5">
                  <div className="w-5 h-5 flex items-center justify-center text-slate-400 flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-[14px] font-semibold text-[#000000]">
                    rahul.sharma@company.com
                  </span>
                </div>

                {/* Phone Item */}
                <div className="flex items-center gap-3.5">
                  <div className="w-5 h-5 flex items-center justify-center text-slate-400 flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-[14px] font-semibold text-[#000000]">
                    +91 3243 6754
                  </span>
                </div>

                {/* Location Item */}
                <div className="flex items-center gap-3.5">
                  <div className="w-5 h-5 flex items-center justify-center text-slate-400 flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-[14px] font-semibold text-[#000000]">
                    Delhi
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form Box */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="bg-white rounded-[12px] p-7 sm:p-8 border border-[#B3B3B3]/40 max-w-md w-full shadow-sm">
                {submitted ? (
                  <div className="py-8 text-center space-y-3 animate-in zoom-in-95 duration-200">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-[#000000]">
                      Message Sent!
                    </h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Thank you for reaching out. We will get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label className="block text-[13px] font-bold text-[#000000] mb-1.5">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#B3B3B3]/60 text-[13px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:border-transparent transition-all bg-white font-medium"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[13px] font-bold text-[#000000] mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#B3B3B3]/60 text-[13px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:border-transparent transition-all bg-white font-medium"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-[13px] font-bold text-[#000000] mb-1.5">
                        Message
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Type your message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#B3B3B3]/60 text-[13px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:border-transparent transition-all bg-white font-medium resize-none"
                      />
                    </div>

                    {/* Send Message Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 px-6 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[14px] text-white shadow-md transition-all duration-200 disabled:opacity-60 cursor-pointer"
                    >
                      {loading ? "Sending..." : "Send message"}
                    </button>
                  </form>
                )}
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
