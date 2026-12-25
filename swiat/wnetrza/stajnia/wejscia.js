
import {doSwiata, naPlan, obrotY, WROTA, L, S} from './plan.js';
export {doSwiata, zSwiata, naPlan, katX, obrotY, KAT, Z0, SRODKI, PADOK} from './plan.js';
const pkt = (u, v, k) => ({p: doSwiata(u, v), obrotY: obrotY(k), plan: naPlan(u, v)}), sr = w => (w[0] + w[1]) / 2;
export const WEJSCIA = [
  {id: 'stajnia', budynek: 'stajnia', nazwa: 'Stajnia', srodek: doSwiata(0, sr(WROTA.brama)), plan: naPlan(0, sr(WROTA.brama)), promien: 2.6, wej: pkt(1.6, sr(WROTA.brama), 0), wyj: pkt(-2.3, sr(WROTA.brama), 180), skrzydla: []},
  {id: 'stajnia_padok', budynek: 'stajnia', nazwa: 'Stajnia od wybiegu', srodek: doSwiata(0, sr(WROTA.padok)), plan: naPlan(0, sr(WROTA.padok)), promien: 1.5, wej: pkt(3.6, 8.1, -6), wyj: pkt(.3, 13.8, 0), skrzydla: []}];
export const OBRYS = [[0, 0], [L, 0], [L, S], [0, S]].map(p => naPlan(...p));

export function przyDrzwiach(p, zapas = 0) { let n = null, m = 1e9; for (const w of WEJSCIA) { const d = Math.hypot(p.x - w.srodek.x, p.z - w.srodek.z); if (d < w.promien + zapas && Math.abs(p.y - w.srodek.y) < 1.6 && d < m) { m = d; n = w; } } return n; }
/** o: {pora: 'dzien'|'wieczor'|'jesien', jakosc: 'wysoka'|'niska', renderer, scena (oba: prawdziwy widok za brama, zrobiony raz przed schowaniem swiata), postep} */
export async function wczytajStajnie(o = {}) { const m = await import('./stajnia.js'); o.postep?.(.3); const s = m.stworzStajnie(o); o.postep?.(1); return s; }
