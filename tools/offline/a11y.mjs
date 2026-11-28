// Automatic accessibility checks, run inside the page by render.mjs when A11Y=1. They find the common mechanical problems; they do not replace a person using a screen reader.
export const A11Y_FN = () => {
  const out = [], vis = el => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
  const sel = el => el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : "");
  const name = el => (el.getAttribute("aria-label") || (el.getAttribute("aria-labelledby") || "").split(" ").map(i => document.getElementById(i)?.textContent ?? "").join(" ") || el.innerText || el.textContent || el.getAttribute("title") || [...el.querySelectorAll("img[alt]")].map(i => i.alt).join(" ") || "").trim();
  if (!document.documentElement.lang) out.push(["lang", "html", "missing lang attribute"]);
  for (const el of document.querySelectorAll("button, a[href], [role=button]")) if (vis(el) && !name(el)) out.push(["no-name", sel(el), "interactive element with no accessible name"]);
  for (const el of document.querySelectorAll("input:not([type=hidden]), select, textarea")) if (vis(el)) { const ok = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) || el.closest("label"); if (!ok) out.push(["no-label", sel(el), el.placeholder ? "only a placeholder" : "no label at all"]); }
  for (const el of document.querySelectorAll("img")) if (!el.hasAttribute("alt")) out.push(["img-alt", sel(el), "image without alt"]);
  const ids = {}; for (const el of document.querySelectorAll("[id]")) ids[el.id] = (ids[el.id] ?? 0) + 1; for (const [id, n] of Object.entries(ids)) if (n > 1) out.push(["dup-id", "#" + id, n + " elements"]);
  const hs = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(vis), h1 = hs.filter(h => h.tagName === "H1").length; if (h1 !== 1) out.push(["h1", "page", h1 + " h1 elements"]);
  let prev = 0; for (const h of hs) { const l = Number(h.getAttribute("aria-level")) || +h.tagName[1]; if (prev && l > prev + 1) out.push(["heading-skip", sel(h), `h${prev} to h${l}`]); prev = l; }
  // Target size (WCAG 2.2: 24 px). Inline links in a sentence, disabled controls and boxes inside a big enough label are exempt.
  for (const el of document.querySelectorAll("button, a[href], input:not([type=hidden]), select, [role=button]")) if (vis(el)) {
    const r = el.getBoundingClientRect(), inline = el.tagName === "A" && getComputedStyle(el).display === "inline", lb = el.closest("label"), big = lb ? lb.getBoundingClientRect() : null;
    if (inline || (big && big.width >= 24 && big.height >= 24) || el.disabled) continue;
    if (r.width < 23.5 || r.height < 23.5) out.push(["target-size", sel(el), `${Math.round(r.width)}x${Math.round(r.height)} "${(el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 25)}"`]);
  }
  // Contrast: only where the background is a plain colour all the way up (gradients and images are skipped, so this under-reports). Disabled controls are exempt.
  const parse = c => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const over = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const bgOf = el => { const layers = []; for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.backgroundImage !== "none") return null; const c = parse(cs.backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; } } let base = { r: 14, g: 18, b: 22, a: 1 }; for (const c of layers.reverse()) base = over(c, base); return base; };
  const seen = new Set();
  for (const el of document.querySelectorAll("body *")) {
    if (!vis(el) || el.closest(":disabled, [aria-disabled=true]") || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
    const cs = getComputedStyle(el), fg = parse(cs.color), bg = bgOf(el); if (!fg || !bg) continue;
    let op = 1; for (let e = el; e; e = e.parentElement) op *= Number(getComputedStyle(e).opacity); const f = over({ ...fg, a: fg.a * op }, bg);
    const L1 = lum(f), L2 = lum(bg), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05), size = parseFloat(cs.fontSize), bold = Number(cs.fontWeight) >= 700, need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    if (ratio < need) { const k = sel(el) + Math.round(ratio * 10); if (!seen.has(k)) { seen.add(k); out.push(["contrast", sel(el), `${ratio.toFixed(2)}:1, needs ${need}:1 (${cs.color} on rgb(${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)}), ${size}px) "${el.textContent.trim().slice(0, 30)}"`]); } }
  }
  return out;
};
