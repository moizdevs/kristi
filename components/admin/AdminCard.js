/** Flat white surface used for every panel in the admin area. */
export default function AdminCard({ as: Tag = "section", className = "", children, ...props }) {
  return (
    <Tag className={`rounded-sm border border-line bg-white p-6 ${className}`} {...props}>
      {children}
    </Tag>
  );
}
