import { describe, expect, it } from "vitest";
import { buildCard, buildText, type TextLabels } from "./buildText";
import type { Build } from "./build";
const L: TextLabels = { kind: "Warframe", capacity: "Capacity", forma: "Forma", rank: n => `rank ${n}`, special: { aura: "Aura", stance: "Stance", exilus: "Exilus" }, arcanes: "Arcanes", footer: "Made with FarmFrame" };
const none = { mod: null, rank: 0 };
const b: Build = { id: "1", kind: "warframe", name: "Tank", frame: "rhino", reactor: true, slots: [{ mod: "vitality", rank: 10 }, none, { mod: "steel-fiber", rank: 5 }, none, none, none, none, none], special: { aura: { mod: "steel-charge", rank: 3 } }, arcanes: [{ mod: "arcane-guardian" }, { mod: null }] };
const names: Record<string, string> = { vitality: "Vitality", "steel-charge": "Steel Charge" };
describe("buildText", () => {
  const t = buildText({ build: b, itemName: "Rhino", modName: s => names[s] ?? "", used: 38, capacity: 60, forma: 1, labels: L });
  it("gives a title, the numbers, the special slot, only the filled slots numbered from 1, and the arcanes", () => {
    expect(t.split("\n")).toEqual(["**Tank** · Warframe: Rhino", "Capacity: 38/60 · Forma: 1", "Aura: Steel Charge (rank 3)", "1. Vitality (rank 10)", "2. Steel Fiber (rank 5)", "Arcanes: Arcane Guardian", "_Made with FarmFrame_"]);
  });
  it("shows a readable name for a mod the data does not know instead of dropping it", () => { expect(t).toContain("Steel Fiber"); });
  it("falls back to the item name for an unnamed build and leaves out empty things", () => {
    const e = buildText({ build: { ...b, name: "  ", special: {}, arcanes: [], slots: [none, none, none, none, none, none, none, none] }, itemName: undefined, modName: () => "", used: 0, capacity: 30, forma: 0, labels: L });
    expect(e.split("\n")).toEqual(["**Warframe** · Warframe", "Capacity: 0/30 · Forma: 0", "_Made with FarmFrame_"]);
  });
  it("only lists the special slots that kind of item has", () => { const w = buildText({ build: { ...b, kind: "primary", special: { aura: { mod: "steel-charge", rank: 3 }, exilus: { mod: "vitality", rank: 1 } } }, itemName: "Soma", modName: s => names[s] ?? "", used: 1, capacity: 60, forma: 0, labels: L }); expect(w).not.toContain("Aura"); expect(w).toContain("Exilus: Vitality (rank 1)"); });
  it("adds the typed lines of a Riven in brackets after its name", () => {
    const r = buildText({ build: { ...b, special: {}, arcanes: [], slots: [{ mod: "custom-riven", rank: 8 }, none, none, none, none, none, none, none] }, itemName: "Soma", modName: s => (s === "custom-riven" ? "Soma Riven" : ""), note: s => (s === "custom-riven" ? "+90% Critical Chance, -30% Reload Speed" : ""), used: 14, capacity: 60, forma: 0, labels: L });
    expect(r).toContain("1. Soma Riven (rank 8) [+90% Critical Chance, -30% Reload Speed]");
  });
  it("builds the card with a row per mod, its rank on the right, its tone, the Riven lines under it and the arcanes in their own section", () => {
    const c = buildCard({ build: { ...b, slots: [{ mod: "vitality", rank: 10 }, { mod: "custom-riven", rank: 8 }, none, none, none, none, none, none] }, itemName: "Rhino", modName: s => names[s] ?? (s === "custom-riven" ? "Soma Riven" : ""), note: s => (s === "custom-riven" ? "+90% Critical Chance" : ""), tone: s => (s === "custom-riven" ? "riven" : "rare"), used: 38, capacity: 60, forma: 1, labels: L });
    expect(c.title).toBe("Tank"); expect(c.subtitle).toBe("Warframe: Rhino"); expect(c.meta).toEqual(["Capacity: 38/60 · Forma: 1"]); expect(c.footer).toBe("Made with FarmFrame");
    expect(c.sections[0].rows).toEqual([{ text: "Aura: Steel Charge", right: "rank 3", tone: "rare" }, { text: "Vitality", right: "rank 10", tone: "rare" }, { text: "Soma Riven", right: "rank 8", tone: "riven", sub: "+90% Critical Chance" }]);
    expect(c.sections[1]).toEqual({ heading: "Arcanes", rows: [{ text: "Arcane Guardian", tone: "accent" }] });
  });
  it("leaves the arcanes section out when there are none", () => { const c = buildCard({ build: { ...b, arcanes: [] }, itemName: undefined, modName: () => "", used: 0, capacity: 30, forma: 0, labels: L }); expect(c.sections).toHaveLength(1); expect(c.subtitle).toBe("Warframe"); });
});
