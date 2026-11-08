"use client";

import { useRouter } from "next/navigation";
import ProductGallery from "./ProductGallery";
import QuantityPicker from "./QuantityPicker";
import { addItem } from "@/redux/cart/cartSlice";
import { useDispatch } from "react-redux";
import { useState, useSyncExternalStore } from "react";
import {
  NewTwitterIcon,
  Facebook02Icon,
  WhatsappIcon,
  Flag01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import Button from "@/components/ui/Button";

const shareLink =
  "flex size-10 items-center justify-center rounded-sm border border-line bg-white text-ink transition-[color,background-color,border-color] duration-300 ease-luxe hover:border-ink hover:bg-ink hover:text-cream";

// First value of every option, e.g. { option1: "M", option2: "Black" }.
const getInitialOptions = (product) => {
  if (!product.hasVariants || !product.options) return {};
  const initial = {};
  product.options.forEach((option, index) => {
    initial[`option${index + 1}`] = option.values[0] || "";
  });
  return initial;
};

// Find matching variant based on selected options
const findMatchingVariant = (product, options) => {
  if (!product.variants) return null;

  return (
    product.variants.find((variant) =>
      Object.keys(options).every((key) => variant[key] === options[key]),
    ) || null
  );
};

export default function ProductDetails(props) {
  const product = JSON.parse(props.product);
  const dispatch = useDispatch();
  const router = useRouter();

  // The page URL only exists in the browser. useSyncExternalStore serves an
  // empty string during server render and hydration, then the real URL.
  const shareUrl = useSyncExternalStore(
    () => () => {},
    () => window.location.href,
    () => "",
  );
  const [report, setReport] = useState({});
  const [showReport, setShowReport] = useState(false);
  const [reportError, setReportError] = useState("");
  const [reportNotice, setReportNotice] = useState("");
  const [addingId, setAddingId] = useState(null);

  // Variant selection state. Both start on the first value of each option.
  const [selectedOptions, setSelectedOptions] = useState(() => getInitialOptions(product));
  const [selectedVariant, setSelectedVariant] = useState(() =>
    product.variants && product.variants.length > 0
      ? findMatchingVariant(product, getInitialOptions(product))
      : null,
  );

  // Handle option selection
  const handleOptionChange = (optionIndex, value) => {
    const optionKey = `option${optionIndex + 1}`;
    const newOptions = {
      ...selectedOptions,
      [optionKey]: value,
    };
    setSelectedOptions(newOptions);

    // Find and set matching variant
    setSelectedVariant(findMatchingVariant(product, newOptions));
  };

  // Get current price (from variant or base product)
  const getCurrentPrice = () => {
    if (selectedVariant) {
      return selectedVariant.price;
    }
    return product.price;
  };

  // Get current compare at price
  const getCurrentComparePrice = () => {
    if (selectedVariant) {
      return selectedVariant.compareAtPrice;
    }
    return product.compareAtPrice;
  };

  // Get selected variant display text
  const getVariantText = () => {
    if (!selectedVariant) return "";
    const values = [
      selectedVariant.option1,
      selectedVariant.option2,
      selectedVariant.option3,
    ].filter(Boolean);
    return values.join(" / ");
  };

  const handleBuyNow = () => {
    const currentPrice = getCurrentPrice();
    const currentComparePrice = getCurrentComparePrice();

    // Store product in localStorage for the checkout page
    localStorage.setItem(
      "checkoutProduct",
      JSON.stringify([
        {
          id: product._id,
          title: product.title,
          price: currentPrice,
          compareAtPrice: currentComparePrice,
          quantity: 1,
          image: product.images?.[0] || "",
          variant: product.hasVariants ? getVariantText() : null,
          sku: selectedVariant?.sku || null,
        },
      ])
    );
    // Navigate to checkout page
    router.push("/checkout");
  };

  const handleAddToCart = (e) => {
    e.preventDefault();

    const currentPrice = getCurrentPrice();
    const currentComparePrice = getCurrentComparePrice();

    dispatch(
      addItem({
        id: product._id,
        title: product.title,
        price: currentPrice,
        compareAtPrice: currentComparePrice,
        image: product.images?.[0] || "",
        variant: product.hasVariants ? getVariantText() : null,
        sku: selectedVariant?.sku || null,
      })
    );

    setAddingId(product._id);
    setTimeout(() => setAddingId(null), 1200);
  };

  const handleChange = (e) => {
    setReport({
      ...report,
      [e.target.name]: e.target.value,
      productId: product._id,
    });
    if (e.target.name === "reason") setReportError("");
  };

  const closeReport = () => {
    setShowReport(false);
    setReportError("");
  };

  const handleReportSubmit = () => {
    if (!report.reason) {
      setReportError("Select a reason before submitting.");
      return;
    }

    setReport({});
    closeReport();
    setReportNotice("Product reported. Thank you for letting us know.");
    setTimeout(() => setReportNotice(""), 4000);
  };

  const shareText = `Check out this product: ${product.title}`;

  const currentPrice = getCurrentPrice();
  const comparePrice = getCurrentComparePrice();
  const onSale = comparePrice > currentPrice;

  return (
    <>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} title={product.title} />

        <div className="flex min-w-0 flex-col">
          {product.collection?.name && (
            <p className="eyebrow mb-3">{product.collection.name}</p>
          )}
          <h1 className="heading-3">{product.title}</h1>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="title-1">Rs. {currentPrice}</span>
            {onSale && (
              <>
                <span className="body-6 text-muted line-through">Rs. {comparePrice}</span>
                <span className="caption-4 rounded-sm bg-gold px-2 py-1 text-ink">
                  {(((comparePrice - currentPrice) / comparePrice) * 100).toFixed(0)}% off
                </span>
              </>
            )}
          </div>

          {/* Variant selection */}
          {product.hasVariants && product.options && (
            <div className="mt-8 flex flex-col gap-6">
              {product.options.map((option, optionIndex) => (
                <div key={optionIndex} className="flex flex-col gap-3">
                  <span id={`option-${optionIndex}`} className="field-label">
                    {option.name}
                  </span>
                  <div className="flex flex-wrap gap-2" role="group" aria-labelledby={`option-${optionIndex}`}>
                    {option.values.map((value, valueIndex) => {
                      const isSelected =
                        selectedOptions[`option${optionIndex + 1}`] === value;

                      return (
                        <button
                          key={valueIndex}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleOptionChange(optionIndex, value)}
                          className={`button-sm cursor-pointer rounded-sm border px-4 py-2 transition-[color,background-color,border-color] duration-300 ease-luxe active:scale-[0.98] ${
                            isSelected
                              ? "border-ink bg-ink text-cream"
                              : "border-line bg-white text-ink hover:border-ink"
                          }`}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Selected variant info */}
              {selectedVariant && selectedVariant.sku && (
                <p className="caption-2 text-muted">
                  <span className="font-medium text-ink">SKU:</span> {selectedVariant.sku}
                </p>
              )}
            </div>
          )}

          {/* Quantity and actions */}
          <div className="mt-8 flex flex-col gap-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <QuantityPicker id={product._id} />
              <Button variant="outline" full onClick={handleAddToCart} aria-live="polite">
                {addingId === product._id ? "Added to cart" : "Add to cart"}
              </Button>
            </div>
            <Button full onClick={handleBuyNow}>
              Buy now
            </Button>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <p role="status" className="caption-2 text-muted">
              {reportNotice}
            </p>
            <button
              type="button"
              onClick={() => setShowReport(true)}
              className="title-4 inline-flex cursor-pointer items-center gap-2 text-muted transition-colors duration-300 ease-luxe hover:text-ink"
            >
              <HugeiconsIcon icon={Flag01Icon} size={18} />
              Report product
            </button>
          </div>

          {/* Share */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <span className="eyebrow">Share</span>

            <Link
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={shareLink}
              title="Share on Facebook"
              aria-label="Share on Facebook"
            >
              <HugeiconsIcon icon={Facebook02Icon} size={20} />
            </Link>

            <Link
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={shareLink}
              title="Share on X"
              aria-label="Share on X"
            >
              <HugeiconsIcon icon={NewTwitterIcon} size={20} />
            </Link>

            <Link
              href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={shareLink}
              title="Share on WhatsApp"
              aria-label="Share on WhatsApp"
            >
              <HugeiconsIcon icon={WhatsappIcon} size={20} />
            </Link>
          </div>

          <img
            className="mt-8 w-full max-w-md self-center"
            src="/trust-badges.png"
            alt="Secure payment and trust badges"
          />
        </div>
      </div>

      {/* Report modal */}
      {showReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4"
          onKeyDown={(e) => e.key === "Escape" && closeReport()}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-heading"
            className="flex w-full max-w-md flex-col gap-4 rounded-sm border border-line bg-cream p-6"
          >
            <h2 id="report-heading" className="heading-5">
              Report product
            </h2>

            <div className="flex flex-col gap-2">
              <label htmlFor="report-reason" className="field-label">
                Reason
              </label>
              <select
                id="report-reason"
                onChange={handleChange}
                className="field"
                name="reason"
                autoFocus
                aria-invalid={reportError ? "true" : undefined}
                aria-describedby={reportError ? "report-error" : undefined}
              >
                <option value="">Select reason</option>
                <option value="Fake product">Fake / Counterfeit</option>
                <option value="Wrong pricing">Wrong pricing</option>
                <option value="Inappropriate content">Inappropriate content</option>
                <option value="Other">Other</option>
              </select>
              {reportError && (
                <p id="report-error" role="alert" className="caption-2 text-ink">
                  {reportError}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="report-message" className="field-label">
                Details
              </label>
              <textarea
                id="report-message"
                onChange={handleChange}
                name="message"
                placeholder="Additional details (optional)"
                className="field h-24"
              />
            </div>

            <div className="flex gap-3">
              <Button variant="outline" full onClick={closeReport}>
                Cancel
              </Button>
              <Button full onClick={handleReportSubmit}>
                Submit
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
