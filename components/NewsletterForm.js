/**
 * Email capture field for the footer. The project has no subscribe endpoint
 * yet, so this keeps the original behaviour (a plain email field) and only
 * improves presentation. Wire it to an API route before adding a submit button.
 */
const NewsletterForm = () => {
  return (
    <div className="flex flex-col gap-4">
      <label htmlFor="newsletter-email" className="title-4">
        Email address
      </label>
      <div className="rounded-sm border border-cream/30 transition-colors duration-300 ease-luxe focus-within:border-gold hover:border-cream/60">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          className="w-full bg-transparent px-4 py-3 text-base text-cream placeholder:text-cream/50"
        />
      </div>
      <p className="caption-4 text-cream/60">
        By entering your email you accept the{" "}
        <span className="text-cream">terms and conditions</span> and the{" "}
        <span className="text-cream">privacy policy</span>.
      </p>
    </div>
  );
};

export default NewsletterForm;
