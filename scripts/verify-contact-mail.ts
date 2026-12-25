import assert from "node:assert/strict";
import sharp from "sharp";
import { POST } from "@/app/api/contact/route";
import { getContactErrors, validateContactRequest } from "@/lib/contact-mail";
import { buildContactEmailPayload } from "@/emails/contact-request";
import { company } from "@/data/company";
import { MAX_PHOTOS, PHOTO_BYTES, PHOTO_EDGE } from "@/lib/contact-photos";

const validRequest = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  phone: "070 123 45 67",
  message: "I want help renovating a kitchen.",
};

const validated = validateContactRequest(validRequest);
assert.equal(validated.ok, true);

if (validated.ok) {
  const email = await buildContactEmailPayload(validated.value, {
    from: "EA Bygg & Detalj <info@eabyggdetalj.se>",
    to: "info@eabyggdetalj.se",
  });

  assert.equal(email.from, "EA Bygg & Detalj <info@eabyggdetalj.se>");
  assert.deepEqual(email.to, ["info@eabyggdetalj.se"]);
  assert.equal(email.replyTo, "ada@example.com");
  assert.match(email.subject, /Ada Lovelace/);
  assert.match(email.subject, /offertförfrågan/);
  assert.equal("template" in email, false);
  for (const value of Object.values(validRequest)) {
    assert.ok(email.html.includes(value));
    assert.ok(email.text.includes(value));
  }
  assert.match(email.html, /href="mailto:ada@example.com\?subject=/);
  assert.match(email.html, /href="tel:0701234567"/);
  assert.doesNotMatch(email.html, /bifogad|cid:project-preview|{{[A-Z]+}}/);
  assert.deepEqual(email.tags, [{ name: "source", value: "contact_form" }]);
}

const escaped = await buildContactEmailPayload({
  ...validRequest, name: "O'Neil & <Anna>", phone: "",
  message: 'Projekt: Kök, Badrum\n\nHej!\n<img src="x"> {{NAME}} $&',
}, { from: "from@example.com", to: "to@example.com" });
assert.match(escaped.html, /Kök och badrum/);
assert.match(escaped.subject, /^Kök och badrum – offertförfrågan/);
assert.match(escaped.html, /O&#39;Neil &amp; &lt;Anna&gt;/);
assert.ok(escaped.html.includes("Hej!<br>&lt;img src=&quot;x&quot;&gt; {{NAME}} $&amp;"));
assert.doesNotMatch(escaped.html, /tel:|<img src="x">/);

assert.equal(validateContactRequest({ ...validRequest, email: "not-an-email" }).ok, false);
assert.equal(validateContactRequest({ ...validRequest, email: "foo,bar@example.com" }).ok, false);
assert.equal(validateContactRequest({ ...validRequest, email: "ada+golv@example.com" }).ok, true);
assert.equal(validateContactRequest({ ...validRequest, website: "spam.example" }).ok, false);
assert.equal(validateContactRequest({ ...validRequest, message: "short" }).ok, false);

const disguised = validateContactRequest({
  ...validRequest, name: "Ada\r\nBcc: x@example.com\u202e\u0000", submissionId: "x".repeat(300),
});
assert.ok(disguised.ok);
assert.equal(disguised.value.name, "Ada Bcc: x@example.com");
assert.equal(disguised.value.submissionId, undefined);

for (const length of [9, 10, 2000, 2001]) {
  const request = { ...validRequest, phone: "", message: "x".repeat(length) };
  const accepted = length === 10 || length === 2000;
  assert.equal(!getContactErrors(request).message, accepted);
  assert.equal(validateContactRequest(request).ok, accepted);
}
assert.ok(getContactErrors({ ...validRequest, message: "   Kort text   " }).message);
const prefix = "Projekt: Kök, Golv\n\n";
const available = 2000 - prefix.length;
const full = { ...validRequest, message: "x".repeat(available) };
assert.equal(getContactErrors(full, available).message, undefined);
assert.ok(getContactErrors({ ...full, message: full.message + "x" }, available).message);
assert.equal(validateContactRequest({ ...full, message: prefix + full.message }).ok, true);

const jpeg = await sharp({ create: { width: 30, height: 20, channels: 3, background: "green" } })
  .withMetadata({ orientation: 6 }).jpeg().toBuffer();
const file = new File([new Uint8Array(jpeg)], "personal-name.jpg", { type: "image/jpeg" });
function submit(body: FormData | string, headers?: HeadersInit) {
  return POST(new Request("http://localhost/api/contact", { method: "POST", body, headers }));
}
function multipart(files: File[]) {
  const form = new FormData();
  for (const [key, value] of Object.entries(validRequest)) form.append(key, value);
  for (const photo of files) form.append("photos", photo);
  return form;
}

// Inspect the actual SDK payload, with all outbound traffic replaced in this test process.
process.env.RESEND_API_KEY = "re_test";
process.env.RESEND_BASE_URL = "http://127.0.0.1:1";
const originalFetch = globalThis.fetch;
type MailFile = { filename: string; content: string; content_type: string; content_id?: string };
type Message = {
  html: string; text: string; attachments: MailFile[]; to: string[]; reply_to: string;
  tags: { name: string; value: string }[];
};
const sent: Message[] = [];
const confirmations: Message[] = [];
const keys: string[] = [];
let fail: "builder" | "receipt" | undefined;
globalThis.fetch = (async (_url, init) => {
  const mail: Message = JSON.parse(String(init?.body));
  const receipt = mail.tags[0].value === "contact_confirmation";
  (receipt ? confirmations : sent).push(mail);
  keys.push(new Headers(init?.headers).get("idempotency-key") ?? "");
  if (fail === (receipt ? "receipt" : "builder")) {
    return Response.json({ name: "test_error", message: "simulated failure" }, { status: 502 });
  }
  return Response.json({ id: receipt ? "mock-confirmation-id" : "mock-id" });
}) as typeof fetch;
try {
  const request = JSON.stringify({ ...validRequest, submissionId: "test-request" });
  assert.equal((await submit(request, { "sec-fetch-site": "cross-site" })).status, 403);
  assert.equal(sent.length, 0);
  const success = await submit(request, { "sec-fetch-site": "same-origin" });
  assert.equal(success.status, 200);
  assert.deepEqual(await success.json(), { id: "mock-id", confirmationSent: true });
  assert.equal(keys[0], "contact-form/test-request");
  assert.match(keys[1], /^contact-confirmation\/[0-9a-f]{64}\/0\/\d+$/);
  assert.equal((await submit(multipart([]))).status, 200);
  assert.notEqual(keys[2], keys[0]);
  assert.equal(keys[3], keys[1], "a second enquiry from the same address must not send a second confirmation");
  for (const email of sent) {
    assert.ok(email.attachments.every((file) => file.content_id));
    assert.doesNotMatch(email.html, /cid:project-preview/);
  }
  assert.equal((await submit(multipart(Array(MAX_PHOTOS).fill(file)))).status, 200);
  assert.equal((await submit(multipart([file]))).status, 200);
  assert.match(sent[3].html, /1 bifogad bild</);
  assert.equal(confirmations.length, 4);
  const plans = sent[3].attachments.find((file) => file.content_id === "ea-plans");
  assert.ok(plans);
  assert.equal(plans.content_type, "image/png");
  const mask = await sharp(Buffer.from(plans.content, "base64"))
    .extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
  const { width, height } = mask.info;
  for (const corner of [0, width - 1, width * (height - 1), width * height - 1]) {
    assert.equal(mask.data[corner], 0);
  }
  assert.ok(mask.data[Math.floor(height / 2) * width + Math.floor(width / 2)] > 240);
  const skyline = confirmations[0].attachments.find((file) => file.content_id === "ea-stockholm");
  assert.ok(skyline);
  assert.equal(skyline.content_type, "image/png");
  const { data: alpha, info } = await sharp(Buffer.from(skyline.content, "base64"))
    .extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
  assert.equal(alpha[0], 0);
  assert.equal(alpha[info.width - 1], 0);
  assert.ok(alpha[Math.floor(info.height * 0.65) * info.width + Math.floor(info.width / 2)] > 240);
  assert.match(confirmations[0].text, /Vi har fått ditt meddelande\./);
  assert.match(confirmations[2].html, /dina fem bilder/);
  assert.match(confirmations[3].html, /och din bild\./);
  for (const email of confirmations) {
    assert.deepEqual(email.to, [validRequest.email]);
    assert.equal(email.reply_to, company.email);
    assert.ok(email.attachments.every((file) => file.content_id));
    for (const content of [email.html, email.text]) {
      assert.match(content, /inom ett dygn på vardagar/);
      assert.doesNotMatch(content, /{{[A-Z]+}}|cid:project-preview/);
      for (const value of Object.values(validRequest)) assert.ok(!content.includes(value));
    }
  }
  for (const email of [...sent, ...confirmations]) {
    const embedded = email.attachments.filter((file) => file.content_id).map((file) => file.content_id);
    const referenced = [...email.html.matchAll(/src="cid:([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(embedded, referenced);
  }
  assert.match(sent[2].html, /5 bifogade bilder/);
  assert.match(sent[2].text, /5 bifogade bilder/);
  const photos = sent[2].attachments.filter((file) => !file.content_id);
  assert.equal(photos.length, MAX_PHOTOS);
  assert.equal(photos[0].filename, "projektbild-1.jpg");
  assert.equal(photos[0].content_type, "image/jpeg");
  const meta = await sharp(Buffer.from(photos[0].content, "base64")).metadata();
  assert.equal(meta.format, "jpeg");
  assert.deepEqual([meta.width, meta.height], [20, 30]);
  assert.equal(meta.exif, undefined);

  const fake = new File(["invalid"], "photo.jpg", { type: "image/jpeg" });
  const oversized = new File([new Uint8Array(PHOTO_BYTES + 1)], "photo.jpg", { type: "image/jpeg" });
  const wide = await sharp({ create: { width: PHOTO_EDGE + 1, height: 2, channels: 3, background: "red" } }).jpeg().toBuffer();
  assert.equal((await submit(multipart([file, fake]))).status, 422);
  assert.equal((await submit(multipart([new File([file], "x.pdf", { type: "application/pdf" })]))).status, 422);
  assert.equal((await submit(multipart([new File([new Uint8Array(wide)], "x.jpg", { type: "image/jpeg" })]))).status, 422);
  assert.equal((await submit(multipart([oversized]))).status, 413);
  assert.equal((await submit(multipart(Array(MAX_PHOTOS + 1).fill(file)))).status, 413);
  assert.equal((await submit("x".repeat(4_200_000))).status, 413);
  assert.equal(sent.length, 4);
  assert.equal(confirmations.length, 4);

  const originalError = console.error;
  try {
    console.error = () => {}; // Both simulated provider errors are expected.
    fail = "builder";
    assert.equal((await submit(request)).status, 502);
    assert.equal(confirmations.length, 4);
    fail = "receipt";
    const partial = await submit(request);
    assert.equal(partial.status, 200);
    assert.deepEqual(await partial.json(), { id: "mock-id", confirmationSent: false });
    assert.equal(confirmations.length, 5);
    fail = undefined;
    assert.equal((await submit(request)).status, 200);
    assert.deepEqual(keys.slice(-2), keys.slice(0, 2));
  } finally {
    console.error = originalError;
  }
} finally {
  globalThis.fetch = originalFetch;
}

console.log("contact mail verification passed");
