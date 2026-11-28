/** What is sent when a person taps "send this error": the page and the error message, cleaned of anything that looks personal. No stack, no storage, no account. */
export const ERROR_CATEGORY = "App error";
const clean = (s: string) => s.replace(/https?:\/\/[^\s)"']+/gi, "[link]").replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "[email]").replace(/\s+/g, " ").trim();
export function errorReport(err: { name?: unknown; message?: unknown }, page: string): { category: string; page: string; note: string } {
  const name = typeof err.name === "string" ? err.name : "Error", msg = typeof err.message === "string" ? err.message : "";
  return { category: ERROR_CATEGORY, page: page.replace(/[?#].*$/, "").slice(0, 200) || "/", note: clean(`${name}: ${msg}`).slice(0, 300) };
}
/** Sends it with the same insert as a data report. Returns "sent", "wait" (the daily limit) or "err". */
export async function sendErrorReport(err: Error, page: string): Promise<"sent" | "wait" | "err"> {
  const { allowed, noteSent } = await import("./reportLimit"); if (!allowed()) return "wait";
  try { const { supabase } = await import("./supabase"); const { error } = await supabase.from("data_reports").insert(errorReport(err, page)); if (error) return "err"; noteSent(); return "sent"; } catch { return "err"; }
}
