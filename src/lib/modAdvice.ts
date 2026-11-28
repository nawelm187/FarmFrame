import { classFits, modFits, type Kind } from "./build";
import type { Entity } from "./catalog";
/** "Mods for Rhino": the mods made for that Warframe, plus the general Warframe mods grouped by what they raise. A grouping, not a ranking: what is best depends on the build. */
export const GROUPS: [string, RegExp][] = [["health", /\bhealth\b/], ["shields", /\bshields?\b/], ["armor", /\barmor\b/], ["energy", /\benergy\b/], ["efficiency", /ability efficiency/], ["strength", /ability strength/], ["duration", /ability duration/], ["range", /ability range/], ["speed", /sprint speed|movement speed/]];
export const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
export const baseName = (n: string) => n.replace(/\s+prime$/i, "").trim();
const RANK: Record<string, number> = { legendary: 0, rare: 1, uncommon: 2, common: 3 };
const byTier = (a: Entity, b: Entity) => (RANK[a.rarity.toLowerCase()] ?? 9) - (RANK[b.rarity.toLowerCase()] ?? 9) || a.name.localeCompare(b.name);
/** What a mod does at its highest rank, as text. */
export const maxText = (m: Entity) => (m.levelStats?.length ? m.levelStats[m.levelStats.length - 1].join(" ") : m.description ?? "").toLowerCase();
/** The Warframe a typed name points at: exact name, then the name without "Prime", then a name that starts with the words typed. */
export function findFrame(subject: string, frames: Entity[]): Entity | null {
  const q = norm(subject); if (q.length < 2) return null;
  return frames.find(f => norm(f.name) === q) ?? frames.find(f => norm(baseName(f.name)) === q) ?? frames.find(f => norm(f.name).startsWith(q + " ")) ?? null;
}
export function modsForFrame(frameName: string, mods: Entity[], frameNames: Set<string>, limit = 4): { exclusive: Entity[]; groups: { key: string; mods: Entity[] }[] } {
  const base = norm(baseName(frameName)), fits = mods.filter(m => modFits("warframe", m));
  // Generic = made for no Warframe in particular: its compatibility is not the name of any Warframe.
  const exclusive = fits.filter(m => norm(m.compat) === base).sort(byTier), generic = fits.filter(m => !frameNames.has(norm(m.compat)));
  return { exclusive, groups: GROUPS.map(([key, re]) => ({ key, mods: generic.filter(m => re.test(maxText(m))).sort(byTier).slice(0, limit) })).filter(g => g.mods.length) };
}

/** What a weapon mod raises at its highest rank, first match wins so "+60% Critical Damage" is not also "Damage". Elements before plain damage; faction mods ("to Grineer") are left out because they only help against one enemy. */
export const WGROUPS: [string, RegExp][] = [["critChance", /critical chance/], ["critDamage", /critical damage|critical multiplier/], ["status", /status chance/], ["multishot", /multishot/], ["fireRate", /fire rate|attack speed/], ["magazine", /magazine/], ["reload", /reload speed/], ["elements", /\b(heat|cold|toxin|toxic|electricity|electric)\b/], ["damage", /^[^a-z]*[+-]?\d+(\.\d+)?%? (damage|impact|puncture|slash)\b(?! to\b| against\b| vs\b)|\bbase damage\b/]];
const WKINDS: Kind[] = ["primary", "secondary", "melee"];
/** The kind a weapon entity belongs to, read from its category; null when it is not a primary, secondary or melee weapon. */
export const weaponKind = (w: Entity): Kind | null => { const c = w.category.toLowerCase() as Kind; return WKINDS.includes(c) ? c : null; };
/** The weapon a typed name points at, same rules as findFrame. */
export const findWeapon = (subject: string, weapons: Entity[]): Entity | null => findFrame(subject, weapons.filter(w => weaponKind(w)));
/** "Mods for Soma": the mods made for that weapon, plus the general mods for its class grouped by what they raise. A grouping, not a ranking. */
export function modsForWeapon(weapon: Entity, mods: Entity[], weaponNames: Set<string>, limit = 4): { exclusive: Entity[]; groups: { key: string; mods: Entity[] }[] } {
  const kind = weaponKind(weapon); if (!kind) return { exclusive: [], groups: [] };
  const base = norm(baseName(weapon.name)), fits = mods.filter(m => modFits(kind, m) && !/\b(stance|aura|riven)\b/i.test(`${m.type} ${m.compat}`));
  // Made for this weapon: its compatibility is the weapon's own name. General: not any weapon's name, and its class matches this weapon.
  const exclusive = fits.filter(m => norm(m.compat) === base).sort(byTier), generic = fits.filter(m => !weaponNames.has(norm(m.compat)) && (!m.compat || classFits(weapon.type, m.compat, kind)));
  const take = (m: Entity) => WGROUPS.find(([, re]) => re.test(maxText(m)))?.[0];
  return { exclusive, groups: WGROUPS.map(([key]) => ({ key, mods: generic.filter(m => take(m) === key).sort(byTier).slice(0, limit) })).filter(g => g.mods.length) };
}
