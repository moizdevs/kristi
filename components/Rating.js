"use client";
import React, { useState, useEffect, useRef } from "react";
import { StarRating } from "./RatingStars";
import { RatingBreakdown } from "./RatingBreakdown";
import Button from "@/components/ui/Button";

const fieldWidth = "w-full md:w-1/2";

const ReviewSkeleton = () => (
  <div className="flex flex-col gap-10" aria-busy="true">
    {[0, 1].map((i) => (
      <div key={i} className="flex flex-col gap-3 border-b border-line pb-8">
        <div className="h-5 w-28 animate-shimmer rounded-sm bg-line" />
        <div className="h-5 w-1/3 animate-shimmer rounded-sm bg-line" />
        <div className="h-4 w-full animate-shimmer rounded-sm bg-line" />
        <div className="h-4 w-2/3 animate-shimmer rounded-sm bg-line" />
      </div>
    ))}
  </div>
);

const Rating = ({ item }) => {
  const [showRatingModel, setShowRatingModel] = useState(false);
  const [rating, setRating] = useState(0);
  const [ratingForm, setRatingForm] = useState({});
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const reviewsRef = useRef(null);
  const formRef = useRef(null);

  const product = JSON.parse(item);

  // Sync the 'rating' star component with the form state
  useEffect(() => {
    setRatingForm((prev) => ({ ...prev, rating: rating, item: product._id }));
  }, [rating, product._id]);

  const handleRatingChange = (e) => {
    setRatingForm({
      ...ratingForm,
      [e.target.name]: e.target.value,
    });
  };

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const x = await fetch(`/api/rating?id=${product._id}`);
      const res = await x.json();
      // res.ratings comes from your GET handler NextResponse.json({ ratings })
      const productReviews = (res.ratings || []).filter(
        (r) => r.item?._id === product._id && r.isApproved === true,
      );

      setReviews(productReviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Calculate dynamic stats
  const totalReviews = reviews.length;
  const averageRating = totalReviews
    ? (
        reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews
      ).toFixed(1)
    : 0;

  const handleSubmit = async () => {
    try {
      const response = await fetch("/api/rating", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(ratingForm),
      });

      if (response.ok) {
        setShowRatingModel(false);
        setRating(0);
        setRatingForm({});
        fetchReviews(); // Refresh the list
        setTimeout(() => {
          reviewsRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 0);
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  return (
    <section aria-labelledby="reviews-heading">
      {/* Header / summary */}
      <div className="grid items-center gap-8 border-b border-line pb-10 md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <StarRating rating={Number(averageRating)} />
            <span className="title-2">{averageRating} out of 5</span>
          </div>
          <span className="body-6 text-muted">Based on {totalReviews} reviews</span>
        </div>

        <div className="flex flex-col gap-4">
          <h2 id="reviews-heading" className="heading-4">
            Customer reviews
          </h2>
          <RatingBreakdown reviews={reviews.map((r) => r.rating)} />
        </div>

        <Button
          ref={reviewsRef}
          onClick={() => {
            setShowRatingModel(!showRatingModel);
            setTimeout(() => {
              formRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }, 0);
          }}
          className="scroll-mt-28 md:justify-self-end"
        >
          {showRatingModel ? "Cancel review" : "Write a review"}
        </Button>
      </div>

      {/* Write a review form */}
      {showRatingModel ? (
        <div ref={formRef} className="my-10 flex w-full scroll-mt-28 flex-col items-center gap-6">
          <h3 className="heading-5">Write a review</h3>

          <div className="flex flex-col items-center gap-2">
            <span className="title-3">Your rating</span>
            <StarRating rating={rating} setRating={setRating} />
          </div>

          <div className={`flex flex-col gap-2 ${fieldWidth}`}>
            <label htmlFor="review-title" className="field-label">
              Review title
            </label>
            <input
              id="review-title"
              onChange={handleRatingChange}
              name="reviewTitle"
              type="text"
              className="field"
              placeholder="Give your review a title"
            />
          </div>

          <div className={`flex flex-col gap-2 ${fieldWidth}`}>
            <label htmlFor="review-content" className="field-label">
              Review content
            </label>
            <textarea
              id="review-content"
              onChange={handleRatingChange}
              name="reviewContent"
              className="field h-32"
              placeholder="Start writing here..."
            ></textarea>
          </div>

          <div className={`flex flex-col gap-2 ${fieldWidth}`}>
            <label htmlFor="review-name" className="field-label">
              Display name
            </label>
            <input
              id="review-name"
              onChange={handleRatingChange}
              name="reviewDisplayName"
              type="text"
              className="field"
              placeholder="Publicly displayed name"
            />
          </div>

          <div className={`flex flex-col gap-2 ${fieldWidth}`}>
            <label htmlFor="review-email" className="field-label">
              Email address
            </label>
            <input
              id="review-email"
              onChange={handleRatingChange}
              name="email"
              type="email"
              className="field"
              placeholder="Your email address"
            />
          </div>

          <p className={`caption-4 text-center text-muted ${fieldWidth}`}>
            How we use your data: We&apos;ll only contact you about the review you
            left, and only if necessary. By submitting your review, you agree to
            Judge.me&apos;s terms, privacy and content policies.
          </p>

          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => {
                setShowRatingModel(false);
                setTimeout(() => {
                  reviewsRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }, 0);
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleSubmit}>Submit review</Button>
          </div>
        </div>
      ) : (
        /* Review list */
        <div className="mx-auto max-w-4xl py-12">
          {loading ? (
            <ReviewSkeleton />
          ) : reviews.length > 0 ? (
            <div className="flex flex-col gap-10">
              {reviews.map((rev) => (
                <article key={rev._id} className="flex flex-col gap-4 border-b border-line pb-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <StarRating rating={rev.rating} />
                      <h3 className="heading-6">{rev.reviewTitle}</h3>
                    </div>
                    <span className="caption-2 shrink-0 text-muted">
                      {new Date(rev.createdAt).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <p className="body-3 text-muted">{rev.reviewContent}</p>
                  <div className="flex items-center gap-3">
                    <div className="caption-3 flex size-8 items-center justify-center rounded-full bg-line text-ink">
                      {rev.reviewDisplayName?.charAt(0).toUpperCase()}
                    </div>
                    <span className="body-5">{rev.reviewDisplayName}</span>
                    <span className="caption-4 rounded-sm border border-line bg-white px-2 py-1 text-muted">
                      Verified Buyer
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-sm border border-line bg-white py-16 text-center">
              <p className="body-6 text-muted">No reviews yet for this product.</p>
              <Button variant="outline" size="sm" onClick={() => setShowRatingModel(true)}>
                Be the first to write one
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Rating;
