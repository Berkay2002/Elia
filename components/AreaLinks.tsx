import Link from "next/link";
import { areas } from "@/data/areas";

export function AreaLinks({
  heading = "Områden vi bygger i",
  exclude,
}: {
  heading?: string;
  exclude?: string;
}) {
  const list = exclude ? areas.filter((area) => area.slug !== exclude) : areas;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <h2 className="font-display text-xl font-bold tracking-tight">{heading}</h2>
      <div className="mt-5 flex flex-wrap gap-2">
        {list.map((area) => (
          <Link
            key={area.slug}
            href={`/omraden/${area.slug}`}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-muted"
          >
            {area.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
