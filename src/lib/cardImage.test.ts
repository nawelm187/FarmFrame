import { describe, expect, it } from "vitest";
import { cardHeight, fitText, rarityTone, type CardModel } from "./cardImage";
const base: CardModel = { title: "T", subtitle: "S", meta: [], sections: [], footer: "F" };
describe("cardHeight", () => {
  it("grows with each meta line, heading and row, and a row with a second line is taller", () => {
    const h0 = cardHeight(base), h1 = cardHeight({ ...base, meta: ["a"] }), h2 = cardHeight({ ...base, sections: [{ rows: [{ text: "x" }] }] }), h3 = cardHeight({ ...base, sections: [{ heading: "H", rows: [{ text: "x" }] }] }), h4 = cardHeight({ ...base, sections: [{ rows: [{ text: "x", sub: "y" }] }] });
    expect(h1).toBeGreaterThan(h0); expect(h2).toBeGreaterThan(h0); expect(h3).toBeGreaterThan(h2); expect(h4).toBeGreaterThan(h2);
  });
  it("is a whole number and stays reasonable for a full build or stock (about 25 rows)", () => { const rows = Array.from({ length: 25 }, (_, i) => ({ text: "m" + i })); const h = cardHeight({ ...base, meta: ["a", "b"], sections: [{ heading: "x", rows }] }); expect(Number.isInteger(h)).toBe(true); expect(h).toBeLessThan(2400); });
});
describe("fitText", () => {
  const m = (s: string) => s.length * 10;
  it("keeps what fits and cuts the rest with an ellipsis that fits", () => { expect(fitText(m, "short", 100)).toBe("short"); const t = fitText(m, "a very long mod name indeed", 100); expect(t.endsWith("\u2026")).toBe(true); expect(m(t)).toBeLessThanOrEqual(100); expect(t.length).toBeLessThan("a very long mod name indeed".length); });
  it("never returns an empty text, even when nothing fits", () => { expect(fitText(m, "abc", 5)).toBe("\u2026"); expect(fitText(m, "", 5)).toBe(""); });
});
describe("rarityTone", () => { it("maps the known qualities, ignoring case, and everything else to muted", () => { expect(rarityTone("Rare")).toBe("rare"); expect(rarityTone("LEGENDARY")).toBe("legendary"); expect(rarityTone("Riven")).toBe("riven"); expect(rarityTone("Amalgam")).toBe("muted"); expect(rarityTone(null)).toBe("muted"); expect(rarityTone(undefined)).toBe("muted"); }); });
