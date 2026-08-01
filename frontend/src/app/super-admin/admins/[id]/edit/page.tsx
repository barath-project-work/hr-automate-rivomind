"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Building2,
  Briefcase,
  CalendarCheck,
  Camera,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";

export default function EditAdminPage() {
  const params = useParams();
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Pre-filled Admin Data matching the Figma Edit Admin screenshot
  const [formData, setFormData] = useState({
    id: params?.id || "1",
    fullName: "Rahul Sharma",
    email: "rahul@company.com",
    phoneCountryCode: "+91",
    phoneNumber: "7045 21023",
    username: "rahul.sharma",
    role: "Admin",
    createdOn: "01 July, 2026",
    password: "",
    confirmPassword: "",
    companyName: "ABC Technologies Pvt. Ltd",
    plan: "Enterprise",
    licenseStatus: "Active",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      router.push(`/super-admin/admins/${formData.id}`);
    }, 600);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Title Bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[24px] font-bold text-[#000000] tracking-tight">
            Edit Admin
          </h2>
          <p className="text-[14px] font-normal text-[#000000]/60 mt-0.5">
            Update the admin account details
          </p>
        </div>

        <Link
          href={`/super-admin/admins/${formData.id}`}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#000000]/70 hover:text-[#3B5BFE] px-4 py-2 rounded-[8px] bg-white border border-[#B3B3B3]/40 shadow-figma-subtle transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to View Admin</span>
        </Link>
      </div>

      {/* Main Surface Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-[12px] p-8 border border-[#B3B3B3]/40 shadow-figma-subtle space-y-8"
      >
        {/* SECTION 1: Admin Information */}
        <div className="space-y-5">
          <div className="border-b border-[#B3B3B3]/30 pb-3">
            <h3 className="text-[20px] font-bold text-[#000000]">
              Admin Information
            </h3>
            <p className="text-[14px] font-normal text-[#000000]/50 mt-0.5">
              Edit the basic details of new admin
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Profile Photo Card */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-[#F6F6F6] rounded-[12px] border border-[#B3B3B3]/30 text-center">
              <label className="block text-[14px] font-semibold text-[#000000] w-full text-left mb-4">
                Add profile photo
              </label>

              <div className="relative group cursor-pointer my-2">
                <div className="w-36 h-36 rounded-full bg-[#EFF6FD] border border-[#A5CBF0] flex flex-col items-center justify-center relative overflow-hidden transition-all duration-200 group-hover:border-[#3B5BFE]">
                  <div className="w-16 h-16 rounded-full bg-[#A5CBF0]/30 text-[#3B5BFE] flex items-center justify-center mb-1">
                    <User className="w-10 h-10 stroke-[1.5]" />
                  </div>
                  <span className="text-[12px] font-semibold text-[#3B5BFE] flex items-center gap-1">
                    <Camera className="w-3.5 h-3.5" /> Change Photo
                  </span>
                </div>
              </div>

              <p className="text-[12px] font-normal text-[#000000]/50 mt-2">
                JPG or PNG (max 2MB)
              </p>
            </div>

            {/* Right Column: 2x2 Input Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label className="block text-[14px] font-semibold text-[#000000] mb-1.5">
                  Full name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#000000]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2.5 rounded-[6px] border border-[#B3B3B3] text-[14px] text-[#000000] placeholder:text-[#000000]/40 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-[14px] font-semibold text-[#000000] mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#000000]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2.5 rounded-[6px] border border-[#B3B3B3] text-[14px] text-[#000000] placeholder:text-[#000000]/40 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-[14px] font-semibold text-[#000000] mb-1.5">
                  Phone number
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <select
                      value={formData.phoneCountryCode}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phoneCountryCode: e.target.value,
                        })
                      }
                      className="appearance-none bg-[#F6F6F6] border border-[#B3B3B3] rounded-[6px] px-3 py-2.5 pr-7 text-[12px] font-semibold text-[#000000] focus:outline-none focus:ring-2 focus:ring-[#3B5BFE]"
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#000000]/50 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <div className="relative flex-1">
                    <Phone className="w-4 h-4 text-[#000000]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      value={formData.phoneNumber}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phoneNumber: e.target.value,
                        })
                      }
                      className="w-full pl-10 pr-4 py-2.5 rounded-[6px] border border-[#B3B3B3] text-[14px] text-[#000000] placeholder:text-[#000000]/40 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* User Name */}
              <div>
                <label className="block text-[14px] font-semibold text-[#000000] mb-1.5">
                  User name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#000000]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Enter user name"
                    value={formData.username}
                    onChange={(e) =>
                      setFormData({ ...formData, username: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2.5 rounded-[6px] border border-[#B3B3B3] text-[14px] text-[#000000] placeholder:text-[#000000]/40 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: Account Information */}
        <div className="space-y-5 pt-4">
          <div className="border-b border-[#B3B3B3]/30 pb-3">
            <h3 className="text-[20px] font-bold text-[#000000]">
              Account Information
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Role */}
            <div>
              <label className="block text-[14px] font-semibold text-[#000000] mb-1.5">
                Role
              </label>
              <input
                type="text"
                readOnly
                value={formData.role}
                className="w-full px-4 py-2.5 rounded-[6px] border border-[#B3B3B3] bg-[#F6F6F6] text-[14px] font-semibold text-[#000000]/70 cursor-not-allowed"
              />
            </div>

            {/* Created On */}
            <div>
              <label className="block text-[14px] font-semibold text-[#000000] mb-1.5">
                Created on
              </label>
              <input
                type="text"
                readOnly
                value={formData.createdOn}
                className="w-full px-4 py-2.5 rounded-[6px] border border-[#B3B3B3] bg-[#F6F6F6] text-[14px] font-semibold text-[#000000]/70 cursor-not-allowed"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[14px] font-semibold text-[#000000] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#000000]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter New Password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full pl-10 pr-10 py-2.5 rounded-[6px] border border-[#B3B3B3] text-[14px] text-[#000000] placeholder:text-[#000000]/40 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#000000]/40 hover:text-[#000000]/70"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-[11px] font-normal text-[#000000]/50 mt-1.5">
                Password must be at least 8 characters long and include a number and a special character
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-[14px] font-semibold text-[#000000] mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#000000]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter New Password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full pl-10 pr-10 py-2.5 rounded-[6px] border border-[#B3B3B3] text-[14px] text-[#000000] placeholder:text-[#000000]/40 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#000000]/40 hover:text-[#000000]/70"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-[11px] font-normal text-[#000000]/50 mt-1.5">
                Password must be at least 8 characters long and include a number and a special character
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 3: Organization / Subscription Information */}
        <div className="space-y-5 pt-4">
          <div className="border-b border-[#B3B3B3]/30 pb-3">
            <h3 className="text-[20px] font-bold text-[#000000]">
              Organization / Subscription Information
            </h3>
          </div>

          <div className="p-6 bg-[#F6F6F6] rounded-[12px] border border-[#B3B3B3]/30 grid grid-cols-1 md:grid-cols-3 gap-6 items-center divide-y md:divide-y-0 md:divide-x divide-[#B3B3B3]/30">
            {/* Company Name */}
            <div className="flex items-center gap-4 pt-2 md:pt-0">
              <div className="w-10 h-10 rounded-[8px] bg-[#EFF6FD] text-[#3B5BFE] flex items-center justify-center flex-shrink-0 border border-[#A5CBF0]/40">
                <Building2 className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div>
                <p className="text-[12px] font-normal text-[#000000]/60">
                  Company Name
                </p>
                <h4 className="text-[14px] font-bold text-[#000000] mt-0.5">
                  {formData.companyName}
                </h4>
              </div>
            </div>

            {/* Plan */}
            <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
              <div className="w-10 h-10 rounded-[8px] bg-[#EFF6FD] text-[#3B5BFE] flex items-center justify-center flex-shrink-0 border border-[#A5CBF0]/40">
                <Briefcase className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div>
                <p className="text-[12px] font-normal text-[#000000]/60">Plan</p>
                <h4 className="text-[14px] font-bold text-[#000000] mt-0.5">
                  {formData.plan}
                </h4>
              </div>
            </div>

            {/* License Status */}
            <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
              <div className="w-10 h-10 rounded-[8px] bg-[#EFF6FD] text-[#3B5BFE] flex items-center justify-center flex-shrink-0 border border-[#A5CBF0]/40">
                <CalendarCheck className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div>
                <p className="text-[12px] font-normal text-[#000000]/60">
                  License status
                </p>
                <span className="inline-block mt-0.5 px-3 py-0.5 rounded-full text-[12px] font-semibold bg-[#34C759]/15 text-[#34C759]">
                  {formData.licenseStatus}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Footer Buttons */}
        <div className="pt-6 border-t border-[#B3B3B3]/30 flex items-center justify-end gap-4">
          <Link
            href={`/super-admin/admins/${formData.id}`}
            className="px-6 py-2.5 rounded-[8px] border border-[#B3B3B3] font-semibold text-[16px] text-[#000000]/70 hover:bg-[#F6F6F6] transition-all"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-2.5 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 text-white font-semibold text-[16px] shadow-figma-medium transition-all duration-200 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Admin"}
          </button>
        </div>
      </form>
    </div>
  );
}
