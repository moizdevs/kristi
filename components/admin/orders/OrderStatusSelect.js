import { ORDER_STATUSES, orderStatusLabel } from "@/components/admin/orders/orderStatus";

/** Inline status control for one row in the orders table. */
export default function OrderStatusSelect({ order, onChange }) {
  return (
    <>
      <label htmlFor={`status-${order._id}`} className="sr-only">
        Status for order {order._id.slice(-6)}
      </label>
      <select
        id={`status-${order._id}`}
        value={order.status}
        onChange={(e) => onChange(order._id, e.target.value)}
        className="field w-auto cursor-pointer py-2 text-sm"
      >
        {ORDER_STATUSES.map((status) => (
          <option key={status} value={status}>
            {orderStatusLabel(status)}
          </option>
        ))}
      </select>
    </>
  );
}
