"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Camera,
  CheckCircle2,
} from "lucide-react";

export default function AddNewHRPage() {
  const router = useRouter();

  // Form fields state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProfilePhoto(URL.createObjectURL(file));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      alert("Please fill in all required fields.");
      return;
    }

    setToastMessage(`HR Account for ${fullName} created successfully!`);
    setTimeout(() => {
      router.push("/admin/hrs");
    }, 1500);
  };

  return (
    <div className="max-w-6xl space-y-8 animate-in fade-in duration-200 pb-16 font-sans">
      {/* Top Header Title */}
      <div>
        <h2 className="text-[24px] font-bold text-[#000000] tracking-tight">
          Add New HR
        </h2>
        <p className="text-[14px] font-normal text-slate-500 mt-1">
          Create a new HR account by filling in the details below
        </p>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[14px] font-medium flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Form Container Card */}
      <form
        onSubmit={handleFormSubmit}
        className="bg-white rounded-[16px] p-8 sm:p-10 border border-[#B3B3B3]/40 shadow-sm space-y-8"
      >
        {/* Section Header */}
        <div>
          <h3 className="text-[16px] font-bold text-[#000000]">
            HR Information
          </h3>
          <p className="text-[13px] font-normal text-slate-400 mt-0.5 pb-4 border-b border-slate-100">
            Enter the basic details of new HR
          </p>
        </div>

        {/* Profile Photo & Form Fields Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Add Profile Photo Box */}
          <div className="lg:col-span-4 space-y-2">
            <label className="block text-[14px] font-normal text-[#000000]">
              Add profile photo
            </label>

            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                id="photo-upload-input"
                className="hidden"
              />

              <label
                htmlFor="photo-upload-input"
                className="w-full sm:w-56 h-56 rounded-[16px] bg-[#EFF6FD] border border-[#B3B3B3]/40 flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:bg-slate-100/80 transition-all group"
              >
                {profilePhoto ? (
                  <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-[#3B5BFE]">
                    <img
                      src={profilePhoto}
                      alt="Uploaded HR Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-full bg-[#3B5BFE]/10 text-[#3B5BFE] border border-[#3B5BFE]/20 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Camera className="w-8 h-8 stroke-[2]" />
                  </div>
                )}

                <span className="text-[14px] font-bold text-[#000000] mt-1">
                  {profilePhoto ? "Change Photo" : "Upload Photo"}
                </span>
                <span className="text-[11px] font-normal text-slate-400 mt-1">
                  .JPG, PNG (max 2MB)
                </span>
              </label>
            </div>
          </div>

          {/* Right Column: 2x2 Form Fields Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Field 1: Full name */}
            <div>
              <label className="block text-[14px] font-normal text-[#000000] mb-2">
                Full name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#000000]/40 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-[8px] border border-[#B3B3B3]/60 text-[14px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
                />
              </div>
            </div>

            {/* Field 2: Email address */}
            <div>
              <label className="block text-[14px] font-normal text-[#000000] mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#000000]/40 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-[8px] border border-[#B3B3B3]/60 text-[14px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
                />
              </div>
            </div>

            {/* Field 3: Phone number */}
            <div>
              <label className="block text-[14px] font-normal text-[#000000] mb-2">
                Phone number
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-shrink-0">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="px-3 py-3 rounded-[8px] border border-[#B3B3B3]/60 text-[14px] font-semibold text-[#000000] bg-white focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] cursor-pointer appearance-none pr-7"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                  </select>
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-xs">
                    ▾
                  </span>
                </div>

                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] border border-[#B3B3B3]/60 text-[14px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Field 4: User name */}
            <div>
              <label className="block text-[14px] font-normal text-[#000000] mb-2">
                User name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#000000]/40 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Enter user name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-[8px] border border-[#B3B3B3]/60 text-[14px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Password Field */}
        <div className="pt-2">
          <label className="block text-[14px] font-normal text-[#000000] mb-2">
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#000000]/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Enter your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-11 pr-11 py-3 rounded-[8px] border border-[#B3B3B3]/60 text-[14px] text-[#000000] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          <p className="text-[12px] font-normal text-slate-400 mt-1.5">
            Password must be at least 8 characters long and include a number and a special character
          </p>
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center justify-end gap-5 pt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={() => router.push("/admin/hrs")}
            className="px-8 py-3 rounded-[8px] bg-white border border-[#B3B3B3] font-medium text-[14px] text-[#000000] hover:bg-slate-50 transition-all shadow-sm cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[14px] text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
          >
            Create HR Account
          </button>
        </div>
      </form>
    </div>
  );
}
