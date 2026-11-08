"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { brandStatement } from "@/data/home";

/**
 * Large brand statement. Each word starts muted and turns to full ink as it
 * crosses a trigger line on the way up the viewport. A single
 * IntersectionObserver flips a data attribute per word, so there is no scroll
 * listener and no React state. Reduced motion shows the final colour at once.
 */
const BrandStatement = () => {
  const textRef = useRef(null);
  const words = brandStatement.text.split(" ");

  useEffect(() => {
    const nodes = textRef.current?.querySelectorAll("[data-word]");
    if (!nodes) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.active = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      // Trigger line sits 35% up from the bottom of the viewport.
      { rootMargin: "0px 0px -35% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label="Our promise"
      className="border-y border-line bg-cream py-16 md:py-24"
    >
      <div className="page-container flex flex-col items-center gap-8 text-center">
        <p className="eyebrow">{brandStatement.eyebrow}</p>

        <p ref={textRef} className="heading-2 max-w-3xl">
          {words.map((word, index) => (
            <span key={index}>
              <span
                data-word
                className="text-ink/30 transition-colors duration-500 ease-luxe data-[active=true]:text-ink motion-reduce:text-ink motion-reduce:transition-none"
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </p>

        <Link
          href={brandStatement.link.href}
          className="title-4 border-b border-ink pb-1 transition-colors duration-300 ease-luxe hover:border-gold hover:text-gold"
        >
          {brandStatement.link.label}
        </Link>
      </div>
    </section>
  );
};

export default BrandStatement;
