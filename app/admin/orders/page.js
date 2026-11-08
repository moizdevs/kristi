"use client";

import { useState, useEffect } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import ConfirmDeleteDialog from "@/components/admin/ConfirmDeleteDialog";
import StatusMessage from "@/components/ui/StatusMessage";
import Button from "@/components/ui/Button";
import OrderDetailsModal from "@/components/admin/orders/OrderDetailsModal";
import OrderStatusSelect from "@/components/admin/orders/OrderStatusSelect";
import OrdersTableSkeleton from "@/components/admin/orders/OrdersTableSkeleton";
import { rowHover, table, tableWrap, td, th } from "@/components/admin/tableStyles";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [actionError, setActionError] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      if (!res.ok) throw new Error(`Failed to fetch orders: ${res.status}`);
      const data = await res.json();
      setOrders(data.orders);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    setActionError(null);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error(`Failed to update status: ${res.status}`);
      fetchOrders();
    } catch (err) {
      setActionError("Error updating status: " + err.message);
    }
  };

  const confirmDelete = async () => {
    const orderId = orderToDelete._id;
    setOrderToDelete(null);
    setActionError(null);
    try {
      const res = await fetch(`/api/orders/${orderId}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Failed to delete order: ${res.status}`);
      fetchOrders();
    } catch (err) {
      setActionError("Error deleting order: " + err.message);
    }
  };

  return (
    <div>
      <AdminHeader title="Orders" description={loading || error ? undefined : `${orders.length} total orders`} />

      {actionError && (
        <p role="alert" className="body-6 mb-6 rounded-sm border border-danger bg-white px-4 py-3 text-danger">
          {actionError}
        </p>
      )}

      {loading && <OrdersTableSkeleton />}

      {!loading && error && (
        <StatusMessage kind="error" message={`Orders could not be loaded. ${error}`} />
      )}

      {!loading && !error && orders.length === 0 && <StatusMessage message="No orders found." />}

      {!loading && !error && orders.length > 0 && (
        <div className={tableWrap}>
          <table className={table}>
            <thead>
              <tr>
                <th className={th}>Order</th>
                <th className={th}>Customer</th>
                <th className={`${th} hidden sm:table-cell`}>Phone</th>
                <th className={th}>Total</th>
                <th className={th}>Status</th>
                <th className={`${th} text-right`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className={rowHover}>
                  <td className={td}>
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="title-4 cursor-pointer rounded-sm underline underline-offset-4 transition-colors duration-300 ease-luxe hover:text-gold"
                    >
                      #{order._id.slice(-6)}
                    </button>
                  </td>
                  <td className={`${td} max-w-40 truncate`}>{order.buyerName}</td>
                  <td className={`${td} hidden text-muted sm:table-cell`}>{order.buyerPhone}</td>
                  <td className={`${td} whitespace-nowrap`}>Rs. {order.totalAmount?.toLocaleString()}</td>
                  <td className={td}>
                    <OrderStatusSelect order={order} onChange={updateStatus} />
                  </td>
                  <td className={`${td} text-right`}>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      aria-label={`Delete order ${order._id.slice(-6)}`}
                      onClick={() => setOrderToDelete(order)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <OrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />

      <ConfirmDeleteDialog
        open={Boolean(orderToDelete)}
        title="Delete order"
        message="Are you sure you want to delete this order? This cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setOrderToDelete(null)}
      />
    </div>
  );
}
