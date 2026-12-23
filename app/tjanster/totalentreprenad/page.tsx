import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getRoute } from "@/data/routes";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster/totalentreprenad");
const service = getService("totalentreprenad");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Projektering och byggmöten",
  "Samordning av hantverkare och leveranser",
  "Ombyggnad av bostäder och kontor",
  "Tillbyggnad och påbyggnad",
  "Nybyggnation och attefallshus",
  "Förbesiktningar och slutbesiktning",
];

export default function Page() {
  return (
    <ServiceDetail
      service={service}
      title={route.h1}
      scope={scope}
      planning="Ta gärna med de ritningar du har. Vi går igenom vad vi ska samordna. Inför byggstart ordnar du eventuellt bygglov och de godkännanden som behövs från styrelsen eller fastighetsägaren."
      faqHeading="Frågor om totalentreprenad"
      projectsHeading="Byggprojekt vi genomfört"
    />
  );
}
