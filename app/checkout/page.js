"use client";

import { useEffect, useState } from "react";
import { Package, ShieldCheck } from "lucide-react";
import OrderForm from "@/components/OrderForm";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";

const formatPrice = (value) => `Rs. ${value.toLocaleString()}`;

const CheckoutSkeleton = () => (
  <div className="page-container grid grid-cols-1 gap-8 pb-16 lg:grid-cols-3" aria-busy="true">
    <div className="h-96 animate-shimmer rounded-sm bg-line lg:col-span-1" />
    <div className="h-96 animate-shimmer rounded-sm bg-line lg:col-span-2" />
  </div>
);

const SummaryItem = ({ item }) => {
  const onSale = item.compareAtPrice && item.compareAtPrice > item.price;

  return (
    <li className="flex items-start gap-4 border-b border-line pb-4 last:border-b-0 last:pb-0">
      <div className="relative shrink-0">
        <img
          src={item.image}
          alt={item.title}
          className="size-20 rounded-sm bg-line object-cover object-top"
        />
        {item.quantity > 1 && (
          <span className="caption-3 absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-ink text-cream">
            {item.quantity}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="title-3 line-clamp-2">{item.title}</h3>
        {item.variant && <p className="caption-4 text-muted">{item.variant}</p>}
        {item.sku && <p className="caption-5 text-muted">SKU: {item.sku}</p>}
        <p className="flex items-baseline gap-2 text-sm">
          <span className="font-semibold">{formatPrice(item.price)}</span>
          {onSale && (
            <span className="text-muted line-through">{formatPrice(item.compareAtPrice)}</span>
          )}
        </p>
        {item.quantity > 1 && <p className="caption-4 text-muted">Qty: {item.quantity}</p>}
      </div>
    </li>
  );
};

const TotalRow = ({ label, value, strong = false }) => (
  <div className={`flex items-center justify-between ${strong ? "title-2" : "body-6 text-muted"}`}>
    <dt>{label}</dt>
    <dd className={strong ? "heading-6" : "font-medium text-ink"}>{value}</dd>
  </div>
);

export default function CheckoutPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // One time read of the product handed over by "Buy now". localStorage does
  // not exist during server rendering, so this has to happen after mount.
  useEffect(() => {
    const storedProduct = localStorage.getItem("checkoutProduct");
    /* eslint-disable react-hooks/set-state-in-effect */
    if (storedProduct) {
      setProduct(JSON.parse(storedProduct));
      localStorage.removeItem("checkoutProduct");
    }
    setLoading(false);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  if (loading) {
    return (
      <>
        <PageHeader
          eyebrow="Secure checkout"
          title="Checkout"
          trail={[{ label: "Checkout" }]}
        />
        <CheckoutSkeleton />
      </>
    );
  }

  if (!product || product.length === 0) {
    return (
      <div className="page-container flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center">
        <Package size={48} className="text-muted" aria-hidden="true" />
        <h1 className="heading-4">No product found</h1>
        <p className="body-3 max-w-md text-muted">
          Please go back and add a product to checkout.
        </p>
        <Button href="/">Continue shopping</Button>
      </div>
    );
  }

  const subtotal = product.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Calculate total savings
  const totalSavings = product.reduce((acc, item) => {
    if (item.compareAtPrice && item.compareAtPrice > item.price) {
      return acc + (item.compareAtPrice - item.price) * item.quantity;
    }
    return acc;
  }, 0);

  return (
    <>
      <PageHeader
        eyebrow="Secure checkout"
        title="Checkout"
        description="Complete your order details below"
        trail={[{ label: "Checkout" }]}
      />

      <div className="page-container grid grid-cols-1 gap-8 pb-16 md:pb-24 lg:grid-cols-3">
        {/* Order summary */}
        <aside
          aria-labelledby="order-summary-heading"
          className="h-fit rounded-sm border border-line bg-white p-6 lg:col-span-1"
        >
          <h2 id="order-summary-heading" className="heading-6 mb-6 flex items-center gap-2">
            <Package size={20} aria-hidden="true" />
            Order summary
          </h2>

          <ul className="mb-6 flex flex-col gap-4">
            {product.map((item, index) => (
              <SummaryItem key={`${item.id}-${index}`} item={item} />
            ))}
          </ul>

          <dl className="flex flex-col gap-3 border-t border-line pt-4">
            <TotalRow label="Subtotal" value={formatPrice(subtotal)} />
            {totalSavings > 0 && (
              <TotalRow label="You save" value={`- ${formatPrice(totalSavings)}`} />
            )}
            <TotalRow label="Shipping" value="FREE" />
            <div className="border-t border-line pt-3">
              <TotalRow label="Total" value={formatPrice(subtotal)} strong />
              {totalSavings > 0 && (
                <p className="caption-4 mt-1 text-right text-gold">
                  Saved {formatPrice(totalSavings)}
                </p>
              )}
            </div>
          </dl>

          <p className="caption-4 mt-6 flex items-center gap-2 border-t border-line pt-4 text-muted">
            <ShieldCheck size={16} className="text-gold" aria-hidden="true" />
            Secure checkout • SSL encrypted
          </p>
        </aside>

        {/* Billing form */}
        <section
          aria-labelledby="billing-heading"
          className="rounded-sm border border-line bg-white p-6 md:p-8 lg:col-span-2"
        >
          <h2 id="billing-heading" className="heading-6 mb-6">
            Billing details
          </h2>
          <OrderForm products={product} />
        </section>
      </div>
    </>
  );
}
