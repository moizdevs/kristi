import Button from "@/components/ui/Button";
import ImageDiptych from "@/components/ui/ImageDiptych";

/**
 * Half text, half photography. `reverse` swaps the sides on large screens so
 * consecutive banners alternate.
 */
const EditorialBanner = ({ banner }) => {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div
        className={`flex max-w-md flex-col items-start gap-6 ${
          banner.reverse ? "lg:order-2 lg:justify-self-end" : ""
        }`}
      >
        <p className="eyebrow">{banner.eyebrow}</p>
        <h3 className="heading-2">{banner.title}</h3>
        <p className="body-3 text-muted">{banner.description}</p>
        <Button href={banner.cta.href} variant="outline">
          {banner.cta.label}
        </Button>
      </div>

      <div className={banner.reverse ? "lg:order-1" : ""}>
        <ImageDiptych
          images={banner.images}
          sizes="(min-width: 1024px) 800px, 150vw"
        />
      </div>
    </article>
  );
};

export default EditorialBanner;
