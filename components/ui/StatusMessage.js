import { AlertCircle, Boxes } from "lucide-react";
import Button from "@/components/ui/Button";

/**
 * Shared error and empty states for data driven sections. Passing `onRetry`
 * shows a retry button, which is what distinguishes an error from "nothing here".
 */
export default function StatusMessage({ kind = "empty", message, onRetry }) {
  const Icon = kind === "error" ? AlertCircle : Boxes;

  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className="flex flex-col items-center justify-center gap-3 py-16 text-center"
    >
      <Icon size={32} className="text-muted" aria-hidden="true" />
      <p className="body-6 max-w-sm text-muted">{message}</p>
      {onRetry && (
        <Button size="sm" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}
