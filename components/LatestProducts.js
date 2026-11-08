"use client";

import { useEffect, useState } from "react";
import { ProductGrid, ProductGridSkeleton } from "@/components/ProductGrid";
import StatusMessage from "@/components/ui/StatusMessage";

const PRODUCT_LIMIT = 4;

export default function LatestProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | empty | error

  const fetchProducts = async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error(`Failed with status ${res.status}`);
      const data = await res.json();
      const list = Array.isArray(data?.products) ? data.products.slice(0, PRODUCT_LIMIT) : [];
      setProducts(list);
      setStatus(list.length > 0 ? "success" : "empty");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <section aria-labelledby="latest-heading" className="mt-16 md:mt-24">
      <h2 id="latest-heading" className="heading-3 mb-8 md:mb-12">
        You might also like
      </h2>

      {status === "loading" && <ProductGridSkeleton count={PRODUCT_LIMIT} cols="row" />}
      {status === "error" && (
        <StatusMessage
          kind="error"
          message="Products could not be loaded. Check your connection and try again."
          onRetry={fetchProducts}
        />
      )}
      {status === "empty" && <StatusMessage message="New pieces are on their way. Check back soon." />}
      {status === "success" && <ProductGrid products={products} cols="row" />}
    </section>
  );
}
