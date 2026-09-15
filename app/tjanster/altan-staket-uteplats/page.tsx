import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "@phosphor-icons/react/ssr";
import { AreaLinks } from "@/components/AreaLinks";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { RelatedProjects } from "@/components/RelatedProjects";
import { Testimonials } from "@/components/Testimonials";
import { getProjectsByService } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { getRoute } from "@/data/routes";
import { getService } from "@/data/services";
import { buildFaqJsonLd, buildMetadata, buildServiceJsonLd } from "@/lib/seo";

const route = getRoute("/tjanster/altan-staket-uteplats");
const service = getService("altan-staket-uteplats");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Altan och trädeck på plintar",
  "Staket och spjälldetaljer i trä",
  "Räcken och infästning",
  "Träslag och ytbehandling för utemiljö",
];

export default function DeckPage() {
  return (
    <main>
      <JsonLd data={buildServiceJsonLd(service)} />
      <JsonLd data={buildFaqJsonLd(service.faqs)} />
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Tjänster", path: "/tjanster" },
          { name: service.title, path: route.path },
        ]}
        title={route.h1}
        lead={service.summary}
      />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-6">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">En uteplats att bygga vidare på</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            En altan eller ett staket ska klara svenska vintrar i många år.
            Vi bygger underkonstruktion på plintar, lägger trädeck med rätt
            spelmått och monterar räcken och staket anpassade efter tomtens
            nivåer och terräng.
          </p>
          <ul className="mt-6 grid gap-3">
            {scope.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <CheckCircle weight="fill" className="size-5 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="brand" className="h-11 rounded-xl px-6 text-base">
              <Link href="/kontakt">Begär offert</Link>
            </Button>
            <Button asChild variant="outline" className="h-11 rounded-xl px-6 text-base">
              <Link href="/projekt">Se genomförda projekt</Link>
            </Button>
            <Button asChild variant="outline" className="h-11 rounded-xl px-6 text-base">
              <Link href="/tjanster/totalentreprenad">Se totalentreprenad</Link>
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={service.image} alt={service.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <RelatedProjects
        projects={getProjectsByService("altan-staket-uteplats")}
        heading="Altan och staket vi byggt"
      />
      <Faq items={service.faqs} heading="Frågor om altan och staket" />
      <Testimonials heading="Vad kunder säger" />
      <AreaLinks heading="Vi bygger i" />
      <CtaBand />
    </main>
  );
}
