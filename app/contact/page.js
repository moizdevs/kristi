import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

const supportChannels = [
  {
    title: "Customer care",
    lines: ["Phone: +92 315 7378892", "Email: kristi@gmail.com", "Opening hours: Everyday 8:00am – 5:00pm"],
  },
  { title: "Wholesale", lines: ["Email: kristi@gmail.com"] },
  { title: "Support email", lines: ["Email: Help@kristi.com"] },
];

const ContactPage = () => {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact us"
        description="Please use the below form. You can also call customer service on +92 315 7378892"
        trail={[{ label: "Contact" }]}
      />

      <section aria-label="Our location" className="bg-cream pb-16 md:pb-24">
        <div className="page-container">
          <div className="overflow-hidden rounded-sm border border-line">
            <iframe
              title="Map showing the Kristi store location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51657.3481498165!2d-95.6601445!3d37.0094705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87b80a4237d40f89%3A0x6b809a4746f3801a!2sFawn%20Creek%20Township%2C%20KS!5e0!3m2!1sen!2sus!4v1704481234567"
              height="450"
              className="block w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Section tone="white">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="heading-4">Support customer</h2>
              <p className="body-3 text-muted">
                Have a question? Please contact us using the customer support channels below.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {supportChannels.map(({ title, lines }) => (
                <div key={title} className="flex flex-col gap-1">
                  <h3 className="title-3">{title}:</h3>
                  {lines.map((line) => (
                    <p key={line} className="body-6 text-muted">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="heading-4">Contact us</h2>
              <p className="body-3 text-muted">
                Please submit all general enquiries in the contact form below and we look forward to
                hearing from you soon.
              </p>
            </div>

            <form action="#" className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="field-label">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="field"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-email" className="field-label">
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Your Email"
                    className="field"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="field-label">
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Enter please your message"
                  className="field resize-y"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="privacy"
                  name="privacy"
                  required
                  className="mt-1 size-4 shrink-0 accent-ink"
                />
                <label htmlFor="privacy" className="body-6 text-muted">
                  I agree to the Privacy Policy of the website. Read our{" "}
                  <Link
                    href="/terms-of-service"
                    className="text-ink underline transition-colors duration-300 ease-luxe hover:text-gold"
                  >
                    terms of service
                  </Link>
                  .
                </label>
              </div>

              <Button type="submit" className="self-start">
                Send message
              </Button>
            </form>
          </div>
        </div>
      </Section>
    </>
  );
};

export default ContactPage;
