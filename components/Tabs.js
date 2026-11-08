"use client";
import { useState } from "react";
import Link from "next/link";

const TABS = [
  { id: "description", label: "Description" },
  { id: "shipping&return", label: "Shipping & Return" },
];

const tabClass = (active) =>
  `title-3 -mb-px cursor-pointer border-b-2 px-2 py-3 transition-colors duration-300 ease-luxe ${
    active ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
  }`;

const bulletList = "body-6 flex list-disc flex-col gap-2 pl-5 text-muted";

const ProductTabs = ({ description }) => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="w-full">
      {/* Tabs header */}
      <div role="tablist" aria-label="Product information" className="flex justify-center gap-8 border-b border-line md:gap-16">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={tabClass(activeTab === tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tabs content */}
      <div className="mx-auto mt-8 max-w-3xl">
        {activeTab === "description" && (
          <p
            role="tabpanel"
            id="panel-description"
            aria-labelledby="tab-description"
            className="body-3 whitespace-pre-line text-muted"
          >
            {description}
          </p>
        )}

        {activeTab === "shipping&return" && (
          <div
            role="tabpanel"
            id="panel-shipping&return"
            aria-labelledby="tab-shipping&return"
            className="body-6 flex flex-col gap-8 text-muted"
          >
            <p>
              Thank you for shopping with <strong className="font-semibold text-ink">Kristi</strong>. We are
              committed to providing you with a seamless experience. Please
              review our policies below.
            </p>

            {/* Shipping */}
            <section className="flex flex-col gap-3">
              <h3 className="heading-6 text-ink">Shipping Policy</h3>
              <ul className={bulletList}>
                <li>
                  <strong className="font-semibold text-ink">Processing Time:</strong> Orders are typically
                  processed within 1 business day after payment confirmation.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Shipping Method:</strong> We offer reliable standard
                  shipping for all orders. You will receive a tracking number
                  via email once shipped.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Delivery Time:</strong> Generally 2 to 3 business
                  days, depending on your location.
                </li>
              </ul>
            </section>

            {/* Returns */}
            <section className="flex flex-col gap-3">
              <h3 className="heading-6 text-ink">Return Policy</h3>
              <p>
                We offer a return policy of <strong className="font-semibold text-ink">7 days</strong> on all tech
                products.
              </p>
              <ul className={bulletList}>
                <li>
                  <strong className="font-semibold text-ink">Eligibility:</strong> Items must be unused, undamaged,
                  and include all original parts and accessories.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Exclusions:</strong> Sale or clearance items are final
                  sale and cannot be returned.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Refunds:</strong> Processed within 10 business days to
                  your original payment method (Credit Card, Bank Transfer, or
                  local Pakistani payment methods).
                </li>
              </ul>
            </section>

            {/* How to return */}
            <section className="flex flex-col gap-3 rounded-sm border border-line bg-white p-6">
              <h3 className="heading-6 text-ink">How to Return a Product</h3>
              <ol className="body-6 flex list-decimal flex-col gap-2 pl-5">
                <li>Contact us within 7 days of delivery with your order number.</li>
                <li>We will provide you with a return shipping label.</li>
                <li>Pack the product securely and ship it back.</li>
              </ol>
            </section>

            <p>
              Questions? Contact our team at:{" "}
              <Link
                href="mailto:Support@talhareviews.store"
                className="text-ink underline transition-colors duration-300 ease-luxe hover:text-gold"
              >
                Support@kristi.com
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductTabs;
