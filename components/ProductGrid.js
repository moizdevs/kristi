import ProductCard, { ProductCardSkeleton } from "@/components/ProductCard";

const base = "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6";

// Full width pages show four across on large screens. Pages that sit next to
// a sidebar stay at three so cards keep a comfortable width.
const columns = {
  4: `${base} xl:grid-cols-4`,
  3: base,
  // A single row of four, e.g. "You might also like".
  row: "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6",
};

export const ProductGrid = ({ products, cols = 4 }) => (
  <div className={columns[cols]}>
    {products.map((product) => (
      <ProductCard key={product._id} product={product} />
    ))}
  </div>
);

export const ProductGridSkeleton = ({ count = 8, cols = 4 }) => (
  <div className={columns[cols]} aria-busy="true">
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);
