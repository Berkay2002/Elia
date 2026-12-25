import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { AreaLinks } from "@/components/AreaLinks";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { ProcessStory } from "@/components/ProcessStory";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { HomeReviews } from "@/components/HomeReviews";
import { TrustBand } from "@/components/TrustBand";
import { routeSeo } from "@/data/routes";
import { buildMetadata } from "@/lib/seo";

const route = routeSeo.find((item) => item.path === "/")!;

export const metadata: Metadata = buildMetadata(route);

const homeFaq = [
  {
    question: "Var i Stockholm arbetar ni?",
    answer:
      "Vi arbetar i hela Storstockholm, framför allt i Söderort och Haninge. Ange orten när du hör av dig så kan vi planera ett besök.",
  },
  {
    question: "Vad behöver ni veta för att kunna ge ett pris?",
    answer:
      "Berätta vad du vill ändra, ungefär hur stor ytan är och vilka material du funderar på. Bifoga gärna bilder. Om vi behöver se platsen bokar vi ett kostnadsfritt besök.",
  },
  {
    question: "När får jag svar på min förfrågan?",
    answer:
      "Vi hör normalt av oss inom ett dygn på vardagar. Då stämmer vi av vad som återstår att ta reda på innan vi kan lämna en offert.",
  },
  {
    question: "Vad innebär totalentreprenad?",
    answer:
      "Du har en kontaktperson hos oss. Vi ansvarar för projektering och utförande, samordnar hantverkarna och följer upp bygget fram till slutbesiktningen. Du ordnar eventuellt bygglov.",
  },
];

export default function HomePage() {
  return (
    <main>
      <Hero title={route.h1} />
      <TrustBand />
      <ServiceShowcase />
      <ProjectShowcase />
      <ProcessStory />
      <HomeReviews />
      <AreaLinks map />
      <Faq items={homeFaq} />
      <CtaBand />
    </main>
  );
}
