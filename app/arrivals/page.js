import PageHeader from "@/components/ui/PageHeader";
import StatusMessage from "@/components/ui/StatusMessage";
import { ProductGrid } from "@/components/ProductGrid";
import { getNewArrivals } from "@/lib/getNewArrivals";

// Re-render at most every five minutes; admin changes purge it sooner.
export const revalidate = 300;

export const metadata = {
  title: "New arrivals | Kristi",
  description: "The latest pieces to join the Kristi collection.",
};

const Page = async () => {
  let newProducts = [];
  let failed = false;

  try {
    newProducts = await getNewArrivals();
  } catch (error) {
    console.error("Error fetching new products:", error);
    failed = true;
  }

  return (
    <>
      <PageHeader
        eyebrow="Just landed"
        title="New arrivals"
        description="The latest pieces to join the Kristi collection."
        trail={[{ label: "New arrivals" }]}
      />

      <div className="page-container pb-16 md:pb-24">
        {failed && (
          <StatusMessage
            kind="error"
            message="New arrivals could not be loaded right now. Please refresh the page in a moment."
          />
        )}
        {!failed && newProducts.length === 0 && (
          <StatusMessage message="No new arrivals yet. Check back soon." />
        )}
        {newProducts.length > 0 && <ProductGrid products={newProducts} />}
      </div>
    </>
  );
};

export default Page;
