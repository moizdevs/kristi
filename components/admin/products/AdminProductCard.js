import { Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/admin/StatusBadge";

/** One product in the inventory grid, with its status, pricing and a delete action. */
export default function AdminProductCard({ product, onDelete }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-line bg-white">
      <div className="relative aspect-4/5 overflow-hidden bg-cream">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="size-full object-cover object-top transition-transform duration-500 ease-luxe can-hover:group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <StatusBadge tone={product.status === "active" ? "success" : "neutral"}>
            {product.status === "active" ? "Active" : "Draft"}
          </StatusBadge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-col gap-1">
          <h3 className="title-3 line-clamp-2">{product.title}</h3>
          <p className="caption-2 line-clamp-2 text-muted">{product.description}</p>
        </div>

        <div className="flex flex-wrap items-baseline gap-2">
          <span className="title-3">Rs. {product.price.toLocaleString()}</span>
          {product.compareAtPrice && (
            <span className="caption-2 text-muted line-through">
              Rs. {product.compareAtPrice.toLocaleString()}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {product.compareAtPrice && product.price && (
            <StatusBadge tone="warning">
              {(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100).toFixed(0)}% off
            </StatusBadge>
          )}
          {product.hasVariants && (
            <span className="caption-2 text-muted">{product.variants?.length || 0} variants</span>
          )}
        </div>

        <Button
          variant="outline-danger"
          size="sm"
          full
          className="mt-auto"
          onClick={() => onDelete(product)}
          aria-label={`Delete ${product.title}`}
        >
          <Trash2 size={14} />
          Delete product
        </Button>
      </div>
    </article>
  );
}
