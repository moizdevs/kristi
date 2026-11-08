import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

/** A removable pill for an active filter. */
export default function FilterChip({ label, onRemove }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Remove filter ${label}`}
      className="caption-4 inline-flex cursor-pointer items-center gap-2 rounded-sm border border-line bg-white px-3 py-2 transition-colors duration-300 ease-luxe hover:border-gold hover:text-gold"
    >
      {label}
      <HugeiconsIcon icon={Cancel01Icon} size={14} />
    </button>
  );
}
