import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import StatusMessage from "@/components/ui/StatusMessage";
import CollectionCard from "@/components/CollectionCard";
import { getCollections } from "@/lib/getCollections";

const gridClass = "grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6";

/**
 * Server component. Collections are read on the server and arrive inside the
 * page HTML, so visitors never wait on a client side fetch or a skeleton.
 */
const Collections = async () => {
  let collections = [];
  let failed = false;

  try {
    collections = await getCollections();
  } catch (err) {
    console.error("Failed to load collections:", err);
    failed = true;
  }

  return (
    <Section aria-labelledby="collections-heading">
      <SectionHeading
        id="collections-heading"
        eyebrow="Browse by category"
        title="Shop by collection"
      />

      {failed && (
        <StatusMessage
          kind="error"
          message="Collections could not be loaded right now. Please refresh the page in a moment."
        />
      )}

      {!failed && collections.length === 0 && (
        <StatusMessage message="No collections available yet." />
      )}

      {collections.length > 0 && (
        <div className={gridClass}>
          {collections.map((collection) => (
            <CollectionCard key={collection._id} collection={collection} />
          ))}
        </div>
      )}
    </Section>
  );
};

export default Collections;
