import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
const code = readFileSync("public/sw.js", "utf8");
class Res { constructor(body = "", o = {}) { this.body = body; this.ok = o.ok ?? true; this.type = o.type ?? "basic"; } clone() { return new Res(this.body, this); } async text() { return this.body; } static error() { const r = new Res("", { ok: false, type: "error" }); r.isError = true; return r; } }
const mkCaches = () => { const store = new Map(); const open = async name => { if (!store.has(name)) store.set(name, new Map()); const m = store.get(name); return { match: async r => m.get(typeof r === "string" ? r : r.url), put: async (r, res) => { m.set(typeof r === "string" ? r : r.url, res); }, keys: async () => [...m.keys()].map(url => ({ url })), delete: async r => m.delete(typeof r === "string" ? r : r.url) }; }; return { store, open, keys: async () => [...store.keys()], delete: async n => store.delete(n) }; };
function boot(version = "1.0", net = async () => new Res("net")) {
  const handlers = {}, caches = mkCaches(), calls = [], self = { location: { href: `https://x.github.io/FarmFrame/sw.js?v=${version}`, origin: "https://x.github.io" }, registration: { scope: "https://x.github.io/FarmFrame/" }, clients: { claim: async () => undefined }, skipWaiting: () => { calls.push("skip"); }, addEventListener: (t, f) => { handlers[t] = f; } };
  vm.runInNewContext(code, { self, caches, fetch: async r => { const q = typeof r === "string" ? { url: r } : r; calls.push("net:" + q.url); return net(q); }, Response: Res, URL, Promise });
  const fire = async (url, o = {}) => { let out; const ev = { request: { method: o.method ?? "GET", url, mode: o.mode ?? "cors" }, respondWith: p => { out = p; } }; handlers.fetch(ev); return out === undefined ? "ignored" : await out; };
  return { handlers, caches, calls, fire };
}
const ORIGIN = "https://x.github.io/FarmFrame/";
describe("service worker", () => {
  it("ignores everything that is not a GET to its own address (data from other sites, POSTs, itself)", async () => {
    const s = boot();
    expect(await s.fire("https://raw.githubusercontent.com/WFCD/x.json")).toBe("ignored"); expect(await s.fire(ORIGIN + "assets/a.js", { method: "POST" })).toBe("ignored"); expect(await s.fire(ORIGIN + "sw.js?v=1")).toBe("ignored");
    expect(await s.fire("https://x.github.io.evil.com/assets/a.js")).toBe("ignored");
  });
  it("shows the saved page when the network is down, and the fresh one when it is up", async () => {
    let up = true; const s = boot("1.0", async () => { if (!up) throw new Error("offline"); return new Res("page"); });
    expect((await s.fire(ORIGIN, { mode: "navigate" })).body).toBe("page"); up = false; expect((await s.fire(ORIGIN + "index.html", { mode: "navigate" })).body).toBe("page");
    const fresh = boot("1.0", async () => { throw new Error("offline"); }); expect((await fresh.fire(ORIGIN, { mode: "navigate" })).isError).toBe(true);
  });
  it("keeps hashed files after the first download and does not go to the network again", async () => {
    const s = boot(); const url = ORIGIN + "assets/index-abc123.js"; expect((await s.fire(url)).body).toBe("net"); expect((await s.fire(url)).body).toBe("net");
    expect(s.calls.filter(c => c === "net:" + url)).toHaveLength(1);
  });
  it("never stores a failed or foreign-looking answer", async () => {
    const s = boot("1.0", async () => new Res("nope", { ok: false })); const url = ORIGIN + "assets/missing.js"; await s.fire(url); await s.fire(url); expect(s.calls.filter(c => c === "net:" + url)).toHaveLength(2);
    const o = boot("1.0", async () => new Res("x", { type: "opaque" })); await o.fire(ORIGIN + "assets/o.js"); expect((await (await o.caches.open("ff-assets")).keys()).length).toBe(0);
  });
  it("serves other own files from the saved copy and refreshes them in the background", async () => {
    const s = boot(); const url = ORIGIN + "manifest.webmanifest"; expect((await s.fire(url)).body).toBe("net"); expect((await s.fire(url)).body).toBe("net"); expect(s.calls.filter(c => c === "net:" + url).length).toBe(2);
  });
  it("a new version removes the old page cache but keeps the hashed files", async () => {
    const s = boot("2.0"); await s.caches.open("ff-shell-1.0"); await s.caches.open("ff-assets"); await s.caches.open("other-site"); await s.handlers.activate({ waitUntil: p => p });
    await new Promise(r => setTimeout(r, 10)); const names = await s.caches.keys(); expect(names).toContain("ff-assets"); expect(names).toContain("other-site"); expect(names).not.toContain("ff-shell-1.0");
  });
  it("takes over at once on install", () => { const s = boot(); s.handlers.install({ waitUntil: () => undefined }); expect(s.calls).toContain("skip"); });
  it("on install keeps the page and the files it points to, so the first visit already works offline", async () => {
    const html = '<script type="module" src="./assets/index-abc.js"></script><link rel="stylesheet" href="./assets/index-def.css"><link rel="modulepreload" href="./assets/vendor-123.js"><script src="https://evil.example/x.js"></script><img src="./icons/a.png">';
    let up = true; const s = boot("1.0", async r => { if (!up) throw new Error("offline"); return new Res(r.url.endsWith("/FarmFrame/") ? html : "file " + r.url); });
    let done; s.handlers.install({ waitUntil: p => { done = p; } }); await done;
    up = false; expect((await s.fire(ORIGIN, { mode: "navigate" })).body).toBe(html);
    for (const f of ["index-abc.js", "index-def.css", "vendor-123.js"]) expect((await s.fire(ORIGIN + "assets/" + f)).body).toBe("file " + ORIGIN + "assets/" + f);
    expect(s.calls.some(c => c.includes("evil.example"))).toBe(false); expect(s.calls.some(c => c.includes("icons/a.png"))).toBe(false);
  });
  it("an install that cannot reach the network does not fail, it just learns as you browse", async () => {
    const s = boot("1.0", async () => { throw new Error("offline"); }); let done; s.handlers.install({ waitUntil: p => { done = p; } }); await expect(done).resolves.toBeUndefined();
  });
});
