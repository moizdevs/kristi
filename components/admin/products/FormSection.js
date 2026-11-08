/** Flat white panel with a title, used for each group of fields in the product form. */
export default function FormSection({ title, description, action, children }) {
  return (
    <section className="rounded-sm border border-line bg-white p-6">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="title-3">{title}</h3>
          {description && <p className="caption-2 text-muted">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
