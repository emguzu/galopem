 
 
 
import {T} from './rdzen.js';
const {sin, cos, PI, atan2, hypot, max, min} = Math, TAU = 2 * PI;
export const RYSY = {
  aleks: {wz: 1.086, gy: 1.12, gz: .9, gw: .84, br: .01, pol: .8, usz: 1.05, uszR: 1, oko: 57, roz: 98, tecz: .86, wu: 60, brg: 1.6, brk: -.02, asym: .35, zeby: true, rum: .9, nosT: [.046, .0165, .15, 1, .002], tl: .8, bk: 1.02, pw: .04},
  ania: {wz: .861, glowa: 1.09, gy: 1.02, gz: .95, gw: .78, pol: 1.02, oko: 74, roz: 108, tecz: .8, wu: 66, brg: .8, brk: .16, asym: -.9, rum: 1.25, nosT: [.034, .0142, .95, 1, 0], tl: .7},
  lewko: {wz: 1.105, gy: 1.05, gz: .98, gw: .86, pol: 1, usz: 1.2, uszR: 1, oko: 72, roz: 106, tecz: .98, wu: 86, brg: 1.75, brk: .06, asym: .15, zeby: true, nosT: [.038, .0165, .3, 1, 0], tl: .84, rum: 1.15},
  maks: {wz: 1.013, gy: 1.1, gz: .9, gw: .74, br: .004, pol: .82, usz: 1.25, uszR: 1, oko: 60, roz: 98, tecz: .78, wu: 54, brg: 1.15, brk: -.12, asym: .55, zeby: undefined, pw: .16, nosT: [.042, .015, .35, 1, 0], tl: .76},
  nina: {wz: .929, glowa: 1.05, gy: 1, gz: 1, gw: .94, pol: 1.22, oko: 68, roz: 108, tecz: .96, wu: 92, brg: 1.25, brk: .1, asym: .25, zeby: true, nosT: [.032, .0165, .45, 1.15, 0], tl: .78},
  karina: {wz: .99, gy: 1.05, gz: .98, gw: .92, pol: 1.1, oko: 62, roz: 106, tecz: .8, wu: 54, brg: .85, brk: .04, asym: .2, nosT: [.034, .0155, .4, 1.05, 0], tl: .76, rum: 1.1},
  jurek: {wz: .911, glowa: 1.27, gy: 1, gz: 1.03, gw: 1.02, pol: 1.22, usz: 1.1, uszR: 1, oko: 65, roz: 106, tecz: .86, wu: 80, brg: .8, brk: .06, asym: -.8, zeby: true, rum: 1.3, nosT: [.026, .0155, .6, 1, 0]},
  witek: {wz: 1, gy: 1.04, gz: 1.03, gw: 1.06, pol: 1.3, usz: 1.2, uszR: 1, oko: 74, roz: 116, tecz: 1.02, wu: 38, brg: .5, brk: .3, asym: .1, rum: 1.5, nosT: [.024, .0155, .6, 1, 0]},
  gutek: {wz: .97, glowa: 1.24, gy: .99, gz: 1.04, gw: .98, pol: 1.3, usz: 1.3, uszR: 1, oko: 70, roz: 106, tecz: 1, wu: 90, brg: 1.2, brk: .08, asym: -.35, zeby: true, rum: 1.3, nosT: [.028, .0165, .4, 1.1, 0]},
  roza: {dor: 1, sk: 1.37, nog: -.2, glowa: .8, dlon: .92, but: 1.06, st: .78, ch: .84, tl: .82, bk: .98, rc: .8, ng: .84, szyja: .04, sz: .72, gx: 1, gy: 1.12, gz: .93, gw: .84, br: .006, pol: .95, usz: .9, uszR: 1, nosT: [.04, .0138, .25, .9, .001], oko: 55, roz: 104, tecz: .84, wu: 64, brg: 1.15, brk: .14, asym: .75, pw: .14, rum: .8, klin: .004, gib: .6, warkocz: 1.1, czub: 1, gog: 1, brz: 0}};
export const WZORY = ['paski', 'raglan', 'kotek', 'dinozaur', 'stokrotki', 'serce', 'podkowa'], GLADKIE = ['raglan', 'kotek', 'dinozaur', 'serce']  ;
 
const kolo = (x, y, a, b = a, n = 10, f = 0) => Array.from({length: n}, (_, i) => [x + cos(i / n * TAU + f) * a, y + sin(i / n * TAU + f) * b]);
const KOT = d => [[-4.3 - d, .4], [-4.2 - d, 4.6 + d * 1.6], [-1.7, 3.1 + d], [1.7, 3.1 + d], [4.2 + d, 4.6 + d * 1.6], [4.3 + d, .4], [3.4 + d * .8, -2.4 - d * .6], [1.4, -3.6 - d], [-1.4, -3.6 - d], [-3.4 - d * .8, -2.4 - d * .6]];
const DINO = [[-6.4, -.6], [-4.6, .2], [-2.8, 1.5], [-.6, 2], [1.3, 1.5], [2.4, 3.2], [3, 4.8], [4.4, 5.4], [5.9, 4.6], [5.8, 3.6], [4.3, 3.4], [3.9, 1.4], [3.2, -.8], [3, -3.6], [1.5, -3.6], [1.2, -1.6], [-1, -1.6], [-1.3, -3.6], [-2.8, -3.6], [-3, -1.2], [-4.6, -1.2]], KOLCE = [[[-3.6, .8], [-3.2, 2.9], [-2, 1.7]], [[-1.7, 1.7], [-.8, 3.8], [.3, 1.8]], [[1.1, 1.7], [1.2, 3.8], [2.2, 2.9]]];
const POD = (r1, r2) => { const A = []; for (let i = 0; i <= 9; i++) { const a = -PI * .32 + PI * 1.64 * i / 9; A.push([cos(a) * r1, .4 + sin(a) * r1 * 1.1]); } for (let i = 9; i >= 0; i--) { const a = -PI * .32 + PI * 1.64 * i / 9; A.push([cos(a) * r2, .4 + sin(a) * r2 * 1.12]); } return A; };
const OBRAZY = {
  kotek: [['#3a2f3a', KOT(.7)], ['#f3a04a', KOT(0)], ['#f7c9b0', [[-3.7, 1.8], [-3.6, 3.7], [-2.2, 2.6]]], ['#f7c9b0', [[3.7, 1.8], [2.2, 2.6], [3.6, 3.7]]], ['#fff3df', kolo(0, -1.7, 2, 1.5, 8)], ['#2a1f2a', kolo(-1.9, .5, .62, .85, 7)], ['#2a1f2a', kolo(1.9, .5, .62, .85, 7)], ['#c8465a', [[-.7, -.8], [0, -1.7], [.7, -.8]]]],
  dinozaur: [...KOLCE.map(p => ['#f6c945', p]), ['#2f9a86', DINO], ['#1f2a38', kolo(4.6, 4.5, .42, .42, 6)], ['#8fd6bd', [[-1.4, .7], [-.4, 1.2], [.6, .7], [-.4, .1]]]],
  serce: [['#8fd0ea', [[0, -4.2], [3.4, -.6], [4.2, 1.6], [3.1, 3.3], [1.3, 3.3], [0, 1.9], [-1.3, 3.3], [-3.1, 3.3], [-4.2, 1.6], [-3.4, -.6]]], ['#ffffff', kolo(-2.2, 1.6, .7, 1, 6)]],
  podkowa: [['#e2b23c', POD(4.5, 2.7)], ...[[-3.5, 1.4], [3.5, 1.4], [-3.1, -1.4], [3.1, -1.4], [-1.9, 3.6], [1.9, 3.6]].map(([x, y]) => ['#5a2430', kolo(x, y, .4, .4, 4)])]};
 
export function nadruk(M, F, promien, off, co, th = 1) {
  const pkt = (z, y, d) => { const l = hypot(z, .125), D = [.125 / l, 0, z / l], t = promien(F, [0, y, 0], D) + off(y) + d; return [[D[0] * t, y, D[2] * t], D]; }, t0 = M.tusz, d0 = M.drobne; M.tusz = false; M.drobne = true;
  const figura = (P, kol, z0, y0, d, sk = .01, s0 = 0) => { const V = P.map(q => new T.Vector2(...q)); if (T.ShapeUtils.isClockWise(V)) V.reverse(); const b = M.p.length / 3; for (const q of V) { const [p, n] = pkt(z0 - q.x * sk, y0 + q.y * sk, d); M.pkt(...p, n, kol, y0 + q.y * sk > .8 ? 'piers' : 'tulow'); } for (const [a, c, e] of T.ShapeUtils.triangulateShape(V, [])) M.tr(b + a, b + c, b + e); };
  if (co === 'stokrotki') { for (const [a, y, r, f] of [[-.46, .915, .026, 0], [.5, .9, .024, .5], [.05, .835, .028, .2], [-.68, .79, .025, .7], [.72, .775, .026, .1], [-.16, .73, .024, .4], [-1.4, .87, .025, .3], [1.45, .85, .025, .6], [2.6, .84, .026, .2], [-2.6, .8, .026, .5]]) {
    const c = cos(a), q = sin(a), g = [-q, 0, c], wst = (r2, d, kol, n, plat) => { const b = M.p.length / 3, K = (u, v) => { const D = [c + g[0] * u / .13, 0, q + g[2] * u / .13], l = hypot(D[0], D[2]); D[0] /= l; D[2] /= l; const t = promien(F, [0, y + v, 0], D) + off(y + v) + d; M.pkt(D[0] * t, y + v, D[2] * t, D, kol, y + v > .8 ? 'piers' : 'tulow'); }; K(0, 0); for (let i = 0; i < n; i++) { const e = i / n * TAU + f, rr = plat && i % 2 ? r2 * .74 : r2; K(cos(e) * rr, sin(e) * rr); } for (let i = 0; i < n; i++) M.tr(b, b + 1 + (i + 1) % n, b + 1 + i); };
    wst(r, .006, '#fdfaf2', 16, 1); wst(r * .36, .009, '#f0b92e', 5, 0); } }
  else (OBRAZY[co] || []).forEach(([k, P], i) => figura(P, k, 0, .842, .007 + i * .0012, .0098 * th)); M.tusz = t0; M.drobne = d0;
}
export function wianek(M, zie = '#5f8a4a') {
  const N = 10, K = ['#fdf4ea', '#eaa0ac', '#fdf4ea', '#b9a2dc', '#f2b48c'], p = (f, r, dy = 0) => { const x = -.016 + cos(f) * r, z = sin(f) * r * .99; return [x, 1.268 + dy + (x + .016) * .2, z]; }, t0 = M.tusz; M.tusz = false; M.rura(Array.from({length: 15}, (_, i) => ({p: p(i / 14 * TAU, .134), a: .011, b: .008, k: i % 2 ? zie : '#7da55c', w: 'glowa', bok: [0, 1, 0]})), 4, {zam: [0, 0]}); M.tusz = t0;
  for (let i = 0; i < N; i++) { const f = i / N * TAU + .1, c = p(f, .143, .004), k = K[i % 5], r = i % 5 === 1 || i % 5 === 4 ? .0255 : .031, os = [0, -f, -PI / 2 + .35]; M.kula(c, [r, .0115, r], (x, y, z) => cos(atan2(z, x) * 3) > 0 ? k : [...k.matchAll(/[0-9a-f]{2}/g)].reduce((q, h) => q + Math.round(parseInt(h[0], 16) * .84).toString(16).padStart(2, '0'), '#'), 'glowa', {nx: 6, ny: 3, obr: os}); M.tusz = false; const d = [cos(f) * .011, .004, sin(f) * .011]; M.kula([c[0] + d[0], c[1] + d[1], c[2] + d[2]], [.0085, .006, .0085], '#f0c040', 'glowa', {nx: 5, ny: 2, obr: os}); M.tusz = t0; }
}
