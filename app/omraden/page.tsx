import type { Metadata } from "next";
import Image from "next/image";
import { AreaDirectory } from "@/components/AreaDirectory";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { areas } from "@/data/areas";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/omraden",
  title: "Områden vi bygger i | Storstockholm",
  description:
    "EA Bygg & Detalj arbetar i hela Storstockholm, med fokus på Haninge och Söderort. Hitta din ort och se exempel på vad vi kan hjälpa dig med.",
  keywords: ["byggföretag haninge", "renovering stockholm söderort"],
});

export default function OmradenPage() {
  const places = areas.map(({ slug, name }) => ({ slug, name })).sort((a, b) => a.name.localeCompare(b.name, "sv"));
  return (
    <main>
      <PageHeader
        crumbs={[{ name: "Hem", path: "/" }, { name: "Områden", path: "/omraden" }]}
        title="Områden vi bygger i"
        lead="Vi arbetar i hela Storstockholm, framför allt i Söderort och Haninge. Välj din ort för att se exempel på arbeten och vad du kan förbereda inför ett platsbesök."
        visual={<Image src="/images/storstockholm.webp" width={2172} height={724} sizes="(min-width:1024px) 48vw, 90vw" alt="" className="mix-blend-multiply" priority />}
      />
      <AreaDirectory places={places} />
      <CtaBand />
    </main>
  );
}
