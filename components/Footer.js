import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import NewsletterForm from "@/components/NewsletterForm";
import {
  aboutBlurb,
  contactDetails,
  footerLinkGroups,
  socialLinks,
} from "@/data/site";

const linkClass =
  "text-sm text-cream/70 transition-colors duration-300 ease-luxe hover:text-gold";

const Footer = () => {
  return (
    <footer className="bg-ink text-cream">
      {/* Newsletter */}
      <div className="border-b border-cream/10">
        <div className="page-container grid gap-8 py-16 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="flex flex-col gap-3">
            <h2 className="heading-3">Subscribe to get 10% off</h2>
            <p className="body-6 text-cream/70">
              Subscribe for store updates and discounts.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Columns */}
      <div className="page-container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-1">
          <Link href="/" aria-label="Kristi home">
            <img src="/Logo.svg" alt="Kristi" width={96} className="invert" />
          </Link>
          <p className="body-6 max-w-sm text-cream/70">
            {aboutBlurb}{" "}
            <Link
              className="text-cream underline underline-offset-4 transition-colors duration-300 ease-luxe hover:text-gold"
              href="/about"
            >
              Learn more
            </Link>
          </p>
          <ul className="flex flex-col gap-3 text-sm">
            {contactDetails.map(({ icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <HugeiconsIcon icon={icon} size={18} className="mt-0.5 shrink-0 text-gold" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {footerLinkGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="heading-6 mb-6">{group.title}</h2>
            <ul className="flex flex-col gap-3">
              {group.links.map((link, index) => (
                <li key={`${link.label}-${index}`}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Legal and social */}
      <div className="border-t border-cream/10">
        <div className="page-container flex flex-col items-center justify-between gap-6 py-6 md:flex-row">
          <p className="caption-2 text-cream/60">
            © 2026 <Link href="/" className="transition-colors duration-300 ease-luxe hover:text-gold">Kristi™</Link>. All Rights Reserved.
          </p>
          <ul className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-cream/20 transition-colors duration-300 ease-luxe hover:border-gold hover:text-gold"
                >
                  <HugeiconsIcon icon={icon} size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
