import { Star } from "@phosphor-icons/react/ssr";
import { googleRating } from "@/data/reviews";

// Keep pull quotes verbatim. If Google returns new reviews, fall back to their opening lines.
const excerpts = [
  "Vi kände verkligen att de gjorde allt för att renoveringen skulle bli så smidig som möjligt för oss.",
  "Elia och hans kollega var effektiva, noggranna och trevliga. Rekommenderas verkligen!",
  "Vi kommer garanterat anlita dem igen när vi även renoverar hemma!",
  "Super bra kommunikation med deras snickare. Resultatet blev över förväntan",
];

export function pullQuote(text: string) {
  const match = excerpts.find((excerpt) => text.includes(excerpt));
  if (match) return /[.!?]$/.test(match) ? match : match + "…";
  if (text.length <= 110) return text;
  return text.slice(0, 110).replace(/\s+\S*$/, "") + "…";
}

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
      {googleRating.value} på Google, {googleRating.count} omdömen
    </p>
  );
}
