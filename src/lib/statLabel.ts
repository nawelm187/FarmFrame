import type { StatKey } from "./calc";
import type { Key } from "../i18n";
/** The translated name of each stat the mod totals know (reuses the answer-card keys). */
export const STAT_KEY: Record<StatKey, Key> = { health: "saGHealth", shield: "saGShields", armor: "saGArmor", energy: "saGEnergy", strength: "saGStrength", duration: "saGDuration", efficiency: "saGEfficiency", range: "saGRange", damage: "saGDamage", critChance: "saGCritChance", critDamage: "saGCritDamage", multishot: "saGMultishot", status: "saGStatus", fireRate: "saGFireRate", magazine: "saGMagazine", reload: "saGReload" };
