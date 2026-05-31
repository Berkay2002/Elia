"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { company } from "@/data/company";

type SubmitStatus = "idle" | "sending" | "sent" | "error";

const emptyForm = { name: "", email: "", phone: "", message: "", website: "" };

export function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [submissionId, setSubmissionId] = useState(() => createSubmissionId());
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function update(key: keyof typeof form) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
      if (status !== "idle") {
        setStatus("idle");
        setErrorMessage("");
      }
    };
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, submissionId }),
      });

      const result = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        throw new Error(result?.error || "Det gick inte att skicka formuläret.");
      }

      setStatus("sent");
      setForm(emptyForm);
      setSubmissionId(createSubmissionId());
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Det gick inte att skicka formuläret.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Namn</FieldLabel>
          <Input id="name" name="name" autoComplete="name" required value={form.name} onChange={update("name")} />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">E-post</FieldLabel>
          <Input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update("email")} />
        </Field>
        <Field>
          <FieldLabel htmlFor="phone">Telefon</FieldLabel>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} />
        </Field>
        <Field>
          <FieldLabel htmlFor="message">Beskriv ditt projekt</FieldLabel>
          <Textarea id="message" name="message" required rows={5} value={form.message} onChange={update("message")} />
        </Field>
        <Input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
          value={form.website}
          onChange={update("website")}
        />
      </FieldGroup>
      <Button type="submit" variant="brand" className="mt-6 h-11 w-full rounded-xl text-base" disabled={status === "sending"}>
        {status === "sending" ? "Skickar..." : "Skicka förfrågan"}
      </Button>
      <div aria-live="polite" className="mt-4 text-sm text-muted-foreground">
        {status === "sent" ? (
          <p>Tack, din förfrågan är skickad. Vi återkommer så snart vi kan.</p>
        ) : status === "error" ? (
          <p className="text-destructive">
            {errorMessage} Mejla gärna direkt på <a className="underline" href={company.emailHref}>{company.email}</a>.
          </p>
        ) : (
          <p>Formuläret skickas direkt till oss. Ring eller mejla direkt för snabbast svar.</p>
        )}
      </div>
    </form>
  );
}

function createSubmissionId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
