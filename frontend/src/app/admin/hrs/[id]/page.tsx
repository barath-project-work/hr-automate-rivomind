"use client";

import React, { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Calendar,
  UserCheck,
  Shield,
  Clock,
  Building2,
  Briefcase,
  MapPin,
  Edit,
  Ban,
  ArrowLeft,
  Info,
} from "lucide-react";

export default function ViewHRProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);

  // Sample HR Profile details matching Figma screenshot
  const hrProfile = {
    id: resolvedParams.id,
    name: "Rahul Sharma",
    username: "rahul.sharma",
    email: "rahul@company.com",
    workEmail: "rahul.sharma@abc.com",
    phone: "+91 3456 7867",
    workPhone: "9999 33343",
    role: "HR",
    jobTitle: "Senior HR Executive",
    status: "Active",
    joinedOn: "01 July, 2026, 10:30AM",
    createdOn: "01 July, 2026, 10:30AM",
    lastLogin: "25 July, 2026, 1:30PM",
    createdBy: "Admin",
    companyName: "ABC Technologies Pvt. Ltd",
    department: "Human Resources",
    location: "Delhi, India",
  };

  return (
    <div className="max-w-6xl space-y-6 animate-in fade-in duration-200 pb-12">
      {/* Top Header Title */}
      <div>
        <h2 className="text-[24px] font-bold text-[#000000] tracking-tight">
          HR Profile
        </h2>
      </div>

      {/* Top Profile Card Container */}
      <div className="bg-white rounded-[16px] p-8 border border-[#B3B3B3]/40 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Avatar Placeholder (No photo, clean initials avatar) */}
          <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-slate-200 flex flex-col items-center justify-center text-slate-400 flex-shrink-0 shadow-inner">
            <User className="w-10 h-10 stroke-[1.5]" />
            <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">
              No Photo
            </span>
          </div>

          {/* HR Basic Information */}
          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-extrabold text-[#000000] tracking-tight">
                {hrProfile.name}
              </h3>
              <span className="bg-[#34C759]/15 text-[#34C759] font-bold text-[12px] px-3.5 py-1 rounded-full">
                {hrProfile.status}
              </span>
            </div>

            <p className="text-[13px] font-bold text-slate-500">
              {hrProfile.jobTitle}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium text-slate-600 pt-1">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{hrProfile.workEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{hrProfile.workPhone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Joined On & Created By Meta Info */}
        <div className="flex flex-wrap items-center gap-8 pt-4 border-t border-slate-100 text-[13px] font-semibold text-slate-600">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Joined On</span>
            <span className="font-bold text-[#000000]">
              {hrProfile.joinedOn}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-slate-400" />
            <span>Created by</span>
            <span className="font-bold text-[#000000]">
              {hrProfile.createdBy}
            </span>
          </div>
        </div>
      </div>

      {/* Side-by-Side 2 Info Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Card: Account Information */}
        <div className="bg-white rounded-[16px] p-7 border border-[#B3B3B3]/40 shadow-sm space-y-4">
          <h3 className="text-[15px] font-bold text-[#000000] border-b border-slate-100 pb-3">
            Account Information
          </h3>

          <div className="space-y-3.5 text-[13px]">
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-2.5 text-slate-600 font-medium">
                <Shield className="w-4 h-4 text-slate-400" />
                <span>Role</span>
              </div>
              <span className="bg-[#EFF6FD] text-[#3B5BFE] font-bold text-[12px] px-3.5 py-0.5 rounded-full">
                {hrProfile.role}
              </span>
            </div>

            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-2.5 text-slate-600 font-medium">
                <Info className="w-4 h-4 text-slate-400" />
                <span>Status</span>
              </div>
              <span className="bg-[#34C759]/15 text-[#34C759] font-bold text-[12px] px-3.5 py-0.5 rounded-full">
                {hrProfile.status}
              </span>
            </div>

            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-2.5 text-slate-600 font-medium">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>Created On</span>
              </div>
              <span className="font-bold text-[#000000]">
                {hrProfile.createdOn}
              </span>
            </div>

            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-2.5 text-slate-600 font-medium">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Last Login</span>
              </div>
              <span className="font-bold text-[#000000]">
                {hrProfile.lastLogin}
              </span>
            </div>
          </div>
        </div>

        {/* Right Card: Personal Information */}
        <div className="bg-white rounded-[16px] p-7 border border-[#B3B3B3]/40 shadow-sm space-y-4">
          <h3 className="text-[15px] font-bold text-[#000000] border-b border-slate-100 pb-3">
            Personal Information
          </h3>

          <div className="space-y-3.5 text-[13px]">
            <div className="flex items-center justify-between py-1">
              <span className="text-slate-600 font-medium">Full Name</span>
              <span className="font-bold text-[#000000]">
                {hrProfile.name}
              </span>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-slate-600 font-medium">Username</span>
              <span className="font-bold text-[#000000]">
                {hrProfile.username}
              </span>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-slate-600 font-medium">Email</span>
              <span className="font-bold text-[#000000]">
                {hrProfile.email}
              </span>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-slate-600 font-medium">Phone Number</span>
              <span className="font-bold text-[#000000]">
                {hrProfile.phone}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Card: Organization / Subscription Information */}
      <div className="bg-white rounded-[16px] p-7 border border-[#B3B3B3]/40 shadow-sm space-y-4">
        <h3 className="text-[15px] font-bold text-[#000000] border-b border-slate-100 pb-3">
          Organization / Subscription Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {/* Column 1: Company Name */}
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-[12px] bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/30 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <p className="text-[12px] font-medium text-slate-500">
                Company Name
              </p>
              <h4 className="text-[14px] font-bold text-[#000000]">
                {hrProfile.companyName}
              </h4>
            </div>
          </div>

          {/* Column 2: Department */}
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-[12px] bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/30 flex items-center justify-center flex-shrink-0">
              <Briefcase className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <p className="text-[12px] font-medium text-slate-500">
                Department
              </p>
              <h4 className="text-[14px] font-bold text-[#000000]">
                {hrProfile.department}
              </h4>
            </div>
          </div>

          {/* Column 3: Location */}
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-[12px] bg-[#EFF6FD] text-[#3B5BFE] border border-[#A5CBF0]/30 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <p className="text-[12px] font-medium text-slate-500">
                Location
              </p>
              <h4 className="text-[14px] font-bold text-[#000000]">
                {hrProfile.location}
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Buttons Row */}
      <div className="flex items-center justify-between pt-4">
        {/* Left Cancel / Back Button */}
        <button
          onClick={() => router.push("/admin/hrs")}
          className="px-7 py-2.5 rounded-[8px] bg-white border border-[#B3B3B3] font-semibold text-[13px] text-[#000000] hover:bg-slate-50 transition-all shadow-sm cursor-pointer"
        >
          Cancel
        </button>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href={`/admin/hrs/${hrProfile.id}/edit`}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[8px] bg-white border border-[#B3B3B3] font-bold text-[13px] text-[#000000] hover:bg-slate-50 transition-all shadow-sm"
          >
            <Edit className="w-4 h-4 text-slate-600" />
            <span>Edit HR</span>
          </Link>

          <Link
            href={`/admin/hrs/${hrProfile.id}/deactivate`}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[8px] bg-white border border-red-300 font-bold text-[13px] text-red-600 hover:bg-red-50 transition-all shadow-sm"
          >
            <Ban className="w-4 h-4 text-red-600" />
            <span>Deactivate HR</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
