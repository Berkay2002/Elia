import type { Metadata } from "next";
import Image from "next/image";
import { ContactDetails } from "@/components/ContactDetails";
import { ContactForm } from "@/components/ContactForm";
import { FullReviews } from "@/components/FullReviews";
import { JsonLd } from "@/components/JsonLd";
import { GoogleRatingBadge, pullQuote } from "@/components/Testimonials";
import { getProject } from "@/data/projects";
import { reviews } from "@/data/reviews";
import { getRoute } from "@/data/routes";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

const route = getRoute("/kontakt");
const project = getProject("altan-arbete")!;
const review = reviews[0];

export const metadata: Metadata = buildMetadata(route);

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Hem", path: "/" }, { name: "Kontakt", path: route.path }])} />
      <div className="site-width grid grid-cols-1 gap-y-7 pt-6 pb-14 sm:gap-y-10 sm:pt-10 lg:grid-cols-[1.3fr_1fr] lg:gap-x-[6vw] lg:gap-y-10 lg:pt-10 lg:pb-16">
        <ContactForm
          header={
            <header className="contents">
              <h1 className="page-title max-lg:-mb-4 max-sm:-mb-3 lg:self-end">{route.h1}</h1>
              <div className="lg:self-end">
                <p className="lead">Berätta vad du vill göra och var. Vi svarar normalt inom ett dygn på vardagar.</p>
                <ContactDetails />
              </div>
            </header>
          }
          aside={
            <aside aria-label="Omdömen och utfört arbete" className="grid content-start gap-8 lg:col-start-2 lg:row-start-2 lg:gap-10">
              <figure className="max-sm:-mx-5">
                {/* Cropped a little closer than the file, past a post and a hose. */}
                <div className="overflow-hidden">
                  <Image
                    src={project.gallery[0]}
                    width={1206}
                    height={1608}
                    alt="Trätrappor på en ny altan, kapade runt en sten i marken"
                    sizes="(min-width: 1440px) 600px, (min-width: 1024px) 44vw, 114vw"
                    className="aspect-[4/3] w-full origin-[0%_68%] scale-114 object-cover lg:aspect-[5/4]"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-stone-600 max-sm:px-5">{project.title}, {project.location} {project.year}</figcaption>
              </figure>
              <div>
                <figure>
                  <blockquote className="text-lg leading-snug font-medium tracking-tight text-pretty sm:text-xl">”{pullQuote(review.text)}”</blockquote>
                  <figcaption className="mt-2 text-sm text-stone-600">{review.author}, omdöme på Google</figcaption>
                </figure>
                <div className="mt-4 flex flex-wrap items-center gap-x-6"><GoogleRatingBadge /><FullReviews current={0} /></div>
              </div>
            </aside>
          }
        />
      </div>
    </main>
  );
}
