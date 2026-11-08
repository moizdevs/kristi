"use client";
import React, { useState, useEffect } from "react";
import { Plus, Tag } from "lucide-react";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminCard from "@/components/admin/AdminCard";
import AdminModal from "@/components/admin/AdminModal";
import Button from "@/components/ui/Button";
import AdminProductCard from "@/components/admin/products/AdminProductCard";
import DeleteProductModal from "@/components/admin/products/DeleteProductModal";
import FormSection from "@/components/admin/products/FormSection";
import Field from "@/components/admin/products/Field";
import ImageUploader from "@/components/admin/products/ImageUploader";
import OptionEditor from "@/components/admin/products/OptionEditor";
import VariantTable from "@/components/admin/products/VariantTable";

const Page = () => {
  const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [open, setOpen] = useState(false);
  const [previews, setPreviews] = useState([]);
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, productId: null, productTitle: "" });
  const [deleting, setDeleting] = useState(false);
  // Inline messages shown in place of browser dialogs.
  const [formError, setFormError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    description: "",
    compareAtPrice: "",
    images: [],
    status: "active",
    vendor: "",
    productType: "",
    collection: "",
    hasVariants: false,
    options: [],
    variants: [],
  });

  // Fetch products
  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data.products);
  };

  // Fetch collections
  const fetchCollections = async () => {
    const res = await fetch("/api/collections");
    const data = await res.json();
    setCollections(data.collections || []);
  };

  useEffect(() => {
    fetchProducts();
    fetchCollections();
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  // Handle images
  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setNewProduct((prev) => ({ ...prev, images: files }));
    setPreviews(files.map((f) => URL.createObjectURL(f)));
  };

  // Remove image
  const removeImage = (index) => {
    const newImages = newProduct.images.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setNewProduct((prev) => ({ ...prev, images: newImages }));
    setPreviews(newPreviews);
  };

  // Add new option
  const addOption = () => {
    if (newProduct.options.length >= 3) {
      setFormError("Maximum 3 options allowed");
      return;
    }
    setNewProduct((prev) => ({
      ...prev,
      options: [...prev.options, { name: "", values: [""] }],
    }));
  };

  // Remove option
  const removeOption = (index) => {
    setNewProduct((prev) => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index),
    }));
  };

  // Update option name
  const updateOptionName = (index, name) => {
    const updated = [...newProduct.options];
    updated[index].name = name;
    setNewProduct((prev) => ({ ...prev, options: updated }));
  };

  // Add value to option
  const addOptionValue = (optionIndex) => {
    const updated = [...newProduct.options];
    updated[optionIndex].values.push("");
    setNewProduct((prev) => ({ ...prev, options: updated }));
  };

  // Update option value
  const updateOptionValue = (optionIndex, valueIndex, value) => {
    const updated = [...newProduct.options];
    updated[optionIndex].values[valueIndex] = value;
    setNewProduct((prev) => ({ ...prev, options: updated }));
  };

  // Remove option value
  const removeOptionValue = (optionIndex, valueIndex) => {
    const updated = [...newProduct.options];
    updated[optionIndex].values = updated[optionIndex].values.filter(
      (_, i) => i !== valueIndex
    );
    setNewProduct((prev) => ({ ...prev, options: updated }));
  };

  // Generate variants from options
  const generateVariants = () => {
    const options = newProduct.options.filter(
      (opt) => opt.name && opt.values.some((v) => v)
    );

    if (options.length === 0) {
      setNewProduct((prev) => ({ ...prev, variants: [] }));
      return;
    }

    // Generate combinations
    const combinations = cartesianProduct(
      options.map((opt) => opt.values.filter((v) => v))
    );

    const variants = combinations.map((combo) => {
      const variant = {
        option1: combo[0] || "",
        option2: combo[1] || "",
        option3: combo[2] || "",
        price: newProduct.price || "",
        compareAtPrice: newProduct.compareAtPrice || "",
        sku: "",
      };
      return variant;
    });

    setNewProduct((prev) => ({ ...prev, variants }));
  };

  // Cartesian product helper
  const cartesianProduct = (arrays) => {
    return arrays.reduce(
      (acc, array) => {
        return acc.flatMap((x) => array.map((y) => [...x, y]));
      },
      [[]]
    );
  };

  // Update variant field
  const updateVariant = (index, field, value) => {
    const updated = [...newProduct.variants];
    updated[index][field] = value;
    setNewProduct((prev) => ({ ...prev, variants: updated }));
  };

  // Apply base price to all variants
  const applyBasePriceToAll = () => {
    const updated = newProduct.variants.map(v => ({
      ...v,
      price: newProduct.price,
      compareAtPrice: newProduct.compareAtPrice
    }));
    setNewProduct((prev) => ({ ...prev, variants: updated }));
  };

  // Upload product
  const handleUpload = async () => {
    setFormError("");
    const formData = new FormData();

    formData.append("title", newProduct.title);
    formData.append("price", newProduct.price);
    formData.append("description", newProduct.description);
    formData.append("status", newProduct.status);
    formData.append("vendor", newProduct.vendor);
    formData.append("productType", newProduct.productType);
    formData.append("compareAtPrice", newProduct.compareAtPrice);
    formData.append("collection", newProduct.collection);
    formData.append("hasVariants", newProduct.hasVariants);

    if (newProduct.hasVariants) {
      formData.append("options", JSON.stringify(newProduct.options));
      formData.append("variants", JSON.stringify(newProduct.variants));
    }

    newProduct.images.forEach((img) => {
      formData.append("uploads", img);
    });

    const res = await fetch("/api/products", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => [...prev, data.product]);
      setOpen(false);
      setPreviews([]);
      setNewProduct({
        title: "",
        price: "",
        description: "",
        compareAtPrice: "",
        images: [],
        status: "active",
        vendor: "",
        productType: "",
        collection: "",
        hasVariants: false,
        options: [],
        variants: [],
      });
    } else {
      const error = await res.json();
      setFormError(error.message || "Upload failed");
    }
  };

  // Delete product
  const handleDelete = async (productId) => {
    setDeleting(true);
    setDeleteError("");
    try {
      const res = await fetch(`/api/products?id=${productId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p._id !== productId));
        setDeleteConfirm({ show: false, productId: null, productTitle: "" });
      } else {
        const error = await res.json();
        setDeleteError(error.message || "Failed to delete product");
      }
    } catch (error) {
      console.error("Delete error:", error);
      setDeleteError("Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  // Show delete confirmation
  const showDeleteConfirm = (product) => {
    setDeleteError("");
    setDeleteConfirm({
      show: true,
      productId: product._id,
      productTitle: product.title,
    });
  };

  // Append more images to the current selection (was an inline handler, unchanged).
  const handleAddMoreImages = (e) => {
    const files = Array.from(e.target.files);
    setNewProduct((prev) => ({
      ...prev,
      images: [...prev.images, ...files],
    }));
    setPreviews((prev) => [
      ...prev,
      ...files.map((f) => URL.createObjectURL(f)),
    ]);
  };

  const closeCreate = () => {
    setFormError("");
    setOpen(false);
  };

  const closeDelete = () =>
    setDeleteConfirm({ show: false, productId: null, productTitle: "" });

  const hasDiscount =
    newProduct.compareAtPrice &&
    newProduct.price &&
    parseFloat(newProduct.compareAtPrice) > parseFloat(newProduct.price);

  const hasUsableOptions = newProduct.options.some(
    (opt) => opt.name && opt.values.some((v) => v)
  );

  return (
    <div>
      <AdminHeader
        title="Product inventory"
        description="Manage your product catalog and variants."
      >
        <Button onClick={() => setOpen(true)}>
          <Plus size={16} />
          Add product
        </Button>
      </AdminHeader>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <AdminProductCard
              key={product._id}
              product={product}
              onDelete={showDeleteConfirm}
            />
          ))}
        </div>
      ) : (
        <AdminCard className="flex flex-col items-center gap-4 py-16 text-center">
          <h2 className="heading-5">No products yet</h2>
          <p className="body-6 max-w-md text-muted">
            Start building your catalog by adding your first product.
          </p>
          <Button onClick={() => setOpen(true)}>
            <Plus size={16} />
            Add your first product
          </Button>
        </AdminCard>
      )}

      <DeleteProductModal
        open={deleteConfirm.show}
        productTitle={deleteConfirm.productTitle}
        deleting={deleting}
        error={deleteError}
        onCancel={closeDelete}
        onConfirm={() => handleDelete(deleteConfirm.productId)}
      />

      <AdminModal open={open} title="Create new product" size="xl" onClose={closeCreate}>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left column: content, media, pricing, variants */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <FormSection title="Product details">
              <div className="flex flex-col gap-4">
                <Field id="product-title" label="Product title">
                  <input
                    id="product-title"
                    value={newProduct.title}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, title: e.target.value })
                    }
                    type="text"
                    placeholder="Premium cotton shirt"
                    className="field"
                  />
                </Field>
                <Field id="product-description" label="Product description">
                  <textarea
                    id="product-description"
                    value={newProduct.description}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, description: e.target.value })
                    }
                    rows={5}
                    placeholder="Describe the features, materials and fit."
                    className="field resize-none"
                  />
                </Field>
              </div>
            </FormSection>

            <FormSection
              title="Product images"
              description="The first image is used as the primary image."
            >
              <ImageUploader
                previews={previews}
                onFirstPick={handleImages}
                onAddMore={handleAddMoreImages}
                onRemove={removeImage}
              />
            </FormSection>

            <FormSection title="Pricing">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="product-price" label="Regular price (Rs.)">
                  <input
                    id="product-price"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, price: e.target.value })
                    }
                    type="number"
                    placeholder="0.00"
                    className="field"
                  />
                </Field>
                <Field id="product-compare-price" label="Compare at price (Rs.)">
                  <input
                    id="product-compare-price"
                    value={newProduct.compareAtPrice}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        compareAtPrice: e.target.value,
                      })
                    }
                    type="number"
                    placeholder="0.00"
                    className="field"
                  />
                </Field>
              </div>
              {hasDiscount && (
                <p className="body-5 mt-4 flex items-center gap-2 rounded-sm border border-line bg-cream p-4">
                  <Tag size={16} className="text-gold" aria-hidden="true" />
                  {(
                    ((parseFloat(newProduct.compareAtPrice) - parseFloat(newProduct.price)) /
                      parseFloat(newProduct.compareAtPrice)) *
                    100
                  ).toFixed(0)}
                  % discount, saves Rs.{" "}
                  {(parseFloat(newProduct.compareAtPrice) - parseFloat(newProduct.price)).toFixed(2)}
                </p>
              )}
            </FormSection>

            <FormSection
              title="Product variants"
              description="Add size, color or style options."
              action={
                <label className="body-5 flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newProduct.hasVariants}
                    onChange={(e) => {
                      setNewProduct({
                        ...newProduct,
                        hasVariants: e.target.checked,
                        options: e.target.checked ? newProduct.options : [],
                        variants: e.target.checked ? newProduct.variants : [],
                      });
                    }}
                    className="size-4 accent-ink"
                  />
                  Has variants
                </label>
              }
            >
              {newProduct.hasVariants ? (
                <div className="flex flex-col gap-4">
                  {newProduct.options.map((option, optIndex) => (
                    <OptionEditor
                      key={optIndex}
                      option={option}
                      index={optIndex}
                      onNameChange={(name) => updateOptionName(optIndex, name)}
                      onRemove={() => removeOption(optIndex)}
                      onValueChange={(valIndex, value) =>
                        updateOptionValue(optIndex, valIndex, value)
                      }
                      onAddValue={() => addOptionValue(optIndex)}
                      onRemoveValue={(valIndex) => removeOptionValue(optIndex, valIndex)}
                    />
                  ))}

                  <div className="flex flex-wrap gap-3">
                    {newProduct.options.length < 3 && (
                      <Button variant="outline" onClick={addOption}>
                        <Plus size={16} />
                        {newProduct.options.length === 0 ? "Add an option" : "Add another option"}
                      </Button>
                    )}
                    {hasUsableOptions && (
                      <Button onClick={generateVariants}>Generate all variants</Button>
                    )}
                  </div>

                  {newProduct.variants.length > 0 && (
                    <VariantTable
                      options={newProduct.options}
                      variants={newProduct.variants}
                      canApplyBasePrice={Boolean(newProduct.price)}
                      onApplyBasePrice={applyBasePriceToAll}
                      onChange={updateVariant}
                    />
                  )}
                </div>
              ) : (
                <p className="caption-2 text-muted">
                  Turn this on if the product comes in more than one size, color or style.
                </p>
              )}
            </FormSection>
          </div>

          {/* Right column: organisation */}
          <div className="flex flex-col gap-6">
            <FormSection title="Organisation">
              <div className="flex flex-col gap-4">
                <Field id="product-status" label="Status">
                  <select
                    id="product-status"
                    value={newProduct.status}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, status: e.target.value })
                    }
                    className="field cursor-pointer"
                  >
                    <option value="active">Active, visible to customers</option>
                    <option value="draft">Draft, hidden from store</option>
                  </select>
                </Field>
                <Field id="product-collection" label="Collection">
                  <select
                    id="product-collection"
                    value={newProduct.collection}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, collection: e.target.value })
                    }
                    className="field cursor-pointer"
                  >
                    <option value="">No collection</option>
                    {collections.map((col) => (
                      <option key={col._id} value={col._id}>
                        {col.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="product-type" label="Product category">
                  <input
                    id="product-type"
                    value={newProduct.productType}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, productType: e.target.value })
                    }
                    placeholder="Clothing or Accessories"
                    className="field"
                  />
                </Field>
                <Field id="product-vendor" label="Brand or vendor">
                  <input
                    id="product-vendor"
                    value={newProduct.vendor}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, vendor: e.target.value })
                    }
                    placeholder="Brand name"
                    className="field"
                  />
                </Field>
              </div>
            </FormSection>

            <FormSection title="Tips">
              <ul className="body-6 flex list-disc flex-col gap-2 pl-5 text-muted">
                <li>Use clear, well lit images and put the best one first.</li>
                <li>Use variants for sizes, colors and styles.</li>
                <li>A compare at price shows customers the discount.</li>
              </ul>
            </FormSection>
          </div>
        </div>

        <div className="sticky -bottom-6 -mx-6 -mb-6 mt-6 flex flex-col gap-3 border-t border-line bg-cream px-6 py-4 sm:flex-row sm:items-center sm:justify-end">
          {formError && (
            <p role="alert" className="body-6 text-danger sm:mr-auto">
              {formError}
            </p>
          )}
          <Button variant="outline" onClick={closeCreate}>
            Cancel
          </Button>
          <Button onClick={handleUpload}>Save product</Button>
        </div>
      </AdminModal>
    </div>
  );
};

export default Page;
