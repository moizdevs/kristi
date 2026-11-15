import { unstable_cache } from "next/cache";
import connectToDatabase from "@/lib/dbConnect";
import { Product } from "@/Models/Product";
import "@/Models/Collection"; // registers the model that populate("collection") needs
import { productCardFields, toProductCard } from "@/lib/productCardFields";
import { PRODUCTS_TAG } from "@/lib/getTrendingProducts";

const NEW_ARRIVAL_DAYS = 30;

/**
 * Products added in the last 30 days, in the same natural order the old
 * /api/arrivals returned. Card fields only, lean, cached for five minutes and
 * purged with the rest of the product cache.
 */
export const getNewArrivals = unstable_cache(
  async () => {
    await connectToDatabase();
    const since = new Date(Date.now() - NEW_ARRIVAL_DAYS * 24 * 60 * 60 * 1000);
    const docs = await Product.find({ createdAt: { $gte: since } })
      .select(productCardFields)
      .populate("collection", "name")
      .lean();
    return docs.map(toProductCard);
  },
  ["new-arrivals"],
  { revalidate: 300, tags: [PRODUCTS_TAG] },
);
