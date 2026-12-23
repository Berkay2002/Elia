export type Service = {
  slug:
    | "renovering-ombyggnad"
    | "totalentreprenad"
    | "badrumsrenovering"
    | "koksrenovering"
    | "golvlaggning"
    | "altan-staket-uteplats";
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  gallery?: Array<{ src: string; alt: string }>;
  faqs: Array<{ question: string; answer: string }>;
};

export const services: Service[] = [
  {
    slug: "renovering-ombyggnad",
    title: "Renovering och ombyggnad",
    summary:
      "Vi renoverar lägenheter och anpassar kontor. Ibland räcker det med nya golv och snickerier. I andra fall behöver vi ändra planlösningen.",
    image: "/images/projects/lagenhetsrenovering-sickla/01.jpg",
    imageAlt: "Renoverad lägenhet med nya ytor och golv",
    faqs: [
      {
        question: "Kan jag bo kvar under renoveringen?",
        answer:
          "Det beror på vilka rum som berörs. Vi går igenom när du behöver tillgång till kök och badrum och om vi kan arbeta i ett rum i taget.",
      },
      {
        question: "Kan ni bygga om ett kontor medan vi arbetar där?",
        answer:
          "Visa oss vilka arbetsplatser och mötesrum ni behöver ha kvar. Vi går igenom vad vi kan göra i etapper och vilka moment som kan störa verksamheten.",
      },
    ],
  },
  {
    slug: "totalentreprenad",
    title: "Totalentreprenad",
    summary:
      "Du har en kontaktperson för hela bygget. Vi planerar arbetet, samordnar hantverkarna och följer upp resultatet med dig.",
    image: "/images/projects/tillbyggnad-ingaro/04.jpg",
    imageAlt: "Trästomme och grund till en tillbyggnad på Ingarö",
    faqs: [
      {
        question: "Vad ingår i en totalentreprenad?",
        answer:
          "Vi ansvarar för projektering och utförande enligt avtalet. Vi håller byggmöten och följer upp arbetet med förbesiktningar och en slutbesiktning. I offerten ser du vad som ingår.",
      },
      {
        question: "Vad händer om priset eller tidsplanen behöver ändras?",
        answer:
          "Vi hör av oss, förklarar vad som behöver ändras och går igenom konsekvenserna för priset och slutdatumet. Vi gör ändringen först när vi är överens med dig.",
      },
      {
        question: "Vad ansvarar jag själv för?",
        answer:
          "Du ordnar bygglov om det behövs. Om styrelsen i din bostadsrättsförening eller fastighetsägaren behöver godkänna arbetet ansöker du om det inför byggstart.",
      },
    ],
  },
  {
    slug: "badrumsrenovering",
    title: "Badrumsrenovering",
    summary:
      "Vi renoverar badrum med plats för det du behöver i vardagen. Tillsammans går vi igenom var dusch, handfat och förvaring passar bäst.",
    image: "/images/bathroom.jpg",
    imageAlt: "Nytt badrum med kakel och våtrumstätning",
    faqs: [
      {
        question: "Hur lång tid tar en badrumsrenovering?",
        answer:
          "Tiden beror bland annat på hur mycket vi behöver riva och om vatten eller avlopp ska flyttas. Inför byggstart går vi igenom tidsplanen och hur länge du behöver klara dig utan badrummet.",
      },
      {
        question: "Vilken dokumentation får jag?",
        answer:
          "Vi går igenom vilken dokumentation som ingår i ditt projekt innan vi börjar. Vi dokumenterar våtrumsarbetet inför besiktningen och lämnar över underlaget när vi är klara.",
      },
      {
        question: "Vad påverkar priset på ett nytt badrum?",
        answer:
          "Priset beror på badrummets storlek, vilka material du väljer och om du vill flytta dusch eller handfat. Vid ett platsbesök kan vi jämföra kostnaden för att behålla planlösningen med att ändra den.",
      },
    ],
  },
  {
    slug: "koksrenovering",
    title: "Köksrenovering",
    summary:
      "Vi monterar köksskåp, passar in bänkskivor och samordnar el och VVS. Vi börjar med det som fungerar i ditt kök i dag och det du vill ändra.",
    image: "/images/kitchen/kitchen-2.png",
    imageAlt: "Ljust renoverat kök med nya skåp och bänkskiva",
    gallery: [
      {
        src: "/images/kitchen/kitchen-1.png",
        alt: "Mörkt kök med köksö, ugn och nytt trägolv",
      },
      {
        src: "/images/kitchen/kitchen-3.png",
        alt: "Mörkt kök med bänkskiva, diskho och integrerade vitvaror",
      },
    ],
    faqs: [
      {
        question: "Hur lång tid tar en köksrenovering?",
        answer:
          "Det beror på leveranserna och om vi behöver flytta el, vatten eller avlopp. Vi går igenom när det gamla köket ska tas ur bruk och när du kan använda det nya.",
      },
      {
        question: "Kan vi behålla delar av köket?",
        answer:
          "Ja, om stommarna är i gott skick kan det räcka att byta luckor och bänkskiva. Vi tittar på måtten och skicket tillsammans innan du bestämmer dig.",
      },
      {
        question: "Kan ni samordna el och VVS?",
        answer:
          "Ja. Om du till exempel vill flytta diskhon eller spisen planerar vi in rörarbeten och el i rätt ordning med köksmontaget.",
      },
    ],
  },
  {
    slug: "golvlaggning",
    title: "Golvläggning och parkett",
    summary:
      "Vi lägger parkett, laminat och klinker. Vi ser över underlaget och passar in socklar och lister där golvet möter väggar, karmar och andra rum.",
    image: "/images/projects/nytt-golv/04.jpg",
    imageAlt: "Nytt trägolv i hela bostaden",
    faqs: [
      {
        question: "Vad gör ni innan ni lägger golvet?",
        answer:
          "Vi kontrollerar underlaget och ser om det behöver jämnas ut. Vi mäter också vid dörrar och trösklar så att det nya golvet får rätt höjd.",
      },
      {
        question: "Kan ni lägga samma golv i flera rum?",
        answer:
          "Ja. Vi går igenom hur brädorna ska ligga och var skarvar och övergångar hamnar, särskilt i öppningarna mellan rummen.",
      },
      {
        question: "Måste det gamla golvet bort först?",
        answer:
          "Ibland går det att lägga ett nytt golv ovanpå det gamla. Vi bedömer skicket på det befintliga golvet och kontrollerar att dörrarna får plats att öppnas.",
      },
    ],
  },
  {
    slug: "altan-staket-uteplats",
    title: "Altan, staket och uteplats",
    summary:
      "Vi bygger altaner, trappor och staket i trä. Vi anpassar höjden efter dörren till huset och planerar stegen ner mot trädgården.",
    image: "/images/projects/altan-arbete/01.jpg",
    imageAlt: "Nybyggd altan i trä",
    faqs: [
      {
        question: "Behöver en altan bygglov?",
        answer:
          "Kontrollera med kommunen vad som gäller för din altan. Om det behövs bygglov ansvarar du för att ordna det inför byggstart.",
      },
      {
        question: "Vilket trä ska jag välja till altanen?",
        answer:
          "Vi jämför hur olika träslag ser ut, vad de kostar och vilken skötsel de kräver. Berätta gärna om du vill att altanen ska passa ihop med befintliga trappor eller staket.",
      },
      {
        question: "Kan ni bygga en altan på en sluttande tomt?",
        answer:
          "Ja. Vi mäter nivåskillnaden mellan huset och trädgården och går igenom var trappstegen passar bäst. Ibland är det bättre att dela upp altanen i flera nivåer.",
      },
    ],
  },
];

export function getService(slug: Service["slug"]) {
  const service = services.find((item) => item.slug === slug);
  if (!service) {
    throw new Error(`Missing service: ${slug}`);
  }
  return service;
}
