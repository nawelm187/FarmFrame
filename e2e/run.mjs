#!/usr/bin/env node
// Browser smoke tests of the REAL build. They open the app in Chromium, replace every request to other sites with the SYNTHETIC data of
// tools/offline/fixtures.mjs (nothing touches the real network, nothing is written anywhere), and walk the flows that matter.
//
// Locally:   npm run build && npx vite preview --port 4173      (in another terminal)   then   npm run e2e
// In CI:     .github/workflows/e2e.yml (does not block the deploy).
// Needs the "playwright" package (the workflow installs it with --no-save; locally: npm i --no-save playwright && npx playwright install chromium).
// Variables: E2E_BASE_URL (default http://localhost:4173/), PLAYWRIGHT_DIR (path of an installed playwright, optional), E2E_SHOTS (folder for failure screenshots).
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { routes, seed } from "../tools/offline/fixtures.mjs";
const req = createRequire(import.meta.url);
const { chromium } = (() => { try { return req("playwright"); } catch { if (process.env.PLAYWRIGHT_DIR) return req(process.env.PLAYWRIGHT_DIR); throw new Error("playwright is not installed: npm i --no-save playwright && npx playwright install chromium"); } })();
const base = process.env.E2E_BASE_URL ?? "http://localhost:4173/", shots = process.env.E2E_SHOTS ?? "e2e-artifacts";
mkdirSync(shots, { recursive: true });
const browser = await chromium.launch();
const results = [];

/** One test = one fresh browser context with the synthetic data and Spanish or English, so tests never depend on each other. */
async function test(name, fn, { lang = "en", width = 390, extraSeed = {}, crash = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: name.startsWith("offline") ? "allow" : "block" });
  await ctx.addInitScript(([s, l]) => { for (const [k, v] of Object.entries(s)) if (!localStorage.getItem(k)) localStorage.setItem(k, v); try { localStorage.setItem("ff.lang", l); } catch { /* ignore */ } }, [{ ...seed, ...extraSeed }, lang]);
  // Other sites: the synthetic answer if there is one, otherwise nothing. The app has to cope with "no data".
  await ctx.route(u => !u.href.startsWith(base), r => { const url = r.request().url(), hit = routes.find(([re]) => re.test(url)); hit ? r.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(hit[1]) }) : r.abort(); });
  const page = await ctx.newPage(), errors = []; page.setDefaultTimeout(8000);
  page.on("pageerror", e => errors.push(String(e.message).slice(0, 200)));
  page.on("console", m => { if (m.type() === "error" && !/Failed to load resource|ERR_FAILED|net::|ERR_INTERNET_DISCONNECTED/.test(m.text())) errors.push(m.text().slice(0, 200)); });
  const go = async path => { await page.goto(base + "#" + path); await page.waitForSelector("#root h1, #root main", { timeout: 15000 }); };
  let failure = null;
  try { await fn({ page, ctx, go, base }); const boundary = await page.evaluate(() => /Something went wrong/.test(document.body.innerText)); if (boundary && !crash) failure = "the error screen appeared"; else if (errors.length && !crash) failure = "errors in the console: " + errors.slice(0, 2).join(" | "); }
  catch (e) { failure = String(e.message).split("\n")[0].slice(0, 200); }
  if (failure) await page.screenshot({ path: join(shots, name.replace(/\W+/g, "-") + ".png"), fullPage: true }).catch(() => undefined);
  results.push({ name, failure }); console.log(`${failure ? "FAIL" : "ok  "} ${name}${failure ? "\n       " + failure : ""}`);
  await ctx.close();
}
const see = (page, text) => page.getByText(text).first().waitFor();
const builds = async page => { await page.locator("ul.list.comp > li").first().waitFor(); return page.locator("ul.list.comp > li").count(); };
const isHere = async (page, re) => { const t = await page.innerText("body"); if (!re.test(t)) throw new Error("text not found: " + re); };

await test("home loads with the BETA tag and no errors", async ({ page, go }) => { await go("/"); await page.locator(".betatag").waitFor({ state: "attached" }); });
await test("what's new shows the version and the beta notes", async ({ page, go }) => { await go("/news"); await see(page, "v0.130"); await see(page, "Beta: what to expect"); });
await test("what's new in Spanish", async ({ page, go }) => { await go("/news"); await page.getByRole("heading", { name: "Novedades" }).waitFor(); await page.getByRole("heading", { name: "Beta: qué esperar" }).waitFor(); }, { lang: "es" });
await test("builds list offers the comparison", async ({ page, go }) => { await go("/builds"); await page.getByRole("link", { name: "Compare two builds" }).waitFor(); });
await test("a weapon build shows the damage test, the chart and the faction note", async ({ page, go }) => {
  await go("/build/w1"); await see(page, "Average damage per shot"); await see(page, "Time to kill by enemy level"); await page.locator(".ttkchart svg path.ttkline").first().waitFor({ state: "attached" });
  await see(page, "Faction mods in this build: 1 of 1 apply");
});
await test("a melee build tests hits, not shots", async ({ page, go }) => { await go("/build/m1"); await see(page, "Average damage per hit"); await see(page, "Hits to kill"); if (await page.getByText("Reloads").count()) throw new Error("a melee weapon should not show reloads"); });
await test("comparison of two weapon builds", async ({ page, go }) => { await go("/builds/compare?a=w1&b=w2"); await page.locator(".cmpbox table.cmp").waitFor(); await see(page, "Time to kill"); await page.locator(".ttkchart svg").waitFor(); await page.locator("td.better").first().waitFor(); });
await test("copy as text", async ({ page, go }) => { await go("/build/w1"); await page.getByRole("button", { name: "Copy build as text" }).click(); const t = await page.inputValue("textarea"); if (!t.includes("**Soma crit**") || !t.includes("Serration")) throw new Error("unexpected text: " + t.slice(0, 80)); });
await test("share link opens the import with the code ready", async ({ page, go }) => {
  await go("/builds"); const before = await builds(page);
  await go("/build/w1"); await page.getByRole("button", { name: "Copy share link" }).click(); const link = await page.inputValue("textarea"); if (!link.includes("#/builds?import=FF1.")) throw new Error("bad link");
  await page.goto(link); await page.waitForSelector("details[open] textarea"); if (!(await page.inputValue("details[open] textarea")).startsWith("FF1.")) throw new Error("code not prefilled");
  await go("/builds"); if ((await builds(page)) !== before) throw new Error("opening the link must not add a build by itself");
});
await test("save as image makes a 1080 px card", async ({ page, go }) => {
  await go("/build/w1"); await page.getByRole("button", { name: "Save as image" }).click(); const img = page.locator("figure.shareimg img"); await img.waitFor();
  await page.waitForFunction(() => { const i = document.querySelector("figure.shareimg img"); return i && i.complete && i.naturalWidth > 0; });
  const [w, h, src] = await img.evaluate(i => [i.naturalWidth, i.naturalHeight, i.src.slice(0, 22)]); if (w !== 1080 || h < 300 || src !== "data:image/png;base64,") throw new Error("bad image " + [w, h, src]);
});
await test("a typed Riven counts in the build and is not something to farm", async ({ page, go }) => {
  await go("/build/w3"); await see(page, "Your Riven (stats you type)"); await isHere(page, /Damage\s*\+100/); await isHere(page, /Missing mods:\s*0/);
});
await test("add a Riven by hand", async ({ page, go }) => { await go("/build/w1"); await page.getByText("Your Riven (stats you type)").click(); await page.getByRole("button", { name: "Add my Riven" }).click(); await page.getByRole("button", { name: "Add a stat line" }).click(); await page.getByRole("button", { name: "Remove my Riven" }).waitFor(); });
await test("saved enemies survive a reload", async ({ page, go }) => {
  await go("/build/w1"); await page.getByText("Saved enemies").click(); await page.getByLabel("Name", { exact: true }).fill("Lancer 60"); await page.getByRole("button", { name: "Save current enemy" }).click();
  await page.reload(); await page.getByText(/Saved enemies \(1\)/).click(); await page.getByRole("button", { name: "Lancer 60", exact: true }).waitFor();
});
await test("undo and redo in the build editor", async ({ page, go }) => {
  await go("/build/w1"); const name = page.getByRole("textbox", { name: /name/i }).first(); await name.fill("Renamed on purpose"); if ((await name.inputValue()) !== "Renamed on purpose") throw new Error("rename failed");
  await page.getByRole("button", { name: "Undo" }).click(); if ((await name.inputValue()) !== "Soma crit") throw new Error("undo did not bring the name back");
  await page.getByRole("button", { name: "Redo" }).click(); if ((await name.inputValue()) !== "Renamed on purpose") throw new Error("redo did not restore the change");
  await page.reload(); if ((await page.getByRole("textbox", { name: /name/i }).first().inputValue()) !== "Renamed on purpose") throw new Error("the undone/redone value was not saved");
});
await test("duplicate a build", async ({ page, go }) => {
  await go("/builds"); const before = await builds(page); await page.getByRole("button", { name: "Duplicate" }).first().click(); await page.waitForTimeout(300);
  if ((await builds(page)) !== before + 1) throw new Error("the copy was not added"); await see(page, "Copy of");
});
await test("a damaged build shows the error screen with a way to report it", async ({ page }) => {
  await page.goto(base + "#/build/bad"); await page.getByRole("heading", { name: /something went wrong/i }).waitFor(); await page.getByRole("button", { name: "Send this error" }).click();
  await page.getByText(/Sent\.|Could not send it right now|already sent several/).waitFor(); await page.getByRole("button", { name: "Reload" }).waitFor();
}, { crash: true, extraSeed: { "ff.builds": JSON.stringify([{ id: "bad", kind: "primary", name: "bad", frame: "soma-prime", reactor: true, slots: 5 }]) } });
await test("an invented build code is refused without adding anything", async ({ page, go }) => {
  await go("/builds"); const before = await builds(page);
  await page.getByText("Import a build code").click(); await page.locator("details[open] textarea").fill("FF1.abc"); await page.getByRole("button", { name: "Import", exact: true }).click();
  await page.waitForTimeout(400); if ((await builds(page)) !== before) throw new Error("a bad code must not add a build");
});
await test("a page that does not exist shows the way back", async ({ page }) => { await page.goto(base + "#/no-such-page"); await page.getByRole("heading", { name: /page not found/i }).waitFor(); });
await test("offline: after the second visit the app still opens without a connection", async ({ page, ctx, go }) => {
  await go("/"); await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(1500);
  await page.reload(); await page.waitForSelector("#root h1, #root main"); await page.waitForTimeout(800);
  await ctx.setOffline(true); await page.reload(); await page.waitForSelector("#root h1, #root main", { timeout: 15000 }); await page.getByText(/You are offline/).first().waitFor();
});
await browser.close();
const bad = results.filter(r => r.failure);
console.log(`\n${results.length - bad.length} of ${results.length} flows passed${bad.length ? `, ${bad.length} failed (screenshots in ${shots})` : ""}`);
process.exit(bad.length ? 1 : 0);
