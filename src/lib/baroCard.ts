import type { CardModel, CardRow } from "./cardImage";
export interface BaroItem { name: string; ducats?: number; credits?: number; needed: boolean }
export interface BaroCardInput { title: string; location: string; leaves: string; items: BaroItem[]; max?: number; labels: { sub: (d: number, c: number) => string; more: (n: number) => string; footer: string; stock: string } }
/** Baro Ki'Teer's visit as a card: where, until when, and his stock (what you still need first, as the page already sorts it). Prices are shown only when the data has both. */
export function baroCard(i: BaroCardInput): CardModel {
  const max = i.max ?? 16, shown = i.items.slice(0, max), rows: CardRow[] = shown.map(x => ({ text: x.name, tone: x.needed ? "accent" : "muted", ...(x.ducats != null && x.credits != null ? { sub: i.labels.sub(x.ducats, x.credits) } : {}) }));
  if (i.items.length > shown.length) rows.push({ text: i.labels.more(i.items.length - shown.length), tone: "muted" });
  return { title: i.title, subtitle: i.location, meta: [i.leaves], sections: [{ heading: i.labels.stock, rows }], footer: i.labels.footer };
}
