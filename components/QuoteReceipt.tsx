"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft, ArrowUpRight, CaretDown, CaretLeft, CaretRight, CheckCircle,
  EnvelopeSimple, EnvelopeSimpleOpen, Phone, Plus, Printer, User, WarningCircle, X,
} from "@phosphor-icons/react";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PhotoPreview } from "@/components/ProjectPhotos";
import { company } from "@/data/company";
import type { ContactRequest } from "@/lib/contact-mail";

export type SubmittedQuote = Pick<ContactRequest, "name" | "email" | "phone" | "message"> & {
  audience: string;
  services: string[];
  photos: Blob[];
  submittedAt: Date;
  confirmationSent: boolean;
};

function SubmittedPhotos({ photos }: { photos: Blob[] }) {
  const [active, setActive] = useState(0);
  const move = (offset: number) => setActive((index) => (index + offset + photos.length) % photos.length);

  return (
    <Dialog>
      <div className="mt-4 flex flex-wrap gap-2 print:break-inside-avoid">
        {photos.map((photo, index) => (
          <DialogTrigger
            key={index}
            aria-label={`Visa bild ${index + 1} av ${photos.length}`}
            onClick={() => setActive(index)}
            className="size-16 cursor-zoom-in rounded-lg ring-1 ring-black/5 outline-offset-4 transition-shadow hover:ring-2 hover:ring-stone-500 sm:size-20"
          >
            <PhotoPreview photo={photo} number={index + 1} />
          </DialogTrigger>
        ))}
      </div>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton={false}
        className="gap-2 p-3 sm:max-w-3xl"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="flex items-center justify-between pl-2">
          <DialogTitle aria-live="polite">Bild {active + 1} av {photos.length}</DialogTitle>
          <div className="flex gap-1">
            {photos.length > 1 && <>
              <button type="button" aria-label="Föregående bild" onClick={() => move(-1)} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-stone-100"><CaretLeft size={20} /></button>
              <button type="button" aria-label="Nästa bild" onClick={() => move(1)} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-stone-100"><CaretRight size={20} /></button>
            </>}
            <DialogClose aria-label="Stäng bilder" className="grid size-11 cursor-pointer place-items-center rounded-full bg-stone-100 hover:bg-stone-200"><X size={20} /></DialogClose>
          </div>
        </div>
        <PhotoPreview photo={photos[active]} number={active + 1} full />
      </DialogContent>
    </Dialog>
  );
}

export function QuoteReceipt({ quote, onNew }: { quote: SubmittedQuote; onNew: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [expanded, setExpanded] = useState(false);
  const { name, email, phone, message, audience, services, photos, confirmationSent } = quote;
  const firstName = name.split(/\s/)[0];
  const personal = audience === "Privatperson";
  const greeting = personal && /^[\p{L}'’-]{2,20}$/u.test(firstName)
    ? `Tack, ${firstName}!`
    : personal ? "Tack för din förfrågan!" : "Tack för er förfrågan!";
  const longMessage = message.length > 200 || message.split("\n").length > 4;
  const date = quote.submittedAt.toLocaleString("sv-SE", {
    timeZone: "Europe/Stockholm", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
  const mailto = company.emailHref + "?subject=" + encodeURIComponent("Komplettering av offertförfrågan " + date);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <section
      className="quote-receipt col-span-full grid min-w-0 items-center gap-y-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-x-[min(5vw,5rem)] print:block"
      aria-labelledby="receipt-title"
    >
      <div className="min-w-0 lg:self-end">
        <p className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
          <CheckCircle weight="fill" className="size-6 motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-300" />
          Förfrågan mottagen
        </p>
        <h1
          ref={heading}
          id="receipt-title"
          aria-describedby="receipt-summary"
          tabIndex={-1}
          className="mt-3 font-display text-[clamp(2.5rem,8vw,4.5rem)] leading-[1.05] font-bold tracking-[-0.045em] text-balance wrap-anywhere outline-none lg:mt-5 print:text-3xl"
        >
          {greeting}
        </h1>
        <p id="receipt-summary" className="mt-4 max-w-lg text-base leading-relaxed text-pretty text-stone-700 sm:text-lg">
          Vi läser igenom {personal ? "din" : "er"} förfrågan och hör normalt av oss <strong className="font-semibold text-ink">inom ett dygn på vardagar</strong>.
          {" "}Behöver vi se platsen bokar vi en tid tillsammans. Besöket är kostnadsfritt.
        </p>
        {confirmationSent ? (
          <p className="mt-4 flex items-start gap-2.5 text-sm leading-6 text-stone-700 sm:text-base">
            <EnvelopeSimpleOpen className="mt-0.5 size-5 shrink-0" />
            <span className="min-w-0 wrap-anywhere">Bekräftelse skickad till <strong className="font-semibold text-ink">{email}</strong></span>
          </p>
        ) : (
          <p className="mt-4 flex max-w-lg gap-2.5 rounded-xl border border-amber-900/15 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            <WarningCircle className="mt-0.5 size-5 shrink-0" />
            Vi har fått förfrågan men kunde inte skicka ett bekräftelsemejl. {personal ? "Du" : "Ni"} behöver inte skicka in formuläret igen.
          </p>
        )}
      </div>

      <div className="min-w-0 rounded-2xl border border-stone-200 bg-white shadow-[0_12px_42px_-22px_rgba(54,44,28,0.22)] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300 lg:col-start-2 lg:row-span-2 lg:row-start-1 print:mt-6 print:shadow-none">
        <div className="px-5 py-5 sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{personal ? "Din" : "Er"} förfrågan</h2>
            <button type="button" title="Skriv ut eller spara som PDF" onClick={() => window.print()} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-stone-200 px-3 text-sm font-medium hover:bg-stone-50 print:hidden">
              <Printer className="size-4" /> Skriv ut
            </button>
          </div>
          <time dateTime={quote.submittedAt.toISOString()} className="mt-1 block text-sm text-stone-600">{date}</time>
          <div className="my-5 border-y border-stone-200 py-5">
            <h3 className="font-display text-lg font-bold tracking-tight">{services.join(" · ") || "Projektbeskrivning"}</h3>
            <p id="receipt-message" className="mt-2 leading-relaxed wrap-anywhere whitespace-pre-wrap text-stone-700">
              {longMessage && !expanded ? (
                <>
                  <span className="print:hidden">{message.split("\n").slice(0, 4).join("\n").slice(0, 200).trimEnd()}…</span>
                  <span className="hidden print:inline">{message}</span>
                </>
              ) : message}
            </p>
            {longMessage && (
              <button type="button" aria-expanded={expanded} aria-controls="receipt-message" onClick={() => setExpanded(!expanded)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold hover:underline print:hidden">
                {expanded ? "Visa mindre" : "Visa hela meddelandet"} <CaretDown className={expanded ? "rotate-180" : ""} />
              </button>
            )}
            {photos.length > 0 && <SubmittedPhotos photos={photos} />}
          </div>
          <ul className="grid gap-2.5 text-sm text-stone-700 sm:text-base">
            <li className="flex items-start gap-3"><User className="mt-0.5 size-5 shrink-0" /><span className="min-w-0 wrap-anywhere">{name} · {audience}</span></li>
            <li className="flex items-start gap-3"><EnvelopeSimple className="mt-0.5 size-5 shrink-0" /><span className="min-w-0 wrap-anywhere">{email}</span></li>
            {phone && <li className="flex items-start gap-3"><Phone className="mt-0.5 size-5 shrink-0" /><span className="min-w-0 wrap-anywhere">{phone}</span></li>}
          </ul>
        </div>
        <div className="rounded-b-2xl border-t border-stone-200 bg-stone-50 px-5 py-5 sm:px-8 sm:py-6 print:hidden">
          <h3 className="font-display text-lg font-bold tracking-tight">Vill {personal ? "du" : "ni"} lägga till något?</h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">
            {confirmationSent ? "Svara på bekräftelsen eller kontakta oss direkt." : "Mejla oss gärna med fler uppgifter eller en ny e-postadress."}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
            <a href={mailto} className="action-link w-full sm:w-auto">Mejla oss <ArrowUpRight /></a>
            <a href={company.phoneHref} className="inline-flex min-h-11 w-full items-center justify-center gap-2 text-sm font-semibold hover:underline sm:w-auto"><Phone size={18} /> {company.phone}</a>
          </div>
        </div>
      </div>

      <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start print:hidden">
        <Image src="/images/offert-brevlada.webp" width={1200} height={600} alt="" sizes="(min-width:1024px) 40vw, 85vw" loading="eager"
          className="mx-auto w-full max-w-[28rem] [mask-image:linear-gradient(transparent,black_9%,black_96%,transparent)] mix-blend-multiply lg:mx-0" />
        <div id="offert" className="mt-4 flex scroll-mt-32 flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"><ArrowLeft /> Till startsidan</Link>
          <button type="button" onClick={onNew} className="inline-flex min-h-11 cursor-pointer items-center gap-2 underline-offset-4 hover:underline"><Plus /> Ny förfrågan</button>
        </div>
      </div>
      <p className="mt-5 hidden text-sm print:block">{company.legalName} · {company.email} · {company.phone}</p>
    </section>
  );
}
