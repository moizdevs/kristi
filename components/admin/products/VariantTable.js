import { table, tableWrap, td, th, rowHover } from "@/components/admin/tableStyles";
import Button from "@/components/ui/Button";

/** Editable price and SKU grid for generated variants. Values come from the parent. */
export default function VariantTable({ options, variants, canApplyBasePrice, onApplyBasePrice, onChange }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <h4 className="title-3">Variant details ({variants.length})</h4>
        {canApplyBasePrice && (
          <Button variant="outline" size="sm" onClick={onApplyBasePrice}>
            Apply base price
          </Button>
        )}
      </div>

      <div className={tableWrap}>
        <table className={table}>
          <thead>
            <tr>
              {options.map((opt, i) => (
                <th key={i} className={th}>
                  {opt.name}
                </th>
              ))}
              <th className={th}>Price</th>
              <th className={th}>Compare at</th>
              <th className={th}>SKU</th>
            </tr>
          </thead>
          <tbody>
            {variants.map((variant, vIndex) => {
              const label = [variant.option1, variant.option2, variant.option3].filter(Boolean).join(" / ");
              return (
                <tr key={vIndex} className={rowHover}>
                  {[variant.option1, variant.option2, variant.option3]
                    .filter((v) => v)
                    .map((val, i) => (
                      <td key={i} className={td}>
                        <span className="caption-4 inline-block rounded-sm border border-line bg-white px-2 py-1">
                          {val}
                        </span>
                      </td>
                    ))}
                  <td className={td}>
                    <input
                      type="number"
                      value={variant.price}
                      onChange={(e) => onChange(vIndex, "price", e.target.value)}
                      placeholder="0.00"
                      aria-label={`Price for ${label}`}
                      className="field w-32"
                    />
                  </td>
                  <td className={td}>
                    <input
                      type="number"
                      value={variant.compareAtPrice}
                      onChange={(e) => onChange(vIndex, "compareAtPrice", e.target.value)}
                      placeholder="0.00"
                      aria-label={`Compare at price for ${label}`}
                      className="field w-32"
                    />
                  </td>
                  <td className={td}>
                    <input
                      type="text"
                      value={variant.sku}
                      onChange={(e) => onChange(vIndex, "sku", e.target.value)}
                      placeholder="SKU 001"
                      aria-label={`SKU for ${label}`}
                      className="field w-36"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
