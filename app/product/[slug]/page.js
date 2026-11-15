import Link from "next/link";
import { notFound } from "next/navigation";
import connectToDatabase from "@/lib/dbConnect";
import { Product } from "@/Models/Product";
import ProductDetails from "@/components/ProductDetails";
import LatestProducts from "@/components/LatestProducts";
import ProductTabs from "@/components/Tabs";
import Rating from "@/components/Rating";

// Re-render at most every five minutes; admin changes purge it sooner.
export const revalidate = 300;

const crumbLink = "transition-colors duration-300 ease-luxe hover:text-gold";

export default async function Page({ params }) {
  const { slug } = await params;

  await connectToDatabase();
  const product = await Product.findById(slug).lean();

  if (!product) notFound();

  return (
    <div className="page-container py-8 md:py-12">
      {/* ProductDetails owns the page H1, so the breadcrumb stays a plain nav. */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="caption-4 flex flex-wrap items-center gap-2 text-muted">
          <li>
            <Link href="/" className={crumbLink}>
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/shop" className={crumbLink}>
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">
            {product.title}
          </li>
        </ol>
      </nav>

      <ProductDetails product={JSON.stringify(product)} />

      <div className="mt-16 md:mt-24">
        <ProductTabs description={product.description} reviews={""} />
      </div>

      <div className="mt-16 md:mt-24">
        <Rating item={JSON.stringify(product)} />
      </div>

      <LatestProducts excludeId={slug} />
    </div>
  );
}
