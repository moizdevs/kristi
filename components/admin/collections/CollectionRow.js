import { ChevronDown, Edit2, Package } from "lucide-react";
import StatusBadge from "@/components/admin/StatusBadge";
import Button from "@/components/ui/Button";

/** One collection: summary line with edit and expand controls, products when expanded. */
export default function CollectionRow({ collection, expanded, onToggle, onEdit }) {
  const panelId = `collection-products-${collection._id}`;
  const count = collection.products.length;

  return (
    <article className="rounded-sm border border-line bg-white">
      <div className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          {collection.image ? (
            <img src={collection.image} alt={collection.name} className="size-20 shrink-0 rounded-sm object-cover" />
          ) : (
            <div className="flex size-20 shrink-0 items-center justify-center rounded-sm border border-line bg-cream">
              <Package size={28} className="text-muted" aria-hidden="true" />
            </div>
          )}

          <div className="flex min-w-0 flex-col gap-2">
            <h2 className="heading-6 truncate">{collection.name}</h2>
            <p className="body-6 line-clamp-1 text-muted">{collection.description}</p>
            <div>
              <StatusBadge>
                {count} {count === 1 ? "product" : "products"}
              </StatusBadge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={onEdit} aria-label={`Edit ${collection.name}`}>
            <Edit2 size={16} aria-hidden="true" />
            Edit
          </Button>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-controls={panelId}
            aria-label={`${expanded ? "Hide" : "Show"} products in ${collection.name}`}
            className="cursor-pointer rounded-sm border border-line p-2 text-muted transition-colors duration-300 ease-luxe hover:border-gold hover:text-gold"
          >
            <ChevronDown
              size={20}
              className={`transition-transform duration-500 ease-luxe ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {expanded && (
        <div id={panelId} className="border-t border-line bg-cream p-6">
          {count > 0 ? (
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {collection.products.map((product) => (
                <li key={product._id} className="group overflow-hidden rounded-sm border border-line bg-white">
                  <div className="aspect-square overflow-hidden bg-cream">
                    <img
                      src={product.images?.[0]}
                      alt={product.title}
                      className="size-full object-cover transition-transform duration-500 ease-luxe can-hover:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-1 p-3">
                    <h3 className="title-4 line-clamp-1">{product.title}</h3>
                    <p className="caption-3 text-gold">Rs. {product.price.toLocaleString()}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="body-6 py-8 text-center text-muted">No products in this collection.</p>
          )}
        </div>
      )}
    </article>
  );
}
