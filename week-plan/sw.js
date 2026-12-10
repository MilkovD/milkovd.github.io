const CACHE = 'week-plan-sport-v1';
const FILES = [
  "./exercises.css",
  "./exercises.js",
  "./exercises.json",
  "./exercises/dumbbell-bench-press.svg",
  "./exercises/dumbbell-curl.svg",
  "./exercises/dumbbell-fly.svg",
  "./exercises/dumbbell-romanian-deadlift.svg",
  "./exercises/lat-pulldown.svg",
  "./exercises/linear-leg-press.svg",
  "./exercises/plank.svg",
  "./exercises/seated-cable-row.svg",
  "./exercises/treadmill.svg",
  "./exercises/triceps-pushdown.svg",
  "./index.html",
  "./plan.json",
  "./progress-entry.html",
  "./progress-variants.html",
  "./progress.html",
  "./progress.js",
  "./progress.json",
  "./",
  "./manifest.webmanifest",
  "./pwa.js",
  "./icon-192.png",
  "./icon-512.png"
];
const urls = new Set(FILES.map(p => new URL(p, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([...urls].map(url => new Request(url, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('week-plan-sport-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (!urls.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(event.request, {cache: 'no-cache'});
      if (response.ok) {
        try { await cache.put(url.href, response.clone()); } catch {}
      }
      if (response.ok || response.status < 500) return response;
    } catch {}
    return (await cache.match(url.href)) || Response.error();
  })());
});
