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
    path: "/tjanster/badrumsrenovering",
    primaryQuery: "badrumsrenovering Stockholm",
    title: "Badrumsrenovering i Stockholm",
    description:
      "Badrumsrenovering i Storstockholm med våtrumstätning enligt branschregler, kakel, klinker och inredning. Boka kostnadsfritt platsbesök och få en tydlig offert.",
    h1: "Badrumsrenovering i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/koksrenovering",
    primaryQuery: "köksrenovering Stockholm",
    title: "Köksrenovering i Stockholm",
    description:
      "Köksrenovering i Storstockholm med nya skåp, bänkskivor och samordnat el- och VVS-arbete. Boka kostnadsfritt platsbesök och få en tydlig offert och tidsplan.",
    h1: "Köksrenovering i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/golvlaggning",
    primaryQuery: "golvläggning Stockholm",
    title: "Golvläggning och parkett i Stockholm",
    description:
      "Golvläggning av parkett, laminat och klinker i Storstockholm med jämnt underlag, golvsocklingar och snygga övergångar. Boka kostnadsfritt platsbesök och offert.",
    h1: "Golvläggning och parkett i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/altan-staket-uteplats",
    primaryQuery: "bygga altan Stockholm",
    title: "Altan, staket och uteplats i Stockholm",
    description:
      "Altaner, uteplatser och staket i trä åt villor och radhus i Storstockholm, från underkonstruktion till trädeck med räcken. Boka kostnadsfritt platsbesök.",
    h1: "Altan, staket och uteplats i Stockholm",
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
