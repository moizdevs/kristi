import { revalidatePath, revalidateTag } from "next/cache";
import { COLLECTIONS_TAG } from "@/lib/getCollections";
import { PRODUCTS_TAG } from "@/lib/getTrendingProducts";

/**
 * Drops cached storefront data so an admin change shows up straight away.
 * Collections and products are purged together because each one appears inside
 * the other: product cards show their collection name, and collection cards
 * show how many products they hold.
 */
export const purgeHomepageCache = () => {
  revalidateTag(COLLECTIONS_TAG, { expire: 0 });
  revalidateTag(PRODUCTS_TAG, { expire: 0 });
  revalidatePath("/");
  revalidatePath("/arrivals");
  revalidatePath("/product/[slug]", "page");
  revalidatePath("/collection/[collection_id]", "page");
};
