import type { MetadataRoute } from "next";
import { company } from "@/data/company";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${company.displayName} | Byggföretag i Vega och Haninge`,
    short_name: "EA Bygg",
    description:
      "EA Bygg & Detalj AB – renovering, ombyggnad och totalentreprenad i Vega, Haninge och Stockholm söderort.",
    id: "/",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    lang: "sv",
    dir: "ltr",
    categories: ["business", "productivity"],
    background_color: "#ffffff",
    theme_color: "#1a1714",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Begär offert",
        short_name: "Offert",
        description: "Kontakta oss för en kostnadsfri offert",
        url: "/kontakt?source=shortcut",
      },
      {
        name: "Våra tjänster",
        short_name: "Tjänster",
        description: "Se renovering, ombyggnad och totalentreprenad",
        url: "/tjanster?source=shortcut",
      },
    ],
  };
}
