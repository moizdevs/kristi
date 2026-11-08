import { ImagePlus, Plus, X } from "lucide-react";

const dropZone =
  "flex cursor-pointer items-center justify-center rounded-sm border border-dashed border-line bg-cream text-muted transition-colors duration-300 ease-luxe hover:border-gold hover:text-gold focus-within:border-gold";

/**
 * Image picker with previews. The first pick replaces the selection (onFirstPick),
 * later picks are appended (onAddMore). The first preview is the primary image.
 */
export default function ImageUploader({ previews, onFirstPick, onAddMore, onRemove }) {
  if (previews.length === 0) {
    return (
      <label className={`${dropZone} h-56 flex-col gap-3 text-center`}>
        <input type="file" multiple accept="image/*" onChange={onFirstPick} className="sr-only" />
        <ImagePlus size={32} aria-hidden="true" />
        <span className="title-3 text-ink">Upload product images</span>
        <span className="caption-2">Click to browse. PNG, JPG or WEBP.</span>
      </label>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {previews.map((src, i) => (
        <div key={src} className="group relative aspect-square">
          <img
            src={src}
            alt={`Preview ${i + 1}`}
            className="size-full rounded-sm border border-line object-cover"
          />
          <button
            type="button"
            onClick={() => onRemove(i)}
            aria-label={`Remove image ${i + 1}`}
            className="absolute top-2 right-2 cursor-pointer rounded-sm bg-ink p-2 text-cream transition-opacity duration-300 ease-luxe hover:bg-gold hover:text-ink focus-visible:opacity-100 can-hover:opacity-0 can-hover:group-hover:opacity-100"
          >
            <X size={16} />
          </button>
          {i === 0 && (
            <span className="caption-3 absolute bottom-2 left-2 rounded-sm bg-white px-2 py-1 tracking-widest uppercase">
              Primary
            </span>
          )}
        </div>
      ))}
      <label className={`${dropZone} aspect-square`}>
        <input type="file" multiple accept="image/*" onChange={onAddMore} className="sr-only" />
        <Plus size={32} aria-hidden="true" />
        <span className="sr-only">Add more images</span>
      </label>
    </div>
  );
}
