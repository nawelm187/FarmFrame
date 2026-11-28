/** Tilt of a card toward the pointer: where the pointer is inside the card decides the angles (at most `max` degrees) and where the soft glare sits. Pure, so it can be tested. */
export interface Tilt { rx: number; ry: number; gx: number; gy: number }
export function tiltFrom(x: number, y: number, w: number, h: number, max = 9): Tilt {
  if (!(w > 0) || !(h > 0) || !Number.isFinite(x) || !Number.isFinite(y)) return { rx: 0, ry: 0, gx: 50, gy: 50 };
  const nx = Math.min(1, Math.max(0, x / w)), ny = Math.min(1, Math.max(0, y / h)), r = (v: number) => +v.toFixed(2);
  return { rx: r((0.5 - ny) * 2 * max), ry: r((nx - 0.5) * 2 * max), gx: r(nx * 100), gy: r(ny * 100) };
}
