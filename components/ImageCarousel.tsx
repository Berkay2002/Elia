"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useImageSwipe } from "@/hooks/use-image-swipe";
import { ArrowLeft, ArrowRight, ArrowsOut, X } from "@phosphor-icons/react";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export type CarouselImage = { src: string; alt: string };

export function ImageCarousel({ images, label }: { images: CarouselImage[]; label: string }) {
  const multiple = images.length > 1;
  const [viewport, api] = useEmblaCarousel({ loop: multiple, watchDrag: multiple });
  const [current, setCurrent] = useState(0);
  const swipe = useImageSwipe(step => step === 1 ? api?.scrollNext(true) : api?.scrollPrev(true));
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

  const sizes = "(min-width: 1440px) 680px, (min-width: 1024px) 48vw, 90vw";

  const controls = multiple && (
    <div className="flex items-center justify-center gap-2">
      <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full border border-current/30 transition-[background-color,scale] duration-150 ease-(--ease-press) hover:bg-stone-500/20 press" aria-label="Föregående bild" onClick={() => api?.scrollPrev()}>
        <ArrowLeft size={20} />
      </button>
      <span className="min-w-16 text-center font-mono text-sm" aria-live="polite">{current + 1} / {images.length}</span>
      <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full border border-current/30 transition-[background-color,scale] duration-150 ease-(--ease-press) hover:bg-stone-500/20 press" aria-label="Nästa bild" onClick={() => api?.scrollNext()}>
        <ArrowRight size={20} />
      </button>
    </div>
  );

  return (
    <Dialog>
      <section aria-label={label} onKeyDown={navigate} className="min-w-0">
        <div className="relative overflow-hidden bg-stone-200" ref={viewport}>
          <div className="flex touch-pan-y touch-pinch-zoom">
            {images.map((image, index) => (
              <div key={image.src} className="relative aspect-[5/4] min-w-0 shrink-0 basis-full sm:aspect-[3/2] lg:aspect-[5/4]" aria-hidden={current !== index}>
                <Image {...image} alt={image.alt} fill loading={index === 0 ? "eager" : "lazy"} sizes={sizes} className="object-cover" />
              </div>
            ))}
          </div>
          <DialogTrigger aria-label="Visa större bild" className="absolute inset-0 flex touch-pan-y touch-pinch-zoom cursor-zoom-in items-end justify-end p-3 focus-visible:outline-2 focus-visible:-outline-offset-4">
            <span className="grid size-11 place-items-center rounded-full bg-white text-ink shadow">
              <ArrowsOut size={21} />
            </span>
          </DialogTrigger>
        </div>
        {multiple && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:mt-4 sm:justify-between">
            <div className="hidden flex-wrap gap-1 sm:flex">
              {images.map((image, index) => (
                <button key={image.src} type="button" aria-label={`Visa bild ${index + 1}`} aria-pressed={current === index} onClick={() => api?.scrollTo(index)}
                  className="size-11 cursor-pointer border-2 border-transparent p-0.5 opacity-60 hover:opacity-100 aria-pressed:border-brand aria-pressed:opacity-100 xl:size-13">
                  <span className="relative block size-full overflow-hidden">
                    <Image src={image.src} alt="" sizes="52px" fill className="object-cover" />
                  </span>
                </button>
              ))}
            </div>
            {controls}
          </div>
        )}
      </section>
      <DialogContent showCloseButton={false} aria-describedby={undefined} onKeyDown={navigate}
        className="flex h-dvh max-w-none flex-col gap-2 rounded-none bg-ink px-[max(0.75rem,env(safe-area-inset-left),env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white sm:max-w-none">
        <div className="flex items-center justify-between gap-3 px-2">
          <DialogTitle className="min-w-0 wrap-anywhere">{label}</DialogTitle>
          <DialogClose aria-label="Stäng bildvisaren" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/40 hover:bg-white/10"><X size={21} /></DialogClose>
        </div>
        <div className="relative min-h-0 flex-1 touch-pan-y touch-pinch-zoom" {...swipe}>
          {/* The size already on the page shows at once, until the large one has loaded over it. */}
          <Image key={`${current}-small`} src={images[current].src} alt="" fill sizes={sizes} loading="eager" className="object-contain" />
          <Image key={current} src={images[current].src} alt={images[current].alt} fill sizes="100vw" loading="eager" className="object-contain" />
        </div>
        {controls}
      </DialogContent>
    </Dialog>
  );
}
