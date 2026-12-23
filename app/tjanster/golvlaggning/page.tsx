import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getRoute } from "@/data/routes";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster/golvlaggning");
const service = getService("golvlaggning");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Parkett, laminat och klinker",
  "Justering och spackling av underlag",
  "Golvsocklar och övergångslister",
  "Borttagning av gamla golv",
];

export default function Page() {
  return (
    <ServiceDetail
      service={service}
      title={route.h1}
      scope={scope}
      planning="Visa vilka rum som ska få nytt golv och var det ska möta ett golv som blir kvar. Har du valt ett material får du gärna visa ett prov."
      faqHeading="Frågor om golvläggning"
      projectsHeading="Golvprojekt vi genomfört"
    />
  );
}
