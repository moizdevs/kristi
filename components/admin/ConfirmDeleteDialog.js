"use client";

import AdminModal from "@/components/admin/AdminModal";
import Button from "@/components/ui/Button";

/**
 * Replaces window.confirm for destructive admin actions. Open while `open` is
 * true; `onConfirm` runs the delete, `onCancel` dismisses without changes.
 */
export default function ConfirmDeleteDialog({ open, title, message, busy = false, onConfirm, onCancel }) {
  return (
    <AdminModal open={open} title={title} onClose={onCancel}>
      <p className="body-6 text-muted">{message}</p>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="outline" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="danger" size="sm" onClick={onConfirm} disabled={busy}>
          Delete
        </Button>
      </div>
    </AdminModal>
  );
}
