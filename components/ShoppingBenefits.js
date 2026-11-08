import { HugeiconsIcon } from "@hugeicons/react";
import Section from "@/components/ui/Section";
import { shoppingBenefits } from "@/data/home";

const ShoppingBenefits = () => {
  return (
    <Section aria-label="Shopping benefits">
      <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
        {shoppingBenefits.map(({ icon, title, text }) => (
          <li key={title} className="flex flex-col items-center gap-4 text-center">
            <span className="grid size-16 place-items-center rounded-full border border-line bg-white text-gold">
              <HugeiconsIcon icon={icon} size={28} />
            </span>
            <h3 className="heading-6">{title}</h3>
            <p className="body-6 max-w-xs text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default ShoppingBenefits;
