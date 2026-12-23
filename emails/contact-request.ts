import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { ContactRequest } from "@/lib/contact-mail";
import { emailLogo, render } from "./shared";

type Photo = { filename: string; contentType: string; content: Buffer };

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

async function loadDesign() {
  const [html, text, logo, plans] = await Promise.all([
    readFile(path.join(process.cwd(), "emails/contact-request.html"), "utf8"),
    readFile(path.join(process.cwd(), "emails/contact-request.txt"), "utf8"),
    emailLogo(),
    readFile(path.join(process.cwd(), "public/images/ritning-material.webp")),
  ]);
  return {
    html, text,
    images: [
      logo,
      { filename: "ritning.jpg", contentId: "ea-plans", contentType: "image/jpeg", content: await sharp(plans).resize(370).jpeg({ quality: 89 }).toBuffer() },
    ],
  };
}

let design: ReturnType<typeof loadDesign> | undefined;

// Use a single lightweight preview in the message. Keep the uncropped JPEGs
// as normal downloadable attachments, even when inline images are hidden.
async function photoStrip(photos: Photo[]) {
  const gap = 16;
  const width = Math.floor((1136 + gap) / photos.length) - gap;
  const height = Math.min(408, width);
  const tiles = await Promise.all(photos.map(async ({ content }, index) => ({
    input: await sharp(content).resize(width, height, { fit: "cover" }).jpeg().toBuffer(),
    top: 0,
    left: index * (width + gap),
  })));
  const content = await sharp({
    create: { width: (width + gap) * photos.length - gap, height, channels: 3, background: "white" },
  }).composite(tiles).jpeg({ quality: 85 }).toBuffer();
  return { filename: "bildoversikt.jpg", contentType: "image/jpeg", contentId: "project-preview", content };
}

function projectDetails(message: string) {
  // The quote form prepends its selected services to the customer's own words.
  const match = /^Projekt: ([A-Za-zÅÄÖåäö ]+(?:, [A-Za-zÅÄÖåäö ]+)*)\n\n(?=\S)/.exec(message);
  if (!match || match[1].length > 80) return { project: "", description: message };
  const labels = match[1].split(", ").map((label, i) => i ? label.toLowerCase() : label);
  const project = new Intl.ListFormat("sv").format(labels);
  return { project, description: message.slice(match[0].length) };
}

export async function buildContactEmailPayload(
  request: ContactRequest,
  config: { from: string; to: string },
  photos: Photo[] = [],
) {
  const { project, description } = projectDetails(request.message);
  const subject = project
    ? `${project} – offertförfrågan från ${request.name}`
    : `Ny offertförfrågan från ${request.name}`;
  const count = photos.length;
  const photoLabel = count === 1 ? "1 bifogad bild" : `${count} bifogade bilder`;
  const mailto = "mailto:" + encodeURIComponent(request.email).replace("%40", "@")
    + "?subject=" + encodeURIComponent("Din offertförfrågan hos EA Bygg & Detalj");
  const tel = request.phone.replace(/[ ().-]/g, "");
  const phone = /^\+?\d{5,15}$/.test(tel)
    ? `<a href="tel:${tel}" style="color:#343b3c;text-decoration:underline;">${escapeHtml(request.phone)}</a>`
    : escapeHtml(request.phone);

  const template = await (design ??= loadDesign());
  const attachments = [...photos, ...template.images];
  if (count) attachments.push(await photoStrip(photos));

  const html = render(template.html, {
    PREVIEW: escapeHtml([request.name, count ? photoLabel : "", description.slice(0, 110)].filter(Boolean).join(" · ")),
    EYEBROW: project ? '<p style="margin:0 0 7px;font:700 12px/16px Arial,Helvetica,sans-serif;letter-spacing:1.55px;color:#846035;">NY OFFERTFÖRFRÅGAN</p>' : "",
    TITLE: escapeHtml(project || "Ny offertförfrågan"),
    NAME: escapeHtml(request.name),
    EMAIL: escapeHtml(request.email),
    MAILTO: escapeHtml(mailto),
    PHONE: phone ? `<br>${phone}` : "",
    MESSAGE: escapeHtml(description).replaceAll("\n", "<br>"),
    PHOTOS: count ? `
      <div style="margin-top:24px;padding-top:21px;border-top:1px solid #e6e3da;">
        <h2 style="margin:0 0 12px;font-size:17px;line-height:22px;letter-spacing:-0.4px;">${photoLabel}</h2>
        <img src="cid:project-preview" alt="Förhandsvisning av kundens bilder" width="566" style="display:block;width:100%;height:auto;border-radius:8px;">
      </div>` : "",
  });

  return {
    from: config.from,
    to: [config.to],
    subject,
    replyTo: request.email,
    html,
    text: render(template.text, {
      SUBJECT: project ? `Ny offertförfrågan · ${project}` : "Ny offertförfrågan",
      NAME: request.name,
      EMAIL: request.email,
      PHONE: request.phone ? "\n" + request.phone : "",
      MESSAGE: description,
      PHOTOS: count ? "\n\n" + photoLabel : "",
    }),
    attachments,
    tags: [{ name: "source", value: "contact_form" }],
  };
}
