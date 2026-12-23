import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getRoute } from "@/data/routes";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster/badrumsrenovering");
const service = getService("badrumsrenovering");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Tätskikt på väggar och golv",
  "Kakel, klinker och golvvärme",
  "Badrumsinredning och förvaring",
  "Ändrad planlösning i badrummet",
];

export default function Page() {
  return (
    <ServiceDetail
      service={service}
      title={route.h1}
      scope={scope}
      planning="Visa gärna var du vill ha dusch, handfat och förvaring. Vi tittar på hur rör och avlopp ligger i dag och vad som behöver flyttas."
      faqHeading="Frågor om badrumsrenovering"
      projectsHeading="Badrumsprojekt vi genomfört"
    />
  );
}
