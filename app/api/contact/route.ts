import { NextResponse } from "next/server";
import { Resend } from "resend";
import { company } from "@/data/company";
import { buildConfirmationEmail } from "@/emails/contact-confirmation";
import { buildContactEmailPayload } from "@/emails/contact-request";
import { readContactSubmission } from "@/lib/contact-submission";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const validated = await readContactSubmission(request);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: validated.status });
  }

  const payload = await buildContactEmailPayload(validated.value, {
    from: process.env.CONTACT_FROM_EMAIL || `EA Bygg & Detalj <${company.email}>`,
    to: process.env.CONTACT_TO_EMAIL || company.email,
  }, validated.attachments);

  const idempotencyKey = `contact-form/${validated.value.submissionId || crypto.randomUUID()}`;
  const { data, error } = await resend.emails.send(payload, { idempotencyKey });

  if (error || !data?.id) {
    console.error("Resend contact email failed", {
      name: error?.name,
      message: error?.message,
    });

    return NextResponse.json(
      { error: "Could not send message. Please email or call directly." },
      { status: 502 },
    );
  }

  // The enquiry is already accepted. A failed receipt must not invite a second submission.
  let confirmationSent = false;
  try {
    const receipt = await buildConfirmationEmail(payload.from, validated.value.email, validated.attachments.length);
    const result = await resend.emails.send(receipt, {
      idempotencyKey: `contact-confirmation/${data.id}`,
    });
    confirmationSent = !!result.data?.id && !result.error;
    if (!confirmationSent) console.error("Contact confirmation failed", data.id, result.error?.name);
  } catch {
    console.error("Could not prepare or send contact confirmation", data.id);
  }

  return NextResponse.json({ id: data.id, confirmationSent });
}
