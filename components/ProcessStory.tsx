"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  {
    title: "Platsbesök och offert",
    body: "Vi går igenom projektet på plats, lyssnar på dina behov och återkommer med en tydlig offert med fast pris och tidsplan.",
  },
  {
    title: "Planering och avtal",
    body: "Omfattning, materialval och tider låses i ett skriftligt avtal. Vid totalentreprenad sköter vi även bygglov och projektering.",
  },
  {
    title: "Utförande",
    body: "Erfarna hantverkare utför arbetet med löpande dialog, ren arbetsplats och våtrum enligt BBV och GVK.",
  },
  {
    title: "Slutbesiktning",
    body: "Vi går igenom resultatet mot avtalet, lämnar dokumentation och intyg, och ser till att du är nöjd innan vi lämnar.",
  },
];

export function ProcessStory() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-step]", {
          opacity: 0,
          y: 36,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });
        gsap.to("[data-progress]", {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-steps]",
            start: "top 60%",
            end: "bottom 70%",
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:px-6 md:py-32 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-tight">
            En process som håller ihop bygget
          </h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-ink-muted">
            Stram projektledning gör renovering, ombyggnad och entreprenad enkel att
            följa, från första samtal till färdigt resultat.
          </p>
        </div>

        <ol data-steps className="relative grid gap-5 pl-8">
          <span aria-hidden className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px bg-ink-border" />
          <span
            data-progress
            aria-hidden
            className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px origin-top scale-y-0 bg-ink-foreground"
          />
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-step
              className="relative rounded-xl border border-ink-border bg-white/[0.03] p-6"
            >
              <span className="absolute -left-8 top-7 size-3 -translate-x-px rounded-full border-2 border-ink-foreground bg-ink" />
              <p className="font-mono text-xs text-ink-muted">0{index + 1}</p>
              <h3 className="mt-2 font-display text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-7 text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
