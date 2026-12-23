import { EnvelopeSimple, Phone } from "@phosphor-icons/react/ssr";
import { company } from "@/data/company";

export function ContactDetails() {
  return (
    <div className="mt-3 grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap sm:gap-x-5 lg:mt-5 lg:gap-x-7">
      <a
        href={company.phoneHref}
        aria-label={`Ring ${company.phone}`}
        className="flex min-h-11 items-center gap-2 max-sm:justify-center max-sm:rounded-lg max-sm:border max-sm:border-stone-300 max-sm:bg-white/60 text-sm font-medium underline-offset-4 hover:underline sm:text-base"
      >
        <Phone className="size-5" />
        <span className="max-sm:hidden">{company.phone}</span>
        <span className="sm:hidden">Ring oss</span>
      </a>
      <a
        href={company.emailHref}
        className="flex min-h-11 items-center gap-2 max-sm:justify-center max-sm:rounded-lg max-sm:border max-sm:border-stone-300 max-sm:bg-white/60 text-sm font-medium underline-offset-4 hover:underline sm:text-base"
      >
        <EnvelopeSimple className="size-5" />
        <span className="max-sm:hidden">{company.email}</span>
        <span className="sm:hidden">Mejla oss</span>
      </a>
    </div>
  );
}
