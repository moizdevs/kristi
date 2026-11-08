"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, MessageSquare } from "lucide-react";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminCard from "@/components/admin/AdminCard";
import ConfirmDeleteDialog from "@/components/admin/ConfirmDeleteDialog";
import StatusMessage from "@/components/ui/StatusMessage";
import Button from "@/components/ui/Button";
import ProductReviewCard from "@/components/admin/reviews/ProductReviewCard";
import SelectedProductHeader from "@/components/admin/reviews/SelectedProductHeader";
import ReviewItem from "@/components/admin/reviews/ReviewItem";
import ReviewsSkeleton from "@/components/admin/reviews/ReviewsSkeleton";

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [updating, setUpdating] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const x = await fetch("/api/rating");
      const res = await x.json();
      const reviewsArray = Array.isArray(res) ? res : res.ratings || [];
      setReviews(reviewsArray);
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const updateApproval = async (reviewId, isApproved) => {
    setUpdating(reviewId);
    setNotice(null);
    try {
      const response = await fetch("/api/rating", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: reviewId, isApproved }),
      });
      if (response.ok) await fetchReviews();
    } catch (error) {
      console.error("Error updating approval:", error);
      setNotice("The approval could not be updated. Check your connection and try again.");
    } finally {
      setUpdating(null);
    }
  };

  const confirmDelete = async () => {
    const reviewId = reviewToDelete._id;
    setReviewToDelete(null);
    setNotice(null);
    try {
      const res = await fetch("/api/rating", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: reviewId }),
      });

      if (res.ok) {
        setReviews((prev) => prev.filter((r) => r._id !== reviewId));
      }
    } catch (error) {
      console.error("Delete failed:", error);
      setNotice("The review could not be deleted. Check your connection and try again.");
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const uniqueProducts = Array.isArray(reviews)
    ? reviews.reduce((acc, review) => {
        if (review?.item?._id && !acc.some((p) => p._id === review.item._id))
          acc.push(review.item);
        return acc;
      }, [])
    : [];

  const filteredReviews = selectedProduct
    ? reviews.filter((r) => r?.item?._id === selectedProduct._id)
    : [];

  const getProductStats = (productId) => {
    const productReviews = reviews.filter((r) => r?.item?._id === productId);
    const avgRating = productReviews.length
      ? (
          productReviews.reduce((sum, r) => sum + r.rating, 0) /
          productReviews.length
        ).toFixed(1)
      : 0;
    return {
      count: productReviews.length,
      avgRating,
      approved: productReviews.filter((r) => r.isApproved).length,
      pending: productReviews.filter((r) => !r.isApproved).length,
    };
  };

  const noticeBox = notice && (
    <p role="alert" className="body-6 rounded-sm border border-danger bg-white px-4 py-3 text-danger">
      {notice}
    </p>
  );

  return (
    <div className="flex flex-col gap-6">
      {!selectedProduct ? (
        <>
          <AdminHeader
            title="Product reviews"
            description="Manage customer feedback and ratings."
          >
            {!loading && <span className="caption-3 text-muted">{reviews.length} total reviews</span>}
          </AdminHeader>

          {noticeBox}

          {loading && <ReviewsSkeleton />}

          {!loading && uniqueProducts.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {uniqueProducts.map((product) => (
                <ProductReviewCard
                  key={product._id}
                  product={product}
                  stats={getProductStats(product._id)}
                  onSelect={setSelectedProduct}
                />
              ))}
            </div>
          )}

          {!loading && uniqueProducts.length === 0 && (
            <StatusMessage message="No reviews yet. Customer reviews will appear here once submitted." />
          )}
        </>
      ) : (
        <>
          <div>
            <Button variant="outline" size="sm" onClick={() => setSelectedProduct(null)}>
              <ArrowLeft size={16} aria-hidden="true" />
              Back to products
            </Button>
          </div>

          <SelectedProductHeader
            product={selectedProduct}
            stats={getProductStats(selectedProduct._id)}
          />

          {noticeBox}

          <AdminCard>
            <h2 className="heading-6 mb-6 flex items-center gap-2">
              <MessageSquare size={20} className="text-gold" aria-hidden="true" />
              Customer reviews
            </h2>

            {filteredReviews.length ? (
              <div className="flex flex-col gap-4">
                {filteredReviews.map((review) => (
                  <ReviewItem
                    key={review._id}
                    review={review}
                    updating={updating}
                    onApprovalChange={updateApproval}
                    onDelete={setReviewToDelete}
                  />
                ))}
              </div>
            ) : (
              <StatusMessage message="This product hasn&apos;t received any reviews yet." />
            )}
          </AdminCard>
        </>
      )}

      <ConfirmDeleteDialog
        open={Boolean(reviewToDelete)}
        title="Delete review"
        message="Are you sure you want to delete this review? This cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setReviewToDelete(null)}
      />
    </div>
  );
};

export default ReviewsPage;
