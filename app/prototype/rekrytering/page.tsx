import type { Metadata } from "next";
import {
  PrototypeSwitcher,
  type PrototypeVariant,
} from "@/components/prototype/PrototypeSwitcher";
import { VariantA, VariantB, VariantC } from "./variants";

// Three recruitment-page variants, switchable via ?variant=, on the throwaway /prototype/rekrytering route.

export const metadata: Metadata = {
  title: "Snickare sökes i Stockholm · Rekryteringsprototyp",
  description:
    "Prototyp för en rekryteringssida där EA Bygg & Detalj söker en ansvarsfull och självgående snickare i Storstockholm.",
  robots: { index: false, follow: false },
};

const variants: PrototypeVariant[] = [
  { key: "A", name: "Kampanj" },
  { key: "B", name: "Jobbsida" },
  { key: "C", name: "Hantverk" },
];

type RecruitmentPrototypePageProps = {
  searchParams: Promise<{ variant?: string | string[] }>;
};

export default async function RecruitmentPrototypePage({
  searchParams,
}: RecruitmentPrototypePageProps) {
  const params = await searchParams;
  const requested = Array.isArray(params.variant)
    ? params.variant[0]
    : params.variant;
  const current = variants.some((variant) => variant.key === requested)
    ? requested!
    : "A";

  return (
    <main>
      <p className="sr-only">Rekryteringsprototyp, variant {current}</p>
      {current === "A" ? <VariantA /> : null}
      {current === "B" ? <VariantB /> : null}
      {current === "C" ? <VariantC /> : null}
      <PrototypeSwitcher current={current} variants={variants} />
    </main>
  );
}
