import { Star } from "lucide-react";

/** Five gold stars with a text alternative, e.g. "4 out of 5 stars". */
export default function StarRating({ rating, size = 16 }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="inline-flex items-center gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          aria-hidden="true"
          className={i < rating ? "fill-gold text-gold" : "text-line"}
        />
      ))}
    </span>
  );
}
