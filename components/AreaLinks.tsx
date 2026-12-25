import Link from "next/link";
import { areas } from "@/data/areas";

export function AreaLinks({ heading = "Områden vi bygger i", exclude }: {
  heading?: string;
  exclude?: string;
}) {
  const list = areas.filter((area) => area.slug !== exclude).sort((a, b) => a.name.localeCompare(b.name, "sv"));
  return (
    <section className="site-width grid gap-3 border-t border-stone-200 py-8 sm:gap-6 sm:py-10 lg:grid-cols-[1fr_2fr] lg:gap-12 lg:py-14">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h2>
        <Link className="text-link mt-2" href="/omraden">
          <span className="sm:hidden">Se alla {areas.length} områden</span><span className="max-sm:hidden">Sök på ort eller kommun</span>
        </Link>
      </div>
      <ul className="hidden grid-cols-4 gap-x-3 sm:grid">
        {list.map((area) => (
          <li key={area.slug}>
            <Link href={`/omraden/${area.slug}`} className="inline-flex min-h-11 items-center text-[15px] text-stone-700 underline-offset-4 hover:text-ink hover:underline">
              {area.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
