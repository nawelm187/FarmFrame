import { useState } from "react";
import { CARD_W, cardHeight, drawCard, type CardModel } from "./lib/cardImage";
import { useT } from "./i18n";
const slug = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "farmframe";
/** Makes a PNG card from `model()` on this device and shows it with Download and, where the browser can, Share. The picture is shown from a data address (the site's security policy does not load images from blob addresses). */
export default function ShareImage({ model, name, label }: { model: () => CardModel; name: string; label: string }) {
  const tr = useT(), [img, setImg] = useState<{ url: string; blob: Blob | null; alt: string } | null>(null), [err, setErr] = useState(false);
  const make = () => {
    try {
      const m = model(), c = document.createElement("canvas"); c.width = CARD_W; c.height = cardHeight(m);
      const ctx = c.getContext("2d"); if (!ctx) { setErr(true); return; }
      drawCard(ctx, m); const url = c.toDataURL("image/png"); setErr(false); setImg({ url, blob: null, alt: m.title });
      c.toBlob(b => { if (b) setImg(p => (p && p.url === url ? { ...p, blob: b } : p)); }, "image/png");
    } catch { setErr(true); }
  };
  const file = img?.blob ? new File([img.blob], `${slug(name)}.png`, { type: "image/png" }) : null;
  const canShare = !!file && typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });
  return (<>
    <button className="btn" onClick={make}>{label}</button>
    {err && <span className="ERROR" role="alert">{tr("imgError")}</span>}
    {img && <figure className="shareimg"><img src={img.url} alt={tr("imgAlt", { title: img.alt })} />
      <figcaption><a className="btn" href={img.url} download={`${slug(name)}.png`}>{tr("imgDownload")}</a>
        {canShare && file && <button className="btn" onClick={() => { void navigator.share({ files: [file], title: img.alt }).catch(() => undefined); }}>{tr("imgShare")}</button>}
        <button className="btn" onClick={() => setImg(null)}>{tr("imgClose")}</button></figcaption>
      <p className="muted">{tr("imgHint")}</p></figure>}
  </>);
}
