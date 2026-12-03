// HowDoI service worker: caches ONLY guide pages the user explicitly saves (message CACHE_GUIDE).
// Never caches letter drafts, admin pages, or API responses.
const CACHE = "howdoi-guides-v1";
self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener("message", async (e) => {
  if (e.data && e.data.type === "CACHE_GUIDE" && typeof e.data.url === "string" && e.data.url.startsWith("/guides/")) {
    const cache = await caches.open(CACHE); const res = await fetch(e.data.url).catch(() => null); if (res) await cache.put(e.data.url, res);
  }
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.pathname.startsWith("/api") || url.pathname.startsWith("/admin") || url.pathname.startsWith("/tools")) return;
  e.respondWith(fetch(e.request).catch(async () => { const hit = await caches.match(e.request); if (hit) return hit; throw new Error("offline_not_cached"); }));
});
