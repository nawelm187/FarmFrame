import { Link } from "react-router-dom";
import { Card } from "./SearchAnswers";
import { baseName, findFrame, findWeapon, modsForFrame, modsForWeapon, norm, weaponKind } from "./lib/modAdvice";
import { useCatalogs } from "./lib/useCatalog";
import type { Entity } from "./lib/catalog";
import { useT, type Key } from "./i18n";
/** "Mods for Rhino": the mods made for that Warframe and the general ones grouped by what they raise. Names come from the loaded data; it is a grouping, not a ranking. */
const LABEL: Record<string, Key> = { critChance: "saGCritChance", critDamage: "saGCritDamage", status: "saGStatus", multishot: "saGMultishot", fireRate: "saGFireRate", magazine: "saGMagazine", reload: "saGReload", elements: "saGElements", damage: "saGDamage", health: "saGHealth", shields: "saGShields", armor: "saGArmor", energy: "saGEnergy", efficiency: "saGEfficiency", strength: "saGStrength", duration: "saGDuration", range: "saGRange", speed: "saGSpeed" };
const ModLine = ({ m, go }: { m: Entity; go: () => void }) => { const fx = (m.levelStats?.length ? m.levelStats[m.levelStats.length - 1][0] ?? "" : "").slice(0, 60); return <li><Link to={`/mod/${m.slug}`} onClick={go}>{m.name}</Link>{fx && <span className="muted"> · {fx}</span>}</li>; };
export default function ModsAnswer({ subject, go }: { subject: string; go: () => void }) {
  const tr = useT(), c = useCatalogs(["warframe", "weapon", "mod"]), frames = c.warframe?.items, weapons = c.weapon?.items, mods = c.mod?.items;
  if (!frames || !mods) return <Card title={tr("saModsTitle", { name: subject })}><p className="muted">{tr("saModsLoading")}</p></Card>;
  const frameHit = findFrame(subject, frames), weaponHit = frameHit || !weapons ? null : findWeapon(subject, weapons);
  if (!frameHit && !weapons) return <Card title={tr("saModsTitle", { name: subject })}><p className="muted">{tr("saModsLoading")}</p></Card>;
  const frame = frameHit ?? weaponHit;
  if (!frame) return <Card title={tr("saModsTitle", { name: subject })}><p>{tr("saModsNoItem", { name: subject })}</p></Card>;
  const isWeapon = !frameHit && !!weaponKind(frame);
  const r = isWeapon ? modsForWeapon(frame, mods, new Set((weapons ?? []).map(w => norm(baseName(w.name))))) : modsForFrame(frame.name, mods, new Set(frames.map(f => norm(baseName(f.name))))), name = baseName(frame.name);
  return (<Card title={tr("saModsTitle", { name: frame.name })}>
    {!r.exclusive.length && !r.groups.length && <p>{tr("saModsNone")}</p>}
    {r.exclusive.length > 0 && <><h4>{tr("saModsExclusive", { name })}</h4><ul>{r.exclusive.map(m => <ModLine key={m.slug} m={m} go={go} />)}</ul></>}
    {r.groups.length > 0 && <><h4>{tr(isWeapon ? "saModsGeneralWeapon" : "saModsGeneral")}</h4>{r.groups.map(g => <div key={g.key}><b>{tr(LABEL[g.key])}</b><ul>{g.mods.map(m => <ModLine key={m.slug} m={m} go={go} />)}</ul></div>)}</>}
    <p className="muted">{tr("saModsNote")}</p><Link to="/builds" onClick={go}>{tr("saModsOpen")}</Link></Card>);
}
