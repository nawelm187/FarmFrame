import { describe, expect, it } from "vitest";
import { errorReport } from "./reportError";
describe("errorReport", () => {
  it("keeps the error name and message and the page without its query or hash", () => { expect(errorReport({ name: "TypeError", message: "x is undefined" }, "/build/abc?import=FF1.zzz#top")).toEqual({ category: "App error", page: "/build/abc", note: "TypeError: x is undefined" }); });
  it("removes links and emails from the message and squeezes the spaces", () => {
    const r = errorReport({ name: "Error", message: "failed to fetch https://x.supabase.co/rest/v1/user_state?id=7 for  me@example.com\n now" }, "/profile"); expect(r.note).toBe("Error: failed to fetch [link] for [email] now"); expect(r.note).not.toMatch(/supabase|example/);
  });
  it("cuts long messages and long pages, and copes with odd errors", () => {
    expect(errorReport({ name: "E", message: "m".repeat(900) }, "/" + "p".repeat(500)).note.length).toBe(300); expect(errorReport({ name: "E", message: "m" }, "/" + "p".repeat(500)).page.length).toBe(200);
    expect(errorReport({}, "")).toEqual({ category: "App error", page: "/", note: "Error:" }); expect(errorReport({ name: 5, message: { a: 1 } }, "/x").note).toBe("Error:");
  });
});
