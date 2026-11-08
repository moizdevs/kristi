"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, AlertCircle } from "lucide-react";
import Button from "@/components/ui/Button";

const REDIRECT_DELAY_MS = 1800;

const addressFields = [
  { name: "name", label: "Name", type: "text", placeholder: "Your full name", wide: true },
  { name: "phone", label: "Phone", type: "tel", placeholder: "Your phone number", wide: true },
  { name: "street", label: "Street", type: "text", placeholder: "Street address", wide: true },
  { name: "city", label: "City", type: "text", placeholder: "City" },
  { name: "state", label: "State", type: "text", placeholder: "State" },
  { name: "zipCode", label: "Zip code", type: "text", placeholder: "Zip code" },
  { name: "country", label: "Country", type: "text", placeholder: "Country" },
];

const Field = ({ label, id, children }) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={id} className="field-label">
      {label}
    </label>
    {children}
  </div>
);

/**
 * Billing form for one or more products. Submits a cash on delivery order to
 * /api/orders, then returns the shopper to the homepage.
 */
export default function OrderForm({ products }) {
  const router = useRouter();
  const redirectTimer = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  });
  // Quantities as an array, one for each product
  const [quantities, setQuantities] = useState(products.map((p) => p.quantity || 1));
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null); // { kind: "success" | "error", message }

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const totalAmount = products.reduce(
    (sum, product, index) => sum + quantities[index] * product.price,
    0,
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQuantityChange = (index, value) => {
    const newQuantities = [...quantities];
    newQuantities[index] = Number(value) || 1;
    setQuantities(newQuantities);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    // Build products array for order
    const orderProducts = products.map((product, index) => ({
      productId: product.id,
      quantity: quantities[index],
      price: product.price,
    }));

    const orderData = {
      products: orderProducts,
      totalAmount,
      status: "pending",
      shippingAddress: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        country: formData.country,
      },
      paymentMethod: "cod",
      buyerName: formData.name,
      buyerPhone: formData.phone,
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        setFeedback({ kind: "success", message: "Order placed. Taking you back to the store." });
        redirectTimer.current = setTimeout(() => router.push("/"), REDIRECT_DELAY_MS);
      } else {
        setFeedback({
          kind: "error",
          message: "We could not place your order. Check your details and try again.",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      setFeedback({
        kind: "error",
        message: "Something went wrong while placing your order. Check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const placed = feedback?.kind === "success";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-6">
        {addressFields.map(({ name, label, type, placeholder, wide }) => (
          <div key={name} className={wide ? "sm:col-span-6" : "sm:col-span-3"}>
            <Field label={label} id={`order-${name}`}>
              <input
                id={`order-${name}`}
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                required
                placeholder={placeholder}
                autoComplete={name === "zipCode" ? "postal-code" : name}
                className="field"
              />
            </Field>
          </div>
        ))}
      </div>

      {/* Quantities for each product */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {products.map((product, index) => (
          <Field key={index} label={`Quantity for ${product.title}`} id={`order-qty-${index}`}>
            <input
              id={`order-qty-${index}`}
              type="number"
              value={quantities[index]}
              onChange={(e) => handleQuantityChange(index, e.target.value)}
              min="1"
              required
              className="field"
            />
          </Field>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-sm border border-line bg-cream p-4">
        <p className="title-3 flex items-center justify-between">
          <span>Total amount</span>
          <span>Rs. {totalAmount.toLocaleString()}</span>
        </p>
        <p className="caption-2 text-muted">Payment method: Cash on Delivery (COD)</p>
      </div>

      {feedback && (
        <p
          role={feedback.kind === "error" ? "alert" : "status"}
          className={`body-6 flex items-start gap-2 rounded-sm border p-3 ${
            feedback.kind === "error"
              ? "border-ink bg-white text-ink"
              : "border-gold bg-white text-ink"
          }`}
        >
          {feedback.kind === "error" ? (
            <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
          )}
          {feedback.message}
        </p>
      )}

      <Button type="submit" full disabled={loading || placed}>
        {loading ? "Placing order" : "Place order"}
      </Button>
    </form>
  );
}
