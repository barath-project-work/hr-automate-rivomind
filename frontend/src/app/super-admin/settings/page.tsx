"use client";

import React, { useState } from "react";
import {
  User,
  Mail,
  Bell,
  Users,
  Plus,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  Paperclip,
  Link as LinkIcon,
  CheckCircle2,
} from "lucide-react";

export default function SuperAdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<
    "profile" | "email-templates" | "notifications" | "hr-quota"
  >("email-templates");

  // Email Templates State
  const [recipient, setRecipient] = useState("rahul.sharma@abc.com");
  const [subject, setSubject] = useState("Welcome Email");
  const [emailBody, setEmailBody] = useState(
    `Hello {{employee name}}
Welcome to {{Company name}}
Your HR Automate account has been created

Username: {{username}}
Password: {{password}}

Regards
{{Company Name}} Team`
  );

  // My Profile State
  const [profileName, setProfileName] = useState("Super Admin");
  const [profileEmail, setProfileEmail] = useState("superadmin@privomind.com");
  const [profilePhone, setProfilePhone] = useState("+91 98765 43210");

  // HR Quota & Limits State
  const [defaultHRQuota, setDefaultHRQuota] = useState(5);
  const [allowGuestRequests, setAllowGuestRequests] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  // Notification Preferences State
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [systemNotifications, setSystemNotifications] = useState(true);
  const [loginAlerts, setLoginAlerts] = useState(true);

  // Success Notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleUpdateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Email template updated successfully!");
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Profile details saved successfully!");
  };

  const handleSaveQuota = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("HR quota & global settings updated!");
  };

  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Notification preferences updated!");
  };

  return (
    <div className="max-w-6xl space-y-6 animate-in fade-in duration-200 pb-12">
      {/* Header Bar */}
      <div>
        <h2 className="text-[24px] font-bold text-[#000000] tracking-tight">
          Settings
        </h2>
        <p className="text-[14px] font-normal text-[#000000]/60 mt-0.5">
          Manage your profile, preferences and platform settings
        </p>
      </div>

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 2-Column Settings Layout matching exact Figma screenshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side Navigation Tab List */}
        <div className="lg:col-span-4 bg-white rounded-[16px] p-4 border border-[#B3B3B3]/40 shadow-sm space-y-2">
          {/* Tab 1: My Profile */}
          <button
            onClick={() => setActiveTab("profile")}
            className={`w-full text-left p-4 rounded-[12px] flex items-center gap-3.5 transition-all ${
              activeTab === "profile"
                ? "bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/60 shadow-sm"
                : "text-[#000000]/70 hover:bg-slate-50"
            }`}
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                activeTab === "profile"
                  ? "bg-[#3B5BFE] text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <User className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[15px] font-bold tracking-tight">
                My Profile
              </h4>
              <p className="text-[12px] font-normal opacity-70">
                Manage your personal details
              </p>
            </div>
          </button>

          {/* Tab 2: Email Templates (Default Active) */}
          <button
            onClick={() => setActiveTab("email-templates")}
            className={`w-full text-left p-4 rounded-[12px] flex items-center gap-3.5 transition-all ${
              activeTab === "email-templates"
                ? "bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/60 shadow-sm"
                : "text-[#000000]/70 hover:bg-slate-50"
            }`}
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                activeTab === "email-templates"
                  ? "bg-[#3B5BFE] text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[15px] font-bold tracking-tight">
                Email Templates
              </h4>
              <p className="text-[12px] font-normal opacity-70">
                Customize system emails
              </p>
            </div>
          </button>

          {/* Tab 3: Notifications */}
          <button
            onClick={() => setActiveTab("notifications")}
            className={`w-full text-left p-4 rounded-[12px] flex items-center gap-3.5 transition-all ${
              activeTab === "notifications"
                ? "bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/60 shadow-sm"
                : "text-[#000000]/70 hover:bg-slate-50"
            }`}
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                activeTab === "notifications"
                  ? "bg-[#3B5BFE] text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[15px] font-bold tracking-tight">
                Notifications
              </h4>
              <p className="text-[12px] font-normal opacity-70">
                Manage email notifications
              </p>
            </div>
          </button>

          {/* Tab 4: HR Quota & Limits (Integrated section) */}
          <button
            onClick={() => setActiveTab("hr-quota")}
            className={`w-full text-left p-4 rounded-[12px] flex items-center gap-3.5 transition-all ${
              activeTab === "hr-quota"
                ? "bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/60 shadow-sm"
                : "text-[#000000]/70 hover:bg-slate-50"
            }`}
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                activeTab === "hr-quota"
                  ? "bg-[#3B5BFE] text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[15px] font-bold tracking-tight">
                HR Quota & Limits
              </h4>
              <p className="text-[12px] font-normal opacity-70">
                Manage HR counts & quotas
              </p>
            </div>
          </button>
        </div>

        {/* Right Side Content Panel */}
        <div className="lg:col-span-8 bg-white rounded-[16px] p-7 sm:p-8 border border-[#B3B3B3]/40 shadow-sm min-h-[520px]">
          {/* CONTENT 1: Email Templates View (Exact match to screenshot) */}
          {activeTab === "email-templates" && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {/* Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
                <div>
                  <h3 className="text-[18px] font-bold text-[#000000] tracking-tight">
                    Edit Email Templates
                  </h3>
                  <p className="text-[13px] font-normal text-[#000000]/60 mt-0.5">
                    Manage and customize all email templates sent from the system
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => showToast("Add Template modal opened")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[13px] text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Add Template</span>
                </button>
              </div>

              {/* Form Fields */}
              <form onSubmit={handleUpdateTemplate} className="space-y-5">
                {/* To Field */}
                <div className="grid grid-cols-12 gap-3 items-center">
                  <label className="col-span-2 text-[13px] font-bold text-[#000000]/80">
                    To
                  </label>
                  <input
                    type="email"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="col-span-10 px-4 py-2 rounded-[8px] border border-[#B3B3B3]/50 text-[13px] text-[#000000] focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
                  />
                </div>

                {/* Subject Field */}
                <div className="grid grid-cols-12 gap-3 items-center">
                  <label className="col-span-2 text-[13px] font-bold text-[#000000]/80">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="col-span-10 px-4 py-2 rounded-[8px] border border-[#B3B3B3]/50 text-[13px] text-[#000000] focus:outline-none focus:ring-2 focus:ring-[#3B5BFE] bg-white font-medium"
                  />
                </div>

                {/* Rich Text Editor Container */}
                <div className="border border-[#B3B3B3]/50 rounded-[10px] overflow-hidden bg-white">
                  {/* Toolbar */}
                  <div className="px-4 py-2 bg-slate-50 border-b border-[#B3B3B3]/40 flex items-center gap-4 text-xs font-semibold text-slate-700">
                    <span className="cursor-pointer font-bold text-slate-800">
                      Paragraph ▾
                    </span>
                    <span className="w-px h-4 bg-slate-300 mx-1" />
                    <button
                      type="button"
                      className="p-1 hover:bg-slate-200 rounded"
                    >
                      <Bold className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      className="p-1 hover:bg-slate-200 rounded"
                    >
                      <Italic className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      className="p-1 hover:bg-slate-200 rounded"
                    >
                      <Underline className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-px h-4 bg-slate-300 mx-1" />
                    <button
                      type="button"
                      className="p-1 hover:bg-slate-200 rounded"
                    >
                      <AlignLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      className="p-1 hover:bg-slate-200 rounded"
                    >
                      <AlignCenter className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-px h-4 bg-slate-300 mx-1" />
                    <button
                      type="button"
                      className="p-1 hover:bg-slate-200 rounded"
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      className="p-1 hover:bg-slate-200 rounded"
                    >
                      <LinkIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Editor Textarea */}
                  <textarea
                    rows={10}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    className="w-full p-5 text-[13px] text-[#000000] focus:outline-none bg-white font-mono leading-relaxed resize-none"
                  />
                </div>

                {/* Footer Buttons Bar */}
                <div className="flex items-center justify-end gap-4 pt-4 border-t border-[#B3B3B3]/20">
                  <button
                    type="button"
                    onClick={() =>
                      setEmailBody(`Hello {{employee name}}
Welcome to {{Company name}}
Your HR Automate account has been created

Username: {{username}}
Password: {{password}}

Regards
{{Company Name}} Team`)
                    }
                    className="px-7 py-2.5 rounded-[8px] bg-white border border-[#B3B3B3] font-semibold text-[13px] text-[#000000]/80 hover:bg-slate-50 transition-all shadow-sm"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-8 py-2.5 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[13px] text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* CONTENT 2: My Profile View */}
          {activeTab === "profile" && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div>
                <h3 className="text-[18px] font-bold text-[#000000] tracking-tight">
                  My Profile
                </h3>
                <p className="text-[13px] font-normal text-[#000000]/60 mt-0.5">
                  Update your personal details and account info
                </p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-[13px] font-bold text-[#000000] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[8px] border border-[#B3B3B3]/50 text-[13px] font-semibold text-[#000000]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-[#000000] mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[8px] border border-[#B3B3B3]/50 text-[13px] font-semibold text-[#000000]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-[#000000] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[8px] border border-[#B3B3B3]/50 text-[13px] font-semibold text-[#000000]"
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="px-8 py-2.5 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[13px] text-white shadow-md cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* CONTENT 3: Notifications View */}
          {activeTab === "notifications" && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div>
                <h3 className="text-[18px] font-bold text-[#000000] tracking-tight">
                  Notification Preferences
                </h3>
                <p className="text-[13px] font-normal text-[#000000]/60 mt-0.5">
                  Manage your system alerts and email dispatch rules
                </p>
              </div>

              <form onSubmit={handleSaveNotifications} className="space-y-6 max-w-xl">
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div>
                    <p className="text-[14px] font-bold text-[#000000]">
                      Email Alerts
                    </p>
                    <p className="text-[12px] text-[#000000]/60">
                      Receive email notifications for password reset requests and system activity.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    className="w-5 h-5 accent-[#3B5BFE] rounded cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div>
                    <p className="text-[14px] font-bold text-[#000000]">
                      System Notifications
                    </p>
                    <p className="text-[12px] text-[#000000]/60">
                      Show in-app bell notifications for new admin registrations.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={systemNotifications}
                    onChange={(e) => setSystemNotifications(e.target.checked)}
                    className="w-5 h-5 accent-[#3B5BFE] rounded cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div>
                    <p className="text-[14px] font-bold text-[#000000]">
                      Security & Login Alerts
                    </p>
                    <p className="text-[12px] text-[#000000]/60">
                      Get instant alert notifications when someone logs in from a new device.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={loginAlerts}
                    onChange={(e) => setLoginAlerts(e.target.checked)}
                    className="w-5 h-5 accent-[#3B5BFE] rounded cursor-pointer"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-8 py-2.5 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[13px] text-white shadow-md cursor-pointer"
                  >
                    Save Preferences
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* CONTENT 4: HR Quota & Limits (Integrated section) */}
          {activeTab === "hr-quota" && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div>
                <h3 className="text-[18px] font-bold text-[#000000] tracking-tight">
                  HR Quota & Admin Limits
                </h3>
                <p className="text-[13px] font-normal text-[#000000]/60 mt-0.5">
                  Configure default HR seat quotas and SaaS security rules
                </p>
              </div>

              <form onSubmit={handleSaveQuota} className="space-y-6 max-w-xl">
                <div className="p-5 rounded-[12px] bg-[#EFF6FD] border border-[#A5CBF0]/40 space-y-3">
                  <label className="block text-[13px] font-bold text-[#000000]">
                    Default Max HR Seat Quota
                  </label>
                  <p className="text-[12px] text-[#000000]/70">
                    Maximum HR accounts allocated to new client Company Admins upon account creation.
                  </p>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={defaultHRQuota}
                    onChange={(e) =>
                      setDefaultHRQuota(parseInt(e.target.value) || 5)
                    }
                    className="w-36 px-4 py-2 rounded-[8px] border border-[#B3B3B3]/50 text-[14px] font-bold text-[#000000] bg-white focus:ring-2 focus:ring-[#3B5BFE]"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <div>
                      <p className="text-[14px] font-bold text-[#000000]">
                        Allow Guest Access Requests
                      </p>
                      <p className="text-[12px] text-[#000000]/60">
                        Enables guest users to submit ticket requests on the login portal.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={allowGuestRequests}
                      onChange={(e) => setAllowGuestRequests(e.target.checked)}
                      className="w-5 h-5 accent-[#3B5BFE] rounded cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <div>
                      <p className="text-[14px] font-bold text-[#000000]">
                        Maintenance Mode
                      </p>
                      <p className="text-[12px] text-[#000000]/60">
                        Restricts system access for non-Super Admin users during updates.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={maintenanceMode}
                      onChange={(e) => setMaintenanceMode(e.target.checked)}
                      className="w-5 h-5 accent-rose-600 rounded cursor-pointer"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-8 py-2.5 rounded-[8px] bg-[#3B5BFE] hover:bg-blue-700 font-bold text-[13px] text-white shadow-md cursor-pointer"
                  >
                    Save Quota Settings
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
