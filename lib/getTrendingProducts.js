import { unstable_cache } from "next/cache";
import connectToDatabase from "@/lib/dbConnect";
import { Product } from "@/Models/Product";
import "@/Models/Collection"; // registers the model that populate("collection") needs
import { productCardFields, toProductCard } from "@/lib/productCardFields";

export const PRODUCTS_TAG = "products";
export const TRENDING_PRODUCT_LIMIT = 8;

/**
 * The first products shown in the homepage "Trending" grid.
 *
 * GET /api/products returns the whole catalogue with every field, and the
 * homepage then threw away everything but the first eight. This asks the
 * database for exactly what a card shows instead:
 * - limit() so only eight documents leave the database
 * - select() with $slice so only the two images the card can use are read,
 *   and descriptions and variants are skipped
 * - populate() restricted to the collection name
 * - lean() to skip building Mongoose documents
 * The order is unchanged (natural order, same as the old API). The result is
 * cached for five minutes and purged by purgeHomepageCache when admin saves.
 */
export const getTrendingProducts = unstable_cache(
  async () => {
    await connectToDatabase();
    const docs = await Product.find({})
      .limit(TRENDING_PRODUCT_LIMIT)
      .select(productCardFields)
      .populate("collection", "name")
      .lean();

    return docs.map(toProductCard);
  },
  ["home-trending-products"],
  { revalidate: 300, tags: [PRODUCTS_TAG] },
);
