import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
const m = JSON.parse(readFileSync("public/manifest.webmanifest", "utf8")), app = readFileSync("src/App.tsx", "utf8");
const routes = new Set([...app.matchAll(/<Route path="([^"]+)"/g)].map(x => x[1]));
describe("web app manifest", () => {
  it("has what an installable app needs", () => { expect(m.name).toBe("FarmFrame"); expect(m.display).toBe("standalone"); expect(m.start_url).toBe("./"); const sizes = m.icons.map(i => i.sizes + ":" + i.purpose); expect(sizes).toContain("192x192:any"); expect(sizes).toContain("512x512:any"); expect(sizes).toContain("512x512:maskable"); });
  it("every icon file exists", () => { for (const i of m.icons) expect(() => readFileSync("public/" + i.src)).not.toThrow(); });
  it("long-press shortcuts: at most 4, each with a name, and each pointing to a page that exists", () => {
    expect(m.shortcuts.length).toBeLessThanOrEqual(4); expect(m.shortcuts.length).toBeGreaterThan(0);
    for (const s of m.shortcuts) { expect(s.name.length).toBeGreaterThan(0); expect(s.short_name.length).toBeLessThanOrEqual(12); const path = s.url.replace(/^\.\/#/, ""); expect(routes.has(path), `${s.name}: ${path} is not a route`).toBe(true); for (const i of s.icons ?? []) expect(() => readFileSync("public/" + i.src)).not.toThrow(); }
  });
});
