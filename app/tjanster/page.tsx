import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { AreaLinks } from "@/components/AreaLinks";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { getRoute } from "@/data/routes";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster");

export const metadata: Metadata = buildMetadata(route);

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Tjänster", path: "/tjanster" },
        ]}
        title={route.h1}
        lead="Vi hjälper privatpersoner, föreningar och företag i hela Storstockholm med badrumsrenovering, köksrenovering, golvläggning, altan och staket, ombyggnad och totalentreprenad. Tydlig tidsplan och fackmässigt utförande."
      />

      <Reveal stagger className="mx-auto grid max-w-6xl gap-6 px-4 py-20 md:grid-cols-2 md:px-6">
        {services.map((service) => (
          <Link
            key={service.slug}
            data-reveal-item
            href={`/tjanster/${service.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-7">
              <h2 className="font-display text-2xl font-bold tracking-tight">{service.title}</h2>
              <p className="mt-3 flex-1 text-muted-foreground">{service.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Läs mer <ArrowUpRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </Reveal>

      <AreaLinks />
      <CtaBand />
    </main>
  );
}
