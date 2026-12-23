import { readFile } from "node:fs/promises";
import path from "node:path";
import { company } from "@/data/company";
import { emailLogo, render } from "./shared";

async function loadConfirmation() {
  const [html, text, logo, skyline] = await Promise.all([
    readFile(path.join(process.cwd(), "emails/contact-confirmation.html"), "utf8"),
    readFile(path.join(process.cwd(), "emails/contact-confirmation.txt"), "utf8"),
    emailLogo(),
    readFile(path.join(process.cwd(), "emails/stockholm.png")),
  ]);
  return {
    html, text,
    images: [logo, { filename: "stockholm.png", contentId: "ea-stockholm", contentType: "image/png", content: skyline }],
  };
}

let design: ReturnType<typeof loadConfirmation> | undefined;

// The recipient address is unverified. Never forward the customer's free text
// or uploaded files to that address.
export async function buildConfirmationEmail(from: string, recipient: string, photoCount: number) {
  const template = await (design ??= loadConfirmation());
  const amount = ["", "en", "två", "tre", "fyra", "fem"][photoCount] ?? String(photoCount);
  const photos = photoCount === 1 ? " och din bild" : photoCount ? ` och dina ${amount} bilder` : "";
  const fields = {
    RECEIPT: `Vi har fått ditt meddelande${photos}.`,
    PHONE: company.phone,
    TEL: company.phoneHref,
    EMAIL: company.email,
    MAILTO: company.emailHref + "?subject=" + encodeURIComponent("Min offertförfrågan"),
    SITE: company.domain,
  };
  return {
    from,
    to: [recipient],
    replyTo: company.email,
    subject: "Vi har fått din offertförfrågan – EA Bygg & Detalj",
    html: render(template.html, fields),
    text: render(template.text, fields),
    attachments: template.images,
    headers: { "Auto-Submitted": "auto-replied" },
    tags: [{ name: "source", value: "contact_confirmation" }],
  };
}
