import { describe, expect, it } from "vitest";
import { NEWS, newerThan } from "./news";
describe("news", () => {
  it("is newest first with no repeated version and at least one line each", () => { const vs = NEWS.map(n => n.v); expect(new Set(vs).size).toBe(vs.length); for (let i = 1; i < NEWS.length; i++) expect(newerThan(NEWS[i].v, NEWS[i - 1].v)).toBe(true); expect(NEWS.every(n => n.lines.length > 0)).toBe(true); });
  it("compares versions by number, not by text", () => { expect(newerThan("0.99", "0.130")).toBe(true); expect(newerThan("0.130", "0.130")).toBe(false); expect(newerThan("0.130", "0.129")).toBe(false); expect(newerThan(null, "0.130")).toBe(false); });
});
