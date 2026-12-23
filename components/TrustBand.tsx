import { ArrowUpRight, ChatsCircle, FileText, Medal, SealCheck } from "@phosphor-icons/react/ssr";
import { company } from "@/data/company";

const points = [
  { icon: Medal, value: "10 års erfarenhet", label: "Bygg och renovering" },
  { icon: ChatsCircle, value: "En kontaktperson", label: "Genom hela projektet" },
  { icon: FileText, value: "Offert och platsbesök", label: "Utan kostnad" },
];

export function TrustBand() {
  return (
    <section className="border-b border-stone-200 bg-stone-50">
      <div className="site-width grid grid-cols-2 gap-x-4 gap-y-7 py-7 sm:gap-x-8 lg:min-h-30 lg:grid-cols-4 lg:items-center lg:gap-0 lg:divide-x lg:divide-stone-300">
        {points.map(({ icon: Icon, value, label }) => (
          <div key={value} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 lg:justify-center lg:first:justify-start xl:gap-4">
            <Icon className="size-7 shrink-0 xl:size-8" />
            <div>
              <p className="font-display text-[15px] font-bold tracking-tight sm:text-base xl:text-lg">{value}</p>
              <p className="mt-0.5 text-sm text-stone-600">{label}</p>
            </div>
          </div>
        ))}
        <a
          href={company.certificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 lg:justify-center xl:gap-4"
        >
          <SealCheck className="size-7 shrink-0 xl:size-8" />
          <div>
            <p className="font-display text-[15px] font-bold tracking-tight sm:text-base xl:text-lg">Kvalitetspartner</p>
            <span className="mt-0.5 inline-flex items-center gap-1 text-sm text-stone-600 underline-offset-4 group-hover:underline">
              Se certifiering <ArrowUpRight weight="bold" />
            </span>
          </div>
        </a>
      </div>
      <p className="sr-only">
        {company.legalName}, org.nr {company.orgNumber}, {company.address.street},{" "}
        {company.address.postalCode} {company.address.locality}. Telefon {company.phone}.
      </p>
    </section>
  );
}
