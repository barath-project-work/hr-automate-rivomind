import React from "react";
import { SuperAdminSidebar } from "@/components/super-admin/Sidebar";
import { SuperAdminHeader } from "@/components/super-admin/Header";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#EFF6FD] text-[#000000] antialiased font-sans">
      {/* Fixed Sidebar */}
      <SuperAdminSidebar />

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <SuperAdminHeader />
        <main className="flex-1 px-8 pb-12 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
