"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import StatusMessage from "@/components/ui/StatusMessage";
import { ProductGrid, ProductGridSkeleton } from "@/components/ProductGrid";
import FilterGroup from "@/components/shop/FilterGroup";
import FilterChip from "@/components/shop/FilterChip";
import Pagination from "@/components/shop/Pagination";

const PAGE_SIZE = 6;

const toggleValue = (list, value) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

const Page = () => {
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("loading"); // loading | success | error

  const [collections, setCollections] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [types, setTypes] = useState([]);
  const [sort, setSort] = useState("");

  const fetchProducts = useCallback(async (pageNumber) => {
    setStatus("loading");
    try {
      const res = await fetch(`/api/shop?page=${pageNumber}`);
      if (!res.ok) throw new Error(`Failed with status ${res.status}`);
      const data = await res.json();
      setProducts(data.products || []);
      setTotalProducts(data.totalProducts || 0);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    fetchProducts(page);
  }, [page, fetchProducts]);

  // Filter options come from the products on the current page.
  const options = useMemo(
    () => ({
      collections: [...new Set(products.map((p) => p.collection?.name || "Uncategorized"))],
      vendors: [...new Set(products.map((p) => p.vendor || "Unknown"))],
      types: [...new Set(products.map((p) => p.productType || "Unknown"))],
    }),
    [products],
  );

  const visibleProducts = useMemo(() => {
    const list = products.filter(
      (p) =>
        (collections.length === 0 || collections.includes(p.collection?.name || "Uncategorized")) &&
        (vendors.length === 0 || vendors.includes(p.vendor || "Unknown")) &&
        (types.length === 0 || types.includes(p.productType || "Unknown")),
    );
    if (sort === "low-high") list.sort((a, b) => a.price - b.price);
    if (sort === "high-low") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, collections, vendors, types, sort]);

  const hasFilters = collections.length + vendors.length + types.length > 0 || sort !== "";

  const clearAllFilters = () => {
    setCollections([]);
    setVendors([]);
    setTypes([]);
    setSort("");
  };

  const changePage = (next) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <PageHeader
        eyebrow="The full collection"
        title="Shop"
        description="Suits, accessories and more, selected for quality and made to last."
        trail={[{ label: "Shop" }]}
      />

      <div className="page-container grid gap-10 pb-16 md:pb-24 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <aside aria-label="Filters" className="h-fit">
          <h2 className="heading-6 pb-2">Filters</h2>

          <FilterGroup
            title="Collections"
            options={options.collections}
            selected={collections}
            onToggle={(v) => setCollections((prev) => toggleValue(prev, v))}
          />
          <FilterGroup
            title="Vendors"
            options={options.vendors}
            selected={vendors}
            onToggle={(v) => setVendors((prev) => toggleValue(prev, v))}
          />
          <FilterGroup
            title="Types"
            options={options.types}
            selected={types}
            onToggle={(v) => setTypes((prev) => toggleValue(prev, v))}
          />

          <div className="flex flex-col gap-3 py-4">
            <label htmlFor="shop-sort" className="title-4 tracking-widest uppercase">
              Sort by
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="field"
            >
              <option value="">Default</option>
              <option value="low-high">Price: low to high</option>
              <option value="high-low">Price: high to low</option>
            </select>
          </div>

          <Button variant="outline" size="sm" full onClick={clearAllFilters} disabled={!hasFilters}>
            Clear all
          </Button>
        </aside>

        <section aria-label="Products" className="min-w-0">
          {(collections.length > 0 || vendors.length > 0 || types.length > 0) && (
            <div className="flex flex-wrap gap-2 pb-8">
              {collections.map((c) => (
                <FilterChip key={`c-${c}`} label={c} onRemove={() => setCollections((p) => toggleValue(p, c))} />
              ))}
              {vendors.map((v) => (
                <FilterChip key={`v-${v}`} label={v} onRemove={() => setVendors((p) => toggleValue(p, v))} />
              ))}
              {types.map((t) => (
                <FilterChip key={`t-${t}`} label={t} onRemove={() => setTypes((p) => toggleValue(p, t))} />
              ))}
            </div>
          )}

          {status === "loading" && <ProductGridSkeleton count={PAGE_SIZE} cols={3} />}

          {status === "error" && (
            <StatusMessage
              kind="error"
              message="Products could not be loaded. Check your connection and try again."
              onRetry={() => fetchProducts(page)}
            />
          )}

          {status === "success" && visibleProducts.length === 0 && (
            <StatusMessage
              message={
                hasFilters
                  ? "No products match these filters. Clear a filter to see more."
                  : "New pieces are on their way. Check back soon."
              }
            />
          )}

          {status === "success" && visibleProducts.length > 0 && (
            <ProductGrid products={visibleProducts} cols={3} />
          )}

          <Pagination page={page} pageCount={Math.ceil(totalProducts / PAGE_SIZE)} onChange={changePage} />
        </section>
      </div>
    </>
  );
};

export default Page;
