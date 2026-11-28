import { describe, expect, it } from "vitest";
import { canRegister } from "./pwa";
describe("canRegister", () => {
  it("only in a production build with service worker support, over https or localhost", () => {
    expect(canRegister("https:", "nawelm187.github.io", true, true)).toBe(true); expect(canRegister("http:", "localhost", true, true)).toBe(true); expect(canRegister("http:", "127.0.0.1", true, true)).toBe(true);
    expect(canRegister("http:", "example.com", true, true)).toBe(false); expect(canRegister("https:", "x.io", false, true)).toBe(false); expect(canRegister("https:", "x.io", true, false)).toBe(false);
  });
});
