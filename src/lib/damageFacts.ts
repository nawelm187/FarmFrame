import type { TestResult, Weapon } from "./damage";
/** What the damage test tells the AI helper: the numbers the app already calculated, plus the limits, so the AI never has to recalculate or guess. English on purpose (the helper reads it). */
export interface DamageFactsInput { weapon: string | null; enemy: string | null; group: string; baseLevel: number; level: number; eximus: boolean; scaled: { health: number; shield: number | null; armor: number }; weaponStats: Weapon; res: TestResult; ignoredMods: string[]; melee?: boolean; factionMods?: { line: string; applied: boolean }[] }
const r = (n: number, d = 1) => +n.toFixed(d);
export function damageFacts(i: DamageFactsInput) {
  const { res } = i;
  return {
    status: "estimate from the WARFRAME Wiki rules; not compared with in-game values",
    weapon: i.weapon, ...(i.melee ? { kind: "melee, one basic hit at the listed attack speed" } : {}), enemy: { name: i.enemy ?? "custom values", scalingGroup: i.group, baseLevel: i.baseLevel, level: i.level, eximus: i.eximus, health: Math.round(i.scaled.health), shield: i.scaled.shield === null ? null : Math.round(i.scaled.shield), armor: Math.round(i.scaled.armor) },
    result: { averageDamagePerShotVsHealth: Math.round(res.perShotHealth), burstDps: Math.round(res.burstDpsHealth), sustainedDpsWithReloads: Math.round(res.sustainedDpsHealth), shotsToKill: res.shotsToKill === null ? null : r(res.shotsToKill), timeToKillSeconds: res.ttk === null ? null : r(res.ttk, 2), reloadsNeeded: res.reloads },
    totalsWithMods: { critChancePercent: r(res.totals.critChance * 100), critMultiplier: r(res.totals.critMult, 2), statusChancePercent: r(res.totals.status * 100), fireRate: r(res.totals.fireRate, 2), multishot: r(res.totals.multishot, 2) },
    damageByType: res.perType.map(x => ({ type: x.type, perPelletVsHealth: r(x.vsHealth), perPelletVsShield: r(x.vsShield) })),
    notIncluded: i.melee ? ["combo counter and combo multipliers", "stance combos, heavy attacks, slam and finisher damage", "status effects and damage over time", "headshots and weak points", "conditional mods", "armor stripping, shield gating, Overguard", "range, follow through and blocking", "arcanes and Rivens"] : ["status effects and damage over time", "headshots and weak points", "conditional mods", "armor stripping, shield gating, Overguard", "alternate fire modes, area damage", "arcanes and Rivens"],
    ...(i.factionMods?.length ? { factionMods: i.factionMods.map(x => ({ mod: x.line, appliedToThisEnemy: x.applied })) } : {}),
    modLinesNotCounted: i.ignoredMods.slice(0, 12),
  };
}
