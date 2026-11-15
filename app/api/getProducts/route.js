import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/dbConnect";
import { Product } from "@/Models/Product";

// Product picker for the admin collection form. The admin page has always
// requested this route, but it did not exist, so the picker never filled.
// It needs only a name, a price and a thumbnail for each product.
export async function GET() {
  try {
    await connectToDatabase();
    const products = await Product.find({})
      .select({ title: 1, price: 1, images: { $slice: 1 } })
      .lean();
    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ message: "Server error while fetching products" }, { status: 500 });
  }
}
