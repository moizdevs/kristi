/** Loading placeholder shaped like the product tiles on the reviews overview. */
export default function ReviewsSkeleton({ count = 4 }) {
  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      aria-busy="true"
      aria-label="Loading reviews"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-sm border border-line bg-white">
          <div className="aspect-4/5 animate-shimmer bg-line" />
          <div className="flex flex-col gap-3 p-4">
            <div className="h-4 w-2/3 animate-shimmer rounded-sm bg-line" />
            <div className="h-3 w-full animate-shimmer rounded-sm bg-line" />
            <div className="h-3 w-1/2 animate-shimmer rounded-sm bg-line" />
          </div>
        </div>
      ))}
    </div>
  );
}
