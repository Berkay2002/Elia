"use client";

import { useState } from "react";
import { getImageProps } from "next/image";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { company } from "@/data/company";
import { useImageSwipe } from "@/hooks/use-image-swipe";

const photos = [
  { src: company.assets.hero, phone: "/images/livingroom-portrait.jpg", alt: "Renoverat vardagsrum med ljusa ytor och trädetaljer" },
  { src: company.assets.renovation, phone: "/images/bathroom-portrait.jpg", alt: "Badrum med fristående badkar och stenplattor" },
  { src: "/images/kitchen/kitchen-2.png", phone: "/images/kitchen/kitchen-2.png", alt: "Ljust kök med infälld belysning och svart blandare" },
];

export function HeroGallery({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const move = (step: number) => setIndex(current => (current + step + photos.length) % photos.length);
  const image = { alt: "", fill: true, sizes: "100vw", loading: "eager" as const };
  const wide = getImageProps({ ...image, src: photo.src }).props;
  const phone = getImageProps({ ...image, src: photo.phone }).props;
  const swipe = useImageSwipe(move);

  return (
    <div {...swipe} className="site-width flex min-h-[clamp(30rem,calc(92svh-var(--header-height)),46rem)] flex-col pb-5 sm:pb-8 lg:min-h-[clamp(34rem,calc(100svh-var(--header-height)-7.5rem),48rem)]">
      {children}
      <div role="group" aria-label="Interiörbilder" className="flex w-full items-center gap-2 sm:w-auto sm:self-end">
        <div aria-hidden className="absolute inset-0 -z-10">
          {/* A phone shows only the middle of the photo, so it gets that part alone. */}
          <picture>
            <source media="(max-width: 640px)" srcSet={phone.srcSet} sizes={phone.sizes} />
            <img {...wide} alt="" fetchPriority={index === 0 ? "high" : "auto"} className="object-cover object-[center_60%]" />
          </picture>
          <div className="hero-shade absolute inset-0" />
        </div>
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          Bild {index + 1} av {photos.length}. {photo.alt}
        </span>
        <span aria-hidden className="mr-auto flex items-center gap-3 font-mono text-sm tabular-nums sm:mr-3">
          {String(index + 1).padStart(2, "0")}
          <span className="h-0.5 w-16 bg-white/35 sm:w-24">
            <span
              className="block h-full origin-left bg-white motion-safe:transition-transform motion-safe:duration-300"
              style={{ transform: `scaleX(${(index + 1) / photos.length})` }}
            />
          </span>
          {String(photos.length).padStart(2, "0")}
        </span>
        {[-1, 1].map((step) => (
          <button
            key={step}
            type="button"
            aria-label={step === -1 ? "Föregående bild" : "Nästa bild"}
            onClick={() => move(step)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/60 bg-black/10 transition-colors hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {step === -1 ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
          </button>
        ))}
      </div>
    </div>
  );
}
