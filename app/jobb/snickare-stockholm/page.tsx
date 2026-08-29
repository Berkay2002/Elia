import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  EnvelopeSimple,
  MapPin,
  Phone,
} from "@phosphor-icons/react/ssr";
import { company } from "@/data/company";
import { buildCanonical } from "@/lib/seo";

const path = "/jobb/snickare-stockholm";
const title = "Snickare sökes i Stockholm";
const description =
  "EA Bygg & Detalj söker en ansvarsfull och självgående snickare för bygg- och renoveringsprojekt i Storstockholm. Hör av dig och berätta om dig.";
const isVercelPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: buildCanonical(path) },
  robots: isVercelPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: buildCanonical(path),
    siteName: company.displayName,
    locale: "sv_SE",
    type: "website",
    images: [
      {
        url: company.assets.construction,
        alt: "EA Bygg & Detalj söker snickare till byggprojekt i Storstockholm",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [company.assets.construction],
  },
};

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

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-12 items-center justify-center rounded-xl bg-[#e8f5fc]">
        <Image
          src={company.assets.smallLogo}
          alt=""
          width={46}
          height={34}
          className="h-auto w-10"
        />
      </span>
      <span className="text-sm font-semibold tracking-tight text-[#111719]">
        {company.displayName}
      </span>
    </div>
  );
}

export default function CarpenterJobPage() {
  return (
    <main>
      <article className="overflow-hidden bg-[#f2f5f4] text-[#101718]">
        <header className="mx-auto grid min-h-[760px] max-w-[1440px] lg:grid-cols-[1.02fr_0.98fr]">
          <div className="flex flex-col justify-between px-5 py-12 sm:px-10 lg:px-16 lg:py-16 xl:px-24">
            <BrandMark />

            <div className="my-16 max-w-2xl lg:my-24">
              <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0877bd]">
                Snickare sökes i Stockholm
              </p>
              <h1 className="font-display text-[clamp(3.7rem,8vw,7.5rem)] font-extrabold leading-[0.84] tracking-[-0.06em]">
                Bygg
                <br />
                framtiden
                <br />
                <span className="text-[#0877bd]">med oss.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-[#425052] sm:text-xl">
                EA Bygg & Detalj söker en ansvarsfull och självgående snickare
                som vill skapa hållbara resultat i våra bygg- och
                renoveringsprojekt i Storstockholm.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={applicationHref}
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#0877bd] px-7 font-semibold text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877bd]"
                >
                  Hör av dig idag
                  <ArrowRight weight="bold" />
                </a>
                <Link
                  href="/om-oss"
                  className="inline-flex h-13 items-center justify-center rounded-full border border-[#b9c2c2] px-7 font-semibold transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101718]"
                >
                  Lär känna oss
                </Link>
              </div>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7a8585]">
              Ansvarsfull · Självgående · Kvalitet
            </p>
          </div>

          <div className="relative min-h-[620px] overflow-hidden bg-[#111719] lg:min-h-full">
            <Image
              src={company.assets.construction}
              alt="Fasadrenovering med byggställning i Storstockholm"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1415]/90 via-[#0d1415]/15 to-transparent" />
            <div className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/15 px-4 py-2 text-xs font-medium text-white backdrop-blur sm:left-8 sm:top-8">
              Vi söker dig
            </div>
            <div className="absolute inset-x-5 bottom-8 border-t border-white/35 pt-6 text-white sm:inset-x-8 sm:bottom-10">
              <p className="max-w-md font-display text-3xl font-bold leading-tight sm:text-4xl">
                Bra hantverk märks. Bra lagarbete känns.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm text-white/75">
                <MapPin weight="fill" />
                Projekt i Storstockholm
              </div>
            </div>
          </div>
        </header>

        <section className="border-y border-black/10 bg-white" aria-labelledby="qualities-heading">
          <h2 id="qualities-heading" className="sr-only">
            Egenskaper vi söker hos dig som snickare
          </h2>
          <div className="mx-auto grid max-w-7xl md:grid-cols-3">
            {qualities.map((quality, index) => (
              <div
                key={quality.title}
                className="border-black/10 px-6 py-10 md:border-r md:px-10 last:md:border-r-0"
              >
                <span className="font-mono text-xs text-[#0877bd]">0{index + 1}</span>
                <h3 className="mt-6 font-display text-2xl font-bold">{quality.title}</h3>
                <p className="mt-3 leading-7 text-[#5e6869]">{quality.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#111719] text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12 lg:py-24">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#35aaf1]">
                Rollen
              </p>
              <h2 className="mt-5 max-w-xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Snickare till bygg- och renoveringsprojekt i Storstockholm
              </h2>
            </div>
            <div className="max-w-2xl text-lg leading-8 text-white/70">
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
              <dl className="mt-10 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Projektområde
                  </dt>
                  <dd className="mt-2 font-semibold text-white">Storstockholm</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Inriktning
                  </dt>
                  <dd className="mt-2 font-semibold text-white">
                    Bygg och renovering
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="bg-[#e8f5fc]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12 lg:py-24">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0877bd]">
                Så söker du
              </p>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Berätta kort om dig själv.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#506063]">
                Mejla oss några rader om din erfarenhet och vilka typer av
                byggprojekt du har arbetat med. Bifoga gärna CV eller exempel
                på tidigare arbeten om du har det till hands.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={applicationHref}
                className="inline-flex h-13 items-center justify-center gap-2 bg-[#0877bd] px-7 font-semibold text-white transition-colors hover:bg-[#056397] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877bd]"
              >
                <EnvelopeSimple weight="fill" />
                Skicka intresseanmälan
              </a>
              <a
                href={company.phoneHref}
                className="inline-flex h-13 items-center justify-center gap-2 border border-[#9eb8c5] px-7 font-semibold transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101718]"
              >
                <Phone weight="fill" />
                {company.phone}
              </a>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
