"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Banknote, CheckCircle2, Package, Users } from "lucide-react";
import AdminHeader from "@/components/admin/AdminHeader";
import ConfirmDeleteDialog from "@/components/admin/ConfirmDeleteDialog";
import StatCard from "@/components/admin/dashboard/StatCard";
import SalesChart from "@/components/admin/dashboard/SalesChart";
import RecentOrders from "@/components/admin/dashboard/RecentOrders";
import StatusMessage from "@/components/ui/StatusMessage";

const POLL_INTERVAL_MS = 5000;

const DashboardSkeleton = () => (
  <div className="flex animate-shimmer flex-col gap-6" aria-busy="true" aria-label="Loading dashboard">
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-32 rounded-sm border border-line bg-white" />
      ))}
    </div>
    <div className="h-80 rounded-sm border border-line bg-white" />
  </div>
);

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [sales, setSales] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [actionError, setActionError] = useState(null);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/orders");
      if (!res.ok) throw new Error("Failed to fetch orders");
      const data = await res.json();
      setOrders(data.orders || data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSalesChart = useCallback(async () => {
    try {
      const res = await fetch("/api/orders/sales-overview");
      setSales(await res.json());
    } catch (err) {
      console.error(err);
    }
  }, []);

  const refresh = useCallback(() => {
    fetchOrders();
    fetchSalesChart();
  }, [fetchOrders, fetchSalesChart]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [refresh]);

  const stats = useMemo(() => {
    const delivered = orders.filter((o) => o.status === "delivered");
    const revenue = delivered.reduce((sum, o) => sum + o.totalAmount, 0);
    return [
      { label: "Total revenue", value: `Rs. ${revenue.toLocaleString()}`, icon: Banknote },
      { label: "Total orders", value: orders.length, icon: Package },
      { label: "Active customers", value: new Set(orders.map((o) => o.buyerPhone)).size, icon: Users },
      { label: "Delivered", value: delivered.length, icon: CheckCircle2 },
    ];
  }, [orders]);

  const updateStatus = async (id, status) => {
    setActionError(null);
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) setActionError("The order status could not be updated. Try again.");
    refresh();
  };

  const confirmDelete = async () => {
    const id = orderToDelete._id;
    setOrderToDelete(null);
    setActionError(null);
    const res = await fetch(`/api/orders/${id}`, { method: "DELETE" });
    if (!res.ok) setActionError("The order could not be deleted. Try again.");
    refresh();
  };

  if (loading) return <DashboardSkeleton />;

  if (error) {
    return (
      <StatusMessage
        kind="error"
        message={`${error}. Check your connection and try again.`}
        onRetry={() => {
          setLoading(true);
          refresh();
        }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <AdminHeader title="Dashboard" description="A summary of orders and revenue. Updates every few seconds." />

      {actionError && (
        <p role="alert" className="body-6 rounded-sm border border-danger bg-white px-4 py-3 text-danger">
          {actionError}
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <SalesChart sales={sales} />
      <RecentOrders orders={orders} onStatusChange={updateStatus} onDelete={setOrderToDelete} />

      <ConfirmDeleteDialog
        open={Boolean(orderToDelete)}
        title="Delete order"
        message={orderToDelete ? `Delete order #${orderToDelete._id.slice(-6)} from ${orderToDelete.buyerName}? This cannot be undone.` : ""}
        onConfirm={confirmDelete}
        onCancel={() => setOrderToDelete(null)}
      />
    </div>
  );
};

export default Dashboard;
