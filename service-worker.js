const CACHE_NAME = "bds-office-shell-v3";
const BASE = new URL("./", self.registration.scope);
const SHELL = ["", "index.html", "manifest.webmanifest", "icons/bds-icon.svg"].map(path => new URL(path, BASE).href);
const INDEX_URL = new URL("index.html", BASE).href;
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("bds-office-shell-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(new URL(BASE).pathname)) return;
  if (url.pathname.includes("/functions/") || url.pathname.includes("/auth/")) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(INDEX_URL, copy)); }
      return response;
    }).catch(async () => (await caches.match(request)) || caches.match(INDEX_URL)));
    return;
  }
  if (SHELL.includes(url.href)) {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(request, copy)); }
      return response;
    }).catch(() => caches.match(request)));
  }
});
