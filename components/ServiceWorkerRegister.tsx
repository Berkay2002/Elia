"use client";

import { useEffect } from "react";

// Registers the service worker after load. Pages are fetched from the network first, so a new
// version needs no reload, which would empty a form that someone is filling in.
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") return;

    const register = async () => {
      try {
        const reg = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        });

        // If an updated worker is waiting, activate it immediately.
        const promote = (worker: ServiceWorker | null) => {
          if (worker?.state === "installed" && navigator.serviceWorker.controller) {
            worker.postMessage("SKIP_WAITING");
          }
        };
        promote(reg.waiting);
        reg.addEventListener("updatefound", () => {
          const next = reg.installing;
          next?.addEventListener("statechange", () => promote(next));
        });
      } catch {
        // Registration failures are non-fatal; the site works without the SW.
      }
    };

    if (document.readyState === "complete") void register();
    else window.addEventListener("load", register);
    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
