import { describe, expect, it } from "vitest";
import { damageFacts } from "./damageFacts";
import { runTest, targetFrom, emptyBonus, type Weapon } from "./damage";
const w: Weapon = { damage: { impact: 10, puncture: 10, slash: 30 }, critChance: 0.2, critMult: 2, status: 0.1, fireRate: 10, multishot: 1, magazine: 30, reload: 2 };
describe("damageFacts", () => {
  const res = runTest(w, emptyBonus(), targetFrom({ health: 1000, shield: 0, armor: 0 }, []));
  const f = damageFacts({ weapon: "Braton", enemy: null, group: "grineer", baseLevel: 1, level: 60, eximus: false, scaled: { health: 1234.56, shield: null, armor: 99.5 }, weaponStats: w, res, ignoredMods: ["a", "b"] });
  it("carries the calculated numbers rounded, and says it is an estimate", () => {
    expect(f.status).toMatch(/estimate/); expect(f.enemy).toEqual({ name: "custom values", scalingGroup: "grineer", baseLevel: 1, level: 60, eximus: false, health: 1235, shield: null, armor: 100 });
    expect(f.result.averageDamagePerShotVsHealth).toBe(Math.round(res.perShotHealth)); expect(f.result.timeToKillSeconds).toBe(res.ttk === null ? null : +res.ttk.toFixed(2));
    expect(f.damageByType.map(x => x.type)).toEqual(["impact", "puncture", "slash"]); expect(f.modLinesNotCounted).toEqual(["a", "b"]); expect(f.notIncluded.length).toBeGreaterThan(3);
  });
  it("keeps null for a target that cannot be killed and caps the list of ignored lines", () => {
    const z = runTest({ ...w, fireRate: 0 }, emptyBonus(), targetFrom({ health: 10, shield: 0, armor: 0 }, []));
    const g = damageFacts({ weapon: null, enemy: "Grineer Lancer", group: "grineer", baseLevel: 1, level: 1, eximus: true, scaled: { health: 10, shield: 5, armor: 0 }, weaponStats: w, res: z, ignoredMods: Array.from({ length: 30 }, (_, i) => String(i)) });
    expect(g.result.timeToKillSeconds).toBeNull(); expect(g.result.shotsToKill).toBeNull(); expect(g.modLinesNotCounted).toHaveLength(12); expect(g.enemy.name).toBe("Grineer Lancer");
  });
  it("says what a melee test leaves out, not the ranged list", () => {
    const m = damageFacts({ weapon: "Dark Sword", enemy: null, group: "grineer", baseLevel: 1, level: 10, eximus: false, scaled: { health: 100, shield: null, armor: 0 }, weaponStats: w, res, ignoredMods: [], melee: true });
    expect(m.notIncluded.join(" ")).toMatch(/combo/); expect(m.notIncluded.join(" ")).not.toMatch(/alternate fire/); expect((m as { kind?: string }).kind).toMatch(/melee/);
  });
});
