import Image from "next/image";
import { CookieSettings } from "@/components/CookieSettings";
import Link from "next/link";
import { QuoteLink } from "@/components/QuoteLink";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { areas } from "@/data/areas";
import { company } from "@/data/company";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="site-width grid gap-5 py-8 sm:gap-10 sm:py-14 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1.2fr_0.85fr]">
        <div>
          <p className="font-display text-xl font-bold">{company.legalName}</p>
          <p className="mt-4 max-w-xs text-sm leading-6 text-ink-muted">
            Vi bygger om och renoverar åt privatpersoner, bostadsrättsföreningar och företag i Storstockholm.
          </p>
          <p className="mt-6 text-sm text-ink-muted">Org.nr {company.orgNumber}</p>
          <Link
            href="/jobb"
            className="mt-1 inline-flex min-h-11 items-center text-sm sm:mt-4 sm:min-h-0 font-medium text-ink-foreground hover:underline"
          >
            Jobba hos oss
          </Link>
        </div>

        <nav aria-label="Genvägar" className="grid grid-cols-2 gap-x-6 border-y border-ink-border py-2 sm:hidden">
          {[
            ["/tjanster", "Tjänster"],
            ["/projekt", "Projekt"],
            ["/omraden", "Områden"],
            ["/om-oss", "Om oss"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="flex min-h-11 items-center justify-between text-sm font-medium">
              {label} <ArrowUpRight className="size-4 text-ink-muted" />
            </Link>
          ))}
        </nav>

        <div className="hidden sm:block">
          <p className="text-sm font-semibold">Tjänster</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-ink-muted">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/tjanster/${service.slug}`} className="hover:text-ink-foreground">
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/projekt" className="hover:text-ink-foreground">Projekt</Link>
            </li>
            <li>
              <Link href="/om-oss" className="hover:text-ink-foreground">Om oss</Link>
            </li>
            <li>
              <Link href="/guider" className="hover:text-ink-foreground">Guider</Link>
            </li>
          </ul>
        </div>

        <div className="hidden sm:block">
          <p className="text-sm font-semibold">Områden</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-ink-muted">
            {areas.map((area) => (
              <li key={area.slug}>
                <Link href={`/omraden/${area.slug}`} className="hover:text-ink-foreground">
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Kontakt</p>
          <ul className="mt-1 flex flex-col text-sm text-ink-muted sm:mt-3 sm:gap-2 max-sm:[&_a]:flex max-sm:[&_a]:min-h-11 max-sm:[&_a]:items-center">
            <li><a href={company.phoneHref} className="hover:text-ink-foreground">{company.phone}</a></li>
            <li><a href={company.emailHref} className="hover:text-ink-foreground">{company.email}</a></li>
            <li><a href={company.instagram} className="hover:text-ink-foreground">Instagram</a></li>
            <li className="pt-1"><QuoteLink className="font-medium text-ink-foreground">Begär offert</QuoteLink></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-border pb-[env(safe-area-inset-bottom)]">
        <div className="site-width flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            {company.address.street}, {company.address.postalCode} {company.address.locality}
          </p>
          <div className="flex flex-wrap items-center gap-x-5">
            <Link href="/integritetspolicy" className="inline-flex min-h-11 items-center text-sm text-ink-muted underline underline-offset-4 hover:text-white">
              Integritetspolicy
            </Link>
            <CookieSettings />
          </div>
          <a
            href={company.certificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 text-ink-muted transition-colors hover:text-ink-foreground"
          >
            <Image
              src={company.assets.certification}
              alt="Certifierad Kvalitetspartner 2026"
              width={140}
              height={76}
              className="h-auto w-[72px]"
            />
            <span className="inline-flex items-center gap-1 text-xs">
              Verifierad Kvalitetspartner
              <ArrowUpRight weight="bold" className="size-3" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
