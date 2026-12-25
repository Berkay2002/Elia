import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

// The coast and lakes in karta-storstockholm.svg come from OpenStreetMap and cover exactly this rectangle.
const west = 17.66, east = 18.56, south = 58.865, north = 59.475;

/** Latitude, longitude, and which side of the dot the name stands on so that names never meet. */
const positions: Record<string, [number, number, ("left" | "above" | "below")?]> = {
  botkyrka: [59.2006, 17.8343, "below"],
  brandbergen: [59.17, 18.1688],
  farsta: [59.2453, 18.0884, "left"],
  haninge: [59.1676, 18.1409, "left"],
  huddinge: [59.2294, 17.9749, "left"],
  jarfalla: [59.4205, 17.8285, "below"],
  jordbro: [59.1424, 18.1318, "left"],
  lidingo: [59.3643, 18.1317],
  nacka: [59.3099, 18.1677],
  nynashamn: [58.9056, 17.9471],
  sollentuna: [59.4293, 17.9501, "above"],
  solna: [59.3614, 18.0014, "above"],
  stockholm: [59.3251, 18.0711, "above"],
  sundbyberg: [59.3629, 17.9681, "left"],
  taby: [59.4367, 18.0561],
  tungelsta: [59.1045, 18.0445, "left"],
  tyreso: [59.2397, 18.2255],
  varmdo: [59.3256, 18.3885, "below"],
  vasterhaninge: [59.1222, 18.1086, "left"],
  vaxholm: [59.4041, 18.3313],
  vega: [59.1906, 18.1304, "left"],
};

/** Shows where the places are. The same links stand in the list beside it, so the map is hidden from screen readers and the Tab key. */
export function AreaMap({ places, marked, onPoint, className }: {
  places: { name: string; slug: string }[];
  /** Slug of the place that the page is about, or that is pointed at in the list. */
  marked?: string | null;
  onPoint?: (slug: string | null) => void;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div aria-hidden className="relative overflow-hidden">
        <Image src="/images/karta-storstockholm.svg" alt="" width={1200} height={1588} className="w-full" />
        {places.map(({ name, slug }) => {
          const position = positions[slug];
          if (!position) return null;
          const [latitude, longitude, side = "right"] = position;
          return (
            <Link
              key={slug}
              href={`/omraden/${slug}`}
              tabIndex={-1}
              data-marked={slug === marked || undefined}
              onMouseEnter={onPoint && (() => onPoint(slug))}
              onMouseLeave={onPoint && (() => onPoint(null))}
              style={{ left: `${(longitude - west) / (east - west) * 100}%`, top: `${(north - latitude) / (north - south) * 100}%` }}
              className="group absolute size-0 text-xs leading-none font-semibold whitespace-nowrap text-ink data-marked:z-10 max-[359px]:text-[11px] sm:text-[15px]"
            >
              <span className="absolute -top-1 -left-1 size-2 rounded-full bg-ink transition-transform duration-150 group-hover:scale-150 group-data-marked:scale-150 group-data-marked:bg-[#886039] sm:-top-[5px] sm:-left-[5px] sm:size-2.5" />
              <span className={cn(
                "absolute p-2 underline-offset-4 [text-shadow:0_0_2px_#f3f3ef,0_0_2px_#f3f3ef,0_0_4px_#f3f3ef] group-hover:underline group-data-marked:text-[#886039]",
                side === "above" && "bottom-0 left-0 -translate-x-1/2",
                side === "below" && "top-0 left-0 -translate-x-1/2",
                side === "left" && "top-0 right-0 -translate-y-1/2 sm:pr-3",
                side === "right" && "top-0 left-0 -translate-y-1/2 sm:pl-3",
              )}>
                {name}
              </span>
            </Link>
          );
        })}
      </div>
      <figcaption className="mt-2 text-xs text-stone-600">
        Karta: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="underline underline-offset-2">© OpenStreetMap <ArrowUpRight className="inline size-3" /></a>
      </figcaption>
    </figure>
  );
}
