import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/Reveal";
import { AreaPreview } from "@/components/AreaPreview";
import { services } from "@/data/services";

export function ServiceShowcase() {
  const [renovation, contractor, ...rest] = services;

  return (
    <section className="site-width py-10 sm:py-16 md:py-24">
      <div className="grid items-end gap-4 lg:grid-cols-2 lg:gap-16">
        <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-balance">
          Vad vill du ha hjälp med?
        </h2>
        <div>
          <p className="leading-relaxed text-stone-600 md:text-lg">Se vilka tjänster som passar dig, din förening eller ditt företag.</p>
          <nav aria-label="Tjänster för olika kunder" className="mt-2 flex flex-wrap justify-between gap-x-2 max-sm:[&_a]:gap-1 max-sm:[&_a]:text-sm max-sm:[&_svg]:size-4 sm:justify-start sm:gap-x-6">
            <Link href="/tjanster" className="text-link">Privatperson <ArrowUpRight /></Link>
            <Link href="/tjanster?kund=brf" className="text-link">BRF <ArrowUpRight /></Link>
            <Link href="/tjanster?kund=foretag" className="text-link">Företag <ArrowUpRight /></Link>
          </nav>
        </div>
      </div>

      <Reveal stagger className="mt-4 grid gap-4 sm:mt-9 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
        <Link
          data-reveal-item
          href={`/tjanster/${renovation.slug}`}
          className="group relative flex min-h-[280px] sm:min-h-[360px] flex-col justify-end overflow-hidden rounded-xl bg-ink sm:col-span-2 lg:col-span-8 lg:row-span-2 lg:min-h-[520px]"
        >
          <Image
            src={renovation.image}
            alt={renovation.imageAlt}
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent" />
          <div className="relative p-5 text-ink-foreground sm:p-7 md:p-9">
            <h3 className="font-display text-2xl font-bold md:text-3xl">{renovation.title}</h3>
            <p className="mt-3 max-w-lg text-sm leading-6 text-white/90">{renovation.summary}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
              Läs mer <ArrowUpRight weight="bold" />
            </span>
          </div>
        </Link>

        <Link
          data-reveal-item
          href={`/tjanster/${contractor.slug}`}
          className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-xl bg-ink sm:min-h-[280px] lg:col-span-4"
        >
          <Image
            src={contractor.image}
            alt={contractor.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent" />
          <div className="relative p-5 text-ink-foreground sm:p-7">
            <h3 className="font-display text-xl font-bold md:text-2xl">{contractor.title}</h3>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
              Läs mer <ArrowUpRight weight="bold" />
            </span>
          </div>
        </Link>

        <Link
          data-reveal-item
          href="/omraden"
          className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-border bg-secondary p-5 sm:p-7 text-secondary-foreground transition-colors hover:bg-muted lg:col-span-4"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-95"
          >
            <AreaPreview />
          </div>
          <div className="absolute inset-0 hidden lg:block bg-gradient-to-b from-secondary via-secondary/30 to-secondary/10" />
          <div className="absolute inset-x-0 bottom-0 hidden lg:block h-20 bg-gradient-to-t from-secondary to-transparent" />
          <h3 className="relative max-w-sm font-display text-xl font-bold leading-snug md:text-2xl">
            Vi bygger i hela Storstockholm
          </h3>
          <span className="relative inline-flex items-center gap-1.5 text-sm font-semibold">
            Se alla områden <ArrowUpRight weight="bold" className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </Reveal>

      {rest.length > 0 ? (
        <Reveal stagger className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {rest.map((service) => (
            <Link
              key={service.slug}
              data-reveal-item
              href={`/tjanster/${service.slug}`}
              className="group flex items-center overflow-hidden rounded-xl sm:flex-col sm:items-stretch border border-border bg-card transition-colors hover:border-foreground/40"
            >
              <div className="relative w-[28%] shrink-0 self-stretch overflow-hidden sm:aspect-[16/10] sm:w-auto">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 28vw"
                  className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-5">
                <h3 className="font-display text-[clamp(1rem,4.6vw,1.25rem)] leading-tight font-bold tracking-tight wrap-anywhere sm:text-xl">{service.title}</h3>
                <p className="mt-2 hidden flex-1 text-sm sm:block leading-6 text-stone-600">{service.summary}</p>
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand sm:mt-5">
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
