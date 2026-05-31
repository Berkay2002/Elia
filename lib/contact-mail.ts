export type ContactRequest = {
  name: string;
  email: string;
  phone: string;
  message: string;
  submissionId?: string;
};

type RawContactRequest = Partial<ContactRequest> & {
  website?: string;
};

type ValidationResult =
  | { ok: true; value: ContactRequest }
  | { ok: false; error: string };

type ContactEmailConfig = {
  from: string;
  to: string;
  templateId?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 60;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 2000;

export function validateContactRequest(input: unknown): ValidationResult {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid request." };
  }

  const raw = input as RawContactRequest;

  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return { ok: false, error: "Invalid request." };
  }

  const name = normalize(raw.name);
  const email = normalize(raw.email).toLowerCase();
  const phone = normalize(raw.phone);
  const message = normalizeMultiline(raw.message);
  const submissionId = normalize(raw.submissionId);

  if (!name || name.length > MAX_NAME_LENGTH) {
    return { ok: false, error: "Enter your name." };
  }

  if (!EMAIL_PATTERN.test(email) || email.length > MAX_EMAIL_LENGTH) {
    return { ok: false, error: "Enter a valid email address." };
  }

  if (phone.length > MAX_PHONE_LENGTH) {
    return { ok: false, error: "Enter a shorter phone number." };
  }

  if (message.length < MIN_MESSAGE_LENGTH || message.length > MAX_MESSAGE_LENGTH) {
    return { ok: false, error: "Describe the project in 10-4000 characters." };
  }

  return {
    ok: true,
    value: {
      name,
      email,
      phone,
      message,
      ...(submissionId ? { submissionId } : {}),
    },
  };
}

export function buildContactEmailPayload(request: ContactRequest, config: ContactEmailConfig) {
  const subject = `Ny offertförfrågan från ${request.name}`;
  const phone = request.phone || "Ej angivet";

  return {
    from: config.from,
    to: [config.to],
    subject,
    replyTo: request.email,
    template: {
      id: config.templateId || "ea-bygg-contact-request",
      variables: {
        CUSTOMER_NAME: request.name,
        CUSTOMER_EMAIL: request.email,
        CUSTOMER_PHONE: phone,
        PROJECT_MESSAGE: request.message,
      },
    },
    tags: [{ name: "source", value: "contact_form" }],
  };
}

function normalize(value: unknown) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function normalizeMultiline(value: unknown) {
  return typeof value === "string"
    ? value.trim().replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n")
    : "";
}
