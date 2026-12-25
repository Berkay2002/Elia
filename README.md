# eabyggdetalj.se

Webbplatsen för EA Bygg & Detalj, byggd med Next.js och Tailwind och publicerad på Vercel.

```sh
bun install
bun run dev      # http://localhost:3000
bun run verify   # alla kontroller och ett bygge
```

- Texter och fakta finns i `data/`. Så läggs ett projekt till: [docs/PROJECTS.md](docs/PROJECTS.md).
- Offertformuläret skickar mejl med Resend. Inställningarna står i `.env.example`.
- Omdömena från Google hämtas varje måndag av `.github/workflows/refresh-reviews.yml`.
- Hämtar en sida något från en annan webbplats måste adressen läggas till i `next.config.ts`,
  annars stoppar webbläsaren den.

## Licens

Koden får användas fritt enligt MIT-licensen. Bilder, texter, logotyp och omdömen omfattas inte och får
inte användas utan tillstånd. Se [LICENSE](LICENSE).
