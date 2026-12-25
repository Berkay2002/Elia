# Projekt: bilder och publicering

Referensprojekten på sidan drivs av `data/projects.ts` och bilderna i
`public/images/projects/<slug>/`. Varje projekt är en bildmapp och en post i
datafilen.

## Bildkonvention

- Lägg bilder i `public/images/projects/<slug>/01.jpg`, `02.jpg`, `03.jpg` ...
- Nollställda tvåsiffriga nummer, gemener, filformat `.jpg`.
- Den första bilden i `gallery` är omslaget. Den visas först på projektsidan
  och när sidan delas. Vill du visa en annan bild först på webbplatsen anger du
  den i `previewIndex` i `components/RelatedProjects.tsx`, som för
  `altan-arbete` och `tillbyggnad-ingaro`.
- JPEG i sRGB, högst cirka 2000 pixlar på långsidan, helst under 1 MB per bild.
- Bilder nedladdade från Instagram (cirka 1080 pixlar breda) fungerar som de
  är: byt bara namn.

## Publicera ett nytt projekt

1. Skapa mappen `public/images/projects/<slug>/` och lägg in bilderna.
2. Lägg till en post i `data/projects.ts` (se exemplet nedan).
3. Beskriv varje bild i `data/photos.ts`: vad den visar, i några ord.
4. Lägg till projektet i `public/llms.txt` under "## Projekt" (filen är
   handredigerad och uppdateras inte automatiskt).
5. Kör `bun run verify`. Kontrollen `test:assets` misslyckas om en bild som
   datafilen pekar på saknas på disk eller ligger utanför projektets mapp.
6. Sidan och sitemap uppdateras vid nästa bygge.

### Exempel

```ts
{
  slug: "altan-i-tyreso",
  title: "Altan i Tyresö",
  category: "altan",
  location: "Tyresö",
  areaSlug: "tyreso",
  serviceSlugs: ["altan-staket-uteplats"],
  guideSlug: "bygglov-altan-plank-tillbyggnad",
  summary: "En altan i trä byggdes på en tomt i Tyresö, från underkonstruktion till färdigt trädeck.",
  description: [
    "Stycke ett om utgångsläget och vad kunden ville uppnå.",
    "Stycke två om hur arbetet genomfördes.",
  ],
  year: "2026",
  gallery: [
    "/images/projects/altan-i-tyreso/01.jpg",
    "/images/projects/altan-i-tyreso/02.jpg",
  ],
  imageAlt: "Nybyggd altan i trä i Tyresö",
}
```

## Regler för datafilerna

- Slugs utan å, ä, ö (skriv `tyreso`, `ingaro`).
- Inga långa tankstreck (em dash) i texter. Använd kommatecken eller punkt.
- All text på svenska.
- `areaSlug` måste finnas i `data/areas.ts` och `serviceSlugs` i
  `data/services.ts`. `areaSlug` är valfri. `serviceSlugs` måste finnas men
  får vara tom, om ingen tjänst passar.
- Kategori måste vara ett av värdena i `projectCategories`.

## Källmaterial

Bilderna i de befintliga projekten kommer från företagets Instagram. Arkivet
`eabyggdetalj_posts.zip` ligger i repo-roten (inte i `public/`, så att det inte
blir publikt nedladdningsbart). Zipens `metadata.json` innehåller text, datum
och länk per inlägg.

Bilderna `07.jpg` till `12.jpg` av den möblerade bostaden i `nytt-golv` kom från
utvecklaren den 25 december 2026. Fyra av dem ligger i `docs/bilder/nytt-golv/`.
De visas inte på sajten: `11.jpg` är ett sovrum och de andra liknar bilderna som
redan visas.

## Att bekräfta med kunden

- Projekt där orten anges som "Storstockholm" saknar angiven plats i
  Instagram-texten. Byt till riktig ort när den är känd.
- Omfattning, material och påståenden i beskrivningarna är skrivna utifrån
  bilderna och behöver godkännas av kunden.
- Bekräfta att Ebbes Google-omdöme gäller `aterstallning-fuktskada`
  innan det visas på projektsidan. Den tidigare kopplingen byggde enbart
  på att omdömet och projektet båda handlade om en skada.
  ”Ni räddade min dag när ni ryckte in så snabbt och löste renoveringen efter vattenläckan. Tack igen!”
- Partnernämnandet Asbb AB på `tillbyggnad-ingaro` ska godkännas av kunden.
