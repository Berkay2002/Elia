import { CookieChoiceButton } from "@/components/CookieSettings";
import { company } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/cookies",
  title: "Om cookies",
  description: "Se vilka cookies EA Bygg & Detalj använder, hur länge de sparas och hur du ändrar ditt val för besöksstatistik.",
});

export default function CookiesPage() {
  return (
    <main className="paper">
      <article className="site-width section-pad">
        <div className="mx-auto max-w-2xl space-y-8 leading-relaxed text-stone-700">
          <header>
            <h1 className="page-title text-ink">Om cookies</h1>
            <p className="mt-4">
              Du kan använda hela webbplatsen och begära offert även om du väljer
              <strong> Endast nödvändiga</strong>. Då laddar vi inte Google Analytics.
            </p>
            <CookieChoiceButton />
          </header>
          <section>
            <h2 className="section-title text-ink">Om du godkänner statistik</h2>
            <p className="mt-3">
              Vi använder Google Analytics för att se vilka sidor som besöks och hur besökare
              rör sig mellan dem. Google får uppgifter om besöket. Två cookies sparas i din
              webbläsare under vår domän.
            </p>
            <dl className="my-5 divide-y divide-stone-300 border-y border-stone-300">
              <div className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="font-mono font-semibold text-ink">_ga</dt>
                <dd>Ger webbläsaren ett slumpmässigt ID så att vi kan skilja nya besökare från återkommande.</dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="font-mono font-semibold text-ink">_ga_7STCNP3FM8</dt>
                <dd>Håller ihop sidvisningar och andra händelser under samma besök.</dd>
              </div>
            </dl>
            <p>
              Båda kan sparas i upp till <strong>två år</strong> från det senaste besöket.
              Webbläsaren kan förkorta tiden. I vårt test i Chromium var den 400 dagar.
            </p>
            <a className="mt-3 inline-block font-medium underline underline-offset-4"
              href="https://support.google.com/analytics/answer/11397207?hl=sv">
              Så använder Google Analytics cookies
            </a>
          </section>
          <section>
            <h2 className="section-title text-ink">Så sparas ditt val</h2>
            <p className="mt-3">
              För att du ska slippa svara vid varje besök sparar vi ditt ja eller nej i webbläsarens
              lokala lagring under namnet <code className="text-sm">ea-analytics-v1</code>.
              Valet har inget slutdatum. Det gäller tills du ändrar det eller webbläsarens webbplatsdata rensas.
            </p>
            <p className="mt-3">
              Du kan när som helst öppna <strong>Cookieinställningar</strong> i sidfoten.
              Väljer du <strong>Endast nödvändiga</strong> efter att ha tackat ja stoppar vi mätningen
              och tar bort de två kakorna från webbläsaren.
            </p>
          </section>
          <p>Frågor om cookies? Mejla {company.legalName} på{" "}
            <a className="underline underline-offset-4" href={company.emailHref}>{company.email}</a>.
          </p>
        </div>
      </article>
    </main>
  );
}
