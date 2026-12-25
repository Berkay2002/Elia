"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { forAudience, getAudience } from "@/data/audiences";

type LinkProps = React.ComponentProps<typeof Link>;

function AudienceLink({ href, ...props }: LinkProps & { href: string }) {
  const params = useSearchParams();
  return <Link {...props} href={forAudience(href, getAudience(params.get("kund")).key)} />;
}

/** Leads to the quote form, with the service of the page or the given one filled in. */
export function QuoteLink({ service: given, ...props }: Omit<LinkProps, "href"> & { service?: string }) {
  const pathname = usePathname();
  const service = given ?? pathname.match(/^\/tjanster\/([^/]+)$/)?.[1];
  if (pathname === "/kontakt") return <Link {...props} href="#offert" />;

  const href = service ? `/kontakt?tjanst=${service}` : "/kontakt";
  return (
    <Suspense fallback={<Link {...props} href={href} />}>
      <AudienceLink {...props} href={href} />
    </Suspense>
  );
}
