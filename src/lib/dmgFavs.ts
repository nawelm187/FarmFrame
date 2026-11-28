import { GROUPS, type GroupId } from "./enemyScaling";
/** Enemy setups saved for the damage test (enemy or own values, scaling group, levels, Eximus). Stored only on this device. */
export interface Fav { id: string; name: string; enemy: string; group: GroupId; baseLevel: number; level: number; eximus: boolean; own: { h: number; s: number; a: number } }
export const FAV_KEY = "ff.dmgfav", MAX_FAVS = 12;
const ok = (n: unknown, min: number, max: number): n is number => typeof n === "number" && Number.isFinite(n) && n >= min && n <= max;
/** Keeps only entries that are fully valid, so a damaged or hand-edited value can never reach the calculation. */
export function cleanFavs(v: unknown): Fav[] {
  if (!Array.isArray(v)) return [];
  const ids = new Set(GROUPS.map(g => g.id as string)), out: Fav[] = [];
  for (const x of v as Record<string, unknown>[]) {
    if (!x || typeof x !== "object") continue; const o = x.own as Record<string, unknown> | undefined;
    if (typeof x.id !== "string" || typeof x.name !== "string" || !x.name.trim() || x.name.length > 60 || typeof x.enemy !== "string" || x.enemy.length > 80 || typeof x.group !== "string" || !ids.has(x.group)) continue;
    if (!ok(x.baseLevel, 1, 9999) || !ok(x.level, 1, 9999) || typeof x.eximus !== "boolean" || !o || !ok(o.h, 0, 1e9) || !ok(o.s, 0, 1e9) || !ok(o.a, 0, 1e9)) continue;
    out.push({ id: x.id, name: x.name.trim(), enemy: x.enemy, group: x.group as GroupId, baseLevel: x.baseLevel, level: x.level, eximus: x.eximus, own: { h: o.h, s: o.s, a: o.a } });
  }
  return out.slice(0, MAX_FAVS);
}
export const readFavs = (): Fav[] => { try { return cleanFavs(JSON.parse(localStorage.getItem(FAV_KEY) || "[]")); } catch { return []; } };
export const writeFavs = (a: Fav[]) => { try { localStorage.setItem(FAV_KEY, JSON.stringify(a.slice(0, MAX_FAVS))); } catch { /* storage unavailable */ } };
/** Adds a setup; the same name replaces the old one. Returns null when the list is full and the name is new. */
export function addFav(list: Fav[], f: Omit<Fav, "id">): Fav[] | null {
  const name = f.name.trim().slice(0, 60); if (!name) return null;
  const i = list.findIndex(x => x.name.toLowerCase() === name.toLowerCase());
  if (i < 0 && list.length >= MAX_FAVS) return null;
  const item = { ...f, name, id: i >= 0 ? list[i].id : Date.now().toString(36) + Math.random().toString(36).slice(2, 5) };
  return i >= 0 ? list.map((x, j) => (j === i ? item : x)) : [...list, item];
}
