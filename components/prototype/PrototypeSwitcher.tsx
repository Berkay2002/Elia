"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";

export type PrototypeVariant = {
  key: string;
  name: string;
};

type PrototypeSwitcherProps = {
  current: string;
  variants: PrototypeVariant[];
};

export function PrototypeSwitcher({ current, variants }: PrototypeSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentIndex = Math.max(
    0,
    variants.findIndex((variant) => variant.key === current),
  );

  function selectVariant(index: number) {
    const next = variants[(index + variants.length) % variants.length];
    const params = new URLSearchParams(searchParams.toString());
    params.set("variant", next.key);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target?.matches("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        selectVariant(currentIndex - 1);
      }
      if (event.key === "ArrowRight") {
        selectVariant(currentIndex + 1);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (process.env.NODE_ENV === "production") {
    return null;
  }

  const active = variants[currentIndex];

  return (
    <div
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-[100] flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-[#111719]/95 p-1.5 text-white shadow-2xl shadow-black/25 backdrop-blur"
      aria-label="Välj prototypvariant"
    >
      <button
        type="button"
        onClick={() => selectVariant(currentIndex - 1)}
        className="flex size-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        aria-label="Föregående variant"
      >
        <ArrowLeft weight="bold" />
      </button>
      <div className="min-w-[12rem] px-3 text-center" aria-live="polite">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
          Rekryteringsprototyp
        </p>
        <p className="mt-0.5 text-sm font-semibold">
          {active.key} · {active.name}
        </p>
      </div>
      <button
        type="button"
        onClick={() => selectVariant(currentIndex + 1)}
        className="flex size-10 items-center justify-center rounded-full bg-white text-[#111719] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        aria-label="Nästa variant"
      >
        <ArrowRight weight="bold" />
      </button>
    </div>
  );
}
