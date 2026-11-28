import { runTest, targetFrom, type ModBonus, type Weapon } from "./damage";
import { scaleEnemy, type GroupId } from "./enemyScaling";
/** Time to kill against the same enemy at many levels, for the chart in the damage test and the build comparison. Same rules as the damage test (estimate). */
export interface CurveEnemy { group: GroupId; baseHealth: number; baseShield: number; baseArmor: number; baseLevel: number; eximus: boolean; layers: Parameters<typeof targetFrom>[1] }
export interface CurvePoint { level: number; ttk: number | null }
/** About 30 levels from 1 to `max`, always including 1 and `max`. */
export function curveLevels(max: number): number[] {
  const top = Math.min(9999, Math.max(2, Math.floor(max))), step = Math.max(1, Math.ceil(top / 30)), out: number[] = [1];
  for (let l = step; l < top; l += step) if (l > 1) out.push(l);
  out.push(top); return out;
}
export function ttkCurve(w: Weapon, bonus: ModBonus, en: CurveEnemy, levels: number[]): CurvePoint[] {
  return levels.map(level => {
    const sc = scaleEnemy({ group: en.group, baseHealth: en.baseHealth, baseShield: en.baseShield, baseArmor: en.baseArmor, baseLevel: en.baseLevel, level, eximus: en.eximus });
    return { level, ttk: runTest(w, bonus, targetFrom({ health: sc.health, shield: sc.shield, armor: sc.armor }, en.layers)).ttk };
  });
}
/** A round maximum for the vertical axis: 1, 2, 5 times a power of ten. */
export function niceMax(v: number): number {
  if (!(v > 0) || !Number.isFinite(v)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
}
