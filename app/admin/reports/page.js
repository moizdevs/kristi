"use client";
import React from "react";
import { BarChart3 } from "lucide-react";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminCard from "@/components/admin/AdminCard";

const ReportsPage = () => {
  return (
    <div>
      <AdminHeader title="Reports" description="Sales reports and analytics." />
      <AdminCard className="flex flex-col items-center gap-3 py-16 text-center">
        <BarChart3 size={32} className="text-muted" aria-hidden="true" />
        <h2 className="heading-6">Reports are not available yet</h2>
        <p className="body-6 max-w-sm text-muted">
          Sales reports will appear here once reporting is set up. Order totals are on the dashboard.
        </p>
      </AdminCard>
    </div>
  );
};

export default ReportsPage;
