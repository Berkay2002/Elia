import Image from "next/image";
import Link from "next/link";
import { getService, services } from "@/data/services";

const first = getService("koksrenovering");
const ordered = [first, ...services.filter((service) => service !== first)];

export function ServiceShowcase() {
  return (
    <section aria-labelledby="services-title" className="site-width section-pad">
      <div className="mb-6 grid items-end gap-x-[6vw] gap-y-3 md:mb-9 lg:grid-cols-[1fr_1.1fr]">
        <h2 id="services-title" className="section-title">Vad vill du ha hjälp med?</h2>
        <div>
          <p className="leading-relaxed text-pretty text-stone-700 md:text-lg">Se vilka tjänster som passar dig, din förening eller ditt företag.</p>
          <nav aria-label="Tjänster för olika kunder" className="mt-1 flex flex-wrap gap-x-6">
            <Link href="/tjanster" className="text-link">Privatperson</Link>
            <Link href="/tjanster?kund=brf" className="text-link">BRF</Link>
            <Link href="/tjanster?kund=foretag" className="text-link">Företag</Link>
          </nav>
        </div>
      </div>
      <ul className="max-lg:divide-y max-lg:divide-stone-300 max-lg:border-y max-lg:border-stone-300 lg:grid lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10">
        {ordered.map((service, index) => (
          <li key={service.slug} className={index < 2 ? "lg:col-span-6" : "lg:col-span-4"}>
            <Link href={`/tjanster/${service.slug}`} className="group grid grid-cols-[1fr_5.5rem] items-center gap-x-4 py-2 max-[359px]:grid-cols-[1fr_4.5rem] sm:grid-cols-[1fr_9rem] sm:gap-x-8 lg:block lg:py-0">
              <div className={`relative order-last aspect-[5/4] bg-stone-100 sm:aspect-[3/2] ${index < 2 ? "lg:aspect-[5/4]" : ""}`}>
                <Image src={service.image} alt={service.imageAlt} fill sizes={`(min-width:1024px) ${index < 2 ? "45vw" : "30vw"}, (min-width:640px) 144px, 88px`} className="object-cover" />
              </div>
              <h3 className={`font-display text-xl leading-tight font-bold tracking-tight name-link [overflow-wrap:anywhere] sm:text-2xl lg:mt-4 ${index < 2 ? "lg:text-3xl" : "lg:text-xl"}`}>{service.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
