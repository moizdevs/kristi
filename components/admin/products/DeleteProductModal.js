import AdminModal from "@/components/admin/AdminModal";
import Button from "@/components/ui/Button";

/** Confirmation dialog shown before a product is permanently removed. */
export default function DeleteProductModal({ open, productTitle, deleting, error, onCancel, onConfirm }) {
  return (
    <AdminModal open={open} title="Delete product" onClose={() => !deleting && onCancel()}>
      <div className="flex flex-col gap-6">
        <p className="body-3 text-muted">
          Delete <span className="text-ink">&ldquo;{productTitle}&rdquo;</span>? This permanently removes the
          product and all its data, and cannot be undone.
        </p>

        {error && (
          <p role="alert" className="body-6 text-danger">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <Button variant="outline" full onClick={onCancel} disabled={deleting}>
            Cancel
          </Button>
          <Button variant="danger" full onClick={onConfirm} disabled={deleting}>
            {deleting ? "Deleting" : "Delete product"}
          </Button>
        </div>
      </div>
    </AdminModal>
  );
}
