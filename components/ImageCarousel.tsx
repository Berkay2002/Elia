"use client";

import Image from "next/image";
import { useEffect, useRef, useState, ViewTransition } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowsOut, X } from "@phosphor-icons/react";
import { pressedPhoto } from "@/components/ProjectLink";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export type CarouselImage = { src: string; alt: string };

const sizes = "(min-width: 1440px) 680px, (min-width: 1024px) 48vw, 90vw";

function Arrow({ step, onClick }: { step: -1 | 1; onClick: () => void }) {
  return (
    <button type="button" aria-label={step === 1 ? "Nästa bild" : "Föregående bild"} onClick={onClick}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-current/30 transition-[background-color,scale] duration-150 ease-(--ease-press) hover:bg-stone-500/20 press">
      {step === 1 ? <ArrowRight size={20} /> : <ArrowLeft size={20} />}
    </button>
  );
}

export function ImageCarousel({ images, label, transitionName }: {
  images: CarouselImage[];
  label: string;
  /** The photo grows out of the one with the same name on the page before. */
  transitionName?: string;
}) {
  const multiple = images.length > 1;
  const [viewport, api] = useEmblaCarousel({ loop: multiple, watchDrag: multiple });
  const [current, setCurrent] = useState(0);
  const [underlay] = useState(() => pressedPhoto(images[0].src));
  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    api.on("select", update);
    return () => { api.off("select", update); };
  }, [api]);

  function navigate(event: React.KeyboardEvent) {
    if (event.key === "ArrowRight") api?.scrollNext();
    if (event.key === "ArrowLeft") api?.scrollPrev();
  }

  return (
    <Dialog>
      <section aria-label={label} onKeyDown={navigate} className="min-w-0">
        <ViewTransition name={transitionName} share={{ photo: "photo", default: "none" }} default="none">
          <div className="relative overflow-hidden bg-stone-200" ref={viewport}>
            <div className="flex touch-pan-y touch-pinch-zoom">
              {images.map((image, index) => (
                <div key={image.src} className="relative aspect-[5/4] min-w-0 shrink-0 basis-full bg-cover bg-center sm:aspect-[3/2] lg:aspect-[5/4]" aria-hidden={current !== index}
                  style={index === 0 && underlay ? { backgroundImage: `url("${underlay}")` } : undefined}>
                  <Image {...image} alt={image.alt} fill loading={index === 0 ? "eager" : "lazy"} sizes={sizes} className="object-cover" />
                </div>
              ))}
            </div>
            <DialogTrigger aria-label="Visa större bild" className="absolute inset-0 flex touch-pan-y touch-pinch-zoom cursor-zoom-in items-end justify-end p-3 focus-visible:-outline-offset-4 focus-visible:shadow-[inset_0_0_0_2px_white]">
              <span className="grid size-11 place-items-center rounded-full bg-white text-ink shadow">
                <ArrowsOut size={21} />
              </span>
            </DialogTrigger>
          </div>
        </ViewTransition>
        {multiple && <Previews images={images} current={current} show={(index) => api?.scrollTo(index)} next={() => api?.scrollNext()} previous={() => api?.scrollPrev()} />}
        {multiple && <p className="sr-only" aria-live="polite">{current + 1} / {images.length}</p>}
      </section>
      <DialogContent showCloseButton={false} aria-describedby={undefined}
        className="flex h-dvh max-w-none flex-col gap-2 rounded-none bg-ink px-0 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white sm:max-w-none">
        <div className="flex items-center justify-between gap-3 px-[max(1.25rem,env(safe-area-inset-left),env(safe-area-inset-right))]">
          <DialogTitle className="min-w-0 wrap-anywhere">{label}</DialogTitle>
          <DialogClose aria-label="Stäng bildvisaren" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/40 hover:bg-white/10"><X size={21} /></DialogClose>
        </div>
        <FullSize images={images} start={current} show={(index) => api?.scrollTo(index, true)} />
      </DialogContent>
    </Dialog>
  );
}

/** The photos follow the finger, and the carousel on the page keeps up. */
function FullSize({ images, start, show }: { images: CarouselImage[]; start: number; show: (index: number) => void }) {
  const [startIndex] = useState(start);
  const [shown, setShown] = useState(start);
  const count = images.length;
  const [viewport, api] = useEmblaCarousel({
    loop: true,
    startIndex,
    // A photo that has been zoomed in is moved around instead.
    watchDrag: () => count > 1 && (window.visualViewport?.scale ?? 1) === 1,
  });
  useEffect(() => {
    if (!api) return;
    const update = () => { setShown(api.selectedScrollSnap()); show(api.selectedScrollSnap()); };
    const keys = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") api.scrollNext(true);
      if (event.key === "ArrowLeft") api.scrollPrev(true);
    };
    api.on("select", update);
    window.addEventListener("keydown", keys);
    return () => { api.off("select", update); window.removeEventListener("keydown", keys); };
  }, [api, show]);

  return (
    <>
      <div ref={viewport} className="min-h-0 flex-1 overflow-hidden">
        <div className="flex h-full touch-pan-y touch-pinch-zoom">
          {images.map((image, index) => {
            const steps = Math.abs(index - shown);
            return (
              <div key={image.src} className="relative h-full min-w-0 shrink-0 basis-full" aria-hidden={index !== shown}>
                {Math.min(steps, count - steps) < 2 && <>
                  {/* The size already on the page shows at once, until the large one has loaded over it. */}
                  <Image src={image.src} alt="" fill sizes={sizes} loading="eager" className="object-contain px-3" />
                  <Image src={image.src} alt={image.alt} fill sizes="100vw" loading="eager" className="object-contain px-3" />
                </>}
              </div>
            );
          })}
        </div>
      </div>
      {count > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Arrow step={-1} onClick={() => api?.scrollPrev()} />
          <span className="min-w-16 text-center text-sm tabular-nums" aria-live="polite">{shown + 1} / {count}</span>
          <Arrow step={1} onClick={() => api?.scrollNext()} />
        </div>
      )}
    </>
  );
}

/** Small previews below the photo, grey until shown. The arrows appear when the previews do not all fit. */
function Previews({ images, current, show, next, previous }: {
  images: CarouselImage[];
  current: number;
  show: (index: number) => void;
  next: () => void;
  previous: () => void;
}) {
  const row = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const observer = new ResizeObserver(() => setOverflows(strip.current!.scrollWidth > row.current!.clientWidth));
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preview = strip.current!.children[current] as HTMLElement;
    strip.current!.scrollTo({
      left: preview.offsetLeft - (strip.current!.clientWidth - preview.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [current, overflows]);

  return (
    <div ref={row} className="mt-2 flex items-center gap-3 sm:mt-3">
      <div ref={strip} data-scroll-row className="relative flex min-w-0 flex-1 gap-1.5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] sm:gap-2">
        {images.map((image, index) => (
          <button key={image.src} type="button" aria-label={`Visa bild ${index + 1}`} aria-pressed={current === index} onClick={() => show(index)}
            className="group relative size-14 shrink-0 cursor-pointer bg-stone-200 focus-visible:-outline-offset-4 focus-visible:outline-white focus-visible:after:absolute focus-visible:after:inset-0 focus-visible:after:border-2 focus-visible:after:border-ink sm:size-16">
            <Image src={image.src} alt="" sizes="64px" fill
              className="object-cover opacity-60 grayscale transition-[opacity,filter] duration-200 group-hover:opacity-100 group-aria-pressed:opacity-100 group-aria-pressed:grayscale-0" />
          </button>
        ))}
      </div>
      {overflows && <div className="flex shrink-0 gap-2"><Arrow step={-1} onClick={previous} /><Arrow step={1} onClick={next} /></div>}
    </div>
  );
}
