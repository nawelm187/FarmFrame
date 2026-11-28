import { RIVEN_SLUG, type Build, type Riven } from "./lib/build";
import { MAX_LINES, RIVEN_POLS, RIVEN_STATS, cleanRiven } from "./lib/riven";
import { STAT_KEY } from "./lib/statLabel";
import { useT, type Key } from "./i18n";
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const EL: Record<string, Key> = { heat: "rvHeat", cold: "rvCold", electricity: "rvElectricity", toxin: "rvToxin", impact: "rvImpact", puncture: "rvPuncture", slash: "rvSlash" };
/** Lets the person type the stats of their own Riven (from the game). It becomes one ordinary mod you place in a slot: nothing is looked up or guessed. */
export default function RivenEditor({ b, save }: { b: Build; save: (b: Build) => void }) {
  const tr = useT(), r = b.riven ?? null;
  const set = (n: Riven) => save({ ...b, riven: cleanRiven(n) ?? b.riven });
  const remove = () => { const { riven: _gone, ...rest } = b; void _gone; save({ ...rest, slots: b.slots.map(s => (s.mod === RIVEN_SLUG ? { mod: null, rank: 0 } : s)), special: b.special && Object.fromEntries(Object.entries(b.special).map(([k, s]) => [k, s?.mod === RIVEN_SLUG ? { mod: null, rank: 0 } : s])) }); };
  const label = (key: string) => { const d = RIVEN_STATS.find(x => x.key === key)!; return d.stat ? tr(STAT_KEY[d.stat]) : tr(EL[key]); };
  const lines = r?.lines ?? [];
  return (<details className="minicard" open={!!r || undefined} style={{ maxWidth: "44rem", margin: ".6rem 0" }}><summary>{tr("rvTitle")}{r ? ` · ${r.name || "Riven"}` : ""}</summary>
    <p className="muted">{tr("rvLead")}</p>
    {!r ? <button className="btn" onClick={() => save({ ...b, riven: { name: "Riven", drain: 10, pol: "", lines: [] } })}>{tr("rvAdd")}</button> : <>
      <div className="bar"><label>{tr("rvName")} <input type="text" maxLength={40} value={r.name} onChange={ev => save({ ...b, riven: { ...r, name: ev.target.value.slice(0, 40) } })} /></label>
        <label>{tr("rvDrain")} <input type="number" min={0} max={40} step={1} value={r.drain} onChange={ev => set({ ...r, drain: Number(ev.target.value) || 0 })} /></label>
        <label>{tr("bldPolLabel")} <select value={r.pol} onChange={ev => set({ ...r, pol: ev.target.value })}><option value="">{tr("bldPolNone")}</option>{RIVEN_POLS.map(p => <option key={p} value={p}>{cap(p)}</option>)}</select></label></div>
      <ul className="list comp">{lines.map((l, i) => <li key={i}><span className="bar"><select aria-label={tr("rvStat")} value={l.key} onChange={ev => set({ ...r, lines: lines.map((x, j) => (j === i ? { ...x, key: ev.target.value } : x)) })}>{RIVEN_STATS.map(s => <option key={s.key} value={s.key}>{label(s.key)}</option>)}</select>
        <label><input aria-label={tr("rvValue")} type="number" step="0.1" min={-999} max={999} value={l.pct} onChange={ev => set({ ...r, lines: lines.map((x, j) => (j === i ? { ...x, pct: Number(ev.target.value) || 0 } : x)) })} /> %</label></span>
        <button className="btn" aria-label={tr("rvDelLine")} onClick={() => set({ ...r, lines: lines.filter((_, j) => j !== i) })}>{"\u00d7"}</button></li>)}</ul>
      <div className="bar">{lines.length < MAX_LINES && <button className="btn" onClick={() => set({ ...r, lines: [...lines, { key: "damage", pct: 0 }] })}>{tr("rvAddLine")}</button>}<button className="btn" onClick={remove}>{tr("rvRemove")}</button></div>
      <p className="muted">{tr("rvPlace")}</p></>}
  </details>);
}
