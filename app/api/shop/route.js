import { Product } from "@/Models/Product";
import connectToDatabase from "@/lib/dbConnect";
import { NextResponse } from "next/server";
import "@/Models/Collection"; // registers the model that populate("collection") needs
import { productCardFields } from "@/lib/productCardFields";

const PAGE_SIZE = 6;

// The shop page also filters by vendor and type, so those ride along.
const shopFields = { ...productCardFields, vendor: 1, productType: 1 };

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, parseInt(searchParams.get("page"), 10) || 1);
  const skip = (page - 1) * PAGE_SIZE;

  try {
    await connectToDatabase();

    // The count and the page do not depend on each other, so run them together.
    const [totalProducts, products] = await Promise.all([
      Product.countDocuments({}),
      Product.find({})
        .select(shopFields)
        .populate("collection", "name")
        .skip(skip)
        .limit(PAGE_SIZE)
        .lean(),
    ]);

    return NextResponse.json(
      { message: "Products fetched successfully", products, totalProducts },
      {
        status: 200,
        // Let the CDN reuse a page for a minute and refresh it in the background.
        headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
      },
    );
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { message: "Server error while fetching products" },
      { status: 500 },
    );
  }
}
