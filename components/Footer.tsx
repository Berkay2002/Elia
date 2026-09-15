import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { areas } from "@/data/areas";
import { company } from "@/data/company";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-6">
        <div>
          <p className="font-display text-xl font-bold">{company.legalName}</p>
          <p className="mt-4 max-w-xs text-sm leading-6 text-ink-muted">
            Byggföretag i Stockholm för renovering, ombyggnad och
            totalentreprenad i hela Storstockholm.
          </p>
          <p className="mt-6 text-sm text-ink-muted">Org.nr {company.orgNumber}</p>
          <Link
            href="/jobb"
            className="mt-4 inline-flex text-sm font-medium text-ink-foreground hover:underline"
          >
            Jobba hos oss
          </Link>
        </div>

        <div>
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
          </ul>
        </div>

        <div>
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
          <ul className="mt-3 flex flex-col gap-2 text-sm text-ink-muted">
            <li><a href={company.phoneHref} className="hover:text-ink-foreground">{company.phone}</a></li>
            <li><a href={company.emailHref} className="hover:text-ink-foreground">{company.email}</a></li>
            <li><a href={company.instagram} className="hover:text-ink-foreground">Instagram</a></li>
            <li className="pt-1"><Link href="/kontakt" className="font-medium text-ink-foreground">Begär offert</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-border pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p className="text-xs text-ink-muted">
            {company.address.street}, {company.address.postalCode} {company.address.locality}
          </p>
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
