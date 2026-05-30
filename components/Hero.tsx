"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "@phosphor-icons/react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

gsap.registerPlugin(useGSAP);

type HeroProps = {
  eyebrow?: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
};

export function Hero({ eyebrow, title, body, image, imageAlt }: HeroProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
          .from("[data-hero-rise]", { y: 30, opacity: 0, stagger: 0.12 })
          .from("[data-hero-media]", { y: 40, opacity: 0, duration: 1 }, "-=0.6");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative isolate -mt-16 overflow-hidden bg-ink pt-16 text-ink-foreground"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            "radial-gradient(60% 55% at 85% 10%, color-mix(in oklab, var(--ink-foreground) 12%, transparent), transparent 70%)",
        }}
      />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-20 pt-20 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-16 lg:py-12 lg:[min-height:calc(100dvh-4rem)] lg:[max-height:900px]">
        <div className="max-w-2xl lg:flex lg:flex-col lg:justify-center">
          {eyebrow ? (
            <p
              data-hero-rise
              className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted"
            >
              {eyebrow}
            </p>
          ) : null}
          <h1
            data-hero-rise
            className="mt-4 font-display text-[clamp(2.75rem,6vw,5rem)] font-bold leading-[1.02] tracking-tight"
          >
            {title}
          </h1>
          <p data-hero-rise className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
            {body}
          </p>
          <div data-hero-rise className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="brand" size="lg" className="h-12 rounded-xl px-7 text-base">
              <Link href="/kontakt">
                Begär kostnadsfri offert
                <ArrowRight weight="bold" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="h-12 rounded-xl px-7 text-base">
              <Link href="/tjanster">Se våra tjänster</Link>
            </Button>
          </div>
        </div>

        <div data-hero-media className="relative lg:h-full">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ink-border sm:aspect-[5/4] lg:aspect-auto lg:h-full">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl border border-ink-border bg-ink/90 px-4 py-3 backdrop-blur sm:left-6">
            <ShieldCheck weight="fill" className="size-6 text-ink-foreground" />
            <div className="text-sm leading-tight">
              <p className="font-semibold">Våtrum enligt BBV och GVK</p>
              <p className="text-ink-muted">Fast pris och tydlig tidsplan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
