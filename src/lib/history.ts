/** Undo and redo for one thing being edited (a build), kept in memory only. Typing in a text field is one step, not one per letter. */
export interface Hist<T> { past: T[]; future: T[]; at: number; key: string }
export const MAX_STEPS = 40, COALESCE_MS = 1500;
export const emptyHist = <T,>(): Hist<T> => ({ past: [], future: [], at: 0, key: "" });
/** Called with the value as it was just BEFORE a change. A change with the same non-empty `key` as the last one, within COALESCE_MS, joins that step instead of adding one. */
export function record<T>(h: Hist<T>, before: T, now: number, key = ""): Hist<T> {
  if (key && key === h.key && now - h.at < COALESCE_MS && h.past.length) return { ...h, at: now, future: [] };
  return { past: [...h.past, before].slice(-MAX_STEPS), future: [], at: now, key };
}
export function undo<T>(h: Hist<T>, current: T): { h: Hist<T>; value: T } | null {
  if (!h.past.length) return null; const value = h.past[h.past.length - 1];
  return { value, h: { past: h.past.slice(0, -1), future: [current, ...h.future].slice(0, MAX_STEPS), at: 0, key: "" } };
}
export function redo<T>(h: Hist<T>, current: T): { h: Hist<T>; value: T } | null {
  if (!h.future.length) return null; const value = h.future[0];
  return { value, h: { past: [...h.past, current].slice(-MAX_STEPS), future: h.future.slice(1), at: 0, key: "" } };
}
