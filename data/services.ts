export type Service = {
  slug: "renovering-ombyggnad" | "totalentreprenad";
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  faqs: Array<{ question: string; answer: string }>;
};

export const services: Service[] = [
  {
    slug: "renovering-ombyggnad",
    title: "Renovering och ombyggnad",
    summary:
      "Renovering och ombyggnad förbättrar funktion, känsla och kvalitet i befintliga bostäder och lokaler. EA Bygg & Detalj planerar och utför arbetet med tydlig dialog från start till färdigt resultat.",
    image: "/images/bathroom.jpg",
    imageAlt: "Renoverat badrum med modern inredning",
    faqs: [
      {
        question: "Utför ni renoveringar i Haninge och Stockholm?",
        answer:
          "Ja, EA Bygg & Detalj utför renoveringar och ombyggnader i Vega, Haninge, Stockholm söderort och närliggande delar av Stockholms län.",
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
];

export function getService(slug: Service["slug"]) {
  const service = services.find((item) => item.slug === slug);
  if (!service) {
    throw new Error(`Missing service: ${slug}`);
  }
  return service;
}
