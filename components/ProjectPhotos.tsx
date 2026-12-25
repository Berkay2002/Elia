"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { CheckCircle, ImageSquare, Plus, SpinnerGap, X } from "@phosphor-icons/react";
import { MAX_PHOTOS, PHOTO_BYTES, PHOTO_EDGE } from "@/lib/contact-photos";

const formats = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
const originalLimit = 20_000_000;

async function resizePhoto(file: File) {
  const image = new Image();
  const url = URL.createObjectURL(file);
  try {
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("Missing canvas");

    // Scale down further for very detailed photos that still exceed the byte budget.
    for (const [edge, quality] of [[PHOTO_EDGE, 0.88], [PHOTO_EDGE, 0.72], [1200, 0.65], [900, 0.6]]) {
      const ratio = Math.min(1, edge / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
      context.fillStyle = "white";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const jpeg = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
      if (jpeg && jpeg.size <= PHOTO_BYTES) return jpeg;
    }
    throw new Error("Unable to compress photo");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function PhotoPreview({ photo, number, full = false }: { photo: Blob; number: number; full?: boolean }) {
  const preview = useCallback((element: HTMLImageElement | null) => {
    if (!element) return;
    const url = URL.createObjectURL(photo);
    element.src = url;
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  // Local blob previews never go through the Next image loader.
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={preview} alt={`Projektbild ${number}`} className={full ? "max-h-[70svh] w-full rounded-lg object-contain" : "h-full! w-full rounded-lg object-cover"} />;
}

type Props = {
  photos: Blob[];
  onChange: (photos: Blob[]) => void;
  busy: boolean;
  setBusy: (busy: boolean) => void;
  sending: boolean;
};

export function ProjectPhotos({ photos, onChange, busy, setBusy, sending }: Props) {
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const full = photos.length >= MAX_PHOTOS;
  const picker = useRef<HTMLInputElement>(null);

  async function add(files: File[]) {
    if (busy || sending || !files.length) return;
    if (photos.length + files.length > MAX_PHOTOS) {
      setError(`Välj högst ${MAX_PHOTOS} bilder totalt. Inga nya bilder lades till.`);
      return;
    }
    setBusy(true);
    setError("");
    const next = [...photos];
    const errors = [];
    // Decode one at a time to keep memory usage low on phones.
    for (const file of files) {
      if (file.size > originalLimit) {
        errors.push(`${file.name} är för stor. Välj en bild på högst 20 MB.`);
        continue;
      }
      const photo = formats.includes(file.type) ? await resizePhoto(file).catch(() => null) : null;
      if (photo) next.push(photo);
      else errors.push(`${file.name} kunde inte läsas. Prova JPG, PNG eller WebP.`);
    }
    if (next.length > photos.length) onChange(next);
    setError(errors.join(" "));
    setBusy(false);
  }

  function addPicked(input: HTMLInputElement) {
    const files = Array.from(input.files ?? []);
    input.value = "";
    void add(files);
  }

  // Keep photos picked before the page's JavaScript had loaded.
  useLayoutEffect(() => {
    if (picker.current?.files?.length) addPicked(picker.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <label
        className={`group relative flex min-h-18 items-center justify-center gap-4 rounded-xl border border-dashed p-2.5 transition-colors focus-within:outline-2 focus-within:outline-offset-2 @min-[24rem]:flex-col @min-[24rem]:gap-2 @min-[24rem]:text-center ${
          dragging ? "border-ink bg-stone-200" : "border-stone-300 bg-[#f9f8f4] hover:border-stone-500 hover:bg-[#f4f2eb]"
        }`}
        onDragOver={(event) => {
          event.preventDefault();
          if (!sending && !busy && !full) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void add(Array.from(event.dataTransfer.files));
        }}
      >
        {busy ? (
          <SpinnerGap className="size-9 motion-safe:animate-spin" />
        ) : full ? (
          <CheckCircle weight="duotone" className="size-9 text-emerald-800" />
        ) : (
          <span aria-hidden className="relative grid size-9 place-items-center">
            <span className="absolute left-0 size-7 -rotate-12 rounded-md border border-stone-300 bg-white shadow-xs" />
            <ImageSquare weight="duotone" className="relative size-8 translate-x-1 rotate-6 rounded-md bg-white text-stone-700 motion-safe:transition-transform motion-safe:group-hover:rotate-12" />
            <span className="absolute -right-2 -bottom-0.5 grid size-[18px] place-items-center rounded-full bg-ink text-white ring-2 ring-[#f9f8f4]">
              <Plus weight="bold" className="size-3" />
            </span>
          </span>
        )}
        <span>
          <span id="photo-label" className="block text-sm font-semibold">
            {busy ? "Förbereder…" : full ? "Bilder bifogade" : dragging ? "Släpp här" : photos.length ? "Lägg till fler" : "Lägg till bilder"}
          </span>
          <span id="photo-hint" className="mt-0.5 block text-xs text-stone-600" role="status">
            {photos.length ? `${photos.length} av ${MAX_PHOTOS} bilder` : `Valfritt, högst ${MAX_PHOTOS}`}
          </span>
        </span>
        <input
          ref={picker}
          type="file"
          multiple
          accept={formats.join(",")}
          disabled={busy || full}
          aria-labelledby="photo-label"
          aria-describedby="photo-hint photo-privacy"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default"
          onChange={(event) => addPicked(event.target)}
        />
      </label>
      {photos.length > 0 && (
        <div className="col-span-full flex flex-wrap gap-2">
          {photos.map((photo, index) => (
            <div key={index} className="relative size-16 sm:size-20">
              <PhotoPreview photo={photo} number={index + 1} />
              <button
                type="button"
                disabled={busy}
                aria-label={`Ta bort bild ${index + 1}`}
                className="absolute -top-1 -right-1 grid size-11 cursor-pointer place-items-center rounded-full"
                onClick={() => {
                  setError("");
                  onChange(photos.filter((item) => item !== photo));
                }}
              >
                <span className="grid size-6 place-items-center rounded-full bg-black/75 text-white hover:bg-black">
                  <X weight="bold" className="size-3.5" />
                </span>
              </button>
            </div>
          ))}
        </div>
      )}
      {error && <p role="alert" className="col-span-full text-sm wrap-anywhere text-destructive">{error}</p>}
    </>
  );
}
