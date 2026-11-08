import AdminCard from "@/components/admin/AdminCard";

/** One headline number. Deliberately shows no trend: only real, computed values. */
export default function StatCard({ icon: Icon, label, value }) {
  return (
    <AdminCard as="div" className="flex flex-col gap-4 p-5">
      <span className="flex size-10 items-center justify-center rounded-sm border border-line bg-cream text-gold">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="caption-4 truncate text-muted">{label}</p>
        <p className="heading-5 truncate">{value}</p>
      </div>
    </AdminCard>
  );
}
