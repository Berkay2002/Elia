import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getRoute } from "@/data/routes";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/tjanster/altan-staket-uteplats");
const service = getService("altan-staket-uteplats");

export const metadata: Metadata = buildMetadata(route);

const scope = [
  "Altan och trädäck på plintar",
  "Staket och grindar i trä",
  "Trappor och räcken",
  "Träslag och ytbehandling för utemiljö",
];

export default function Page() {
  return (
    <ServiceDetail
      service={service}
      title={route.h1}
      scope={scope}
      planning="Visa var du vill ha sittplatsen och hur du brukar gå mellan huset och trädgården. Då kan vi föreslå var altanen ska sluta och var trappor och räcken passar."
      faqHeading="Frågor om altan och staket"
      projectsHeading="Altan och staket vi byggt"
    />
  );
}
