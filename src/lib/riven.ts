import { RIVEN_SLUG, type Kind, type Riven } from "./build";
import type { Entity } from "./catalog";
import type { StatKey } from "./calc";
/** A Riven made of the numbers the person typed from the game. Nothing here is looked up or invented: the stats, the drain and the polarity are theirs. It becomes an ordinary mod, so capacity, totals and the damage test treat it like any other. */
export const RIVEN_RANK = 8, MAX_LINES = 4;
/** What a Riven line can raise or lower, each as the "+N% Name" text the calculation already reads. */
export const RIVEN_STATS: { key: string; line: string; stat: StatKey | null }[] = [
  { key: "damage", line: "Damage", stat: "damage" }, { key: "critChance", line: "Critical Chance", stat: "critChance" }, { key: "critDamage", line: "Critical Damage", stat: "critDamage" },
  { key: "multishot", line: "Multishot", stat: "multishot" }, { key: "status", line: "Status Chance", stat: "status" }, { key: "fireRate", line: "Fire Rate", stat: "fireRate" },
  { key: "magazine", line: "Magazine Capacity", stat: "magazine" }, { key: "reload", line: "Reload Speed", stat: "reload" },
  { key: "heat", line: "Heat", stat: null }, { key: "cold", line: "Cold", stat: null }, { key: "electricity", line: "Electricity", stat: null }, { key: "toxin", line: "Toxin", stat: null },
  { key: "impact", line: "Impact", stat: null }, { key: "puncture", line: "Puncture", stat: null }, { key: "slash", line: "Slash", stat: null },
];
export const RIVEN_POLS = ["madurai", "vazarin", "naramon", "zenurik", "unairu", "penjaga"];
const byKey = new Map(RIVEN_STATS.map(x => [x.key, x]));
const fin = (n: unknown, lo: number, hi: number): n is number => typeof n === "number" && Number.isFinite(n) && n >= lo && n <= hi;
/** Reads a stored Riven defensively (it comes from local storage or an imported code): anything out of range is dropped, never repaired by guessing. */
export function cleanRiven(v: unknown): Riven | null {
  if (!v || typeof v !== "object") return null; const r = v as Record<string, unknown>;
  if (typeof r.name !== "string" || r.name.length > 40 || !fin(r.drain, 0, 40) || typeof r.pol !== "string" || !(r.pol === "" || RIVEN_POLS.includes(r.pol)) || !Array.isArray(r.lines)) return null;
  const lines: Riven["lines"] = [];
  for (const l of r.lines.slice(0, MAX_LINES) as Record<string, unknown>[]) { if (!l || typeof l.key !== "string" || !byKey.has(l.key) || !fin(l.pct, -999, 999)) continue; lines.push({ key: l.key, pct: Math.round(l.pct * 10) / 10 }); }
  return { name: r.name.trim().slice(0, 40), drain: Math.round(r.drain), pol: r.pol, lines };
}
const sign = (n: number) => (n > 0 ? "+" : "");
/** The text lines of the Riven in the form the mods use ("+90% Critical Chance"; "Attack Speed" for a melee weapon). */
export const rivenLines = (r: Riven, kind: Kind): string[] => r.lines.map(l => { const d = byKey.get(l.key)!; return `${sign(l.pct)}${l.pct}% ${kind === "melee" && l.key === "fireRate" ? "Attack Speed" : kind === "melee" && l.key === "damage" ? "Melee Damage" : d.line}`; });
/** The Riven as a mod entity. Its drain is the one typed (at rank 8, the way the game shows it): base drain is that minus the rank. */
export function rivenEntity(r: Riven, kind: Kind): Entity {
  return {
    slug: RIVEN_SLUG, name: r.name || "Riven", type: "Riven Mod", description: "", image: null, isPrime: false, vaulted: null, stats: [], facts: [], components: [], tradable: false,
    polarity: r.pol || null, baseDrain: Math.max(0, r.drain - RIVEN_RANK), maxRank: RIVEN_RANK, compat: "Any", rarity: "Riven", slots: null, levelStats: [rivenLines(r, kind)], category: "Mods", raw: { custom: true },
  };
}
/** The mod list with the build's Riven added (when it has a valid one). */
export function withRiven(mods: Entity[], r: unknown, kind: Kind): Entity[] { const c = cleanRiven(r); return c ? [...mods.filter(m => m.slug !== RIVEN_SLUG), rivenEntity(c, kind)] : mods; }
