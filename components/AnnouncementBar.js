"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { announcements, socialLinks } from "@/data/site";

const ROTATE_MS = 5000;

const arrowClass =
  "shrink-0 rounded-sm p-1 text-cream/70 transition-colors duration-300 ease-luxe hover:text-gold cursor-pointer";

const AnnouncementBar = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length);
    }, ROTATE_MS);
    return () => clearInterval(interval);
  }, [paused]);

  const handlePrev = () => {
    setIndex(
      (prev) => (prev - 1 + announcements.length) % announcements.length,
    );
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % announcements.length);
  };

  const current = announcements[index];

  return (
    <div className="bg-ink py-2 text-cream">
      <div className="page-container flex items-center justify-between gap-4">
        {/* Left: welcome + social icons, hidden on mobile */}
        <div className="hidden basis-1/3 items-center gap-3 md:flex">
          <span className="caption-4 whitespace-nowrap text-cream/70">
            Welcome to Kristi store
          </span>
          <ul className="flex items-center gap-1">
            {socialLinks.map(({ label, href, icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  aria-label={label}
                  className="grid size-8 place-items-center rounded-sm text-cream/70 transition-colors duration-300 ease-luxe hover:text-gold"
                >
                  <HugeiconsIcon icon={icon} size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Centre: rotating announcement */}
        <div
          className="flex flex-1 items-center justify-center gap-2 md:basis-1/3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <button onClick={handlePrev} className={arrowClass} aria-label="Previous announcement">
            <ChevronLeft size={16} />
          </button>
          <p
            key={index}
            aria-live="polite"
            className="caption-4 flex animate-fade-up flex-wrap items-center justify-center gap-x-3 text-center motion-reduce:animate-none"
          >
            <span>{current.text}</span>
            {current.cta && (
              <Link
                href={current.cta.href}
                className="border-b border-gold text-gold transition-colors duration-300 ease-luxe hover:text-cream"
              >
                {current.cta.label}
              </Link>
            )}
          </p>
          <button onClick={handleNext} className={arrowClass} aria-label="Next announcement">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Spacer keeps the centre block balanced on desktop */}
        <div className="hidden basis-1/3 md:block" />
      </div>
    </div>
  );
};

export default AnnouncementBar;
