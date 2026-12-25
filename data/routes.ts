export type RouteSeo = {
  path: string;
  title: string;
  description: string;
  h1: string;
};

export const routeSeo: RouteSeo[] = [
  {
    path: "/",
    // The root page does not get the company name from the title template.
    title: "Byggföretag i Stockholm för renovering | EA Bygg & Detalj",
    description:
      "Vi renoverar lägenheter och kök, anpassar kontor och bygger altaner i Storstockholm. Offerten är kostnadsfri och vi svarar normalt inom ett dygn på vardagar.",
    h1: "Byggföretag i Stockholm",
  },
  {
    path: "/tjanster",
    title: "Byggtjänster och renovering i Stockholm",
    description:
      "Renovering, badrum, kök, golv, altaner och hela byggen i Storstockholm, för privatpersoner, bostadsrättsföreningar och företag. Kostnadsfri offert.",
    h1: "Bygg och renovering i Stockholm",
  },
  {
    path: "/tjanster/renovering-ombyggnad",
    title: "Renovering och ombyggnad i Stockholm",
    description:
      "Renovera lägenheten, ta bort en vägg eller bygg om kontoret. Se bilder från Sickla, vad som påverkar priset och om du kan bo kvar under arbetet.",
    h1: "Renovering och ombyggnad i Stockholm",
  },
  {
    path: "/tjanster/totalentreprenad",
    title: "Totalentreprenad i Stockholm",
    description:
      "Ett företag ansvarar för både projektering och bygge, och du har en kontaktperson hela vägen. Se vad som ingår och vad du själv behöver ordna.",
    h1: "Totalentreprenad för byggprojekt i Stockholm",
  },
  {
    path: "/tjanster/badrumsrenovering",
    title: "Badrumsrenovering i Stockholm",
    description:
      "Vad påverkar priset på ett nytt badrum, hur lång tid tar det och går toaletten att flytta? Läs svaren och begär en kostnadsfri offert i Storstockholm.",
    h1: "Badrumsrenovering i Stockholm",
  },
  {
    path: "/tjanster/koksrenovering",
    title: "Köksrenovering i Stockholm",
    description:
      "Nya luckor eller ett helt nytt kök? Se vad som påverkar priset, när föreningen måste säga ja och hur vi samordnar snickeri, el och VVS.",
    h1: "Köksrenovering i Stockholm",
  },
  {
    path: "/tjanster/golvlaggning",
    title: "Golvläggning och parkett i Stockholm",
    description:
      "Vi lägger parkett, laminat och klinker. Se bilder från golv vi har lagt, hur golvtyperna skiljer sig åt och när det gamla golvet kan ligga kvar.",
    h1: "Golvläggning och parkett i Stockholm",
  },
  {
    path: "/tjanster/altan-staket-uteplats",
    title: "Altan, staket och uteplats i Stockholm",
    description:
      "Vi bygger altaner, trappor och staket i trä. Se bilder från våra jobb, när det krävs bygglov och hur vi bygger på en tomt som sluttar.",
    h1: "Altan, staket och uteplats i Stockholm",
  },
  {
    path: "/tjanster/tillbyggnad",
    title: "Tillbyggnad av villa och fritidshus i Stockholm",
    description:
      "Bygg ut villan eller fritidshuset i Storstockholm. Se hur vi byggde till på Ingarö, vad som påverkar priset och när en tillbyggnad kräver bygglov.",
    h1: "Tillbyggnad i Stockholm",
  },
  {
    path: "/tjanster/takrenovering",
    title: "Takrenovering i Stockholm",
    description:
      "Behöver tegeltaket läggas om? Se bilder från ett tak vi renoverade på Lidingö, vad som påverkar priset och när de gamla pannorna kan användas igen.",
    h1: "Takrenovering i Stockholm",
  },
  {
    path: "/om-oss",
    title: "Om oss",
    description:
      "EA Bygg & Detalj AB har tio års erfarenhet i byggbranschen. Läs hur vi håller dig uppdaterad under bygget och vad tidigare kunder tycker om arbetet.",
    h1: "Om EA Bygg & Detalj AB",
  },
  {
    path: "/kontakt",
    title: "Kontakt och kostnadsfri offert",
    description:
      "Begär en kostnadsfri offert från EA Bygg & Detalj. Beskriv arbetet, ange ort och bifoga gärna bilder. Vi hör normalt av oss inom ett dygn på vardagar.",
    h1: "Begär en kostnadsfri offert",
  },
];

export function getRoute(path: RouteSeo["path"]) {
  const route = routeSeo.find((item) => item.path === path);
  if (!route) {
    throw new Error(`Missing route SEO entry: ${path}`);
  }
  return route;
}
