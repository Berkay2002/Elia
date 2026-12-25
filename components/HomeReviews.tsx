"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { FullReviews } from "@/components/FullReviews";
import { GoogleRatingBadge, pullQuote } from "@/components/Testimonials";
import { reviews } from "@/data/reviews";

const arrowStyle = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/50 transition-[background-color,color,scale] duration-150 ease-(--ease-press) press hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4";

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
    <section id="omdomen" aria-labelledby="review-title" className="scroll-mt-[var(--header-height)] bg-[#1d302d] text-white">
      <div className="site-width section-pad grid gap-x-[6vw] gap-y-7 lg:grid-cols-[2fr_3fr]">
        <div>
          <h2 id="review-title" className="section-title">Med kundernas ord</h2>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 lg:mt-6">
            <GoogleRatingBadge />
            <FullReviews current={current} />
          </div>
        </div>
        <div
          className="min-w-0"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") carousel?.scrollPrev();
            if (event.key === "ArrowRight") carousel?.scrollNext();
          }}
        >
          <div ref={viewport} className="cursor-grab overflow-hidden active:cursor-grabbing">
            <div className="-ml-4 flex touch-pan-y touch-pinch-zoom">
              {reviews.map((review, i) => (
                <figure key={i} aria-hidden={i !== current} className="min-w-0 shrink-0 basis-full pr-2 pl-4">
                  <blockquote className="font-display text-[clamp(1.5rem,6.2vw,2rem)] leading-[1.2] font-medium tracking-tight text-pretty [overflow-wrap:anywhere] lg:text-[clamp(2rem,2.9vw,2.75rem)]">
                    ”{pullQuote(review.text)}”
                  </blockquote>
                  <figcaption className="mt-5 text-white/85">{review.author}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          {reviews.length > 1 && (
            <div className="mt-6 flex items-center gap-2 lg:mt-8">
              <button type="button" className={arrowStyle} aria-label="Föregående omdöme" onClick={() => carousel?.scrollPrev()}>
                <ArrowLeft size={20} />
              </button>
              <button type="button" className={arrowStyle} aria-label="Nästa omdöme" onClick={() => carousel?.scrollNext()}>
                <ArrowRight size={20} />
              </button>
              <span aria-live="polite" aria-atomic="true" className="ml-2 text-sm whitespace-nowrap text-white/85 tabular-nums">
                <span className="sr-only">Omdöme </span>{current + 1} / {reviews.length}
                <span className="sr-only whitespace-normal">, {reviews[current].author}. {pullQuote(reviews[current].text)}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
