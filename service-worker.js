const CACHE_PREFIX = `elite-train-iphone:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}v159`;
const APP_ASSETS = [
  "./", "./index.html", "./index.html?v=159",
  "./styles.css?v=159", "./app.js?v=159",
  "./manifest.webmanifest?v=159", "./nutrition.css?v=159", "./nutrition.js?v=159", "./ciqual.js?v=159", "./icon.svg?v=159", "./icon.svg",
  "./session-muscles.webp", "./session-muscle-highlights.webp",
  "./assets/push-card.svg", "./assets/pull-card.svg",
  "./assets/legs-card.svg", "./assets/upper-card.svg",
  "./assets/exercise-incline.png", "./assets/exercise-push.png", "./assets/exercise-pull.png",
  "./assets/exercise-mix.png", "./assets/exercise-legs.png", "./assets/exercise-upper.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS)));
});

self.addEventListener("activate", (event) => {
  // Clean only this installation's caches, after its full precache succeeds.
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map((key) => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  const isDocument = event.request.mode === "navigate" ||
    (event.request.headers.get("accept") || "").includes("text/html");

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (isDocument) {
      try {
        const response = await fetch(event.request);
        if (response.ok) return response;
        const fallback = await cache.match("./index.html?v=159");
        return fallback || response;
      } catch (_) {
        return (await cache.match("./index.html?v=159")) || Response.error();
      }
    }
    const cached = await cache.match(event.request);
    if (cached) return cached;
    return fetch(event.request).catch(() => Response.error());
  })());
});
