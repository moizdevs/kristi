/** Title row for every admin screen: serif title, optional description, actions on the right. */
export default function AdminHeader({ title, description, children }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        <h1 className="heading-4">{title}</h1>
        {description && <p className="body-6 text-muted">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
    </div>
  );
}
