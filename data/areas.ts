export type Area = {
  slug: string;
  name: string;
  /** Whole title in search results, without the company name. Keep it under about 60 characters. */
  title: string;
  /** Replaces the H1 "Byggföretag i <name>". */
  heading?: string;
  /** Two or three sentence intro with genuinely local context. */
  intro: string;
  /** Parts of the area that have no page of their own. The search on /omraden finds them. */
  parts?: string[];
  /** Typical projects in this area. */
  highlights: string[];
  /** Work elsewhere that suits this page. Shown after the projects we have done in the area. */
  projects?: string[];
  /** Local housing context that differentiates the page. */
  context: string;
  /** Area-specific FAQ. Feeds on-page content and FAQPage schema. */
  faqs: Array<{ question: string; answer: string; link?: { label: string; href: string } }>;
};

const haningeAdvice = {
  label: "Haninge kommun: råd för hus från olika tider (pdf)",
  href: "https://www.haninge.se/contentassets/44e92cc3b6374ed186a0e26c7b1c1509/haninges-karaktarsmiljoer.pdf",
};

// Local examples describe possible jobs. Only refer to completed work from the portfolio.
export const areas: Area[] = [
  {
    slug: "vega",
    name: "Vega",
    title: "Byggföretag i Vega | Renovering, förvaring och altan",
    intro:
      "I Vega hjälper vi dig att anpassa lägenheten eller radhuset efter hur du bor. Vi bygger bland annat om kök, ordnar förvaring och bygger altaner.",
    highlights: [
      "Platsbyggd förvaring i hall och kök",
      "Altaner och uteplatser",
      "Köks- och badrumsrenovering",
    ],
    projects: ["vind-till-sovrum-lidingo", "altan-arbete", "nytt-golv"],
    context:
      "Även i en ny bostad kan hallen bli trång eller köket sakna arbetsyta. Visa oss var det tar stopp i vardagen. Vi mäter på plats och går igenom vad som går att ändra med befintliga väggar och skåp kvar.",
    faqs: [
      {
        question: "Kan ni anpassa ett nybyggt radhus?",
        answer:
          "Ja. Visa gärna planritningen och peka ut vad du vill ändra. Vi tittar på hur nya snickerier och golv kan möta de befintliga.",
      },
      {
        question: "Tar ni även små snickerijobb?",
        answer:
          "Ja. Det kan räcka med att passa in ett skåp, sätta nya lister eller byta en bänkskiva. Skicka gärna en bild och ungefärliga mått.",
      },
    ],
  },
  {
    slug: "haninge",
    name: "Haninge",
    parts: ["Handen", "Vendelsö", "Vendelsömalm", "Dalarö", "Muskö"],
    title: "Byggföretag i Haninge | Renovering för villa, BRF och lokal",
    intro:
      "I Haninge renoverar vi bostäder, bygger till villor och anpassar lokaler. Vid större arbeten kan vi samordna hela bygget som totalentreprenör.",
    highlights: [
      "Stambyte och våtrumsrenovering i flerbostadshus",
      "Totalentreprenad för till- och påbyggnad",
      "Köks- och badrumsrenovering i villa och radhus",
    ],
    projects: ["tillbyggnad-ingaro", "lagenhetsrenovering-sickla", "altan-arbete"],
    context:
      "En förening som ska renovera flera trapphus behöver ett annat underlag än den som vill bygga om ett kök. Vi går igenom vilka ytor som berörs, när de kan vara tillgängliga och vilka beslut som behövs inför byggstart.",
    faqs: [
      {
        question: "Var i Haninge arbetar ni?",
        answer:
          "Vi arbetar i hela kommunen, bland annat i Handen, Vega, Jordbro, Brandbergen, Västerhaninge och Tungelsta.",
      },
      {
        question: "Vad behöver ni för att lämna offert till en BRF?",
        answer:
          "Beskriv vilka utrymmen det gäller och när styrelsen ska fatta beslut. Ange gärna hur många lägenheter som berörs så att vi kan planera tillträde och etapper.",
      },
    ],
  },
  {
    slug: "stockholm",
    name: "Stockholm",
    parts: ["Södermalm", "Östermalm", "Vasastan", "Kungsholmen", "Norrmalm", "Gamla stan", "Hammarby sjöstad", "Enskede", "Årsta", "Älvsjö", "Bandhagen", "Högdalen", "Hägersten", "Liljeholmen", "Aspudden", "Skarpnäck", "Bagarmossen", "Johanneshov", "Bromma", "Vällingby", "Hässelby", "Spånga", "Kista"],
    title: "Renovering i Söderort och Stockholms innerstad",
    heading: "Renovering och bygg i Söderort och innerstan",
    intro:
      "Vi renoverar lägenheter, bygger om kontor och tar oss an större entreprenader i Stockholm. Många av våra uppdrag finns i Söderort.",
    highlights: [
      "Lägenhetsrenovering i Söderort",
      "Anpassning av kontor och lokaler",
      "Totalentreprenad vid ombyggnad",
    ],
    projects: ["lagenhetsrenovering-sickla", "nytt-golv", "aterstallning-fuktskada"],
    context:
      "När huset är i bruk planerar vi in leveranser och rivning med hänsyn till boende och verksamheter. Vi går igenom vilka tider som fungerar och vilka ytor som måste vara tillgängliga under arbetet.",
    faqs: [
      {
        question: "Var i Stockholm arbetar ni?",
        answer:
          "Vi tar uppdrag i hela staden: i innerstan, i Söderort som Enskede, Älvsjö och Hägersten och i Västerort som Bromma, Vällingby och Kista.",
      },
      {
        question: "Vad behöver ni veta om en lägenhet i innerstan?",
        answer:
          "Ange adress och våningsplan och berätta om det finns hiss och var det går att lasta av material. Fråga också föreningen vilka tider det är tillåtet att arbeta i huset.",
      },
      {
        question: "Måste föreningen godkänna renoveringen?",
        answer:
          "Ja, om arbetet rör en bärande vägg, ledningar för vatten, avlopp eller värme, ventilationen eller något annat som förändrar lägenheten väsentligt. Du söker tillståndet hos styrelsen innan vi börjar.",
        link: { label: "Renovera i bostadsrätt", href: "/guider/renovera-bostadsratt" },
      },
      {
        question: "Vem söker bygglov vid totalentreprenad?",
        answer:
          "Du ordnar bygglov om det behövs. Vi ansvarar för projektering och samordnar arbetet enligt avtalet.",
      },
    ],
  },
  {
    slug: "vasterhaninge",
    name: "Västerhaninge",
    parts: ["Krigslida", "Ribby"],
    title: "Byggföretag i Västerhaninge | Renovering och tillbyggnad",
    intro:
      "Behöver ni ett rum till eller bättre kontakt med trädgården? I Västerhaninge bygger vi till villor och radhus och hjälper till med altaner och uterum.",
    highlights: [
      "Tillbyggnad och attefallshus",
      "Köks- och badrumsrenovering",
      "Uterum, altan och fasadarbete",
    ],
    projects: ["tillbyggnad-ingaro", "altan-arbete", "altan-och-staket-vaxholm"],
    context:
      "Vid en tillbyggnad börjar vi med övergången mellan huset och den nya delen. Var ska öppningen sitta? Hur ska golven mötas? De svaren hjälper oss att planera arbetet innan vi börjar bygga.",
    faqs: [
      {
        question: "Var på tomten passar en tillbyggnad bäst?",
        answer:
          "Haninge kommun råder till att inte bygga till mot gatan när huset är från 1940- till 1980-talet. Ett uterum eller ett extra rum får ofta plats åt trädgården i stället. Vi tittar på tomten och huset tillsammans med dig vid besöket.",
        link: haningeAdvice,
      },
      {
        question: "Vem söker bygglov i Västerhaninge?",
        answer:
          "Om tillbyggnaden kräver bygglov ansöker du själv hos Haninge kommun. Det gäller även när du anlitar oss för totalentreprenad.",
      },
    ],
  },
  {
    slug: "jordbro",
    name: "Jordbro",
    title: "Byggföretag i Jordbro | Renovering av lägenhet och radhus",
    intro:
      "I Jordbro renoverar vi lägenheter, radhus och kedjehus åt boende, föreningar och fastighetsägare. Vi tar ett enskilt rum eller hela ombyggnaden.",
    highlights: [
      "Badrum och våtrum",
      "Köksrenovering i lägenheter och radhus",
      "Ändrad planlösning",
    ],
    projects: ["lagenhetsrenovering-sickla", "parkett-och-golvsockling", "aterstallning-fuktskada"],
    context:
      "Radhusen och kedjehusen i norra Jordbro är från 1970- och 1980-talet. Ska både kök och badrum renoveras i ett sådant hus behöver vi veta om ni bor kvar under tiden. Vi planerar i vilken ordning rummen blir klara och när vatten och el behöver stängas av.",
    faqs: [
      {
        question: "Kan ni renovera badrummet i min lägenhet?",
        answer:
          "Ja. Vi går igenom planlösning, tätskikt och inredning med dig. Vi stämmer också av vilken dokumentation du behöver efteråt.",
      },
      {
        question: "Vad behöver jag ordna om jag hyr bostaden?",
        answer:
          "De flesta lägenheter i centrala Jordbro är hyresrätter. Hyr du behöver du fastighetsägarens godkännande innan vi börjar. Fråga också vem som betalar, och om du måste återställa bostaden när du flyttar.",
      },
    ],
  },
  {
    slug: "brandbergen",
    name: "Brandbergen",
    title: "Byggföretag i Brandbergen | Renovering av kök och badrum",
    intro:
      "I Brandbergen renoverar vi kök och badrum och bygger om lägenheter. Vi börjar med att se vad du vill behålla och vad du vill ha mer plats för.",
    highlights: [
      "Köks- och badrumsrenovering",
      "Renovering av bostadsrätter",
      "Snickeri och inredningsdetaljer",
    ],
    projects: ["lagenhetsrenovering-sickla", "nytt-golv", "golvlaggning-tragolv"],
    context:
      "Bostäderna i Brandbergen byggdes till stor del mellan 1969 och 1976. Är köket kvar från den tiden kan en flyttad skåprad ge mer arbetsyta utan att väggarna behöver rivas. Vi tittar på hur dörrar och lådor öppnas och var ni behöver kunna gå förbi varandra.",
    faqs: [
      {
        question: "Kan det finnas asbest i lägenheten?",
        answer:
          "Ja, det är möjligt. Om huset byggdes eller renoverades mellan 1940 och 1980 kan det finnas asbest i till exempel kakelfix, fog och lim under mattor. Fråga föreningen eller fastighetsägaren vad de vet om huset. Bara ett prov ger säkert svar, och det ska tas innan något rivs.",
        link: { label: "Boverket: asbest i byggnader", href: "https://www.boverket.se/sv/byggande/forebygg-fel-brister-skador/risker-byggande/asbest/" },
      },
      {
        question: "Kan ni hjälpa mig att välja material?",
        answer:
          "Ja. Vi jämför till exempel hur olika bänkskivor passar med dina skåp, hur de sköts och vad de kostar.",
      },
    ],
  },
  {
    slug: "tungelsta",
    name: "Tungelsta",
    title: "Byggföretag i Tungelsta | Nybygge, tillbyggnad, renovering",
    intro:
      "I Tungelsta hjälper vi dig att bygga nytt, bygga till eller renovera huset. Vi kan samordna hela arbetet från projektering till slutbesiktning.",
    highlights: [
      "Tillbyggnad och nybyggnation",
      "Uterum, altan och fasad",
      "Köks- och badrumsrenovering",
    ],
    projects: ["tillbyggnad-ingaro", "takrenovering-lidingo", "altan-arbete"],
    context:
      "I Tungelsta finns villor från 1910- till 1940-talet, ofta med träpanel, spröjsade fönster och tegeltak. Ska ett sådant hus byggas till tittar vi först på takets lutning, panelen och golvhöjden, så att den nya delen passar ihop med huset.",
    faqs: [
      {
        question: "Kan ni samordna ett nybygge i Tungelsta?",
        answer:
          "Ja, vi tar oss an nybyggen och tillbyggnader som totalentreprenör. Du ordnar eventuellt bygglov. Vi håller byggmöten och följer upp arbetet med besiktningar.",
      },
      {
        question: "Vad ska jag tänka på om jag bygger till ett äldre hus?",
        answer:
          "Haninge kommun råder till att tillbyggnaden är mindre än huset och följer dess stil. Kommunen vill också helst slippa garage vid gatan och plank som stänger av tomten. Fråga bygglovsavdelningen tidigt om vad som gäller för ditt hus.",
        link: haningeAdvice,
      },
    ],
  },
  {
    slug: "tyreso",
    name: "Tyresö",
    parts: ["Bollmora", "Trollbäcken", "Krusboda", "Tyresö strand"],
    title: "Byggföretag i Tyresö | Renovering, altan och tillbyggnad",
    intro:
      "I Tyresö bygger vi altaner och uterum och renoverar villor och radhus. Vi hjälper dig även när projektet omfattar både huset och uteplatsen.",
    highlights: [
      "Tillbyggnad, uterum och altan",
      "Köks- och badrumsrenovering",
      "Totalentreprenad för villaprojekt",
    ],
    projects: ["altan-arbete", "tillbyggnad-ingaro", "staket-vaxholm"],
    context:
      "En uteplats ska fungera från köksdörren ända ut i trädgården. Visa oss var du vill få plats med matbordet och var du brukar gå. Då kan vi placera trappor och räcken så att det finns plats att passera.",
    faqs: [
      {
        question: "Kan ni bygga till en villa i Tyresö?",
        answer:
          "Ja. Vi går igenom hur den nya delen ska ansluta till huset och vad som behöver ändras invändigt. Du ordnar bygglov om det behövs.",
      },
      {
        question: "Vad tittar ni på vid ett besök inför ett altanbygge?",
        answer:
          "Vi mäter höjden vid dörren och ser hur marken lutar. Sedan går vi igenom trädäckets storlek, placeringen av trappan och vilka material du vill använda.",
      },
    ],
  },
  {
    slug: "huddinge",
    name: "Huddinge",
    parts: ["Stuvsta", "Flemingsberg", "Segeltorp", "Skogås", "Trångsund", "Vårby", "Snättringe"],
    title: "Byggföretag i Huddinge | Renovering för villa och BRF",
    intro:
      "I Huddinge hjälper vi villaägare, bostadsrättsföreningar och företag att bygga om. Det kan gälla ett kök i Stuvsta eller flera lägenheter i Flemingsberg.",
    highlights: [
      "Lägenhets- och villarenovering",
      "Stambyte och badrumsrenovering",
      "Totalentreprenad och ombyggnad",
    ],
    projects: ["lagenhetsrenovering-sickla", "takrenovering-lidingo", "parkett-och-golvsockling"],
    context:
      "När flera hushåll berörs av samma renovering behöver styrelsen veta när vi behöver komma in i varje lägenhet. Vi går igenom ordningen på arbetet och vilka besked de boende behöver inför varje etapp.",
    faqs: [
      {
        question: "Kan ni ta fram en offert för flera lägenheter?",
        answer:
          "Ja. Ange antal lägenheter, vad som är gemensamt för alla och vilka arbeten som skiljer sig åt. Då kan vi gå igenom omfattningen med styrelsen.",
      },
      {
        question: "Renoverar ni även enskilda kök och badrum?",
        answer:
          "Ja, vi tar också mindre uppdrag i hela Huddinge. Beskriv vad du vill byta och om vatten, avlopp eller el behöver flyttas.",
      },
    ],
  },
  {
    slug: "nacka",
    name: "Nacka",
    parts: ["Sickla", "Saltsjöbaden", "Saltsjö-Boo", "Älta", "Fisksätra", "Orminge", "Björknäs"],
    title: "Byggföretag i Nacka | Renovering av lägenhet och villa",
    intro:
      "I Nacka renoverar vi lägenheter och bygger till villor. I Sickla har vi renoverat en hel lägenhet med nya golv, målning och snickerier.",
    highlights: [
      "Renovering av villor och lägenheter",
      "Tillbyggnad och fasadarbete",
      "Golv, lister och platsbyggda snickerier",
    ],
    projects: ["tillbyggnad-ingaro"],
    context:
      "I lägenheten i Sickla skulle alla rum få nya ytskikt. Vi planerade rivning, målning och golvläggning i samma projekt och passade in snickerierna mot de nya ytorna. Längre ner kan du se bilder från arbetet.",
    faqs: [
      {
        question: "Kan ni ta hela lägenhetsrenoveringen?",
        answer:
          "Ja. Vi går igenom vad som ska göras i varje rum och samordnar hantverkarna. Vid totalentreprenad ansvarar vi även för projekteringen. Du ordnar de godkännanden som behövs.",
      },
      {
        question: "Arbetar ni även i Saltsjö-Boo och Älta?",
        answer:
          "Ja, vi tar uppdrag i hela Nacka kommun. Vi renoverar och bygger till villor och radhus och bygger altaner och staket.",
      },
    ],
  },
  {
    slug: "farsta",
    name: "Farsta",
    parts: ["Sköndal", "Hökarängen", "Gubbängen", "Larsboda", "Fagersjö"],
    title: "Byggföretag i Farsta | Renovering och ändrad planlösning",
    intro:
      "I Farsta renoverar vi lägenheter och radhus. Vi kan öppna mellan kök och vardagsrum, ändra planlösningen och bygga förvaring på plats.",
    highlights: [
      "Köks- och badrumsrenovering",
      "Renovering av bostadsrätter",
      "Ombyggnad och anpassning av ytor",
    ],
    projects: ["vind-till-sovrum-lidingo", "lagenhetsrenovering-sickla", "nytt-golv"],
    context:
      "Innan vi ändrar en öppning går vi igenom hur rummen ska möbleras. Det kan vara viktigt att få plats med ett högskåp på ena sidan och en bokhylla på den andra. Då behöver vi känna till båda måtten från början.",
    faqs: [
      {
        question: "Behöver jag prata med föreningen före renoveringen?",
        answer:
          "Stäm av dina planer med styrelsen. Om arbetet kräver ett godkännande ansvarar du för att söka det innan vi börjar.",
      },
      {
        question: "Kan ni passa in förvaring i en befintlig nisch?",
        answer:
          "Ja, vi mäter på plats och går igenom vad som ska få plats, hur djupa hyllorna behöver vara och åt vilket håll dörrarna kan öppnas.",
      },
    ],
  },
  {
    slug: "botkyrka",
    name: "Botkyrka",
    parts: ["Tumba", "Tullinge", "Hallunda", "Norsborg", "Fittja", "Alby", "Grödinge"],
    title: "Byggföretag i Botkyrka | Renovering av bostad och lokal",
    intro:
      "I Botkyrka renoverar vi bostäder och lokaler, från enstaka rum till större ombyggnader, åt privatpersoner, föreningar och fastighetsägare.",
    highlights: [
      "Lägenhets- och villarenovering",
      "Stambyte och badrumsrenovering",
      "Ombyggnad och tillbyggnad",
    ],
    projects: ["lagenhetsrenovering-sickla", "tillbyggnad-ingaro", "golvlaggning-tragolv"],
    context:
      "Om flera rum eller lägenheter ska renoveras kan vi planera arbetet i etapper. Berätta vilka delar som behöver vara i bruk under tiden och om det finns ett datum då någon ska flytta in.",
    faqs: [
      {
        question: "Vilka delar av Botkyrka arbetar ni i?",
        answer:
          "Vi arbetar i hela kommunen, bland annat i Tumba, Tullinge, Hallunda, Norsborg och Fittja.",
      },
      {
        question: "Kan en fastighetsägare få hjälp att samordna flera arbeten?",
        answer:
          "Ja. Vi kan till exempel samordna golvläggning, målning och köksmontage och gå igenom varje etapp med er innan nästa tar vid.",
      },
    ],
  },
  {
    slug: "nynashamn",
    name: "Nynäshamn",
    parts: ["Ösmo", "Sorunda", "Stora Vika", "Torö"],
    title: "Byggföretag i Nynäshamn | Renovering av villa och fritidshus",
    intro:
      "I Nynäshamn tar vi oss an renoveringar och tillbyggnader av villor och fritidshus. Vi bygger också altaner och staket som passar huset och tomten.",
    highlights: [
      "Renovering av villor och fritidshus",
      "Tillbyggnad, altan och fasad",
      "Köks- och badrumsrenovering",
    ],
    projects: ["altan-och-staket-vaxholm", "tillbyggnad-ingaro", "staket-vaxholm"],
    context:
      "Om du bor på annan ort delar vi upp planeringen i det som går att diskutera utifrån bilder och det vi behöver se på plats. Vi kommer överens om tillträde och hur vi håller kontakten medan arbetet pågår.",
    faqs: [
      {
        question: "Kan vi börja med bilder av fritidshuset?",
        answer:
          "Ja. Skicka gärna en översiktsbild och en närbild av det du vill ändra. Ange var huset ligger och när du har möjlighet att träffas där.",
      },
      {
        question: "Kan ni bygga om både huset och altanen?",
        answer:
          "Ja, vi kan planera arbetena tillsammans. Om en ytterdörr ska flyttas påverkar det till exempel hur altanen och trappan behöver utformas.",
      },
    ],
  },
  {
    slug: "solna",
    name: "Solna",
    parts: ["Råsunda", "Huvudsta", "Hagalund", "Bergshamra", "Frösunda"],
    title: "Byggföretag i Solna | Renovering av kontor och lägenhet",
    intro:
      "I Solna anpassar vi kontor, renoverar lägenheter och bygger om gemensamma utrymmen. Vi planerar arbetet efter vad som behöver hållas öppet.",
    highlights: [
      "Lägenhets- och kontorsrenovering",
      "Köks- och badrumsrenovering",
      "Ombyggnad för föreningar och fastighetsägare",
    ],
    projects: ["lagenhetsrenovering-sickla", "parkett-och-golvsockling", "vind-till-sovrum-lidingo"],
    context:
      "När ett kontor ska få nya mötesrum behöver vi veta var människor rör sig och vilka arbetsplatser som ska vara kvar. Vi går igenom förslaget med er innan vi sätter upp väggar eller ändrar dörröppningar.",
    faqs: [
      {
        question: "Kan vi arbeta kvar på kontoret under ombyggnaden?",
        answer:
          "Det beror på vilka delar som berörs. Vi ser om arbetet kan delas upp och går igenom vilka moment som kan kräva ett tillfälligt avbrott.",
      },
      {
        question: "Kan ni hjälpa vår förening med gemensamma utrymmen?",
        answer:
          "Ja. Berätta vad ni vill ändra i exempelvis entréer eller trapphus. Vi stämmer av när de boende behöver kunna passera och hur vi kan planera arbetet.",
      },
    ],
  },
  {
    slug: "sundbyberg",
    name: "Sundbyberg",
    parts: ["Ursvik", "Hallonbergen", "Rissne", "Duvbo"],
    title: "Byggföretag i Sundbyberg | Renovering av lägenhet och lokal",
    intro:
      "I Sundbyberg renoverar vi lägenheter och bygger om lokaler, från centrum till Ursvik. Vi hjälper även föreningar när flera bostäder berörs.",
    highlights: [
      "Köks- och badrumsrenovering",
      "Lägenhetsrenovering i bostadsrätter",
      "Ombyggnad och anpassning av ytor",
    ],
    projects: ["nytt-golv", "lagenhetsrenovering-sickla", "golvlaggning-tragolv"],
    context:
      "Vid en lägenhetsrenovering är det bra att tidigt gå igenom hiss, trapphus och plats för leveranser. Det påverkar hur vi får in allt från långa golvbrädor till en hel bänkskiva.",
    faqs: [
      {
        question: "Vad behöver jag förbereda inför en köksrenovering?",
        answer:
          "Visa oss vad du vill behålla och vad du vill flytta. Har du en ritning eller mått på nya vitvaror får du gärna skicka dem inför besöket.",
      },
      {
        question: "Kan ni lägga nytt golv utan att byta trösklar?",
        answer:
          "Vi tittar på nivåerna mellan rummen och hur mycket utrymme det finns under dörrarna. Då kan vi bedöma vilka trösklar som går att behålla.",
      },
    ],
  },
  {
    slug: "taby",
    name: "Täby",
    parts: ["Näsbypark", "Roslags Näsby", "Viggbyholm", "Arninge", "Gribbylund", "Hägernäs"],
    title: "Byggföretag i Täby | Tillbyggnad och renovering av villa",
    intro:
      "I Täby bygger vi om och till villor och radhus. Vi kan hjälpa dig att få ett extra rum, ett större kök eller en uteplats med direkt utgång från huset.",
    highlights: [
      "Tillbyggnad, uterum och altan",
      "Köks- och badrumsrenovering",
      "Totalentreprenad för villaprojekt",
    ],
    projects: ["altan-och-staket-vaxholm", "tillbyggnad-ingaro", "takrenovering-lidingo"],
    context:
      "För att få ett rum till kan det ibland räcka att ändra planlösningen. Vi tittar på hur du använder huset i dag och vad en ombyggnad respektive en tillbyggnad skulle innebära.",
    faqs: [
      {
        question: "Kan ni bygga ut köket mot trädgården?",
        answer:
          "Vi börjar med att titta på fasaden, marknivån och var köket ligger i dag. Sedan går vi igenom hur den nya delen skulle kunna ansluta till resten av huset.",
      },
      {
        question: "Kan ni ta ansvar för hela bygget?",
        answer:
          "Ja, vid totalentreprenad samordnar vi projektering och hantverkare och följer upp bygget fram till slutbesiktningen. Du ordnar eventuellt bygglov.",
      },
    ],
  },
  {
    slug: "sollentuna",
    name: "Sollentuna",
    parts: ["Edsberg", "Sjöberg", "Rotebro", "Tureberg", "Häggvik", "Helenelund", "Norrviken"],
    title: "Byggföretag i Sollentuna | Renovering, golv och tillbyggnad",
    intro:
      "I Sollentuna renoverar och bygger vi om åt villaägare, föreningar och företag. Det kan gälla ett nytt golv i lägenheten eller en tillbyggnad i etapper.",
    highlights: [
      "Villa- och lägenhetsrenovering",
      "Tillbyggnad och fasadarbete",
      "Köks- och badrumsrenovering",
    ],
    projects: ["nytt-golv", "takrenovering-lidingo", "tillbyggnad-ingaro"],
    context:
      "När delar av huset ska vara kvar behöver gammalt och nytt mötas på ett genomtänkt sätt. Vi jämför till exempel höjden på golven, bredden på listerna och hur dörrarna öppnas mellan rummen.",
    faqs: [
      {
        question: "Renoverar ni villor i Edsberg och Sjöberg?",
        answer:
          "Ja, vi arbetar i hela Sollentuna. Vi kan bland annat bygga om kök, lägga nya golv och bygga till huset.",
      },
      {
        question: "Kan vår förening planera renoveringen i etapper?",
        answer:
          "Ja. Berätta vilka delar av fastigheten som berörs och vad ni vill prioritera. Vi går igenom tillträde, ordningsföljd och tider tillsammans med styrelsen.",
      },
    ],
  },
  {
    slug: "lidingo",
    name: "Lidingö",
    parts: ["Brevik", "Käppala", "Gåshaga", "Skärsätra", "Larsberg", "Torsvik"],
    title: "Byggföretag på Lidingö | Renovering av villa, vind och tak",
    intro:
      "På Lidingö renoverar vi villor och bygger till. Här har vi bland annat gjort om en vind till sovrum och renoverat ett tak med lertegel.",
    highlights: [
      "Vindsrenovering och platsbyggd förvaring",
      "Takrenovering och tillbyggnad",
      "Köks- och badrumsrenovering",
    ],
    context:
      "På vinden fick förvaringen plats där taket var som lägst. Vi byggde byråer på plats och lät lådfronterna följa snedtakets linjer. Det gav utrymme för både sovrum och förvaring på samma våningsplan.",
    faqs: [
      {
        question: "Kan ni anpassa snickerier till ett snedtak?",
        answer:
          "Ja. Vi mäter takets lutning och ser hur långt lådor och dörrar kan öppnas. Sedan går vi igenom vilka mått som passar det du vill förvara.",
        link: { label: "Inreda vinden", href: "/guider/inreda-vind" },
      },
      {
        question: "Tar ni även tillbyggnader på Lidingö?",
        answer:
          "Ja. Vi kan samordna arbetet från projektering till slutbesiktning. Du ordnar bygglov om det behövs.",
      },
    ],
  },
  {
    slug: "jarfalla",
    name: "Järfälla",
    parts: ["Jakobsberg", "Kallhäll", "Viksjö", "Barkarby"],
    title: "Byggföretag i Järfälla | Renovering av bostad och kontor",
    intro:
      "I Järfälla renoverar vi bostäder åt privatpersoner och fastighetsägare och bygger om kontor och gemensamma utrymmen åt företag och föreningar.",
    highlights: [
      "Lägenhets- och villarenovering",
      "Stambyte och badrumsrenovering",
      "Ombyggnad och tillbyggnad",
    ],
    projects: ["lagenhetsrenovering-sickla", "parkett-och-golvsockling", "aterstallning-fuktskada"],
    context:
      "Behöver en lägenhet bli klar mellan utflyttning och inflyttning? Ange när den blir tillgänglig och vilket datum den behöver vara klar. Då kan vi se vilka arbeten som ryms inom tiden och vilka material som behöver beställas först.",
    faqs: [
      {
        question: "Vilka delar av Järfälla arbetar ni i?",
        answer:
          "Vi tar uppdrag i hela kommunen, bland annat i Jakobsberg, Kallhäll, Viksjö och Barkarby.",
      },
      {
        question: "Kan vi få en offert för flera liknande lägenheter?",
        answer:
          "Ja. Skicka gärna en planritning och beskriv vad som ska göras i varje lägenhet. Markera om någon bostad behöver andra material eller ett annat upplägg.",
      },
    ],
  },
  {
    slug: "vaxholm",
    name: "Vaxholm",
    parts: ["Resarö", "Rindö", "Kullön"],
    title: "Byggföretag i Vaxholm | Altan, staket och renovering",
    intro:
      "I Vaxholm har vi byggt altan, staket och grindar. Vi renoverar också villor och fritidshus, bygger till dem och lägger nya golv.",
    highlights: [
      "Altan och trädäck",
      "Staket och grindar",
      "Renovering och tillbyggnad",
    ],
    context:
      "Längs ett hus i Vaxholm byggde vi en altan med ett vitt staket intill. Marken var ojämn, så vi anpassade stommen för att trädäcket skulle bli plant. Vi har också byggt ett spjälstaket med dubbla grindar vid en infart. Du ser bilder från båda längre ner.",
    faqs: [
      {
        question: "Kan ni bygga altan och staket samtidigt?",
        answer:
          "Ja. Då planerar vi höjden på trädäcket och staketet tillsammans och bestämmer var trappor och grindar ska sitta innan vi börjar.",
      },
      {
        question: "Vad behöver ni veta om tomten?",
        answer:
          "Skicka gärna bilder och berätta hur marken lutar. Beskriv också hur man tar sig fram till huset och var det går att lasta av virke. Det påverkar hur vi planerar arbetet.",
      },
      {
        question: "Behöver jag bygglov för ett staket i Vaxholm?",
        answer:
          "Ett vanligt staket kräver inte bygglov. Ett plank är högre och tätare och kan göra det, beroende på höjd och placering. Fråga Vaxholms stad vad som gäller på din tomt. Behövs bygglov ordnar du det innan vi börjar.",
      },
    ],
  },
  {
    slug: "varmdo",
    name: "Värmdö",
    parts: ["Gustavsberg", "Ingarö", "Hemmesta", "Stavsnäs", "Djurö", "Mölnvik"],
    title: "Byggföretag på Värmdö | Tillbyggnad, altan och renovering",
    intro:
      "På Värmdö renoverar vi hus och fritidshus och bygger altaner. På Ingarö har vi varit med och byggt till ett hus, från grund till tak och fasad.",
    highlights: [
      "Tillbyggnad av hus och fritidshus",
      "Altan, trappor och staket",
      "Köks- och badrumsrenovering",
    ],
    projects: ["altan-och-staket-vaxholm"],
    context:
      "Tillbyggnaden på Ingarö står på plintar intill det befintliga huset. Först kom golvbjälklaget på plats, sedan väggarna och taket. På bilderna längre ner ser du hur den nya delen möter den gamla fasaden. Den övergången behöver vara genomtänkt innan bygget börjar.",
    faqs: [
      {
        question: "Var på Värmdö arbetar ni?",
        answer:
          "Vi tar uppdrag i hela kommunen, bland annat i Gustavsberg och på Ingarö.",
      },
      {
        question: "Kan ni bygga till ett fritidshus?",
        answer:
          "Ja. Vi tittar på hur huset är grundlagt, vilken höjd golvet har och var den nya delen kan ansluta. Du ordnar bygglov om det behövs.",
      },
      {
        question: "Vad ska jag skicka med i min förfrågan?",
        answer:
          "Bilder på huset från flera håll räcker långt, och gärna en ritning om du har en. Berätta också hur man tar sig till tomten och var det går att lasta av material.",
      },
    ],
  },
];

export function getArea(slug: string) {
  return areas.find((area) => area.slug === slug);
}
