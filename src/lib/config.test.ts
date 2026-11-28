import { describe, expect, it } from "vitest";
import { safeHttps } from "./config";
describe("safeHttps", () => {
  it("accepts a plain https address and gives it back normalized", () => { expect(safeHttps("https://discord.gg/abc123")).toBe("https://discord.gg/abc123"); expect(safeHttps("  https://t.me/farmframe ")).toBe("https://t.me/farmframe"); });
  it("refuses everything else: other schemes, credentials, no dot, empty, not a string", () => { for (const bad of ["http://discord.gg/x", "javascript:alert(1)", "data:text/html,hi", "https://user:pw@x.com/", "https://localhost/", "", "not a url", undefined, 5, null]) expect(safeHttps(bad)).toBe(""); });
});
