import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { company } from "@/data/company";

const points = [
  { value: "10 års erfarenhet", label: "Bygg och renovering" },
  { value: "En kontaktperson", label: "Genom hela projektet" },
  { value: "Offert och platsbesök", label: "Utan kostnad" },
];

const valueStyle = "font-display text-[clamp(0.875rem,3.85vw,1.125rem)] leading-tight font-bold tracking-tight xl:text-xl";

export function TrustBand() {
  return (
    <section aria-label="Kort om oss" className="border-b border-stone-200">
      <ul className="site-width grid grid-cols-2 gap-x-5 gap-y-5 py-6 sm:gap-x-8 lg:grid-cols-4 lg:py-8">
        {points.map(({ value, label }) => (
          <li key={value}>
            <p className={valueStyle}>{value}</p>
            <p className="mt-1 text-sm text-stone-600">{label}</p>
          </li>
        ))}
        <li>
          <p className={valueStyle}>Kvalitetspartner</p>
          <a
            href={company.certificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="-mt-2 -mb-3 inline-flex min-h-11 items-center gap-1 text-sm text-stone-600 underline decoration-stone-400 underline-offset-4 hover:text-ink hover:decoration-ink"
          >
            Se certifiering <ArrowUpRight />
          </a>
        </li>
      </ul>
      <p className="sr-only">
        {company.legalName}, org.nr {company.orgNumber}, {company.address.street},{" "}
        {company.address.postalCode} {company.address.locality}. Telefon {company.phone}.
      </p>
    </section>
  );
}
