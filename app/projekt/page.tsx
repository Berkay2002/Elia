import type { Metadata } from "next";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/projekt",
  title: "Genomförda projekt | Renovering och bygg i Stockholm",
  description:
    "Se bilder från EA Bygg & Detaljs arbeten i Storstockholm, bland annat en lägenhetsrenovering i Sickla, en vind på Lidingö och en tillbyggnad på Ingarö.",
  keywords: ["byggprojekt stockholm", "referensprojekt renovering stockholm"],
});

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader
        crumbs={[{ name: "Hem", path: "/" }, { name: "Projekt", path: "/projekt" }]}
        title="Genomförda projekt"
        visual={<p className="lead lg:self-end">Hur får man plats med förvaring under ett snedtak? Hur bygger man en altan på en sluttande tomt? Se bilderna och läs hur vi löste det.</p>}
      />
      <ProjectBrowser />
      <CtaBand title="Planerar du något liknande?" />
    </main>
  );
}
