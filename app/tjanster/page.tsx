import type { Metadata } from "next";
import { AreaLinks } from "@/components/AreaLinks";
import { AudienceGuide } from "@/components/AudienceGuide";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { getRoute } from "@/data/routes";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster");
export const metadata: Metadata = buildMetadata(route);

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        title={route.h1}
        crumbs={[{ name: "Hem", path: "/" }, { name: "Tjänster", path: route.path }]}
        visual={<AudienceGuide part="intro" />}
      >
        <AudienceGuide part="selector" />
      </PageHeader>
      <AudienceGuide part="services" />
      <AreaLinks />
      <CtaBand title="Osäker på vilken tjänst som passar?" />
    </main>
  );
}
