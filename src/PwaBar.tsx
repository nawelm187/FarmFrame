import { useEffect, useState, useSyncExternalStore } from "react";
import { useT } from "./i18n";
interface InstallEvent extends Event { prompt: () => Promise<void> }
const DISMISS = "ff.pwa.dismiss";
const subscribe = (cb: () => void) => { window.addEventListener("online", cb); window.addEventListener("offline", cb); return () => { window.removeEventListener("online", cb); window.removeEventListener("offline", cb); }; };
/** A quiet notice when there is no connection, and an install button when the browser offers one. Nothing shows otherwise. */
export default function PwaBar() {
  const tr = useT(), online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true), [ev, setEv] = useState<InstallEvent | null>(null), [gone, setGone] = useState(() => { try { return localStorage.getItem(DISMISS) === "1"; } catch { return false; } });
  useEffect(() => { const h = (e: Event) => { e.preventDefault(); setEv(e as InstallEvent); }; window.addEventListener("beforeinstallprompt", h); const d = () => setEv(null); window.addEventListener("appinstalled", d); return () => { window.removeEventListener("beforeinstallprompt", h); window.removeEventListener("appinstalled", d); }; }, []);
  const [fresh, setFresh] = useState(false);
  // A new version of the app took over while this page was open: the page keeps running the old code until it is reloaded.
  useEffect(() => { if (!("serviceWorker" in navigator)) return; const had = !!navigator.serviceWorker.controller, h = () => { if (had) setFresh(true); }; navigator.serviceWorker.addEventListener("controllerchange", h); return () => navigator.serviceWorker.removeEventListener("controllerchange", h); }, []);
  const hide = () => { setGone(true); try { localStorage.setItem(DISMISS, "1"); } catch { /* private mode: it just comes back next time */ } };
  if (online && !fresh && (!ev || gone)) return null;
  return (<div className="pwabar" role="status">
    {!online && <span>{tr("pwaOffline")}</span>}
    {fresh && <span className="pwainst"><span>{tr("pwaUpdated")}</span><button className="btn" onClick={() => location.reload()}>{tr("pwaReload")}</button></span>}
    {ev && !gone && <span className="pwainst"><span>{tr("pwaInstall")}</span><button className="btn" onClick={() => void ev.prompt().then(() => setEv(null))}>{tr("pwaInstallBtn")}</button><button className="btn" onClick={hide} aria-label={tr("pwaDismiss")}>{"\u00d7"}</button></span>}
  </div>);
}
