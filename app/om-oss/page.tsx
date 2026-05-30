import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/data/company";
import { getRoute } from "@/data/routes";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/om-oss");

export const metadata: Metadata = buildMetadata(route);

const values = [
  {
    title: "Hantverk",
    body: "Vi tar oss tid att göra rätt från början, med fackmässigt utförande och hållbara material i varje projekt.",
  },
  {
    title: "Trygghet",
    body: "Fast pris, tydlig tidsplan och dokumentation. Du vet vad som händer och vad det kostar genom hela bygget.",
  },
  {
    title: "Lokal närvaro",
    body: "Med bas i Vega är vi snabbt på plats i Haninge och söderort, både vid planering och under projektet.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Om oss", path: "/om-oss" },
        ]}
        title={route.h1}
        lead="Ett lokalt byggföretag i Vega med fokus på tydlig dialog, noggrant utförande och trygga projekt."
      />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-6">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={company.assets.about} alt="Husfasad efter byggarbete" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Byggarbete med lokal närvaro</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            {company.legalName} hjälper privatpersoner, föreningar och företag med
            byggprojekt där tillit, tillgänglighet och kvalitet väger tungt. Den
            lokala basen i Vega gör Haninge och Stockholm söderort till naturliga
            arbetsområden.
          </p>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Våtrum utförs enligt branschreglerna BBV och GVK, och vid
            totalentreprenad tar vi helhetsansvar från projektering och bygglov till
            slutbesiktning.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold">{value.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{value.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-border bg-card p-6">
          <p className="text-sm font-semibold">Områden vi arbetar i</p>
          <p className="mt-2 text-sm text-muted-foreground">{company.serviceAreas.join(", ")}.</p>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
