import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/Reveal";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import { services } from "@/data/services";

export function ServiceShowcase() {
  const [renovation, contractor, ...rest] = services;

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
      <div className="max-w-2xl">
        <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-tight">
          Så hjälper vi dig med ditt projekt
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Badrum, kök, golv, altan och staket, renovering av hela bostaden
          eller totalentreprenad med helhetsansvar. Välj vägen som passar
          ditt projekt.
        </p>
      </div>

      <Reveal stagger className="mt-12 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
        <Link
          data-reveal-item
          href={`/tjanster/${renovation.slug}`}
          className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl lg:col-span-8 lg:row-span-2 lg:min-h-[520px]"
        >
          <Image
            src={renovation.image}
            alt={renovation.imageAlt}
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
          <div className="relative p-7 text-ink-foreground md:p-9">
            <h3 className="font-display text-2xl font-bold md:text-3xl">{renovation.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-ink-muted">{renovation.summary}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
              Läs mer <ArrowUpRight weight="bold" />
            </span>
          </div>
        </Link>

        <Link
          data-reveal-item
          href={`/tjanster/${contractor.slug}`}
          className="group relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl lg:col-span-4"
        >
          <Image
            src={contractor.image}
            alt={contractor.imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
          <div className="relative p-7 text-ink-foreground">
            <h3 className="font-display text-xl font-bold md:text-2xl">{contractor.title}</h3>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
              Läs mer <ArrowUpRight weight="bold" />
            </span>
          </div>
        </Link>

        <Link
          data-reveal-item
          href="/omraden"
          className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-secondary p-7 text-secondary-foreground transition-colors hover:bg-muted lg:col-span-4"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 top-16 opacity-95"
          >
            <ServiceAreaMap />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary/70 to-secondary/20" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-secondary to-transparent" />
          <h3 className="relative max-w-sm font-display text-xl font-bold leading-snug md:text-2xl">
            Byggföretag i hela Storstockholm
          </h3>
          <span className="relative inline-flex items-center gap-1.5 text-sm font-semibold">
            Se alla områden <ArrowUpRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </Reveal>

      {rest.length > 0 ? (
        <Reveal stagger className="mt-4 grid gap-4 sm:grid-cols-2">
          {rest.map((service) => (
            <Link
              key={service.slug}
              data-reveal-item
              href={`/tjanster/${service.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/30 sm:flex-row"
            >
              <div className="relative aspect-[16/10] shrink-0 sm:aspect-auto sm:w-[45%]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 640px) 22vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-6">
                <h3 className="font-display text-xl font-bold tracking-tight">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Läs mer <ArrowUpRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </Reveal>
      ) : null}
    </section>
  );
}
