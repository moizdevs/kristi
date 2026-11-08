const pageButton =
  "button-sm inline-flex size-10 cursor-pointer items-center justify-center rounded-sm border transition-colors duration-300 ease-luxe disabled:cursor-not-allowed disabled:opacity-40";

/** Previous / numbered / next controls. Every control is a real button. */
export default function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Product pages" className="flex justify-center pt-16">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        <li>
          <button
            type="button"
            className={`${pageButton} w-auto border-line px-4 hover:border-gold`}
            disabled={page === 1}
            onClick={() => onChange(page - 1)}
          >
            Previous
          </button>
        </li>
        {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            <button
              type="button"
              aria-current={n === page ? "page" : undefined}
              aria-label={`Page ${n}`}
              className={`${pageButton} ${
                n === page
                  ? "border-ink bg-ink text-cream"
                  : "border-line bg-white hover:border-gold"
              }`}
              onClick={() => onChange(n)}
            >
              {n}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className={`${pageButton} w-auto border-line px-4 hover:border-gold`}
            disabled={page === pageCount}
            onClick={() => onChange(page + 1)}
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
}
