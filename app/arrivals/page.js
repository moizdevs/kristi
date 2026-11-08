"use client";

import { useCallback, useEffect, useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import StatusMessage from "@/components/ui/StatusMessage";
import { ProductGrid, ProductGridSkeleton } from "@/components/ProductGrid";

const PRODUCT_LIMIT = 8;

const Page = () => {
  const [newProducts, setNewProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error

  const fetchNewProducts = useCallback(async () => {
    setStatus("loading");
    try {
      const req = await fetch("/api/arrivals");
      if (!req.ok) throw new Error(`Request failed with status ${req.status}`);
      const res = await req.json();
      setNewProducts(Array.isArray(res.products) ? res.products : []);
      setStatus("success");
    } catch (error) {
      console.error("Error fetching new products:", error);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    fetchNewProducts();
  }, [fetchNewProducts]);

  return (
    <>
      <PageHeader
        eyebrow="Just landed"
        title="New arrivals"
        description="The latest pieces to join the Kristi collection."
        trail={[{ label: "New arrivals" }]}
      />

      <div className="page-container pb-16 md:pb-24">
        {status === "loading" && <ProductGridSkeleton count={PRODUCT_LIMIT} />}

        {status === "error" && (
          <StatusMessage
            kind="error"
            message="New arrivals could not be loaded. Check your connection and try again."
            onRetry={fetchNewProducts}
          />
        )}

        {status === "success" && newProducts.length === 0 && (
          <StatusMessage message="No new arrivals yet. Check back soon." />
        )}

        {status === "success" && newProducts.length > 0 && <ProductGrid products={newProducts} />}
      </div>
    </>
  );
};

export default Page;
