import Link from "next/link";
import { optimizedImageUrl } from "@/lib/imageUrl";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const CollectionCard = ({ collection }) => {
  const pieceCount = collection.productCount;

  return (
    <Link
      href={`/collection/${collection._id}`}
      className="group block rounded-sm focus-visible:outline-offset-4"
    >
      <div className="relative aspect-3/4 overflow-hidden rounded-sm bg-line">
        {collection.image && (
          <img
            src={optimizedImageUrl(collection.image, 640)}
            srcSet={`${optimizedImageUrl(collection.image, 480)} 480w, ${optimizedImageUrl(collection.image, 800)} 800w`}
            sizes="(min-width: 768px) 25vw, 50vw"
            alt={collection.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-luxe group-hover:scale-105"
          />
        )}

        {/* Flat tint that lifts on hover. */}
        <div className="absolute inset-0 bg-ink/10 transition-opacity duration-500 ease-luxe group-hover:opacity-0" />

        {/* Caption plate */}
        <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-sm bg-cream/95 px-3 py-2 md:inset-x-3 md:bottom-3 md:gap-3 md:px-4 md:py-3">
          <div className="min-w-0">
            <h3 className="heading-6">{collection.name}</h3>
            {pieceCount > 0 && (
              <p className="caption-4 text-muted">
                {pieceCount} {pieceCount === 1 ? "piece" : "pieces"}
              </p>
            )}
          </div>
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            size={20}
            className="shrink-0 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
};

export default CollectionCard;
