import { describe, expect, it } from "vitest";
import { cleanRiven, rivenEntity, rivenLines, withRiven } from "./riven";
import { evaluate, newBuild, requirements, RIVEN_SLUG } from "./build";
import { readMods } from "./damage";
import { calc } from "./calc";
const r = { name: "Soma Riven", drain: 14, pol: "madurai", lines: [{ key: "critChance", pct: 90.5 }, { key: "damage", pct: 120 }, { key: "reload", pct: -30 }] };
describe("riven", () => {
  it("writes the lines the way mods do, with melee wording for a melee weapon", () => { expect(rivenLines(cleanRiven(r)!, "primary")).toEqual(["+90.5% Critical Chance", "+120% Damage", "-30% Reload Speed"]); expect(rivenLines(cleanRiven({ ...r, lines: [{ key: "fireRate", pct: 20 }, { key: "damage", pct: 100 }] })!, "melee")).toEqual(["+20% Attack Speed", "+100% Melee Damage"]); });
  it("drops what is out of range or unknown, instead of guessing", () => {
    expect(cleanRiven(null)).toBeNull(); expect(cleanRiven({ ...r, drain: 99 })).toBeNull(); expect(cleanRiven({ ...r, drain: NaN })).toBeNull(); expect(cleanRiven({ ...r, pol: "bogus" })).toBeNull(); expect(cleanRiven({ ...r, name: "x".repeat(41) })).toBeNull(); expect(cleanRiven({ ...r, lines: "no" })).toBeNull();
    expect(cleanRiven({ ...r, lines: [{ key: "nope", pct: 5 }, { key: "damage", pct: 5000 }, { key: "damage", pct: 5 }, null] })!.lines).toEqual([{ key: "damage", pct: 5 }]);
    expect(cleanRiven({ ...r, lines: Array.from({ length: 9 }, () => ({ key: "damage", pct: 1 })) })!.lines).toHaveLength(4);
  });
  it("is an ordinary mod: its drain is the typed one at rank 8, halved in a matching slot, and its lines reach the totals and the damage test", () => {
    const m = rivenEntity(cleanRiven(r)!, "primary"), mods = new Map([[RIVEN_SLUG, m]]); const b = { ...newBuild(), kind: "primary" as const, frame: "x" }; b.slots[0] = { mod: RIVEN_SLUG, rank: 8 };
    expect(evaluate(b, undefined, mods).total).toBe(14); b.slots[0] = { mod: RIVEN_SLUG, rank: 8, pol: "madurai" }; expect(evaluate(b, undefined, mods).total).toBe(7);
    expect(readMods(b, mods).bonus.critChance).toBeCloseTo(0.905); expect(readMods(b, mods).bonus.reload).toBeCloseTo(-0.3); expect(calc(b, mods).stats.find(s => s.key === "damage")?.pct).toBe(120);
  });
  it("is never something to farm or buy", () => { const mods = new Map([[RIVEN_SLUG, rivenEntity(cleanRiven(r)!, "primary")]]); const b = newBuild(); b.slots[0] = { mod: RIVEN_SLUG, rank: 8 }; const q = requirements(b, undefined, mods); expect(q.missingMods).toHaveLength(0); expect(q.mods).toHaveLength(1); });
  it("adds itself once to a mod list and leaves it alone when there is no valid Riven", () => { const base = [rivenEntity(cleanRiven(r)!, "primary")]; expect(withRiven(base, r, "primary")).toHaveLength(1); expect(withRiven([], r, "primary")).toHaveLength(1); expect(withRiven([], undefined, "primary")).toEqual([]); expect(withRiven([], { name: 5 }, "primary")).toEqual([]); });
});
