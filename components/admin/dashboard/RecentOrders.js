import AdminCard from "@/components/admin/AdminCard";
import StatusMessage from "@/components/ui/StatusMessage";
import Button from "@/components/ui/Button";
import OrderStatusSelect from "@/components/admin/orders/OrderStatusSelect";
import { table, tableWrap, td, th, rowHover } from "@/components/admin/tableStyles";

/** Latest orders with inline status change and delete. Actions are passed in. */
export default function RecentOrders({ orders, onStatusChange, onDelete }) {
  return (
    <AdminCard aria-labelledby="recent-orders-heading">
      <div className="mb-6 flex flex-col gap-1">
        <h2 id="recent-orders-heading" className="heading-6">
          Recent orders
        </h2>
        <p className="body-6 text-muted">{orders.length} in total</p>
      </div>

      {orders.length === 0 ? (
        <StatusMessage message="No orders yet. They will appear here once customers start buying." />
      ) : (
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
                  <td className={`${td} whitespace-nowrap`}>#{order._id.slice(-6)}</td>
                  <td className={td}>{order.buyerName}</td>
                  <td className={`${td} hidden sm:table-cell`}>{order.buyerPhone}</td>
                  <td className={`${td} whitespace-nowrap`}>Rs. {order.totalAmount.toLocaleString()}</td>
                  <td className={td}>
                    <OrderStatusSelect order={order} onChange={onStatusChange} />
                  </td>
                  <td className={`${td} text-right`}>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => onDelete(order)}
                      aria-label={`Delete order ${order._id.slice(-6)}`}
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
    </AdminCard>
  );
}
