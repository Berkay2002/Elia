export type Area = {
  slug: string;
  name: string;
  /** Short tagline for cards and meta descriptions. */
  tagline: string;
  /** Two or three sentence intro with genuinely local context. */
  intro: string;
  /** Typical projects in this area. */
  highlights: string[];
  /** Local housing context that differentiates the page. */
  context: string;
  /** Area-specific FAQ. Feeds on-page content and FAQPage schema. */
  faqs: Array<{ question: string; answer: string }>;
};

// NOTE: Copy is written for a local Haninge builder. Verify factual claims
// (response times, scope, prices) with the client before launch.
export const areas: Area[] = [
  {
    slug: "vega",
    name: "Vega",
    tagline: "Byggföretag och renovering i Vega",
    intro:
      "Vega är vår hemmaplan. EA Bygg & Detalj sitter mitt i området och hjälper både nyinflyttade i radhusen och villaägare med renovering, ombyggnad och totalentreprenad.",
    highlights: [
      "Renovering av nyproducerade radhus och bostadsrätter",
      "Inglasning av altan och uteplats",
      "Köks- och badrumsrenovering med korta restider",
    ],
    context:
      "Vega är ett av Stockholms snabbast växande bostadsområden med mycket nyproduktion. Många hus är fortfarande inom garantitid, vilket ställer krav på dokumenterat och fackmässigt utfört arbete.",
    faqs: [
      {
        question: "Hur snabbt kan ni komma ut till ett projekt i Vega?",
        answer:
          "Eftersom vi har vår bas i Vega kan vi oftast göra ett platsbesök inom några dagar och vara på plats med kort varsel under projektets gång.",
      },
      {
        question: "Tar ni mindre renoveringsjobb i Vega?",
        answer:
          "Ja. Vi tar allt från ett enskilt badrum eller kök till kompletta ombyggnader och totalentreprenader.",
      },
    ],
  },
  {
    slug: "haninge",
    name: "Haninge",
    tagline: "Renovering och totalentreprenad i Haninge kommun",
    intro:
      "Vi är ett lokalt byggföretag i Haninge kommun och hjälper privatpersoner, bostadsrättsföreningar och företag med renovering, ombyggnad och totalentreprenad i hela kommunen.",
    highlights: [
      "Stambyte och våtrumsrenovering i flerbostadshus",
      "Totalentreprenad för till- och påbyggnad",
      "Köks- och badrumsrenovering i villa och radhus",
    ],
    context:
      "Haninge har en blandning av efterkrigsvillor, hus från 1970-talet och ny bebyggelse runt Handen och Vega. Äldre fastigheter innebär ofta stambyten och våtrum enligt branschreglerna BBV och GVK, vilket vi arbetar efter.",
    faqs: [
      {
        question: "Vilka delar av Haninge arbetar ni i?",
        answer:
          "Vi arbetar i hela Haninge kommun, inklusive Handen, Vega, Jordbro, Brandbergen, Västerhaninge och Tungelsta.",
      },
      {
        question: "Hjälper ni bostadsrättsföreningar i Haninge?",
        answer:
          "Ja, vi utför stambyten, fasad- och våtrumsprojekt åt föreningar och fastighetsägare med tydlig projektledning och tidsplan.",
      },
    ],
  },
  {
    slug: "stockholm",
    name: "Stockholm",
    tagline: "Byggföretag för renovering och ombyggnad i Stockholm söderort",
    intro:
      "EA Bygg & Detalj utför renovering, ombyggnad och totalentreprenad i Stockholm med fokus på söderort. Vi kombinerar hantverk med tydlig projektledning från offert till slutbesiktning.",
    highlights: [
      "Lägenhets- och villarenovering i söderort",
      "Totalentreprenad med ansvar för hela projektet",
      "Snickeri och detaljarbete med hög finish",
    ],
    context:
      "Stockholm söderort spänner från sekelskifteslägenheter till moderna bostadsrätter. Renovering i bebodda fastigheter kräver god planering, dammskydd och respekt för grannar, och vi arbetar metodiskt och håller arbetsplatsen ren.",
    faqs: [
      {
        question: "Åtar ni er projekt i centrala Stockholm?",
        answer:
          "Vi fokuserar på Stockholm söderort och Haninge, men tar projekt i hela Storstockholm efter överenskommelse.",
      },
      {
        question: "Kan ni hantera bygglov och projektering i Stockholm?",
        answer:
          "Ja, vid totalentreprenad tar vi ansvar för projektering, bygglovsansökan och kontakt med kommunen.",
      },
    ],
  },
  {
    slug: "vasterhaninge",
    name: "Västerhaninge",
    tagline: "Renovering och byggservice i Västerhaninge",
    intro:
      "Vi hjälper villa- och radhusägare i Västerhaninge med renovering, tillbyggnad och totalentreprenad, med hantverkare som kan området och korta restider.",
    highlights: [
      "Tillbyggnad och attefallshus",
      "Köks- och badrumsrenovering",
      "Uterum, altan och fasadarbete",
    ],
    context:
      "Västerhaninge består till stor del av friliggande villor och radhus där tillbyggnad, attefallshus och uterum är vanliga projekt. Vi hjälper dig hela vägen från idé och bygglov till färdig byggnation.",
    faqs: [
      {
        question: "Bygger ni attefallshus i Västerhaninge?",
        answer:
          "Ja, vi projekterar och uppför attefallshus och tillbyggnader, inklusive anmälan till kommunen.",
      },
      {
        question: "Kan ni hjälpa till med bygglov?",
        answer:
          "Ja, vid totalentreprenad sköter vi bygglovsritningar och kontakten med Haninge kommun.",
      },
    ],
  },
  {
    slug: "jordbro",
    name: "Jordbro",
    tagline: "Byggföretag för renovering i Jordbro",
    intro:
      "EA Bygg & Detalj utför renovering, våtrumsarbete och ombyggnad i Jordbro, för privatpersoner, föreningar och fastighetsägare.",
    highlights: [
      "Badrums- och våtrumsrenovering enligt branschregler",
      "Renovering av lägenheter och radhus",
      "Ombyggnad och anpassning av ytor",
    ],
    context:
      "Jordbro har en stor andel flerbostadshus och radhus från miljonprogrammets era. Här är våtrumsrenovering och invändig modernisering vanligt, och vi arbetar enligt BBV och GVK för fackmässiga och försäkringsgilla resultat.",
    faqs: [
      {
        question: "Utför ni våtrum med tätskiktsintyg i Jordbro?",
        answer:
          "Ja, vi arbetar enligt branschreglerna BBV och GVK och lämnar dokumentation och intyg efter slutfört arbete.",
      },
      {
        question: "Renoverar ni hyres- och bostadsrätter?",
        answer:
          "Ja, vi utför renovering åt både privatpersoner, föreningar och fastighetsägare i Jordbro.",
      },
    ],
  },
  {
    slug: "brandbergen",
    name: "Brandbergen",
    tagline: "Renovering och ombyggnad i Brandbergen",
    intro:
      "Vi hjälper boende i Brandbergen med renovering, badrum, kök och ombyggnad, med lokal närvaro och tydlig kommunikation genom hela projektet.",
    highlights: [
      "Köks- och badrumsrenovering",
      "Renovering av bostadsrätter",
      "Snickeri och inredningsdetaljer",
    ],
    context:
      "Brandbergen domineras av flerbostadshus och radhus från 1970-talet. Många kök och badrum är mogna för uppdatering, och vi hjälper dig modernisera med hållbara material och fackmässigt utförande.",
    faqs: [
      {
        question: "Hur lång tid tar en badrumsrenovering i Brandbergen?",
        answer:
          "Ett normalstort badrum tar oftast 3 till 5 veckor beroende på omfattning. Du får en tidsplan med fast pris i offerten.",
      },
      {
        question: "Hjälper ni till med materialval?",
        answer:
          "Ja, vi guidar dig kring kakel, inredning och ytskikt så att resultatet håller både i stil och funktion.",
      },
    ],
  },
  {
    slug: "tungelsta",
    name: "Tungelsta",
    tagline: "Byggföretag och tillbyggnad i Tungelsta",
    intro:
      "I Tungelsta hjälper vi villaägare med renovering, tillbyggnad och totalentreprenad, med hantverkare som tar helhetsansvar från start till mål.",
    highlights: [
      "Tillbyggnad och nybyggnation",
      "Uterum, altan och fasad",
      "Köks- och badrumsrenovering",
    ],
    context:
      "Tungelsta är ett grönt villaområde med trädgårdsstadskaraktär där tillbyggnad, uterum och nybyggnation är vanligt. Vi hjälper dig från projektering och bygglov till färdigt resultat.",
    faqs: [
      {
        question: "Tar ni totalentreprenad för nybyggnation i Tungelsta?",
        answer:
          "Ja, vi tar helhetsansvar för nybyggnation och tillbyggnad: projektering, bygglov, hantverkare och slutbesiktning.",
      },
      {
        question: "Hur får jag en offert?",
        answer:
          "Kontakta oss för ett kostnadsfritt platsbesök så återkommer vi med en tydlig offert med fast pris och tidsplan.",
      },
    ],
  },
];

export function getArea(slug: string) {
  return areas.find((area) => area.slug === slug);
}
