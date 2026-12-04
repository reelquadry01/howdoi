// Only same-origin, explicitly saved guide documents participate in offline fallback.
// Hashed assets and all other requests use normal browser/edge caching.
const CACHE = "howdoi-guides-v1";
const isGuide = url => url.origin === self.location.origin && /^\/guides\/[^/]+\/?$/.test(url.pathname) && !url.search;
self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("message", e => {
 if(e.data?.type!=="CACHE_GUIDE"||typeof e.data.url!=="string")return;
 const url=new URL(e.data.url,self.location.origin);if(!isGuide(url))return;
 e.waitUntil((async()=>{const res=await fetch(url.href).catch(()=>null);if(res?.ok&&!res.redirected){const cache=await caches.open(CACHE);await cache.put(url.href,res);}})());
});
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=="GET"||e.request.mode!=="navigate"||!isGuide(url))return;
 e.respondWith((async()=>{try{return await fetch(e.request);}catch(err){const hit=await (await caches.open(CACHE)).match(e.request);if(hit)return hit;throw err;}})());
});
