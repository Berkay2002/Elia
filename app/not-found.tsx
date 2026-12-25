import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="site-width grid gap-8 py-10 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-[6vw]">
      <div>
        <h1 className="page-title">Vi hittar inte sidan</h1>
        <p className="lead mt-5">Länken kan vara gammal eller felskriven. Härifrån hittar du vidare.</p>
        <Link className="action-link mt-7" href="/">Till startsidan</Link>
        <nav aria-label="Vanliga sidor" className="mt-4 flex flex-wrap gap-x-6">
          <Link className="text-link" href="/tjanster">Våra tjänster</Link>
          <Link className="text-link" href="/projekt">Våra projekt</Link>
          <Link className="text-link" href="/kontakt">Kontakta oss</Link>
        </nav>
      </div>
      <div className="relative aspect-[5/4] bg-stone-200 lg:aspect-[3/4] lg:max-h-[70svh] lg:w-full">
        <Image src="/images/projects/tillbyggnad-ingaro/05.jpg" alt="Trästomme till en tillbyggnad på Ingarö" fill preload sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
      </div>
    </main>
  );
}
