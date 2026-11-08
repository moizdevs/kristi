import Link from "next/link";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

/**
 * Eyebrow, serif title and an optional "view all" link, shared by every
 * homepage section so headings stay consistent.
 */
export default function SectionHeading({ eyebrow, title, action, id, align = "left" }) {
  const centered = align === "center";

  return (
    <div
      className={`mb-10 flex flex-col gap-4 md:mb-12 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={`flex flex-col gap-3 ${centered ? "items-center" : ""}`}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className="heading-2">
          {title}
        </h2>
      </div>

      {action && (
        <Link
          href={action.href}
          className="group title-4 inline-flex items-center self-start md:self-auto gap-2 border-b border-ink pb-1 transition-colors duration-300 ease-luxe hover:border-gold hover:text-gold"
        >
          {action.label}
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            size={16}
            className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}
