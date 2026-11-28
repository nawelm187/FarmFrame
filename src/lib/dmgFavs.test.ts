import { describe, expect, it } from "vitest";
import { addFav, cleanFavs, MAX_FAVS, type Fav } from "./dmgFavs";
const f = (name: string, o: Partial<Fav> = {}): Omit<Fav, "id"> => ({ name, enemy: "Grineer Lancer", group: "grineer", baseLevel: 1, level: 60, eximus: false, own: { h: 300, s: 0, a: 0 }, ...o });
describe("dmgFavs", () => {
  it("adds, replaces by name (any case) and refuses a new name when full", () => {
    let l = addFav([], f("Steel Path lancer"))!; expect(l).toHaveLength(1); const id = l[0].id;
    l = addFav(l, f("steel path LANCER", { level: 150 }))!; expect(l).toHaveLength(1); expect(l[0].level).toBe(150); expect(l[0].id).toBe(id);
    let full: Fav[] = []; for (let i = 0; i < MAX_FAVS; i++) full = addFav(full, f("n" + i))!; expect(full).toHaveLength(MAX_FAVS);
    expect(addFav(full, f("one more"))).toBeNull(); expect(addFav(full, f("n3", { level: 9 }))).not.toBeNull(); expect(addFav([], f("   "))).toBeNull();
  });
  it("drops damaged entries instead of letting them reach the calculation", () => {
    const good = { id: "a", name: "ok", enemy: "", group: "corpus", baseLevel: 5, level: 40, eximus: true, own: { h: 1, s: 2, a: 3 } };
    const bad = [null, 5, "x", { ...good, group: "nope" }, { ...good, level: 0 }, { ...good, level: 99999 }, { ...good, level: NaN }, { ...good, name: " " }, { ...good, name: "x".repeat(61) }, { ...good, own: { h: -1, s: 0, a: 0 } }, { ...good, own: null }, { ...good, eximus: "yes" }];
    expect(cleanFavs([...bad, good])).toEqual([good]); expect(cleanFavs("nope")).toEqual([]); expect(cleanFavs({})).toEqual([]);
  });
  it("never returns more than the maximum", () => { const many = Array.from({ length: 40 }, (_, i) => ({ id: "i" + i, name: "n" + i, enemy: "", group: "grineer", baseLevel: 1, level: 2, eximus: false, own: { h: 0, s: 0, a: 0 } })); expect(cleanFavs(many)).toHaveLength(MAX_FAVS); });
});
