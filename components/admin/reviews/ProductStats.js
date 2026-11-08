import StatusBadge from "@/components/admin/StatusBadge";
import StarRating from "@/components/admin/reviews/StarRating";

/** Average rating plus approved and pending counts for one product. */
export default function ProductStats({ stats }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="inline-flex items-center gap-2">
        <StarRating rating={Math.round(Number(stats.avgRating))} />
        <span className="title-4">{stats.avgRating}</span>
        <span className="caption-4 text-muted">({stats.count})</span>
      </span>
      <span className="inline-flex flex-wrap gap-2">
        <StatusBadge tone="success">{stats.approved} approved</StatusBadge>
        <StatusBadge tone="warning">{stats.pending} pending</StatusBadge>
      </span>
    </div>
  );
}
