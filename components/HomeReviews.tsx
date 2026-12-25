"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { FullReviews } from "@/components/FullReviews";
import { StarRow } from "@/components/Testimonials";
import { googleRating, reviews } from "@/data/reviews";

export { FullReviews };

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
