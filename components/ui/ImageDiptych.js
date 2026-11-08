import Image from "next/image";

const positionClass = {
  left: "object-left",
  right: "object-right",
  center: "object-center",
  top: "object-top",
};

/**
 * Two portrait photographs side by side, the second dropped slightly lower for
 * an editorial feel. `position` picks which part of a wide source photograph
 * stays in frame, which lets one campaign image supply two clean crops.
 */
export default function ImageDiptych({ images, sizes, priority = false }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6">
      {images.map((image, index) => (
        <figure
          key={`${image.src}-${image.position}`}
          className={`relative aspect-2/3 overflow-hidden rounded-sm bg-line ${
            index === 1 ? "mt-8 md:mt-12" : ""
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover ${positionClass[image.position] ?? "object-center"}`}
          />
        </figure>
      ))}
    </div>
  );
}
