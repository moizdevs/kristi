"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import StatusMessage from "@/components/ui/StatusMessage";
import { ProductGrid } from "@/components/ProductGrid";

const sorters = {
  "low-high": (a, b) => a.price - b.price,
  "high-low": (a, b) => b.price - a.price,
  newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
};

/** Product listing for a single collection, with a sort control. */
const ProductAddCard = ({ products: serializedProducts, title }) => {
  const [sortBy, setSortBy] = useState("");

  const products = useMemo(() => JSON.parse(serializedProducts), [serializedProducts]);

  const sortedProducts = useMemo(() => {
    const sorter = sorters[sortBy];
    return sorter ? [...products].sort(sorter) : products;
  }, [products, sortBy]);

  return (
    <>
      <PageHeader
        eyebrow="Collection"
        title={title}
        description="Premium products curated for you."
        trail={[{ label: "Shop", href: "/shop" }, { label: title }]}
      >
        <div className="flex flex-col gap-2 md:w-56">
          <label htmlFor="collection-sort" className="field-label">
            Sort by
          </label>
          <select
            id="collection-sort"
            className="field"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Default</option>
            <option value="low-high">Price: low to high</option>
            <option value="high-low">Price: high to low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </PageHeader>

      <div className="page-container pb-16 md:pb-24">
        {sortedProducts.length === 0 ? (
          <StatusMessage message="This collection has no products yet. Check back soon." />
        ) : (
          <ProductGrid products={sortedProducts} />
        )}
      </div>
    </>
  );
};

export default ProductAddCard;
