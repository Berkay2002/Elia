import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "@phosphor-icons/react/ssr";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="site-width min-h-[65svh] py-10 sm:py-16">
      <h1 className="page-title">Du är offline</h1>
      <p className="lead mt-5">Kontrollera internetanslutningen och ladda om sidan. Det går också bra att ringa oss.</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
        <a className="action-link" href={company.phoneHref}><Phone />{company.phone}</a>
        <Link className="text-link" href="/">Till startsidan</Link>
      </div>
    </main>
  );
}
