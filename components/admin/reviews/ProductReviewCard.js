import { Package } from "lucide-react";
import ProductStats from "@/components/admin/reviews/ProductStats";

/** Selectable product tile on the reviews overview. */
export default function ProductReviewCard({ product, stats, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-sm border border-line bg-white text-left transition-colors duration-300 ease-luxe hover:border-gold"
    >
      <div className="aspect-4/5 overflow-hidden bg-cream">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.title}
            className="size-full object-cover object-top transition-transform duration-500 ease-luxe group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <Package size={48} className="text-muted" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="title-3 line-clamp-1">{product.title}</h3>
          {product.price && (
            <span className="title-4 shrink-0 text-gold">Rs. {product.price.toLocaleString()}</span>
          )}
        </div>
        <p className="body-6 line-clamp-2 text-muted">{product.description}</p>
        <ProductStats stats={stats} />
      </div>
    </button>
  );
}
