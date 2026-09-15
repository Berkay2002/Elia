import type { Metadata } from "next";
import { ContactDetails } from "@/components/ContactDetails";
import { ContactForm } from "@/components/ContactForm";
import { GoogleRatingBadge } from "@/components/Testimonials";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/data/company";
import { getRoute } from "@/data/routes";
import { buildMetadata } from "@/lib/seo";

const route = getRoute("/kontakt");

export const metadata: Metadata = buildMetadata(route);

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        crumbs={[
          { name: "Hem", path: "/" },
          { name: "Kontakt", path: "/kontakt" },
        ]}
        title={route.h1}
        lead="Berätta om ditt projekt så bokar vi ett kostnadsfritt platsbesök och återkommer med en offert. Vi svarar normalt inom ett dygn på vardagar."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:px-6">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">Direktkontakt är snabbast</h2>
          <p className="mt-4 text-muted-foreground">
            För offert och rådgivning är telefon eller e-post den säkraste vägen.
          </p>
          <div className="mt-4">
            <GoogleRatingBadge />
          </div>
          <div className="mt-8">
            <ContactDetails />
          </div>
          <address className="mt-8 not-italic text-sm leading-7 text-muted-foreground">
            {company.legalName}
            <br />
            Org.nr {company.orgNumber}
            <br />
            {company.address.street}, {company.address.postalCode} {company.address.locality}
          </address>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
