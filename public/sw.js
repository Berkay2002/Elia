// EA Bygg & Detalj service worker: the site opens without a connection, with the pages already seen.
// Raise VERSION when the caches below change meaning. The old ones are then deleted.
const VERSION = "ea-v2";
const SHELL = `${VERSION}-shell`;
const PAGES = `${VERSION}-pages`;
const FILES = `${VERSION}-files`;
const OFFLINE_URL = "/offline";

self.addEventListener("install", (event) => {
  event.waitUntil(
    // One missing file must not stop the installation.
    Promise.allSettled([savePage("/", PAGES), savePage(OFFLINE_URL, SHELL)]).then(() => self.skipWaiting()),
  );
});

// Saves a page together with its styles and fonts, so that it looks right without a connection.
async function savePage(url, name) {
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) return;
  const html = await response.clone().text();
  const files = new Set(html.match(/\/_next\/static\/[^"'\\ ]+\.(?:css|woff2)/g));
  await (await caches.open(name)).put(url, response);
  await (await caches.open(SHELL)).addAll([...files]);
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(
        keys.filter((key) => !key.startsWith(VERSION)).map((key) => caches.delete(key)),
      ))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(page(event));
  } else if (url.pathname.startsWith("/_next/static/")) {
    // The name changes with the content, so a saved copy is always right.
    event.respondWith(caches.match(request).then((saved) => saved || fetchAndSave(event, FILES, 150)));
  } else if (request.destination === "image" || request.destination === "font") {
    event.respondWith(savedThenFresh(event));
  }
});

// Network first, then the saved copy, then the offline page.
async function page(event) {
  try {
    return await fetchAndSave(event, PAGES, 30);
  } catch {
    return (await caches.match(event.request)) || (await caches.match(OFFLINE_URL)) || Response.error();
  }
}

// Shows the saved image at once and fetches a new one for the next visit.
async function savedThenFresh(event) {
  const saved = await caches.match(event.request);
  const fresh = fetchAndSave(event, FILES, 150);
  if (!saved) return fresh;
  event.waitUntil(fresh.catch(() => {}));
  return saved;
}

// Never saves an error page. The oldest copies go when there are more than `limit`, because every
// new version of the site brings files with new names.
async function fetchAndSave(event, name, limit) {
  const response = await fetch(event.request);
  if (response.ok) {
    const copy = response.clone();
    event.waitUntil((async () => {
      const cache = await caches.open(name);
      await cache.put(event.request, copy);
      const keys = await cache.keys();
      await Promise.all(keys.slice(0, -limit).map((key) => cache.delete(key)));
    })().catch(() => {}));
  }
  return response;
}
