"use client";

import { useEffect, useRef } from "react";

/**
 * Fades and lifts its children into place the first time they scroll into
 * view. Uses a single IntersectionObserver and flips a data attribute, so no
 * React state or re-render is involved. With reduced motion enabled the lift
 * is dropped and only the opacity changes.
 */
export default function Reveal({ as: Tag = "div", className = "", children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.dataset.visible = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`translate-y-8 opacity-0 transition-[opacity,transform] duration-700 ease-luxe data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 motion-reduce:translate-y-0 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
