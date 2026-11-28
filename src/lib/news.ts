import type { Key } from "../i18n";
/** What changed, in plain words for players (the technical detail stays in CHANGELOG.md). Newest first; each line is a translated key. */
export const NEWS: { v: string; lines: Key[] }[] = [
  { v: "0.130", lines: ["nw130a", "nw130b", "nw130c", "nw130d", "nw130e"] },
  { v: "0.129", lines: ["nw129a", "nw129b"] },
  { v: "0.128", lines: ["nw128a"] },
  { v: "0.124", lines: ["nw124a", "nw124b"] },
];
/** Versions newer than the one last seen, so the page can mark them. A missing or unreadable value marks everything as new only for a first visit (nothing is marked). */
export const newerThan = (seen: string | null, v: string): boolean => { if (!seen) return false; const a = v.split(".").map(Number), b = seen.split(".").map(Number); for (let i = 0; i < Math.max(a.length, b.length); i++) { const x = a[i] ?? 0, y = b[i] ?? 0; if (x !== y) return x > y; } return false; };
