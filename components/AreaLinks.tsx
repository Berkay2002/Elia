import Link from "next/link";
import { AreaMap } from "@/components/AreaMap";
import { areas } from "@/data/areas";
import { cn } from "@/lib/utils";

const places = areas.map(({ slug, name }) => ({ slug, name })).sort((a, b) => a.name.localeCompare(b.name, "sv"));

export function AreaLinks({ heading = "Områden vi bygger i", current, map = false }: {
  heading?: string;
  /** Slug of the area that the page is about. */
  current?: string;
  /** Show the places on a map too. There is only room for it on computers. */
  map?: boolean;
}) {
  return (
    <section className={cn(
      "site-width grid gap-3 border-t border-stone-200 py-8 sm:gap-x-12 sm:gap-y-6 sm:py-10 lg:py-14",
      map ? "lg:grid-cols-[1fr_26rem] lg:grid-rows-[auto_1fr] xl:grid-cols-[1fr_30rem]" : "lg:grid-cols-[1fr_2fr]",
    )}>
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h2>
        <Link className="text-link mt-2" href="/omraden">
          <span className="sm:hidden">Se alla {places.length} områden</span><span className="max-sm:hidden">Sök på ort eller kommun</span>
        </Link>
      </div>
      <ul className={cn("hidden content-start gap-x-3 sm:grid", map ? "grid-cols-4 lg:grid-cols-3" : "grid-cols-4")}>
        {places.filter(({ slug }) => slug !== current).map(({ slug, name }) => (
          <li key={slug}>
            <Link href={`/omraden/${slug}`} className="inline-flex min-h-11 items-center text-[15px] text-stone-700 underline-offset-4 hover:text-ink hover:underline">
              {name}
            </Link>
          </li>
        ))}
      </ul>
      {map && <AreaMap places={places} marked={current} className="max-lg:hidden lg:col-start-2 lg:row-span-2 lg:row-start-1" />}
    </section>
  );
}
