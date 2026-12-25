"use client";

import { useEffect } from "react";

// Registers the service worker after load. Pages are fetched from the network first, so a new
// version needs no reload, which would empty a form that someone is filling in.
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;

    // The site works without it, so a failed registration is ignored.
    const register = () => {
      navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(() => {});
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register);
    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
