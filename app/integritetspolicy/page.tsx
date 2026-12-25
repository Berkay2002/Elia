import Link from "next/link";
import { company } from "@/data/company";
import { MAX_PHOTOS } from "@/lib/contact-photos";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/integritetspolicy",
  title: "Integritetspolicy",
  description: "Så hanterar EA Bygg & Detalj kontaktuppgifter, offertförfrågningar och projektbilder. Läs om dina rättigheter och hur du kontaktar oss.",
});

export default function PrivacyPage() {
  const { street, postalCode, locality } = company.address;
  return (
    <main className="paper">
      <article className="site-width section-pad">
        <div className="mx-auto max-w-2xl space-y-9 leading-relaxed text-stone-700 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_p]:mt-3">
          <header>
            <h1 className="page-title text-ink">Integritetspolicy</h1>
            <p>{company.legalName}, org.nr {company.orgNumber}, är personuppgiftsansvarig för
              behandlingen som beskrivs här. Du kan be om en offert utan att bifoga bilder
              eller godkänna besöksstatistik.</p>
          </header>

          <section id="bilder" className="scroll-mt-28 rounded-2xl border border-stone-300 bg-white p-5 sm:p-7">
            <h2 className="section-title text-ink">Bilder i din förfrågan</h2>
            <p>Du kan bifoga upp till {MAX_PHOTOS} bilder för att visa vad du vill ha hjälp med.
              Ta gärna en bild av själva arbetsytan. Beskär eller dölj ansikten, brev,
              personnummer, portkoder och annat som vi inte behöver se.</p>
            <p>Bilderna förbereds i din webbläsare. Du kan ta bort dem innan du trycker på
              <strong> Skicka förfrågan</strong>. Först då skickas de till vår server, som
              skapar nya JPEG-filer utan originalfilnamn eller EXIF-data, till exempel GPS-position.
              Det som syns i bilden finns kvar.</p>
            <p>Vi får bilderna som bilagor i ett mejl. De bifogas inte i ditt bekräftelsemejl.
              Formuläret publicerar inga bilder och ger oss inget tillstånd att använda dem i marknadsföring.</p>
          </section>

          <section>
            <h2 className="section-title text-ink">Varför vi använder dina uppgifter</h2>
            <p><strong>För att ge dig en offert.</strong> Formuläret kräver namn, e-postadress
              och en projektbeskrivning för att vi ska kunna bedöma arbetet och svara.
              Telefonnummer, projektval och bilder är frivilliga. Vi får också veta om du
              företräder en förening eller ett företag.</p>
            <p>När du själv är den tänkta avtalsparten behandlar vi de uppgifter som behövs
              för att på din begäran förbereda ett avtal. Om du företräder någon annan eller
              ställer en allmän fråga grundar vi behandlingen på vårt berättigade intresse
              av att besvara frågor och ha kontakt med den som beställer arbetet.</p>
            <p><strong>För att driva och skydda webbplatsen.</strong> Vår driftleverantör Vercel
              hanterar tekniska uppgifter som IP-adress, tidpunkt och begärd sida. När kartan
              på startsidan visas hämtar webbläsaren kartdata från CARTO, som då får din IP-adress.
              Vi har ett berättigat intresse av att visa webbplatsens innehåll, felsöka och förhindra missbruk.</p>
            <p><strong>För besöksstatistik.</strong> Om du samtycker använder vi Google Analytics
              för att se hur webbplatsen används. Du kan återkalla samtycket när som helst via
              Cookieinställningar i sidfoten. Det påverkar inte tidigare behandling.
              {" "}<Link href="/cookies">Läs om cookies och ändra ditt val</Link>.</p>
            <p>Vi räknar även sidvisningar med Vercel Web Analytics, som inte använder cookies.
              Där ser vi vilka sidor som besöks, vilken webbplats besökaren kom från, ungefärlig
              ort samt typ av enhet och webbläsare. Besök hålls isär med en kod som skapas ur
              anropet till webbplatsen och slängs efter 24 timmar. Vi har ett berättigat intresse
              av att se hur webbplatsen används.</p>
          </section>

          <section>
            <h2 className="section-title text-ink">Vem får uppgifterna?</h2>
            <p>Din förfrågan går via Vercel och mejltjänsten Resend till företagets e-post.
              De som hanterar ditt ärende och leverantörerna som sköter driften och e-posten
              kan därför behandla både meddelandet och bilderna.</p>
            <p>Uppgifter kan behandlas utanför EU/EES, bland annat i USA.
              {" "}<a href="https://resend.com/security/gdpr">Resend</a> lagrar mejlinnehåll
              i USA och anger EU-kommissionens standardavtalsklausuler samt EU:s och USA:s
              dataskyddsramverk som skydd för överföringen. Se även
              {" "}<a href="https://vercel.com/legal/dpa">Vercels dataskyddsvillkor</a>.
              Kontakta oss om du vill veta mer eller få en kopia av tillämpliga skyddsåtgärder.</p>
          </section>

          <section>
            <h2 className="section-title text-ink">Hur länge sparas uppgifterna?</h2>
            <p>Vi behöver mejlet och relevanta bilder medan vi bedömer, besvarar och följer upp
              förfrågan. Om du beställer arbetet kan vi behöva underlaget för att genomföra
              avtalet. Bilder och meddelanden som inte längre behövs för ärendet ska tas bort.</p>
            <p>Underlag som krävs för bokföring sparas så länge lagen kräver det.
              Vid en tvist kan vi behålla det underlag som behövs för vårt berättigade intresse
              av att göra gällande eller försvara rättsliga anspråk tills frågan är avgjord.</p>
          </section>

          <section>
            <h2 className="section-title text-ink">Dina rättigheter</h2>
            <p>Du kan begära tillgång till dina uppgifter, be oss rätta fel och i vissa fall
              få uppgifter raderade, få behandlingen begränsad eller få ut uppgifter för
              överföring till en annan aktör. Du kan invända mot behandling som bygger på
              berättigat intresse.</p>
            <p>Vill du till exempel få en bild borttagen? Ange vilken förfrågan det gäller
              och när du skickade den. Du behöver inte skicka bilden igen.</p>
            <address className="mt-4 not-italic">
              <a href={company.emailHref}>{company.email}</a> · <a className="whitespace-nowrap" href={company.phoneHref}>{company.phone}</a><br />
              {company.legalName}, {street}, {postalCode} {locality}
            </address>
            <p>Du kan också lämna klagomål till
              {" "}<a href="https://www.imy.se/">Integritetsskyddsmyndigheten (IMY)</a>.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
