export const audiences = [
  {
    key: "privat",
    label: "Privatperson",
    heading: "Hemma hos dig",
    intro: "Vill du få plats med ett matbord i köket, lägga om golvet eller bygga en altan? Vi börjar med hur du vill använda ytan och vad som ska vara kvar.",
    advice: "Ungefärliga mått räcker för ett första samtal. Berätta gärna om det är något du vill bevara eller kunna använda under arbetet.",
    example: "Vi vill renovera köket i vår lägenhet i Stockholm och behålla det gamla trägolvet.",
    action: "Begär kostnadsfri offert",
  },
  {
    key: "brf",
    label: "BRF",
    heading: "För er förening",
    intro: "När styrelsen tar in offerter behöver det vara lätt att se vad som ingår. Vi går igenom vilka utrymmen som berörs, när vi behöver tillträde och hur arbetet kan delas upp.",
    advice: "Ange vilka utrymmen det gäller, hur många som berörs och när styrelsen behöver offerten.",
    example: "Vi vill renovera två trapphus i Solna, ett i taget. Styrelsen behöver en offert före nästa möte.",
    action: "Offert för er BRF",
  },
  {
    key: "foretag",
    label: "Företag",
    heading: "För verksamheten",
    intro: "Behöver ni fler mötesrum eller en annan planlösning? Vi planerar ombyggnaden med er utifrån hur ni använder lokalen och vilka delar som behöver vara öppna.",
    advice: "Ange gärna lokalens storlek, era öppettider och vilka ytor ni behöver kunna använda under arbetet.",
    example: "Vi behöver två nya mötesrum på kontoret i Nacka. Kan vi jobba kvar under tiden?",
    action: "Offert för företaget",
  },
] as const;

export function getAudience(key?: string | null) {
  return audiences.find((item) => item.key === key) ?? audiences[0];
}

export function forAudience(path: string, key: string) {
  if (key === "privat") return path;
  return `${path}${path.includes("?") ? "&" : "?"}kund=${key}`;
}
