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
      "Haninge har en blandning av efterkrigsvillor, hus från 1970-talet och ny bebyggelse runt Handen och Vega. Äldre fastigheter innebär ofta stambyten och våtrumsrenovering, vilket vi har god vana av.",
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
      "Badrums- och våtrumsrenovering",
      "Renovering av lägenheter och radhus",
      "Ombyggnad och anpassning av ytor",
    ],
    context:
      "Jordbro har en stor andel flerbostadshus och radhus från miljonprogrammets era. Här är våtrumsrenovering och invändig modernisering vanligt, vilket vi har lång erfarenhet av.",
    faqs: [
      {
        question: "Utför ni badrums- och våtrumsrenovering i Jordbro?",
        answer:
          "Ja, vi utför badrums- och våtrumsrenovering och lämnar dokumentation efter slutfört arbete.",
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
          "Ett normalstort badrum tar oftast 3 till 5 veckor beroende på omfattning. Du får en tydlig tidsplan i offerten.",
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
          "Kontakta oss för ett kostnadsfritt platsbesök så återkommer vi med en tydlig offert och tidsplan.",
      },
    ],
  },
  {
    slug: "tyreso",
    name: "Tyresö",
    tagline: "Byggföretag för renovering och tillbyggnad i Tyresö",
    intro:
      "I Tyresö hjälper vi villa- och radhusägare med renovering, tillbyggnad och totalentreprenad, med hantverkare som tar helhetsansvar från första idé till färdigt resultat.",
    highlights: [
      "Tillbyggnad, uterum och altan",
      "Köks- och badrumsrenovering",
      "Totalentreprenad för villaprojekt",
    ],
    context:
      "Tyresö är en villatät kommun sydost om Stockholm med stor andel friliggande hus och radhus. Tillbyggnad, uterum och invändig renovering är vanliga projekt, och vi hjälper dig hela vägen från projektering och bygglov till slutbesiktning.",
    faqs: [
      {
        question: "Bygger ni till och om villor i Tyresö?",
        answer:
          "Ja, vi utför tillbyggnad, ombyggnad och renovering av villor och radhus i hela Tyresö, inklusive projektering och bygglov.",
      },
      {
        question: "Hur snabbt kan ni komma ut till Tyresö?",
        answer:
          "Vi gör oftast ett kostnadsfritt platsbesök inom några dagar och återkommer därefter med en tydlig offert och tidsplan.",
      },
    ],
  },
  {
    slug: "huddinge",
    name: "Huddinge",
    tagline: "Renovering och totalentreprenad i Huddinge",
    intro:
      "Vi hjälper privatpersoner, bostadsrättsföreningar och företag i Huddinge med renovering, ombyggnad och totalentreprenad, med tydlig projektledning genom hela projektet.",
    highlights: [
      "Lägenhets- och villarenovering",
      "Stambyte och badrumsrenovering",
      "Totalentreprenad och ombyggnad",
    ],
    context:
      "Huddinge är en av Stockholms största kommuner med allt från flerbostadshus i Flemingsberg och Vårby till villaområden i Stuvsta och Trångsund. Bredden gör att vi arbetar med både föreningar och enskilda villaägare.",
    faqs: [
      {
        question: "Arbetar ni med bostadsrättsföreningar i Huddinge?",
        answer:
          "Ja, vi utför stambyten, fasad- och renoveringsprojekt åt föreningar och fastighetsägare med tydlig projektledning och tidsplan.",
      },
      {
        question: "Renoverar ni kök och badrum i Huddinge?",
        answer:
          "Ja, vi utför köks- och badrumsrenovering i lägenheter, radhus och villor i hela Huddinge kommun.",
      },
    ],
  },
  {
    slug: "nacka",
    name: "Nacka",
    tagline: "Byggföretag för renovering och ombyggnad i Nacka",
    intro:
      "EA Bygg & Detalj utför renovering, ombyggnad och totalentreprenad i Nacka, med hantverk och tydlig projektledning från offert till slutbesiktning.",
    highlights: [
      "Villa- och lägenhetsrenovering",
      "Tillbyggnad och fasadarbete",
      "Snickeri och detaljarbete med hög finish",
    ],
    context:
      "Nacka växer snabbt med både nyproduktion på Sicklaön och etablerade villaområden i Saltsjö-Boo och Älta. Renovering och tillbyggnad i bebodda hus kräver god planering och respekt för grannar, vilket vi arbetar metodiskt med.",
    faqs: [
      {
        question: "Tar ni totalentreprenad i Nacka?",
        answer:
          "Ja, vid totalentreprenad tar vi helhetsansvar för projektering, bygglov, hantverkare och slutbesiktning.",
      },
      {
        question: "Renoverar ni villor i Saltsjö-Boo och Älta?",
        answer:
          "Ja, vi utför renovering, ombyggnad och tillbyggnad av villor och radhus i hela Nacka kommun.",
      },
    ],
  },
  {
    slug: "farsta",
    name: "Farsta",
    tagline: "Renovering och ombyggnad i Farsta",
    intro:
      "Vi hjälper boende i Farsta med renovering, badrum, kök och ombyggnad, med lokal närvaro och tydlig kommunikation genom hela projektet.",
    highlights: [
      "Köks- och badrumsrenovering",
      "Renovering av bostadsrätter",
      "Ombyggnad och anpassning av ytor",
    ],
    context:
      "Farsta i Stockholms söderort består till stor del av flerbostadshus och radhus från 1950- och 60-talen. Många kök och badrum är mogna för uppdatering, och vi hjälper dig modernisera med hållbara material och fackmässigt utförande.",
    faqs: [
      {
        question: "Renoverar ni lägenheter i Farsta?",
        answer:
          "Ja, vi utför renovering av lägenheter, kök och badrum åt både privatpersoner och föreningar i Farsta med omnejd.",
      },
      {
        question: "Hjälper ni till med materialval?",
        answer:
          "Ja, vi guidar dig kring kakel, inredning och ytskikt så att resultatet håller både i stil och funktion.",
      },
    ],
  },
  {
    slug: "botkyrka",
    name: "Botkyrka",
    tagline: "Byggföretag för renovering i Botkyrka",
    intro:
      "EA Bygg & Detalj utför renovering, ombyggnad och totalentreprenad i Botkyrka, för privatpersoner, föreningar och fastighetsägare i hela kommunen.",
    highlights: [
      "Lägenhets- och villarenovering",
      "Stambyte och badrumsrenovering",
      "Ombyggnad och tillbyggnad",
    ],
    context:
      "Botkyrka rymmer både flerbostadshus i Tumba, Hallunda och Norsborg och villaområden i Tullinge. Den blandade bebyggelsen gör att vi arbetar med allt från enskilda badrum till större ombyggnader åt föreningar.",
    faqs: [
      {
        question: "Vilka delar av Botkyrka arbetar ni i?",
        answer:
          "Vi arbetar i hela Botkyrka kommun, inklusive Tumba, Tullinge, Hallunda, Norsborg och Fittja.",
      },
      {
        question: "Tar ni renovering åt fastighetsägare i Botkyrka?",
        answer:
          "Ja, vi utför renovering, stambyte och ombyggnad åt både privatpersoner, föreningar och fastighetsägare.",
      },
    ],
  },
  {
    slug: "nynashamn",
    name: "Nynäshamn",
    tagline: "Byggföretag och renovering i Nynäshamn",
    intro:
      "I Nynäshamn hjälper vi villa- och fritidshusägare med renovering, tillbyggnad och totalentreprenad, med hantverkare som tar helhetsansvar från start till mål.",
    highlights: [
      "Renovering av villor och fritidshus",
      "Tillbyggnad, altan och fasad",
      "Köks- och badrumsrenovering",
    ],
    context:
      "Nynäshamn söder om Stockholm har en stor andel villor och fritidshus längs kusten. Här är renovering, tillbyggnad och uppgradering av äldre hus vanligt, och vi hjälper dig från projektering och bygglov till färdigt resultat.",
    faqs: [
      {
        question: "Åtar ni er projekt så långt söderut som Nynäshamn?",
        answer:
          "Ja, vi arbetar i hela Storstockholm och tar projekt i Nynäshamn med omnejd efter överenskommelse.",
      },
      {
        question: "Renoverar ni fritidshus i Nynäshamn?",
        answer:
          "Ja, vi utför renovering, tillbyggnad och ombyggnad av både permanent- och fritidshus i Nynäshamn.",
      },
    ],
  },
  {
    slug: "solna",
    name: "Solna",
    tagline: "Byggföretag för renovering och ombyggnad i Solna",
    intro:
      "EA Bygg & Detalj utför renovering, ombyggnad och totalentreprenad i Solna, åt privatpersoner, bostadsrättsföreningar och företag, med tydlig projektledning genom hela projektet.",
    highlights: [
      "Lägenhets- och kontorsrenovering",
      "Köks- och badrumsrenovering",
      "Ombyggnad för föreningar och fastighetsägare",
    ],
    context:
      "Solna är en tät kommun med blandning av äldre flerbostadshus i Råsunda och ny bebyggelse i Arenastaden och Hagastaden. Här är lägenhets- och lokalrenovering vanligt, och vi arbetar metodiskt i bebodda och verksamma fastigheter.",
    faqs: [
      {
        question: "Renoverar ni lägenheter och lokaler i Solna?",
        answer:
          "Ja, vi utför renovering av lägenheter, kontor och lokaler åt privatpersoner, föreningar och företag i hela Solna.",
      },
      {
        question: "Arbetar ni med bostadsrättsföreningar i Solna?",
        answer:
          "Ja, vi utför ombyggnad, stambyte och renoveringsprojekt åt föreningar och fastighetsägare med tydlig projektledning.",
      },
    ],
  },
  {
    slug: "sundbyberg",
    name: "Sundbyberg",
    tagline: "Renovering och ombyggnad i Sundbyberg",
    intro:
      "Vi hjälper boende, föreningar och företag i Sundbyberg med renovering, badrum, kök och ombyggnad, med lokal närvaro och tydlig kommunikation genom hela projektet.",
    highlights: [
      "Köks- och badrumsrenovering",
      "Lägenhetsrenovering i bostadsrätter",
      "Ombyggnad och anpassning av ytor",
    ],
    context:
      "Sundbyberg är en av landets tätaste kommuner med stor andel flerbostadshus och bostadsrätter, från äldre kvarter i centrala Sundbyberg till nyproduktion i Ursvik. Lägenhetsrenovering och ombyggnad är vanliga projekt här.",
    faqs: [
      {
        question: "Renoverar ni bostadsrätter i Sundbyberg?",
        answer:
          "Ja, vi utför renovering av lägenheter, kök och badrum åt både privatpersoner och föreningar i Sundbyberg.",
      },
      {
        question: "Hjälper ni till med materialval?",
        answer:
          "Ja, vi guidar dig kring kakel, inredning och ytskikt så att resultatet håller både i stil och funktion.",
      },
    ],
  },
  {
    slug: "taby",
    name: "Täby",
    tagline: "Byggföretag för renovering och tillbyggnad i Täby",
    intro:
      "I Täby hjälper vi villa- och radhusägare med renovering, tillbyggnad och totalentreprenad, med hantverkare som tar helhetsansvar från första idé till färdigt resultat.",
    highlights: [
      "Tillbyggnad, uterum och altan",
      "Köks- och badrumsrenovering",
      "Totalentreprenad för villaprojekt",
    ],
    context:
      "Täby norr om Stockholm är en villatät kommun med stor andel friliggande hus och radhus, samt ny bebyggelse runt Täby centrum och Arninge. Tillbyggnad och invändig renovering av villor är vanliga projekt som vi tar helhetsansvar för.",
    faqs: [
      {
        question: "Bygger ni till villor i Täby?",
        answer:
          "Ja, vi utför tillbyggnad, ombyggnad och renovering av villor och radhus i hela Täby, inklusive projektering och bygglov.",
      },
      {
        question: "Tar ni totalentreprenad i Täby?",
        answer:
          "Ja, vid totalentreprenad tar vi helhetsansvar för projektering, bygglov, hantverkare och slutbesiktning.",
      },
    ],
  },
  {
    slug: "sollentuna",
    name: "Sollentuna",
    tagline: "Renovering och totalentreprenad i Sollentuna",
    intro:
      "Vi hjälper privatpersoner, föreningar och företag i Sollentuna med renovering, ombyggnad och totalentreprenad, med tydlig projektledning genom hela projektet.",
    highlights: [
      "Villa- och lägenhetsrenovering",
      "Tillbyggnad och fasadarbete",
      "Köks- och badrumsrenovering",
    ],
    context:
      "Sollentuna norr om Stockholm rymmer både villaområden i Edsberg och Sjöberg och flerbostadshus runt Helenelund och Tureberg. Bredden gör att vi arbetar med allt från enskilda badrum till större tillbyggnader och ombyggnader.",
    faqs: [
      {
        question: "Renoverar ni villor i Sollentuna?",
        answer:
          "Ja, vi utför renovering, ombyggnad och tillbyggnad av villor och radhus i hela Sollentuna kommun.",
      },
      {
        question: "Arbetar ni med föreningar i Sollentuna?",
        answer:
          "Ja, vi utför renovering, stambyte och ombyggnad åt bostadsrättsföreningar och fastighetsägare.",
      },
    ],
  },
  {
    slug: "lidingo",
    name: "Lidingö",
    tagline: "Byggföretag för renovering och tillbyggnad på Lidingö",
    intro:
      "På Lidingö hjälper vi villaägare med renovering, tillbyggnad och totalentreprenad, med hantverk och noggrann finish från offert till slutbesiktning.",
    highlights: [
      "Villarenovering med hög finish",
      "Tillbyggnad, altan och fasad",
      "Köks- och badrumsrenovering",
    ],
    context:
      "Lidingö är en villatät ö öster om Stockholm med många äldre och påkostade hus. Renovering och tillbyggnad här ställer ofta höga krav på finish och materialval, vilket vi arbetar noggrant med genom hela projektet.",
    faqs: [
      {
        question: "Renoverar och bygger ni till villor på Lidingö?",
        answer:
          "Ja, vi utför renovering, ombyggnad och tillbyggnad av villor och radhus på hela Lidingö, inklusive projektering och bygglov.",
      },
      {
        question: "Hur får jag en offert?",
        answer:
          "Kontakta oss för ett kostnadsfritt platsbesök så återkommer vi med en tydlig offert och tidsplan.",
      },
    ],
  },
  {
    slug: "jarfalla",
    name: "Järfälla",
    tagline: "Renovering och ombyggnad i Järfälla",
    intro:
      "EA Bygg & Detalj utför renovering, ombyggnad och totalentreprenad i Järfälla, åt privatpersoner, föreningar och fastighetsägare i hela kommunen.",
    highlights: [
      "Lägenhets- och villarenovering",
      "Stambyte och badrumsrenovering",
      "Ombyggnad och tillbyggnad",
    ],
    context:
      "Järfälla nordväst om Stockholm rymmer flerbostadshus i Jakobsberg och Kallhäll, villaområden i Viksjö och kraftig nyproduktion i Barkarbystaden. Den blandade bebyggelsen gör att vi arbetar med både föreningar och enskilda villaägare.",
    faqs: [
      {
        question: "Vilka delar av Järfälla arbetar ni i?",
        answer:
          "Vi arbetar i hela Järfälla kommun, inklusive Jakobsberg, Kallhäll, Viksjö och Barkarby.",
      },
      {
        question: "Tar ni renovering åt fastighetsägare i Järfälla?",
        answer:
          "Ja, vi utför renovering, stambyte och ombyggnad åt både privatpersoner, föreningar och fastighetsägare.",
      },
    ],
  },
];

export function getArea(slug: string) {
  return areas.find((area) => area.slug === slug);
}
