"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  User,
  Lock,
  Eye,
  EyeOff,
  HelpCircle,
  X,
  Send,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Modals state
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const [contactForm, setContactForm] = useState({
    fullName: "",
    email: "",
    organization: "",
    reason: "New Account Access",
  });

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Automatic login routing based on entered credentials
    setTimeout(() => {
      setLoading(false);
      const inputLower = email.toLowerCase().trim();

      if (inputLower.includes("super")) {
        router.push("/super-admin/dashboard");
      } else if (inputLower.includes("hr")) {
        router.push("/hr/dashboard");
      } else {
        // Default to Client Admin Portal (admin@company.com / admin)
        router.push("/admin/dashboard");
      }
    }, 600);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSubmitted(true);
    setTimeout(() => {
      setRequestSubmitted(false);
      setIsContactOpen(false);
      setContactForm({
        fullName: "",
        email: "",
        organization: "",
        reason: "New Account Access",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F0F5FD] text-[#000000] flex flex-col justify-between p-8 sm:p-10 lg:p-14 font-sans relative overflow-x-hidden">
      {/* Top Navigation Header Bar */}
      <header className="max-w-7xl w-full mx-auto flex items-center justify-between z-10 pb-4">
        {/* Prominent Large Brand Logo & Tagline */}
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:opacity-90 transition-opacity">
            <img
              src="/hr-automate-image.png"
              alt="HR Automate Logo"
              className="w-14 h-14 lg:w-16 lg:h-16 object-contain flex-shrink-0"
            />
          </Link>
          <div>
            <Link href="/" className="hover:opacity-90">
              <h1 className="text-3xl lg:text-4xl font-extrabold text-[#000000] leading-none tracking-tight">
                HR Automate
              </h1>
            </Link>
            <p className="text-base lg:text-lg font-medium text-slate-600 tracking-normal mt-1">
              Smart HR Better workplaces
            </p>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-semibold text-slate-700 hover:text-[#3B5BFE] flex items-center gap-1.5 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/need-help"
            className="text-base font-semibold text-[#3B5BFE] hover:underline flex items-center gap-2 transition-all"
          >
            <HelpCircle className="w-5 h-5" />
            <span>Need help?</span>
          </Link>
        </div>
      </header>

      {/* Main Grid Section */}
      <main className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-6 z-10">
        {/* Left Column: Hero Text & Blended Image Mockup */}
        <div className="lg:col-span-7 space-y-6 pt-2">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#000000] tracking-tight leading-[1.15]">
              Streamline People <br />
              Simplify HR
            </h2>
            <p className="text-lg sm:text-xl font-medium text-slate-600 max-w-xl">
              A complete HR automation solution to manage workforce directly
            </p>
          </div>

          {/* Connected Public Image Mockup */}
          <div className="pt-2 max-w-2xl relative">
            <img
              src="/image1.png"
              alt="HR Automate Dashboard & Team Overview"
              className="w-full h-auto object-contain transition-transform duration-300"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/image 1.png";
              }}
            />
          </div>
        </div>

        {/* Right Column: Crisp Rectangular Welcome Back Box (No Rounded Curves) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="bg-white rounded-[6px] p-9 sm:p-11 border border-[#D0D7DE] shadow-xl shadow-blue-500/5 max-w-md w-full relative">
            {/* Form Header */}
            <div className="text-center mb-8">
              <h3 className="text-3xl font-extrabold text-[#000000] tracking-tight">
                Welcome Back!
              </h3>
              <p className="text-sm font-medium text-slate-600 mt-1.5">
                Login to your account to continue
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSignIn} className="space-y-6">
              {/* Email or Employee ID */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  Email or Employee ID
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your email or employee ID"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-[6px] border border-[#C0C7D0] text-sm text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:border-transparent transition-all bg-white font-medium"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 rounded-[6px] border border-[#C0C7D0] text-sm text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:border-transparent transition-all bg-white font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-[6px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-base text-white shadow-md transition-all duration-200 mt-2 disabled:opacity-60 cursor-pointer"
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
            </form>

            {/* Footer Prompt */}
            <div className="mt-9 pt-6 flex items-center justify-between text-sm border-t border-slate-100">
              <span className="font-medium text-slate-600">
                New to HR automate?
              </span>
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="font-bold text-[#000000] hover:text-[#3B5BFE] transition-colors"
              >
                Contact Admin
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Branding Bar */}
      <footer className="max-w-7xl w-full mx-auto pt-6 flex flex-wrap items-center justify-between text-xs text-slate-500 border-t border-slate-200/60 z-10">
        <p>© 2026 Rivo Mind Technologies Pvt. Ltd. All rights reserved.</p>
        <div className="flex items-center gap-4 font-medium">
          <button onClick={() => setIsHelpOpen(true)} className="hover:underline">
            Privacy Policy
          </button>
          <span>•</span>
          <button onClick={() => setIsHelpOpen(true)} className="hover:underline">
            Terms of Service
          </button>
        </div>
      </footer>

      {/* Help Modal */}
      {isHelpOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-slate-200 shadow-2xl relative space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2.5 font-bold text-slate-900 text-base">
                <HelpCircle className="w-5 h-5 text-[#3B5BFE]" />
                <span>HR Automate Support</span>
              </div>
              <button
                onClick={() => setIsHelpOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Welcome to the Rivomind HR Automation Platform. If you are a Super Admin, Company Admin, or HR Recruiter, enter your registered email address or employee ID to sign in.
            </p>
            <div className="p-3 bg-blue-50 rounded-lg text-xs text-blue-700 font-medium">
              💡 Need technical assistance or credential resets? Contact your organization administrator or reach support at <span className="font-bold">support@rivomind.com</span>.
            </div>
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsHelpOpen(false)}
                className="px-5 py-2 text-xs font-bold text-white bg-[#3B5BFE] rounded-lg hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Admin Modal */}
      {isContactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl max-w-md w-full p-6 border border-slate-200 shadow-2xl relative">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <div className="flex items-center gap-2.5 font-bold text-slate-900 text-base">
                <ShieldCheck className="w-5 h-5 text-[#3B5BFE]" />
                <span>Contact System Administrator</span>
              </div>
              <button
                onClick={() => setIsContactOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {requestSubmitted ? (
              <div className="py-8 text-center space-y-3 animate-in zoom-in-95 duration-200">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Request Submitted!
                </h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Your access request ticket has been dispatched to the platform admin. You will receive an email once approved.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Sharma"
                    value={contactForm.fullName}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, fullName: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 text-slate-900 focus:ring-2 focus:ring-[#3B5BFE] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ananya@company.com"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 text-slate-900 focus:ring-2 focus:ring-[#3B5BFE] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Acme Corp"
                    value={contactForm.organization}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        organization: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 text-slate-900 focus:ring-2 focus:ring-[#3B5BFE] focus:outline-none"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end gap-2 border-t">
                  <button
                    type="button"
                    onClick={() => setIsContactOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-[#3B5BFE] hover:bg-blue-700 rounded-lg shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
