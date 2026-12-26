 
 
import {Zbior, RAD, TAU, sin, cos, max, min, mix, okrag} from '../miejsca/baza.js';
import {CZ, OCY, me} from './wspolne.js';
import {latarnia} from './houseboat.js';
import {M} from '../mapa.js';
import {Liscie} from './liscie.js';
 
const KLON = [49.2, 188.4], wlasnyKlon = () => !M.drzewa.some(d => d.gatunek === 'klon_palmowy' && Math.hypot(d.x - KLON[0], d.y - KLON[1]) < 1.5);
 
export const paraBalii = H => { const [a, b] = WK.balia, e = H(a, b) + .95; return [[-.3, .2], [.35, -.1], [0, -.4]].map(([i, j]) => [a + i, b + j, e]); };
export const WK = {x: 43.6, y: 187, r: 4.4, h: -4.3, skarpa: 2.6, balia: [45.2, 180.6], misa: .8};
 
export const SIEDZISKA_WK = [[46.35, 187.7, 194, .45], [45.4, 189.4, 233, .43], [46.0, 184.9, 139, .43]];
function krzeslo(z, w = .62) {  
  const R = [[.3, .44], [0, .41], [-.22, .42], [-.34, .55], [-.46, .92]], n = Math.round(w / .075); for (const s of [-1, 1]) { const y = s * w / 2; z.belka([.32, y, 0], [.3, y, .62], .035, me(CZ)); z.belka([-.5, y, 0], [-.3, y, .62], .035, me(CZ)); z.belka([.32, y, .62], [-.36, y, .64], .04, me(CZ)); z.rura(R.map(([x, h]) => [x, y * .92, h]), .016, 4, me(CZ, {bezk: 1})); }
  z.osobno(() => { for (let i = 0; i < n; i++) { const y = (i + .5) / n * w * .9 - w * .45; for (let k = 0; k < 4; k++) z.quad([R[k][0], y - .024, R[k][1]], [R[k][0], y + .024, R[k][1]], [R[k + 1][0], y + .024, R[k + 1][1]], [R[k + 1][0], y - .024, R[k + 1][1]], {c: '#3a393f', dwa: 1, j: .1}); } }, () => { for (let k = 0; k < 4; k += 2) z.quad([R[k][0], -w * .45, R[k][1]], [R[k][0], w * .45, R[k][1]], [R[k + 2][0], w * .45, R[k + 2][1]], [R[k + 2][0], -w * .45, R[k + 2][1]], {c: '#3a393f', dwa: 1}); });
}
export function ogniskoWkopane(H) {
  const z = new Zbior('ognisko_przy_houseboacie', {zasieg: 170, bliz: 16, prog: 24}), {x, y, misa} = WK, g = H(x, y), na = (a, b, k, f) => { const e = H(a, b); z.grunt(e, .5, .7); z.w(a, b, e, k, f); z.grunt(); }, pt = (a, q) => [x + cos(a * RAD) * q, y + sin(a * RAD) * q];
   
  z.w(x, y, g, 0, () => { z.tocz(0, 0, -.02, [[misa, 0], [misa, .42], [misa - .02, .45], [misa - .05, .45], [misa - .06, .4], [misa - .06, .16], [0, .16]], 24, {c: '#b0603a', t: 'rdza', j: 0}); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + .3; z.rura([[cos(a) * .62, sin(a) * .62, .2], [cos(a + .5) * .1, sin(a + .5) * .1, .58]], [.085, .065], 7, {c: z.z('#6b4a36', '#7d583f', '#563c2f'), t: 'kora', kon: '#e8b878'}); } }); z.plama(x, y, 1.1, 1.1); z.kol(x, y, misa + .05);  
   
  z.blisko(() => { for (let i = 0; i < 170; i++) { const [a, b] = pt(z.los(0, 360), 1 + Math.sqrt(z.l()) * 3.6), s = z.los(.025, .06), c = z.z('#a59c94', '#8f8a88', '#b8ab9c', '#7f7c7e'), e = H(a, b), t = z.los(0, TAU); z.wiel([0, 1, 2, 3].map(i => [a + cos(t + i * 1.57) * s * (1 + (i % 2) * .4), b + sin(t + i * 1.57) * s, e + .012 + s * .3]), {c, j: .3}); } });
   
  const mur = (q, a0, a1, s0, s1, kol, bez) => { let a = a0, nr = 0; while (a < a1) { const s = z.los(s0, s1), d = s * .93 / q / RAD, k = a + d, [u, v] = pt(k, q + z.los(-.07, .07)); a += d * 2; if (bez?.(k)) continue; const e = pt(k, q - s * .35), f = pt(k, q + s * .3), g = H(...e), h = max(s * .62, (min(H(...f) - g, .95) + .1) * .62); z.glaz(u, v, g + h * .42, s * 1.1, s * z.los(.72, .84), h, {...(kol ? {lod: 1} : {d: 0}), mech: .16, kat: k + 90 + z.los(-9, 9), nr: nr++ * 3 % 10, c: z.z('#b9a487', '#a8957f', '#9c8f80', '#c2ad8c', '#ad9a88')}); if (kol) z.kol(u, v, s * .82); } };
  mur(4.95, -62, 106, .46, .6, 1); mur(6.95, -50, 88, .36, .5, 0, k => k > 4 && k < 22);
  for (const [a, q, s] of [[122, 4.9, .55], [133, 5.3, .4], [-76, 5.0, .45]]) { const [u, v] = pt(a, q); z.glaz(u, v, H(u, v) + s * .3, s * 1.1, s * .9, s * .75, {lod: 1, mech: .3, c: '#a8957f'}); z.kol(u, v, s * .85); }
   
  { const [a, b, k] = SIEDZISKA_WK[0], o = {c: '#e6cfa6', dwa: 1, nu: 2, nv: 2, fal: () => .03}; na(a, b, k, () => { krzeslo(z, 1.6); z.plotno([.34, .38, .46], [.34, .7, .46], [-.3, .72, .5], [-.3, .36, .5], o); z.plotno([.36, .36, .1], [.36, .7, .08], [.34, .7, .47], [.34, .38, .47], {...o, c: '#dcc195', fal: (a, b) => (1 - b) * .4}); z.plotno([-.3, .36, .5], [-.3, .72, .5], [-.48, .72, .96], [-.48, .38, .95], o); }); z.kol(a, b, .55); z.plama(a, b, .5, .9, k); }
  for (const [a, b, k] of SIEDZISKA_WK.slice(1)) { na(a, b, k, () => krzeslo(z)); z.kol(a, b, .4); z.plama(a, b, .45, .45, k); }
   
  { const [a, b] = [44.0, 184.6]; na(a, b, 0, () => { z.tocz(0, 0, .4, [[.44, 0], [.44, .04], [0, .042]], 16, {c: '#7d6450', t: 'belka', j: 0}); z.osobno(() => okrag(22, q => z.belka([cos(q) * .41, sin(q) * .41, 0], [cos(q) * .41, sin(q) * .41, .4], .022, me(CZ, {bezk: 1}))), () => z.tocz(0, 0, 0, [[.41, 0], [.41, .4]], 10, {c: '#3a3338'})); z.zar(() => z.tocz(-.12, .1, .44, [[.08, 0], [.13, .1], [.12, .2], [.07, .27]], 10, {c: '#ffb060', j: 0}), -.12, .1, .7, {r: 5, moc: .7}); z.tocz(.18, -.08, .44, [[.07, 0], [.1, .11], [.09, .12], [0, .1]], 9, {c: '#a08a78'}); z.do_('tkanina', () => okrag(9, q => z.quad([.18 + cos(q) * .05, -.08 + sin(q) * .05, .55], [.18 + cos(q + .3) * .05, -.08 + sin(q + .3) * .05, .55], [.18 + cos(q + .2) * .22, -.08 + sin(q + .2) * .22, .6], [.18 + cos(q) * .2, -.08 + sin(q) * .2, .66], {c: '#86a84e', dwa: 1, fal: () => .1}))); }); z.kol(a, b, .45); z.plama(a, b, .55, .55); }
   
  { const [a, b, k] = [42.3, 183.2, 78]; na(a, b, k, () => {
    for (const u of [-.5, .5]) for (const v of [-.24, .24]) z.box(u, v, .06, .05, .05, .78, me(CZ)); z.box(0, 0, .16, 1.0, .5, .035, me(CZ)); for (const s of [-1, 1]) z.box(s * .82, 0, .82, .5, .5, .035, {c: '#a97a4c', t: 'belka', spod: 1}); z.w(0, 0, .92, 0, () => z.tocz(0, 0, -.55, [[0, 0], [.24, .0], [.27, .04], [.27, 1.06], [.24, 1.1], [0, 1.1]], 12, me('#34343a', {j: 0})), {ry: 90}); z.belka([-.42, .28, .95], [.42, .28, .95], .03, me(OCY)); z.belka([-.14, .02, 1.24], [.14, .02, 1.24], .03, me(CZ));
    for (const s of [-1, 1]) z.os(.5, s * .3 - .03, .1, [[.1, 0], [.1, .06], [0, .065]], 10, {c: CZ}); z.box(0, 0, .2, .7, .42, .22, {c: '#c09a64', t: 'deski'}); z.blisko(() => { for (let i = 0; i < 9; i++) z.rura([[-.28 + (i % 5) * .14, -.18, .42 + (i / 5 | 0) * .1], [-.28 + (i % 5) * .14, .18, .42 + (i / 5 | 0) * .1]], .055, 6, {c: '#7d5f45', t: 'kora', kon: '#e0b982'}); for (const e of [0, .1]) { z.belka([-.78 - e, .3, .8], [-.78 - e, .3, .38], .014, me(OCY)); z.box(-.78 - e, .3, .28, .07, .015, .11, me(CZ)); } }); z.tocz(.86, .06, .855, [[.05, 0], [.07, .09], [0, .08]], 8, {c: '#b3654a'});
  }); z.kol(a, b, .6); z.plama(a, b, .9, .45, k); }
   
  { const [a, b] = WK.balia, e = H(a, b), R = 1.05, n = 30, G = H(43.7, 183.7); z.grunt(e, .6, .7); z.osobno(() => { for (let i = 0; i < n; i++) { const q = i / n * TAU, w = (i + 1) / n * TAU - .012, P = (t, h) => [a + cos(t) * R, b + sin(t) * R, e + h]; z.quad(P(q, -.3), P(w, -.3), P(w, .96), P(q, .96), {c: z.z('#b07848', '#a56c3f', '#bb8452', '#9c6439'), t: 'belka', obr: true, j: .12}); } }, () => z.tocz(a, b, e - .3, [[R, 0], [R, 1.26]], 14, {c: '#ab7446', t: 'belka'})); z.grunt();
    z.tocz(a, b, e + .94, [[R + .02, 0], [R + .06, .05], [R + .03, .1], [R - .1, .1], [R - .12, -.02], [R - .12, -.1]], 26, {c: '#35333a', j: 0}); z.tocz(a, b, e + .9, [[R - .1, 0], [0, 0]], 18, {c: '#7fb3b4', j: 0}); for (const w of [.2, .7]) z.tocz(a, b, e + w, [[R + .006, 0], [R + .014, .025], [R + .006, .05]], 20, me('#6f6f73')); z.kol(a, b, R + .05); z.plama(a, b, 1.5, 1.5);
    [[43.95, 183.15], [44.2, 182.65], [44.45, 182.15]].forEach(([u, v], i) => { const h = G + .2 + i * .21, d = min(H(u, v), h) - .25; z.w(u, v, 0, -64, () => { z.fbox(0, 0, d, .56, 1.2 - i * .06, h - d, .04, {c: '#b7a48c', t: 'kamien', j: .1}); z.zar(() => z.box(-.285, 0, h - .1, .012, .5, .03, {c: '#ffd08a'})); }); if (i === 1) z.lampy.push({p: z.punkt(u, v, h + .2), kolor: '#ffb765', r: 4, moc: .6}); }); }  
   
  for (const [a, q] of [[62, 5.45], [-24, 5.4], [18, 5.45]]) { const [u, v] = pt(a, q); latarnia(z, u, v, H(u, v) + .1, 1, .6); } for (const [u, v] of [[38.4, 184.4], [37.6, 181.2], [39.2, 191.2]]) { z.w(u, v, H(u, v), 0, () => { z.box(0, 0, -.1, .11, .11, .72, me(CZ)); z.zar(() => z.box(0, 0, .62, .1, .1, .12, {c: '#ffdca0', j: 0}), 0, 0, .7, {r: 5, moc: .6}); z.box(0, 0, .74, .14, .14, .03, me(CZ)); }); z.kol(u, v, .12); }
   
  if (wlasnyKlon()) { const [a, b] = KLON, g0 = H(a, b), L = z.klon = new Liscie('nj_klon', 31), o = {c: '#b58a66', t: 'gladkie', bezk: 1, j: .1}, sr = [a, b, g0 + 1.9, 2.5], K = ['#c4203a', '#d8304a', '#a81733', '#e0434a']; z.kol(a, b, .3); z.plama(a, b, 1.7, 1.5, 0, .6);
    for (let i = 0; i < 5; i++) { const t = i / 5 * TAU + .4, c = cos(t), s = sin(t), r = [1.7, 1.35, 1.8, 1.45, 1.6][i], h = [2.1, 2.9, 2.3, 3.15, 2.6][i], P = (q, w, e = 0) => [a + c * r * q - s * e, b + s * r * q + c * e, g0 + h * w]; z.rura([P(.02, -.05), P(.12, .3, .1), P(.35, .62, -.08), P(1, 1)], [.085, .065, .045, .015], 5, o); z.rura([P(.3, .55, -.04), P(.5, .72, .4), P(.75, .8, .75)], [.035, .012], 4, o);
      for (const [q, w, e, n] of [[1, 1, 0, 4], [.72, .9, .35, 4], [.8, .84, .8, 4], [.55, 1.02, -.45, 3], [1.18, .86, -.35, 3]]) L.kula('palmowy', ...P(q, w, e), L.los(.55, .72), n, {c: K, sr, plasko: 1}); }
    for (let i = 0; i < 4; i++) L.kula('palmowy', a + L.los(-.5, .5), b + L.los(-.5, .5), g0 + 3.1 + L.los(-.1, .25), .62, 4, {c: K, sr, plasko: 1}); }
  return z;
}
