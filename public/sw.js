/* FarmFrame service worker: lets the app be installed and keep working offline for what you already opened.
 * It only touches files from FarmFrame's own address. Data from other sites (game data, prices, accounts) is never handled here:
 * the app keeps its own copy of that data and says how old it is.
 *  - the page itself: network first, last copy when offline
 *  - hashed files in /assets/: cache first (a new build has new names, so they never go stale)
 *  - other own files (icons, manifest): saved copy at once, refreshed in the background
 * The version in the address (sw.js?v=...) names the page cache, so a new version cleans the old one. */
const V = new URL(self.location.href).searchParams.get("v") || "0";
const SHELL = "ff-shell-" + V, ASSETS = "ff-assets", MAX_ASSETS = 400;
const scopeKey = () => new URL("./", self.registration.scope).href;
const okToStore = r => r && r.ok && r.type === "basic";
async function trim(cache) { const keys = await cache.keys(); for (let i = 0; i < keys.length - MAX_ASSETS; i++) await cache.delete(keys[i]); }
// On install, keep the page and the main files it points to (the app's entry script and styles), so the first visit already works offline.
// Pages loaded later by lazy chunks are saved the first time they are opened. Any failure here is ignored: the worker then just learns as you browse.
async function precache() {
  const res = await fetch(scopeKey(), { cache: "reload" }); if (!okToStore(res)) return;
  const html = await res.clone().text(), shell = await caches.open(SHELL); await shell.put(scopeKey(), res);
  const urls = [...new Set([...html.matchAll(/(?:src|href)="((?:\.\/)?assets\/[^"]+)"/g)].map(m => new URL(m[1], scopeKey()).href))].slice(0, 40), assets = await caches.open(ASSETS);
  await Promise.all(urls.map(u => fetch(u).then(r => (okToStore(r) ? assets.put(u, r) : undefined)).catch(() => undefined)));
}
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(precache().catch(() => undefined)); });
self.addEventListener("activate", e => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith("ff-shell-") && k !== SHELL) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url); if (url.origin !== self.location.origin || url.pathname.endsWith("/sw.js")) return;
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      const cache = await caches.open(SHELL);
      try { const res = await fetch(req); if (okToStore(res)) await cache.put(scopeKey(), res.clone()); return res; }
      catch { return (await cache.match(scopeKey())) || Response.error(); }
    })()); return;
  }
  if (url.pathname.includes("/assets/")) {
    e.respondWith((async () => {
      const cache = await caches.open(ASSETS), hit = await cache.match(req); if (hit) return hit;
      const res = await fetch(req); if (okToStore(res)) { await cache.put(req, res.clone()); await trim(cache); } return res;
    })()); return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(SHELL), hit = await cache.match(req);
    const refresh = fetch(req).then(res => { if (okToStore(res)) cache.put(req, res.clone()); return res; });
    if (hit) { refresh.catch(() => undefined); return hit; }
    return refresh;
  })());
});
