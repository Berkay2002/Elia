import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { AreaLinks } from "@/components/AreaLinks";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { ProcessStory } from "@/components/ProcessStory";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { Testimonials } from "@/components/Testimonials";
import { TrustBand } from "@/components/TrustBand";
import { company } from "@/data/company";
import { routeSeo } from "@/data/routes";
import { buildMetadata } from "@/lib/seo";

const route = routeSeo.find((item) => item.path === "/")!;

export const metadata: Metadata = buildMetadata(route);

const homeFaq = [
  {
    question: "Vilka områden arbetar EA Bygg & Detalj i?",
    answer:
      "Vi utgår från Stockholm och arbetar i hela Söderort och Haninge kommun, bland annat i Vega, Handen, Jordbro, Brandbergen, Västerhaninge och Tungelsta.",
  },
  {
    question: "Vad kostar en renovering?",
    answer:
      "Priset beror på projektets omfattning och materialval. Du får alltid en kostnadsfri offert efter ett platsbesök.",
  },
  {
    question: "Hur snabbt återkommer ni med en offert?",
    answer:
      "Vi gör oftast ett platsbesök inom några dagar och återkommer därefter med en tydlig offert och tidsplan.",
  },
  {
    question: "Vad innebär totalentreprenad?",
    answer:
      "Vid totalentreprenad har du bara en kontakt genom hela projektet. Vi samordnar yrkesgrupperna och ansvarar för planering, projektering, utförande och kvalitetssäkring från första idé till färdigt resultat.",
  },
];

export default function HomePage() {
  return (
    <main>
      <Hero
        eyebrow="Bygg och renoveringar i Stockholm"
        title={route.h1}
        body="Renovering, ombyggnad och totalentreprenad med tydlig tidsplan och hantverk som håller."
        image={company.assets.hero}
        imageAlt="Renoverat vardagsrum med ljusa ytor och trädetaljer"
      />
      <TrustBand />
      <ServiceShowcase />
      <ProcessStory />
      <Testimonials />
      <AreaLinks />
      <Faq items={homeFaq} />
      <CtaBand />
    </main>
  );
}
