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
    primaryQuery: "byggföretag Stockholm",
    // The root page does not get the company name from the title template.
    title: "Byggföretag i Stockholm för renovering | EA Bygg & Detalj",
    description:
      "Vi renoverar lägenheter och kök, anpassar kontor och bygger altaner i Storstockholm. Offerten är kostnadsfri och vi svarar normalt inom ett dygn på vardagar.",
    h1: "Byggföretag i Stockholm",
    schema: "HomeAndConstructionBusiness",
  },
  {
    path: "/tjanster",
    primaryQuery: "byggtjänster Haninge",
    title: "Byggtjänster och renovering i Stockholm",
    description:
      "Se vilka byggtjänster EA Bygg & Detalj erbjuder privatpersoner, bostadsrättsföreningar och företag i Storstockholm, från snickeri till totalentreprenad.",
    h1: "Bygg och renovering i Stockholm",
    schema: "WebPage",
  },
  {
    path: "/tjanster/renovering-ombyggnad",
    primaryQuery: "renovering Haninge",
    title: "Renovering och ombyggnad i Stockholm",
    description:
      "Renovera lägenheten, ändra planlösningen eller anpassa kontoret. EA Bygg & Detalj planerar arbetet med dig och utför renoveringen i Storstockholm.",
    h1: "Renovering och ombyggnad i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/totalentreprenad",
    primaryQuery: "totalentreprenad Haninge",
    title: "Totalentreprenad i Stockholm",
    description:
      "Med EA Bygg & Detalj som totalentreprenör i Storstockholm får du en kontaktperson för projektering, byggmöten och uppföljning fram till slutbesiktningen.",
    h1: "Totalentreprenad för byggprojekt i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/badrumsrenovering",
    primaryQuery: "badrumsrenovering Stockholm",
    title: "Badrumsrenovering i Stockholm",
    description:
      "Planera badrumsrenoveringen med EA Bygg & Detalj i Storstockholm. Vi går igenom planlösning, material och installationer inför en kostnadsfri offert.",
    h1: "Badrumsrenovering i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/koksrenovering",
    primaryQuery: "köksrenovering Stockholm",
    title: "Köksrenovering i Stockholm",
    description:
      "Renovera köket i Storstockholm med EA Bygg & Detalj. Vi monterar skåp och bänkskivor och samordnar snickeri, el och VVS utifrån din planlösning.",
    h1: "Köksrenovering i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/golvlaggning",
    primaryQuery: "golvläggning Stockholm",
    title: "Golvläggning och parkett i Stockholm",
    description:
      "EA Bygg & Detalj lägger parkett, laminat och klinker i Storstockholm. Se hur vi förbereder underlaget och passar in golvet vid dörrar och trösklar.",
    h1: "Golvläggning och parkett i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/altan-staket-uteplats",
    primaryQuery: "bygga altan Stockholm",
    title: "Altan, staket och uteplats i Stockholm",
    description:
      "Bygg en altan eller ett staket i Storstockholm. EA Bygg & Detalj anpassar trädäck, räcken och trappor efter huset och nivåskillnaderna på tomten.",
    h1: "Altan, staket och uteplats i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/tillbyggnad",
    primaryQuery: "tillbyggnad Stockholm",
    title: "Tillbyggnad av villa och fritidshus i Stockholm",
    description:
      "Bygg ut villan eller fritidshuset i Storstockholm. Se hur vi byggde till på Ingarö, vad som påverkar priset och när en tillbyggnad kräver bygglov.",
    h1: "Tillbyggnad i Stockholm",
    schema: "Service",
  },
  {
    path: "/tjanster/takrenovering",
    primaryQuery: "takrenovering Stockholm",
    title: "Takrenovering i Stockholm",
    description:
      "Behöver tegeltaket läggas om? Se bilder från ett tak vi renoverade på Lidingö, vad som påverkar priset och när de gamla pannorna kan användas igen.",
    h1: "Takrenovering i Stockholm",
    schema: "Service",
  },
  {
    path: "/om-oss",
    primaryQuery: "EA Bygg & Detalj AB",
    title: "Om oss",
    description:
      "Lär känna EA Bygg & Detalj i Storstockholm. Se hur vi planerar renoveringar med dig, följer upp arbetet och tar hand om detaljerna som är viktiga för dig.",
    h1: "Om EA Bygg & Detalj AB",
    schema: "AboutPage",
  },
  {
    path: "/kontakt",
    primaryQuery: "kontakta byggfirma Haninge",
    title: "Kontakt och kostnadsfri offert",
    description:
      "Begär en kostnadsfri offert från EA Bygg & Detalj. Beskriv arbetet, ange ort och bifoga gärna bilder. Vi hör normalt av oss inom ett dygn på vardagar.",
    h1: "Begär en kostnadsfri offert",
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
