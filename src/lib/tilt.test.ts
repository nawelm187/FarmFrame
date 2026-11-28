import { describe, expect, it } from "vitest";
import { tiltFrom } from "./tilt";
describe("tiltFrom", () => {
  it("is flat in the middle and leans toward the pointer at the edges", () => {
    expect(tiltFrom(50, 50, 100, 100)).toEqual({ rx: 0, ry: 0, gx: 50, gy: 50 });
    const tl = tiltFrom(0, 0, 100, 100, 10), br = tiltFrom(100, 100, 100, 100, 10); expect(tl.rx).toBe(10); expect(tl.ry).toBe(-10); expect(br.rx).toBe(-10); expect(br.ry).toBe(10);
  });
  it("never goes past the maximum, even with the pointer outside the card", () => { const t = tiltFrom(-500, 900, 100, 100, 9); expect(Math.abs(t.rx)).toBeLessThanOrEqual(9); expect(Math.abs(t.ry)).toBeLessThanOrEqual(9); expect(t.gx).toBe(0); expect(t.gy).toBe(100); });
  it("stays flat for a card without size or a broken pointer position", () => { const flat = { rx: 0, ry: 0, gx: 50, gy: 50 }; expect(tiltFrom(1, 1, 0, 0)).toEqual(flat); expect(tiltFrom(NaN, 1, 10, 10)).toEqual(flat); });
});
