import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  EnvelopeSimple,
  MapPin,
  Phone,
} from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";
import { buildRecruitmentMetadata } from "@/lib/seo";

const path = "/jobb/snickare-stockholm";
const title = "Snickare sökes i Stockholm";
const description =
  "EA Bygg & Detalj söker en ansvarsfull och självgående snickare för bygg- och renoveringsprojekt i Storstockholm. Hör av dig och berätta om dig.";
export const metadata: Metadata = buildRecruitmentMetadata({
  path,
  title,
  description,
  image: {
    url: company.assets.construction,
    alt: "EA Bygg & Detalj söker snickare till byggprojekt i Storstockholm",
  },
});

const applicationHref = `${company.emailHref}?subject=${encodeURIComponent(
  "Ansökan – snickare",
)}`;

const qualities = [
  {
    title: "Ansvarsfull",
    body: "Du tar ansvar för ditt arbete och för det vi lämnar efter oss hos kunden.",
  },
  {
    title: "Självgående",
    body: "Du kan driva dina uppgifter framåt och säger till när något behöver lösas tillsammans.",
  },
  {
    title: "Kvalitetsmedveten",
    body: "Du vet att ett väl utfört jobb sitter lika mycket i detaljerna som i helheten.",
  },
] as const;

export default function CarpenterJobPage() {
  return (
    <main>
      <article>
        <header className="bg-ink text-ink-foreground">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 md:px-6 lg:min-h-[700px] lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch lg:gap-16 lg:py-12">
            <div className="flex min-w-0 max-w-2xl flex-col justify-center">
              <Link
                href="/jobb"
                className="mb-10 inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink-muted transition-colors hover:text-ink-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <ArrowLeft weight="bold" />
                Alla lediga jobb
              </Link>
              <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Snickare sökes i Stockholm
              </p>
              <h1 className="font-display text-[clamp(3.25rem,7vw,6rem)] font-bold leading-[0.9] tracking-tight">
                Bygg
                <br />
                framtiden
                <br />
                <span className="text-ink-muted">med oss.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-ink-muted sm:text-xl">
                EA Bygg & Detalj söker en ansvarsfull och självgående snickare
                som vill skapa hållbara resultat i våra bygg- och
                renoveringsprojekt i Storstockholm.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="h-12 rounded-xl px-7 text-base"
                >
                  <a href={applicationHref}>
                    Hör av dig idag
                    <ArrowRight weight="bold" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-xl border border-ink-border bg-transparent px-7 text-base text-ink-foreground hover:bg-white/10"
                >
                  <Link href="/om-oss">Lär känna oss</Link>
                </Button>
              </div>

              <p className="mt-14 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Ansvarsfull · Självgående · Kvalitet
              </p>
            </div>

            <div className="relative min-w-0 lg:h-full">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-ink-border sm:aspect-[5/4] lg:aspect-auto lg:h-full">
                <Image
                  src={company.assets.construction}
                  alt="Fasadrenovering med byggställning i Storstockholm"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                <div className="absolute left-5 top-5 rounded-xl border border-ink-border bg-ink/75 px-4 py-2 text-xs font-medium text-ink-foreground backdrop-blur sm:left-8 sm:top-8">
                  Vi söker dig
                </div>
                <div className="absolute inset-x-5 bottom-8 border-t border-white/25 pt-6 text-ink-foreground sm:inset-x-8 sm:bottom-10">
                  <p className="max-w-md font-display text-3xl font-bold leading-tight sm:text-4xl">
                    Bra hantverk märks. Bra lagarbete känns.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm text-ink-muted">
                    <MapPin weight="fill" />
                    Projekt i Storstockholm
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="qualities-heading">
          <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Det här söker vi
            </p>
            <h2 id="qualities-heading" className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Egenskaper som gör skillnad
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {qualities.map((quality, index) => (
                <div
                  key={quality.title}
                  className="rounded-2xl border border-border bg-card p-6 md:p-7"
                >
                  <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                  <h3 className="mt-5 font-display text-2xl font-bold">{quality.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{quality.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:px-6 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                Rollen
              </p>
              <h2 className="mt-5 max-w-xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Snickare till bygg- och renoveringsprojekt i Storstockholm
              </h2>
            </div>
            <div className="max-w-2xl text-lg leading-8 text-ink-muted">
              <p>
                Vi söker dig som trivs med eget ansvar och vill vara med och
                leverera ett genomtänkt resultat till kunden. Arbetet finns i
                våra projekt inom renovering, ombyggnad och byggservice runt om
                i Storstockholm.
              </p>
              <p className="mt-6">
                Hos EA Bygg & Detalj ska det vara tydligt vad som ska göras och
                lätt att prata med varandra när förutsättningarna ändras. Du
                behöver kunna arbeta självständigt, men du ska inte behöva lösa
                allt ensam.
              </p>
              <dl className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-ink-border bg-white/[0.03] p-5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    Projektområde
                  </dt>
                  <dd className="mt-2 font-semibold text-ink-foreground">Storstockholm</dd>
                </div>
                <div className="rounded-xl border border-ink-border bg-white/[0.03] p-5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    Inriktning
                  </dt>
                  <dd className="mt-2 font-semibold text-ink-foreground">
                    Bygg och renovering
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 md:px-6">
          <div className="mx-auto grid max-w-7xl gap-10 rounded-3xl bg-brand px-6 py-14 text-brand-foreground md:px-14 md:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-foreground/60">
                Så söker du
              </p>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Berätta kort om dig själv.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-brand-foreground/75">
                Mejla oss några rader om din erfarenhet och vilka typer av
                byggprojekt du har arbetat med. Bifoga gärna CV eller exempel
                på tidigare arbeten om du har det till hands.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="h-12 rounded-xl px-7 text-base"
              >
                <a href={applicationHref}>
                  <EnvelopeSimple weight="fill" />
                  Skicka intresseanmälan
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="h-12 rounded-xl border border-brand-foreground/35 bg-transparent px-7 text-base text-brand-foreground hover:bg-brand-foreground/10"
              >
                <a href={company.phoneHref}>
                  <Phone weight="fill" />
                  {company.phone}
                </a>
              </Button>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
