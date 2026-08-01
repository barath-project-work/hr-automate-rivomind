"use client";

import React, { useState } from "react";
import { MetricCard } from "@/components/super-admin/MetricCard";
import { AdminTable, AdminUser } from "@/components/super-admin/AdminTable";
import { AddAdminModal } from "@/components/super-admin/AddAdminModal";
import { DeleteAdminModal } from "@/components/super-admin/DeleteAdminModal";

export default function SuperAdminDashboardPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deletingAdmin, setDeletingAdmin] = useState<AdminUser | null>(null);

  // Initial demo data for recently added admins snapshot
  const [admins, setAdmins] = useState<AdminUser[]>([
    {
      id: "admin-1",
      name: "rahul",
      email: "rahul@gmail.com",
      status: "Active",
      createdAt: "22 JULY 2026",
      companyName: "Rivomind Partner A",
      maxHrQuota: 10,
    },
    {
      id: "admin-2",
      name: "priya sharma",
      email: "priya@acme.com",
      status: "Active",
      createdAt: "20 JULY 2026",
      companyName: "Acme Software Ltd",
      maxHrQuota: 5,
    },
    {
      id: "admin-3",
      name: "vikram patel",
      email: "vikram@globaltech.io",
      status: "Active",
      createdAt: "18 JULY 2026",
      companyName: "Global Tech Inc",
      maxHrQuota: 8,
    },
    {
      id: "admin-4",
      name: "amit kumar",
      email: "amit@nexus.com",
      status: "Active",
      createdAt: "15 JULY 2026",
      companyName: "Nexus Enterprise",
      maxHrQuota: 15,
    },
  ]);

  const handleAdminCreated = (newAdmin: AdminUser) => {
    setAdmins((prev) => [newAdmin, ...prev]);
  };

  const handleAdminDeleted = (adminId: string) => {
    setAdmins((prev) => prev.filter((a) => a.id !== adminId));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 4 Top Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Admins"
          value={18}
          trendText="All Time"
          trendType="positive"
        />
        <MetricCard
          title="Active Admins"
          value={14}
          trendText="100% this month"
          trendType="positive"
        />
        <MetricCard
          title="Inactive Admins"
          value={4}
          trendText="+1 this month"
          trendType="warning"
        />
        <MetricCard
          title="New This Month"
          value={3}
          trendText="+2 this month"
          trendType="positive"
        />
      </div>

      {/* Main Admin Management Table Snapshot (Recently Added) */}
      <AdminTable
        title="Recently Added Admin"
        viewAllHref="/super-admin/admins"
        admins={admins}
        showPagination={false}
        onAddNewAdmin={() => setIsAddModalOpen(true)}
        onDeleteAdmin={(admin) => setDeletingAdmin(admin)}
      />

      {/* Add New Admin Modal */}
      <AddAdminModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdminCreated={handleAdminCreated}
      />

      {/* Delete Confirmation Modal */}
      <DeleteAdminModal
        isOpen={!!deletingAdmin}
        admin={deletingAdmin}
        onClose={() => setDeletingAdmin(null)}
        onConfirmDelete={handleAdminDeleted}
      />
    </div>
  );
}


