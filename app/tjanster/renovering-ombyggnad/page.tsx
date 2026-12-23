import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getRoute } from "@/data/routes";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster/renovering-ombyggnad");
const service = getService("renovering-ombyggnad");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Lägenhetsrenovering, kök och badrum",
  "Kontorsanpassning och ändrad planlösning",
  "Stambyte",
  "Ytskikt, golv och målning",
  "Platsbyggd förvaring och andra snickerier",
];

export default function Page() {
  return (
    <ServiceDetail
      service={service}
      title={route.h1}
      scope={scope}
      planning="Visa oss vad som fungerar i dag och vad du vill ändra. Om bostaden eller kontoret ska användas under arbetet går vi igenom vilka rum som behöver bli klara först."
      faqHeading="Frågor om renovering"
      projectsHeading="Renoveringsprojekt vi genomfört"
    />
  );
}
