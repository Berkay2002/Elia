import type { Service } from "./services";

export type Guide = {
  slug: string;
  /** Title in search results. The company name is added after it. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  image: { src: string; alt: string };
  sections: Array<{
    heading: string;
    text?: string[];
    facts?: Array<{ title: string; text: string }>;
    list?: string[];
  }>;
  /** Every rule in the guide must be found in one of these. */
  sources: Array<{ label: string; href: string }>;
  /** Day the text was last compared with the sources, YYYY-MM-DD. */
  checked: string;
  services: Array<Service["slug"]>;
  projects: string[];
};

const boverket = "https://www.boverket.se/sv/byggande/bygglov-rivningslov-marklov-och-anmalan/vad-far-jag-bygga-utan-bygglov";

export const guides: Guide[] = [
  {
    slug: "bygglov-altan-plank-tillbyggnad",
    title: "Bygglov för altan, plank och tillbyggnad",
    description:
      "Se vad du får bygga utan bygglov vid ditt hus: höjd på altan och plank, storlek på tillbyggnad och förråd och avstånd till tomtgränsen.",
    h1: "Bygglov för altan, plank och tillbyggnad",
    lead: "Sedan den 1 december 2025 får du bygga mer utan bygglov. Här är måtten som gäller vid ett småhus, och det som ändå gör att du behöver fråga kommunen.",
    image: { src: "/images/projects/altan-arbete/04.jpg", alt: "Trädäck där brädorna följer trappans vinklar" },
    sections: [
      {
        heading: "Mått inom detaljplan",
        text: ["Måtten gäller om du bygger minst 4,5 meter från tomtgränsen eller har grannens skriftliga medgivande."],
        facts: [
          {
            title: "Altan",
            text: "Högst 1,8 meter över marken om den ligger inom 3,6 meter från en byggnad. Längre bort högst 1,2 meter.",
          },
          {
            title: "Plank",
            text: "Samma höjder som för altan. Står planket på en altan räknas höjden från marken till plankets överkant.",
          },
          {
            title: "Staket",
            text: "Ett vanligt staket kräver inte bygglov. Det är oftast lägre och glesare än ett plank.",
          },
          {
            title: "Tillbyggnad",
            text: "Sammanlagt högst 30 kvadratmeter och inte högre än husets taknock. Det som tidigare har byggts till utan lov räknas in, till exempel ett skärmtak.",
          },
          {
            title: "Förråd, gäststuga eller garage",
            text: "Högst 30 kvadratmeter per byggnad, 45 kvadratmeter sammanlagt och 4 meter upp till taknocken. En friggebod eller ett attefallshus som redan står på tomten räknas in.",
          },
        ],
      },
      {
        heading: "Utanför detaljplan",
        text: [
          "Här finns inga särskilda mått för altaner. Plank behöver oftast bygglov bara om det står närmare gränsen än 4,5 meter. För tillbyggnader gäller samma 30 kvadratmeter.",
          "Förråd och andra fristående byggnader får vara upp till 50 kvadratmeter var, 65 sammanlagt och 4,5 meter höga. Kommunen kan svara på om din tomt ligger inom detaljplan.",
        ],
      },
      {
        heading: "När du ändå kan behöva bygglov",
        list: [
          "Du bygger närmare tomtgränsen än 4,5 meter och har inte grannens skriftliga medgivande.",
          "Huset eller området är särskilt värdefullt, till exempel av kulturhistoriska skäl.",
          "Kommunen har egna regler i detaljplanen eller områdesbestämmelserna.",
          "Tomten ligger nära en järnväg eller i ett område för totalförsvaret.",
        ],
      },
      {
        heading: "Anmälan och strandskydd",
        text: [
          "Ett bygge utan bygglov kan ändå behöva anmälas till kommunen. Det gäller om du drar in vatten och avlopp, sätter in en eldstad eller ändrar ventilationen. Det kan också gälla när husets bärande delar påverkas.",
          "Nära hav, sjöar och vattendrag kan du dessutom behöva tillstånd på grund av strandskyddet.",
        ],
      },
      {
        heading: "Innan vi börjar bygga",
        text: [
          "Du ordnar bygglov, anmälan och grannens medgivande om det behövs. Vid platsbesöket mäter vi höjder och avstånd och går igenom hur stort du vill bygga. Då vet du också vad du ska fråga kommunen om.",
        ],
      },
    ],
    sources: [
      { label: "Boverket: mur, plank, altan och annat", href: `${boverket}/mur-plank-altan-och-annat/` },
      { label: "Boverket: göra en tillbyggnad", href: `${boverket}/gora-en-tillbyggnad/` },
      { label: "Boverket: bygga en ny byggnad", href: `${boverket}/bygga-en-ny-byggnad/` },
    ],
    checked: "2026-12-25",
    services: ["altan-staket-uteplats", "totalentreprenad"],
    projects: ["altan-och-staket-vaxholm", "tillbyggnad-ingaro"],
  },
  {
    slug: "renovera-bostadsratt",
    title: "Renovera bostadsrätt: vad kräver tillstånd?",
    description:
      "Ska du renovera kök, badrum eller golv i en bostadsrätt? Se vad styrelsen måste godkänna, när den får säga nej och vad du bör ha klart före byggstart.",
    h1: "Renovera i bostadsrätt",
    lead: "Att måla om kräver normalt inget tillstånd. Ska du ändra rör, ventilation eller en bärande vägg måste styrelsen säga ja innan arbetet börjar.",
    image: { src: "/images/projects/nytt-golv/06.jpg", alt: "Vitt kök där det nya trägolvet löper fram till skåpen" },
    sections: [
      {
        heading: "Det här kräver tillstånd",
        list: [
          "Ingrepp i en bärande konstruktion.",
          "Nya eller ändrade ledningar för avlopp, värme, gas eller vatten.",
          "Ny eller ändrad ventilation.",
          "Ny eller ändrad eldstad eller rökkanal, och annat som påverkar brandskyddet.",
          "Andra väsentliga förändringar av lägenheten.",
        ],
      },
      {
        heading: "Rum för rum",
        facts: [
          {
            title: "Kök",
            text: "Nya luckor på de gamla stommarna brukar du inte behöva fråga om. Flyttar du diskhon eller kopplar fläkten till husets ventilation behöver du tillstånd.",
          },
          {
            title: "Badrum",
            text: "Nya rör och en flyttad golvbrunn kräver tillstånd. Fråga föreningen även när rören ska ligga kvar, för många vill veta hur våtrumsarbetet görs och vilka intyg du får.",
          },
          {
            title: "Golv",
            text: "Lagen nämner inte golv, men föreningen kan ha egna regler om stegljud. Ta reda på det innan du väljer golv och underlag.",
          },
          {
            title: "Öppning mellan två rum",
            text: "Är väggen bärande krävs styrelsens tillstånd. Arbetet kan också behöva anmälas till kommunen.",
          },
        ],
      },
      {
        heading: "När styrelsen får säga nej",
        text: [
          "Bara om det du vill göra är till påtaglig skada eller olägenhet för föreningen. Styrelsen får däremot ställa villkor. Är du missnöjd med beslutet kan du be hyresnämnden att pröva frågan.",
          "Har lägenheten särskilda historiska eller konstnärliga värden krävs alltid tillstånd för det som påverkar dem.",
        ],
      },
      {
        heading: "Före byggstart",
        text: [
          "Fråga styrelsen tidigt hur den vill ha ansökan och hur lång tid beslutet tar. Vänta med att beställa kök och kakel tills du har fått ett skriftligt svar.",
          "Du ansöker själv hos föreningen. Inför offerten går vi igenom arbetet, materialen och tidsplanen med dig, och de uppgifterna kan du använda i ansökan.",
        ],
      },
    ],
    sources: [
      {
        label: "Bostadsrättslagen, 7 kap. 7 §",
        href: "https://lagen.nu/1991:614#K7P7",
      },
      { label: "Boverket: ändra fasad eller tak, om bärande delar", href: `${boverket}/andra-fasad-eller-tak/` },
    ],
    checked: "2026-12-25",
    services: ["koksrenovering", "badrumsrenovering", "golvlaggning"],
    projects: ["lagenhetsrenovering-sickla", "nytt-golv"],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
