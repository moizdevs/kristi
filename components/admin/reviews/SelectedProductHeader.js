import AdminCard from "@/components/admin/AdminCard";
import ProductStats from "@/components/admin/reviews/ProductStats";

/** Summary of the product whose reviews are being moderated. */
export default function SelectedProductHeader({ product, stats }) {
  return (
    <AdminCard className="flex flex-col gap-6 sm:flex-row">
      {product.images?.[0] && (
        <img
          src={product.images[0]}
          alt={product.title}
          className="h-48 w-40 shrink-0 rounded-sm object-cover object-top"
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <h2 className="heading-5 wrap-break-word">{product.title}</h2>
        <p className="body-6 line-clamp-2 text-muted">{product.description}</p>
        {product.price && (
          <p className="title-2 text-gold">Rs. {product.price.toLocaleString()}</p>
        )}
        <ProductStats stats={stats} />
      </div>
    </AdminCard>
  );
}
