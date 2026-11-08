import Link from "next/link";

/**
 * Title block for inner pages: breadcrumb trail, eyebrow, serif H1 and an
 * optional description. `trail` is a list of { label, href? }; the last item
 * is the current page and is rendered as plain text.
 */
export default function PageHeader({ eyebrow, title, description, trail = [], children }) {
  return (
    <header className="bg-cream">
      <div className="page-container flex flex-col gap-6 py-10 md:py-16">
        {trail.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="caption-4 flex flex-wrap items-center gap-2 text-muted">
              {[{ label: "Home", href: "/" }, ...trail].map((item, i, all) => {
                const current = i === all.length - 1;
                return (
                  <li key={item.label} className="flex items-center gap-2">
                    {current || !item.href ? (
                      <span aria-current={current ? "page" : undefined} className={current ? "text-ink" : ""}>
                        {item.label}
                      </span>
                    ) : (
                      <Link href={item.href} className="transition-colors duration-300 ease-luxe hover:text-gold">
                        {item.label}
                      </Link>
                    )}
                    {!current && <span aria-hidden="true">/</span>}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="heading-2">{title}</h1>
            {description && <p className="body-3 text-muted">{description}</p>}
          </div>
          {children}
        </div>
      </div>
    </header>
  );
}
