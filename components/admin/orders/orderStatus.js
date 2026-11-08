export const ORDER_STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

// Maps an order status to a StatusBadge tone. Unknown values fall back to pending.
const TONES = {
  pending: "warning",
  processing: "neutral",
  shipped: "ink",
  delivered: "success",
  cancelled: "danger",
};

export const orderTone = (status) => TONES[status] ?? TONES.pending;

export const orderStatusLabel = (status) =>
  status ? status.charAt(0).toUpperCase() + status.slice(1) : "";
