import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getRoute } from "@/data/routes";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster/takrenovering");
const service = getService("takrenovering");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Omläggning av tak med tegelpannor",
  "Ny läkt och underlagspapp",
  "Takkupor och takfönster",
  "Tak på tillbyggnader",
];

export default function Page() {
  return (
    <ServiceDetail
      service={service}
      title={route.h1}
      scope={scope}
      planning="Berätta ungefär hur gammalt taket är och om det har läckt någon gång. Bilder på taket från marken och på undersidan inne på vinden hjälper oss. På plats går vi igenom hur ställning och material får plats runt huset."
      faqHeading="Frågor om takrenovering"
      projectsHeading="Tak vi renoverat"
    />
  );
}
