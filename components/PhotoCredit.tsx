import Image from "next/image";
import Link from "next/link";
import { getProject } from "@/data/projects";

/** Names the project in small text below its photo. */
export function PhotoCredit({ slug }: { slug: string }) {
  const project = getProject(slug)!;
  const place = project.location.split(", ").filter((part) => !project.title.includes(part)).join(", ");
  return (
    <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-stone-600">
      <Link href={`/projekt/${slug}`} className="inline-flex min-h-11 items-center font-medium text-ink underline decoration-stone-400 underline-offset-4 hover:decoration-ink">{project.title}</Link>
      <span className="flex gap-3">{place && <span>{place}</span>}{project.year}</span>
    </p>
  );
}

/** One photo for the top of a page. A photo from a job, /images/projects/<slug>/, is named. */
export function ProjectPhoto({ src, alt }: { src: string; alt: string }) {
  const [, , folder, slug] = src.split("/");
  return (
    <>
      <div className="relative aspect-[5/4] bg-stone-200">
        <Image src={src} alt={alt} fill preload sizes="(min-width: 1440px) 610px, (min-width: 1024px) 45vw, 90vw" className="object-cover" />
      </div>
      {folder === "projects" && <PhotoCredit slug={slug} />}
    </>
  );
}
