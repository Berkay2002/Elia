"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { company } from "@/data/company";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  function update(key: keyof typeof form) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const subject = `Offertförfrågan från ${form.name || "webbplatsen"}`;
    const body = `Namn: ${form.name}\nE-post: ${form.email}\nTelefon: ${form.phone}\n\n${form.message}`;
    window.location.href = `${company.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
      </FieldGroup>
      <Button type="submit" variant="brand" className="mt-6 h-11 w-full rounded-xl text-base">
        Skicka förfrågan
      </Button>
      <p className="mt-4 text-sm text-muted-foreground">
        Formuläret öppnar din e-postklient med uppgifterna ifyllda. Ring eller
        mejla direkt för snabbast svar.
      </p>
    </form>
  );
}
