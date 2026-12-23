import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getRoute } from "@/data/routes";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster/koksrenovering");
const service = getService("koksrenovering");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Nya köksskåp och inredning",
  "Bänkskiva, stänkskydd och golv",
  "Samordnat el- och VVS-arbete",
  "Ändrad planlösning och öppning mot vardagsrum",
];

export default function Page() {
  return (
    <ServiceDetail
      service={service}
      title={route.h1}
      scope={scope}
      planning="Vad saknar du när du lagar mat? Visa var du vill ha mer arbetsyta eller förvaring. Har du redan en köksritning kan vi utgå från den."
      faqHeading="Frågor om köksrenovering"
      projectsHeading="Köksprojekt vi genomfört"
    />
  );
}
