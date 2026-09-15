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
      "Renovering och ombyggnad förbättrar funktion, känsla och kvalitet i befintliga bostäder och lokaler. EA Bygg & Detalj planerar och utför arbetet med tydlig dialog från start till färdigt resultat.",
    image: "/images/projects/lagenhetsrenovering-sickla/01.jpg",
    imageAlt: "Renoverad lägenhet med nya ytor och golv",
    faqs: [
      {
        question: "Utför ni renoveringar i Stockholm?",
        answer:
          "Ja, EA Bygg & Detalj utför renoveringar och ombyggnader i hela Storstockholm.",
      },
      {
        question: "Kan privatpersoner begära kostnadsfri offert?",
        answer:
          "Ja, privatpersoner och företag kan kontakta EA Bygg & Detalj för offert eller rådgivning inför renovering, ombyggnad och snickeriarbeten.",
      },
    ],
  },
  {
    slug: "totalentreprenad",
    title: "Totalentreprenad",
    summary:
      "Totalentreprenad ger en tydlig ansvarspunkt för byggprojektet. EA Bygg & Detalj samordnar planering, yrkesgrupper, utförande och kvalitetssäkring.",
    image: "/images/house-construction.jpg",
    imageAlt: "Hus under byggnation med trästomme",
    faqs: [
      {
        question: "Vad ingår i en totalentreprenad?",
        answer:
          "En totalentreprenad kan omfatta planering, samordning av yrkesgrupper, utförande, uppföljning och kvalitetssäkring. Exakt omfattning bestäms efter projektets behov.",
      },
      {
        question: "Varför välja en totalentreprenör?",
        answer:
          "En totalentreprenör ger en tydligare kontaktväg, minskar risken för missförstånd och gör det enklare att samordna tidplan, hantverkare och kvalitet.",
      },
    ],
  },
  {
    slug: "badrumsrenovering",
    title: "Badrumsrenovering",
    summary:
      "Ett badrum ska klara vatten och ånga i decennier. Vi renoverar badrum med våtrumstätning enligt branschregler, kakel, klinker och inredning, med tydlig tidsplan.",
    image: "/images/bathroom.jpg",
    imageAlt: "Nytt badrum med kakel och våtrumstätning",
    faqs: [
      {
        question: "Hur lång tid tar en badrumsrenovering?",
        answer:
          "Ett normalstort badrum tar oftast 3 till 5 veckor beroende på omfattning. Du får en tydlig tidsplan i offerten.",
      },
      {
        question: "Utför ni våtrumstätning enligt branschregler?",
        answer:
          "Ja, våtrumsarbetet utförs enligt gällande branschregler och dokumenteras inför besiktning.",
      },
      {
        question: "Vad kostar en badrumsrenovering?",
        answer:
          "Priset beror på badrummets storlek, material och omfattning. Efter ett kostnadsfritt platsbesök får du en tydlig offert.",
      },
    ],
  },
  {
    slug: "koksrenovering",
    title: "Köksrenovering",
    summary:
      "Vi hjälper dig med hela köksrenoveringen: nya skåp, bänkskiva, golv och samordnat el- och VVS-arbete, med en kontakt genom hela projektet.",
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
          "De flesta kök är klara 2 till 4 veckor efter att material och kök har levererats. Du får en tydlig tidsplan i offerten.",
      },
      {
        question: "Hjälper ni till med val av kök och material?",
        answer:
          "Ja, vi guidar dig kring kökslösning, material och leverantörer så att stil, funktion och budget hänger ihop.",
      },
      {
        question: "Kan ni samordna el och VVS?",
        answer:
          "Ja, vi samordnar alla yrkesgrupper från snickeri och el till VVS, med en kontakt genom hela projektet.",
      },
    ],
  },
  {
    slug: "golvlaggning",
    title: "Golvläggning och parkett",
    summary:
      "Parkett, laminat eller klinker. Vi jämnar underlaget, lägger golvet med raka skarvar och monterar golvsockling och övergångslister på plats.",
    image: "/images/projects/nytt-golv/04.jpg",
    imageAlt: "Nytt trägolv i hela bostaden",
    faqs: [
      {
        question: "Vad är viktigast för ett bra golvresultat?",
        answer:
          "Ett jämnt och torrt underlag. Vi justerar och spacklar underlaget innan golvet läggs, så att ytan blir jämn och håller över tid.",
      },
      {
        question: "Lägger ni både parkett, laminat och klinker?",
        answer:
          "Ja, vi lägger de flesta golvtyper och monterar golvsockling och övergångslister på plats.",
      },
      {
        question: "Måste det gamla golvet bort först?",
        answer:
          "Ofta, men ibland kan nytt golv läggas ovanpå befintligt. Vi bedömer underlaget vid platsbesöket och föreslår bästa lösning.",
      },
    ],
  },
  {
    slug: "altan-staket-uteplats",
    title: "Altan, staket och uteplats",
    summary:
      "Vi bygger altaner, trädeck och staket med stabil underkonstruktion och material som klarar svenska vintrar, anpassat efter tomtens nivåer.",
    image: "/images/projects/altan-arbete/01.jpg",
    imageAlt: "Nybyggd altan i trä",
    faqs: [
      {
        question: "Behöver en altan bygglov?",
        answer:
          "De flesta altaner kräver inget bygglov, men läge, höjd och avstånd till tomtgräns kan påverka. Vi hjälper dig att kontrollera vad som gäller på din tomt.",
      },
      {
        question: "Vilket träslag passar för en altan?",
        answer:
          "Tryckimpregnerad furu är ett prisvärt val, medan lärk och thermoträ håller längre med mindre underhåll. Vi hjälper dig välja efter budget och skötsel.",
      },
      {
        question: "Hur länge håller en altan i trä?",
        answer:
          "Med rätt underhåll håller en altan i trä i många år. Vi går igenom skötselråden när projektet är klart.",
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
