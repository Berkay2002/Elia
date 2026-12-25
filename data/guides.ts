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
    /** Shows the heights and distances for decks and fences as a drawing. */
    drawing?: boolean;
    facts?: Array<{ title: string; text: string }>;
    list?: string[];
    link?: { label: string; href: string };
  }>;
  /** Every rule in the guide must be found in one of these. */
  sources: Array<{ label: string; href: string }>;
  /** True when the rules depend on the municipality or the housing association. */
  localRules?: boolean;
  /** Day the text was last compared with the sources, YYYY-MM-DD. */
  checked: string;
  services: Array<Service["slug"]>;
  projects: string[];
};

const boverket = "https://www.boverket.se/sv/byggande/bygglov-rivningslov-marklov-och-anmalan/vad-far-jag-bygga-utan-bygglov";

const asbestos = {
  label: "Boverket: asbest i byggnader",
  href: "https://www.boverket.se/sv/byggande/forebygg-fel-brister-skador/risker-byggande/asbest/",
};

const notification = {
  label: "Boverket: anmälningsplikt",
  href: "https://www.boverket.se/sv/PBL-kunskapsbanken/lov--byggande/anmalningsplikt/anmalan",
};

const housingAct = {
  label: "Bostadsrättslagen, 7 kap. 7 §",
  href: "https://lagen.nu/1991:614#K7P7",
};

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
        drawing: true,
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
            text: "Sammanlagt högst 30 kvadratmeter och inte högre än husets taknock. Det som tidigare har byggts till utan lov räknas in, till exempel en altan eller ett skärmtak.",
          },
          {
            title: "Förråd, gäststuga eller garage",
            text: "Högst 30 kvadratmeter per byggnad, 45 kvadratmeter sammanlagt och 4 meter upp till taknocken. Byggnaden ska vara mindre än huset. En friggebod eller ett attefallshus som redan står på tomten räknas in.",
          },
        ],
      },
      {
        heading: "Utanför detaljplan",
        text: [
          "Här finns inga särskilda mått för altaner. Plank behöver oftast bygglov bara om det står närmare gränsen än 4,5 meter. För tillbyggnader gäller samma 30 kvadratmeter.",
          "Förråd och andra fristående byggnader får vara upp till 50 kvadratmeter var, 65 sammanlagt och 4,5 meter höga. De ska vara mindre än huset. Kommunen kan svara på om din tomt ligger inom detaljplan.",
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
      { label: "Boverket: vad får jag bygga utan bygglov?", href: `${boverket}/` },
      { label: "Boverket: mur, plank, altan och annat", href: `${boverket}/mur-plank-altan-och-annat/` },
      { label: "Boverket: göra en tillbyggnad", href: `${boverket}/gora-en-tillbyggnad/` },
      { label: "Boverket: bygga en ny byggnad", href: `${boverket}/bygga-en-ny-byggnad/` },
    ],
    localRules: true,
    checked: "2026-12-25",
    services: ["altan-staket-uteplats", "totalentreprenad"],
    projects: ["altan-och-staket-vaxholm", "tillbyggnad-ingaro"],
  },
  {
    slug: "renovera-badrum",
    title: "Renovera badrum: ordning och intyg",
    description:
      "Så går en badrumsrenovering till, från rivning till färdig inredning. Läs vad du bör bestämma först och vilka intyg du ska spara till försäkringen.",
    h1: "Renovera badrum",
    lead: "Det som skyddar huset mot vatten syns inte när badrummet är klart. Därför är ordningen viktig, och därför ska du be om intyg på arbetet.",
    image: { src: "/images/projects/aterstallning-fuktskada/01.jpg", alt: "Nya golvreglar och en öppen vägg i ett rum som byggs upp igen efter en fuktskada" },
    sections: [
      {
        heading: "Bestäm det här först",
        list: [
          "Om dusch, toalett och handfat ska stå kvar. Flyttas de behöver golv och väggar oftast öppnas mer.",
          "Om du vill ha kakel och klinker eller våtrumsmatta.",
          "Var spegel, skåp, belysning och eluttag ska sitta. Väggen kan behöva förstärkas där något tungt ska hänga.",
          "Om tvättmaskinen ska få plats.",
        ],
      },
      {
        heading: "Ta reda på om det finns asbest",
        text: [
          "Om huset byggdes eller renoverades mellan 1940 och 1980 kan det finnas asbest i till exempel kakelfix, fog och lim under mattor. Det gäller alltså även äldre hus. Det är farligt att andas in dammet när materialet rivs. Bara ett prov ger säkert svar, så beställ det innan rivningen börjar.",
        ],
      },
      {
        heading: "Arbetet steg för steg",
        text: ["Ordningen kan skilja lite mellan olika badrum, men i stora drag ser den ut så här."],
        facts: [
          { title: "1. Rivning", text: "Först nu syns det hur väggar, golv och rör mår. Dolda fuktskador måste åtgärdas innan något byggs upp igen." },
          { title: "2. Rör och el", text: "Nya ledningar dras medan väggar och golv är öppna." },
          { title: "3. Väggar och golv", text: "Väggarna byggs upp och golvet får lutning mot golvbrunnen." },
          { title: "4. Tätskikt", text: "Tätskiktet hindrar vatten från att ta sig in i väggar och golv. Det måste vara tätt även i hörn, skarvar och runt rör." },
          { title: "5. Kakel, klinker eller matta", text: "En våtrumsmatta är tätskikt och golv i ett. Under kakel och klinker behövs ett eget tätskikt." },
          { title: "6. Inredning", text: "Sist monteras toalett, handfat, dusch, skåp och belysning." },
        ],
      },
      {
        heading: "Räkna med torktid",
        text: [
          "Spackel, tätskikt, fästmassa och fog behöver torka så länge som tillverkaren anger. Vissa dagar kan det därför se ut som att inget händer.",
          "Har du bara ett badrum behöver du ordna dusch och toalett någon annanstans under tiden.",
        ],
      },
      {
        heading: "Intyg och försäkring",
        text: [
          "Försäkringsbolagen kräver att arbetet är fackmässigt gjort. Det betyder att det följer byggreglerna, branschens regler för våtrum och tillverkarens anvisningar. Annars kan du bli utan ersättning vid en vattenskada.",
          "Fråga före byggstart vilka branschregler arbetet ska följa och vilka intyg du får. Rören och tätskiktet har var sitt intyg. Behöver något avvika från reglerna ska du få veta det innan det görs. Spara intygen, för du kan behöva dem den dag du säljer.",
        ],
      },
      {
        heading: "I ditt eget hus",
        text: [
          "Nya eller väsentligt ändrade installationer för vatten, avlopp eller ventilation ska anmälas till kommunen. Då får arbetet börja först när du har fått ett startbesked. Ska du flytta dusch eller toalett, fråga kommunen om det gäller dig.",
        ],
      },
      {
        heading: "I en bostadsrätt",
        text: ["Du behöver styrelsens tillstånd om rör eller ventilation ska ändras. Många föreningar vill också se intygen när arbetet är klart."],
        link: { label: "Läs om tillstånd i en bostadsrätt", href: "/guider/renovera-bostadsratt" },
      },
    ],
    sources: [
      { label: "Vägen till ett lyckat arbete, råd från branschen och försäkringsbolagen (pdf)", href: "https://sakervatten.se/wp-content/uploads/2024/02/vagen-till-ett-lyckat-arbete.pdf" },
      { label: "Boverket: fuktsäkerhet", href: "https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/hygien-halsa-och-miljo/fuktsakerhet/" },
      { label: "Bygghemma: renovering av badrum steg för steg", href: "https://www.bygghemma.se/reportage-och-guider/guide-renovering-av-badrum-steg-for-steg/" },
      asbestos,
      notification,
      housingAct,
    ],
    localRules: true,
    checked: "2026-12-25",
    services: ["badrumsrenovering"],
    projects: ["lagenhetsrenovering-sickla", "nytt-golv"],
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
      housingAct,
      { label: "Boverket: ändra fasad eller tak, om bärande delar", href: `${boverket}/andra-fasad-eller-tak/` },
    ],
    localRules: true,
    checked: "2026-12-25",
    services: ["koksrenovering", "badrumsrenovering", "golvlaggning"],
    projects: ["lagenhetsrenovering-sickla", "nytt-golv"],
  },
  {
    slug: "ta-bort-vagg",
    title: "Ta bort en vägg: bärande eller inte?",
    description:
      "Vill du öppna mellan kök och vardagsrum? Se hur du tar reda på om väggen är bärande, när arbetet ska anmälas och vad som gäller i en bostadsrätt.",
    h1: "Ta bort en vägg",
    lead: "Först behöver du veta om väggen bär något. Det avgör hur arbetet görs och om du behöver tillstånd eller göra en anmälan.",
    image: { src: "/images/projects/nytt-golv/03.jpg", alt: "Rum där trägolvet löper fram till ett vitt kök" },
    sections: [
      {
        heading: "Är väggen bärande?",
        text: [
          "En bärande innervägg håller uppe bjälklaget eller taket ovanför. Det går inte att avgöra säkert genom att knacka på den.",
          "Börja med ritningarna. De finns ofta hos kommunen, och i en bostadsrätt hos föreningen. Visar de inte svaret behöver en konstruktör titta på väggen.",
        ],
      },
      {
        heading: "I ditt eget hus",
        facts: [
          { title: "Väggen bär ingenting", text: "Du får riva den utan att anmäla det. Ändrar du samtidigt ventilation, vatten eller avlopp väsentligt behövs ändå en anmälan." },
          {
            title: "Du gör en öppning större",
            text: "Ingen anmälan behövs om de bärande delarna inte påverkas väsentligt, till exempel om balken som redan finns klarar belastningen.",
          },
          {
            title: "Väggen är bärande",
            text: "Påverkas husets bärande delar väsentligt måste du anmäla det till kommunen. Arbetet får börja först när du har fått ett startbesked.",
          },
          { title: "Det är en yttervägg", text: "Då kan det krävas bygglov. Fråga kommunen." },
        ],
      },
      {
        heading: "I en bostadsrätt",
        text: [
          "Är väggen bärande måste styrelsen ge tillstånd. Räkna med att den vill se en konstruktörs beräkning. Arbetet kan också behöva anmälas till kommunen.",
          "En vägg som inte bär något får du ofta ta bort utan tillstånd. Du behöver ändå tillstånd om rör eller ventilation ska ändras, om brandskyddet påverkas eller om lägenheten förändras väsentligt. Fråga därför styrelsen innan du river.",
        ],
        link: { label: "Läs om tillstånd i en bostadsrätt", href: "/guider/renovera-bostadsratt" },
      },
      {
        heading: "Planera resten av rummet",
        list: [
          "Finns det el, rör eller ventilation i väggen måste det flyttas.",
          "Golvet får ett hål där väggen stod. Ska samma golv löpa genom båda rummen är det enklast att byta det samtidigt.",
          "Bestäm var uttag och lampor ska sitta innan väggar och tak lagas och målas.",
        ],
      },
      {
        heading: "Så hjälper vi till",
        text: [
          "Vi tittar på väggen vid platsbesöket och planerar rivning, snickeri, målning och golv i rätt ordning. Du ordnar tillstånd och anmälan innan vi börjar.",
        ],
      },
    ],
    sources: [
      { label: "Boverket: ingrepp i husets bärande delar", href: `${boverket}/ingrepp-i-husets-barande-delar/` },
      notification,
      housingAct,
    ],
    localRules: true,
    checked: "2026-12-25",
    services: ["renovering-ombyggnad", "koksrenovering", "golvlaggning"],
    projects: ["lagenhetsrenovering-sickla", "nytt-golv"],
  },
  {
    slug: "slipa-eller-byta-golv",
    title: "Slipa eller byta golv?",
    description:
      "Tjockleken på träet avgör om ett slitet parkettgolv går att slipa. Se hur du mäter, när golvet behöver bytas och vad du bör fråga föreningen om.",
    h1: "Slipa eller byta golv?",
    lead: "Ett slitet trägolv går ofta att slipa. Mät träskiktet och titta efter skador, så vet du om det räcker eller om golvet behöver bytas.",
    image: { src: "/images/projects/nytt-golv/07.jpg", alt: "Möblerat vardagsrum med ljust trägolv, soffa och fönster mot balkongen" },
    sections: [
      {
        heading: "Mät träskiktet",
        text: [
          "Parkett består oftast av flera lager, och det är bara det översta som går att slipa. Du ser det från sidan vid en tröskel, runt ett rör eller bakom en golvsockel. Mät på flera ställen.",
        ],
        facts: [
          { title: "Under 1 millimeter", text: "Golvet går inte att slipa." },
          { title: "1 till 2,5 millimeter", text: "Låt en golvslipare bedöma golvet först." },
          { title: "Över 2,5 millimeter", text: "Det går normalt bra, om golvet är helt och tillverkaren inte avråder." },
          { title: "Massivt trä", text: "Här är det bara träet ovanför sponten, skarven mellan brädorna, som går att slipa." },
          { title: "Laminat", text: "Laminat går inte att slipa. När ytan är sliten byter du golvet." },
        ],
      },
      {
        heading: "När golvet behöver ses över",
        text: ["Slipning tar bort repor och gammal lack, men lagar inte det som är fel under ytan. Låt någon titta på golvet om:"],
        list: [
          "det har fuktskador eller brädorna har blivit skålformade",
          "det sviktar när du går på det",
          "flera stavar eller brädor har lossnat.",
        ],
      },
      {
        heading: "Om du byter golv",
        text: [
          "Ibland går det att lägga det nya golvet ovanpå det gamla. Det beror på hur jämnt och helt det gamla är, och på om dörrarna fortfarande går att öppna när golvet blir högre.",
          "Lades det gamla golvet mellan 1940 och 1980 kan det finnas asbest i plastmattor, golvplattor och limmet under dem. Det gäller även i äldre hus. Beställ ett prov innan golvet rivs.",
          "I en bostadsrätt frågar du föreningen innan du köper golvet. Många har krav på hur mycket stegljud som får höras hos grannen under, och det påverkar både golv och underlag.",
        ],
      },
    ],
    sources: [
      { label: "Bygghemma: slipa parkettgolv", href: "https://www.bygghemma.se/reportage-och-guider/slipa-parkettgolv/" },
      asbestos,
    ],
    checked: "2026-12-25",
    services: ["golvlaggning"],
    projects: ["nytt-golv", "parkett-och-golvsockling"],
  },
  {
    slug: "inreda-vind",
    title: "Inreda vinden till sovrum",
    description:
      "Ska vinden bli ett rum? Se vad du ska kontrollera först: ståhöjd, takstolar, golv och fukt. Läs också när arbetet ska anmälas till kommunen.",
    h1: "Inreda vinden",
    lead: "Taket avgör var du kan stå, var fönstren får plats och var förvaringen passar. Det här är bra att ta reda på innan du bestämmer dig.",
    image: { src: "/images/projects/vind-till-sovrum-lidingo/01.jpg", alt: "Vind på Lidingö med synliga takbjälkar, isolering och takfönster" },
    sections: [
      {
        heading: "Kontrollera först",
        facts: [
          {
            title: "Ståhöjd",
            text: "Isolering, golv och innertak tar plats. Räkna bort dem och mät sedan hur stor yta som blir kvar där du kan stå rak.",
          },
          {
            title: "Takstolar",
            text: "Bjälkar tvärs över vinden håller ofta ihop taket. De får inte kapas utan att en konstruktör har räknat på det.",
          },
          {
            title: "Golvet",
            text: "Ett vindsgolv är ofta byggt för att förvara saker på. Det kan behöva förstärkas för att klara ett rum.",
          },
          {
            title: "Trappa och utrymning",
            text: "Trappan tar plats på båda våningarna. Den som sover på vinden behöver också kunna ta sig ut vid brand, ofta genom ett fönster.",
          },
        ],
      },
      {
        heading: "Isolera utan att få in fukt",
        text: [
          "När vinden blir varm får den fuktiga inneluften inte nå det kalla yttertaket. Då kan det börja mögla. Därför behövs ett lufttätt skikt på insidan av isoleringen, och ofta en luftspalt mellan isoleringen och yttertaket.",
          "Titta efter mögel och röta innan du isolerar. Finns det måste orsaken åtgärdas först.",
        ],
      },
      {
        heading: "Takfönster",
        text: [
          "Ett takfönster som får plats mellan två takstolar kräver normalt varken bygglov eller anmälan. Behöver en takstol kapas kan du behöva göra en anmälan. Kommunen kan också ha strängare regler för hus i känsliga miljöer.",
        ],
      },
      {
        heading: "När ska det anmälas?",
        text: ["Att göra i ordning ett rum på vinden i ditt eget hus kräver normalt inte bygglov. Däremot ska du anmäla till kommunen och vänta på startbesked om du:"],
        list: [
          "påverkar husets bärande delar eller brandskydd väsentligt",
          "sätter in eller väsentligt ändrar ventilation, eldstad eller rökkanal",
          "drar in eller väsentligt ändrar vatten och avlopp.",
        ],
      },
      {
        heading: "Förvaring under snedtaket",
        text: [
          "På Lidingö gjorde vi om en vind till sovrum. Där taket är som lägst byggde vi byråer på plats och anpassade lådfronterna efter snedtaket. Mitten av rummet kunde användas till sovplats.",
        ],
      },
    ],
    sources: [
      { label: "Boverket: ingrepp i husets bärande delar", href: `${boverket}/ingrepp-i-husets-barande-delar/` },
      notification,
      { label: "Boverket: när inredning kräver bygglov", href: "https://www.boverket.se/sv/PBL-kunskapsbanken/lov--byggande/anmalningsplikt/bygglovbefriade-atgarder/inreda-ytterligare-en-bostad/" },
      { label: "Boverket: isolering och fukt på vinden", href: "https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/vind/" },
      { label: "Bygghemma: isolera vind", href: "https://www.bygghemma.se/reportage-och-guider/isolera-vind-skapa-mer-boendeyta-och-minska-varmeforlusterna/" },
      { label: "Boverket: utrymning via fönster", href: "https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/brandskydd/utrymning/antal-utrymningsvagar/" },
    ],
    localRules: true,
    checked: "2026-12-25",
    services: ["renovering-ombyggnad", "golvlaggning"],
    projects: ["vind-till-sovrum-lidingo", "takrenovering-lidingo"],
  },
  {
    slug: "jamfora-offerter",
    title: "Jämföra offerter från byggföretag",
    description:
      "Den lägsta siffran är inte alltid lägsta priset. Se vad som bör stå i en offert, vad fast och ungefärligt pris betyder och när tillägg får tas ut.",
    h1: "Jämföra offerter",
    lead: "Två offerter på samma jobb kan skilja mycket och ändå vara rimliga, om de inte innehåller samma sak. Så här ser du vad du faktiskt får för pengarna.",
    image: { src: "/images/projects/parkett-och-golvsockling/01.jpg", alt: "Nylagd parkett med vita golvsocklar mot mörka väggar" },
    sections: [
      {
        heading: "Ge alla samma underlag",
        text: [
          "Skriv en kort beskrivning av jobbet och skicka den till alla du frågar, med samma bilder och mått. Berätta också vad du vill köpa själv, till exempel kakel eller vitvaror.",
        ],
      },
      {
        heading: "Det här bör stå i offerten",
        list: [
          "Vad som ska göras i varje rum, och vad som inte ingår.",
          "Vem som köper materialet och i vilken prisklass det är räknat.",
          "Om rivning, bortforsling och städning är med.",
          "Om el och VVS ingår eller beställs för sig.",
          "När arbetet kan börja och ungefär när det är klart.",
          "Priset inklusive moms, och om det är fast eller ungefärligt.",
          "Hur ni gör om något behöver ändras under arbetet.",
        ],
      },
      {
        heading: "Vad prisorden betyder",
        facts: [
          { title: "Fast pris", text: "Ni har kommit överens om en summa för det arbete som beskrivs. Därför är beskrivningen lika viktig som siffran." },
          {
            title: "Ungefärligt pris",
            text: "Priset får normalt bli högst 15 procent högre, om ni inte har avtalat om en annan gräns.",
          },
          { title: "Löpande räkning", text: "Du betalar för den tid och det material som går åt. Be om ett takpris om du vill veta vad det som mest får kosta." },
        ],
      },
      {
        heading: "När något oväntat dyker upp",
        text: [
          "Bakom en vägg kan det finnas en skada som ingen kunde se. Behövs extra arbete ska företaget berätta det och fråga hur du vill göra. Det får bara sätta i gång utan ditt svar i särskilda fall, till exempel när det brådskar för att undvika en allvarlig skada.",
          "Extra arbete som har utförts på rätt sätt får läggas till på priset. Be om priset skriftligt innan du säger ja.",
        ],
      },
      {
        heading: "Vår offert",
        text: [
          "Den är kostnadsfri. Vi kommer hem till dig, går igenom vad du vill ändra och tar fram en offert med tidsplan. Behöver priset eller tiden ändras under arbetet gör vi det först när vi är överens med dig.",
        ],
      },
    ],
    sources: [{ label: "Konsumenttjänstlagen, 8 och 36 till 38 §§", href: "https://lagen.nu/1985:716#P36" }],
    checked: "2026-12-25",
    services: ["renovering-ombyggnad", "totalentreprenad"],
    projects: ["parkett-och-golvsockling", "altan-arbete"],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
