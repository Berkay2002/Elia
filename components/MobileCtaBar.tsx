"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export function MobileCtaBar() {
  const pathname = usePathname();

  // The contact page is the CTA itself.
  if (pathname === "/kontakt") return null;

  return (
    <>
      {/* In-flow spacer so the fixed bar never covers the footer. Hidden at sm
          and up, where the header CTA takes over (avoids a doubled CTA). */}
      <div aria-hidden="true" className="h-[calc(4.5rem+env(safe-area-inset-bottom))] sm:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md sm:hidden">
        <div className="grid grid-cols-2 gap-2 p-2">
          <Button asChild variant="outline" className="h-12 rounded-xl text-base">
            <a href={company.phoneHref}>
              <Phone weight="fill" />
              Ring
            </a>
          </Button>
          <Button asChild variant="brand" className="h-12 rounded-xl text-base">
            <Link href="/kontakt">Begär offert</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
