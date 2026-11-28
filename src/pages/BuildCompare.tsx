import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { evaluate, readBuilds, requirements, type Build, type Kind } from "../lib/build";
import { calc } from "../lib/calc";
import { STAT_KEY } from "../lib/statLabel";
import { readMods, runTest, targetFrom, weaponFromEntity, type TestResult, type Weapon } from "../lib/damage";
import { curveLevels, ttkCurve } from "../lib/damageCurve";
import { mergeStats, winner, type Better } from "../lib/buildCompare";
import { ENEMY_ALT, ENEMY_SRC, ENEMY_URL, parseEnemies } from "../lib/enemies";
import { GROUPS, groupFromFaction, scaleEnemy, type GroupId } from "../lib/enemyScaling";
import { useCatalogs } from "../lib/useCatalog";
import { useMany } from "../lib/data";
import type { Entity } from "../lib/catalog";
import { rivenEntity, cleanRiven } from "../lib/riven";
import { RIVEN_SLUG } from "../lib/build";
import TtkChart from "../TtkChart";
import { KIND_KEY } from "../lib/catLabel";
import { curLang, useT, type Key } from "../i18n";
const nf = (n: number, d = 0) => n.toLocaleString(curLang(), { maximumFractionDigits: d });
const num = (v: string, d: number) => { const n = Number(v.replace(",", ".")); return v.trim() !== "" && Number.isFinite(n) && n >= 0 ? n : d; };
interface Side { b: Build; kind: Kind; ent: Entity | undefined; ev: ReturnType<typeof evaluate>; st: ReturnType<typeof calc>; rq: ReturnType<typeof requirements>; weapon: Weapon | null; bonus: ReturnType<typeof readMods>["bonus"] }
/** Two builds of the same kind side by side: capacity, Forma, mod totals and, for primary and secondary weapons, the damage test against one shared enemy plus time to kill by level. An estimate, like the damage test itself. */
export default function BuildCompare() {
  const tr = useT(), [sp, setSp] = useSearchParams(), all = readBuilds().filter(b => b.frame || b.slots.some(s => s.mod)), c = useCatalogs(["warframe", "weapon", "mod"]), [er] = useMany([{ id: "enemies", file: "", url: ENEMY_URL, alt: ENEMY_ALT, src: ENEMY_SRC, win: 6 * 3_600_000 }]);
  const [name, setName] = useState(""), [group, setGroup] = useState<GroupId>("grineer"), [baseLevel, setBaseLevel] = useState(1), [level, setLevel] = useState(60), [eximus, setEximus] = useState(false), [own, setOwn] = useState({ h: 300, s: 0, a: 0 }), [upTo, setUpTo] = useState(150);
  const a = all.find(x => x.id === sp.get("a")) ?? null, bKind = (a?.kind ?? "warframe"), same = all.filter(x => (x.kind ?? "warframe") === bKind && x.id !== a?.id), b = same.find(x => x.id === sp.get("b")) ?? null;
  const pick = (k: "a" | "b", v: string) => { const n = new URLSearchParams(sp); if (v) n.set(k, v); else n.delete(k); if (k === "a") n.delete("b"); setSp(n, { replace: true }); };
  const mods = c.mod?.items, bySlug = new Map((mods ?? []).map(m => [m.slug, m]));
  const side = (x: Build): Side => { const kind = x.kind ?? "warframe", pool = kind === "warframe" ? c.warframe?.items ?? [] : (c.weapon?.items ?? []).filter(e => e.category.toLowerCase() === kind), ent = pool.find(e => e.slug === x.frame), mine = cleanRiven(x.riven), map = mine ? new Map(bySlug).set(RIVEN_SLUG, rivenEntity(mine, kind)) : bySlug, rm = readMods(x, map, e?.faction ?? GROUPS.find(g => g.id === group)?.label ?? null); return { b: x, kind, ent, ev: evaluate(x, ent, map), st: calc(x, map), rq: requirements(x, ent, map), weapon: ent && (kind === "primary" || kind === "secondary") ? weaponFromEntity(ent).weapon : null, bonus: rm.bonus }; };
  const enemies = parseEnemies(er.rec?.data) ?? [], e = enemies.find(x => x.name === name), bv = e ? { h: e.health ?? 0, s: e.shield ?? 0, a: e.armor ?? 0 } : own;
  const sc = scaleEnemy({ group, baseHealth: bv.h, baseShield: bv.s, baseArmor: bv.a, baseLevel, level, eximus }), target = targetFrom({ health: sc.health, shield: sc.shield, armor: sc.armor }, e?.layers ?? []);
  const sA = a && mods ? side(a) : null, sB = b && mods ? side(b) : null, canDmg = !!(sA?.weapon && sB?.weapon);
  const rA: TestResult | null = canDmg ? runTest(sA!.weapon!, sA!.bonus, target) : null, rB: TestResult | null = canDmg ? runTest(sB!.weapon!, sB!.bonus, target) : null;
  const cell = (r: { a: number | null; b: number | null; better: Better }, who: "a" | "b", text: (n: number) => string) => { const v = who === "a" ? r.a : r.b; return <td key={who} className={"num" + (winner(r) === who ? " better" : "")}>{v === null || !Number.isFinite(v) ? "\u2014" : text(v)}</td>; };
  const row = (k: Key, a: number | null, b: number | null, better: Better, text: (n: number) => string = n => nf(n, 1)) => <tr key={k}><th scope="row">{tr(k)}</th>{cell({ a, b, better }, "a", text)}{cell({ a, b, better }, "b", text)}</tr>;
  const label = (s: Side) => `${s.b.name}${s.ent ? ` · ${s.ent.name}` : ""}`, pct = (n: number) => `${n > 0 ? "+" : ""}${nf(n, 1)}%`;
  const curve = (s: Side) => ttkCurve(s.weapon!, s.bonus, { group, baseHealth: bv.h, baseShield: bv.s, baseArmor: bv.a, baseLevel, eximus, layers: e?.layers ?? [] }, curveLevels(upTo));
  return (<><h1>{tr("bcTitle")}</h1><p className="lead">{tr("bcLead")}</p>
    {all.length < 2 ? <><p className="muted">{tr("bcNoBuilds")}</p><Link to="/builds">{tr("bldBack")}</Link></> : <>
      <div className="bar"><label>{tr("bcA")} <select value={a?.id ?? ""} onChange={ev => pick("a", ev.target.value)}><option value="">{"\u2014"}</option>{all.map(x => <option key={x.id} value={x.id}>{x.name} ({tr(KIND_KEY[x.kind ?? "warframe"])})</option>)}</select></label>
        <label>{tr("bcB")} <select value={b?.id ?? ""} disabled={!a} onChange={ev => pick("b", ev.target.value)}><option value="">{"\u2014"}</option>{same.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label></div>
      {a && !same.length && <p className="muted">{tr("bcNoSame", { kind: tr(KIND_KEY[bKind]) })}</p>}
      {a && b && !mods && <p className="muted">{tr("bcLoading")}</p>}
      {sA && sB && <section className="cmpbox" aria-label={tr("bcTitle")}><div className="cmpscroll"><table className="cmp"><thead><tr><td /><th scope="col">{label(sA)}</th><th scope="col">{label(sB)}</th></tr></thead><tbody>
        {row("bldCapacity", sA.ev.total, sB.ev.total, "none", n => `${nf(n)}`)}
        {row("bldFormaCount", sA.rq.forma + sA.rq.omni, sB.rq.forma + sB.rq.omni, "low")}
        {mergeStats(sA.st.stats, sB.st.stats).map(m => <tr key={m.key}><th scope="row">{tr(STAT_KEY[m.key as keyof typeof STAT_KEY])}</th>{cell({ a: m.a, b: m.b, better: "high" }, "a", pct)}{cell({ a: m.a, b: m.b, better: "high" }, "b", pct)}</tr>)}
        {rA && rB && <>
          {row("dtPerShot", rA.perShotHealth, rB.perShotHealth, "high", n => nf(n))}{row("dtBurst", rA.burstDpsHealth, rB.burstDpsHealth, "high", n => nf(n))}{row("dtSustained", rA.sustainedDpsHealth, rB.sustainedDpsHealth, "high", n => nf(n))}
          {row("dtTtk", rA.ttk, rB.ttk, "low", n => tr("dtSeconds", { n: n.toFixed(2) }))}{row("dtShots", rA.shotsToKill, rB.shotsToKill, "low")}{row("dtReloadsN", rA.reloads, rB.reloads, "low")}
        </>}</tbody></table></div></section>}
      {sA && sB && <p className="muted">{tr("bcBetter")}</p>}
      {sA && sB && !canDmg && (sA.kind === "primary" || sA.kind === "secondary") && <p className="muted">{tr("bcNoDamage")}</p>}
      {canDmg && sA && sB && <section aria-label={tr("dtTitle")}><header className="sechead"><h2>{tr("dtTitle")}</h2></header><p className="muted">{tr("bcSharedEnemy")}</p>
        <div className="bar">
          <label>{tr("scEnemy")} <select value={name} onChange={ev => { setName(ev.target.value); const g = enemies.find(x => x.name === ev.target.value); const gg = g ? groupFromFaction(g.faction) : null; if (gg) setGroup(gg); }}><option value="">{tr("scCustom")}</option>{enemies.map(x => <option key={x.name} value={x.name}>{x.name}</option>)}</select></label>
          <label>{tr("scGroup")} <select value={group} onChange={ev => setGroup(ev.target.value as GroupId)}>{GROUPS.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}</select></label>
          <label>{tr("scBaseLevel")} <input type="number" min={1} max={9999} value={baseLevel} onChange={ev => setBaseLevel(Math.min(9999, Math.max(1, Math.floor(Number(ev.target.value)) || 1)))} /></label>
          <label>{tr("scLevel")} <input type="number" min={1} max={9999} value={level} onChange={ev => setLevel(Math.min(9999, Math.max(1, Math.floor(Number(ev.target.value)) || 1)))} /></label>
          <label><input type="checkbox" checked={eximus} onChange={ev => setEximus(ev.target.checked)} /> {tr("scEximus")}</label></div>
        {!e && <div className="bar"><label>{tr("scBaseH")} <input type="number" min={0} value={own.h} onChange={ev => setOwn({ ...own, h: num(ev.target.value, 0) })} /></label><label>{tr("scBaseS")} <input type="number" min={0} value={own.s} onChange={ev => setOwn({ ...own, s: num(ev.target.value, 0) })} /></label><label>{tr("scBaseA")} <input type="number" min={0} value={own.a} onChange={ev => setOwn({ ...own, a: num(ev.target.value, 0) })} /></label></div>}
        <p className="muted">{tr("scHealth")} {nf(sc.health)} · {tr("scShields")} {sc.shield === null ? "\u2014" : nf(sc.shield)} · {tr("scArmor")} {nf(sc.armor)}</p>
        <h3 aria-level={3}>{tr("tcTitle")}</h3><label className="muted">{tr("tcUpTo")} <input type="number" min={2} max={9999} value={upTo} onChange={ev => setUpTo(Math.min(9999, Math.max(2, Math.floor(Number(ev.target.value)) || 2)))} /></label>
        <TtkChart series={[{ label: sA.b.name, color: "var(--acc)", points: curve(sA) }, { label: sB.b.name, color: "var(--gold)", points: curve(sB) }]} /><p className="muted">{tr("dtLimits")}</p></section>}
    </>}</>);
}
