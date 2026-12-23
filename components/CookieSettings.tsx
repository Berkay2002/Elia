"use client";

import { useEffect, useRef, useState } from "react";
import { Cookie } from "@phosphor-icons/react";

const key = "ea-analytics-v1";
const scriptId = "ea-google-tag";
const source = "https://www.googletagmanager.com/gtm.js?id=GTM-MHW46N94";

function enableAnalytics() {
  if (document.getElementById(scriptId)) return;
  const google = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  const queue = google.dataLayer ??= [];
  google.gtag = function () {
    // Google expects an Arguments object in the data layer.
    queue.push(arguments);
  };
  google.gtag("js", new Date());
  const tag = document.createElement("script");
  tag.id = scriptId;
  tag.async = true;
  tag.src = source;
  document.head.appendChild(tag);
}

function disableAnalytics() {
  if (!document.getElementById(scriptId)) return;
  Object.assign(window, { "ga-disable-G-7STCNP3FM8": true });
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (!/^_ga(?:_|$)/.test(name)) continue;
    const clear = name + "=; Max-Age=0; Path=/";
    document.cookie = clear;
    if (location.hostname.endsWith(".eabyggdetalj.se")) {
      document.cookie = clear + "; Domain=eabyggdetalj.se";
    }
  }
  // Unload the container and its event listeners.
  location.reload();
}

const choice = "min-h-11 flex-1 rounded-lg border border-stone-400 px-2 py-2 text-sm font-semibold cursor-pointer hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2";

export function CookieSettings() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const openedFromFooter = useRef(false);

  useEffect(() => {
    function sync() {
      let value;
      try { value = localStorage.getItem(key); } catch { /* Storage is optional. */ }
      setOpen(value !== "yes" && value !== "no");
      if (value === "yes") enableAnalytics();
      else disableAnalytics();
    }
    function changed(event: StorageEvent) {
      if (event.key === key || event.key === null) sync();
    }
    sync();
    window.addEventListener("storage", changed);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", changed);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  function choose(allow: boolean) {
    try { localStorage.setItem(key, allow ? "yes" : "no"); } catch { /* Apply only on this page. */ }
    setOpen(false);
    if (allow) enableAnalytics();
    else disableAnalytics();
    if (openedFromFooter.current) trigger.current?.focus({ preventScroll: true });
    openedFromFooter.current = false;
  }

  return (
    <>
      <button type="button" ref={trigger} aria-expanded={open}
        className="min-h-11 cursor-pointer self-start text-sm text-ink-muted underline underline-offset-4 hover:text-white sm:self-center"
        onClick={() => {
          openedFromFooter.current = true;
          setOpen(true);
          requestAnimationFrame(() => panel.current?.focus());
        }}>
        Cookieinställningar
      </button>
      {open && (
        <section ref={panel} tabIndex={-1} aria-labelledby="cookie-heading"
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 max-h-[85dvh] overflow-auto rounded-2xl border border-stone-300 bg-[#faf9f5] p-4 text-ink shadow-[0_8px_40px_#0003] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[26rem] sm:p-6">
          <h2 id="cookie-heading" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
            <Cookie size={23} aria-hidden /> Cookies på webbplatsen
          </h2>
          <p className="mt-2 text-sm leading-5 text-stone-700">
            Med ditt godkännande använder vi cookies från Google Analytics för att se hur webbplatsen används. Du kan ändra ditt val i sidfoten.
          </p>
          <div className="mt-4 flex gap-2 max-[360px]:flex-col max-[390px]:[&_button]:px-1 max-[390px]:[&_button]:text-[13px]">
            <button type="button" className={choice} onClick={() => choose(false)}>Endast nödvändiga</button>
            <button type="button" className={choice} onClick={() => choose(true)}>Acceptera alla</button>
          </div>
        </section>
      )}
    </>
  );
}
