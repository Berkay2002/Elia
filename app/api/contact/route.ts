import { NextResponse } from "next/server";
import { Resend } from "resend";
import { company } from "@/data/company";
import { buildContactEmailPayload, validateContactRequest } from "@/lib/contact-mail";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const validated = validateContactRequest(body);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const payload = buildContactEmailPayload(validated.value, {
    from: process.env.CONTACT_FROM_EMAIL || `EA Bygg & Detalj <${company.email}>`,
    to: process.env.CONTACT_TO_EMAIL || company.email,
    templateId: process.env.RESEND_CONTACT_TEMPLATE_ID,
  });

  const idempotencyKey = `contact-form/${validated.value.submissionId || crypto.randomUUID()}`;
  const { data, error } = await resend.emails.send(payload, { idempotencyKey });

  if (error) {
    console.error("Resend contact email failed", {
      name: error.name,
      message: error.message,
    });

    return NextResponse.json(
      { error: "Could not send message. Please email or call directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ id: data?.id });
}
