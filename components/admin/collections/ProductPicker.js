import { useId } from "react";
import { Package, Search } from "lucide-react";
import StatusBadge from "@/components/admin/StatusBadge";

const PickerSkeleton = () => (
  <div className="flex animate-shimmer items-center gap-3 rounded-sm border border-line p-3" aria-hidden="true">
    <div className="size-4 rounded-sm bg-line" />
    <div className="size-12 rounded-sm bg-line" />
    <div className="flex flex-1 flex-col gap-2">
      <div className="h-3 w-2/3 rounded-sm bg-line" />
      <div className="h-3 w-1/4 rounded-sm bg-line" />
    </div>
  </div>
);

/** Searchable checklist of products to put in a collection. */
export default function ProductPicker({ products, loading, selectedIds, onToggle, searchTerm, onSearch }) {
  const searchId = useId();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={searchId} className="field-label">
          Select products
        </label>
        <StatusBadge tone="ink">{selectedIds.length} selected</StatusBadge>
      </div>

      <div className="relative">
        <Search
          size={18}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          id={searchId}
          type="search"
          placeholder="Search products by title"
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          className="field pl-12"
        />
      </div>

      <div className="flex max-h-80 flex-col gap-2 overflow-y-auto" aria-busy={loading}>
        {loading && Array.from({ length: 4 }).map((_, i) => <PickerSkeleton key={i} />)}

        {!loading && products.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-12 text-center">
            <Package size={32} className="text-muted" aria-hidden="true" />
            <p className="body-6 text-muted">No products match your search.</p>
          </div>
        )}

        {!loading &&
          products.map((product) => {
            const checked = selectedIds.includes(product._id);
            return (
              <label
                key={product._id}
                className={`flex cursor-pointer items-center gap-3 rounded-sm border p-3 transition-colors duration-300 ease-luxe focus-within:border-gold hover:border-gold ${
                  checked ? "border-ink bg-white" : "border-line bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  value={product._id}
                  checked={checked}
                  onChange={(e) => onToggle(product._id, e.target.checked)}
                  className="size-4 shrink-0 accent-ink"
                />
                <img
                  src={product.images?.[0]}
                  alt=""
                  className="size-12 shrink-0 rounded-sm bg-cream object-cover"
                />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="title-4 truncate">{product.title}</span>
                  <span className="caption-4 text-muted">Rs. {product.price.toLocaleString()}</span>
                </span>
              </label>
            );
          })}
      </div>
    </div>
  );
}
