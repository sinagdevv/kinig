// Kinig offline service worker.
// Caches only the app shell: HTML pages, hashed build assets, icons. Kinig sends no patient
// content over the network (no API calls exist), so nothing sensitive can land in this cache.

const VERSION = new URL(self.location.href).searchParams.get("v") || "dev";
const CACHE = `kinig-${VERSION}`;
const PAGES = ["/", "/app", "/print", "/research"];
const EXTRA = ["/manifest.webmanifest", "/icon.svg", "/icon-192.png", "/icon-512.png"];

async function precache() {
  const cache = await caches.open(CACHE);
  const assets = new Set(EXTRA);
  for (const page of PAGES) {
    const res = await fetch(page, { cache: "no-store" });
    if (!res.ok) throw new Error(`precache ${page}: ${res.status}`);
    const html = await res.clone().text();
    await cache.put(page, res);
    // Pull every build asset the page references so it renders fully offline.
    for (const m of html.matchAll(/\/_next\/static\/[^"'\s)\\]+/g)) assets.add(m[0]);
  }
  // Voice pack: the manifest plus every recording it lists. URLs are canonical phrase ids, never patient text.
  try {
    const res = await fetch("/voice/manifest.json", { cache: "no-store" });
    if (res.ok) {
      const manifest = await res.clone().json();
      await cache.put("/voice/manifest.json", res);
      for (const e of manifest.entries || []) if (e.src) assets.add(e.src);
    }
  } catch {}
  await Promise.all([...assets].map((url) => cache.add(url).catch(() => {})));
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("kinig-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Pages: network first so a new deploy is picked up, cache when offline.
  if (req.mode === "navigate") {
    const key = PAGES.includes(url.pathname) ? url.pathname : null;
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (key && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(key, copy));
          }
          return res;
        })
        .catch(async () => (await caches.match(key || "/app")) || Response.error()),
    );
    return;
  }

  // Hashed build assets and icons never change for a given URL: cache first.
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/voice/") || EXTRA.includes(url.pathname)) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
  }
});
