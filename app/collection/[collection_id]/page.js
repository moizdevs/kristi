import { notFound } from "next/navigation";
import { Collection } from "@/Models/Collection";
import ProductAddCard from "@/components/CollecProdAddCard";
import connectToDatabase from "@/lib/dbConnect";
import { productCardFields } from "@/lib/productCardFields";
// Imported for its side effect: registers the Product model so populate() works.
import "@/Models/Product";

// Re-render at most every five minutes; admin changes purge it sooner.
export const revalidate = 300;

const page = async ({ params }) => {
  const { collection_id } = await params;
  await connectToDatabase();
  // Cards need a handful of fields, plus createdAt for the "Newest" sort.
  const collection = await Collection.findById(collection_id)
    .populate({ path: "products", select: { ...productCardFields, createdAt: 1 } })
    .lean();

  if (!collection) notFound();

  return (
    <ProductAddCard
      products={JSON.stringify(collection.products)}
      title={collection.name}
    />
  );
};

export default page;
