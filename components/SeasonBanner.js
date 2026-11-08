import Image from "next/image";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { seasonBanner } from "@/data/home";

/** Closing campaign banner with a single call to action. */
const SeasonBanner = () => {
  return (
    <Section tone="white" aria-labelledby="season-heading">
      <div className="grid overflow-hidden rounded-sm border border-line bg-cream md:grid-cols-2">
        <div className="relative aspect-4/3 md:aspect-auto md:min-h-96">
          <Image
            src={seasonBanner.image.src}
            alt={seasonBanner.image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-[30%_top]"
          />
        </div>

        <div className="flex flex-col items-start justify-center gap-6 p-8 md:p-12 lg:p-16">
          <p className="eyebrow">{seasonBanner.eyebrow}</p>
          <h2 id="season-heading" className="heading-2">
            {seasonBanner.title}
          </h2>
          <p className="body-3 text-muted">{seasonBanner.description}</p>
          <Button href={seasonBanner.cta.href}>{seasonBanner.cta.label}</Button>
        </div>
      </div>
    </Section>
  );
};

export default SeasonBanner;
