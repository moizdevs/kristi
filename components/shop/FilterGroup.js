import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

/**
 * One collapsible group of checkbox filters. Uses a native <details> element,
 * so opening and closing needs no React state and works with the keyboard.
 */
export default function FilterGroup({ title, options, selected, onToggle }) {
  return (
    <details className="group border-b border-line py-4">
      <summary className="title-4 flex cursor-pointer list-none items-center justify-between rounded-sm tracking-widest uppercase transition-colors duration-300 ease-luxe hover:text-gold [&::-webkit-details-marker]:hidden">
        {title}
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          size={18}
          className="transition-transform duration-500 ease-luxe group-open:rotate-180"
        />
      </summary>

      <div className="flex flex-col gap-3 pt-4">
        {options.length === 0 && <p className="caption-2 text-muted">No options yet.</p>}
        {options.map((option) => (
          <label
            key={option}
            className="body-6 flex cursor-pointer items-center gap-3 text-ink transition-colors duration-300 ease-luxe hover:text-gold"
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
              className="size-4 accent-ink"
            />
            {option}
          </label>
        ))}
      </div>
    </details>
  );
}
