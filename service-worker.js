const CACHE_PREFIX = `elite-train-iphone:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}v138`;
const APP_ASSETS = [
  "./", "./index.html", "./index.html?v=138",
  "./styles.css?v=138", "./app.js?v=138",
  "./manifest.webmanifest?v=138", "./nutrition.css?v=138", "./nutrition.js?v=138", "./ciqual.js?v=138", "./icon.svg?v=138",
  "./session-muscles.webp",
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
        const fallback = await cache.match("./index.html?v=138");
        return fallback || response;
      } catch (_) {
        return (await cache.match("./index.html?v=138")) || Response.error();
      }
    }
    const cached = await cache.match(event.request);
    if (cached) return cached;
    return fetch(event.request).catch(() => Response.error());
  })());
});
