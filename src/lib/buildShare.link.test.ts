import { describe, expect, it } from "vitest";
import { codeFromParam, decodeBuild, encodeBuild, shareLink } from "./buildShare";
import type { Build } from "./build";
const none = { mod: null, rank: 0 };
const b: Build = { id: "1", kind: "primary", name: "Soma + crit", frame: "soma-prime", reactor: true, slots: [{ mod: "serration", rank: 10 }, none, none, none, none, none, none, none] };
describe("share link", () => {
  it("builds a hash link that survives the characters of a code and gives the same build back", () => {
    const code = encodeBuild(b), link = shareLink("https://x.github.io/FarmFrame/?utm=1#/old", code);
    expect(link.startsWith("https://x.github.io/FarmFrame/?utm=1#/builds?import=")).toBe(true); expect(link.split("#").length).toBe(2);
    const param = new URL(link.split("#")[1].replace("/builds", "http://h/builds"), "http://h").searchParams.get("import");
    expect(codeFromParam(param)).toBe(code); expect(decodeBuild(codeFromParam(param))?.name).toBe("Soma + crit");
  });
  it("ignores anything that is not one of our codes, or is far too long", () => { expect(codeFromParam(null)).toBe(""); expect(codeFromParam("hello")).toBe(""); expect(codeFromParam("FF1." + "a".repeat(6000))).toBe(""); expect(codeFromParam("  FF1.abc ")).toBe("FF1.abc"); });
});
describe("share code with a Riven", () => {
  const riven = { name: "Soma Riven", drain: 14, pol: "madurai", lines: [{ key: "critChance", pct: 90 }] };
  it("carries the Riven's numbers and gives them back", () => { const r = decodeBuild(encodeBuild({ ...b, riven, slots: [{ mod: "custom-riven", rank: 8 }, none, none, none, none, none, none, none] })); expect(r?.riven).toEqual(riven); expect(r?.slots[0].mod).toBe("custom-riven"); });
  it("empties a slot that points to a Riven the code does not carry, and ignores a damaged Riven", () => {
    const bare = decodeBuild(encodeBuild({ ...b, slots: [{ mod: "custom-riven", rank: 8 }, none, none, none, none, none, none, none] })); expect(bare?.riven).toBeUndefined(); expect(bare?.slots[0].mod).toBeNull();
    const bad = decodeBuild(encodeBuild({ ...b, riven: { ...riven, drain: 999 } })); expect(bad?.riven).toBeUndefined();
  });
});
