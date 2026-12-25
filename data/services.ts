export type Service = {
  slug:
    | "renovering-ombyggnad"
    | "totalentreprenad"
    | "badrumsrenovering"
    | "koksrenovering"
    | "golvlaggning"
    | "altan-staket-uteplats"
    | "tillbyggnad"
    | "takrenovering";
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  gallery?: Array<{ src: string; alt: string }>;
  faqs: Array<{ question: string; answer: string; link?: { label: string; href: string } }>;
};

const quoteGuide = { label: "Jämföra offerter", href: "/guider/jamfora-offerter" };
const permitGuide = { label: "Bygglov för altan, plank och tillbyggnad", href: "/guider/bygglov-altan-plank-tillbyggnad" };
const wallGuide = { label: "Ta bort en vägg", href: "/guider/ta-bort-vagg" };
const floorGuide = { label: "Slipa eller byta golv", href: "/guider/slipa-eller-byta-golv" };
const bathroomGuide = { label: "Så går en badrumsrenovering till", href: "/guider/renovera-badrum" };
const atticGuide = { label: "Inreda vinden", href: "/guider/inreda-vind" };
const cooperativeGuide = { label: "Renovera i bostadsrätt", href: "/guider/renovera-bostadsratt" };

export const services: Service[] = [
  {
    slug: "renovering-ombyggnad",
    title: "Renovering och ombyggnad",
    summary:
      "Vi renoverar lägenheter och anpassar kontor. Ibland räcker det med nya golv och snickerier. I andra fall behöver vi ändra planlösningen.",
    image: "/images/projects/lagenhetsrenovering-sickla/01.jpg",
    imageAlt: "Renoverad lägenhet med nya ytor och golv",
    gallery: [
      { src: "/images/projects/lagenhetsrenovering-sickla/03.jpg", alt: "Samma lägenhet under rivningen, med gamla tapeter på golvet" },
      { src: "/images/projects/lagenhetsrenovering-sickla/02.jpg", alt: "Hall och kök med vita väggar och ljust trägolv" },
    ],
    faqs: [
      {
        question: "Kan jag bo kvar under renoveringen?",
        answer:
          "Det beror på vilka rum som berörs. Vi går igenom när du behöver tillgång till kök och badrum och om vi kan arbeta i ett rum i taget.",
      },
      {
        question: "Vad påverkar priset på en lägenhetsrenovering?",
        answer:
          "Hur många rum som berörs, i vilket skick väggar och golv är och om kök eller badrum ingår. Material kan också skilja mycket i pris. Vid ett besök går vi igenom rummen med dig innan du får offerten.",
        link: quoteGuide,
      },
      {
        question: "Kan ni ta bort en vägg?",
        answer:
          "Först behöver vi veta om väggen är bärande och om det finns el eller rör i den. Är den bärande krävs styrelsens tillstånd i en bostadsrätt, och arbetet kan behöva anmälas till kommunen.",
        link: wallGuide,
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
    gallery: [
      { src: "/images/projects/tillbyggnad-ingaro/05.jpg", alt: "Tillbyggnadens stomme med tak och öppningar för fönster" },
      { src: "/images/projects/tillbyggnad-ingaro/02.jpg", alt: "Tillbyggnadens vägg med vindskydd och spikläkt" },
    ],
    faqs: [
      {
        question: "Vad ingår i en totalentreprenad?",
        answer:
          "Vi ansvarar för projektering och utförande enligt avtalet. Vi håller byggmöten och följer upp arbetet med förbesiktningar och en slutbesiktning. I offerten ser du vad som ingår.",
      },
      {
        question: "När passar en totalentreprenad?",
        answer:
          "När flera slags arbeten ska samordnas, till exempel vid en tillbyggnad eller en större ombyggnad. Då ansvarar ett företag för både projektering och utförande, och du slipper hålla ihop avtal med varje hantverkare.",
      },
      {
        question: "Vad händer om priset eller tidsplanen behöver ändras?",
        answer:
          "Vi hör av oss, förklarar vad som behöver ändras och går igenom konsekvenserna för priset och slutdatumet. Vi gör ändringen först när vi är överens med dig.",
        link: quoteGuide,
      },
      {
        question: "Vad ansvarar jag själv för?",
        answer:
          "Du ordnar bygglov om det behövs. Om styrelsen i din bostadsrättsförening eller fastighetsägaren behöver godkänna arbetet ansöker du om det inför byggstart.",
        link: permitGuide,
      },
    ],
  },
  {
    slug: "badrumsrenovering",
    title: "Badrumsrenovering",
    summary:
      "Vi renoverar badrum med plats för det du behöver i vardagen. Tillsammans går vi igenom var dusch, handfat och förvaring passar bäst.",
    image: "/images/bathroom.jpg",
    imageAlt: "Fristående badkar framför en grå vägg med gröna växter",
    faqs: [
      {
        question: "Hur lång tid tar en badrumsrenovering?",
        answer:
          "Tiden beror bland annat på hur mycket vi behöver riva och om vatten eller avlopp ska flyttas. Inför byggstart går vi igenom tidsplanen och hur länge du behöver klara dig utan badrummet.",
        link: bathroomGuide,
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
      {
        question: "Kan jag flytta toaletten eller duschen?",
        answer:
          "Ofta går det, men avloppet måste luta rätt och golvet är inte alltid tillräckligt djupt. Vi kontrollerar det innan du bestämmer planlösningen. Sitter golvbrunn och toalett kvar blir det mindre att riva.",
      },
      {
        question: "Behöver jag föreningens tillstånd?",
        answer:
          "Ja, om ledningar för vatten och avlopp eller ventilationen ska ändras. Fråga också vilka intyg styrelsen vill ha efteråt, så att det är klart innan vi börjar.",
        link: cooperativeGuide,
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
        alt: "Mörkt hörnkök med ugn, trägolv och stor vit taklampa",
      },
      {
        src: "/images/kitchen/kitchen-3.png",
        alt: "Mörkt kök med bänkskiva i trä, vitt kakel och vitrinskåp",
      },
    ],
    faqs: [
      {
        question: "Hur lång tid tar en köksrenovering?",
        answer:
          "Det beror på leveranserna och om vi behöver flytta el, vatten eller avlopp. Vi går igenom när det gamla köket ska tas ur bruk och när du kan använda det nya.",
      },
      {
        question: "Vad påverkar priset på ett nytt kök?",
        answer:
          "Skåp, luckor och bänkskiva kan kosta väldigt olika. Sedan beror priset på hur mycket som ska rivas, om vatten, avlopp och el ska flyttas och om golv och väggar ska göras om samtidigt.",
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
      {
        question: "Behöver jag föreningens tillstånd för ett nytt kök?",
        answer:
          "Ja, om du ändrar ledningar för vatten, avlopp eller gas, ändrar ventilationen eller öppnar en bärande vägg. Nya luckor på de gamla stommarna brukar du inte behöva fråga om. Vänta med att beställa köket tills styrelsen har svarat.",
        link: cooperativeGuide,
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
    gallery: [{ src: "/images/projects/nytt-golv/06.jpg", alt: "Trägolvet i samma bostad, fram till köket" }],
    faqs: [
      {
        question: "Vad gör ni innan ni lägger golvet?",
        answer:
          "Vi kontrollerar underlaget och ser om det behöver jämnas ut. Vi mäter också vid dörrar och trösklar så att det nya golvet får rätt höjd.",
      },
      {
        question: "Ska jag välja parkett, laminat eller klinker?",
        answer:
          "Parkett har ett ytskikt av trä och kan ofta slipas när det har blivit slitet. Laminat står emot repor bra men går inte att slipa. Klinker tål vatten och passar i hall och badrum, men känns kallt utan golvvärme.",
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
        link: floorGuide,
      },
      {
        question: "Får jag lägga vilket golv som helst i en bostadsrätt?",
        answer:
          "Fråga föreningen först. Många har krav på hur mycket stegljud som får höras hos grannen under. Det kan avgöra vilket golv och underlag du kan välja.",
        link: cooperativeGuide,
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
    gallery: [
      { src: "/images/projects/altan-arbete/02.jpg", alt: "Altanens svängda trappsteg sedda från gräset" },
      { src: "/images/projects/altan-arbete/05.jpg", alt: "Altangolvet med trappstegen längst bort" },
    ],
    faqs: [
      {
        question: "Behöver en altan bygglov?",
        answer:
          "Ofta inte. Inom detaljplan får den utan bygglov vara högst 1,8 meter hög om den ligger inom 3,6 meter från huset, och högst 1,2 meter längre bort. Bygger du närmare tomtgränsen än 4,5 meter behövs grannens skriftliga medgivande. Kommunen kan ha andra regler för din tomt, så fråga där först. Behövs bygglov ordnar du det innan vi börjar.",
        link: permitGuide,
      },
      {
        question: "Behöver jag bygglov för staket eller plank?",
        answer:
          "Ett vanligt staket kräver inte bygglov. Ett plank är högre och tätare. Inom detaljplan får det utan bygglov vara högst 1,8 meter högt inom 3,6 meter från huset, och högst 1,2 meter längre bort. Står det närmare tomtgränsen än 4,5 meter behövs grannens skriftliga medgivande. Fråga kommunen vad som gäller på din tomt.",
        link: permitGuide,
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
  {
    slug: "tillbyggnad",
    title: "Tillbyggnad",
    summary:
      "Vi bygger ut villor och fritidshus när ett rum till behövs. Vi planerar hur golv, tak och fasad ska möta huset som redan står där.",
    image: "/images/projects/tillbyggnad-ingaro/05.jpg",
    imageAlt: "Väggreglar och tak på plats i en tillbyggnad på Ingarö",
    gallery: [
      { src: "/images/projects/tillbyggnad-ingaro/04.jpg", alt: "Golvbjälklag på plintar intill huset" },
      { src: "/images/projects/tillbyggnad-ingaro/02.jpg", alt: "Tillbyggnadens vägg med vindskydd intill den gula fasaden" },
      { src: "/images/projects/tillbyggnad-ingaro/03.jpg", alt: "Tillbyggnaden på plintar intill det befintliga huset" },
    ],
    faqs: [
      {
        question: "Behöver en tillbyggnad bygglov?",
        answer:
          "Ofta inte vid ett småhus. Tillbyggnaden får vara högst 30 kvadratmeter och inte högre än husets taknock, och den ska stå minst 4,5 meter från tomtgränsen om grannen inte har godkänt något annat skriftligt. Det som tidigare har byggts till utan lov räknas in. Fråga kommunen vad som gäller hos dig. Behövs bygglov ordnar du det innan vi börjar.",
        link: permitGuide,
      },
      {
        question: "Behöver jag anmäla tillbyggnaden till kommunen?",
        answer:
          "Ja, om du drar in vatten och avlopp, sätter in en eldstad eller ändrar ventilationen. Det kan också behövas när husets bärande delar eller brandskydd påverkas. Anmälan ska vara klar innan arbetet börjar.",
      },
      {
        question: "Kan vi bo kvar medan ni bygger?",
        answer:
          "Mycket av arbetet sker utanför huset. Det märks mest när vi öppnar ytterväggen mot den nya delen. Vi går igenom när det ska ske och vilka rum som berörs.",
      },
      {
        question: "Vad påverkar priset på en tillbyggnad?",
        answer:
          "Storleken, marken och grunden, antalet fönster och om rummet ska ha vatten och avlopp. Det spelar också roll hur mycket av det gamla huset som behöver ändras där delarna möts.",
      },
      {
        question: "Tar ni hand om hela bygget?",
        answer:
          "Ja, vi kan göra tillbyggnaden som en totalentreprenad. Då ansvarar vi för projektering och utförande enligt avtalet, och du har en kontaktperson.",
        link: { label: "Totalentreprenad", href: "/tjanster/totalentreprenad" },
      },
    ],
  },
  {
    slug: "takrenovering",
    title: "Takrenovering",
    summary:
      "Vi lägger om tak med tegelpannor. Vi går igenom läkten och pappen under pannorna och passar in taket runt kupor, fönster och skorsten.",
    image: "/images/projects/takrenovering-lidingo/01.jpg",
    imageAlt: "Rött tegeltak på ett radhus med byggställning",
    gallery: [
      { src: "/images/projects/takrenovering-lidingo/03.jpg", alt: "Ny takpapp läggs över det gamla underlaget på radhusets tak" },
      { src: "/images/projects/takrenovering-lidingo/02.jpg", alt: "Takkupa och gammal papp när tegelpannorna är borta" },
    ],
    faqs: [
      {
        question: "Hur ser jag att taket behöver läggas om?",
        answer:
          "Titta efter pannor som är spruckna eller har glidit isär och efter fläckar på undersidan av taket uppe på vinden. Pappen och läkten under pannorna kan vara slitna även när pannorna ser hela ut.",
      },
      {
        question: "Kan de gamla pannorna läggas tillbaka?",
        answer:
          "Ibland. Tegelpannor kan hålla längre än pappen och läkten under. Vi lyfter av pannorna, ser vilka som är hela och går igenom med dig om de räcker eller om taket behöver nya.",
      },
      {
        question: "Behövs bygglov för att byta tak?",
        answer:
          "Normalt inte på ett småhus, inte ens om du byter material eller färg. Kommunen kan ha andra regler där husen är särskilt värdefulla, så fråga där först. Väger det nya taket mer än det gamla måste vi veta att stommen klarar vikten.",
      },
      {
        question: "Kan vi sätta in takfönster samtidigt?",
        answer:
          "Ja, det är ett bra tillfälle eftersom pannorna ändå är borta. Ett fönster som får plats mellan två takstolar är enklast. Behöver en takstol kapas ska en konstruktör räkna på det först.",
        link: atticGuide,
      },
      {
        question: "Vad påverkar priset på ett nytt tak?",
        answer:
          "Takets yta, lutning och höjd, och hur många kupor, fönster och skorstenar som pannorna ska passas in mot. Priset beror också på vad vi hittar under pannorna och på om de gamla går att använda igen.",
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
