import { NextResponse } from "next/server";
import { getNewArrivals } from "@/lib/getNewArrivals";

// The arrivals page now reads the same cached list directly. This endpoint is
// kept for anything else that still calls it.
export async function GET() {
  try {
    const products = await getNewArrivals();
    return NextResponse.json(
      { message: "Products fetched successfully", products },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { message: "Server error while fetching products" },
      { status: 500 },
    );
  }
}
