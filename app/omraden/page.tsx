import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { areas } from "@/data/areas";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/omraden",
  title: "Områden vi bygger i | Haninge och Stockholm söderort",
  description:
    "EA Bygg & Detalj utför renovering, ombyggnad och totalentreprenad i Vega, Haninge, Stockholm och övriga söderort. Se alla områden vi arbetar i.",
  keywords: ["byggföretag haninge", "renovering stockholm söderort"],
});

export default function OmradenPage() {
  return (
    <main>
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Områden", path: "/omraden" },
        ]}
        title="Områden vi bygger i"
        lead="Vi är ett lokalt byggföretag med bas i Vega och arbetar i hela Haninge kommun och Stockholm söderort. Välj ditt område för att läsa mer."
      />

      <Reveal stagger className="mx-auto grid max-w-6xl gap-4 px-4 py-20 sm:grid-cols-2 md:px-6 lg:grid-cols-3">
        {areas.map((area) => (
          <Link
            key={area.slug}
            data-reveal-item
            href={`/omraden/${area.slug}`}
            className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30"
          >
            <h2 className="font-display text-xl font-bold tracking-tight">{area.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{area.tagline}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
              Läs mer <ArrowUpRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </Reveal>

      <CtaBand />
    </main>
  );
}
