import fs from "fs";
import path from "path";
import connectToDatabase from "@/lib/dbConnect";
import { Product } from "@/Models/Product";
import { Collection } from "@/Models/Collection";
import { NextResponse } from "next/server";
import { purgeHomepageCache } from "@/lib/purgeHomepageCache";
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const SEARCH_RESULT_LIMIT = 8;

export async function GET(request) {
  const query = new URL(request.url).searchParams.get("q")?.trim();

  try {
    await connectToDatabase();

    // Search: let the database match on title and return a few small results,
    // instead of sending the whole catalogue for the browser to filter.
    if (query) {
      const products = await Product.find({
        title: { $regex: escapeRegex(query), $options: "i" },
      })
        .select({ title: 1, price: 1, images: { $slice: 1 } })
        .limit(SEARCH_RESULT_LIMIT)
        .lean();
      return NextResponse.json({ products }, { status: 200 });
    }

    // Admin list: full documents, but lean so Mongoose skips building objects.
    const products = await Product.find({}).populate("collection").lean();
    return NextResponse.json(
      {
        message: "Products fetched successfully",
        products,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      {
        message: "Server error while fetching products",
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  await connectToDatabase();

  try {
    const formData = await request.formData();

    const title = formData.get("title");
    const price = formData.get("price");
    const compareAtPrice = formData.get("compareAtPrice");
    const description = formData.get("description");
    const status = formData.get("status") || "active";
    const vendor = formData.get("vendor") || "";
    const productType = formData.get("productType") || "";
    const collection = formData.get("collection") || "";
    const hasVariants = formData.get("hasVariants") === "true";

    let options = [];
    let variants = [];

    if (hasVariants) {
      const optionsData = formData.get("options");
      const variantsData = formData.get("variants");

      if (optionsData) {
        options = JSON.parse(optionsData);
      }

      if (variantsData) {
        variants = JSON.parse(variantsData);
      }
    }

    // Handle multiple image files
    const files = formData.getAll("uploads");

    if (!files || files.length === 0) {
      return NextResponse.json(
        { message: "No images uploaded" },
        { status: 400 }
      );
    }

    // Upload all images to Cloudinary
    const imageUrls = [];

    for (const file of files) {
      if (!file || file.size === 0) continue;

      const buffer = Buffer.from(await file.arrayBuffer());

      // Upload to Cloudinary
      const uploadResult = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            resource_type: 'auto',
            folder: 'products', // Organize in products folder
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        uploadStream.end(buffer);
      });

      imageUrls.push(uploadResult.secure_url); // ✅ Cloudinary URL
    }

    // Create product data object
    const productData = {
      title,
      description,
      compareAtPrice: Number(compareAtPrice),
      images: imageUrls,
      price: Number(price),
      status,
      vendor,
      productType,
      collection,
      hasVariants,
    };

    // Add variants data if product has variants
    if (hasVariants) {
      productData.options = options;
      productData.variants = variants;
    }

    // Save product in DB
    const product = await Product.create(productData);

    // If a collection is selected, add the product to the collection's products list
    if (collection) {
      await Collection.findByIdAndUpdate(collection, {
        $push: { products: product._id },
      });
    }

    purgeHomepageCache();
    return NextResponse.json(
      {
        message: "Product added successfully",
        product,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Product upload error:", error);
    return NextResponse.json(
      { message: "Failed to add product", error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  await connectToDatabase();

  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("id");

    if (!productId) {
      return NextResponse.json(
        { message: "Product ID is required" },
        { status: 400 }
      );
    }

    // Find the product first to get image URLs and collection
    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    // Delete all product images from the file system
    const uploadDir = path.join(process.cwd(), "public");

    for (const imageUrl of product.images) {
      const imagePath = path.join(uploadDir, imageUrl);

      try {
        if (fs.existsSync(imagePath)) {
          await fs.promises.unlink(imagePath);
        }
      } catch (error) {
        console.error(`Failed to delete image: ${imagePath}`, error);
        // Continue even if image deletion fails
      }
    }

    // Remove product from collection if it belongs to one
    if (product.collection) {
      await Collection.findByIdAndUpdate(product.collection, {
        $pull: { products: product._id },
      });
    }

    // Delete the product from database
    await Product.findByIdAndDelete(productId);

    purgeHomepageCache();
    return NextResponse.json(
      {
        message: "Product deleted successfully",
        deletedProduct: product,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Product deletion error:", error);
    return NextResponse.json(
      { message: "Failed to delete product", error: error.message },
      { status: 500 }
    );
  }
}