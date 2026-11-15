"use client";

import { useState } from "react";
import Dashboard from "@/components/Dashboard";
import Orders from "../orders/page";
import Collections from "../collections/page";
import Reviews from "../reviews/page";
import Reports from "../reports/page";
import Products from "../products/page";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminMobileNav from "@/components/admin/AdminMobileNav";
import { logout } from "@/lib/logout";

// Each tab renders one admin screen inside this shell.
const SCREENS = {
  dashboard: Dashboard,
  orders: Orders,
  collections: Collections,
  products: Products,
  reviews: Reviews,
  reports: Reports,
};

const Page = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");

  const Screen = SCREENS[activeTab] ?? Dashboard;

  return (
    // `relative overflow-hidden` makes the shell the containing block for absolutely
    // positioned children (such as sr-only labels), so they cannot stretch the page.
    <div className="relative flex h-dvh overflow-hidden bg-cream">
      <AdminSidebar
        activeTab={activeTab}
        onSelect={setActiveTab}
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((open) => !open)}
        onLogout={logout}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <AdminMobileNav activeTab={activeTab} onSelect={setActiveTab} onLogout={logout} />

        {/* pb-24 keeps content clear of the fixed bottom bar on phones */}
        <div className="flex-1 overflow-y-auto p-4 pb-24 md:p-8">
          <div className="mx-auto max-w-7xl">
            <Screen />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
