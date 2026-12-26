 
 
 
import {M} from '../mapa.js';
import {Zbior, TAU, RAD, sin, cos, max, min, mix, kolor} from './baza.js';
const WODA = M.jezioro;

 
 
 
export const SCENA = {kamien: [155.4, -6.4], lodka: [147, -4.6],   lodkaKat: -38, podloga: .07,   kon: [156.6, 5.6, -100], stoi: [152.4, 3.2], patrz: -73, srodek: [152, -3], r: 14};
 
export function scenaZatoki(H) { return null; }
 

const DESKI = ['#efd5a4', '#e2c392', '#f5e2b8', '#d8b784'], ZIEL = '#8f9a5c';
 
function lodka(z) {
  const L = 4.3, n = 9, X = s => (s - .5) * L, B = s => .7 * (s < .55 ? .8 + .2 * sin(s / .55 * 1.57) : Math.sqrt(max(0, 1 - ((s - .55) / .4501) ** 2.4))) + .015, dno = s => .02 + .9 * max(0, s - .62) ** 1.4, burta = s => .5 + .24 * max(0, s - .4) ** 1.6 + .05 * (1 - s) ** 2;
  const pt = (s, t, k) => [X(s) + (t * .1 * max(0, s - .7)), k * B(s) * mix(.5, 1, t ** .65), mix(dno(s), burta(s), t)];
  for (const k of [-1, 1]) for (let w = 0; w < 3; w++) { const c = kolor(z.z(...DESKI)); for (let i = 0; i < n; i++) {
    const s0 = i / n, s1 = (i + 1) / n, t0 = w / 3, t1 = (w + 1) / 3 + (w < 2 ? .03 : 0), g = w ? .012 : 0, q = [pt(s0, t0, k), pt(s1, t0, k), pt(s1, t1, k), pt(s0, t1, k)].map(p => [p[0], p[1] + k * g, p[2]]), kk = w === 0 ? c.map((v, e) => mix(v, kolor(ZIEL)[e], .5)) : c;
    z.quad(...(k < 0 ? q : [q[1], q[0], q[3], q[2]]), {c: kk, t: 'belka', dwa: 1, rz: 1, obr: false, j: .22}); } }
  for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; z.quad([X(a), -B(a) * .5, dno(a)], [X(b), -B(b) * .5, dno(b)], [X(b), B(b) * .5, dno(b)], [X(a), B(a) * .5, dno(a)], {c: '#8d7f58', t: 'deski', dwa: 1, obr: false, rz: 2}); }
  for (const y of [-.36, -.18, 0, .18, .36]) { const a = X(.02), b = X(y ? .02 + .8 - Math.abs(y) * .2 : .84); z.box((a + b) / 2, y, .135, b - a, .165, .035, {c: z.z('#d9bd8c', '#cfae7a', '#e0c797'), t: 'deski', spod: 1}); }  
  const s0 = [[-1, 1], [-.5, 0], [.5, 0], [1, 1]].map(([k, t]) => [X(0), k * B(0), mix(dno(0), burta(0), t)]); z.quad(s0[2], s0[1], s0[0], s0[3], {c: '#b8986a', t: 'deski', dwa: 1});  
  for (const k of [-1, 1]) z.rura(Array.from({length: 8}, (_, i) => { const p = pt(i / 7, 1, k); return [p[0], p[1], p[2] + .015]; }), .04, 5, {c: '#ecd6a8', t: 'belka', bezk: 1});  
  for (const s of [.16, .34, .6, .74]) z.rura([-1, -.72, -.4, 0, .4, .72, 1].map(k => { const a = Math.abs(k), t = max(0, (a - .4) / .6), p = pt(s, t, Math.sign(k) || 1); return [p[0], a < .4 ? k / .4 * B(s) * .45 : p[1] * .95, p[2] + .035]; }), .026, 4, {c: '#94784f', t: 'belka', bezk: 1});  
  z.box(X(.48), 0, .43, .28, B(.48) * 1.84, .04, {c: '#e6cd9b', t: 'deski', spod: 1, rz: 2}); z.box(X(.12), 0, .42, .26, B(.12) * 1.8, .035, {c: '#dcc08c', t: 'deski', spod: 1, rz: -2});  
  z.rura([pt(1, 1, 1).map((v, e) => e === 1 ? 0 : v - (e ? .02 : 0)), [X(1) + .06, 0, .32], [X(1) - .02, 0, .1]], .045, 5, {c: '#c9a877', t: 'belka'});  
  z.rura([[X(0) - .02, .1, .5], [X(0) - .2, .12, .28], [X(0) - .5, .2, .12], [X(0) - 1, .34, .11], [X(0) - 1.35, .2, .11]], .018, 4, {c: '#d8c698', bezk: 1});  
}
 
function malza(z, r) {
  const per = ['#dfe3ec', '#e9dde2', '#d8e6e0'][z.l() * 3 | 0], br = kolor(z.z('#5d5138', '#6b5a3c', '#4d4a3a'));
  for (const e of z.l() < .6 ? [-1, 1] : [1]) z.w(0, 0, 0, 0, () => { const c = z.v(.0, e * r * .42, .006, 0, 0, 1, 0, .5, 0, kolor(per), 1.12), I = Array.from({length: 8}, (_, i) => { const a = i / 8 * TAU; return z.v(cos(a) * r * (1 + .12 * cos(a)), e * r * .42 + sin(a) * r * .5, .02 + .012 * cos(a * 2), cos(a) * .3, sin(a) * .3, 1, 0, .5, 0, i % 2 ? br : kolor(per), i % 2 ? 1 : .92); }); for (let i = 0; i < 8; i++) z.tr(c, I[i], I[(i + 1) % 8]); }, {rx: e * 16});
}

export default function (H) {
  const z = new Zbior('zatoka_syren', {zasieg: 150, bliz: 26, prog: 34});
  const [lx, ly] = SCENA.lodka, LK = SCENA.lodkaKat; z.w(lx, ly, max(WODA + SCENA.podloga - .17, H(lx, ly) + .02), LK, () => lodka(z), {rx: 1.6, ry: -.9}); for (const u of [-1.5, -.6, .4, 1.4]) z.kol(lx + cos(LK * RAD) * u, ly + sin(LK * RAD) * u, .62);
   
  const [kx, ky] = SCENA.kamien; for (const [x, y, a, b, c, m] of [[kx, ky, 1.45, 1.05, .62, .12], [157.2, -7.5, .62, .5, .5, .3], [143.9, -.6, .85, .7, .62, .5], [145.1, .9, .5, .42, .38, .4], [160.6, .2, .95, .75, .7, .5], [159.4, 1.6, .46, .4, .34, .3], [150.2, -10.4, .8, .62, .7, .15], [148.6, -11.3, .45, .4, .42, .1]]) { const g = H(x, y); z.glaz(x, y, g + c * .42, a, b, c, {lod: 1, mech: m, nr: undefined}); z.kol(x, y, min(a, b) * .85); }
  z.rura([[156.8, 3.1, H(156.8, 3.1) + .06], [157.5, 3.5, H(157.5, 3.5) + .1], [158.4, 3.5, H(158.4, 3.5) + .12], [159.2, 4, H(159.2, 4) + .2]], [.1, .085, .06, .025], 6, {t: 'kora', c: '#b3a792', kon: '#cbbfa8'}); z.rura([[157.8, 3.5, H(157.8, 3.5) + .1], [157.9, 3.9, H(157.9, 3.9) + .3], [157.7, 4.3, H(157.7, 4.3) + .42]], [.05, .035, .014], 5, {t: 'kora', c: '#b3a792'});  
  z.blisko(() => { for (let i = 0; i < 74; i++) { const na = i < 46, t = z.l(), x = na ? mix(146.8, 157.4, t) : mix(146.5, 159, t), y = na ? z.los(1.7, 4.4) : z.los(-3.5, 1.4), g = H(x, y); if (na && z.l() < .3 && Math.abs(x - 152.6) < 1) continue; z.w(x, y, g + .012, z.los(0, 360), () => malza(z, z.los(.045, .085)), {rx: z.los(-6, 6), ry: z.los(-6, 6)}); }  
    for (let i = 0; i < 34; i++) { const x = z.los(145.5, 160), y = z.los(-6, 4.2), r = z.los(.035, .1); z.glaz(x, y, H(x, y) + r * .25, r * 1.2, r, r * .6, {d: 0, c: z.z('#b9b1a4', '#8f8d8a', '#a79384', '#d2cabb')}); } });
  const sc = scenaZatoki(H); return {siatki: [z, ...(sc?.siatki || [])], aktualizuj: sc?.aktualizuj};
}
