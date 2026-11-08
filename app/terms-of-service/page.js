import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

/** One numbered clause: serif heading with its body copy. */
const Clause = ({ number, title, children }) => (
  <section className="flex flex-col gap-3" aria-labelledby={`clause-${number}`}>
    <h2 id={`clause-${number}`} className="heading-5">
      {number}. {title}
    </h2>
    <div className="body-3 flex flex-col gap-3 text-muted [&_strong]:font-semibold [&_strong]:text-ink">
      {children}
    </div>
  </section>
);

export default function TermsOfService() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        description="Last updated: October 10, 2024"
        trail={[{ label: "Terms of Service" }]}
      />

      <article className="bg-white py-16 md:py-24">
        <div className="page-container">
          <div className="mx-auto flex max-w-3xl flex-col gap-12">
            <Clause number={1} title="Introduction">
              <p>
                Welcome to Kristi (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). These Terms of Service (&quot;Terms&quot;) govern your use of our e-commerce website and services (the &quot;Service&quot;).
                By accessing or using the Service, you agree to be bound by these Terms. If you do not agree, please do not use the Service.
              </p>
            </Clause>

            <Clause number={2} title="User Eligibility">
              <p>You must be at least 18 years old to use this Service. By using the Service, you represent that you meet this requirement.</p>
            </Clause>

            <Clause number={3} title="Accounts">
              <p>
                When you create an account, you must provide accurate information. You are responsible for maintaining the confidentiality of your account and password.
                Notify us immediately of any unauthorized use.
              </p>
            </Clause>

            <Clause number={4} title="Products and Orders">
              <p>
                All product descriptions are as accurate as possible. We reserve the right to modify prices or discontinue products without notice.
                Orders are subject to acceptance; we may refuse or cancel orders for any reason.
              </p>
            </Clause>

            <Clause number={5} title="Payments">
              <p>
                Payments are processed securely via our payment gateways. All payments are in PKR (Rs). You agree to pay the full amount at checkout.
                Taxes, duties, and shipping fees are your responsibility unless stated otherwise.
              </p>
            </Clause>

            <Clause number={6} title="Shipping and Delivery">
              <p>
                Enjoy <strong>free shipping</strong> on orders above Rs 3500 within Pakistan. Delivery times vary; we are not responsible for delays by carriers.
              </p>
            </Clause>

            <Clause number={7} title="Returns and Refunds">
              <p>
                <strong>Free returns within 15 days</strong> for undamaged items. Contact support before returning. Refunds issued to original payment method within 7-10 days post-inspection.
                Certain items (e.g., custom, undergarments) are non-returnable.
              </p>
            </Clause>

            <Clause number={8} title="User Content">
              <p>
                Reviews, ratings, and comments are your responsibility. You grant us a license to use them. We may remove inappropriate content.
              </p>
            </Clause>

            <Clause number={9} title="Intellectual Property">
              <p>
                All content on the Service is owned by Kristi or licensors. You may not reproduce without permission.
              </p>
            </Clause>

            <Clause number={10} title="Limitation of Liability">
              <p>
                The Service is provided &quot;as is&quot;. We disclaim all warranties. Liability is limited to the amount you paid us.
              </p>
            </Clause>

            <Clause number={11} title="Termination">
              <p>We may suspend or terminate your access for violations of these Terms.</p>
            </Clause>

            <Clause number={12} title="Governing Law">
              <p>These Terms are governed by the laws of Pakistan. Disputes resolved in Lahore courts.</p>
            </Clause>

            <Clause number={13} title="Changes to Terms">
              <p>We may update these Terms. Continued use constitutes acceptance.</p>
            </Clause>

            <Clause number={14} title="Contact Us">
              <p>
                Questions? Email: support@kristi.pk or use our{" "}
                <Link
                  href="/contact"
                  className="text-ink underline transition-colors duration-300 ease-luxe hover:text-gold"
                >
                  contact form
                </Link>
                .
              </p>
            </Clause>

            <p className="caption-2 border-t border-line pt-8 text-center text-muted">
              &copy; 2024 Kristi. All rights reserved.
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
