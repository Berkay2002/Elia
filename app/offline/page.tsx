import type { Metadata } from "next";
import Link from "next/link";
import { WifiSlash } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="flex min-h-[70dvh] items-center justify-center bg-ink px-4 py-20 text-ink-foreground">
      <div className="mx-auto max-w-md text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-ink-border bg-ink/60">
          <WifiSlash weight="bold" className="size-8" />
        </span>
        <h1 className="mt-8 font-display text-3xl font-bold tracking-tight">
          Du är offline
        </h1>
        <p className="mt-4 text-ink-muted">
          Ingen internetanslutning hittades. Kontrollera uppkopplingen och försök
          igen – sidor du redan besökt fungerar fortfarande.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button asChild variant="brand" size="lg" className="rounded-xl">
            <Link href="/">Till startsidan</Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="rounded-xl">
            <a href={company.phoneHref}>Ring {company.phone}</a>
          </Button>
        </div>
      </div>
    </main>
  );
}
