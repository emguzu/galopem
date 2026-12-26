 
 
import {M, Splajn, rzutNaLinie, zaladujJSON} from '../swiat/mapa.js';
const gl = t => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t));
export let SLUPY = [];
export async function popraw() {
  try { SLUPY = await zaladujJSON(new URL('slupy.json', import.meta.url)); } catch { return []; } const Z = [];
  for (const t of M.trasy) { const R = t.szer / 2 + .85, L = SLUPY.map(([x, y, r]) => ({x, y, r, q: rzutNaLinie(x, y, t.splajn.p, t.petla)})).filter(s => s.q.d < t.szer / 2 - .3); if (!L.length) continue;  
    const strona = Math.sign(L.reduce((a, s) => a + s.q.bok * s.q.d, 0)) || 1, ile = Math.max(...L.map(s => R + s.r - s.q.d * s.q.bok * strona)); t.punkty = t.punkty.map(([x, y]) => { const d = Math.min(...L.map(s => Math.hypot(s.x - x, s.y - y))), w = 1 - gl((d - 4) / 9), k = rzutNaLinie(x, y, t.splajn.p, t.petla).kat; return [x + Math.sin(k) * strona * ile * w, y - Math.cos(k) * strona * ile * w]; }); t.splajn = new Splajn(t.punkty, !!t.petla, 1); Z.push({trasa: t.id, slupow: L.length, przesuniecie: +ile.toFixed(2)}); }
  return Z;
}
export const dolozSlupy = sw => { for (const [x, y, r] of SLUPY) if (M.trasy.every(t => rzutNaLinie(x, y, t.splajn.p, t.petla).d > t.szer / 2 + .1)) sw.dodajPien(x, y, r); };
 
export function dolozKolizje(sw, L) { let n = 0; for (const k of L || []) { if (sw.odSciany(k.x, k.y).d < -.05) continue; if (k.co !== 'porecz' && !M.trasy.every(t => rzutNaLinie(k.x, k.y, t.splajn.p, t.petla).d > t.szer / 2 + k.r - .05)) continue; sw.dodajPien(k.x, k.y, k.r, k.co || 'sprzet'); n++; } return n; }
