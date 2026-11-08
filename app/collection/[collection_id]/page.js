import { notFound } from "next/navigation";
import { Collection } from "@/Models/Collection";
import ProductAddCard from "@/components/CollecProdAddCard";
import connectToDatabase from "@/lib/dbConnect";
// Imported for its side effect: registers the Product model so populate() works.
import "@/Models/Product";

const page = async ({ params }) => {
  const { collection_id } = await params;
  await connectToDatabase();
  const collection = await Collection.findById(collection_id).populate("products");

  if (!collection) notFound();

  return (
    <ProductAddCard
      products={JSON.stringify(collection.products)}
      title={collection.name}
    />
  );
};

export default page;
