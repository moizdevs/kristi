"use client";

import { useEffect, useState } from "react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import StatusMessage from "@/components/ui/StatusMessage";
import ProductCard, { ProductCardSkeleton } from "@/components/ProductCard";

const PRODUCT_LIMIT = 8;
const gridClass = "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6";

const TrendingProducts = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | empty | error

  const fetchProducts = async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error(`Failed with status ${res.status}`);
      const data = await res.json();
      const list = Array.isArray(data?.products) ? data.products : [];
      setProducts(list.slice(0, PRODUCT_LIMIT));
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
    <Section tone="white" aria-labelledby="trending-heading">
      <SectionHeading
        id="trending-heading"
        eyebrow="This season"
        title="Trending products"
        action={{ label: "View all products", href: "/shop" }}
      />

      {status === "loading" && (
        <div className={gridClass} aria-busy="true">
          {Array.from({ length: PRODUCT_LIMIT }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      )}

      {status === "error" && (
        <StatusMessage
          kind="error"
          message="Products could not be loaded. Check your connection and try again."
          onRetry={fetchProducts}
        />
      )}

      {status === "empty" && <StatusMessage message="New pieces are on their way. Check back soon." />}

      {status === "success" && (
        <div className={gridClass}>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </Section>
  );
};

export default TrendingProducts;
