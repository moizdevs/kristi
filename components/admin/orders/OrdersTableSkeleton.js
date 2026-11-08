import { table, tableWrap, td, th } from "@/components/admin/tableStyles";

const headings = ["Order", "Customer", "Phone", "Total", "Status", "Actions"];

/** Loading placeholder shaped like the real orders table. */
export default function OrdersTableSkeleton({ rows = 5 }) {
  return (
    <div className={tableWrap} aria-busy="true" aria-label="Loading orders">
      <table className={table}>
        <thead>
          <tr>
            {headings.map((h) => (
              <th key={h} className={`${th} ${h === "Phone" ? "hidden sm:table-cell" : ""}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i}>
              {headings.map((h) => (
                <td key={h} className={`${td} ${h === "Phone" ? "hidden sm:table-cell" : ""}`}>
                  <div className="h-4 w-20 animate-shimmer rounded-sm bg-line" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
