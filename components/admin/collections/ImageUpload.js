import { useId } from "react";
import { Image as ImageIcon } from "lucide-react";

/**
 * Click to choose an image file. The native input is visually hidden but stays
 * focusable, and the label shows a focus ring when it receives keyboard focus.
 */
export default function ImageUpload({ preview, onChange }) {
  const inputId = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="field-label">
        Collection image
      </label>
      <label
        htmlFor={inputId}
        className={`group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-sm border bg-white transition-colors duration-300 ease-luxe focus-within:border-gold hover:border-gold ${
          preview ? "aspect-square border-line" : "h-64 border-dashed border-muted"
        }`}
      >
        {preview ? (
          <>
            <img src={preview} alt="Selected collection preview" className="size-full object-cover" />
            <span className="body-5 absolute inset-0 flex items-center justify-center bg-ink/50 text-cream opacity-0 transition-opacity duration-300 ease-luxe group-hover:opacity-100 group-focus-within:opacity-100">
              Change image
            </span>
          </>
        ) : (
          <span className="flex flex-col items-center gap-2 p-6 text-center">
            <ImageIcon size={32} className="text-muted" aria-hidden="true" />
            <span className="title-4">Upload image</span>
            <span className="caption-5 text-muted">Click to browse. PNG or JPG.</span>
          </span>
        )}
        <input id={inputId} type="file" accept="image/*" onChange={onChange} className="sr-only" />
      </label>
    </div>
  );
}
