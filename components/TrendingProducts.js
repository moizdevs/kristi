import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import StatusMessage from "@/components/ui/StatusMessage";
import ProductCard from "@/components/ProductCard";
import { getTrendingProducts } from "@/lib/getTrendingProducts";

const gridClass = "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6";

/**
 * Server component. The products are read on the server and arrive inside the
 * page HTML, so there is no client side fetch and no skeleton to wait behind.
 * ProductCard stays a client component because it owns the add to cart button.
 */
const TrendingProducts = async () => {
  let products = [];
  let failed = false;

  try {
    products = await getTrendingProducts();
  } catch (err) {
    console.error("Failed to load trending products:", err);
    failed = true;
  }

  return (
    <Section tone="white" aria-labelledby="trending-heading">
      <SectionHeading
        id="trending-heading"
        eyebrow="This season"
        title="Trending products"
        action={{ label: "View all products", href: "/shop" }}
      />

      {failed && (
        <StatusMessage
          kind="error"
          message="Products could not be loaded right now. Please refresh the page in a moment."
        />
      )}

      {!failed && products.length === 0 && (
        <StatusMessage message="New pieces are on their way. Check back soon." />
      )}

      {products.length > 0 && (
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
