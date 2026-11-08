import Reveal from "@/components/ui/Reveal";

/**
 * Standard homepage section: consistent vertical rhythm, page gutters and a
 * scroll reveal. `tone` switches the background between the page cream and
 * white so neighbouring sections stay distinct without borders or shadows.
 */
export default function Section({ tone = "cream", className = "", children, ...props }) {
  const background = tone === "white" ? "bg-white" : "bg-cream";

  return (
    <section className={`${background} py-16 md:py-24 ${className}`} {...props}>
      <Reveal className="page-container">{children}</Reveal>
    </section>
  );
}
