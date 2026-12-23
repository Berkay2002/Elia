import sharp from "sharp";
import { validateContactRequest } from "./contact-mail";
import { MAX_PHOTOS, PHOTO_BYTES, PHOTO_EDGE } from "./contact-photos";

const BODY_LIMIT = MAX_PHOTOS * PHOTO_BYTES + 64_000;
const tooLarge = { ok: false, status: 413, error: "Request too large." } as const;
const invalidPhoto = { ok: false, status: 422, error: "Invalid photo." } as const;

async function prepareAttachment(file: File, number: number) {
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return null;

  // Decode and re-encode even though the UI has already resized the photo.
  // Only fresh JPEG data leaves the server, without EXIF or user filenames.
  const image = sharp(bytes, { limitInputPixels: PHOTO_EDGE ** 2, failOn: "warning" });
  const { format, width, height } = await image.metadata();
  if (format !== "jpeg" || width > PHOTO_EDGE || height > PHOTO_EDGE) return null;
  const content = await image.autoOrient().jpeg({ quality: 88 }).toBuffer();
  return { filename: `projektbild-${number}.jpg`, contentType: "image/jpeg", content };
}

export async function readContactSubmission(request: Request) {
  if (Number(request.headers.get("content-length")) > BODY_LIMIT) return tooLarge;
  if (!request.body) return { ok: false, status: 400, error: "Missing body." } as const;

  // Enforce the limit before parsing, including requests without Content-Length.
  let size = 0;
  const stream = request.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      size += chunk.byteLength;
      if (size > BODY_LIMIT) throw new Error("Request too large");
      controller.enqueue(chunk);
    },
  }));
  const contentType = request.headers.get("content-type") ?? "";
  const body = new Response(stream, { headers: { "content-type": contentType } });
  const photos: File[] = [];
  let fields: unknown;
  try {
    if (/^multipart\/form-data\b/i.test(contentType)) {
      const form = await body.formData();
      for (const [key, value] of form) {
        if (typeof value === "string" && key !== "photos") continue;
        if (key !== "photos" || typeof value === "string" || value.type !== "image/jpeg" || !value.size) {
          return invalidPhoto;
        }
        if (photos.length >= MAX_PHOTOS || value.size > PHOTO_BYTES) return tooLarge;
        photos.push(value);
      }
      fields = Object.fromEntries(form);
    } else {
      // Older clients still send JSON.
      fields = await body.json();
    }
  } catch {
    if (size > BODY_LIMIT) return tooLarge;
    return { ok: false, status: 400, error: "Invalid request." } as const;
  }

  const validated = validateContactRequest(fields);
  if (!validated.ok) return { ...validated, status: 400 };
  const attachments = [];
  for (const [index, photo] of photos.entries()) {
    const attachment = await prepareAttachment(photo, index + 1).catch(() => null);
    if (!attachment) return invalidPhoto;
    attachments.push(attachment);
  }
  return { ...validated, attachments };
}
