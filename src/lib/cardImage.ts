/** A shareable card (PNG) drawn on a canvas in the browser: nothing is uploaded, nothing is loaded from other sites, no game art. The model is plain data so the size can be computed and tested without a canvas. */
export type Tone = "muted" | "accent" | "common" | "uncommon" | "rare" | "legendary" | "riven";
export interface CardRow { text: string; sub?: string; tone?: Tone; right?: string }
export interface CardModel { title: string; subtitle: string; meta: string[]; sections: { heading?: string; rows: CardRow[] }[]; footer: string }
export const CARD_W = 1080, PAD = 56;
const HEAD = 150, META_H = 40, SEC_H = 64, ROW_H = 66, ROW_SUB_H = 100, FOOT_H = 96, GAP = 14;
export const TONES: Record<Tone, string> = { muted: "#8FA0AE", accent: "#00D6D6", common: "#B07A4A", uncommon: "#B9C2CC", rare: "#E3C26B", legendary: "#F4F4F4", riven: "#B58CFF" };
/** The color family of a mod quality (the wiki names: Common, Uncommon, Rare, Legendary, plus Riven); anything else is neutral. */
export const rarityTone = (r: string | null | undefined): Tone => { const k = (r ?? "").toLowerCase(); return k === "common" || k === "uncommon" || k === "rare" || k === "legendary" || k === "riven" ? k : "muted"; };
/** Height of the card for a model: header, a line per meta text, each section and row, footer. */
export function cardHeight(m: CardModel): number {
  let h = HEAD + m.meta.length * META_H + GAP;
  for (const s of m.sections) { if (s.heading) h += SEC_H; for (const r of s.rows) h += r.sub ? ROW_SUB_H : ROW_H; h += GAP; }
  return h + FOOT_H;
}
/** The text cut with an ellipsis so it fits `max` pixels as measured by `measure`; never empty for non-empty input, never longer than the input. */
export function fitText(measure: (s: string) => number, text: string, max: number): string {
  if (measure(text) <= max) return text;
  let lo = 0, hi = text.length; while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (measure(text.slice(0, mid).trimEnd() + "\u2026") <= max) lo = mid; else hi = mid - 1; }
  return lo > 0 ? text.slice(0, lo).trimEnd() + "\u2026" : "\u2026";
}
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Noto Sans CJK SC", sans-serif';
/** Draws the model; the canvas must already be CARD_W wide and cardHeight(m) tall. */
export function drawCard(ctx: CanvasRenderingContext2D, m: CardModel): void {
  const W = CARD_W, H = cardHeight(m), fit = (font: string, t: string, max: number) => { ctx.font = font; return fitText(s => ctx.measureText(s).width, t, max); };
  ctx.fillStyle = "#0F1419"; ctx.fillRect(0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, TONES.accent); g.addColorStop(1, "#0F1419"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 8);
  ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
  ctx.fillStyle = "#E6E6E6"; ctx.fillText(fit(`700 62px ${FONT}`, m.title, W - PAD * 2), PAD, 92);
  ctx.fillStyle = TONES.accent; ctx.fillText(fit(`600 32px ${FONT}`, m.subtitle, W - PAD * 2), PAD, 138);
  let y = HEAD + 20; ctx.fillStyle = TONES.muted;
  for (const t of m.meta) { ctx.font = `400 28px ${FONT}`; ctx.fillStyle = TONES.muted; ctx.fillText(fit(`400 28px ${FONT}`, t, W - PAD * 2), PAD, y + 16); y += META_H; }
  y += GAP;
  for (const s of m.sections) {
    if (s.heading) { ctx.fillStyle = TONES.accent; ctx.font = `700 26px ${FONT}`; ctx.fillText(fit(`700 26px ${FONT}`, s.heading.toUpperCase(), W - PAD * 2), PAD, y + 38); ctx.fillStyle = "#26323D"; ctx.fillRect(PAD, y + 50, W - PAD * 2, 2); y += SEC_H; }
    for (const r of s.rows) {
      const h = r.sub ? ROW_SUB_H : ROW_H, color = TONES[r.tone ?? "muted"];
      ctx.fillStyle = "#17202A"; ctx.fillRect(PAD, y, W - PAD * 2, h - 8); ctx.fillStyle = color; ctx.fillRect(PAD, y, 8, h - 8);
      let right = 0; if (r.right) { ctx.font = `600 28px ${FONT}`; right = ctx.measureText(r.right).width + 24; ctx.fillStyle = TONES.muted; ctx.textAlign = "right"; ctx.fillText(r.right, W - PAD - 20, y + (r.sub ? 40 : 40)); ctx.textAlign = "left"; }
      ctx.fillStyle = "#F0F0F0"; ctx.fillText(fit(`600 32px ${FONT}`, r.text, W - PAD * 2 - 52 - right), PAD + 28, y + 40);
      if (r.sub) { ctx.fillStyle = TONES.muted; ctx.fillText(fit(`400 26px ${FONT}`, r.sub, W - PAD * 2 - 52), PAD + 28, y + 76); }
      y += h;
    }
    y += GAP;
  }
  ctx.fillStyle = TONES.muted; ctx.textAlign = "center"; ctx.fillText(fit(`500 26px ${FONT}`, m.footer, W - PAD * 2), W / 2, H - 38); ctx.textAlign = "left";
}
