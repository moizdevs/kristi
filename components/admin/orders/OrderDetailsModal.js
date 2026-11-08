import AdminModal from "@/components/admin/AdminModal";
import StatusBadge from "@/components/admin/StatusBadge";
import Button from "@/components/ui/Button";
import { orderStatusLabel, orderTone } from "@/components/admin/orders/orderStatus";
import printShippingLabel from "@/components/admin/orders/printShippingLabel";

const Section = ({ title, children }) => (
  <section className="flex flex-col gap-3 border-b border-line pb-6 last:border-b-0 last:pb-0">
    <h3 className="title-4 tracking-widest text-gold uppercase">{title}</h3>
    {children}
  </section>
);

const Fact = ({ label, children }) => (
  <p className="body-6">
    <span className="text-muted">{label}: </span>
    {children}
  </p>
);

const productName = (product) =>
  product.productId?.title || (typeof product.productId === "string" ? product.productId : "N/A");

/** Full detail view of one order, with the print label action. */
export default function OrderDetailsModal({ order, onClose }) {
  if (!order) return null;

  const address = order.shippingAddress;

  return (
    <AdminModal open title={`Order #${order._id.slice(-6)}`} onClose={onClose} size="lg">
      <div className="flex flex-col gap-6">
        <div>
          <StatusBadge tone={orderTone(order.status)}>{orderStatusLabel(order.status)}</StatusBadge>
        </div>

        <Section title="Buyer information">
          <div className="grid gap-2 sm:grid-cols-2">
            <Fact label="Name">{order.buyerName || "N/A"}</Fact>
            <Fact label="Phone">{order.buyerPhone || "N/A"}</Fact>
          </div>
        </Section>

        <Section title="Products">
          <div className="flex flex-col gap-3">
            {order.products?.map((product, index) => (
              <div key={index} className="flex items-center gap-4 rounded-sm border border-line bg-white p-3">
                <img
                  src={product.productId?.images?.[0] || "/placeholder-image.png"}
                  alt={product.productId?.title || "Product"}
                  className="size-16 shrink-0 rounded-sm object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="title-3 truncate">{productName(product)}</p>
                  <p className="caption-4 text-muted">Qty: {product.quantity}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="title-4">Rs. {product.price?.toLocaleString()}</p>
                  <p className="caption-4 text-muted">
                    Subtotal: Rs. {(product.quantity * product.price)?.toLocaleString()}
                  </p>
                </div>
              </div>
            )) || <p className="body-6 py-4 text-center text-muted">No products found.</p>}
          </div>
        </Section>

        <Section title="Total amount">
          <p className="heading-5">Rs. {order.totalAmount?.toLocaleString()}</p>
        </Section>

        <Section title="Shipping address">
          <p className="body-6 leading-relaxed">
            {address?.street || "N/A"}, {address?.city || "N/A"}, {address?.state || "N/A"}{" "}
            {address?.zipCode || "N/A"}, {address?.country || "N/A"}
          </p>
        </Section>

        <Section title="Order details">
          <div className="grid gap-2 sm:grid-cols-2">
            <Fact label="Payment">{order.paymentMethod}</Fact>
            <Fact label="Created">{new Date(order.createdAt).toLocaleString()}</Fact>
            <Fact label="Updated">{new Date(order.updatedAt).toLocaleString()}</Fact>
          </div>
        </Section>

        <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button size="sm" onClick={() => printShippingLabel(order)}>
            Print shipping label
          </Button>
        </div>
      </div>
    </AdminModal>
  );
}
