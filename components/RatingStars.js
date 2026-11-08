"use client";
import React, { useState } from "react";

const STAR_PATH =
  "M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z";

const Star = ({ filled }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    width={24}
    height={24}
    aria-hidden="true"
    className={`size-5 transition-colors duration-300 ease-luxe ${filled ? "text-gold" : "text-line"}`}
  >
    <path d={STAR_PATH} />
  </svg>
);

/**
 * Read only when `setRating` is omitted (announced as one image with a text
 * value); otherwise a row of star buttons that set the rating.
 */
export const StarRating = ({ rating = 0, setRating }) => {
  const [hover, setHover] = useState(0);

  if (!setRating) {
    return (
      <div className="flex items-center gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} filled={rating >= star} />
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1" role="group" aria-label="Your rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className="cursor-pointer rounded-sm active:scale-[0.98]"
          aria-label={`${star} out of 5 stars`}
          aria-pressed={rating === star}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          onClick={() => setRating(star)}
        >
          <Star filled={hover >= star || (!hover && rating >= star)} />
        </button>
      ))}
    </div>
  );
};
