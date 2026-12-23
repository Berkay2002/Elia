import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { areas } from "@/data/areas";
import { AreaList } from "@/components/AreaList";

export function AreaLinks({ heading = "Områden vi bygger i", exclude }: {
  heading?: string;
  exclude?: string;
}) {
  const list = areas.filter((area) => area.slug !== exclude).sort((a, b) => a.name.localeCompare(b.name, "sv"));
  return (
    <section className="site-width grid gap-3 border-t border-stone-200 py-8 sm:gap-6 sm:py-10 lg:grid-cols-[1fr_2fr] lg:gap-12 lg:py-14">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h2>
        <Link className="text-link mt-2" href="/omraden">Sök på ort eller kommun <ArrowUpRight /></Link>
      </div>
      <AreaList>
        {list.map((area) => (
          <li key={area.slug}>
            <Link href={`/omraden/${area.slug}`} className="inline-flex min-h-11 items-center text-[15px] text-stone-700 underline-offset-4 hover:text-ink hover:underline">
              {area.name}
            </Link>
          </li>
        ))}
      </AreaList>
    </section>
  );
}
