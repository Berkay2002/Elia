// Kundomdömen hämtade från företagets Google-profil, lätt redigerade.
// Endast för visning på sidan. Sätt aldrig ut Review- eller
// AggregateRating-jsonld från denna data. Google visar inte rika
// resultat för egna omdömen om det lokala företaget.
export type Review = {
  author: string;
  rating: 5;
  text: string;
  context?: string;
  source: "google";
};

export const googleRating = { value: "5,0", count: 12 } as const;

export const reviews: Review[] = [
  {
    author: "Sanna",
    rating: 5,
    text: "Blixtsnabba svar på mail och snabb service och toppresultat! Från första kontakt till färdigställd kattsäkring av balkongen utan att borra i fasad.",
    context: "Balkong",
    source: "google",
  },
  {
    author: "Juliette",
    rating: 5,
    text: "Super bra kommunikation med deras snickare. Resultatet blev över förväntan, så rekommenderar verkligen EA Bygg & Detalj om ni är ute efter garanterat perfekt resultat.",
    context: "Renovering",
    source: "google",
  },
  {
    author: "Isabel",
    rating: 5,
    text: "Så nöjda med EA Bygg & Detalj. Har hjälpt oss med flera renoveringar i vårt hem.",
    context: "Hemrenovering",
    source: "google",
  },
  {
    author: "Ebbe",
    rating: 5,
    text: "Ni räddade min dag när ni ryckte in så snabbt och löste renoveringen efter vattenläckan. Tack igen!",
    context: "Akut hjälp",
    source: "google",
  },
  {
    author: "Alexander",
    rating: 5,
    text: "Vi anlitade EA Bygg & Detalj för lite små fix på vårt kontor och blev super nöjda!",
    context: "Kontorsservice",
    source: "google",
  },
  {
    author: "Matilda",
    rating: 5,
    text: "Stort tack till EA Bygg & Detalj som kunde utföra ett lite mindre jobb hos oss, som för oss gjorde en otroligt stor skillnad. Vi är så nöjda!",
    context: "Snickeri",
    source: "google",
  },
];
