/** The shared limit for reports sent from this device: at most 5 a day and 30 seconds between two (the same one for data reports and error reports). */
const KEY = "ff.reports";
const recent = (): number[] => { try { return (JSON.parse(localStorage.getItem(KEY) ?? "[]") as number[]).filter(t => Date.now() - t < 864e5); } catch { return []; } };
export const allowed = (): boolean => { const a = recent(); return a.length < 5 && (!a.length || Date.now() - a[a.length - 1] > 3e4); };
export const noteSent = (): void => { try { localStorage.setItem(KEY, JSON.stringify([...recent(), Date.now()])); } catch { /* storage unavailable: the limit just does not persist */ } };
