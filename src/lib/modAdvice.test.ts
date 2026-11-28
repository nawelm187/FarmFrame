import { describe, expect, it } from "vitest";
import { findFrame, findWeapon, modsForFrame, modsForWeapon, weaponKind } from "./modAdvice";
import type { Entity } from "./catalog";
const e = (name: string, o: Partial<Entity> = {}) => ({ name, slug: name.toLowerCase().replace(/\W+/g, "-"), type: "Warframe Mod", compat: "WARFRAME", rarity: "Common", levelStats: [["+10% Health"]], description: "", baseDrain: 4, maxRank: 5, ...o }) as Entity;
const frames = ["Rhino", "Rhino Prime", "Ash", "Ash Prime", "Atlas"].map(n => e(n, { type: "Warframe", compat: "" }));
describe("findFrame", () => {
  it("finds a Warframe by name, without Prime, or by the start of the name", () => {
    expect(findFrame("rhino", frames)?.name).toBe("Rhino"); expect(findFrame("Rhino Prime", frames)?.name).toBe("Rhino Prime"); expect(findFrame("atl", frames)).toBeNull(); expect(findFrame("", frames)).toBeNull(); expect(findFrame("zzz", frames)).toBeNull();
  });
  it("a Prime name falls back to the base frame when only that exists", () => { expect(findFrame("atlas prime", frames)).toBeNull(); expect(findFrame("ash", frames)?.name).toBe("Ash"); });
});
describe("modsForFrame", () => {
  const names = new Set(["rhino", "ash", "atlas"]);
  const mods = [e("Vitality", { rarity: "Rare" }), e("Steel Fiber", { levelStats: [["+10% Armor"]] }), e("Intensify", { rarity: "Rare", levelStats: [["+30% Ability Strength"]] }), e("Iron Shrapnel", { compat: "Rhino", rarity: "Rare" }), e("Smoke Shadow", { compat: "Ash" }),
    e("Serration", { type: "Primary Mod", compat: "Rifle" }), e("Steel Charge", { type: "Aura Mod", compat: "AURA" }), e("Flow", { levelStats: [["+50% Energy Max"]], rarity: "Legendary" }), e("Odd", { levelStats: [["nothing useful"]] })];
  it("puts the mods made for that Warframe apart from the general ones, and never mixes in another Warframe's", () => {
    const r = modsForFrame("Rhino Prime", mods, names); expect(r.exclusive.map(m => m.name)).toEqual(["Iron Shrapnel"]);
    const all = r.groups.flatMap(g => g.mods.map(m => m.name)); expect(all).not.toContain("Smoke Shadow"); expect(all).not.toContain("Iron Shrapnel");
  });
  it("leaves out weapon and aura mods and groups the rest by effect, best quality first, with a limit", () => {
    const r = modsForFrame("Rhino", mods, names, 1), g = Object.fromEntries(r.groups.map(x => [x.key, x.mods.map(m => m.name)]));
    expect(g.health).toEqual(["Vitality"]); expect(g.armor).toEqual(["Steel Fiber"]); expect(g.strength).toEqual(["Intensify"]); expect(g.energy).toEqual(["Flow"]);
    expect(Object.values(g).flat()).not.toContain("Serration"); expect(Object.values(g).flat()).not.toContain("Steel Charge"); expect(Object.values(g).flat()).not.toContain("Odd");
  });
  it("gives empty groups when nothing matches", () => { expect(modsForFrame("Rhino", [], names)).toEqual({ exclusive: [], groups: [] }); });
});

describe("modsForWeapon", () => {
  const w = (name: string, type: string, category: string) => e(name, { type, category, compat: "" });
  const weapons = [w("Soma Prime", "Assault Rifle", "Primary"), w("Soma", "Assault Rifle", "Primary"), w("Braton", "Assault Rifle", "Primary"), w("Lex", "Pistol", "Secondary"), w("Dark Sword", "Sword", "Melee"), w("Rhino Skin", "Skin", "Cosmetic")];
  const names = new Set(["soma", "braton", "lex", "dark sword"]);
  const m = (name: string, fx: string, o: Partial<Entity> = {}) => e(name, { type: "Primary Mod", compat: "Rifle", levelStats: [[fx]], ...o });
  const mods = [m("Serration", "+165% Damage", { rarity: "Rare" }), m("Point Strike", "+150% Critical Chance"), m("Vital Sense", "+120% Critical Damage", { rarity: "Rare" }), m("Stormbringer", "+90% Electricity"), m("Split Chamber", "+90% Multishot", { rarity: "Rare" }),
    m("Speed Trigger", "+60% Fire Rate"), m("Rifle Ammo Mutation", "+90% Ammo Maximum"), m("Hornet Strike", "+220% Damage", { type: "Secondary Mod", compat: "Pistol" }), m("Soma Mod", "+30% Critical Chance", { compat: "Soma", rarity: "Legendary" }), m("Braton Mod", "+30% Status Chance", { compat: "Braton" }),
    m("Rhino Mod", "+10% Health", { type: "Warframe Mod", compat: "Rhino" }), m("Any Rifle Reload", "+50% Reload Speed", { compat: "Any" }), m("Faction Bane", "+30% Damage to Grineer", { rarity: "Rare" }), m("Crit Stance", "+10% Critical Chance", { type: "Stance Mod", compat: "Melee" }), m("Primed Chamber", "+55% Critical Damage when Ads", { rarity: "Legendary" })];
  it("reads the kind of a weapon and ignores anything else", () => { expect(weaponKind(weapons[0])).toBe("primary"); expect(weaponKind(weapons[3])).toBe("secondary"); expect(weaponKind(weapons[4])).toBe("melee"); expect(weaponKind(weapons[5])).toBeNull(); });
  it("finds a weapon by name, without Prime, and never a non-weapon", () => { expect(findWeapon("soma prime", weapons)?.name).toBe("Soma Prime"); expect(findWeapon("braton", weapons)?.name).toBe("Braton"); expect(findWeapon("rhino skin", weapons)).toBeNull(); expect(findWeapon("zzz", weapons)).toBeNull(); });
  it("puts the mods made for that weapon apart and never mixes in another weapon's, a Warframe's, a pistol's or a stance", () => {
    const r = modsForWeapon(weapons[0], mods, names), ex = r.exclusive.map(x => x.name), all = r.groups.flatMap(g => g.mods.map(x => x.name));
    expect(ex).toEqual(["Soma Mod"]); for (const bad of ["Braton Mod", "Rhino Mod", "Hornet Strike", "Crit Stance", "Soma Mod"]) expect(all).not.toContain(bad);
  });
  it("groups the general mods by what they raise, once each, best quality first", () => {
    const g = Object.fromEntries(modsForWeapon(weapons[0], mods, names).groups.map(x => [x.key, x.mods.map(y => y.name)]));
    expect(g.damage).toEqual(["Serration"]); expect(g.critChance).toEqual(["Point Strike"]); expect(g.critDamage).toEqual(["Primed Chamber", "Vital Sense"]); expect(g.elements).toEqual(["Stormbringer"]);
    expect(g.multishot).toEqual(["Split Chamber"]); expect(g.fireRate).toEqual(["Speed Trigger"]); expect(g.reload).toEqual(["Any Rifle Reload"]);
    const flat = Object.values(g).flat(); expect(new Set(flat).size).toBe(flat.length); expect(flat).not.toContain("Faction Bane"); expect(flat).not.toContain("Rifle Ammo Mutation");
  });
  it("respects the limit, and gives nothing for a pistol when only rifle mods exist", () => {
    expect(modsForWeapon(weapons[0], mods, names, 1).groups.find(x => x.key === "critDamage")?.mods).toHaveLength(1);
    const p = modsForWeapon(weapons[3], mods, names), flat = p.groups.flatMap(x => x.mods.map(y => y.name)); expect([...flat].sort()).toEqual(["Any Rifle Reload", "Hornet Strike"]); expect(flat).not.toContain("Serration");
  });
  it("gives empty groups for a non-weapon or no mods", () => { expect(modsForWeapon(weapons[5], mods, names)).toEqual({ exclusive: [], groups: [] }); expect(modsForWeapon(weapons[0], [], names)).toEqual({ exclusive: [], groups: [] }); });
});
