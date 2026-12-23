"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

export function CookieChoiceButton() {
  return (
    <button type="button" className="action-link mt-5 cursor-pointer"
      onClick={() => document.getElementById("cookie-settings")?.click()}>
      Välj eller ändra cookies
    </button>
  );
}

export function CookieSettings() {
  const onCookiePage = usePathname() === "/cookies";
  const [mode, setMode] = useState<"auto" | "manual" | "closed">("closed");
  const visible = mode === "manual" || (mode === "auto" && !onCookiePage);
  const panel = useRef<HTMLElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function sync() {
      let value;
      try { value = localStorage.getItem(key); } catch { /* Storage is optional. */ }
      setMode(value === "yes" || value === "no" ? "closed" : "auto");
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
    setMode("closed");
    if (allow) enableAnalytics();
    else disableAnalytics();
    if (mode === "manual") previousFocus.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="flex flex-wrap gap-x-5 text-sm text-ink-muted">
        <Link href="/cookies" onClick={() => { if (mode === "manual") setMode("closed"); }} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">
          Om cookies
        </Link>
        <button type="button" id="cookie-settings" aria-expanded={visible}
          className="min-h-11 cursor-pointer underline underline-offset-4 hover:text-white"
          onClick={() => {
            previousFocus.current = document.activeElement as HTMLElement;
            setMode("manual");
            requestAnimationFrame(() => panel.current?.focus());
          }}>
          Cookieinställningar
        </button>
      </div>
      {visible && (
        <section ref={panel} tabIndex={-1} aria-labelledby="cookie-heading"
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 max-h-[85dvh] overflow-auto rounded-2xl border border-stone-300 bg-[#faf9f5] p-4 text-ink shadow-[0_8px_40px_#0003] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[26rem] sm:p-6">
          <h2 id="cookie-heading" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
            <Cookie size={23} aria-hidden /> Cookies på webbplatsen
          </h2>
          <p className="mt-2 text-sm leading-5 text-stone-700">
            Med ditt godkännande använder vi Google Analytics för besöksstatistik. Du kan ändra ditt val i sidfoten.{" "}
            {!onCookiePage && (
              <Link href="/cookies" className="font-semibold text-ink underline underline-offset-2"
                onClick={() => setMode("auto")}>
                Läs mer om cookies
              </Link>
            )}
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
