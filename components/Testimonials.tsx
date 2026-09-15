import { Star } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/Reveal";
import { googleRating, reviews } from "@/data/reviews";

// Display only. Do not emit Review or AggregateRating JSON-LD from this data.
// Google does not show rich results for self-serving LocalBusiness ratings.

function StarRow({ count = 5 }: { count?: number }) {
  return (
    <span className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <Star key={index} weight="fill" className="size-4" />
      ))}
    </span>
  );
}

export function GoogleRatingBadge() {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium">
      <StarRow />
      <span>
        {googleRating.value} på Google · {googleRating.count} omdömen
      </span>
    </p>
  );
}

export function Testimonials({ heading = "Vad kunder säger om oss" }: { heading?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-display text-[clamp(1.875rem,3.5vw,2.75rem)] font-bold tracking-tight">
          {heading}
        </h2>
        <GoogleRatingBadge />
      </div>
      <Reveal stagger className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <figure
            key={review.author}
            data-reveal-item
            className="flex flex-col rounded-2xl border border-border bg-card p-6"
          >
            <StarRow count={review.rating} />
            <blockquote className="mt-4 flex-1 leading-7">{review.text}</blockquote>
            <figcaption className="mt-4 text-sm text-muted-foreground">
              {review.author}
              {review.context ? ` · ${review.context}` : ""}
            </figcaption>
          </figure>
        ))}
      </Reveal>
    </section>
  );
}
