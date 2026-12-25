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
  /** The services that show the project, none if no service fits. The project page links to the first one. */
  serviceSlugs: Service["slug"][];
  /** The guide in data/guides.ts about the same kind of work. */
  guideSlug?: string;
  /** 120 to 180 characters. Used on cards and as the meta description. */
  summary: string;
  description: string[];
  year: string;
  /** All images, cover first. */
  gallery: string[];
  /** Alt text on the project cards. The gallery uses data/photos.ts. */
  imageAlt: string;
  testimonial?: { quote: string; author: string; context?: string };
};

// Copy and locations are drafted from Instagram captions in
// eabyggdetalj_posts.zip. Factual claims need client sign-off. See
// docs/PROJECTS.md.
export const projects: Project[] = [
  
  
  {
    slug: "nytt-golv",
    title: "Nytt golv i hela bostaden",
    category: "golv",
    location: "Storstockholm",
    serviceSlugs: ["golvlaggning"],
    guideSlug: "slipa-eller-byta-golv",
    summary:
      "Vi bytte det slitna golvet mot ett nytt trägolv i hela bostaden. Bilderna visar hur golvet löper genom rummen och möter köksinredningen.",
    description: [
      "Vi tog bort det gamla golvet och gick igenom underlaget i varje rum.",
      "Sedan lade vi trägolvet rum för rum. Vid dörröppningarna passade vi in brädorna mot golvet på andra sidan tröskeln.",
      "Till sist monterade vi golvsocklar längs väggarna och lister vid övergångarna mellan rummen.",
      "De två första bilderna är tagna när bostaden var möblerad igen.",
    ],
    year: "2026",
    gallery: [
      "/images/projects/nytt-golv/07.jpg",
      "/images/projects/nytt-golv/10.jpg",
      "/images/projects/nytt-golv/03.jpg",
      "/images/projects/nytt-golv/04.jpg",
      "/images/projects/nytt-golv/06.jpg",
      "/images/projects/nytt-golv/01.jpg",
    ],
    imageAlt: "Nytt trägolv i hela bostaden",
  },
  {
    slug: "altan-arbete",
    title: "Ny altan i trä",
    category: "altan",
    location: "Storstockholm",
    serviceSlugs: ["altan-staket-uteplats"],
    guideSlug: "bygglov-altan-plank-tillbyggnad",
    summary:
      "Vi byggde en altan i flera nivåer och anpassade trappan till tomtens lutning. På bilderna syns hur trappstegen följer trädäckets vinklar.",
    description: [
      "Höjdskillnaden mellan huset och trädgården avgjorde hur vi byggde upp stommen. Vi anpassade stöden efter marken så att trädäcket blev plant.",
      "Vi lade brädorna med jämna mellanrum och passade in dem mot husväggen.",
      "Den breda trappan följer altanens vinklar. I hörnen möts brädorna i samma linje från ett steg till nästa.",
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
    title: "Parkett med vita golvsocklar",
    category: "golv",
    location: "Storstockholm",
    serviceSlugs: ["golvlaggning"],
    guideSlug: "slipa-eller-byta-golv",
    summary:
      "Vi lade parkett och monterade vita golvsocklar mot mörka väggar. Här syns hur socklarna möter dörrkarmarna och följer golvet runt rummet.",
    description: [
      "Vi började med att jämna ut underlaget. Därefter lade vi parketten och kontrollerade att skarvarna låg i linje.",
      "De vita socklarna syns tydligt mot väggen. Vi mätte och kapade varje längd så att den satt tätt mot nästa sockel eller dörrkarm.",
    ],
    year: "2026",
    gallery: [
      "/images/projects/parkett-och-golvsockling/01.jpg",
      "/images/projects/parkett-och-golvsockling/02.jpg",
      "/images/projects/parkett-och-golvsockling/03.jpg",
    ],
    imageAlt: "Nylagd parkett med vita golvsocklar",
  },
  {
    slug: "aterstallning-fuktskada",
    title: "Återställning efter fuktskada",
    category: "renovering",
    location: "Storstockholm",
    serviceSlugs: ["renovering-ombyggnad"],
    summary:
      "Vi återställde ett rum efter en fuktskada. På bilden syns hur golvet och väggen byggs upp på nytt, innan de får sina färdiga ytskikt.",
    description: [
      "Här sträcker sig arbetet genom dörröppningen. Golvreglarna fortsätter in i nästa rum och längs ena väggen syns stommen där väggskivorna ska sitta.",
      "Vid den här typen av arbete går vi igenom med kunden vad som kan vara kvar och vad som behöver bytas. Om omfattningen ändras stämmer vi av kostnaden innan vi fortsätter.",
    ],
    year: "2026",
    gallery: ["/images/projects/aterstallning-fuktskada/01.jpg"],
    imageAlt: "Öppnat golv under arbetet med en fuktskada",
  },
  {
    slug: "lagenhetsrenovering-sickla",
    title: "Lägenhetsrenovering i Sickla",
    category: "renovering",
    location: "Sickla, Nacka",
    areaSlug: "nacka",
    serviceSlugs: ["renovering-ombyggnad"],
    guideSlug: "renovera-bostadsratt",
    summary:
      "I Sickla i Nacka renoverade vi en hel lägenhet. Se hur rummen förändrades från rivningen till de färdiga golven, de målade väggarna och snickerierna.",
    description: [
      "Vi började med att ta bort de gamla ytskikten i lägenheten. Bilderna visar hur väggarna såg ut när vi hade frilagt dem.",
      "Därefter förberedde vi väggarna för målning och lade nya golv i rummen.",
      "Till sist passade vi in snickerierna där de nya ytorna mötte dörröppningar och väggar.",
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
    title: "Trägolv med övergångar mellan rum",
    category: "golv",
    location: "Storstockholm",
    serviceSlugs: ["golvlaggning"],
    guideSlug: "slipa-eller-byta-golv",
    summary:
      "Vi lade ett nytt trägolv och anpassade det till golven som låg kvar i angränsande rum. Här syns hur brädornas skarvar fördelar sig över ytan.",
    description: [
      "Efter att ha kontrollerat och jämnat ut underlaget lade vi brädorna så att skarvarna fördelades över rummet.",
      "Vid dörröppningarna mötte det nya trägolvet de befintliga golven. Där monterade vi övergångslister.",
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
    areaSlug: "vaxholm",
    serviceSlugs: ["altan-staket-uteplats"],
    guideSlug: "bygglov-altan-plank-tillbyggnad",
    summary:
      "Vi byggde ett vitt trästaket med grindar vid infarten till en tomt i Vaxholm. På bilderna ser du hur grindarna ser ut från båda sidor.",
    description: [
      "Först mätte vi ut var stolparna skulle stå så att staketet följde tomten och lämnade en öppning för grinden.",
      "Sedan monterade vi spjälorna med jämna mellanrum. På insidan av grindarna syns de diagonala stagen som håller ihop ramen.",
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
    title: "Från vind till sovrum på Lidingö",
    category: "renovering",
    location: "Lidingö",
    areaSlug: "lidingo",
    serviceSlugs: ["renovering-ombyggnad"],
    guideSlug: "inreda-vind",
    summary:
      "På Lidingö gjorde vi om en vind till sovrum. För att få plats med förvaring byggde vi in byråer där snedtaket lämnar minst ståhöjd.",
    description: [
      "Vi utgick från takets lutning när vi planerade rummet. Ytan närmast väggarna passade för förvaring och mitten av rummet kunde användas till sovplats.",
      "Vi snickrade byråerna på plats och anpassade lådfronterna efter snedtaket.",
    ],
    year: "2025",
    gallery: [
      "/images/projects/vind-till-sovrum-lidingo/01.jpg",
      "/images/projects/vind-till-sovrum-lidingo/02.jpg",
    ],
    imageAlt: "Vindsrum med synlig trästomme och takfönster",
  },
  {
    slug: "altan-och-staket-vaxholm",
    title: "Altan och staket i Vaxholm",
    category: "altan",
    location: "Vaxholm",
    areaSlug: "vaxholm",
    serviceSlugs: ["altan-staket-uteplats"],
    guideSlug: "bygglov-altan-plank-tillbyggnad",
    summary:
      "På en tomt i Vaxholm byggde vi en altan med ett staket längs sidan. Vi anpassade stommen efter markens lutning och lät staketet följa trädäcket.",
    description: [
      "Vi mätte nivåerna längs huset och anpassade stommen efter höjdskillnaderna så att uteplatsen blev plan.",
      "Sedan lade vi trallen längs huset och byggde ett vitt staket som avgränsar uteplatsen mot resten av tomten.",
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
    serviceSlugs: ["takrenovering"],
    summary:
      "På Lidingö renoverade vi ett tak med lertegel. Här syns hur taket är uppbyggt under pannorna och hur takkuporna bryter av takytan.",
    description: [
      "För att komma åt underlaget lyfte vi av teglet. På närbilden av takkupan syns bärläkten som takpannorna vilar på.",
      "Runt takfönstren bryts de långa raderna av pannor. Där behöver varje rad passa mot både fönstrets kanter och teglet på resten av taket.",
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
    areaSlug: "varmdo",
    serviceSlugs: ["tillbyggnad", "totalentreprenad"],
    guideSlug: "bygglov-altan-plank-tillbyggnad",
    summary:
      "På Ingarö byggde vi till ett hus tillsammans med Asbb AB. Bilderna visar hur trästommen växte fram intill den befintliga fasaden.",
    description: [
      "Vi började med grunden och reste trästommen intill det befintliga huset. På bilderna syns hur den nya delen ansluter till den gamla fasaden.",
      "När stommen var på plats fortsatte vi med tak och fasad. Under arbetet kontrollerade vi särskilt anslutningarna mellan tillbyggnaden och huset.",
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
  return projects.filter((project) => project.serviceSlugs.includes(slug));
}

export function getProjectsByArea(slug: string) {
  return projects.filter((project) => project.areaSlug === slug);
}

export function getProjectCategoryLabel(category: ProjectCategory) {
  return projectCategories.find((item) => item.value === category)?.label;
}
