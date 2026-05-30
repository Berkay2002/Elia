"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealProps = {
  children: React.ReactNode;
  /** When true, stagger direct children that carry the data-reveal-item attribute. */
  stagger?: boolean;
  className?: string;
};

/**
 * Scroll-reveal wrapper. Motivated: draws the eye to content as it enters the
 * viewport (hierarchy + storytelling). Collapses to static under reduced motion.
 */
export function Reveal({ children, stagger = false, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const targets = stagger
        ? gsap.utils.toArray<HTMLElement>("[data-reveal-item]")
        : [ref.current!];
      if (!targets.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(targets, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: "power2.out",
          stagger: stagger ? 0.09 : 0,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 82%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
