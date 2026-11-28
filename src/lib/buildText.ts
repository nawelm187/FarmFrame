import { SPECIALS, specialSlot, type Build, type SpecialKey } from "./build";
import type { CardModel, CardRow, Tone } from "./cardImage";
/** The words the text needs, already in the chosen language (the build editor passes translated strings). */
export interface TextLabels { kind: string; capacity: string; forma: string; rank: (n: number) => string; special: Record<SpecialKey, string>; arcanes: string; footer: string }
export interface TextInput { build: Build; itemName: string | undefined; modName: (slug: string) => string; note?: (slug: string) => string; tone?: (slug: string) => Tone; used: number; capacity: number; forma: number; labels: TextLabels }
interface Entry { slug: string; name: string; rank: number; note: string }
/** What a build says, in order: the title, the numbers, special slots, the filled slots, the arcanes. Mod names come from the data; a slug the data does not know is shown readable instead of hidden. */
function sheet(i: TextInput) {
  const { build: b, labels: L } = i, tidy = (s: string) => s.replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase()), nm = (slug: string) => i.modName(slug) || tidy(slug);
  const entry = (slug: string, rank: number): Entry => ({ slug, name: nm(slug), rank, note: i.note?.(slug) ?? "" });
  const specials: (Entry & { label: SpecialKey })[] = []; for (const k of SPECIALS[b.kind ?? "warframe"]) { const s = specialSlot(b, k); if (s.mod) specials.push({ ...entry(s.mod, s.rank), label: k }); }
  const mods = b.slots.filter(s => s.mod).map(s => entry(s.mod as string, s.rank));
  const arcanes = (b.arcanes ?? []).map(a => a.mod).filter((m): m is string => !!m).map(nm);
  return { title: b.name.trim() || i.itemName || L.kind, item: i.itemName ? `${L.kind}: ${i.itemName}` : L.kind, stats: `${L.capacity}: ${i.used}/${i.capacity} · ${L.forma}: ${i.forma}`, specials, mods, arcanes };
}
/** A build as plain text with light Markdown (bold title), ready to paste in Discord or a chat. Only filled slots appear. */
export function buildText(i: TextInput): string {
  const s = sheet(i), L = i.labels, line = (e: Entry) => `${e.name} (${L.rank(e.rank)})${e.note ? ` [${e.note}]` : ""}`, out: string[] = [];
  out.push(`**${s.title}** · ${s.item}`); out.push(s.stats);
  for (const e of s.specials) out.push(`${L.special[e.label]}: ${line(e)}`);
  s.mods.forEach((e, n) => out.push(`${n + 1}. ${line(e)}`));
  if (s.arcanes.length) out.push(`${L.arcanes}: ${s.arcanes.join(", ")}`);
  out.push(`_${L.footer}_`); return out.join("\n");
}
/** The same build as a card for an image: title and item, the numbers, then one row per mod (colored by quality), the typed lines of a Riven as a second line, and the arcanes. */
export function buildCard(i: TextInput): CardModel {
  const s = sheet(i), L = i.labels, row = (e: Entry, label?: string): CardRow => ({ text: label ? `${label}: ${e.name}` : e.name, right: L.rank(e.rank), tone: i.tone?.(e.slug) ?? "muted", ...(e.note ? { sub: e.note } : {}) });
  const rows: CardRow[] = [...s.specials.map(e => row(e, L.special[e.label])), ...s.mods.map(e => row(e))];
  const sections: CardModel["sections"] = [{ rows }]; if (s.arcanes.length) sections.push({ heading: L.arcanes, rows: s.arcanes.map(a => ({ text: a, tone: "accent" as Tone })) });
  return { title: s.title, subtitle: s.item, meta: [s.stats], sections, footer: L.footer };
}
