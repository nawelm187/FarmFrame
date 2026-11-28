/** Rows of the build comparison: which side is better, never by guessing (equal or missing values highlight nothing). */
export type Better = "high" | "low" | "none";
export interface Row { key: string; a: number | null; b: number | null; better: Better }
/** "a", "b" or null (tie, missing, or not comparable). */
export function winner(r: { a: number | null; b: number | null; better: Better }): "a" | "b" | null {
  if (r.better === "none" || r.a === null || r.b === null || !Number.isFinite(r.a) || !Number.isFinite(r.b)) return null;
  const eps = 1e-9 * Math.max(1, Math.abs(r.a), Math.abs(r.b)); if (Math.abs(r.a - r.b) <= eps) return null;
  return (r.a > r.b) === (r.better === "high") ? "a" : "b";
}
/** Union of the mod totals of two builds, in the order of the first build then the second, with 0 for a stat one side does not have. */
export function mergeStats<T extends { key: string; pct: number }>(a: T[], b: T[]): { key: string; a: number; b: number }[] {
  const keys = [...a.map(x => x.key), ...b.map(x => x.key)].filter((k, i, l) => l.indexOf(k) === i), pa = new Map(a.map(x => [x.key, x.pct])), pb = new Map(b.map(x => [x.key, x.pct]));
  return keys.map(key => ({ key, a: pa.get(key) ?? 0, b: pb.get(key) ?? 0 }));
}
