"use client";

import { X } from "@phosphor-icons/react";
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
      <DialogTrigger className="text-link cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4">
        Läs omdömen
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[85dvh] flex-col gap-0 overflow-hidden rounded-lg p-0 sm:max-w-xl"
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
          <DialogClose aria-label="Stäng omdömen" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md hover:bg-stone-100">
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
