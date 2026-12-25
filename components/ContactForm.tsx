"use client";

import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Bathtub, Check, SealCheck, CookingPot, GridFour,
  EnvelopeSimple, Hammer, HouseLine, Phone, SpinnerGap, TreeEvergreen,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { QuoteReceipt, type SubmittedQuote } from "@/components/QuoteReceipt";
import { ProjectPhotos } from "@/components/ProjectPhotos";
import { company } from "@/data/company";
import { audiences, getAudience } from "@/data/audiences";
import type { Service } from "@/data/services";
import { correctedEmail } from "@/lib/email-typo";
import { getContactErrors, MAX_MESSAGE_LENGTH, MIN_MESSAGE_LENGTH } from "@/lib/contact-mail";
import { sendForm } from "@/lib/send-form";

const categories = [
  { slug: "koksrenovering", label: "Kök", icon: CookingPot, example: "Vi vill byta köksluckor och bänkskiva i vår lägenhet i Haninge." },
  { slug: "badrumsrenovering", label: "Badrum", icon: Bathtub, example: "Vi vill renovera ett badrum på 5 m² i Huddinge och byta badkaret mot en dusch." },
  { slug: "golvlaggning", label: "Golv", icon: GridFour, example: "Vi vill lägga parkett i hall och vardagsrum i Nacka, cirka 40 m²." },
  { slug: "renovering-ombyggnad", label: "Renovering", icon: Hammer, example: "Vi vill göra öppningen mellan köket och vardagsrummet bredare i vår lägenhet i Farsta." },
  { slug: "altan-staket-uteplats", label: "Altan och staket", icon: TreeEvergreen, example: "Vi vill bygga en altan med staket i Tyresö, gärna till våren." },
  { slug: "totalentreprenad", label: "Hela bygget", icon: HouseLine, example: "Vi vill bygga ut villan i Vega med ett sovrum och behöver hjälp med hela bygget." },
] satisfies { slug: Service["slug"]; label: string; icon: typeof Hammer; example: string }[];

// Services with a page but no choice of their own in the form.
const withoutChoice: Record<string, string> = { tillbyggnad: "totalentreprenad", takrenovering: "renovering-ombyggnad" };
const roofExample = "Vi vill lägga om tegeltaket på vårt radhus i Huddinge. Det är cirka 90 m² och har två takfönster.";

const details = [
  { name: "name", label: "Namn", type: "text", autoComplete: "name", placeholder: "För- och efternamn" },
  { name: "email", label: "E-post", type: "email", autoComplete: "email", placeholder: "namn@exempel.se" },
  { name: "phone", label: "Telefon", type: "tel", autoComplete: "tel", placeholder: "Ditt telefonnummer" },
] as const;

const emptyForm = { name: "", email: "", phone: "", message: "", website: "" };
const fieldStyle = "scroll-mt-32 rounded-lg border-stone-300 bg-white px-3.5 text-base placeholder:text-stone-500 focus-visible:border-ink focus-visible:ring-ink/10 md:text-base";
const panelStyle = "min-w-0 scroll-mt-[calc(var(--header-height)+1rem)] lg:col-start-1 lg:row-start-2";

type Draft = {
  audience: ReturnType<typeof getAudience>;
  selected: string[];
  links: string[];
  form: typeof emptyForm;
  photos: Blob[];
  attempt: { id: string; content: string; photos: Blob[] } | null;
};

// What the visitor has filled in, kept while they look at other pages. It is gone when the tab closes or reloads.
let draft: Draft | null = null;

type Failure = "error" | "offline" | "photoError";

// A request on its way and how it went, so that a visitor who leaves the page meanwhile gets to know when they return.
let delivery: Promise<SubmittedQuote | Failure> | null = null;
let outcome: SubmittedQuote | Failure | null = null;

async function deliver(
  body: FormData,
  quote: Omit<SubmittedQuote, "submittedAt" | "confirmationSent">,
  onProgress: (percent: number) => void,
) {
  try {
    const { status, answer } = await sendForm("/api/contact", body, onProgress);
    if (quote.photos.length && (status === 413 || status === 422)) outcome = "photoError";
    else if (!answer?.id) outcome = "error";
    else {
      draft = null;
      outcome = { ...quote, submittedAt: new Date(), confirmationSent: answer.confirmationSent === true };
    }
  } catch {
    outcome = navigator.onLine ? "error" : "offline";
  }
  delivery = null;
  return outcome;
}

type OnSent = (receipt: SubmittedQuote) => void;

export function ContactForm({ header, aside }: { header: React.ReactNode; aside: React.ReactNode }) {
  const [receipt, setReceipt] = useState(() => typeof outcome === "string" ? null : outcome);

  useEffect(() => { outcome = null; }, []);

  if (receipt) {
    return <QuoteReceipt quote={receipt} onNew={() => {
      setReceipt(null);
      requestAnimationFrame(() => document.getElementById("message")?.focus());
    }} />;
  }

  return (
    <>
      {header}
      <EnquiryForm onSent={setReceipt} />
      {aside}
    </>
  );
}

// Reads the address on its own, so that the prerendered form is never replaced while someone is typing in it.
function LinkedChoices({ setSelected, setAudience, setLinks }: {
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  setLinks: React.Dispatch<React.SetStateAction<string[]>>;
  setAudience: (audience: ReturnType<typeof getAudience>) => void;
}) {
  const params = useSearchParams();
  const linked = params.get("tjanst");
  const wanted = linked && (withoutChoice[linked] ?? linked);
  const service = categories.find(({ slug }) => slug === wanted)?.slug;
  const customer = params.get("kund");

  useLayoutEffect(() => {
    const link = `${linked} ${customer}`;
    // Going back in the browser must not undo what the visitor has changed since.
    if (draft?.links.includes(link)) return;
    setLinks((prev) => [...prev, link]);
    if (service) setSelected((prev) => [...new Set([...prev, service])]);
    if (customer) setAudience(getAudience(customer));
  }, [linked, service, customer, setSelected, setAudience, setLinks]);

  return null;
}

function EnquiryForm({ onSent }: { onSent: OnSent }) {
  const [audience, setAudience] = useState(() => draft?.audience ?? getAudience(null));
  const [selected, setSelected] = useState(() => draft?.selected ?? []);
  const [links, setLinks] = useState(() => draft?.links ?? []);
  const [form, setForm] = useState(() => draft?.form ?? emptyForm);
  const [photos, setPhotos] = useState(() => draft?.photos ?? []);
  const [preparing, setPreparing] = useState(false);
  const [request, setRequest] = useState(() => delivery);
  const [failed, setFailed] = useState(() => typeof outcome === "string" ? outcome : null);
  const [sent, setSent] = useState(100);
  const [showErrors, setShowErrors] = useState(false);
  const [checkedEmail, setCheckedEmail] = useState("");
  const suggestion = checkedEmail === form.email && correctedEmail(form.email);
  const touched = useRef(draft !== null);
  const attempt = useRef(draft?.attempt ?? null);
  const formElement = useRef<HTMLFormElement>(null);
  const failure = useRef<HTMLDivElement>(null);
  const sending = request !== null;

  const choices = categories.filter(({ slug }) => selected.includes(slug));
  const project = choices.length ? `Projekt: ${choices.map(({ label }) => label).join(", ")}\n\n` : "";
  const prefix = project + (audience.key === "privat" ? "" : `Förfrågan från ${audience.label}\n\n`);
  const available = MAX_MESSAGE_LENGTH - prefix.length;
  const errors = getContactErrors(form, available);
  const messageLength = form.message.trim().length;
  const messageError = (showErrors || messageLength > available) && errors.message;
  const example = audience.key === "privat" && choices.length === 1
    ? choices[0].slug === "renovering-ombyggnad" && links.some((link) => link.startsWith("takrenovering")) ? roofExample : choices[0].example
    : audience.example;

  // Keep what was filled in before the page's JavaScript had loaded.
  useLayoutEffect(() => {
    const early = new FormData(formElement.current!);
    const services = early.getAll("services").map(String);
    setForm((prev) => {
      const next = { ...prev };
      // The fields are locked, and have no value to read, while a request is being sent.
      for (const name of Object.keys(prev) as (keyof typeof prev)[]) next[name] = String(early.get(name) ?? prev[name]);
      return next;
    });
    if (services.length) setSelected((prev) => [...new Set([...prev, ...services])]);
    // Only what the visitor has changed: a link may already have chosen for them.
    const changed = formElement.current!.querySelector<HTMLInputElement>("[name=audience]:checked:not([checked])");
    if (changed) setAudience(getAudience(changed.value));
    if (changed || services.length || Object.keys(emptyForm).some((name) => early.get(name))) touched.current = true;
  }, []);

  useEffect(() => {
    if (touched.current) draft = { audience, selected, links, form, photos, attempt: attempt.current };
  });

  // Wait for a pause, so that a half-written address is not questioned.
  useEffect(() => {
    const pause = setTimeout(() => setCheckedEmail(form.email), 800);
    return () => clearTimeout(pause);
  }, [form.email]);

  useEffect(() => {
    if (failed) failure.current?.focus();
  }, [failed]);

  useEffect(() => {
    let left = false;
    void request?.then((result) => {
      if (left) return;
      outcome = null;
      if (typeof result === "string") {
        setRequest(null);
        setFailed(result);
      } else onSent(result);
    });
    return () => { left = true; };
  }, [request, onSent]);

  function edited() {
    touched.current = true;
    setFailed(null);
  }

  function update(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    edited();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (delivery || preparing) return;

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      setShowErrors(true);
      const field = event.currentTarget.querySelector<HTMLElement>(`[name="${firstError}"]`);
      field?.focus({ preventScroll: true });
      requestAnimationFrame(() => field?.scrollIntoView({ block: "center" }));
      return;
    }

    const content = JSON.stringify([prefix, form]);
    // A retry of the same request keeps its idempotency key.
    if (attempt.current?.content !== content || attempt.current.photos !== photos) {
      const id = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      attempt.current = { id, content, photos };
    }
    const fields = { ...form, message: prefix + form.message.trim(), submissionId: attempt.current.id };
    const body = new FormData();
    for (const [key, value] of Object.entries(fields)) body.append(key, value);
    photos.forEach((photo, i) => body.append("photos", photo, `bild-${i + 1}.jpg`));
    setSent(0);
    setFailed(null);
    delivery = deliver(body, {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
      audience: audience.label,
      services: choices.map(({ label }) => label),
      photos,
    }, setSent);
    setRequest(delivery);
  }

  function mailWay() {
    const text = encodeURIComponent(`${prefix}${form.message.trim()}\n\n${form.name.trim()}\n${form.phone.trim()}`.trim());
    // Some mail programs refuse long links, so a long description is left out.
    const short = text.length < 1800;
    return (
      <>
        <a className="text-link" href={`${company.emailHref}?subject=${encodeURIComponent("Offertförfrågan")}${short ? `&body=${text}` : ""}`}>
          <EnvelopeSimple /> Mejla förfrågan
        </a>
        {(!short || photos.length > 0) && (
          <span className="basis-full text-stone-600">
            Lägg själv till {[!short && "texten", photos.length > 0 && "bilderna"].filter(Boolean).join(" och ")} i mejlet.
          </span>
        )}
      </>
    );
  }

  return (
    // React holds a submit made before the page is ready, then runs the action and resets the form.
    // Send it the usual way instead, and keep the choices.
    <form ref={formElement} id="offert" action={() => formElement.current?.requestSubmit()}
      onReset={(event) => event.preventDefault()} onSubmit={handleSubmit} noValidate aria-busy={sending} className={panelStyle}>
      <Suspense><LinkedChoices setSelected={setSelected} setAudience={setAudience} setLinks={setLinks} /></Suspense>
      <noscript>
        <p className="mb-5 border-l-4 border-ink pl-4">
          Formuläret fungerar inte utan JavaScript. Mejla <a className="font-semibold underline underline-offset-4" href={company.emailHref}>{company.email}</a>{" "}
          eller ring <a className="font-semibold whitespace-nowrap underline underline-offset-4" href={company.phoneHref}>{company.phone}</a>.
        </p>
      </noscript>
      <fieldset disabled={sending} className="grid min-w-0 gap-4 sm:gap-5 lg:gap-[clamp(0.875rem,calc(5vh-1.5rem),1.375rem)]">
        <div className="@container">
          <div className="flex flex-col-reverse gap-x-6 gap-y-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="shrink-0">
              <h2 id="project-question" className="font-display text-xl leading-tight font-bold tracking-tight sm:text-2xl">
                {audience.key === "privat" ? "Vad vill du göra?" : "Vad vill ni göra?"}
              </h2>
              <p className="mt-0.5 text-sm text-stone-600">{audience.key === "privat" ? "Valfritt. Du kan välja flera." : "Valfritt. Ni kan välja flera."}</p>
            </div>
            <div role="radiogroup" aria-label="Jag gör förfrågan som" className="grid grid-cols-[1.4fr_0.8fr_1fr] rounded-lg bg-stone-100 p-1 sm:w-80 sm:min-w-0">
              {audiences.map(({ key, label }) => (
                <label key={key} className="relative cursor-pointer">
                  <input type="radio" name="audience" value={key} checked={key === audience.key}
                    onChange={() => { setAudience(getAudience(key)); edited(); }} className="peer sr-only" />
                  <span className="grid min-h-11 place-items-center rounded-md text-[13px] font-medium text-stone-600 hover:text-ink peer-checked:bg-white peer-checked:font-semibold peer-checked:text-ink peer-checked:shadow-sm peer-checked:ring-1 peer-checked:ring-stone-300 forced-colors:peer-checked:underline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                    {label}
                  </span>
                </label>
              ))}
            </div>
          </div>
          <div role="group" aria-labelledby="project-question" className="mt-3 grid grid-cols-3 gap-2">
            {categories.map(({ slug, icon: Icon, label }) => {
              const checked = selected.includes(slug);
              return (
                <label key={slug} className="relative cursor-pointer">
                  <input
                    type="checkbox"
                    name="services"
                    value={slug}
                    checked={checked}
                    className="peer sr-only"
                    onChange={() => {
                      setSelected(checked ? selected.filter((item) => item !== slug) : [...selected, slug]);
                      edited();
                    }}
                  />
                  <span className="flex min-h-16 flex-col items-center justify-center gap-1 rounded-lg border border-stone-300 px-1 py-2 text-center text-[13px] leading-tight max-[360px]:text-xs font-medium transition-colors hover:border-stone-600 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white motion-safe:transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 sm:text-sm lg:min-h-12 lg:flex-row lg:gap-1.5 lg:text-[13px] xl:gap-2 xl:text-sm">
                    <Icon className="size-5 shrink-0" />
                    {slug === "altan-staket-uteplats" ? <><span className="sm:hidden">Altan/staket</span><span className="hidden sm:inline">{label}</span></> : label}
                  </span>
                  {checked && <Check weight="bold" className="absolute top-1 right-1 size-3 text-white forced-colors:text-[CanvasText]" />}
                </label>
              );
            })}
          </div>
        </div>

        <div className="@container">
          <div className="flex flex-wrap items-baseline justify-between gap-1">
            <label htmlFor="message" className="text-sm font-semibold">
              {audience.key === "privat" ? "Beskriv ditt projekt" : "Beskriv ert projekt"}
            </label>
            <span id="message-hint" className={messageLength && !messageError ? "text-xs tabular-nums text-stone-600" : "sr-only"}>
              {messageLength < MIN_MESSAGE_LENGTH
                ? `Minst ${MIN_MESSAGE_LENGTH} tecken`
                : `${messageLength} / ${available}`}
            </span>
          </div>
          {audience.key !== "privat" && <p className="mt-1 text-sm text-stone-600">{audience.advice}</p>}
          <div className="mt-2 grid grid-cols-1 gap-2.5 @min-[24rem]:grid-cols-[minmax(0,1fr)_8.75rem]">
            <Textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder={example}
              value={form.message}
              onChange={update}
              aria-invalid={!!messageError}
              aria-describedby={messageError ? "message-error" : "message-hint"}
              className={`${fieldStyle} max-h-64 min-h-28 resize-none rounded-xl py-3 leading-normal`}
            />
            {messageError && <p id="message-error" className="-mt-1.5 text-sm text-destructive @min-[24rem]:col-start-1 @min-[24rem]:row-start-2">{messageError}</p>}
            <ProjectPhotos
              photos={photos}
              busy={preparing}
              setBusy={setPreparing}
              sending={sending}
              onChange={(next) => {
                setPhotos(next);
                edited();
              }}
            />
          </div>
          <p id="photo-privacy" className="mt-2 text-sm leading-5 text-stone-600">
            Undvik personer, dokument och portkoder i bilderna.{" "}
            <a href="/integritetspolicy#bilder" target="_blank" rel="noopener noreferrer"
              className="font-medium text-ink underline underline-offset-4">
              Så hanterar vi bilder<span className="sr-only"> (öppnas i ny flik)</span>
            </a>
          </p>
        </div>

        <div className="grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-x-4">
          {details.map(({ name, label, ...props }) => (
            <div key={name} className={name === "name" ? "sm:col-span-2" : ""}>
              <label htmlFor={name} className="text-sm font-semibold">
                {label}
                {name === "phone" && <span className="font-normal text-stone-600"> (valfritt)</span>}
              </label>
              <Input
                {...props}
                autoCapitalize={name === "name" ? "words" : "none"}
                spellCheck={false}
                inputMode={props.type}
                enterKeyHint={name === "phone" ? "done" : "next"}
                id={name}
                name={name}
                required={name !== "phone"}
                value={form[name]}
                onChange={update}
                aria-invalid={showErrors && !!errors[name]}
                aria-describedby={showErrors && errors[name] ? `${name}-error` : undefined}
                className={`${fieldStyle} mt-1.5 h-12 sm:h-11`}
              />
              {showErrors && errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-destructive">{errors[name]}</p>}
              {name === "email" && (
                <div role="status">
                  {suggestion && (
                    <button type="button" className="min-h-11 cursor-pointer text-left text-sm wrap-anywhere"
                      onClick={() => {
                        setForm((prev) => ({ ...prev, email: suggestion }));
                        edited();
                        formElement.current?.querySelector<HTMLElement>("#phone")?.focus();
                      }}>
                      Menade du <span className="font-semibold underline underline-offset-4">{suggestion}</span>?
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        <input name="website" tabIndex={-1} autoComplete="off" hidden value={form.website} onChange={update} />
        <p className="text-sm leading-5 text-stone-600">
          Vi använder dina uppgifter och eventuella bilder för att bedöma projektet och svara på din förfrågan.{" "}
          <a href="/integritetspolicy" target="_blank" rel="noopener noreferrer"
            className="font-medium whitespace-nowrap text-ink underline underline-offset-4">
            Läs vår integritetspolicy<span className="sr-only"> (öppnas i ny flik)</span>
          </a>
        </p>
        <Button type="submit" disabled={preparing || sending} className={`h-13 w-full cursor-pointer gap-3 rounded-lg text-base font-semibold tabular-nums ${sending ? "disabled:opacity-100" : ""}`}>
          {sending ? <>{photos.length > 0 && sent < 100 ? `Skickar bilder ${sent} %` : "Skickar…"} <SpinnerGap className="size-5 motion-safe:animate-spin" /></> : preparing ? "Förbereder bilder…" : "Skicka förfrågan"}
        </Button>
      </fieldset>
      {failed ? (
        <div ref={failure} tabIndex={-1} role="alert" className="mt-4 text-sm leading-6">
          <p className="text-destructive">
            {failed === "photoError" ? "Bilderna kunde inte bifogas. Ta bort en bild eller välj andra bilder och försök igen."
              : failed === "offline" ? "Det verkar saknas internet. Texten finns kvar här. Försök igen när internet fungerar, eller ring oss."
              : "Vi kunde inte bekräfta att förfrågan kom fram. Texten finns kvar här. Försök igen, eller kontakta oss direkt."}
          </p>
          {failed !== "photoError" && (
            <p className="mt-1 flex flex-wrap items-center gap-x-6">
              <a className="text-link" href={company.phoneHref}><Phone /> {company.phone}</a>
              {failed === "error" && mailWay()}
            </p>
          )}
        </div>
      ) : (
        <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-stone-600">
          <SealCheck className="size-4 shrink-0" /> Platsbesök och offert är kostnadsfria.
        </p>
      )}
    </form>
  );
}
