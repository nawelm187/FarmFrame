import { describe, expect, it } from "vitest";
import { baroCard, type BaroItem } from "./baroCard";
import { cardHeight } from "./cardImage";
const labels = { sub: (d: number, c: number) => `${d} ducats · ${c} credits`, more: (n: number) => `+${n} more`, footer: "FarmFrame", stock: "Stock" };
const items: BaroItem[] = [{ name: "Primed Flow", ducats: 350, credits: 175000, needed: true }, { name: "Mystery", needed: false }, { name: "Half", ducats: 10, needed: false }];
describe("baroCard", () => {
  it("puts where and until when in the header and shows prices only when both are known", () => {
    const c = baroCard({ title: "Baro Ki'Teer", location: "Kronia Relay (Saturn)", leaves: "Leaves: Fri", items, labels });
    expect(c.subtitle).toBe("Kronia Relay (Saturn)"); expect(c.meta).toEqual(["Leaves: Fri"]);
    expect(c.sections[0].rows).toEqual([{ text: "Primed Flow", tone: "accent", sub: "350 ducats · 175000 credits" }, { text: "Mystery", tone: "muted" }, { text: "Half", tone: "muted" }]);
  });
  it("cuts a long stock and says how many are left out, keeping the card a sensible size", () => {
    const many: BaroItem[] = Array.from({ length: 40 }, (_, k) => ({ name: "i" + k, ducats: 1, credits: 2, needed: false }));
    const c = baroCard({ title: "B", location: "L", leaves: "x", items: many, labels }); expect(c.sections[0].rows).toHaveLength(17); expect(c.sections[0].rows[16].text).toBe("+24 more"); expect(cardHeight(c)).toBeLessThan(2400);
    expect(baroCard({ title: "B", location: "L", leaves: "x", items: many.slice(0, 16), labels }).sections[0].rows).toHaveLength(16);
  });
});
