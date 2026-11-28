import { describe, expect, it } from "vitest";
import { mergeStats, winner } from "./buildCompare";
describe("winner", () => {
  it("picks the higher or lower value by the row's direction", () => { expect(winner({ a: 5, b: 3, better: "high" })).toBe("a"); expect(winner({ a: 5, b: 3, better: "low" })).toBe("b"); expect(winner({ a: 1, b: 2, better: "low" })).toBe("a"); });
  it("highlights nothing for ties, missing values, NaN or rows without a direction", () => { expect(winner({ a: 2, b: 2, better: "high" })).toBeNull(); expect(winner({ a: null, b: 2, better: "high" })).toBeNull(); expect(winner({ a: NaN, b: 2, better: "high" })).toBeNull(); expect(winner({ a: 9, b: 1, better: "none" })).toBeNull(); expect(winner({ a: 0.1 + 0.2, b: 0.3, better: "high" })).toBeNull(); });
});
describe("mergeStats", () => { it("joins both lists with 0 for what one side lacks, keeping order", () => { expect(mergeStats([{ key: "health", pct: 10 }, { key: "armor", pct: 5 }], [{ key: "armor", pct: 8 }, { key: "energy", pct: 3 }])).toEqual([{ key: "health", a: 10, b: 0 }, { key: "armor", a: 5, b: 8 }, { key: "energy", a: 0, b: 3 }]); expect(mergeStats([], [])).toEqual([]); }); });
