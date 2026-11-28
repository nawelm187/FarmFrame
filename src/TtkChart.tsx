import { niceMax, type CurvePoint } from "./lib/damageCurve";
import { useT } from "./i18n";
export interface Series { label: string; color: string; points: CurvePoint[] }
const W = 360, H = 196, L = 40, R = 10, T = 20, B = 28;
/** Time to kill against enemy level. A gap in a line means that at that level the weapon cannot kill; the data table below it is the accessible version. */
export default function TtkChart({ series }: { series: Series[] }) {
  const tr = useT(), all = series.flatMap(s => s.points), fin = all.filter(p => p.ttk !== null).map(p => p.ttk as number);
  if (!all.length) return null;
  if (!fin.length) return <p className="muted">{tr("tcNoKill")}</p>;
  const lv = all.map(p => p.level), x0 = Math.min(...lv), x1 = Math.max(...lv), ym = niceMax(Math.max(...fin)), X = (l: number) => L + ((l - x0) / Math.max(1, x1 - x0)) * (W - L - R), Y = (v: number) => T + (1 - v / ym) * (H - T - B);
  const paths = (s: Series) => { const segs: string[] = []; let cur = ""; for (const p of s.points) { if (p.ttk === null) { if (cur) segs.push(cur); cur = ""; continue; } cur += `${cur ? "L" : "M"}${X(p.level).toFixed(1)} ${Y(p.ttk).toFixed(1)}`; } if (cur) segs.push(cur); return segs; };
  const yt = [0, 1, 2, 3, 4].map(i => (ym * i) / 4), xt = [x0, Math.round((x0 + x1) / 2), x1], fmt = (v: number) => (v >= 10 ? v.toFixed(0) : +v.toFixed(2)).toString();
  return (<figure className="ttkchart"><svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tr("tcAria", { a: String(x0), b: String(x1) })}>
    {yt.map(v => <g key={v}><line x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} stroke="var(--b4)" strokeWidth="1" /><text x={L - 5} y={Y(v) + 3} textAnchor="end" fontSize="9" fill="var(--t3)">{fmt(v)}</text></g>)}
    {xt.map(l => <text key={l} x={X(l)} y={H - 10} textAnchor="middle" fontSize="9" fill="var(--t3)">{l}</text>)}
    <text x={L - 34} y={9} fontSize="9" fill="var(--t3)">{tr("tcAxisY")}</text><text x={W - R} y={H - 1} textAnchor="end" fontSize="9" fill="var(--t3)">{tr("tcAxisX")}</text>
    {series.map(s => paths(s).map((d, i) => <path key={s.label + i} className="ttkline" pathLength={1} d={d} fill="none" stroke={s.color} strokeWidth="2" strokeLinejoin="round" />))}
    {series.map(s => s.points.length === 1 && s.points[0].ttk !== null ? <circle key={s.label} cx={X(s.points[0].level)} cy={Y(s.points[0].ttk)} r="3" fill={s.color} /> : null)}
  </svg>
  <figcaption className="muted">{series.map(s => <span key={s.label} className="ttkkey"><i style={{ background: s.color }} />{s.label}</span>)}</figcaption>
  <details><summary>{tr("tcTable")}</summary><div className="cmpscroll"><table className="cmp"><thead><tr><th scope="col">{tr("tcAxisX")}</th>{series.map(s => <th key={s.label} scope="col">{s.label}</th>)}</tr></thead>
    <tbody>{series[0].points.map((p, i) => <tr key={p.level}><th scope="row">{p.level}</th>{series.map(s => <td key={s.label}>{s.points[i]?.ttk == null ? "\u2014" : fmt(s.points[i].ttk as number)}</td>)}</tr>)}</tbody></table></div></details></figure>);
}
