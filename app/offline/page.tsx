import type { Metadata } from "next";
import Link from "next/link";
import { ArrowClockwise, Phone, WifiSlash } from "@phosphor-icons/react/ssr";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="paper grid min-h-[65svh] place-items-center px-5 py-16 text-center">
      <div>
        <WifiSlash className="mx-auto mb-6 size-12 text-[#866035]" />
        <h1 className="page-title">Du är offline</h1>
        <p className="lead mx-auto mt-5">Kontrollera internetanslutningen och ladda om sidan. Det går också bra att ringa oss.</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          <a className="action-link" href={company.phoneHref}><Phone />{company.phone}</a>
          <Link className="text-link" href="/"><ArrowClockwise />Till startsidan</Link>
        </div>
      </div>
    </main>
  );
}
