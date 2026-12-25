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

// This becomes a delivery address, so accept only one plain mailbox.
const EMAIL_PATTERN = /^[\p{L}\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+$/u;
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 60;
export const MIN_MESSAGE_LENGTH = 10;
export const MAX_MESSAGE_LENGTH = 2000;

export function getContactErrors(fields: ContactRequest, maxMessage = MAX_MESSAGE_LENGTH) {
  const errors: Partial<Record<"message" | "name" | "email" | "phone", string>> = {};
  const message = normalizeMultiline(fields.message);
  if (message.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Beskriv projektet med minst ${MIN_MESSAGE_LENGTH} tecken.`;
  } else if (message.length > maxMessage) {
    errors.message = `Korta ner beskrivningen till högst ${maxMessage} tecken.`;
  }

  if (!fields.name.trim()) {
    errors.name = "Ange ditt namn.";
  } else if (fields.name.length > MAX_NAME_LENGTH) {
    errors.name = `Ange ett namn med högst ${MAX_NAME_LENGTH} tecken.`;
  }
  if (!EMAIL_PATTERN.test(fields.email.trim()) || fields.email.length > MAX_EMAIL_LENGTH) {
    errors.email = "Ange en giltig e-postadress, till exempel namn@exempel.se.";
  }
  if (fields.phone.length > MAX_PHONE_LENGTH) {
    errors.phone = `Ange ett telefonnummer med högst ${MAX_PHONE_LENGTH} tecken.`;
  }
  return errors;
}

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
  // Used in a key of at most 256 characters, so drop anything our own form would not send.
  const submissionId = normalize(raw.submissionId).match(/^[\w-]{8,64}$/)?.[0];

  const errors = getContactErrors({ name, email, phone, message });
  const firstError = Object.values(errors)[0];
  if (firstError) return { ok: false, error: firstError };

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

// Control characters and invisible direction marks can disguise a name in the subject line.
const INVISIBLE = /[\p{Cc}\u200e\u200f\u202a-\u202e\u2066-\u2069]/gu;

function normalize(value: unknown) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").replace(INVISIBLE, "").trim() : "";
}

function normalizeMultiline(value: unknown) {
  return typeof value === "string"
    ? value.trim().replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n")
    : "";
}
