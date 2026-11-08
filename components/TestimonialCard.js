import { QuoteUpIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const TestimonialCard = ({ testimonial }) => {
  return (
    <figure className="flex h-full flex-col gap-6 rounded-sm border border-line bg-white p-8">
      <HugeiconsIcon icon={QuoteUpIcon} size={32} className="text-gold" />
      <blockquote className="body-3 flex-1">{testimonial.text}</blockquote>
      <figcaption className="eyebrow border-t border-line pt-6 text-ink">
        {testimonial.author}
      </figcaption>
    </figure>
  );
};

export default TestimonialCard;
