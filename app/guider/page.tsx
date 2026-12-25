import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { guides } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/guider",
  title: "Guider om bygglov och renovering",
  description:
    "Korta guider inför bygget: när du behöver bygglov eller styrelsens tillstånd, hur du tar bort en vägg eller inreder vinden och vad en offert bör innehålla.",
});

export default function GuidesPage() {
  return (
    <main>
      <PageHeader
        crumbs={[{ name: "Hem", path: "/" }, { name: "Guider", path: "/guider" }]}
        title="Guider inför bygget"
        lead="Bygglov, tillstånd och annat som är bra att reda ut innan du ber om en offert."
      />
      <ul className="site-width divide-y divide-stone-200 py-4 sm:py-8">
        {guides.map((guide, index) => (
          <li key={guide.slug}>
            <Link href={`/guider/${guide.slug}`} className="group grid items-center gap-5 py-7 sm:grid-cols-[1fr_1.4fr] sm:gap-10 sm:py-10 lg:gap-16">
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-stone-200">
                <Image src={guide.image.src} alt="" fill loading={index === 0 ? "eager" : "lazy"} sizes="(min-width: 640px) 40vw, 90vw" className="object-cover" />
              </div>
              <div>
                <h2 className="section-title underline decoration-stone-400 decoration-1 underline-offset-[0.2em] group-hover:decoration-ink">{guide.h1}</h2>
                <p className="lead mt-3">{guide.lead}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <CtaBand />
    </main>
  );
}
