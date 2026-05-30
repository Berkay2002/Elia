export type RouteSeo = {
  path: string;
  primaryQuery: string;
  title: string;
  description: string;
  h1: string;
  schema: "HomeAndConstructionBusiness" | "WebPage" | "Service" | "AboutPage" | "ContactPage";
};

export const routeSeo: RouteSeo[] = [
  {
    path: "/",
    primaryQuery: "byggföretag Vega",
    title: "Byggföretag i Stockholm",
    description:
      "EA Bygg & Detalj AB hjälper privatpersoner och företag med renovering, ombyggnad och totalentreprenad i hela Storstockholm.",
    h1: "Byggföretag i Stockholm",
    schema: "HomeAndConstructionBusiness",
  },
  {
    path: "/tjanster",
    primaryQuery: "byggtjänster Haninge",
    title: "Tjänster inom renovering och totalentreprenad",
    description:
      "Se EA Bygg & Detaljs tjänster inom renovering, ombyggnad, snickeri och totalentreprenad. Vi hjälper privatpersoner, föreningar och företag i hela Storstockholm.",
    h1: "Tjänster inom bygg, renovering och entreprenad",
    schema: "WebPage",
  },
  {
    path: "/tjanster/renovering-ombyggnad",
    primaryQuery: "renovering Haninge",
    title: "Renovering och ombyggnad i Stockholm",
    description:
      "EA Bygg & Detalj utför renovering, ombyggnad och snickeriarbeten för privatpersoner, föreningar och företag i hela Storstockholm, med tydlig dialog från start till mål.",
    h1: "Renovering och ombyggnad i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/totalentreprenad",
    primaryQuery: "totalentreprenad Haninge",
    title: "Totalentreprenad i Stockholm",
    description:
      "Med totalentreprenad samordnar EA Bygg & Detalj planering, yrkesgrupper, utförande och kvalitetssäkring för byggprojekt.",
    h1: "Totalentreprenad för byggprojekt i Stockholm",
    schema: "Service",
  },
  {
    path: "/om-oss",
    primaryQuery: "EA Bygg & Detalj AB",
    title: "Om EA Bygg & Detalj AB",
    description:
      "Läs om EA Bygg & Detalj AB, ett byggföretag i Stockholm med fokus på kvalitet, service och trygga byggprojekt i hela Storstockholm.",
    h1: "Om EA Bygg & Detalj AB",
    schema: "AboutPage",
  },
  {
    path: "/kontakt",
    primaryQuery: "kontakta byggfirma Haninge",
    title: "Kontakta EA Bygg & Detalj",
    description:
      "Kontakta EA Bygg & Detalj AB för offert eller rådgivning inför renovering, ombyggnad eller totalentreprenad i hela Storstockholm. Svar normalt inom ett dygn på vardagar.",
    h1: "Kontakta EA Bygg & Detalj",
    schema: "ContactPage",
  },
];

export function getRoute(path: RouteSeo["path"]) {
  const route = routeSeo.find((item) => item.path === path);
  if (!route) {
    throw new Error(`Missing route SEO entry: ${path}`);
  }
  return route;
}
