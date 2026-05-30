import { company } from "@/data/company";

const points = [
  { value: "Verksamma i Stockholm", label: "Renovering och bygg i hela Storstockholm" },
  { value: "Över 10 års erfarenhet", label: "Inom bygg och entreprenad" },
  { value: "En kontakt", label: "Genom hela byggprojektet" },
  { value: "Kostnadsfri offert", label: "Offert och rådgivning utan kostnad" },
];

export function TrustBand() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-6 px-4 py-8 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        {points.map((point) => (
          <div key={point.value}>
            <p className="font-display text-lg font-bold tracking-tight">{point.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{point.label}</p>
          </div>
        ))}
      </div>
      <p className="sr-only">
        {company.legalName}, org.nr {company.orgNumber}, {company.address.street},{" "}
        {company.address.postalCode} {company.address.locality}. Telefon {company.phone}.
      </p>
    </section>
  );
}
