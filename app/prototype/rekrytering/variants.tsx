import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  EnvelopeSimple,
  Hammer,
  MapPin,
  Phone,
} from "@phosphor-icons/react/ssr";
import { company } from "@/data/company";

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

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex size-12 items-center justify-center rounded-xl ${
          inverse ? "bg-white" : "bg-[#e8f5fc]"
        }`}
      >
        <Image
          src={company.assets.smallLogo}
          alt=""
          width={46}
          height={34}
          className="h-auto w-10"
        />
      </span>
      <span
        className={`text-sm font-semibold tracking-tight ${
          inverse ? "text-white" : "text-[#111719]"
        }`}
      >
        {company.displayName}
      </span>
    </div>
  );
}

export function VariantA() {
  return (
    <article className="overflow-hidden bg-[#f2f5f4] text-[#101718]">
      <section className="mx-auto grid min-h-[760px] max-w-[1440px] lg:grid-cols-[1.02fr_0.98fr]">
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
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#0877bd] px-7 font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Hör av dig idag
                <ArrowRight weight="bold" />
              </a>
              <Link
                href="/om-oss"
                className="inline-flex h-13 items-center justify-center rounded-full border border-[#b9c2c2] px-7 font-semibold transition-colors hover:bg-white"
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
            alt="Byggprojekt med fasadrenovering och byggställning"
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
      </section>

      <section className="border-y border-black/10 bg-white">
        <div className="mx-auto grid max-w-7xl md:grid-cols-3">
          {qualities.map((quality, index) => (
            <div
              key={quality.title}
              className="border-black/10 px-6 py-10 md:border-r md:px-10 last:md:border-r-0"
            >
              <span className="font-mono text-xs text-[#0877bd]">0{index + 1}</span>
              <h2 className="mt-6 font-display text-2xl font-bold">{quality.title}</h2>
              <p className="mt-3 leading-7 text-[#5e6869]">{quality.body}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

export function VariantB() {
  return (
    <article className="bg-white text-[#182022]">
      <header className="border-b border-[#dce2e1] bg-[#f7f8f7]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <BrandMark />
            <span className="rounded-full border border-[#badcf0] bg-[#edf8fe] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#086da9]">
              Ledigt jobb
            </span>
          </div>
          <div className="mt-16 max-w-4xl">
            <p className="text-sm font-semibold text-[#0877bd]">
              Lediga jobb / Snickare / Stockholm
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.8rem,7vw,6rem)] font-bold leading-[0.96] tracking-[-0.045em]">
              Snickare till
              <br />
              EA Bygg & Detalj
            </h1>
            <p className="mt-7 max-w-3xl text-xl leading-8 text-[#596466] sm:text-2xl sm:leading-9">
              För dig som arbetar självständigt, tar ansvar och vill lämna
              kvalitet efter dig i varje byggprojekt.
            </p>
          </div>
        </div>
      </header>

      <div className="border-b border-[#dce2e1]">
        <dl className="mx-auto grid max-w-6xl divide-y divide-[#dce2e1] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          {[
            ["Roll", "Snickare"],
            ["Projektområde", "Storstockholm"],
            ["Kontakt", "Direkt med EA Bygg"],
          ].map(([term, detail]) => (
            <div key={term} className="py-6 sm:px-7 first:sm:pl-0">
              <dt className="font-mono text-[10px] uppercase tracking-[0.17em] text-[#859092]">
                {term}
              </dt>
              <dd className="mt-2 font-semibold">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:py-24">
        <div className="max-w-2xl">
          <section>
            <p className="font-mono text-[11px] uppercase tracking-[0.17em] text-[#0877bd]">
              Om rollen
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Snickeri och byggarbete där detaljerna räknas
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#596466]">
              Som snickare hos EA Bygg & Detalj blir du en del av våra projekt
              inom renovering, ombyggnad och byggservice i Storstockholm. Vi
              söker dig som kan ta ansvar för dina arbetsuppgifter och som
              arbetar med samma omsorg i det synliga som i det som byggs in.
            </p>
          </section>

          <section className="mt-14 border-t border-[#dce2e1] pt-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.17em] text-[#0877bd]">
              Vi tror att du
            </p>
            <div className="mt-7 space-y-7">
              {qualities.map((quality) => (
                <div key={quality.title} className="grid grid-cols-[2rem_1fr] gap-4">
                  <CheckCircle className="mt-0.5 size-6 text-[#0877bd]" weight="fill" />
                  <div>
                    <h3 className="font-display text-xl font-bold">{quality.title}</h3>
                    <p className="mt-2 leading-7 text-[#667173]">{quality.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14 border-t border-[#dce2e1] pt-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.17em] text-[#0877bd]">
              Så söker du jobbet
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">
              Börja med några rader om dig
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#596466]">
              Mejla oss och berätta kort om din erfarenhet och vilken typ av
              byggprojekt du har arbetat med. Bifoga gärna CV eller exempel på
              tidigare arbeten om du har det till hands.
            </p>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border-2 border-[#182022] bg-[#f7f8f7] p-7 shadow-[8px_8px_0_#0877bd]">
            <Hammer className="size-9 text-[#0877bd]" weight="fill" />
            <h2 className="mt-6 font-display text-2xl font-bold">Intresserad?</h2>
            <p className="mt-3 leading-7 text-[#5e696b]">
              Ta första kontakten direkt med oss. En enkel presentation räcker
              för att starta samtalet.
            </p>
            <a
              href={applicationHref}
              className="mt-7 flex h-12 items-center justify-center gap-2 bg-[#0877bd] px-5 font-semibold text-white transition-colors hover:bg-[#056397]"
            >
              Skicka intresseanmälan
              <ArrowRight weight="bold" />
            </a>
            <div className="mt-7 space-y-3 border-t border-[#d4dbda] pt-6 text-sm">
              <a href={company.emailHref} className="flex items-center gap-3 hover:text-[#0877bd]">
                <EnvelopeSimple className="size-5 text-[#0877bd]" weight="fill" />
                {company.email}
              </a>
              <a href={company.phoneHref} className="flex items-center gap-3 hover:text-[#0877bd]">
                <Phone className="size-5 text-[#0877bd]" weight="fill" />
                {company.phone}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}

export function VariantC() {
  return (
    <article className="overflow-hidden bg-[#111719] text-white">
      <section className="relative min-h-[830px]">
        <div className="absolute inset-0">
          <Image
            src={company.assets.construction}
            alt="Pågående byggprojekt i Storstockholm"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#111719_0%,rgba(17,23,25,.93)_48%,rgba(17,23,25,.5)_100%)]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </div>

        <div className="relative mx-auto flex min-h-[830px] max-w-7xl flex-col px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="flex items-center justify-between gap-6">
            <BrandMark inverse />
            <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 sm:block">
              EA / Rekrytering 2026
            </p>
          </div>

          <div className="my-auto py-20">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#35aaf1]">
              Vi söker en snickare
            </p>
            <h1 className="mt-7 max-w-5xl font-display text-[clamp(3.3rem,10vw,8.8rem)] font-extrabold uppercase leading-[0.78] tracking-[-0.065em]">
              Ansvar.
              <br />
              Driv.
              <br />
              <span className="text-[#1496e3]">Kvalitet.</span>
            </h1>
            <div className="mt-11 grid max-w-4xl gap-8 border-t border-white/25 pt-7 md:grid-cols-[1fr_auto] md:items-end">
              <p className="max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
                Kan du ditt hantverk och gillar att se ett jobb bli ordentligt
                gjort? Kom och bygg framtiden tillsammans med EA Bygg & Detalj.
              </p>
              <a
                href={applicationHref}
                className="inline-flex h-14 items-center justify-center gap-3 bg-[#1496e3] px-7 font-bold text-white transition-colors hover:bg-[#35aaf1]"
              >
                Hör av dig
                <ArrowRight weight="bold" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[10px] uppercase tracking-[0.17em] text-white/45">
            <span>Renovering</span>
            <span>Ombyggnad</span>
            <span>Totalentreprenad</span>
            <span>Storstockholm</span>
          </div>
        </div>
      </section>

      <section className="bg-[#1496e3] text-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border-white/25 p-7 sm:p-12 lg:border-r lg:p-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/65">
              Vad vi värdesätter
            </p>
            <h2 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Detaljerna är inte det sista vi tänker på.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/75">
              De finns med från första måttet till sista genomgången.
            </p>
          </div>
          <div className="divide-y divide-white/25">
            {qualities.map((quality, index) => (
              <div
                key={quality.title}
                className="grid gap-4 p-7 sm:grid-cols-[4rem_1fr] sm:p-10 lg:p-12"
              >
                <span className="font-mono text-sm text-white/55">0{index + 1}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold">{quality.title}</h3>
                  <p className="mt-2 max-w-lg leading-7 text-white/75">{quality.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-24">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#35aaf1]">
            Nästa steg
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
            Låt oss ta ett första snack.
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={applicationHref}
            className="inline-flex h-13 items-center justify-center gap-2 border border-white bg-white px-7 font-semibold text-[#111719] transition-colors hover:bg-transparent hover:text-white"
          >
            <EnvelopeSimple weight="fill" />
            {company.email}
          </a>
          <a
            href={company.phoneHref}
            className="inline-flex h-13 items-center justify-center gap-2 border border-white/25 px-7 font-semibold transition-colors hover:border-white"
          >
            <Phone weight="fill" />
            {company.phone}
          </a>
        </div>
      </section>
    </article>
  );
}
