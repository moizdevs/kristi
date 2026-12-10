"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { ShoppingCart02Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { addItem } from "@/redux/cart/cartSlice";
import Button from "@/components/ui/Button";
import { optimizedImageUrl } from "@/lib/imageUrl";

const formatPrice = (value) => `Rs. ${Number(value).toLocaleString("en-US")}`;

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  // Clear the "Added" confirmation after a moment.
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [added]);

  const href = `/product/${product._id}`;
  const image = product.images?.[0] || product.images?.[1];
  const onSale = product.compareAtPrice > product.price;
  const discount = onSale
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    dispatch(
      addItem({
        id: product._id,
        title: product.title,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        image: product.images?.[0] || "",
      }),
    );
    setAdded(true);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-sm bg-line">
        <Link href={href} className="block aspect-3/4" aria-label={product.title} tabIndex={-1}>
          {image && (
            <img
              src={optimizedImageUrl(image, 640)}
              srcSet={`${optimizedImageUrl(image, 480)} 480w, ${optimizedImageUrl(image, 800)} 800w`}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              alt={product.title}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-top transition-transform duration-500 ease-luxe group-hover:scale-105"
            />
          )}
        </Link>

        {discount > 0 && (
          <span className="caption-4 absolute top-3 left-3 rounded-sm bg-gold px-2 py-1 text-ink">
            {discount}% off
          </span>
        )}

        {/* Visible by default; tucked away until hover on devices that can hover. */}
        <div className="absolute inset-x-3 bottom-3 transition-[opacity,transform] duration-500 ease-luxe can-hover:translate-y-2 can-hover:opacity-0 can-hover:group-focus-within:translate-y-0 can-hover:group-focus-within:opacity-100 can-hover:group-hover:translate-y-0 can-hover:group-hover:opacity-100">
          <Button className="max-[500]:text-[20px] text-base" variant="light" size="sm" full onClick={handleAddToCart} aria-live="polite">
            <HugeiconsIcon icon={added ? Tick02Icon : ShoppingCart02Icon} size={16} />
            {added ? "Added to cart" : "Add to cart"}
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-1 pt-4">
        {product.collection?.name && (
          <p className="caption-4 tracking-widest text-muted uppercase">
            {product.collection.name}
          </p>
        )}
        <h3 className="heading-6 line-clamp-2 min-h-14">
          <Link href={href} className="transition-colors duration-300 ease-luxe hover:text-gold">
            {product.title}
          </Link>
        </h3>
        <p className="flex items-baseline gap-3 text-sm">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          {onSale && (
            <span className="text-muted line-through">{formatPrice(product.compareAtPrice)}</span>
          )}
        </p>
      </div>
    </article>
  );
};

export const ProductCardSkeleton = () => (
  <div className="flex flex-col gap-4">
    <div className="aspect-3/4 animate-shimmer rounded-sm bg-line" />
    <div className="flex flex-col gap-2">
      <div className="h-4 w-1/3 animate-shimmer rounded-sm bg-line" />
      <div className="h-5 w-3/4 animate-shimmer rounded-sm bg-line" />
      <div className="h-4 w-1/2 animate-shimmer rounded-sm bg-line" />
    </div>
  </div>
);

export default ProductCard;
