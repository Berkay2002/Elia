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

export function QuoteLink(props: Omit<LinkProps, "href">) {
  const pathname = usePathname();
  const service = pathname.match(/^\/tjanster\/([^/]+)$/)?.[1];
  if (pathname === "/kontakt") return <Link {...props} href="#offert" />;

  const href = service ? `/kontakt?tjanst=${service}` : "/kontakt";
  if (!pathname.startsWith("/tjanster")) return <Link {...props} href={href} />;
  return (
    <Suspense fallback={<Link {...props} href={href} />}>
      <AudienceLink {...props} href={href} />
    </Suspense>
  );
}
