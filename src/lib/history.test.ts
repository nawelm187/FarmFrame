import { describe, expect, it } from "vitest";
import { COALESCE_MS, emptyHist, MAX_STEPS, record, redo, undo } from "./history";
describe("history", () => {
  it("undoes and redoes in order, and a new change clears what could be redone", () => {
    let h = record(emptyHist<number>(), 1, 0); h = record(h, 2, 10); const u = undo(h, 3)!; expect(u.value).toBe(2); const u2 = undo(u.h, 2)!; expect(u2.value).toBe(1); expect(undo(u2.h, 1)).toBeNull();
    const r = redo(u2.h, 1)!; expect(r.value).toBe(2); const r2 = redo(r.h, 2)!; expect(r2.value).toBe(3); expect(redo(r2.h, 3)).toBeNull();
    const fresh = record(u.h, 2, 99); expect(redo(fresh, 2)).toBeNull(); expect(fresh.past).toEqual([1, 2]);
  });
  it("joins quick changes with the same key into one step (typing a name), but not slow ones or other keys", () => {
    let h = record(emptyHist<string>(), "a", 0, "name"); h = record(h, "ab", 100, "name"); h = record(h, "abc", 200, "name"); expect(h.past).toEqual(["a"]);
    h = record(h, "abcd", 200 + COALESCE_MS + 1, "name"); expect(h.past).toEqual(["a", "abcd"]); h = record(h, "x", 3000, ""); expect(h.past).toHaveLength(3);
    const g = record(record(emptyHist<string>(), "a", 0, "name"), "b", 50, "rank"); expect(g.past).toEqual(["a", "b"]);
  });
  it("keeps only the last steps and never mutates what it was given", () => {
    let h = emptyHist<number>(); for (let i = 0; i < MAX_STEPS + 10; i++) h = record(h, i, i * 10000); expect(h.past).toHaveLength(MAX_STEPS); expect(h.past[0]).toBe(10);
    const before = emptyHist<number>(), after = record(before, 1, 0); expect(before.past).toEqual([]); expect(after).not.toBe(before);
  });
});
