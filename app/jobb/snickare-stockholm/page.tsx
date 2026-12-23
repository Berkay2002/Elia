import type { Metadata } from "next";
import Image from "next/image";
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/data/company";
import { buildRecruitmentMetadata } from "@/lib/seo";

const path = "/jobb/snickare-stockholm";
const title = "Snickare sökes i Stockholm";
const description =
  "EA Bygg & Detalj söker en snickare för renoveringar, kontorsanpassningar och altanbyggen i Storstockholm. Läs om jobbet och ansök via mejl.";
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
    body: "Du håller ordning på arbetsplatsen och lämnar den i gott skick, även när kunden bor eller arbetar kvar.",
  },
  {
    title: "Självgående",
    body: "Du planerar ditt arbete och stämmer av med kollegor och kund när något behöver ändras.",
  },
  {
    title: "Noggrann",
    body: "Du kontrollerar måtten innan du kapar och ser till att skarvar, lister och övergångar passar ihop.",
  },
] as const;

export default function CarpenterJobPage() {
  return (
    <main>
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Lediga jobb", path: "/jobb" },
          { name: "Snickare", path },
        ]}
        title={title}
        lead="Vi söker dig som vill arbeta med allt från köksmontage och altanbyggen till ombyggnad av lägenheter och kontor. Du har kontakt med kunden och samarbetar med andra hantverkare."
        visual={
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src="/images/projects/tillbyggnad-ingaro/05.jpg" alt="Trästomme under arbete vid en tillbyggnad på Ingarö" fill priority sizes="(min-width:1024px) 46vw, 90vw" className="object-cover" />
          </div>
        }
      >
        <p className="mt-5 flex items-center gap-2 text-sm"><MapPin size={18} />Storstockholm · Bygg och renovering</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a className="action-link" href={applicationHref}><EnvelopeSimple />Ansök via mejl</a>
          <a className="text-link" href={company.phoneHref}><Phone />{company.phone}</a>
        </div>
      </PageHeader>
      <div className="site-width section-pad grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-[7vw]">
        <section>
          <h2 className="section-title">Det här söker vi</h2>
          <ul className="mt-7 divide-y divide-stone-200">
            {qualities.map((quality) => (
              <li key={quality.title} className="py-5 first:pt-0">
                <h3 className="font-display text-xl font-bold tracking-tight">{quality.title}</h3>
                <p className="mt-2 leading-relaxed text-stone-700">{quality.body}</p>
              </li>
            ))}
          </ul>
        </section>
        <aside id="ansokan" className="scroll-mt-28 rounded-2xl bg-[#1d302d] p-7 text-white sm:p-10">
          <h2 className="font-display text-3xl font-bold tracking-tight">Så söker du</h2>
          <p className="mt-4 leading-relaxed">Mejla några rader om ett jobb du har gjort och vad du ansvarade för. Bifoga gärna ditt cv eller bilder på tidigare arbeten.</p>
          <a className="text-link mt-5" href={applicationHref}><EnvelopeSimple />{company.email}</a>
        </aside>
      </div>
    </main>
  );
}
