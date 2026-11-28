import { describe, expect, it } from "vitest";
import { modDamage, parseFactionLine, readMods, runTest, targetFrom, emptyBonus, type Weapon } from "./damage";
import { newBuild } from "./build";
import type { Entity } from "./catalog";
const mod = (slug: string, lines: string[]): Entity => ({ slug, name: slug, type: "Rifle Mod", description: "", image: null, isPrime: false, vaulted: null, stats: [], facts: [], components: [], tradable: true, polarity: null, baseDrain: 4, maxRank: 5, compat: "Rifle", rarity: "Rare", slots: null, levelStats: [lines], category: "Mods", raw: {} });
const w: Weapon = { damage: { impact: 10, puncture: 10, slash: 80 }, critChance: 0, critMult: 1, status: 0, fireRate: 1, multishot: 1, magazine: null, reload: null };
const build = (slugs: string[]) => { const b = { ...newBuild(), kind: "primary" as const }; slugs.forEach((m, i) => (b.slots[i] = { mod: m, rank: 0 })); return b; };
const M = new Map([["serration", mod("serration", ["+165% Damage"])], ["bane", mod("bane", ["x1.3 Damage to Grineer"])], ["bane2", mod("bane2", ["+30% Damage to Grineer"])], ["cleanse", mod("cleanse", ["x1.3 Damage to Corpus"])]]);
describe("faction mods", () => {
  it("reads both ways the game words them, and nothing else", () => {
    const x = parseFactionLine("x1.3 Damage to Grineer")!, y = parseFactionLine("+30% Damage to Corpus")!;
    expect(x.bonus).toBeCloseTo(0.3); expect(x.faction).toBe("Grineer"); expect(y.bonus).toBeCloseTo(0.3); expect(y.faction).toBe("Corpus"); expect(parseFactionLine("+165% Damage")).toBeNull(); expect(parseFactionLine("x1.3 Damage to")).toBeNull();
  });
  it("multiplies the total, as the wiki's own example: Serration + Bane of Grineer = (1 + 1.65) x (1 + 0.3)", () => {
    const base = runTest(w, readMods(build(["serration"]), M, "Grineer").bonus, targetFrom({ health: 1e9, shield: 0, armor: 0 }, [])).perShotRaw, both = runTest(w, readMods(build(["serration", "bane"]), M, "Grineer").bonus, targetFrom({ health: 1e9, shield: 0, armor: 0 }, [])).perShotRaw;
    expect(both / base).toBeCloseTo(1.3, 6); expect(base).toBeCloseTo(100 * 2.65, 6);
  });
  it("adds faction mods together and counts only the enemy's own faction, case aside", () => {
    expect(readMods(build(["bane", "bane2"]), M, "grineer").bonus.faction).toBeCloseTo(0.6); expect(readMods(build(["bane", "cleanse"]), M, "Grineer").bonus.faction).toBeCloseTo(0.3);
    const none = readMods(build(["bane"]), M, "Corrupted"); expect(none.bonus.faction).toBe(0); expect(none.factionMods).toEqual([{ line: "bane: x1.3 Damage to Grineer", applied: false }]); expect(readMods(build(["bane"]), M, null).bonus.faction).toBe(0); expect(readMods(build(["bane"]), M, "Narmer Grineer").bonus.faction).toBe(0);
  });
  it("is not counted as an ignored line, and multiplies the elements too", () => { const r = readMods(build(["bane"]), M, "Grineer"); expect(r.ignored).toEqual([]); const b0 = { ...emptyBonus(), elements: [{ el: "heat" as const, pct: 1 }] }, b1 = { ...b0, faction: 0.3 }, a = modDamage(w, b0), c = modDamage(w, b1); for (const k of Object.keys(a) as (keyof typeof a)[]) expect(c[k]! / a[k]!).toBeCloseTo(1.3, 6); });
});
