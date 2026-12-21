// Service worker PWA Addict Bite Cookie.
// Halaman memakai network-first supaya harga/kuota selalu segar saat online.
// Aset statis memakai stale-while-revalidate; API, POST, dan /admin tidak disentuh.
const VERSION = "v1";
const SHELL_CACHE = `addict-bite-shell-${VERSION}`;
const RUNTIME_CACHE = `addict-bite-runtime-${VERSION}`;
const OFFLINE_URL = "/offline";
const MAX_RUNTIME_ENTRIES = 120;
const PRECACHE = [
  OFFLINE_URL,
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith("addict-bite-") &&
                key !== SHELL_CACHE &&
                key !== RUNTIME_CACHE
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin")) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstPage(request));
    return;
  }

  if (isStaticAsset(url.pathname)) {
    event.respondWith(staleWhileRevalidate(event, request));
  }
});

function isStaticAsset(pathname) {
  return (
    pathname.startsWith("/_next/static/") ||
    pathname.startsWith("/_next/image") ||
    pathname.startsWith("/icons/") ||
    pathname.startsWith("/images/")
  );
}

async function networkFirstPage(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) {
      await cache.put(request, response.clone());
      await trimCache(cache);
    }
    return response;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    const shell = await caches.open(SHELL_CACHE);
    return (await shell.match(OFFLINE_URL)) || Response.error();
  }
}

function staleWhileRevalidate(event, request) {
  const cachePromise = caches.open(RUNTIME_CACHE);
  const cachedPromise = cachePromise.then((cache) => cache.match(request));
  const networkPromise = fetch(request)
    .then(async (response) => {
      if (response.ok) {
        const cache = await cachePromise;
        await cache.put(request, response.clone());
        await trimCache(cache);
      }
      return response;
    })
    .catch(() => null);

  event.waitUntil(networkPromise.then(() => {}).catch(() => {}));

  return cachedPromise.then(
    (cached) => cached || networkPromise.then((response) => response || Response.error())
  );
}

async function trimCache(cache) {
  const keys = await cache.keys();
  if (keys.length <= MAX_RUNTIME_ENTRIES) return;
  await Promise.all(
    keys.slice(0, keys.length - MAX_RUNTIME_ENTRIES).map((key) => cache.delete(key))
  );
}
