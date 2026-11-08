import { useId } from "react";
import AdminModal from "@/components/admin/AdminModal";
import Button from "@/components/ui/Button";
import ImageUpload from "@/components/admin/collections/ImageUpload";
import ProductPicker from "@/components/admin/collections/ProductPicker";

/**
 * Create / edit dialog for a collection. All state lives in the page; this
 * component only renders the form and reports changes.
 */
export default function CollectionFormModal({
  open,
  isEditing,
  values,
  onChange,
  imagePreview,
  onImageChange,
  products,
  productsLoading,
  selectedProductIds,
  onToggleProduct,
  searchTerm,
  onSearch,
  error,
  saving,
  onSubmit,
  onClose,
}) {
  const nameId = useId();
  const descriptionId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <AdminModal open={open} onClose={onClose} size="xl" title={isEditing ? "Edit collection" : "Create collection"}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="flex flex-col gap-2">
              <label htmlFor={nameId} className="field-label">
                Collection name
              </label>
              <input
                id={nameId}
                type="text"
                required
                value={values.name}
                onChange={(e) => onChange("name", e.target.value)}
                placeholder="For example, Summer collection"
                className="field"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor={descriptionId} className="field-label">
                Description
              </label>
              <textarea
                id={descriptionId}
                rows={4}
                value={values.description}
                onChange={(e) => onChange("description", e.target.value)}
                placeholder="Describe this collection"
                className="field resize-none"
              />
            </div>

            <ProductPicker
              products={products}
              loading={productsLoading}
              selectedIds={selectedProductIds}
              onToggle={onToggleProduct}
              searchTerm={searchTerm}
              onSearch={onSearch}
            />
          </div>

          <div>
            <ImageUpload preview={imagePreview} onChange={onImageChange} />
          </div>
        </div>

        {error && (
          <p role="alert" className="body-6 text-danger">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3 border-t border-line pt-6">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving" : isEditing ? "Update collection" : "Create collection"}
          </Button>
        </div>
      </form>
    </AdminModal>
  );
}
