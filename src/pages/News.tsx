import { useEffect, useState } from "react";
import { NEWS, newerThan } from "../lib/news";
import { useT } from "../i18n";
import { VERSION } from "../version";
import { COMMUNITY_URL } from "../lib/config";
const KEY = "ff.news.seen";
/** What's new, in plain words. Versions you have not seen yet are marked; opening the page marks them as seen. */
export default function News() {
  const tr = useT(), [seen] = useState(() => { try { return localStorage.getItem(KEY); } catch { return null; } });
  useEffect(() => { try { localStorage.setItem(KEY, VERSION.replace(/\.0$/, "")); } catch { /* private mode */ } }, []);
  return (<><h1>{tr("whatsNew")}</h1><p className="lead">{tr("nwLead", { v: VERSION })}</p>
    {NEWS.map(n => <section key={n.v} className="panel" style={{ margin: "0 0 .8rem" }} aria-label={`v${n.v}`}><div className="row"><h2>{`v${n.v}`}</h2>{newerThan(seen, n.v) && <span className="tag FRESH">{tr("nwNew")}</span>}</div><ul>{n.lines.map(k => <li key={k}>{tr(k)}</li>)}{COMMUNITY_URL && <li><a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer">{tr("nwCommunity")}</a></li>}</ul></section>)}
    <section className="panel" style={{ margin: "0 0 .8rem" }} aria-label={tr("nwBetaTitle")}><h2>{tr("nwBetaTitle")}</h2><ul>{(["nwBeta1", "nwBeta2", "nwBeta3", "nwBeta4"] as const).map(k => <li key={k}>{tr(k)}</li>)}</ul></section>
    <p className="muted">{tr("nwMore")}</p></>);
}
