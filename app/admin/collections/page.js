"use client";
import React, { useState, useEffect } from "react";
import { Plus, Package } from "lucide-react";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminCard from "@/components/admin/AdminCard";
import Button from "@/components/ui/Button";
import CollectionRow from "@/components/admin/collections/CollectionRow";
import CollectionFormModal from "@/components/admin/collections/CollectionFormModal";

const EMPTY_COLLECTION = { name: "", description: "", image: null };

const CollectionsPage = () => {
  const [collections, setCollections] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  const [newCollection, setNewCollection] = useState(EMPTY_COLLECTION);
  const [imagePreview, setImagePreview] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCollections, setExpandedCollections] = useState(new Set());
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchCollections = async () => {
    try {
      const req = await fetch("/api/collections");
      const res = await req.json();
      setCollections(res.collections || []);
    } catch (error) {
      console.error("Error fetching collections:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/getProducts");
      const data = await res.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollections();
    fetchProducts();
  }, []);

  const resetForm = () => {
    setNewCollection(EMPTY_COLLECTION);
    setImagePreview("");
    setSelectedProducts([]);
    setSearchTerm("");
    setFormError("");
  };

  const openCreateForm = () => {
    setIsEditing(false);
    setEditingCollection(null);
    resetForm();
    setShowCreateForm(true);
  };

  const closeForm = () => setShowCreateForm(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewCollection({ ...newCollection, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleCreateOrUpdateCollection = async () => {
    const formData = new FormData();
    formData.append("name", newCollection.name);
    formData.append("description", newCollection.description);
    if (newCollection.image) {
      formData.append("image", newCollection.image);
    }
    selectedProducts.forEach((productId) => {
      formData.append("products", productId);
    });

    if (isEditing) {
      formData.append("id", editingCollection._id);
    }

    const url = "/api/collections";
    const method = isEditing ? "PUT" : "POST";
    const action = isEditing ? "update" : "create";

    setSaving(true);
    setFormError("");
    try {
      const res = await fetch(url, {
        method,
        body: formData,
      });
      if (res.ok) {
        fetchCollections();
        setShowCreateForm(false);
        setIsEditing(false);
        setEditingCollection(null);
        resetForm();
      } else {
        const errorData = await res.json();
        setFormError(`Could not ${action} the collection. ${errorData.error ?? "Please try again."}`);
      }
    } catch (error) {
      console.error("Error:", error);
      setFormError(`Could not ${action} the collection. Check your connection and try again.`);
    } finally {
      setSaving(false);
    }
  };

  const handleEditCollection = (collection) => {
    setIsEditing(true);
    setEditingCollection(collection);
    setNewCollection({
      name: collection.name,
      description: collection.description,
      image: null,
    });
    setImagePreview(collection.image || "");
    setSelectedProducts(collection.products.map((p) => p._id));
    setFormError("");
    setShowCreateForm(true);
  };

  const toggleCollection = (collectionId) => {
    const newExpanded = new Set(expandedCollections);
    if (newExpanded.has(collectionId)) {
      newExpanded.delete(collectionId);
    } else {
      newExpanded.add(collectionId);
    }
    setExpandedCollections(newExpanded);
  };

  const toggleProduct = (productId, checked) => {
    setSelectedProducts(
      checked ? [...selectedProducts, productId] : selectedProducts.filter((id) => id !== productId),
    );
  };

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div>
      <AdminHeader title="Collections" description="Organize your products into collections.">
        <Button size="sm" onClick={openCreateForm}>
          <Plus size={16} aria-hidden="true" />
          Create collection
        </Button>
      </AdminHeader>

      <div className="flex flex-col gap-4">
        {collections.length === 0 ? (
          <AdminCard className="flex flex-col items-center gap-3 py-16 text-center">
            <Package size={32} className="text-muted" aria-hidden="true" />
            <h2 className="heading-6">No collections yet</h2>
            <p className="body-6 max-w-sm text-muted">
              Start organizing your products by creating your first collection.
            </p>
            <Button onClick={openCreateForm}>
              <Plus size={18} aria-hidden="true" />
              Create your first collection
            </Button>
          </AdminCard>
        ) : (
          collections.map((collection) => (
            <CollectionRow
              key={collection._id}
              collection={collection}
              expanded={expandedCollections.has(collection._id)}
              onToggle={() => toggleCollection(collection._id)}
              onEdit={() => handleEditCollection(collection)}
            />
          ))
        )}
      </div>

      <CollectionFormModal
        open={showCreateForm}
        isEditing={isEditing}
        values={newCollection}
        onChange={(field, value) => setNewCollection({ ...newCollection, [field]: value })}
        imagePreview={imagePreview}
        onImageChange={handleImageChange}
        products={filteredProducts}
        productsLoading={loading}
        selectedProductIds={selectedProducts}
        onToggleProduct={toggleProduct}
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
        error={formError}
        saving={saving}
        onSubmit={handleCreateOrUpdateCollection}
        onClose={closeForm}
      />
    </div>
  );
};

export default CollectionsPage;
