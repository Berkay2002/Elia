import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getRoute } from "@/data/routes";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster/tillbyggnad");
const service = getService("tillbyggnad");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Fler rum på villa och fritidshus",
  "Uterum",
  "Grund, stomme, tak och fasad",
  "Öppningen mellan huset och den nya delen",
  "Golv och ytskikt i de nya rummen",
  "Attefallshus",
];

export default function Page() {
  return (
    <ServiceDetail
      service={service}
      title={route.h1}
      scope={scope}
      planning="Ta gärna med ritningar på huset. Vi går igenom hur stort du vill bygga, var öppningen ska sitta och hur golven ska mötas. Vi tittar också på marken och på avståndet till tomtgränsen."
      faqHeading="Frågor om tillbyggnad"
      projectsHeading="Tillbyggnad vi genomfört"
    />
  );
}
