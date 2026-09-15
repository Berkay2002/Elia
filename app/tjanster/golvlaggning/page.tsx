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

const route = getRoute("/tjanster/golvlaggning");
const service = getService("golvlaggning");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Parkett, laminat och klinker",
  "Justering och spackling av underlag",
  "Golvsockling och övergångslister",
  "Rivning av befintligt golv",
];

export default function FlooringPage() {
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
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={service.image} alt={service.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Ett jämnt golv lyfter hela hemmet</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Golvet är bostadens största yta. Vi lägger parkett, laminat och
            klinker med jämnt underlag, raka skarvar och övergångar som blir
            snygga mot dörrar och anslutande rum. Golvsockling och lister
            monterar vi på plats.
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
              <Link href="/tjanster/renovering-ombyggnad">Se renovering</Link>
            </Button>
          </div>
        </div>
      </section>

      <RelatedProjects
        projects={getProjectsByService("golvlaggning")}
        heading="Golvprojekt vi genomfört"
      />
      <Faq items={service.faqs} heading="Frågor om golvläggning" />
      <Testimonials heading="Vad kunder säger" />
      <AreaLinks heading="Vi lägger golv i" />
      <CtaBand />
    </main>
  );
}
