const tones = {
  neutral: "border-line text-muted",
  success: "border-success text-success",
  warning: "border-gold text-gold",
  danger: "border-danger text-danger",
  ink: "border-ink text-ink",
};

/** Small outlined label for order, stock and review states. */
export default function StatusBadge({ tone = "neutral", children }) {
  return (
    <span
      className={`caption-4 inline-flex items-center rounded-sm border bg-white px-2 py-1 capitalize ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
