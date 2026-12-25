"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CaretDown, CaretLeft, CaretRight, EnvelopeSimple, Phone, Printer, WarningCircle, X,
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
  const longMessage = message.length > 300 || message.split("\n").length > 6;
  const start = message.split("\n").slice(0, 4).join("\n").trimEnd();
  const beginning = start.length > 200 ? start.slice(0, 200).replace(/\s+\S*$/, "") : start;
  const date = quote.submittedAt.toLocaleString("sv-SE", {
    timeZone: "Europe/Stockholm", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
  const mailto = company.emailHref + "?subject=" + encodeURIComponent("Komplettering av offertförfrågan " + date);

  useEffect(() => {
    const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
    toTop();
    // After the back button, the browser starts to glide down to where the visitor was in the form.
    window.addEventListener("scroll", toTop, { once: true, signal: AbortSignal.timeout(500) });
  }, []);

  return (
    <section
      className="quote-receipt col-span-full grid min-w-0 gap-y-9 lg:grid-cols-[1.3fr_1fr] lg:gap-x-[6vw] lg:gap-y-14 print:block"
      aria-labelledby="receipt-title"
    >
      <h1
        ref={heading}
        id="receipt-title"
        aria-describedby="receipt-summary"
        tabIndex={-1}
        className="page-title max-lg:-mb-5 outline-none lg:self-end print:mb-3 print:text-3xl"
      >
        {greeting}
      </h1>
      <div className="min-w-0 lg:self-end">
        <p id="receipt-summary" className="lead">
          Vi har fått {personal ? "din" : "er"} förfrågan och hör normalt av oss <strong className="font-semibold text-ink">inom ett dygn på vardagar</strong>.
          {" "}Behöver vi se platsen bokar vi en tid tillsammans. Besöket är kostnadsfritt.
        </p>
        {confirmationSent ? (
          <p className="mt-3 text-sm leading-6 wrap-anywhere text-stone-700 sm:text-base">
            Bekräftelse skickad till <strong className="font-semibold text-ink">{email}</strong>
          </p>
        ) : (
          <p className="mt-4 flex max-w-xl gap-2.5 text-sm leading-6 text-amber-950 sm:text-base">
            <WarningCircle className="mt-0.5 size-5 shrink-0" />
            Bekräftelsemejlet kunde inte skickas. {personal ? "Du" : "Ni"} behöver inte skicka in formuläret igen.
          </p>
        )}
      </div>

      <div className="min-w-0 border-t border-stone-300 pt-6 lg:pt-8 print:mt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 className="font-display text-2xl font-bold tracking-tight">{personal ? "Din" : "Er"} förfrågan</h2>
          <button type="button" title="Skriv ut eller spara som PDF" onClick={() => window.print()} className="text-link cursor-pointer text-sm print:hidden">
            <Printer /> Skriv ut
          </button>
        </div>
        <time dateTime={quote.submittedAt.toISOString()} className="block text-sm text-stone-600">{date}</time>
        {services.length > 0 && <h3 className="mt-5 font-semibold">{services.join(", ")}</h3>}
        <p id="receipt-message" className={`${services.length ? "mt-1" : "mt-5"} max-w-2xl leading-relaxed wrap-anywhere whitespace-pre-wrap text-stone-700`}>
          {longMessage && !expanded ? (
            <>
              <span className="print:hidden">{beginning}…</span>
              <span className="hidden print:inline">{message}</span>
            </>
          ) : message}
        </p>
        {longMessage && (
          <button type="button" aria-expanded={expanded} aria-controls="receipt-message" onClick={() => setExpanded(!expanded)} className="text-link cursor-pointer text-sm print:hidden">
            {expanded ? "Visa mindre" : "Visa hela meddelandet"} <CaretDown className={expanded ? "rotate-180" : ""} />
          </button>
        )}
        {photos.length > 0 && <SubmittedPhotos photos={photos} />}
        <address className="mt-6 text-sm leading-6 wrap-anywhere text-stone-700 not-italic sm:text-base">
          {name}, {audience}<br />
          {email}{phone && <><br />{phone}</>}
        </address>
      </div>

      <div className="min-w-0 border-t border-stone-300 pt-6 lg:pt-8 print:hidden">
        <h2 className="flex min-h-11 items-center font-display text-2xl font-bold tracking-tight">Vill {personal ? "du" : "ni"} lägga till något?</h2>
        <p className="leading-relaxed text-stone-700">
          {confirmationSent ? "Svara på bekräftelsen eller kontakta oss direkt." : "Mejla oss gärna med fler uppgifter eller en ny e-postadress."}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={mailto} className="action-link"><EnvelopeSimple /> Mejla oss</a>
          <a href={company.phoneHref} className="text-link"><Phone /> {company.phone}</a>
        </div>
        <div id="offert" className="mt-8 flex scroll-mt-32 flex-wrap items-center gap-x-6 text-sm">
          <Link href="/projekt" className="text-link">Se våra projekt</Link>
          <button type="button" onClick={onNew} className="text-link cursor-pointer">Ny förfrågan</button>
        </div>
      </div>
      <p className="mt-5 hidden text-sm print:block">{company.legalName}, {company.email}, {company.phone}</p>
    </section>
  );
}
