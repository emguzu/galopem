 
import {PX, PY, KAT, Z0, doDworu} from '../budynki/dwor.js';
import {swiat} from '../kit.js';
import {DRZWI} from './plan.js';
export {doDworu, Z0, KAT};
const R = Math.SQRT1_2;
 
export const naPlan = (x, y) => [PX + R * (x + y), PY + R * (y - x)], doSwiata = (x, y, z = 0) => swiat(...naPlan(x, y), Z0 + z);
 
export const zSwiata = p => { const [x, y] = doDworu(p.x + 205, 195 - p.z); return [x, y, p.y - Z0]; };
 
export const obrotY = k => (k + KAT - 90) * Math.PI / 180;
 
export const WEJSCIA = DRZWI.map(d => { const os = d.sc === 'N' || d.sc === 'S', l = {H: 4.7, P: -8.0, W: -6.35, N: -13.1}[d.sc], [x, y] = os ? [l, d.o] : [d.o, l], pkt = ([a, b, k], z) => ({p: doSwiata(a, b, z), obrotY: obrotY(k), plan: naPlan(a, b)}); return {id: d.id, nazwa: d.nazwa, srodek: doSwiata(x, y, d.d), plan: naPlan(x, y), promien: 1.6, wej: pkt(d.wej, d.d), wyj: pkt(d.wyj, d.d), skrzydla: d.skrz.map(s => s[0])}; });
 
export function przyDrzwiach(p, zapas = 0) { let n = null, m = 1e9; for (const w of WEJSCIA) { const d = Math.hypot(p.x - w.srodek.x, p.z - w.srodek.z); if (d < w.promien + zapas && Math.abs(p.y - w.srodek.y) < 1.6 && d < m) { m = d; n = w; } } return n; }
 
let ob = null; export function wczytajWnetrze(o = {}) {
  const klucz = (o.pora || 'dzien') + '|' + (o.jakosc || 'wysoka'); if (ob?.klucz === klucz) return ob.pr;
  const stary = ob, ten = ob = {klucz}, koniec = () => { if (ob === ten) ob = null; };
  return ten.pr = (async () => { let zn = []; if (stary) { const w = await stary.pr.catch(() => null); if (w) { zn = w.znaleziska.filter(z => z.znalezione).map(z => z.id); w.zwolnij(); } } const m = await import('./wnetrze.js'), w = await m.wnetrze({...o, poZwolnieniu: koniec}); for (const id of zn) w.znajdz(id, false); return w; })().catch(e => { koniec(); throw e; });
}
