import { describe, expect, it } from "vitest";
import { curveLevels, niceMax, ttkCurve } from "./damageCurve";
import { emptyBonus, type Weapon } from "./damage";
const w: Weapon = { damage: { impact: 20, puncture: 20, slash: 60 }, critChance: 0, critMult: 1, status: 0, fireRate: 10, multishot: 1, magazine: null, reload: null };
const en = { group: "grineer" as const, baseHealth: 300, baseShield: 0, baseArmor: 0, baseLevel: 1, eximus: false, layers: [] };
describe("curveLevels", () => {
  it("starts at 1, ends at the maximum, increases and stays short", () => { for (const m of [2, 10, 60, 200, 9999]) { const l = curveLevels(m); expect(l[0]).toBe(1); expect(l[l.length - 1]).toBe(m); expect(l.length).toBeLessThanOrEqual(33); for (let i = 1; i < l.length; i++) expect(l[i]).toBeGreaterThan(l[i - 1]); } });
  it("clamps silly maxima", () => { expect(curveLevels(0)).toEqual([1, 2]); expect(curveLevels(1e9).pop()).toBe(9999); });
});
describe("ttkCurve", () => {
  it("time to kill never goes down as the enemy levels up, and matches runTest at one level", () => {
    const c = ttkCurve(w, emptyBonus(), en, curveLevels(100)); expect(c.every(p => p.ttk !== null)).toBe(true);
    for (let i = 1; i < c.length; i++) expect(c[i].ttk!).toBeGreaterThanOrEqual(c[i - 1].ttk! - 1e-9);
    expect(c[0].ttk).toBeCloseTo(300 / 100 / 10, 3);
  });
  it("gives null when the weapon cannot damage", () => { expect(ttkCurve({ ...w, fireRate: 0 }, emptyBonus(), en, [1, 50]).map(p => p.ttk)).toEqual([null, null]); });
});
describe("niceMax", () => { it("rounds up to 1, 2 or 5 times a power of ten", () => { expect(niceMax(0.7)).toBe(1); expect(niceMax(1.2)).toBe(2); expect(niceMax(3.4)).toBe(5); expect(niceMax(7)).toBe(10); expect(niceMax(45)).toBe(50); expect(niceMax(0)).toBe(1); expect(niceMax(NaN)).toBe(1); }); });
