"use client";

import { ArrowUpRight, X } from "@phosphor-icons/react";
import { StarRow } from "@/components/Testimonials";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { googleRating, reviews } from "@/data/reviews";

export function FullReviews({ current }: { current: number }) {
  const ordered = [...reviews.slice(current), ...reviews.slice(0, current)];

  return (
    <Dialog>
      <DialogTrigger className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm text-sm font-medium whitespace-nowrap underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 max-[360px]:gap-1 max-[360px]:text-xs">
        Läs omdömen <ArrowUpRight size={17} weight="bold" />
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[85dvh] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-xl"
      >
        <div className="flex items-center justify-between gap-3 border-b px-5 py-5 sm:px-8">
          <div>
            <DialogTitle className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              Kundomdömen
            </DialogTitle>
            <DialogDescription className="mt-1 text-stone-600">
              {reviews.length} av {googleRating.count} omdömen på Google
            </DialogDescription>
          </div>
          <DialogClose aria-label="Stäng omdömen" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-stone-100 hover:bg-stone-200">
            <X size={20} />
          </DialogClose>
        </div>
        <div tabIndex={0} className="divide-y overflow-y-auto overscroll-contain px-5 outline-offset-[-3px] sm:px-8">
          {ordered.map((review) => (
            <figure key={review.author + review.text} className="py-6">
              <figcaption className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-base font-semibold">{review.author}</span>
                <span className="sr-only">{review.rating} av 5 stjärnor</span>
                <StarRow count={review.rating} />
              </figcaption>
              <blockquote className="mt-3 text-base leading-relaxed whitespace-pre-line text-stone-700">
                {review.text}
              </blockquote>
            </figure>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
