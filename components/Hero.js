import Button from "@/components/ui/Button";
import ImageDiptych from "@/components/ui/ImageDiptych";
import { hero } from "@/data/home";

/**
 * Campaign hero: one headline, one primary action, and editorial photography.
 * Server component, no client JavaScript.
 */
const Hero = () => {
  return (
    <section aria-labelledby="hero-heading" className="bg-cream">
      <div className="page-container grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex max-w-xl flex-col items-start gap-6">
          <p className="eyebrow">{hero.eyebrow}</p>

          <h1 id="hero-heading" className="heading-1">
            {hero.title}
          </h1>

          <p className="body-3 max-w-md text-muted">{hero.description}</p>

          <div className="flex w-full flex-col gap-4 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-6">
            <Button href={hero.primaryCta.href} full className="sm:w-auto">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline" full className="sm:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <ImageDiptych
          images={hero.images}
          sizes="(min-width: 1024px) 800px, 150vw"
          priority
        />
      </div>
    </section>
  );
};

export default Hero;
