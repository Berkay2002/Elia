import { Star } from "@phosphor-icons/react/ssr";
import { googleRating } from "@/data/reviews";

export function StarRow({ count = 5 }: { count?: number }) {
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
    <p className="flex flex-wrap items-center gap-2.5 text-sm font-medium">
      <StarRow />
      {googleRating.value} på Google · {googleRating.count} omdömen
    </p>
  );
}
