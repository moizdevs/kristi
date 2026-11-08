"use client";
import React from "react";

export const RatingBreakdown = ({ reviews }) => {
  const total = reviews.length || 1; // Avoid division by zero

  // Count the number of each star
  const counts = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r === star).length;
    return {
      star,
      count,
      percentage: (count / total) * 100,
    };
  });

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      {counts.map(({ star, count, percentage }) => (
        <div key={star} className="flex items-center gap-3">
          <span className="caption-4 w-12 shrink-0 text-muted">{star} stars</span>

          {/* Progress bar. The width is data driven, so it is the one inline style. */}
          <div className="h-2 flex-1 overflow-hidden rounded-sm bg-line">
            <div className="h-2 rounded-sm bg-gold" style={{ width: `${percentage}%` }} />
          </div>

          <span className="caption-4 w-5 text-right text-muted">{count}</span>
        </div>
      ))}
    </div>
  );
};
