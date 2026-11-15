import { unstable_cache } from "next/cache";
import connectToDatabase from "@/lib/dbConnect";
import { Collection } from "@/Models/Collection";

export const COLLECTIONS_TAG = "collections";

/**
 * Collections for the homepage grid.
 *
 * Differences from GET /api/collections, which the admin pages still use:
 * - No populate. The card only shows a piece count, so full product documents
 *   (images, variants, descriptions) were being loaded and sent for nothing.
 * - .lean() skips building Mongoose documents.
 * - Only the fields the card needs are selected.
 * - The result is cached for five minutes and purged when the admin saves a
 *   collection (see revalidateTag in app/api/collections/route.js).
 */
export const getCollections = unstable_cache(
  async () => {
    await connectToDatabase();
    const docs = await Collection.find({}).select("name image products").lean();

    return docs.map(({ _id, name, image, products = [] }) => ({
      _id: String(_id),
      name,
      image: image || "",
      productCount: products.length,
    }));
  },
  ["home-collections"],
  { revalidate: 300, tags: [COLLECTIONS_TAG] },
);
