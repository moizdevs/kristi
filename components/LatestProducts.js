import { ProductGrid } from "@/components/ProductGrid";
import StatusMessage from "@/components/ui/StatusMessage";
import { getTrendingProducts } from "@/lib/getTrendingProducts";

const PRODUCT_LIMIT = 4;

/**
 * "You might also like". Server component that reuses the cached trending
 * list, so it costs no extra database query, and leaves out the product the
 * visitor is already looking at.
 */
export default async function LatestProducts({ excludeId }) {
  let products = [];
  let failed = false;

  try {
    products = (await getTrendingProducts())
      .filter((product) => product._id !== String(excludeId))
      .slice(0, PRODUCT_LIMIT);
  } catch (err) {
    console.error("Failed to load related products:", err);
    failed = true;
  }

  return (
    <section aria-labelledby="latest-heading" className="mt-16 md:mt-24">
      <h2 id="latest-heading" className="heading-3 mb-8 md:mb-12">
        You might also like
      </h2>

      {failed && (
        <StatusMessage
          kind="error"
          message="Products could not be loaded right now. Please refresh the page in a moment."
        />
      )}
      {!failed && products.length === 0 && (
        <StatusMessage message="New pieces are on their way. Check back soon." />
      )}
      {products.length > 0 && <ProductGrid products={products} cols="row" />}
    </section>
  );
}
