import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { Fragment } from "react";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export function Breadcrumbs({ items }: { items: Array<{ name: string; path: string }> }) {
  const parent = items.at(-2);
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(items)} />
      {items.length > 2 && parent && (
        <Link href={parent.path} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-stone-700 sm:hidden">
          <ArrowLeft size={17} /> {parent.name}
        </Link>
      )}
      <Breadcrumb aria-label="Brödsmulor" className="max-sm:hidden">
        <BreadcrumbList className="text-stone-600 [&_li]:min-w-0 [&_li]:[overflow-wrap:anywhere]">
          {items.map((item, index) => {
            const last = index === items.length - 1;
            return (
              <Fragment key={item.path}>
                <BreadcrumbItem>
                  {last ? (
                    <BreadcrumbPage>{item.name}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={item.path}>{item.name}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {last ? null : <BreadcrumbSeparator />}
              </Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </>
  );
}
