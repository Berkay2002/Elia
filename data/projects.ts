import type { Service } from "./services";

export type ProjectCategory =
  | "golv"
  | "altan"
  | "staket"
  | "tak"
  | "tillbyggnad"
  | "renovering";

export const projectCategories: Array<{ value: ProjectCategory; label: string }> = [
  { value: "golv", label: "Golv" },
  { value: "altan", label: "Altan och uteplats" },
  { value: "staket", label: "Staket" },
  { value: "tak", label: "Tak" },
  { value: "tillbyggnad", label: "Tillbyggnad" },
  { value: "renovering", label: "Renovering" },
];

export type Project = {
  /** Diacritic-free slug. Equals the image folder name under public/images/projects. */
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Display string, e.g. "Sickla, Nacka". See docs/PROJECTS.md for placeholders. */
  location: string;
  /** Must exist in data/areas.ts. */
  areaSlug?: string;
  /** Must exist in data/services.ts. */
  serviceSlug?: Service["slug"];
  /** 120 to 180 characters. Used on cards and as the meta description. */
  summary: string;
  description: string[];
  year: string;
  /** All images, cover first. gallery[0] is "/images/projects/<slug>/01.jpg". */
  gallery: string[];
  /** Base alt text. Gallery alts are derived as `${imageAlt}, bild N`. */
  imageAlt: string;
  testimonial?: { quote: string; author: string; context?: string };
};

// Copy and locations are drafted from Instagram captions in
// eabyggdetalj_posts.zip. Factual claims need client sign-off. See
// docs/PROJECTS.md.
export const projects: Project[] = [
  {
    slug: "testprojekt-publicering",
    title: "Testprojekt Publicering",
    category: "renovering",
    location: "Haninge",
    summary: "Detta är ett testprojekt som skapats för att verifiera att publiceringsflödet fungerar korrekt från början till slut. Test.",
    description: [
      "Första stycket om arbetet.",
      "Andra stycket om resultatet.",
    ],
    year: "2026",
    gallery: [
      "/images/projects/testprojekt-publicering/01.jpg",
      "/images/projects/testprojekt-publicering/02.jpg",
    ],
    imageAlt: "Testbild",
  },
  
  {
    slug: "nytt-golv",
    title: "Nytt golv i hela bostaden",
    category: "golv",
    location: "Storstockholm",
    serviceSlug: "golvlaggning",
    summary:
      "Ett slitet golv byttes ut mot ett nytt trägolv i hela bostaden. Se bilder från rivning av gammalt golv, läggning och det färdiga resultatet.",
    description: [
      "Befintligt golv hade slitits ner under många år och skulle ersättas med nytt trägolv i hela bostaden. Arbetet inleddes med rivning av det gamla golvet och genomgång av underlaget.",
      "Det nya golvet lades rumsvis med rak skarvfördelning och anpassning mot dörröppningar och anslutande ytor. Övergångar och lister valdes för att matcha golvet.",
      "Resultatet är en jämn och lugn yta som lyfter hela bostaden, färdig för möblering direkt efter genomgång.",
    ],
    year: "2026",
    gallery: [
      "/images/projects/nytt-golv/01.jpg",
      "/images/projects/nytt-golv/02.jpg",
      "/images/projects/nytt-golv/03.jpg",
      "/images/projects/nytt-golv/04.jpg",
      "/images/projects/nytt-golv/05.jpg",
      "/images/projects/nytt-golv/06.jpg",
    ],
    imageAlt: "Nytt trägolv i hela bostaden",
  },
  {
    slug: "altan-arbete",
    title: "Ny altan i trä",
    category: "altan",
    location: "Storstockholm",
    serviceSlug: "altan-staket-uteplats",
    summary:
      "En ny altan byggdes från underkonstruktion till färdigt trädeck. Bilderna visar stomme, golvbräder och resultatet på tomten.",
    description: [
      "Projektet började med att underkonstruktionen byggdes upp och nivåanpassades efter tomten, med grunder som ger luft under altanen och lång hållbarhet.",
      "Därefter lades trädeckets bräder med jämnt spelmått och fästes för att klara utemiljöns växlingar. Kanter och anslutningar mot huset gjordes rena och enhetliga.",
      "Den färdiga altanen ger en plan och stabil uteplats direkt ansluten till huset, redo för möbler och många säsonger.",
    ],
    year: "2026",
    gallery: [
      "/images/projects/altan-arbete/01.jpg",
      "/images/projects/altan-arbete/02.jpg",
      "/images/projects/altan-arbete/03.jpg",
      "/images/projects/altan-arbete/04.jpg",
      "/images/projects/altan-arbete/05.jpg",
    ],
    imageAlt: "Nybyggd altan i trä",
  },
  {
    slug: "parkett-och-golvsockling",
    title: "Parkettläggning och golvsockling",
    category: "golv",
    location: "Storstockholm",
    serviceSlug: "golvlaggning",
    summary:
      "Parkett lades och golvsockling monterades i ett svep. Ett jämnt underlag och noggranna skarvar ger ett golv som håller fint i många år.",
    description: [
      "Arbetet omfattade parkettläggning och montering av golvsockling. Underlaget justerades innan läggningen så att ytan blev jämn över hela rummet.",
      "Parketten lades med raka skarvar, varefter golvsocklingen monterades tätt mot väggar och karmar för ett avslutat intryck.",
    ],
    year: "2026",
    gallery: [
      "/images/projects/parkett-och-golvsockling/01.jpg",
      "/images/projects/parkett-och-golvsockling/02.jpg",
      "/images/projects/parkett-och-golvsockling/03.jpg",
    ],
    imageAlt: "Nylagd parkett med monterad golvsockling",
  },
  {
    slug: "aterstallning-fuktskada",
    title: "Återställning efter fuktskada",
    category: "renovering",
    location: "Storstockholm",
    serviceSlug: "renovering-ombyggnad",
    summary:
      "Efter en fuktskada byttes skadat material ut och ytskikt återställdes. Bostaden fick tillbaka sin funktion med dokumenterat och fackmässigt arbete.",
    description: [
      "En fuktskada satte stopp i vardagen och krävde snabb åtgärd. Skadat material togs bort och utrymmet torkades ut innan återställningen kunde börja.",
      "Nya ytskikt, lister och detaljer monterades så att rummet blev helt igen, med samma utseende och funktion som före skadan.",
    ],
    year: "2026",
    gallery: ["/images/projects/aterstallning-fuktskada/01.jpg"],
    imageAlt: "Återställd yta efter fuktskada",
    testimonial: {
      quote:
        "Ni räddade min dag när ni ryckte in så snabbt och löste renoveringen efter vattenläckan. Tack igen!",
      author: "Ebbe",
      context: "Google-omdöme",
    },
  },
  {
    slug: "lagenhetsrenovering-sickla",
    title: "Lägenhetsrenovering i Sickla",
    category: "renovering",
    location: "Sickla, Nacka",
    areaSlug: "nacka",
    serviceSlug: "renovering-ombyggnad",
    summary:
      "En lägenhet i Sickla renoverades med nya ytskikt, golv och snickeri. Från rivning till inflyttningsklart resultat med tydlig tidsplan.",
    description: [
      "Lägenheten i Sickla skulle renoveras genomgående, med nya ytskikt och uppdaterade detaljer i alla rum.",
      "Arbetet omfattade rivning, nya golv, målning och snickeri, med arbetsplatsen hållen i ordning genom hela projektet.",
      "Resultatet är en ljus och enhetlig lägenhet med nya ytor genom alla rum.",
    ],
    year: "2025",
    gallery: [
      "/images/projects/lagenhetsrenovering-sickla/01.jpg",
      "/images/projects/lagenhetsrenovering-sickla/02.jpg",
      "/images/projects/lagenhetsrenovering-sickla/03.jpg",
      "/images/projects/lagenhetsrenovering-sickla/04.jpg",
    ],
    imageAlt: "Renoverad lägenhet i Sickla",
  },
  {
    slug: "golvlaggning-tragolv",
    title: "Golvläggning med trägolv",
    category: "golv",
    location: "Storstockholm",
    serviceSlug: "golvlaggning",
    summary:
      "Ett nytt trägolv lades med noggranna skarvar och anpassning mot befintliga ytor. Ett hantverksjobb som ger jämn och lugn yta i hela rummet.",
    description: [
      "Trägolvet lades efter att underlaget kontrollerats och jämnats ut. Skarvarna fördelades så att golvet får ett lugnt mönster genom rummet.",
      "Anslutningar mot dörrar och anslutande rum gjordes med lister som binder samman ytorna till en helhet.",
    ],
    year: "2025",
    gallery: [
      "/images/projects/golvlaggning-tragolv/01.jpg",
      "/images/projects/golvlaggning-tragolv/02.jpg",
    ],
    imageAlt: "Nylagt trägolv",
  },
  {
    slug: "staket-vaxholm",
    title: "Staket i Vaxholm",
    category: "staket",
    location: "Vaxholm",
    serviceSlug: "altan-staket-uteplats",
    summary:
      "Ett staket i trä byggdes på en tomt i Vaxholm. Stolpar och bräder monterades för ett väderskyddat och enhetligt resultat kring tomten.",
    description: [
      "På tomten i Vaxholm skulle ett nytt staket ge både avgränsning och ett enhetligt intryck. Stolparna placerades ut och riktades i linje längs tomtens sträckning.",
      "Brädor och detaljer monterades därefter med jämnt mellanrum och fästes för att klara väder och vind i skärgårdsmiljö.",
    ],
    year: "2025",
    gallery: [
      "/images/projects/staket-vaxholm/01.jpg",
      "/images/projects/staket-vaxholm/02.jpg",
    ],
    imageAlt: "Nytt staket i trä i Vaxholm",
  },
  {
    slug: "vind-till-sovrum-lidingo",
    title: "Vind till sovrum med inbyggda byråer",
    category: "renovering",
    location: "Lidingö",
    areaSlug: "lidingo",
    serviceSlug: "renovering-ombyggnad",
    summary:
      "En vind på Lidingö byggdes om till ett sovrum med inbyggda byråer. Snickeri och förvaring anpassades efter rummets snedtak och ljusinsläpp.",
    description: [
      "Vinden skulle bli ett riktigt sovrum i stället för förvaring. Ombyggnaden omfattade inredning och ytskikt anpassade efter rummets snedtak.",
      "De inbyggda byråerna snickrades på plats för att utnyttja utrymmena under snedtaken, med lådfronter som följer rummets linjer.",
    ],
    year: "2025",
    gallery: [
      "/images/projects/vind-till-sovrum-lidingo/01.jpg",
      "/images/projects/vind-till-sovrum-lidingo/02.jpg",
    ],
    imageAlt: "Vindsovrum med inbyggda byråer",
  },
  {
    slug: "altan-och-staket-vaxholm",
    title: "Altan och staket i Vaxholm",
    category: "altan",
    location: "Vaxholm",
    serviceSlug: "altan-staket-uteplats",
    summary:
      "Altan och staket byggdes på en tomt i Vaxholm. Underkonstruktion, trädeck och staket anpassades efter tomtens nivåer och terräng.",
    description: [
      "På en tomt i skärgårdsmiljö byggdes altan och staket i samma stil, så att uteplatsen och inhägnaden hänger ihop visuellt.",
      "Underkonstruktionen anpassades efter tomtens nivåskillnader, och både trädeck och staket fick utförande för ett långsiktigt skydd.",
    ],
    year: "2025",
    gallery: [
      "/images/projects/altan-och-staket-vaxholm/01.jpg",
      "/images/projects/altan-och-staket-vaxholm/02.jpg",
    ],
    imageAlt: "Altan och staket i trä",
  },
  {
    slug: "takrenovering-lidingo",
    title: "Takrenovering i lertegel på Lidingö",
    category: "tak",
    location: "Lidingö",
    areaSlug: "lidingo",
    summary:
      "Ett tak i lertegel renoverades på Lidingö. Pannor lyftes, underlaget åtgärdades och teglet lades tillbaka för ett tätt och snyggt tak.",
    description: [
      "Takets lertegel hade börjat åldras och underlaget behövde ses över. Tegelpannorna lyftes av och sorterades inför återläggning.",
      "När underlaget var åtgärdat lades pannorna tillbaka enligt ursprungligt mönster, med detaljer runt nock och rännor utbytta där det behövdes.",
    ],
    year: "2025",
    gallery: [
      "/images/projects/takrenovering-lidingo/01.jpg",
      "/images/projects/takrenovering-lidingo/02.jpg",
      "/images/projects/takrenovering-lidingo/03.jpg",
    ],
    imageAlt: "Tak i lertegel under renovering",
  },
  {
    slug: "tillbyggnad-ingaro",
    title: "Tillbyggnad på Ingarö",
    category: "tillbyggnad",
    location: "Ingarö, Värmdö",
    serviceSlug: "totalentreprenad",
    summary:
      "En tillbyggnad uppfördes på Ingarö i samarbete med Asbb AB. Se bilder från grund och stomme till fasad och tak under projektets gång.",
    description: [
      "På Ingarö uppfördes en tillbyggnad som ger bostaden nya kvadratmeter. Projektet genomfördes i samarbete med Asbb AB.",
      "Bygget omfattar allt från grund och stomme till tak, fasad och anslutning mot den befintliga byggnaden, med löpande kvalitetskontroller längs vägen.",
    ],
    year: "2025",
    gallery: [
      "/images/projects/tillbyggnad-ingaro/01.jpg",
      "/images/projects/tillbyggnad-ingaro/02.jpg",
      "/images/projects/tillbyggnad-ingaro/03.jpg",
      "/images/projects/tillbyggnad-ingaro/04.jpg",
      "/images/projects/tillbyggnad-ingaro/05.jpg",
    ],
    imageAlt: "Tillbyggnad under byggnation",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsByService(slug: Service["slug"]) {
  return projects.filter((project) => project.serviceSlug === slug);
}

export function getProjectsByArea(slug: string) {
  return projects.filter((project) => project.areaSlug === slug);
}

export function getProjectCategoryLabel(category: ProjectCategory) {
  return projectCategories.find((item) => item.value === category)?.label;
}
