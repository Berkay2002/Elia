"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "@phosphor-icons/react";
import { StarRow } from "@/components/Testimonials";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { googleRating, reviews } from "@/data/reviews";

// Keep pull quotes verbatim. If Google returns new reviews, fall back to their opening lines.
const excerpts = [
  "Vi kände verkligen att de gjorde allt för att renoveringen skulle bli så smidig som möjligt för oss.",
  "Elia och hans kollega var effektiva, noggranna och trevliga. Rekommenderas verkligen!",
  "Vi kommer garanterat anlita dem igen när vi även renoverar hemma!",
  "Super bra kommunikation med deras snickare. Resultatet blev över förväntan",
];

function pullQuote(text: string) {
  const match = excerpts.find((excerpt) => text.includes(excerpt));
  if (match) return /[.!?]$/.test(match) ? match : match + "…";
  if (text.length <= 110) return text;
  return text.slice(0, 110).replace(/\s+\S*$/, "") + "…";
}

export function FullReviews({ current }: { current: number }) {
  const ordered = [...reviews.slice(current), ...reviews.slice(0, current)];

  return (
    <Dialog>
      <DialogTrigger className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm text-sm font-medium whitespace-nowrap underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 max-[360px]:gap-1 max-[360px]:text-xs">
        Läs omdömen <ArrowUpRight size={17} weight="bold" />
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[85dvh] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-xl"
      >
        <div className="flex items-center justify-between gap-3 border-b px-5 py-5 sm:px-8">
          <div>
            <DialogTitle className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              Kundomdömen
            </DialogTitle>
            <DialogDescription className="mt-1 text-stone-600">
              {reviews.length} av {googleRating.count} omdömen på Google
            </DialogDescription>
          </div>
          <DialogClose aria-label="Stäng omdömen" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-stone-100 hover:bg-stone-200">
            <X size={20} />
          </DialogClose>
        </div>
        <div tabIndex={0} className="divide-y overflow-y-auto overscroll-contain px-5 outline-offset-[-3px] sm:px-8">
          {ordered.map((review) => (
            <figure key={review.author + review.text} className="py-6">
              <figcaption className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-base font-semibold">{review.author}</span>
                <span className="sr-only">{review.rating} av 5 stjärnor</span>
                <StarRow count={review.rating} />
              </figcaption>
              <blockquote className="mt-3 text-base leading-relaxed whitespace-pre-line text-stone-700">
                {review.text}
              </blockquote>
            </figure>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

const arrowStyle = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4";

export function HomeReviews() {
  const [current, setCurrent] = useState(0);
  const [viewport, carousel] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });

  useEffect(() => {
    if (!carousel) return;
    const update = () => setCurrent(carousel.selectedScrollSnap());
    carousel.on("select", update).on("reInit", update);
    return () => {
      carousel.off("select", update).off("reInit", update);
    };
  }, [carousel]);

  if (!reviews.length) return null;

  return (
    <section
      id="omdomen"
      aria-labelledby="review-title"
      className="relative isolate scroll-mt-[var(--header-height)] overflow-hidden bg-[#101923] text-white"
    >
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[72vw] md:inset-0 md:h-auto">
        <Image
          src="/images/byggprocess-kvall.webp"
          alt=""
          fill
          sizes="(max-width: 767px) 180vw, (max-width: 1280px) 1280px, 100vw"
          className="object-cover object-right md:object-[78%_center] lg:object-[65%_center]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#101923] via-[#101923]/10 to-transparent md:bg-linear-to-r md:from-[#09111a]/95 md:via-[#09111a]/70 md:via-40% md:to-transparent md:to-70%" />
      </div>
      <div className="site-width flex flex-col justify-center pt-12 pb-[60vw] md:min-h-[clamp(32rem,41vw,44rem)] md:py-16 lg:py-20">
        <h2 id="review-title" className="sr-only">Vad kunder säger om oss</h2>
        <div
          className="md:w-[54%] lg:w-1/2"
          onKeyDown={(event) => {
            // The dialog is portalled, but its keyboard events still bubble through React.
            if (!event.currentTarget.contains(event.target as Node)) return;
            if (event.key === "ArrowLeft") carousel?.scrollPrev();
            if (event.key === "ArrowRight") carousel?.scrollNext();
          }}
        >
          <p className="flex flex-wrap items-center gap-2 text-[13px] font-medium max-[360px]:gap-1.5 max-[360px]:text-xs max-[360px]:[&_svg]:size-3 sm:gap-3 sm:text-sm">
            <StarRow count={Math.round(Number(googleRating.value.replace(",", ".")))} />
            <span>{googleRating.value} på Google</span>
            <span className="border-l border-white/35 pl-2 text-white/85 sm:pl-3">{googleRating.count} omdömen</span>
          </p>
          <div ref={viewport} className="mt-8 cursor-grab overflow-hidden active:cursor-grabbing sm:mt-10">
            <div className="-ml-4 flex touch-pan-y touch-pinch-zoom">
              {reviews.map((review, i) => (
                <figure key={i} aria-hidden={i !== current} className="flex min-w-0 shrink-0 basis-full flex-col justify-center pr-2 pl-4">
                  <blockquote className="font-serif text-[clamp(1.75rem,6.6vw,2.5rem)] leading-[1.16] tracking-tight text-balance [overflow-wrap:anywhere] md:text-[clamp(1.875rem,3.3vw,3rem)]">
                    ”{pullQuote(review.text)}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 text-[15px] font-medium before:h-px before:w-8 before:bg-amber-200/80">
                    {review.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="mt-9 flex flex-wrap items-center justify-between gap-3 sm:mt-12">
            {reviews.length > 1 && (
              <div className="flex items-center gap-2">
                <button type="button" className={arrowStyle} aria-label="Föregående omdöme" onClick={() => carousel?.scrollPrev()}>
                  <ArrowLeft size={20} />
                </button>
                <button type="button" className={arrowStyle} aria-label="Nästa omdöme" onClick={() => carousel?.scrollNext()}>
                  <ArrowRight size={20} />
                </button>
                <span aria-live="polite" aria-atomic="true" className="ml-1 font-mono text-xs whitespace-nowrap text-white/80 sm:ml-4 sm:text-sm">
                  <span className="sr-only">Omdöme </span>{current + 1} / {reviews.length}
                  <span className="sr-only whitespace-normal">, {reviews[current].author}. {pullQuote(reviews[current].text)}</span>
                </span>
              </div>
            )}
            <FullReviews current={current} />
          </div>
        </div>
      </div>
    </section>
  );
}
