"use client";

import React, { useState } from "react";
import { AdminTable, AdminUser } from "@/components/super-admin/AdminTable";
import { AddAdminModal } from "@/components/super-admin/AddAdminModal";
import { DeleteAdminModal } from "@/components/super-admin/DeleteAdminModal";

export default function SuperAdminAdminsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deletingAdmin, setDeletingAdmin] = useState<AdminUser | null>(null);

  // Full admin list (irrespective of recent/oldest) spanning multiple pages for pagination test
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
    {
      id: "admin-5",
      name: "sneha reddy",
      email: "sneha@cloudscale.net",
      status: "Inactive",
      createdAt: "12 JULY 2026",
      companyName: "CloudScale Systems",
      maxHrQuota: 4,
    },
    {
      id: "admin-6",
      name: "rohit verma",
      email: "rohit@fintechlabs.com",
      status: "Active",
      createdAt: "10 JULY 2026",
      companyName: "FinTech Labs",
      maxHrQuota: 12,
    },
    {
      id: "admin-7",
      name: "ananya gupta",
      email: "ananya@innovate.org",
      status: "Active",
      createdAt: "08 JULY 2026",
      companyName: "Innovate Hub",
      maxHrQuota: 6,
    },
    {
      id: "admin-8",
      name: "karan mehta",
      email: "karan@synergy.io",
      status: "Active",
      createdAt: "05 JULY 2026",
      companyName: "Synergy Corp",
      maxHrQuota: 10,
    },
    {
      id: "admin-9",
      name: "divya nair",
      email: "divya@apexsolutions.com",
      status: "Inactive",
      createdAt: "01 JULY 2026",
      companyName: "Apex Solutions",
      maxHrQuota: 3,
    },
    {
      id: "admin-10",
      name: "siddharth joshi",
      email: "siddharth@matrix.ai",
      status: "Active",
      createdAt: "28 JUNE 2026",
      companyName: "Matrix AI",
      maxHrQuota: 20,
    },
    {
      id: "admin-11",
      name: "pooja singh",
      email: "pooja@zenith.com",
      status: "Active",
      createdAt: "25 JUNE 2026",
      companyName: "Zenith Networks",
      maxHrQuota: 8,
    },
    {
      id: "admin-12",
      name: "manish kumar",
      email: "manish@quantum.co",
      status: "Active",
      createdAt: "20 JUNE 2026",
      companyName: "Quantum Dynamics",
      maxHrQuota: 7,
    },
    {
      id: "admin-13",
      name: "neha kapoor",
      email: "neha@strata.com",
      status: "Inactive",
      createdAt: "15 JUNE 2026",
      companyName: "Strata Systems",
      maxHrQuota: 5,
    },
    {
      id: "admin-14",
      name: "tarun chatterjee",
      email: "tarun@blueocean.io",
      status: "Active",
      createdAt: "10 JUNE 2026",
      companyName: "Blue Ocean Tech",
      maxHrQuota: 10,
    },
    {
      id: "admin-15",
      name: "swati deshmukh",
      email: "swati@pulsehr.com",
      status: "Active",
      createdAt: "05 JUNE 2026",
      companyName: "Pulse HR Global",
      maxHrQuota: 12,
    },
    {
      id: "admin-16",
      name: "arjun rao",
      email: "arjun@vertex.org",
      status: "Active",
      createdAt: "01 JUNE 2026",
      companyName: "Vertex Technologies",
      maxHrQuota: 6,
    },
    {
      id: "admin-17",
      name: "kavita roy",
      email: "kavita@horizon.net",
      status: "Active",
      createdAt: "25 MAY 2026",
      companyName: "Horizon Digital",
      maxHrQuota: 9,
    },
    {
      id: "admin-18",
      name: "suresh menon",
      email: "suresh@omnicorp.com",
      status: "Inactive",
      createdAt: "20 MAY 2026",
      companyName: "OmniCorp India",
      maxHrQuota: 5,
    },
  ]);

  const handleAdminCreated = (newAdmin: AdminUser) => {
    setAdmins((prev) => [newAdmin, ...prev]);
  };

  const handleAdminDeleted = (adminId: string) => {
    setAdmins((prev) => prev.filter((a) => a.id !== adminId));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Client Company Admins Directory
          </h2>
          <p className="text-xs font-medium text-slate-500 mt-1">
            Manage all provisioned client Admins, assign organization seat quotas, and monitor company status.
          </p>
        </div>
      </div>

      {/* Admin Workbench Table showing ALL Admins with Pagination */}
      <AdminTable
        title="All Admins"
        admins={admins}
        showPagination={true}
        pageSize={5}
        onAddNewAdmin={() => setIsAddModalOpen(true)}
        onDeleteAdmin={(admin) => setDeletingAdmin(admin)}
      />

      {/* Add Admin Modal */}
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



