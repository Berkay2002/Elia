import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr";
import { company } from "@/data/company";

const items = [
  {
    icon: Phone,
    label: "Telefon",
    value: company.phone,
    href: company.phoneHref,
  },
  {
    icon: EnvelopeSimple,
    label: "E-post",
    value: company.email,
    href: company.emailHref,
  },
  {
    icon: MapPin,
    label: "Adress",
    value: `${company.address.street}, ${company.address.postalCode} ${company.address.locality}`,
    href: undefined,
  },
];

export function ContactDetails() {
  return (
    <div className="grid gap-3">
      {items.map(({ icon: Icon, label, value, href }) => {
        const inner = (
          <>
            <Icon weight="bold" className="size-5 shrink-0 text-brand" />
            <span>
              <span className="block text-sm text-muted-foreground">{label}</span>
              <span className="block font-medium">{value}</span>
            </span>
          </>
        );
        return href ? (
          <a
            key={label}
            href={href}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-brand"
          >
            {inner}
          </a>
        ) : (
          <div key={label} className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
            {inner}
          </div>
        );
      })}
    </div>
  );
}
