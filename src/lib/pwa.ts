/** Registers the service worker (see public/sw.js) once the page has loaded. Only in a production build over https (or localhost), so the dev server is never cached. */
export const canRegister = (proto: string, host: string, prod: boolean, hasSW: boolean) => prod && hasSW && (proto === "https:" || host === "localhost" || host === "127.0.0.1");
export function registerSW(version: string) {
  if (!canRegister(location.protocol, location.hostname, import.meta.env.PROD, "serviceWorker" in navigator)) return;
  const go = () => { void navigator.serviceWorker.register(`./sw.js?v=${encodeURIComponent(version)}`).catch(() => undefined); };
  if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true });
}
