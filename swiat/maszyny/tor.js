 
import {M, odlegloscWielokata} from '../mapa.js';
import {OX, OY} from '../kit.js';
import {Zbior, RAD, TAU, sin, cos, min, max, abs, hypot, atan2, okrag} from '../miejsca/baza.js';
import {bela, tablicaStrzalka, opona} from '../miejsca/motocross.js';
import {choragiew} from '../miejsca/parkur.js';
import {luz, koleiny} from '../miejsca/trasy_pomoc.js';
import {tekst} from '../miejsca/napisy.js';
import {STALE, PETLE, Petla, naPlan} from './uklad.js';
import {me} from './czesci.js';

const wRect = (x, y, o) => { const c = cos(o.kat * RAD), s = sin(o.kat * RAD), a = abs((x - o.x) * c + (y - o.y) * s) - o.dl / 2, b = abs(-(x - o.x) * s + (y - o.y) * c) - o.szer / 2; return hypot(max(a, 0), max(b, 0)); };
const SLAD = Object.values(PETLE).flatMap(d => { const p = new Petla(d), L = []; for (let t = 0; t < p.T; t += .8) { const w = p.w(t); L.push([w.x, w.y, d.dl / 2 + .4]); } return L; });
 
export const wolneOdMaszyn = (x, y, r) => STALE.every(o => wRect(x, y, o) > r) && SLAD.every(q => hypot(q[0] - x, q[1] - y) > q[2] + r);
export function tablica(z) {
  for (const x of [-1.05, 1.05]) z.rura([[x, 0, -.3], [x, 0, 2.5]], .09, 7, {c: '#7a5a3c', t: 'kora', kon: '#dcb67e'}); z.fbox(0, 0, 1.45, 2.3, .09, .72, .03, {c: '#6b4a30', t: 'belka', spod: 1}); z.obraz([-1.08, -.052, 1.5], [1.08, -.052, 1.5], [1.08, -.052, 2.12], [-1.08, -.052, 2.12], tekst('PARK MASZYN', 256, 72, '#2f6a70', '#fbe9c0', 44));
  z.w(0, .02, 2.72, 0, () => { okrag(12, a => z.belka([cos(a) * .3, 0, sin(a) * .3], [cos(a) * .4, 0, sin(a) * .4], .1, me('#d8a32e'))); z.os(0, -.04, 0, [[.14, 0], [.32, 0], [.32, .08], [.14, .08], [.14, 0]], 16, me('#d8a32e')); }); z.belka([-1.2, 0, 2.28], [1.2, 0, 2.28], .1, {c: '#7a5a3c'}); opona(z, 1.55, .1, 0, .5, .26, '#3a3a40', 11);
}
export function slalom(H) {
  const W = [], t = M.trasy.find(q => q.m === 'maszyny'); if (!t) return W;
  const sp = t.splajn, w = t.szer / 2, P = (s, b) => { const q = sp.w(s); return [q.x - sin(q.kat) * b, q.y + cos(q.kat) * b, q.kat]; }, wolne = (x, y, r) => luz(x, y, {drogi: false}) > r && !M.kolizje.some(q => odlegloscWielokata(x, y, q.obrys) < .3) && wolneOdMaszyn(x, y, r * .6), nowy = (n, zas = 110) => { const z = new Zbior('slalom_' + n, {zasieg: zas, bliz: 9, prog: 11}); W.push(z); return z; }, dal = (a, b) => { const d = abs(a - b) % sp.dl; return min(d, sp.dl - d); };
  for (let s = 0; s < sp.dl; s += 34) koleiny(nowy('slad' + s), H, sp, s, min(sp.dl, s + 34), {roz: .78, szer: .24, moc: .4, OX, OY});
  const R = Array.from({length: Math.floor(sp.dl)}, (_, s) => sp.promien(s)), szczyty = []; for (let s = 0; s < R.length; s++) if (R[s] < 11 && !R.some((q, i) => dal(i, s) < 9 && (q < R[s] || (q === R[s] && i < s)))) szczyty.push(s);
  let ost = -99; for (let s = 5; s < sp.dl - 5; s += 1) { if (s - ost < 12 || R[s] < 13 || szczyty.some(q => dal(q, s) < 6) || t.przeszkody.some(p => dal(p.s, s) < 5)) continue; const A = [1, -1].map(e => P(s, e * (w + .4))); if (!A.every(([x, y]) => wolne(x, y, .25))) continue; ost = s; const z = nowy('bramka' + s, 85); [1, -1].forEach((e, i) => { const [x, y, k] = A[i], h = H(x, y); z.grunt(h, .4, .7); z.w(x, y, h, k / RAD + 90 * e, z => { choragiew(e > 0 ? '#fff6e2' : '#e23a28', 1.85)(z); z.tocz(0, 0, -.02, [[.2, 0], [.16, .1], [0, .12]], 8, {c: e > 0 ? '#e9dfc8' : '#b8432f'}); }); }); }
  const tab = []; for (const s of szczyty) {
    const e = sin(sp.w(s + 4).kat - sp.w(s - 4).kat) > 0 ? -1 : 1, z = nowy('nawrot' + s); for (const [d, b] of [[0, 2.2], [3, 2.3], [-3, 2.2]]) { const [x, y] = P(s + d, e * (w + b)), q = sp.w(s + d - 9), g = H(x, y); if (!wolne(x, y, 1.1) || tab.some(q => hypot(q[0] - x, q[1] - y) < 11)) continue; tab.push([x, y]); z.grunt(g, .5, .6); z.w(x, y, g, atan2(q.x - x, -(q.y - y)) / RAD, () => { z.plama(0, 0, .95, .4, 0, .5); tablicaStrzalka(z, e > 0, 1); }); z.kol(x, y, .5); break; }
    if (szczyty.indexOf(s) % 2 === 0) for (const d of [-3.8, 4.4]) { const [x, y, k] = P(s + d, e * (w + 1.5)), g = H(x, y); if (!wolne(x, y, .85)) continue; z.grunt(g, .4, .7); bela(z, x, y, g, k / RAD + z.los(-8, 8)); if (d > 0) bela(z, x + .1, y, g + .46, k / RAD + z.los(-20, 20)); z.kol(x, y, .5); }
  }
   
  const q = sp.w(0); let naj = null; for (let r = 4; r < 13 && !naj; r += .5) for (let a = 0; a < TAU; a += .25) { const x = q.x + cos(a) * r, y = q.y + sin(a) * r; if (luz(x, y) > 1.7 && wolneOdMaszyn(x, y, 1.4) && M.kolizje.every(o => odlegloscWielokata(x, y, o.obrys) > 1.6)) { naj = [x, y]; break; } }
  if (naj) { const [x, y] = naj, g = H(x, y), z = new Zbior('maszyny_tablica', {zasieg: 100, bliz: 18}), c = naPlan(-14, 16); z.grunt(g, .5, .6); W.push(z); z.w(x, y, g, atan2(c[1] - y, c[0] - x) / RAD + 90, () => { z.plama(0, 0, 1.4, .5); tablica(z); }); z.kol(x, y, 1.2); }
  return W;
}
