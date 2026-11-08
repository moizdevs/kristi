import { Check, Trash2, MessageSquare } from "lucide-react";
import StatusBadge from "@/components/admin/StatusBadge";
import Button from "@/components/ui/Button";
import StarRating from "@/components/admin/reviews/StarRating";

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

/** One customer review with its approval control and delete action. */
export default function ReviewItem({ review, updating, onApprovalChange, onDelete }) {
  const name = review.reviewDisplayName || "Anonymous";
  const busy = updating === review._id;

  return (
    <article className="flex flex-col justify-between gap-6 rounded-sm border border-line bg-white p-6 sm:flex-row">
      <div className="min-w-0 flex-1">
        <div className="mb-4 flex items-center gap-3">
          <div
            aria-hidden="true"
            className="title-2 flex size-10 shrink-0 items-center justify-center rounded-sm border border-line bg-cream"
          >
            {(review.reviewDisplayName || "U")[0].toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="title-3 truncate">{name}</p>
            <time className="caption-4 text-muted">{formatDate(review.createdAt)}</time>
          </div>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          <StarRating rating={review.rating} />
          <span className="caption-3 text-muted">{review.rating}.0</span>
        </div>
        <h3 className="title-2 wrap-break-word">{review.reviewTitle}</h3>
        <p className="body-6 mt-2 mb-4 leading-relaxed wrap-break-word text-muted">{review.reviewContent}</p>

        {review.isApproved ? (
          <StatusBadge tone="success">
            <Check size={14} className="mr-1" aria-hidden="true" />
            Approved
          </StatusBadge>
        ) : (
          <StatusBadge tone="warning">
            <MessageSquare size={14} className="mr-1" aria-hidden="true" />
            Pending approval
          </StatusBadge>
        )}
        {busy && <p className="caption-4 mt-3 text-muted">Updating...</p>}
      </div>

      <div className="flex flex-row gap-3 border-t border-line pt-4 sm:min-w-40 sm:flex-col sm:border-t-0 sm:pt-0">
        <label htmlFor={`approval-${review._id}`} className="sr-only">
          Approval for review by {name}
        </label>
        <select
          id={`approval-${review._id}`}
          value={review.isApproved ? "Approve" : "Not Approve"}
          onChange={(e) => onApprovalChange(review._id, e.target.value === "Approve")}
          disabled={busy}
          className="field flex-1 cursor-pointer py-2 text-sm disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
        >
          <option>Approve</option>
          <option>Not Approve</option>
        </select>

        <Button variant="outline-danger" size="sm" className="flex-1 sm:flex-none" onClick={() => onDelete(review)}>
          <Trash2 size={16} aria-hidden="true" />
          Delete
        </Button>
      </div>
    </article>
  );
}
