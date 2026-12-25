"use client";

import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight, Bathtub, Check, SealCheck, CookingPot, GridFour,
  Hammer, HouseLine, SpinnerGap, TreeEvergreen, User, Buildings, Briefcase,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { QuoteReceipt, type SubmittedQuote } from "@/components/QuoteReceipt";
import { ProjectPhotos } from "@/components/ProjectPhotos";
import { company } from "@/data/company";
import { audiences, getAudience } from "@/data/audiences";
import type { Service } from "@/data/services";
import { getContactErrors, MAX_MESSAGE_LENGTH, MIN_MESSAGE_LENGTH } from "@/lib/contact-mail";

const audienceIcons = { privat: User, brf: Buildings, foretag: Briefcase };

const categories = [
  { slug: "koksrenovering", label: "Kök", icon: CookingPot, example: "Vi vill byta köksluckor och bänkskiva i vår lägenhet i Haninge." },
  { slug: "badrumsrenovering", label: "Badrum", icon: Bathtub, example: "Vi vill renovera ett badrum på 5 m² i Huddinge och byta badkaret mot en dusch." },
  { slug: "golvlaggning", label: "Golv", icon: GridFour, example: "Vi vill lägga parkett i hall och vardagsrum i Nacka, cirka 40 m²." },
  { slug: "renovering-ombyggnad", label: "Renovering", icon: Hammer, example: "Vi vill göra öppningen mellan köket och vardagsrummet bredare i vår lägenhet i Farsta." },
  { slug: "altan-staket-uteplats", label: "Altan och staket", icon: TreeEvergreen, example: "Vi vill bygga en altan med staket i Tyresö, gärna till våren." },
  { slug: "totalentreprenad", label: "Hela bygget", icon: HouseLine, example: "Vi vill bygga ut villan i Vega med ett sovrum och behöver hjälp med hela bygget." },
] satisfies { slug: Service["slug"]; label: string; icon: typeof Hammer; example: string }[];

const details = [
  { name: "name", label: "Namn", type: "text", autoComplete: "name", placeholder: "För- och efternamn" },
  { name: "email", label: "E-post", type: "email", autoComplete: "email", placeholder: "namn@exempel.se" },
  { name: "phone", label: "Telefon", type: "tel", autoComplete: "tel", placeholder: "Ditt telefonnummer" },
] as const;

const emptyForm = { name: "", email: "", phone: "", message: "", website: "" };
const fieldStyle = "scroll-mt-32 rounded-lg border-stone-300 bg-white px-3.5 text-base placeholder:text-stone-500 focus-visible:border-ink focus-visible:ring-ink/10 md:text-base";
const panelStyle = "min-w-0 scroll-mt-[calc(var(--header-height)+0.75rem)] rounded-2xl border border-stone-200 bg-white p-4 max-sm:-mx-2 shadow-[0_12px_42px_-22px_rgba(54,44,28,0.22)] sm:p-8 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:py-[clamp(1.25rem,calc(10vh-3.5rem),2.5rem)] xl:px-10";

type OnSent = (receipt: SubmittedQuote) => void;

export function ContactForm({ children }: { children: React.ReactNode }) {
  const [receipt, setReceipt] = useState<SubmittedQuote | null>(null);

  if (receipt) {
    return <QuoteReceipt quote={receipt} onNew={() => {
      setReceipt(null);
      requestAnimationFrame(() => document.getElementById("message")?.focus());
    }} />;
  }

  return (
    <>
      {children}
      <EnquiryForm onSent={setReceipt} />
    </>
  );
}

// Reads the address on its own, so that the prerendered form is never replaced while someone is typing in it.
function LinkedChoices({ setSelected, setAudience }: {
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  setAudience: (audience: ReturnType<typeof getAudience>) => void;
}) {
  const params = useSearchParams();
  const service = categories.find(({ slug }) => slug === params.get("tjanst"))?.slug;
  const customer = params.get("kund");

  useLayoutEffect(() => {
    if (service) setSelected((prev) => [...new Set([...prev, service])]);
    if (customer) setAudience(getAudience(customer));
  }, [service, customer, setSelected, setAudience]);

  return null;
}

function EnquiryForm({ onSent }: { onSent: OnSent }) {
  const [audience, setAudience] = useState(() => getAudience(null));
  const AudienceIcon = audienceIcons[audience.key];
  const [selected, setSelected] = useState<string[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [photos, setPhotos] = useState<Blob[]>([]);
  const [preparing, setPreparing] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "photoError">("idle");
  const [showErrors, setShowErrors] = useState(false);
  const submissionId = useRef("");
  const inFlight = useRef(false);
  const formElement = useRef<HTMLFormElement>(null);
  const failure = useRef<HTMLParagraphElement>(null);
  const sending = status === "sending";

  const choices = categories.filter(({ slug }) => selected.includes(slug));
  const project = choices.length ? `Projekt: ${choices.map(({ label }) => label).join(", ")}\n\n` : "";
  const prefix = project + (audience.key === "privat" ? "" : `Förfrågan från ${audience.label}\n\n`);
  const available = MAX_MESSAGE_LENGTH - prefix.length;
  const errors = getContactErrors(form, available);
  const messageLength = form.message.trim().length;
  const messageError = (showErrors || messageLength > available) && errors.message;
  const example = audience.key === "privat" && choices.length === 1
    ? choices[0].example
    : audience.example;

  // Keep what was filled in before the page's JavaScript had loaded.
  useLayoutEffect(() => {
    const early = new FormData(formElement.current!);
    const services = early.getAll("services").map(String);
    setForm((prev) => {
      const next = { ...prev };
      for (const name of Object.keys(prev) as (keyof typeof prev)[]) next[name] = String(early.get(name) ?? "");
      return next;
    });
    if (services.length) setSelected((prev) => [...new Set([...prev, ...services])]);
  }, []);

  useEffect(() => {
    if (status === "error" || status === "photoError") failure.current?.focus();
  }, [status]);

  function edited() {
    // Retries of the same request keep their idempotency key.
    submissionId.current = "";
    if (status === "error" || status === "photoError") setStatus("idle");
  }

  function chooseAudience(key: string) {
    setAudience(getAudience(key));
    edited();
  }

  function update(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    edited();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || preparing) return;

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      setShowErrors(true);
      const field = event.currentTarget.querySelector<HTMLElement>(`[name="${firstError}"]`);
      field?.focus({ preventScroll: true });
      requestAnimationFrame(() => field?.scrollIntoView({ block: "center" }));
      return;
    }

    inFlight.current = true;
    setStatus("sending");
    submissionId.current ||= crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    try {
      const fields = { ...form, message: prefix + form.message.trim(), submissionId: submissionId.current };
      const body = new FormData();
      for (const [key, value] of Object.entries(fields)) body.append(key, value);
      photos.forEach((photo, i) => body.append("photos", photo, `bild-${i + 1}.jpg`));
      const response = await fetch("/api/contact", {
        method: "POST",
        body,
        signal: AbortSignal.timeout(photos.length ? 60000 : 25000),
      });
      if (photos.length && (response.status === 413 || response.status === 422)) {
        setStatus("photoError");
        return;
      }
      const result = response.ok ? await response.json() : null;
      if (!result?.id) {
        setStatus("error");
        return;
      }

      onSent({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        audience: audience.label,
        services: choices.map(({ label }) => label),
        photos,
        submittedAt: new Date(),
        confirmationSent: result.confirmationSent === true,
      });
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    // React holds a submit made before the page is ready, then runs the action and resets the form.
    // Send it the usual way instead, and keep the choices.
    <form ref={formElement} id="offert" action={() => formElement.current?.requestSubmit()}
      onReset={(event) => event.preventDefault()} onSubmit={handleSubmit} noValidate aria-busy={sending} className={panelStyle}>
      <Suspense><LinkedChoices setSelected={setSelected} setAudience={setAudience} /></Suspense>
      <fieldset disabled={sending} className="grid min-w-0 gap-4 sm:gap-5 lg:gap-[clamp(0.875rem,calc(5vh-1.5rem),1.375rem)]">
        <div className="@container">
          <div className="flex flex-col-reverse items-start justify-between gap-4 sm:@min-[26rem]:flex-row sm:@min-[26rem]:items-center">
            <h2 id="project-question" className="font-display text-xl leading-tight font-bold tracking-tight sm:text-3xl">
              {audience.key === "privat" ? "Vad vill du göra?" : "Vad vill ni göra?"}
            </h2>
            <div role="group" aria-label="Jag gör förfrågan som"
              className="grid w-full grid-cols-[1.4fr_0.8fr_1fr] rounded-xl bg-stone-100 p-1 sm:hidden">
              {audiences.map(({ key, label }) => (
                <button key={key} type="button" aria-pressed={key === audience.key}
                  onClick={() => chooseAudience(key)}
                  className="min-h-11 rounded-lg text-[13px] font-medium text-stone-600 aria-pressed:bg-white aria-pressed:font-semibold aria-pressed:text-ink aria-pressed:shadow-sm aria-pressed:ring-1 aria-pressed:ring-stone-200">
                  {label}
                </button>
              ))}
            </div>
            <Select
              disabled={sending}
              value={audience.key}
              // Radix reports an empty value when a linked customer type is set before its options exist.
              onValueChange={(key) => key && chooseAudience(key)}
            >
              <SelectTrigger
                aria-label="Jag gör förfrågan som"
                className="hidden min-h-11 cursor-pointer gap-3 rounded-full sm:flex border-stone-200 bg-stone-50 px-3.5 font-medium text-stone-800 hover:border-stone-400 hover:bg-white focus-visible:ring-stone-300/60 data-[state=open]:border-stone-400 data-[state=open]:bg-white [&>svg]:transition-transform [&[data-state=open]>svg]:rotate-180"
              >
                <SelectValue>
                  <AudienceIcon weight="duotone" className="size-[18px]" />
                  {audience.label}
                </SelectValue>
              </SelectTrigger>
              <SelectContent
                position="popper"
                align="end"
                sideOffset={4}
                collisionPadding={14}
                className="min-w-52 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-[0_12px_36px_-10px_rgba(30,26,18,0.22)] ring-0"
              >
                {audiences.map(({ key, label }) => {
                  const Icon = audienceIcons[key];
                  return (
                    <SelectItem
                      key={key}
                      value={key}
                      textValue={label}
                      className="min-h-12 cursor-pointer rounded-xl pl-3 font-medium text-stone-700 focus:bg-stone-100 data-[state=checked]:bg-[#f7f5ef] data-[state=checked]:text-ink [&>span:first-child]:right-3"
                    >
                      <Icon weight="duotone" className="size-5" />
                      {label}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
          <p className="mt-1 text-sm text-stone-600">{audience.key === "privat" ? "Valfritt. Du kan välja flera." : "Valfritt. Ni kan välja flera."}</p>
          <div role="group" aria-labelledby="project-question" className="mt-2.5 grid grid-cols-3 gap-2">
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
                  {checked && <Check weight="bold" className="absolute top-1 right-1 size-3 text-white" />}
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
          {messageError && <p id="message-error" className="mt-1 text-sm text-destructive">{messageError}</p>}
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
            </div>
          ))}
        </div>
        <input name="website" tabIndex={-1} autoComplete="off" hidden value={form.website} onChange={update} />
        <p className="text-sm leading-5 text-stone-600">
          Vi använder dina uppgifter och eventuella bilder för att bedöma projektet och svara på din förfrågan.{" "}
          <a href="/integritetspolicy" target="_blank" rel="noopener noreferrer"
            className="font-medium text-ink underline underline-offset-4">
            Läs vår integritetspolicy<span className="sr-only"> (öppnas i ny flik)</span>
          </a>
        </p>
        <Button type="submit" disabled={preparing || sending} className="h-13 w-full cursor-pointer gap-3 rounded-lg text-base font-semibold">
          {sending ? <>Skickar… <SpinnerGap className="size-5 motion-safe:animate-spin" /></> : preparing ? "Förbereder bilder…" : <>Skicka förfrågan <ArrowRight className="size-5" /></>}
        </Button>
      </fieldset>
      {status === "photoError" ? (
        <p ref={failure} tabIndex={-1} role="alert" className="mt-4 text-sm leading-6 text-destructive">
          Bilderna kunde inte bifogas. Ta bort en bild eller välj andra bilder och försök igen.
        </p>
      ) : status === "error" ? (
        <p ref={failure} tabIndex={-1} role="alert" className="mt-4 text-sm leading-6 text-destructive">
          Vi kunde inte bekräfta att din förfrågan kom fram. Försök igen eller mejla oss på{" "}
          <a className="underline" href={company.emailHref}>{company.email}</a>. Dina uppgifter finns kvar i formuläret.
        </p>
      ) : (
        <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-stone-600">
          <SealCheck className="size-4 shrink-0" /> Platsbesök och offert är kostnadsfria.
        </p>
      )}
    </form>
  );
}
