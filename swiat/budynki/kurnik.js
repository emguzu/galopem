 
 
 
 
 
 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
import {Zbior, Widok, ustawGrunt, losy, mix, ogr, gl, RAD, PI, TAU, sin, cos, min, max, abs, hypot, floor, ceil, round, atan2} from '../miejsca/baza.js';

 
const KAT = -45.95, CK = cos(KAT * RAD), SK = sin(KAT * RAD), B11 = [175.65, 124.3];
const P0 = [B11[0] - 12.4 * CK - .3 * SK, B11[1] - 12.4 * SK + .3 * CK];
export const GDZIE = {x: P0[0], y: P0[1], kat: KAT, z: 0}, L = 12.95, W = 7.4;  
export const naPlan = (u, v) => [P0[0] + u * CK - v * SK, P0[1] + u * SK + v * CK];
export const zPlanu = (x, y) => { const a = x - P0[0], b = y - P0[1]; return [a * CK + b * SK, -a * SK + b * CK]; };
const ZA = 3.45, DH = 3.12, GM = .46;  
 
const WY = {u0: 4.9, u1: 12.55, v1: 11.6, h: 2.05, br: [9.35, 10.75]}, doTylu = (u, v) => [L - u, W - v], tylPlan = (u, v) => naPlan(L - u, W - v);  
const DOM = {u0: 10.05, u1: 12.2, v0: 8.2, v1: 10.05, z: 1.3, zs: 2.3}, KLAPKA = {s0: 4.55, s1: 5.2, d: .48, g: 1.12};  
const GRZ = {v: W - 9.15, z: 1.5, u0: 3.25, u1: 7.45}, LIPA = [3.8, 10.2];
const KAM = ['#8d8a86', '#a39a8c', '#7d848a', '#b08a7e', '#9a8f80', '#b3a48f', '#807c7c', '#a06a58', '#b9826c', '#a89a6a', '#8a6a62', '#9da3a4'], CEG = ['#ab6148', '#b8745a', '#9c5540'], ZAPR = '#cfc3ac', TYNK = '#d3bf9b', DRE = '#a5805a', SZARE = '#9c8c78', CZ = '#3a3d40', DACH = '#bb5a3e', BUD = '#6f8798';

 
 
const LICO = {B: (s, z, d = 0) => [L - s, W + d, z], A: (s, z, d = 0) => [s, -d, z], K: (s, z, d = 0) => [-d, W - s, z]};
const czw = (z, f, s0, z0, s1, z1, d, o) => z.quad(f(s0, z0, d), f(s1, z0, d), f(s1, z1, d), f(s0, z1, d), o);
function plaszcz(z, f, dl, O, o, dol = -.5) {
  const X = [0, dl, ...O.flatMap(q => [q.s0, q.s1])].sort((a, b) => a - b);
  for (let i = 1; i < X.length; i++) { const a = X[i - 1], b = X[i]; if (b - a < .01) continue; const q = O.find(q => q.s0 < b - .01 && q.s1 > a + .01); if (!q) czw(z, f, a, dol, b, ZA, 0, o); else { if (q.d > dol) czw(z, f, a, dol, b, q.d, 0, o); czw(z, f, a, q.g, b, ZA, 0, o); } }
}
 
function wneka(z, f, {s0, s1, d, g}, w, o) {
  z.quad(f(s0, d, 0), f(s0, d, -w), f(s0, g, -w), f(s0, g, 0), o); z.quad(f(s1, d, -w), f(s1, d, 0), f(s1, g, 0), f(s1, g, -w), o);
  z.quad(f(s0, d, 0), f(s1, d, 0), f(s1, d, -w), f(s0, d, -w), {...o, ton: 1.12}); z.quad(f(s0, g, -w), f(s1, g, -w), f(s1, g, 0), f(s0, g, 0), {...o, ton: .6});
}
 
function okno(z, f, q, {opaska = 1, np = 2, nz = 3} = {}) {
  const {s0, s1, d, g} = q; wneka(z, f, q, .28, {c: opaska ? CEG[0] : '#c9b592', t: opaska ? 'mur' : 'glina'}); z.szyba(f(s0, d, -.24), f(s1, d, -.24), f(s1, g, -.24), f(s0, g, -.24), {c: '#5d7480'});
  z.osobno(() => { for (let i = 0; i <= np + 1; i++) { const s = mix(s0 + .03, s1 - .03, i / (np + 1)); z.belka(f(s, d, -.2), f(s, g, -.2), i % (np + 1) ? .03 : .06, {c: CZ, bezk: 1}); } for (let i = 0; i <= nz + 1; i++) { const h = mix(d + .03, g - .03, i / (nz + 1)); z.belka(f(s0, h, -.2), f(s1, h, -.2), i % (nz + 1) ? .03 : .06, {c: CZ, bezk: 1}); } }, () => czw(z, f, (s0 + s1) / 2 - .03, d, (s0 + s1) / 2 + .03, g, -.2, {c: CZ}));
  if (opaska) { for (const [a, b] of [[s0 - .24, s0], [s1, s1 + .24]]) czw(z, f, a, d, b, g, .035, {c: z.z(...CEG), t: 'mur'}); czw(z, f, s0 - .3, g, s1 + .3, g + .3, .045, {c: CEG[1], t: 'mur', rz: 1}); }
  z.belka(f(s0 - .1, d - .04, .02), f(s1 + .1, d - .04, .02), .2, {c: '#a49a8c', t: 'beton'}, .08);
}
 
function polne(z, f, s0, s1, z0, z1, O, luz, g, l) {
  const K = [], poza = (s, h) => O.some(q => s > q.s0 - luz && s < q.s1 + luz && h > q.d - luz && h < q.g + luz), kols = KAM.map(c => new T.Color(c)), mech = new T.Color('#7d8a3c'), poro = new T.Color('#b39a45');
  for (const [r, n] of [[.44, 26], [.35, 60], [.27, 130], [.2, 260], [.14, 420]]) for (let i = 0; i < n * (s1 - s0) * (z1 - z0) / 24; i++) { const s = mix(s0 + .05, s1 - .05, l()), h = mix(z0 + .05, z1 - .05, l()); if (!poza(s, h) && !K.some(q => hypot(q[0] - s, (q[1] - h) * 1.15) < (q[2] + r) * .86)) K.push([s, h, r]); }
  const a = f(0, 0), b = f(1, 0), c = f(0, 0, 1), X = [b[0] - a[0], b[1] - a[1]], N = [c[0] - a[0], c[1] - a[1]];
  for (const q of K) {
    let W = [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]; const tnij = (nx, ny, d) => { const P = []; for (let i = 0; i < W.length; i++) { const A = W[i], B = W[(i + 1) % W.length], da = A[0] * nx + A[1] * ny - d, db = B[0] * nx + B[1] * ny - d; if (da <= 0) P.push(A); if (da < 0 !== db < 0 && abs(da - db) > 1e-9) P.push([mix(A[0], B[0], da / (da - db)), mix(A[1], B[1], da / (da - db))]); } W = P; };
    for (const p of K) { if (p === q) continue; const x = p[0] - q[0], y = p[1] - q[1], d = hypot(x, y); if (d > 1.5) continue; tnij(x / d, y / d, (q[0] * x + q[1] * y) / d + (d * d + q[2] * q[2] - p[2] * p[2]) / (2 * d) - .022); }
    for (const o of O) { const e = luz - .16, L = [[1, 0, o.s0 - e], [-1, 0, -(o.s1 + e)], [0, 1, o.d - e], [0, -1, -(o.g + e)]]; let m = null, mw = -1e9; for (const p of L) { const w = p[2] - p[0] * q[0] - p[1] * q[1]; if (w > mw) { mw = w; m = p; } } tnij(...m); }
     
    if (W.length < 3) continue; const cs = W.reduce((e, p) => e + p[0], 0) / W.length, ch = W.reduce((e, p) => e + p[1], 0) / W.length, rs = W.map(p => hypot(p[0] - cs, p[1] - ch)), sr = rs.reduce((e, v) => e + v, 0) / rs.length; if (sr < .07) continue;
    W = W.map((p, i) => { const k = rs[i] > sr * 1.18 ? sr * 1.18 / rs[i] : 1; return [cs + (p[0] - cs) * k, ch + (p[1] - ch) * k]; });
    const kk = kols[floor(l() * kols.length) % kols.length].clone(), w = l(); if (w < .1) kk.lerp(mech, .3 + l() * .3); else if (w < .24) kk.lerp(poro, .25 + l() * .35); const kol = [kk.r, kk.g, kk.b], j = .86 + l() * .34, gb = g * (.6 + l() * .8), u0 = l() * 4;
    const V = (s, h, d, wn, js) => { const p = f(s, h, d), x = (s - cs) / sr, y = (h - ch) / sr; return z.v(p[0], p[1], p[2], N[0] + X[0] * x * wn, N[1] + X[1] * x * wn, y * wn, u0 + s, ogr(.5 - (h - ch) * .55), 7, kol, j * js); }, o = V(cs + (l() - .5) * sr * .4, ch + sr * .12, gb, 0, 1.06), I = W.map(p => V(p[0], p[1], .008, .62, .84 + .2 * ogr((p[1] - ch) / sr, -1, 1)));
    for (let i = 0; i < I.length; i++) z.tr(o, I[i], I[(i + 1) % I.length]);
  }
}
function mury(z) {
  const lk = losy(303);
  const okB = {s0: L - 3.2, s1: L - 2.05, d: 1, g: 2.35}, drz = {s0: L - 9.35, s1: L - 8.25, d: 0, g: 2.1}, okA = [{s0: 3, s1: 3.85, d: 1.25, g: 2.55}, {s0: 8.55, s1: 9.35, d: 1.25, g: 2.55}], wr = {s0: 10.05, s1: 12.15, d: .05, g: 2.3};
  const kam = {c: ZAPR, t: 'glina', rz: 2}, dal = {c: '#b5aa9d', t: 'otoczaki', rz: 3}, O = {B: [okB, drz], A: [...okA, wr, KLAPKA], K: []}, dl = {A: L, B: L, K: W};
   
  const POLA = [[.25, 3.3, .3, 2.35], [4.95, 6.95, .15, 2.35], [7.35, 9.2, .15, 2.3], [11.25, 12.7, .15, 2.45]];
  plaszcz(z, LICO.B, L, O.B, {c: TYNK, t: 'glina', j: .05}); for (const [a, b, c, e] of POLA) z.osobno(() => czw(z, LICO.B, a, c, b, e, .012, kam), () => czw(z, LICO.B, a, c, b, e, .02, dal));
  z.blisko(() => { for (const [a, b, c, e] of POLA) polne(z, (s, h, d) => LICO.B(s, h, (d || 0) + .012), a, b, c, e, O.B, .1, .05, lk); });
  for (const st of ['A', 'K']) {
    const f = LICO[st];
    z.osobno(() => plaszcz(z, f, dl[st], O[st], kam), () => plaszcz(z, f, dl[st], O[st], dal)); z.blisko(() => polne(z, f, .1, dl[st] - .1, -.12, ZA, O[st], .42, .065, lk));
  }
   
  for (const y of [0, W]) for (let i = 0, h = -.2; h < 2.5; i++, h += .5) z.box(i % 2 ? .3 : .2, y + (y ? -1 : 1) * (i % 2 ? .2 : .3), h, i % 2 ? .75 : .55, i % 2 ? .55 : .75, .47, {c: z.z('#9c9890', '#8f8a84', '#aa9c8a'), t: 'kamien', j: .16});
  z.wiel([[L, 0, -.5], [L, W, -.5], [L, W, ZA], [L, 0, ZA]], {c: CEG[0], t: 'mur'});
  {  
    z.blisko(() => { for (let i = 0; i < 26; i++) { const s = lk() * (L - .5) + .1, h = 2.62 + lk() ** 1.6 * .7; czw(z, LICO.B, s, h, s + .2 + lk() * .16, h + .085, .014, {c: z.z(...CEG), t: 'mur', j: .3}); } });
  }
  {  
    const f = LICO.A, {s0, s1, d, g} = KLAPKA, m = (s0 + s1) / 2; wneka(z, f, KLAPKA, .34, {c: '#c9b592', t: 'glina'}); czw(z, f, s0, d, s1, g, -.34, {c: '#33261f'}); for (const s of [s0 - .06, s1 + .06]) z.belka(f(s, d - .1, .04), f(s, g + .62, .04), .12, {c: '#f1e9d6', bezk: 1}, .07); z.belka(f(s0 - .14, g + .05, .05), f(s1 + .14, g + .05, .05), .07, {c: '#f1e9d6'}, .1); z.belka(f(s0 - .14, d - .05, .06), f(s1 + .14, d - .05, .06), .16, {c: '#d9c8a4'}, .07);
    czw(z, f, s0 - .02, g + .1, s1 + .02, g + .58, .03, {c: '#66835f', t: 'deski', obr: true}); z.blisko(() => z.rura([f(m, g + .56, .05), f(m, g + .86, .05)], .012, 4, {c: '#d9c8a4'}));
    const [x, , ] = f(m, 0), dol = z.H0(x, -RAMPA) + .05; z.quad([x - .27, -RAMPA, dol], [x + .27, -RAMPA, dol], [x + .27, -.02, d], [x - .27, -.02, d], {c: '#c49a6a', t: 'deski', obr: true, dwa: 1}); for (let i = 1; i < 8; i++) { const q = i / 8; z.belka([x - .27, mix(-RAMPA, -.02, q), mix(dol, d, q) + .02], [x + .27, mix(-RAMPA, -.02, q), mix(dol, d, q) + .02], .045, {c: '#e2c092', bezk: 1}, .035); }
  }
  okno(z, LICO.B, okB, {opaska: 0, np: 2, nz: 4}); for (const q of okA) okno(z, LICO.A, q, {np: 1, nz: 2});
  {  
    const f = LICO.A; wneka(z, f, wr, .2, {c: CEG[1], t: 'mur'}); czw(z, f, wr.s0, wr.d, wr.s1, wr.g, -.16, {c: '#66835f', t: 'deski', rz: 4, obr: true}); for (const [a, b] of [[wr.s0 - .28, wr.s0], [wr.s1, wr.s1 + .28]]) czw(z, f, a, 0, b, wr.g, .04, {c: z.z(...CEG), t: 'mur'}); czw(z, f, wr.s0 - .36, wr.g, wr.s1 + .36, wr.g + .32, .05, {c: CEG[1], t: 'mur', rz: 1});
    z.osobno(() => { for (const e of [0, 1]) { const a = wr.s0 + .05 + e * 1.03, b = a + .97; for (const h of [.35, 2]) czw(z, f, a, h, b, h + .13, -.13, {c: '#53704f'}); z.belka(f(e ? b - .05 : a + .05, .45, -.13), f(e ? a + .05 : b - .05, 2, -.13), .12, {c: '#53704f', bezk: 1}, .03); const s = (a + b) / 2; for (const m of [1, -1]) { const P = [[0, -.13], [.12, .03], [.1, .1], [.05, .12], [0, .08]].map(([x, y]) => f(s + x * m, 1.75 + y, -.115)); z.wiel(m > 0 ? P : P.reverse(), {c: '#f0dcae', ton: 1}); } } });
  }
  {  
    const f = LICO.B, {s0, s1, g} = drz, D = -1.5, q = {c: '#6d4f38', t: 'deski'}, um = L - (s0 + s1) / 2; wneka(z, f, drz, .4, {c: '#c9b592', t: 'glina'});
    z.quad(f(s0 - .2, 0, -.4), f(s0 - .2, 0, D), f(s0 - .2, 2.3, D), f(s0 - .2, 2.3, -.4), q); z.quad(f(s1 + .2, 0, D), f(s1 + .2, 0, -.4), f(s1 + .2, 2.3, -.4), f(s1 + .2, 2.3, D), q); czw(z, f, s0 - .2, 0, s1 + .2, 2.3, D, {...q, c: '#87613f'}); z.quad(f(s0 - .2, .02, -.05), f(s1 + .2, .02, -.05), f(s1 + .2, .02, D), f(s0 - .2, .02, D), {c: '#d8b25c', t: 'slama'});
    z.blisko(() => { z.box(um, W - 1.32, .75, 1.3, .3, .05, {c: DRE, t: 'deski'}); for (const e of [-.4, 0, .38]) z.tocz(um + e, W - 1.32, .8, [[.1, 0], [.12, .2], [.06, .26]], 7, {c: e ? '#cfd6d2' : '#b5503c', t: 'metal'}); });
    z.belka(f(s0 - .1, g + .08, .03), f(s1 + .1, g + .08, .03), .2, {c: '#7d5c40'}, .16); for (const s of [s0 - .05, s1 + .05]) z.belka(f(s, 0, .02), f(s, g, .02), .12, {c: '#8a6748'}, .08);
    z.w(...f(s0 - .03, 0, .06), -14, () => z.box(0, .5, .04, .05, 1.04, 2, {c: '#d9cfba', t: 'deski', spod: 1}));
    const [lx, ly] = f(s0 + .55, 0, .3); z.blisko(() => z.rura([[lx, W, 2.62], [lx, W + .2, 2.72], [lx, ly, 2.6]], .02, 5, {c: CZ})); z.tocz(lx, ly, 2.46, [[.15, 0], [.05, .13], [0, .15]], 8, {c: '#3f5a4c', t: 'metal'}); z.zar(() => z.tocz(lx, ly, 2.38, [[0, 0], [.055, .04], [.04, .1]], 6, {c: '#ffdf9a'}), lx, ly, 2.2, {r: 7, moc: 1.1});
  }
}
 
function dach(z) {
  const a = GM, papa = {c: '#77736a', t: 'beton', rz: 3, j: .05}; z.quad([a, a, DH], [L - .1, a, DH], [L - .1, W - a, DH], [a, W - a, DH], papa); const we = {c: '#a9967a', t: 'glina'};
  z.quad([a, W - a, DH], [L, W - a, DH], [L, W - a, ZA], [a, W - a, ZA], we); z.quad([L, a, DH], [a, a, DH], [a, a, ZA], [L, a, ZA], we); z.quad([a, a, DH], [a, W - a, DH], [a, W - a, ZA], [a, a, ZA], we);
  const boki = [[0, 0, L, 0], [0, W, L, W], [0, 0, 0, W]]; for (const [i, [x0, y0, x1, y1]] of boki.entries()) {
    const dl = hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / dl, dy = (y1 - y0) / dl, nx = i === 2 ? 1 : 0, ny = i === 0 ? 1 : i === 1 ? -1 : 0, m = GM / 2;
    z.osobno(() => { for (let s = .05; s < dl - .1;) { const w = min(dl - s, z.los(.42, 1.05)), h = z.los(.05, .2) + (z.l() < .22 ? .12 : 0), kam = z.l() < .4, q = s + w / 2; z.box(x0 + dx * q + nx * m, y0 + dy * q + ny * m, ZA - .02, dx ? w : GM + .04, dy ? w : GM + .04, h, {c: kam ? z.z(...KAM) : z.z(...CEG), t: kam ? 'kamien' : 'mur', j: .3}); s += w; } }, () => z.box((x0 + x1) / 2 + nx * m, (y0 + y1) / 2 + ny * m, ZA - .02, dx ? dl : GM, dy ? dl : GM, .13, {c: '#a27a66', t: 'mur'}));
  }
  z.blisko(() => { for (let i = 0; i < 9; i++) z.glaz(z.los(1, L - 1), z.los(1, W - 1), DH, z.los(.25, .6), z.los(.2, .45), .035, {d: 0, c: z.z('#7f8c44', '#93994e', '#6d7f3c')}); });
  z.belka([1.1, W - .24, ZA + .2], [5.4, W - .24, ZA + .2], .2, {c: '#9a8468', kon: '#c9b08a'}, .16);
}
const RAMPA = 1.55, KOSZ = [4, W + .42, .57];  

 
function drabinka(z, a, b, w, n, c = DRE) {
  const d = hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / d * w / 2, y = (b[0] - a[0]) / d * w / 2; for (const s of [-1, 1]) z.belka([a[0] + x * s, a[1] + y * s, a[2]], [b[0] + x * s, b[1] + y * s, b[2]], .05, {c}, .07);
  z.osobno(() => { for (let i = 1; i < n; i++) { const p = [0, 1, 2].map(e => mix(a[e], b[e], i / n)); z.belka([p[0] - x * 1.25, p[1] - y * 1.25, p[2]], [p[0] + x * 1.25, p[1] + y * 1.25, p[2]], .04, {c: '#c19a6c'}, .035); } });
}
function wybieg(z, H, sia) {
  const {u0, u1, v1, h, br} = WY, g = (u, v) => H(...tylPlan(u, v)) - GDZIE.z, sl = (u, v) => z.box(u, v, g(u, v) - .15, .12, .12, h + .2, {c: SZARE, t: 'belka', gora: {c: '#c9b79c'}});
  const gu = [u0, 6.85, 8.8, 10.7, u1];  for (const u of gu) sl(u, v1); for (const [u, v] of [[u0, W + .1], [u0, br[0]], [u0, br[1]], [u1, W + .1], [u1, 9.2]]) sl(u, v);
  const pas = (a, b) => { const ga = g(...a), gb = g(...b); for (const [t, s] of [[h - .05, .1], [1, .045]]) z.belka([...a, ga + t], [...b, gb + t], .05, {c: '#c4b095', bezk: 1}, s); z.belka([...a, ga + .1], [...b, gb + .1], .05, {c: '#8c7a66', bezk: 1}, .24); sia.pole([...a, ga + .1], [...b, gb + .1], h - .15); };
  for (let i = 1; i < gu.length; i++) pas([gu[i - 1], v1], [gu[i], v1]); pas([u0, W + .1], [u0, br[0]]); pas([u1, W + .1], [u1, 9.2]); pas([u1, 9.2], [u1, v1]);
  {  
    const G0 = g(u0, br[1]), d = G0 + .12; for (const v of br) z.box(u0, v, G0 + h, .12, .12, .3, {c: SZARE, t: 'belka'}); z.belka([u0, br[0] - .2, d + 2.2], [u0, br[1] + .2, d + 2.2], .12, {c: SZARE}, .14);
    const a = [u0 - .06, br[1]], k = 24 * RAD, b = [a[0] - cos(k) * 1.25, a[1] + sin(k) * 1.25]; for (const p of [a, b]) z.belka([...p, G0 + .12], [...p, G0 + 1.95], .07, {c: '#c19a6c'}); for (const t of [.15, 1.05, 1.92]) z.belka([...a, G0 + t], [...b, G0 + t], .06, {c: '#c19a6c', bezk: 1}, .08); z.belka([...a, G0 + .2], [...b, G0 + 1.05], .05, {c: '#c19a6c', bezk: 1}); sia.pole([...a, G0 + .15], [...b, G0 + .15], 1.8);
  }
   
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const a = mix(u0 + .05, u1 - .05, i / 6), b = mix(u0 + .05, u1 - .05, (i + 1) / 6), c = mix(W + .02, v1 - .05, j / 2), d = mix(W + .02, v1 - .05, (j + 1) / 2), q = (u, v) => [u, v, g(u, v) + .035]; z.quad(q(a, c), q(b, c), q(b, d), q(a, d), {c: '#c7a873', t: 'slama', rz: 2, j: .08}); }
  for (let u = u0 + .2; u < u1; u += z.los(.44, .68)) { const r = z.los(.15, .26); z.glaz(u, v1 + .2 + z.los(-.05, .06), g(u, v1 + .2) + r * .25, r * 1.15, r, r * .8, {d: 0, c: z.z(...KAM), mech: .5}); }
   
  const v = W - GRZ.v, gz = GRZ.z, gu0 = L - GRZ.u1, gu1 = L - GRZ.u0; z.belka([gu0 - .15, v, gz - .04], [gu1 + .1, v, gz - .04], .2, {c: '#c49a6a', kon: '#e2c092'}, .07); for (const u of [gu0, gu1]) for (const s of [-1, 1]) z.belka([u, v + s * .38, g(u, v) - .05], [u, v + s * .04, gz - .06], .07, {c: SZARE, bezk: 1}); drabinka(z, [6.6, v + 1.15, g(6.6, v + 1.15)], [6.6, v + .08, gz], .34, 7);
  {  
    const d = DOM, um = (d.u0 + d.u1) / 2, vm = (d.v0 + d.v1) / 2, du = d.u1 - d.u0, dv = d.v1 - d.v0; for (const u of [d.u0 + .1, d.u1 - .1]) for (const w of [d.v0 + .1, d.v1 - .1]) z.box(u, w, g(u, w) - .1, .12, .12, d.z - g(u, w) + .1, {c: SZARE, t: 'belka'});
    z.box(um, vm, d.z, du, dv, d.zs - d.z, {c: BUD, t: 'deski', spod: 1}); z.box(um - .22, vm, d.z - .06, du + .62, dv + .16, .07, {c: '#b08a60', t: 'deski', spod: 1});
    z.box(um, vm, d.zs, du + .16, dv + .16, .05, {c: '#4d565c', t: 'metal'});
    {  
      const a0 = 9.6, a1 = u1 + .3, b0 = W + .03, b1 = v1 + .28, h0 = 3.02, h1 = 2.66, zz = (q, e = 0) => mix(h0, h1, (q - b0) / (b1 - b0)) + e, BL = '#a7aba8'; for (const u of [a0 + .12, u1]) { z.box(u, v1, g(u, v1) + h, .12, .12, zz(v1) - g(u, v1) - h - .06, {c: SZARE, t: 'belka'}); z.belka([u, b0, zz(b0, -.07)], [u, b1 - .05, zz(b1, -.07)], .08, {c: '#8b6546', bezk: 1}, .12); } z.box(a0 + .12, v1, g(a0 + .12, v1) - .1, .12, .12, h + .2, {c: SZARE, t: 'belka'}); z.belka([a0, v1, zz(v1, -.14)], [a1, v1, zz(v1, -.14)], .1, {c: '#8b6546'});
      z.osobno(() => { const n = 16, w = (a1 - a0) / n; for (let i = 0; i < n; i++) { const x = a0 + i * w, e = i % 2 ? .05 : 0, f = .05 - e; z.quad([x + w, b0, zz(b0, f)], [x, b0, zz(b0, e)], [x, b1, zz(b1, e)], [x + w, b1, zz(b1, f)], {c: i % 7 === 3 ? '#8f948f' : BL, t: 'metal', ton: i % 2 ? 1.05 : .9, dwa: 1}); } }, () => z.quad([a1, b0, zz(b0, .03)], [a0, b0, zz(b0, .03)], [a0, b1, zz(b1, .03)], [a1, b1, zz(b1, .03)], {c: BL, t: 'metal', dwa: 1}));
    }
    z.osobno(() => {
      const bi = '#f1e9d6', u = d.u0 - .012; z.quad([u, vm + .26, d.z + .02], [u, vm - .26, d.z + .02], [u, vm - .26, d.z + .66], [u, vm + .26, d.z + .66], {c: '#2e2524', ton: 1}); for (const s of [-1, 1]) z.belka([u - .01, vm + s * .3, d.z], [u - .01, vm + s * .3, d.z + .72], .07, {c: bi, bezk: 1}, .04); z.belka([u - .01, vm - .34, d.z + .72], [u - .01, vm + .34, d.z + .72], .04, {c: bi, bezk: 1}, .08);
      for (const a of [um - .5, um + .5]) { const w = d.v1 + .012, b = .32; z.do_('szyba', () => z.quad([a + b / 2, w, d.z + .35], [a - b / 2, w, d.z + .35], [a - b / 2, w, d.z + .8], [a + b / 2, w, d.z + .8], {c: '#5d7480'})); for (const s of [-1, 1]) z.belka([a + s * b / 2, w + .01, d.z + .32], [a + s * b / 2, w + .01, d.z + .84], .05, {c: bi, bezk: 1}, .03); for (const q of [.33, .575, .82]) z.belka([a - b / 2, w + .01, d.z + q], [a + b / 2, w + .01, d.z + q], q === .575 ? .03 : .05, {c: bi, bezk: 1}, .03); z.box(a, w + .09, d.z + .2, .46, .16, .11, {c: '#b5503c'}); for (let i = 0; i < 4; i++) z.glaz(a - .17 + i * .11, w + .1, d.z + .34, .08, .08, .07, {d: 0, c: z.z('#e8607c', '#f2a0b0', '#7f9a4c')}); }
    }); drabinka(z, [d.u0 - 1.35, vm, g(d.u0 - 1.35, vm)], [d.u0 - .42, vm, d.z], .36, 7);
  }
  {  
    const a = 5.25, n = 4, w = .46, b = a + n * w, m = (a + b) / 2; for (const [q, i0] of [[.62, 0], [1.14, 1]]) {
      z.box(m, W + .24, q, n * w + .06, .46, .46, {c: '#c49a6a', t: 'deski', spod: 1, pom: 'p'}); z.box(m, W + .52, q - .02, n * w + .1, .05, .1, {c: DRE, spod: 1});
      for (let i = 0; i < n; i++) { const u = a + (i + .5) * w, y = W + .473, l = u + w / 2, p = u - w / 2; z.quad([l - .03, y, q + .03], [p + .03, y, q + .03], [p + .03, y, q + .43], [l - .03, y, q + .43], {c: '#4a3428', ton: 1}); z.osobno(() => { z.quad([l - .03, y + .02, q + .03], [p + .03, y + .02, q + .03], [p + .05, y + .015, q + .17], [l - .05, y + .015, q + .15], {c: '#e0b95e', t: 'slama', rz: 1}); if ((i + i0) % 2) for (const e of [-.07, .05]) z.glaz(u + e, y + .02, q + .185, .045, .04, .055, {d: 0, nr: 3, c: e > 0 ? '#f6e7d2' : '#d9a378'}); }); }
    }
    z.quad([b + .1, W + .62, 1.62], [a - .1, W + .62, 1.62], [a - .1, W + .02, 1.84], [b + .1, W + .02, 1.84], {c: '#a7aba8', t: 'metal', dwa: 1}); z.blisko(() => { for (const u of [a, b]) z.belka([u, W + .45, g(u, W + .45)], [u, W + .45, .62], .06, {c: SZARE}); drabinka(z, [m, W + 1.15, g(m, W + 1)], [m, W + .56, .62], .26, 4); });
  }
  {  
    const [a, b] = [7.4, 10.15], G0 = g(a, b); z.tocz(a, b, G0, [[.3, 0, '#d0533a'], [.3, .07, '#d0533a'], [.17, .1, '#3a3d40'], [.19, .42, '#3a3d40'], [.23, .43, '#e06a3a'], [.05, .56, '#e06a3a'], [0, .57]], 10, {}); const [c, d] = [9.35, 10.2]; z.tocz(c, d, .55, [[.2, 0, '#cf3b30'], [.21, .06, '#cf3b30'], [.13, .08, '#f1efe8'], [.13, .36, '#f1efe8'], [.05, .44, '#cf3b30'], [0, .45]], 9, {});
    z.blisko(() => { z.rura([[c, d, 1], [c, d, h - .1]], .008, 3, {c: '#777', bezk: 1}); z.belka([c, 9.2, h - .06], [c, 11, h - .06], .05, {c: SZARE}); for (const v of [9.2, 11]) z.belka([c, v, g(c, v) - .05], [c, v, h - .04], .06, {c: SZARE});   }); z.tocz(6.2, 10.35, g(6.2, 10.35) + .02, [[.2, 0], [.16, .09], [.13, .09], [.1, .03], [0, .03]], 9, {c: '#c9d0d2', t: 'metal'}); z.bal([8.65, 9.75, g(8.65, 9.75) + .1], [9.4, 9.5, g(9.4, 9.5) + .1], .1, {c: '#8a7560'});
  }
}
 
function przed(z, H) {
  const g = (u, v) => H(...naPlan(u, v)) - GDZIE.z;
  {
    const a = 3.55, b = W + .42, G0 = g(a, b); z.box(a, b, G0 + .4, 1.5, .4, .06, {c: '#c49a6a', t: 'deski', spod: 1}); for (const e of [-.55, .55]) z.box(a + e, b, G0 - .05, .1, .34, .46, {c: SZARE, t: 'belka'});
    z.blisko(() => { z.tocz(a + .45, b, G0 + .46, [[.17, 0], [.22, .16], [.19, .16], [.16, .1], [0, .1]], 9, {c: '#b98a54', t: 'plecionka'}); }); KOSZ[2] = G0 + .57;  
    z.tocz(.75, W + .5, g(.8, W + .5) - .05, [[.3, 0], [.36, .4], [.3, .85], [.27, .85], [0, .78]], 11, {c: '#7f8d86', t: 'deski'}); z.box(1.9, W + .32, g(1.9, W + .3) - .02, 1, .42, .42, {c: '#3f5068', t: 'deski'});
  }
}

 
export const STOSY = [{u0: 4.45, u1: 7.75, h: 2}, {u0: 8.2, u1: 11, h: 1.6}, {u0: 11.45, u1: 14.35, h: 2}];  
const JASK = ['#fff3d8', '#e8c391', '#f0cf9c', '#dcb380'], FS = 8.45, na11 = (u, s) => [B11[0] + u * CK - s * SK, B11[1] + u * SK + s * CK];
function drewno(z, H, z0, czo) {
  const g = (u, s) => H(...na11(u, s)) - z0, JAS = ['#d9b27a', '#cfa468', '#e2c08c', '#c4965c', '#d6a872'], serce = (x, y) => { x = abs(x) / .74; y = y / .74 + .1; return (x * x + y * y - .42) ** 3 - x * x * y * y * y < 0; };
  STOSY.forEach(({u0, u1, h}, k) => {
    const um = (u0 + u1) / 2, G0 = min(g(u0, FS), g(u1, FS)), G1 = max(g(u0, FS), g(u1, FS)) + .14, gora = u => G1 + h - .12 * abs(sin((u - u0) * 1.7 + k)), dl = u1 - u0;
    for (const s of [FS - .42, FS - .06]) z.belka([u0 - .1, s, G1 - .06], [u1 + .1, s, G1 - .06], .12, {c: SZARE}); for (const u of [u0, um, u1]) z.box(u, FS - .24, G0 - .1, .14, .6, G1 - G0 - .02, {c: SZARE, t: 'belka'});
    for (const u of [u0 - .07, u1 + .07]) { for (const s of [FS - .5, FS + .02]) z.belka([u, s, G1 - .1], [u, s, G1 + h + .12], .08, {c: '#8b6546'}); z.belka([u, FS - .5, G1 + h * .72], [u, FS + .02, G1 + h * .72], .05, {c: '#8b6546', bezk: 1}); }
    z.box(um, FS - .25, G1, dl, .46, h - .16, {c: '#5a4333', t: 'kora'});  
    czo.pole([u0, G1 + z0, u1, G1 + h - .06 + z0], JASK[k], k); if (!k) { const S = Array.from({length: 18}, (_, i) => { const a = PI / 2 + (i + .5) / 18 * TAU; let q = .1; while (q < 1.3 && serce(cos(a) * q, sin(a) * q + .02)) q += .02; return [cos(a) * q, sin(a) * q + .02]; }); czo.ksztalt(S.map(([x, y]) => [um + x, G1 + 1.02 + z0 + y]), [um, G1 + 1.0 + z0], '#d9483c', k); }
    z.blisko(() => {
      const n = round(dl / .235), w = dl / n; let y = G1; for (let r = 0; ; r++) {
        const hr = z.los(.17, .21); if (y + hr > G1 + h + .05) break;
        for (let i = 0; i < n; i++) {
          const a = u0 + i * w + (r % 2 ? .06 : 0), b = min(u1 + .03, a + w), m = (a + b) / 2; if (y + hr > gora(m) + .07) continue; const j = () => z.los(0, .035), d = FS + z.los(.015, .085), kl = z.l(), Q = [[b - .012 - j(), y + j() * .6], [a + .012 + j(), y + j() * .6], [a + .01 + j(), y + hr - .012 - j()], [b - .01 - j(), y + hr - .012 - j()]], A = Q[2], B = Q[3];
          if (kl < .3) Q.splice(3, 1, [m, y + hr]); else if (kl < .5) Q.splice(0, 1, [b, y + hr * .45], [m, y]); z.wiel(Q.map(([p, q]) => [p, d, q]), {c: k === 0 && serce(m - um, y + hr / 2 - G1 - 1.02) ? z.z('#b02f2c', '#c23a30', '#9c2628') : z.z(...(k ? JAS : ['#ecd6aa', '#e4c992', '#f0dfba'])), j: .16});
          z.quad([B[0], d, B[1]], [A[0], d, A[1]], [A[0], d - .3, A[1]], [B[0], d - .3, B[1]], {c: '#8d7054', t: 'kora', rz: 1, j: .3});
        } y += hr;
      }
    });
  });
  {  
    const s = STOSY[1], u = s.u0 + .75, G0 = max(g(s.u0, FS), g(s.u1, FS)) + .16, y = FS + .1, pol = (r, c, d) => z.wiel([[-1, 0], [-1, .9], [-.6, 1.5], [0, 1.75], [.6, 1.5], [1, .9], [1, 0]].map(([a, b]) => [u + a * r, y + d, G0 + b * r]), {c, ton: 1}); z.blisko(() => { pol(.13, '#7a4a30', 0); pol(.1, '#d0533a', .012); z.glaz(u + .055, y + .02, G0 + .08, .014, .014, .014, {d: 0, c: '#f2d37a'}); z.box(u, y + .06, G0 - .05, .34, .16, .035, {c: '#a49a8c', t: 'kamien'}); });
  }
  {  
    const u = 10.9, s = 9.6, G0 = g(u, s); z.walec(u, s, G0 - .05, .3, .5, 10, {c: '#8a7560', t: 'kora', gora: '#e2c08c'}); for (let i = 0; i < 7; i++) { const a = i * 2.3, x = u + cos(a) * .55, y = s + sin(a) * .5; z.belka([x, y, G0 + .05], [x + sin(a) * .32, y + cos(a) * .3, G0 + .05], .12, {c: z.z(...JAS)}, .09); }
    z.w(9.55, 9.55, g(9.55, 9.55), 62, () => { z.box(0, 0, .34, .95, .62, .3, {c: '#5f7d5c', t: 'metal', zw: [1.12, 1.15], spod: 1}); z.os(.62, 0, .2, [[0, -.05], [.2, -.05], [.2, .05], [0, .05]], 10, {c: CZ, t: 'opona'}); for (const q of [-1, 1]) { z.belka([.62, q * .1, .2], [-1.05, q * .28, .5], .045, {c: DRE}); z.belka([-.35, q * .22, .36], [-.42, q * .24, 0], .045, {c: DRE, bezk: 1}); } for (let i = 0; i < 8; i++) { const y = -.21 + (i % 4) * .14, h = .66 + floor(i / 4) * .1; z.belka([-.38 + (i % 2) * .05, y, h], [.38, y, h + .02], .13, {c: z.z(...JAS), kon: '#ecd0a0'}, .1); } });
  }
}

 
let ATL; function atlas() {
  if (ATL) return ATL; const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'), l = losy(41);
  g.strokeStyle = 'rgba(226,230,222,.95)'; g.lineWidth = 1.7; for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, 256); g.moveTo(0, i * 16); g.lineTo(256, i * 16); g.stroke(); }
  g.clearRect(258, 0, 254, 256); const cx = 336, ZIE = ['#5f9e4a', '#83a344', '#36946a', '#a08c46', '#4aa57c', '#8a7446'];  
  const promien = (y, w, s, gr, k) => { g.strokeStyle = k || ZIE[floor(l() * 6)]; g.lineWidth = gr; const e = w * (.72 + l() * .42); g.beginPath(); g.moveTo(cx, y); g.quadraticCurveTo(cx + s * e * .55, y - e * .2, cx + s * e, y - e * (.55 + l() * .2)); g.stroke(); };
  for (let y = 262; y > 152; y -= 4.1) for (const s of [-1, 1]) promien(y, 20 + 34 * ogr((256 - y) / 104), s, 2.5);  
  for (let y = 160; y > 34; y -= 3.1) for (const s of [-1, 1]) promien(y, y > 90 ? 58 : 58 - (90 - y) * .45, s, 2.4); for (let i = 0; i < 26; i++) { const a = -PI * (.08 + .84 * i / 25), q = 44 + l() * 12; g.strokeStyle = ZIE[floor(l() * 6)]; g.lineWidth = 2.6; g.beginPath(); g.moveTo(cx, 62); g.lineTo(cx + cos(a) * q, 62 + sin(a) * q); g.stroke(); }
  g.strokeStyle = '#f2ead0'; g.lineWidth = 5; g.beginPath(); g.moveTo(cx, 256); g.lineTo(cx, 90); g.stroke();
  for (const [r, q, dy, k] of [[37, 41, 0, '#5f8f3c'], [34, 38, 0, '#d8c26a'], [28, 31, 1, '#b9853a'], [22, 24, 3, '#2ec0b4'], [13, 14, 6, '#1f2f9c']]) { g.fillStyle = k; g.beginPath(); g.ellipse(cx, 58 + dy, r, q, 0, 0, 7); g.fill(); } g.fillStyle = '#2ec0b4'; g.beginPath(); g.ellipse(cx, 53, 5, 5, 0, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.fillRect(404, 0, 108, 24);  
  g.save(); g.beginPath(); g.rect(404, 28, 108, 104); g.clip(); g.fillStyle = '#4a3022'; g.fillRect(404, 28, 108, 104);  
  for (let r = 0; r < 5; r++) { let x = 0; const W5 = [19.2, 23, 16, 21, 16.8], P5 = Array.from({length: 5}, () => [.5 + l() * .5, l(), l(), l(), l()]); for (let i = 0; i < 5; i++) { const w = W5[(i + r * 2) % 5], [q, m, n, o, e] = P5[i]; for (const dx of [-96, 0, 96]) for (const dy of [-96, 0, 96]) { const X = 410 + x + (r % 2) * 7 + dx, Y = 32 + r * 19.2 + dy, k = 205 + q * 50; if (X > 512 || X + w < 404 || Y > 132 || Y + 19 < 28) continue; const T5 = [[X + 1.2 + m * 3, Y + 1.5 + n * 2], [X + w - 1.2 - o * 3, Y + 1.5 + e * 2], [X + w - 1.2 - n * 3, Y + 17.6 - m * 2], [X + 1.2 + e * 3, Y + 17.6 - o * 2]]; if (m < .35) T5.splice(0, 2, [X + w * (.35 + n * .3), Y + .8]); g.fillStyle = `rgb(${k},${k * .93},${k * .8})`; g.beginPath(); T5.forEach((p, a) => a ? g.lineTo(...p) : g.moveTo(...p)); g.fill(); g.strokeStyle = 'rgba(120,78,44,.5)'; g.lineWidth = 1; for (const rr of [3, 6]) { g.beginPath(); g.arc(X + w * .5, Y + 13, rr, 3.4, 6); g.stroke(); } } x += w; } } g.restore();
  g.fillStyle = '#f3ecdc'; g.fillRect(404, 140, 108, 116); g.strokeStyle = '#2b2a30'; for (let i = 0; i < 15; i++) { const y = 138 + i * 8.4; g.lineWidth = 3.4; g.beginPath(); for (let x = 400; x <= 516; x += 4) g.lineTo(x, y + sin(x * .22 + i * 1.9) * 2.2 + sin(x * .09 + i) * 2); g.stroke(); }  
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.name = 'kurnik_atlas'; return ATL = t;
}
const UBI = [460 / 512, 1 - 10 / 256], UPI = [274 / 512, 398 / 512, 1 / 256, 104 / 256, 254 / 256], UPR = [408 / 512, 508 / 512, 4 / 256, 112 / 256], UCZ = [410 / 512, 506 / 512, 1 - 128 / 256, 1 - 32 / 256];  
const prosteUv = m => { const st = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { st.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('vec2 uv=vMapUv+vec2(b.g,b.r)*.012;', 'vec2 uv=vMapUv;').replace('texture2D(map,uv,4.5)', 'texture2D(map,uv)'); }; m.customProgramCacheKey = () => 'kurnik-proste'; return m; };
class Siatka {
  constructor() { this.p = []; this.u = []; }
  pole(a, b, h) { const n = max(1, round(hypot(b[0] - a[0], b[1] - a[1]) / 1.28)), m = max(1, round(h / 1.28)), e = .003, q = (s, t) => { const [x, y] = tylPlan(mix(a[0], b[0], s), mix(a[1], b[1], s)); return [x - OX, GDZIE.z + mix(a[2], b[2], s) + h * t, OY - y]; }; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const A = [q(i / n, j / m), e, e], B = [q((i + 1) / n, j / m), .5 - e, e], C = [q((i + 1) / n, (j + 1) / m), .5 - e, 1 - e], D = [q(i / n, (j + 1) / m), e, 1 - e]; for (const [p, s, t] of [A, B, C, A, C, D]) { this.p.push(...p); this.u.push(s, t); } } }
  siatka() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2)); g.computeVertexNormals(); const m = new T.Mesh(g, prosteUv(S.malowany({name: 'kurnik_siatka', map: atlas(), transparent: true, depthWrite: false, side: T.DoubleSide, color: '#d9ddd2', opacity: .6}))); m.name = 'kurnik_siatka'; m.userData.styl = false; m.renderOrder = 3; return m; }
}

 
class Czola {
  constructor() { this.p = []; this.u = []; this.c = []; this.box = new T.Box3(); }
  w(s, h, d, k, U) { const [x, y] = na11(s, FS + d); this.p.push(x - OX, h, OY - y); this.c.push(k.r, k.g, k.b); this.u.push(...U); this.box.expandByPoint(new T.Vector3(x - OX, h, OY - y)); }
  uv(s, h, s0, h0) { return [mix(UCZ[0], UCZ[1], s - s0), mix(UCZ[2], UCZ[3], h - h0)]; }
  pole([a, b, c, d], kol, nr) { const k = new T.Color(kol); for (let s = a; s < c - .01; s += 1) for (let h = b; h < d - .01; h += 1) { const e = min(c, s + 1), f = min(d, h + 1), q = (x, y) => this.w(x, y, .004, k, this.uv(x, y, s, h)); q(e, h); q(s, h); q(s, f); q(e, h); q(s, f); q(e, f); } }
  ksztalt(L, sr, kol) { const k = new T.Color(kol), q = ([s, h]) => this.w(s, h, .012, k, this.uv(s, h, sr[0] - .9, sr[1] - .9).map((v, i) => i ? mix(UCZ[2], UCZ[3], (h - sr[1]) / 1.8 + .5) : mix(UCZ[0], UCZ[1], (s - sr[0]) / 1.8 + .5))); L.forEach((p, i) => { q(sr); q(L[(i + 1) % L.length]); q(p); }); }
  siatka() { const g = new T.BufferGeometry(); for (const [n, v, k] of [['position', this.p, 3], ['uv', this.u, 2], ['color', this.c, 3]]) g.setAttribute(n, new T.Float32BufferAttribute(v, k)); g.computeVertexNormals(); const m = new T.Mesh(g, prosteUv(S.malowany({name: 'drewno_czola', map: atlas(), vertexColors: true}))); m.name = 'kurnik_drewno'; m.userData.styl = false; m.receiveShadow = true; m.matrixAutoUpdate = false; return m; }
}

 
function roze(z) {
  const l = losy(77), Q = [], kepa = (n, kw, f) => { for (let i = 0; i < n; i++) { const [u, v, h, a, b] = f(i / n); Q.push([u, v, h, a, b, .34 + l() * .24]); if (l() < kw) z.blisko(() => { const r = .05 + l() * .035, c = z.z('#d8436a', '#f08aa0', '#fbe3dc', '#c92f55'), x = u + a * .13, y = v + b * .13; for (const [k, q, d] of [[1, c, 0], [.5, '#f7c6bf', .02]]) z.wiel(Array.from({length: 5}, (_, e) => { const w = e / 5 * TAU, s = cos(w) * r * k; return [x - b * s + a * d, y + a * s + b * d, h + sin(w) * r * k]; }), {c: q, ton: 1.05}); }); } };
  kepa(40, .5, t => [1.05 + (l() - .5) * .9 * (1 - t * .3), W + .12 + l() * .12, .15 + t * 2.5, 0, 1]); kepa(32, .55, t => [mix(1, 4.6, t) + (l() - .5) * .2, W + .14 + l() * .1, 2.56 + sin(t * 9) * .08 + (l() - .5) * .25, 0, 1]);  
  kepa(22, .5, t => [...doTylu(WY.u0 - .1 - l() * .1, WY.br[1] + .1 + (l() - .5) * .5), .1 + t * 2.3, 1, 0]); kepa(14, .5, t => [...doTylu(WY.u0 - .12 + (l() - .5) * .3, mix(WY.br[1] + .2, WY.br[0] - .2, t)), 2.3 + (l() - .5) * .2, 1, 0]);  
  kepa(24, .4, t => [mix(9.7, 12.7, t) + (l() - .5) * .3, -.12 - l() * .1, 2.72 + sin(t * 11) * .16 + (l() - .5) * .3, 0, -1]); kepa(26, .4, t => [12.5 + (l() - .5) * .5, -.14 - l() * .1, .1 + t * 2.6, 0, -1]);  
  const m = new T.InstancedMesh(new T.PlaneGeometry(1, 1), S.materialLisci({wind: {sila: .05, od: -.6, do: .6}}), Q.length), q = new T.Quaternion(), up = new T.Vector3(0, 0, 1), M4 = new T.Matrix4(), kk = new T.Color(); m.geometry.setAttribute('color', new T.Float32BufferAttribute([1, 1, 1, 1, 1, 1, .7, .7, .7, .7, .7, .7], 3)); for (let i = Q.length - 1; i > 0; i--) { const j = floor(l() * (i + 1)); [Q[i], Q[j]] = [Q[j], Q[i]]; }
  Q.forEach(([u, v, h, a, b, r], i) => { const [x, y] = naPlan(u, v), n = new T.Vector3(a * CK - b * SK, .35, -(a * SK + b * CK)).normalize(); q.setFromUnitVectors(up, n).multiply(new T.Quaternion().setFromAxisAngle(up, l() * TAU)); m.setMatrixAt(i, M4.compose(new T.Vector3(x - OX, GDZIE.z + h, OY - y), q, new T.Vector3(r, r, r))); const t = .28 + l() * .3; m.setColorAt(i, kk.setRGB(t * .8, t, t * .62)); }); m.computeBoundingSphere(); m.name = 'kurnik_roze'; m.userData.styl = false; m.receiveShadow = true; m.userData.pelna = Q.length; return m;
}

 
 
const KURY = [['#b4562c', '#8a3a1e', '#d98a4a'], ['#f3e8cf', '#e2cfa8', '#fff6e2'], ['#e0983f', '#c47a2c', '#f2b75e'], ['#5b5058', '#38323e', '#c98a4e'], ['#a84a26', '#7c331b', '#e8c9a0'], ['#a9a39d', '#6f6a6c', '#dcd6cc'], ['#c26a34', '#94451f', '#eab070'], ['#8a4a2e', '#5c2e20', '#c07a48']];
const NP = 18, ZIARNO = 14, KUR = 15, JAJA = 16, JAJKO = 17, ILEJ = 6, NOGA = {kura: .2, ges: .2, pawica: .3, paw: .32}, SKALA = {kura: 1.22, ges: 1.12, pawica: 1.05, paw: 1.12};
class Bryly {  
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.a = []; this.o = []; this.i = []; this.m = {}; }
  v(p, n, k, w = 0, uv = UBI) { const {id, cz, os, bio} = this.m, q = new T.Color(k); this.p.push(...p); this.n.push(...n); this.c.push(q.r, q.g, q.b); this.u.push(...uv); this.a.push(id, cz, w, bio); this.o.push(...os); return this.p.length / 3 - 1; }
  czesc(cz, os, f) { this.m.cz = cz; this.m.os = os; f(); return this; }
   
  rury(R, n, dz = 0) {
    const I = R.map(([x, y, a, b, k, w = 0, kd], i) => { const A = R[max(0, i - 1)], B = R[min(R.length - 1, i + 1)], d = hypot(B[0] - A[0], B[1] - A[1]) || 1, tx = (B[0] - A[0]) / d, ty = (B[1] - A[1]) / d, ko = i === 0 ? -.7 : i === R.length - 1 ? .7 : 0; return Array.from({length: n}, (_, q) => { const f = (q + .5) / n * TAU, c = cos(f), s = sin(f), nx = -ty * c + tx * ko, ny = tx * c + ty * ko, nl = hypot(nx, ny, s) || 1; return this.v([x - ty * c * a, y + tx * c * a, s * b + dz], [nx / nl, ny / nl, s / nl], kd && c < -.2 ? kd : k, w); }); });
    for (let i = 1; i < I.length; i++) for (let q = 0; q < n; q++) { const a = I[i - 1][q], b = I[i - 1][(q + 1) % n], c = I[i][(q + 1) % n], d = I[i][q]; this.i.push(a, b, c, a, c, d); } for (const [K, od] of [[I[0], 0], [I[I.length - 1], 1]]) for (let q = 1; q < n - 1; q++) od ? this.i.push(K[0], K[q], K[q + 1]) : this.i.push(K[0], K[q + 1], K[q]);
  }
   
  plat(P, k, w = 0, n) { const [a, b, c] = P, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], m = n || [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], d = hypot(...m) || 1, I = P.map((p, i) => this.v(p, m.map(e => e / d), Array.isArray(k) ? k[i % k.length] : k, w)), pr = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], zg = pr[0] * m[0] + pr[1] * m[1] + pr[2] * m[2] >= 0; for (let i = 1; i < I.length - 1; i++) zg ? this.i.push(I[0], I[i], I[i + 1]) : this.i.push(I[0], I[i + 1], I[i]); }
}
function ptak(b, id, rod, lekko) {
  const N = lekko ? 4 : 7, nog = NOGA[rod], co2 = (R, z) => lekko ? R.filter((_, i) => z.includes(i)) : R; b.m = {id, bio: nog};
  const nogi = (x, z, k, gr, st) => { for (const [c, s] of [[1, -1], [2, 1]]) b.czesc(c, [x, nog, s * z], () => { if (lekko) return b.plat([[x - gr, nog + .03, s * z], [x + gr, nog + .03, s * z], [x + gr * 3, 0, s * z], [x - gr, 0, s * z]], k); b.rury([[x - .005, nog + .05, gr * 2.2, gr * 2.2, st], [x, nog * .55, gr, gr, k], [x + .01, .012, gr, gr, k]], 3, s * z); for (const e of [-.5, 0, .5]) b.plat([[x, .02, s * z - gr], [x, .02, s * z + gr], [x + cos(e) * .085, .006, s * z + sin(e) * .085]], k, 0, [0, 1, 0]); b.plat([[x, .02, s * z - gr], [x, .02, s * z + gr], [x - .045, .006, s * z]], k, 0, [0, 1, 0]); }); };
  const oko = (x, y, z, r) => { if (!lekko) for (const s of [-1, 1]) b.plat(Array.from({length: 5}, (_, i) => { const a = i / 5 * TAU; return [x + cos(a) * r, y + sin(a) * r, s * z]; }), '#17131a', 1, [.2, .2, s]); };
  const skrzydla = (P, z, k1, k2, pr) => { for (const [c, s] of [[4, -1], [5, 1]]) b.czesc(c, [P[0][0], P[0][1], s * z * .8], () => { const uvs = pr ? p => [ogr(mix(UPR[0], UPR[1], (p[0] + .34) / .5), UPR[0], UPR[1]), ogr(mix(UPR[2], UPR[3], (p[1] - .36) / .26), UPR[2], UPR[3])] : null, Z = P.map((p, i) => [p[0], p[1], s * z * (i === 0 || i === P.length - 1 ? .86 : 1)]); if (lekko) return b.plat(Z, pr ? '#aaa59b' : k1, 0, [0, .4, s]); const sr = [P.reduce((q, p) => q + p[0], 0) / P.length, P.reduce((q, p) => q + p[1], 0) / P.length, s * (z + .032)], o = b.v(sr, [0, .15, s], k1, 0, uvs?.(sr)), I = Z.map((p, i) => { const a = [(p[0] - sr[0]) * 3, (p[1] - sr[1]) * 4, s * .7], d = hypot(...a); return b.v(p, a.map(v => v / d), i > 1 && i < P.length - 1 ? k2 : k1, 0, uvs?.(p)); }); for (let i = 0; i < I.length; i++) { const q = I[(i + 1) % I.length]; s < 0 ? b.i.push(o, I[i], q) : b.i.push(o, q, I[i]); } }); };
  if (rod === 'kura') {
    const [k, c, j] = KURY[id], cz = '#e23b32';
    b.czesc(0, [0, 0, 0], () => b.rury(co2([[-.2, .37, .035, .03, c], [-.13, .315, .1, .085, k], [-.01, .275, .13, .12, k, 0, j], [.09, .29, .115, .105, k, 0, j], [.155, .34, .06, .06, j]], [0, 2, 3, 4]), N)); nogi(.01, .055, '#e8b23c', .011, k);
    b.czesc(6, [-.15, .36, 0], () => { for (const z of lekko ? [0] : [-.022, .022]) b.plat([[-.13, .4], [-.15, .55], [-.24, .57], [-.3, .5], [-.3, .4], [-.19, .31]].map(p => [p[0], p[1], z * (p[0] < -.2 ? 1.9 : 1)]), [k, c, c, c, c, k], 0, [0, .3, z || 1]); });
    b.czesc(3, [.1, .34, 0], () => {
      b.rury(co2([[.085, .33, .095, .085, k], [.135, .43, .06, .055, j, .5], [.155, .505, .046, .044, j, 1], [.17, .55, .05, .044, id === 3 ? '#8a5a3c' : k, 1], [.21, .565, .022, .024, id === 3 ? '#a06a44' : k, 1]], [0, 3, 4]), lekko ? 4 : 6); b.plat([[.205, .578, .014], [.205, .578, -.014], [.262, .548, 0]], '#eebb48', 1, [.3, 1, 0]);
      if (!lekko) { b.plat([[.205, .556, .014], [.205, .556, -.014], [.262, .548, 0]], '#d99a30', 1, [.3, -1, 0]); for (const s of [-1, 1]) b.plat([[.2, .55, s * .01], [.222, .545, s * .02], [.212, id === 3 ? .475 : .495, s * .022], [.19, .52, s * .02]], cz, 1, [.2, 0, s]); }
      for (const [x, y] of id === 3 ? [[.208, .652], [.172, .682], [.13, .655]] : [[.2, .632], [.17, .65], [.14, .635]]) b.plat([[x + .02, .585, 0], [x, y, 0], [x - .025, .585, 0]], cz, 1, [0, .2, 1]); oko(.19, .567, .043, .0105);
    }); skrzydla([[.09, .36], [.075, .27], [-.05, .225], [-.17, .275], [-.2, .335], [-.06, .375]], .115, k, c);
  }
  if (rod === 'ges') {
    const bi = '#fbf6e8', sz = id === 9 ? '#b9b0a4' : bi, po = '#f08a2c';
    b.czesc(0, [0, 0, 0], () => b.rury(co2([[-.34, .42, .03, .05, bi], [-.24, .36, .11, .12, bi], [-.04, .33, .16, .155, sz, 0, bi], [.13, .35, .15, .14, bi], [.23, .42, .07, .075, bi]], [0, 2, 3, 4]), N)); nogi(.02, .075, po, .015, bi); b.czesc(6, [-.28, .4, 0], () => b.plat([[-.26, .44, -.07], [-.26, .44, .07], [-.42, .47, .05], [-.44, .48, 0], [-.42, .47, -.05]], sz, 0, [0, 1, 0]));
    b.czesc(3, [.17, .41, 0], () => { b.rury(co2([[.13, .385, .115, .105, bi], [.195, .48, .068, .064, bi, .14], [.222, .57, .049, .047, bi, .34], [.228, .655, .042, .041, sz, .58], [.227, .735, .039, .038, sz, .82], [.232, .79, .043, .041, sz, 1], [.256, .824, .052, .046, sz, 1], [.302, .815, .034, .034, bi, 1]], [0, 1, 4, 6, 7]), lekko ? 4 : 6); b.rury([[.295, .812, .03, .028, po, 1], [.375, .79, .012, .02, '#e2741e', 1]], lekko ? 3 : 5); oko(.272, .835, .043, .012); });
    skrzydla([[.13, .46], [.12, .34], [-.06, .27], [-.27, .34], [-.38, .43], [-.08, .48]], .15, sz === bi ? '#f3ecd8' : sz, sz === bi ? '#ddd2bc' : '#8d857c');
  }
  if (rod === 'paw' || rod === 'pawica') {
    const sam = rod === 'paw', ni = sam ? '#1c4fd0' : '#9a8a76', ni2 = sam ? '#1668d8' : '#4c9a72', tu = sam ? '#1a7f86' : '#96846e', tl = sam ? '#8f8b4a' : '#7d6d5c', br = sam ? '#c9bfa6' : '#dfd3bc';
    b.czesc(0, [0, 0, 0], () => b.rury(co2([[-.3, .56, .035, .04, tl], [-.2, .5, .1, .095, tu], [-.02, .46, .13, .12, sam ? '#1b6fae' : '#9c8b76', 0, sam ? '#234a9a' : br], [.12, .49, .12, .105, ni, 0, sam ? ni : br], [.19, .57, .06, .06, ni]], [0, 2, 3, 4]), N)); nogi(.01, .06, '#b9aa98', .013, sam ? '#6d6a5c' : '#a8977f');
    b.czesc(3, [.14, .54, 0], () => {
      b.rury(co2([[.11, .52, .1, .09, ni], [.185, .64, .058, .054, ni2, .35], [.2, .78, .038, .037, ni2, .7], [.205, .89, .034, .033, ni2, 1], [.228, .95, .056, .048, ni, 1], [.282, .945, .026, .024, ni, 1]], [0, 1, 3, 4, 5]), lekko ? 4 : 6); b.plat([[.272, .965, .018], [.272, .965, -.018], [.345, .925, 0]], '#d8cdb4', 1, [.3, 1, 0]);
      if (!lekko) { for (const s of [-1, 1]) b.plat([[.2, .98, s * .046], [.25, .98, s * .042], [.245, .95, s * .046], [.205, .94, s * .05]], '#f6f2e4', 1, [0, .3, s]); for (let i = 0; i < 5; i++) { const a = 1.25 + i * .22, x = .215 + cos(a) * .12, y = .98 + sin(a) * .12; b.plat([[.215, .99, 0], [x + .004, y, 0], [x - .004, y, 0]], '#1c3c5c', 1, [0, 0, 1]); b.plat([[x - .015, y, 0], [x, y - .012, 0], [x + .016, y + .004, 0], [x, y + .02, 0]], ni2, 1, [0, 0, 1]); } } oko(.244, .963, .051, .013);
    }); skrzydla([[.12, .56], [.1, .46], [-.06, .39], [-.24, .45], [-.32, .53], [-.08, .59]], .122, sam ? '#ffffff' : '#8f7e69', sam ? '#f0e6d6' : '#6d5e4f', sam);
    if (sam && !lekko) for (const [c, s] of [[4, -1], [5, 1]]) b.czesc(c, [.12, .56, s * .1], () => b.plat([[-.05, .392, s * .118], [-.31, .475, s * .1], [-.36, .5, s * .085], [-.2, .425, s * .112]], ['#b8703c', '#a4602f', '#8a4f2a', '#b8703c'], 0, [0, -.2, s]));  
    if (!sam) b.czesc(6, [-.26, .54, 0], () => b.plat([[-.22, .56, -.05], [-.22, .56, .05], [-.58, .5, .07], [-.62, .49, 0], [-.58, .5, -.07]], ['#8f7e69', '#8f7e69', '#6d5e4f', '#6d5e4f', '#6d5e4f'], 0, [0, 1, 0]));
    else {  
      const RZ = lekko ? [[17, 1.42, .3, 0, '#eafff0', 1.62], [11, .95, .3, .03, '#ffffff', 1.5]] : [[27, 1.5, .23, 0, '#e6ffee', 1.66], [22, 1.27, .22, .02, '#ffffff', 1.6], [17, 1.04, .21, .035, '#f4ffe6', 1.52], [13, .82, .19, .05, '#fffbe0', 1.42], [9, .62, .16, .065, '#fff4cc', 1.25]];
      b.czesc(7, [-.17, .56, 0], () => {
        for (const [n, r, w, x, k, kat] of RZ) for (let i = 0; i < n; i++) { const q = i / (n - 1) * 2 - 1, f = q * kat, R = r * (1 - .07 * (i % 2)), tr = max(.1, R - w * 1.22), bok = abs(q) > .96 ? '#b6f08a' : k, v = (s, t, sw, vv, c) => b.v([x + (i % 2) * .008, t, s * sw / 2], [1, 0, 0], c, f, [s < 0 ? UPI[0] : UPI[1], vv]), I = [v(-1, .05, w * .7, UPI[2], '#a8a880'), v(1, .05, w * .7, UPI[2], '#a8a880'), v(1, tr, w, UPI[3], '#e6e6c4'), v(-1, tr, w, UPI[3], '#e6e6c4'), v(1, R, w, UPI[4], bok), v(-1, R, w, UPI[4], bok)]; b.i.push(I[0], I[1], I[2], I[0], I[2], I[3], I[3], I[2], I[4], I[3], I[4], I[5]); }
        if (!lekko) for (const [n, r, x, kat, L] of [[7, .47, .08, .95, ['#75801c', '#a08412']], [6, .37, .1, .82, ['#b88a10', '#7f8a1c']], [5, .27, .12, .68, ['#96660e', '#b89218']], [3, .18, .135, .45, ['#6a5a12', '#a87a10']]]) for (let i = 0; i < n; i++) { const f = (i / (n - 1) * 2 - 1) * kat, s = .036 + r * .06, k = L[i % 2]; const I = [[0, r - .17], [s, r - .06], [0, r], [-s, r - .06]].map(([zz, y], e) => b.v([x + (e === 2 ? .012 : 0), y, zz], [1, .2, 0], e === 0 ? '#3f3f10' : e === 2 ? '#d8bc34' : k, f)); b.i.push(I[0], I[1], I[2], I[0], I[2], I[3]); }  
      });
    }
  }
}
function geoPtakow(lekko) {
  const b = new Bryly(); for (let i = 0; i < 14; i++) ptak(b, i, i < 8 ? 'kura' : i < 11 ? 'ges' : i < 13 ? 'pawica' : 'paw', lekko);
  if (!lekko) { const l = losy(9); b.m = {id: ZIARNO, bio: 0}; b.czesc(0, [0, 0, 0], () => { for (let i = 0; i < 28; i++) { const a = l() * TAU, r = Math.sqrt(l()) * .8, x = cos(a) * r, z = sin(a) * r, s = .022; b.plat([[x - s, .03, z], [x, .03, z + s * .7], [x + s, .03, z], [x, .03, z - s * .7]], l() < .5 ? '#f0c24a' : '#e09a34', 0, [0, 1, 0]); } }); }
  if (!lekko) { const jaj = (x, y, zz, r, k, w, cz) => b.czesc(cz, [x, y, zz], () => b.rury([[x, y - r * .92, r * .5, r * .5, k, w], [x + .0001, y - r * .15, r, r, k, w], [x + .0002, y + r * .75, r * .72, r * .72, k, w], [x + .0003, y + r * 1.25, r * .2, r * .2, '#fffaf0', w]], 5));
    b.m = {id: JAJA, bio: 0}; for (let i = 0; i < ILEJ; i++) { const a = i * 1.257, q = i < 5 ? .088 : 0; jaj(cos(a) * q, .035 + (i < 5 ? 0 : .035), sin(a) * q, .046, ['#f6e7d2', '#d9a378', '#efd0ae'][i % 3], i, 8); }
    b.m = {id: JAJKO, bio: 0}; jaj(0, 0, 0, .046, '#fbeedb', 0, 0); b.czesc(0, [0, 0, 0], () => { for (let i = 0; i < 9; i++) { const a = i * .698, r = i % 2 ? .1 : .13, x = cos(a) * r, y = sin(a) * r + .01, s = i % 2 ? .008 : .012; b.plat([[x - s, y, 0], [x, y - s * 1.7, 0], [x + s, y, 0], [x, y + s * 1.7, 0]], '#ffd76a', 0, [0, .3, 1]); } }); }
  const g = new T.BufferGeometry(), A = (n, v, k) => g.setAttribute(n, new T.Float32BufferAttribute(v, k)); A('position', b.p, 3); A('normal', b.n, 3); A('color', b.c, 3); A('uv', b.u, 2); A('aCz', b.a, 4); A('aOs', b.o, 3); g.setIndex(b.i);
  g.userData.tusz = []; for (let i = 0; i < b.i.length; i += 3) { const v = b.i[i] * 4; if (b.a[v] < 13.5 && [0, 3, 6].includes(b.a[v + 1])) g.userData.tusz.push(b.i[i], b.i[i + 1], b.i[i + 2]); } return g;  
}
const RUCH = `attribute vec4 aCz; attribute vec3 aOs; uniform vec4 kA[${NP}]; uniform vec4 kB[${NP}]; uniform vec4 kC[${NP}]; uniform float kT;
void kz(inout vec3 v, float a){ float c=cos(a), s=sin(a); v=vec3(v.x*c-v.y*s,v.x*s+v.y*c,v.z); }
void ky(inout vec3 v, float a){ float c=cos(a), s=sin(a); v=vec3(v.x*c+v.z*s,v.y,-v.x*s+v.z*c); }
void kx(inout vec3 v, float a){ float c=cos(a), s=sin(a); v=vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c); }
void ptak(inout vec3 p, inout vec3 n){
 int i=int(aCz.x+.5); float c=aCz.y, w=aCz.z; vec4 A=kA[i], B=kB[i], C=kC[i]; float fz=B.x*6.28318, ch=min(B.y*1.5,1.); vec3 d=p-aOs;
 if(c>.5&&c<2.5){ float s=c<1.5?0.:3.14159, k=sin(fz+s)*.8*ch; d.y*=1.-C.w; kz(d,k); d.y+=max(0.,cos(fz+s))*.06*ch; kz(n,k); p=aOs+d; }
 else {
  if(c>2.5&&c<3.5){ float t=B.w*w, k=-B.z*2.*w; ky(d,t); ky(n,t); d.x+=w*.03*sin(fz*2.)*ch; kz(d,k); kz(n,k); }
  else if(c>3.5&&c<5.5){ float s=c<4.5?-1.:1., k=-s*C.x*(.75+.95*sin(kT*30.+aCz.x*2.)); d.xy*=1.+C.x*.35; kx(d,k); kx(n,k); }
  else if(c>5.5&&c<6.5){ float k=sin(kT*3.+aCz.x*1.7)*.05-B.z*.15; kz(d,k); kz(n,k); }
  else if(c>7.5) d*=clamp(C.x-w,0.,1.);
  else if(c>6.5){ float o=C.y, a=w*mix(.06,1.,o)+sin(kT*24.+w*11.)*.016*o, lg=mix(1.72,.2,o)+(1.-o)*.05*abs(w), sz=mix(.55,1.,o); d=vec3(p.x+(1.-o)*.02*w, p.y*cos(a)-p.z*sz*sin(a), p.y*sin(a)+p.z*sz*cos(a)); kz(d,lg); n=vec3(1.,0.,0.); kz(n,lg); n=normalize(n+vec3(0.,.8,0.)); }
  p=aOs+d; float k=-B.z*.42; vec3 e=vec3(0.,aCz.w,0.), h=p-e; kz(h,k); kz(n,k); h.y+=abs(sin(fz))*.018*ch; h.z+=sin(fz)*.012*ch; p=e+h; }
 p*=C.z; ky(p,A.w); ky(n,A.w); p+=A.xyz; }`;
const V4 = () => Array.from({length: NP}, () => new T.Vector4()), uP = {kA: {value: V4()}, kB: {value: V4()}, kC: {value: V4()}, kT: {value: 0}};
const ozyw = (m, klucz, blask) => { const st = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { st?.call(m, s, r); Object.assign(s.uniforms, uP); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + RUCH).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n{ vec3 pp=position; ptak(pp,objectNormal); }').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ vec3 nn=vec3(0.,1.,0.); ptak(transformed,nn); }').replace('vec3 nk=nKontur;', 'vec3 nk=nKontur; { vec3 pp=position; ptak(pp,nk); }');
  if (blask) { s.vertexShader = s.vertexShader.replace('attribute vec4 aCz;', 'varying float vPio; attribute vec4 aCz;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPio=step(6.5,aCz.y)*step(aCz.y,7.5);'); s.fragmentShader = 'varying float vPio;\n' + s.fragmentShader.replace('k+=emissive;', 'k+=emissive;\n#if !defined(STYL_B) && !defined(STYL_C)\nif(vPio>.5){ const vec3 L=vec3(.3,.59,.11); float lm=dot(uPolcien,L), la=max(dot(alb,L),.004), e=dot(k,L)/la; k*=mix(e,clamp(e,lm*.7,lm*.74),.8)/max(e,.001); k=mix(k,alb*dot(k,L)/la,.38); }\n#endif'); }  
}; m.customProgramCacheKey = () => klucz; return m; };

 
const SL = new Set(), PIO = 1.78, KLIN = 1.08;     export const naZdarzenie = f => { SL.add(f); return () => SL.delete(f); };
const zd = (co, dzwiek, p) => { const [x, y] = naPlan(p.u, p.v); for (const f of SL) f({co, dzwiek, x, y}); };
 
const STR = {przod: {kura: [-3, 11, 8.35, 13.6], ges: [-3, 8.5, 8.6, 13.7], paw: [-1.5, 8, 10, 12.8]}, tyl: {kura: [-1.4, 11.8, -8.4, -4.75], ges: [-1.6, 11.8, -8.8, -5.1], paw: [1, 10.5, -7.8, -6.2]}, wyb: [2.95, 7.6, -3.75, -.95], droga: [-4.4, 13, -9.5, 13.8]};
const PRZ = [[...LIPA, 1.15], [3.55, W + .45, .95], [.75, W + .5, .6]], PRW = [[7.4, 10.15, .42], [8.65, 9.75, .26], [9.02, 9.62, .26], [9.4, 9.5, .26], [6.6, 10.25, .22], [6.6, 9.8, .16], [8.75, 9.12, .24], [9.1, 9.12, .24], [6.2, 10.35, .32], [6.17, 8.5, .22]].map(([u, v, q]) => [...doTylu(u, v), q]), PAW0 = [-1.1, 11.9], BELKA = [2.8, W - .24, ZA + .39];  
const OBEJSCIE = [[-2.6, 9.2], [-2.9, 3.6], [-2.4, -5.3]], BRAMKA = [[9.3, -5.3], [9, -2.65], [7, -2.65]], PROG = 8.05;  
export class Stado {
  constructor(H) {
    this.H = H; this.l = losy(2024); this.t = this.noc = this.ziarno = this.v = this.dlugo = 0; this.zp = [0, 0]; this.g = null; this.pv = [0, 0]; this.ogon = this.lot = null; this.jaj = ILEJ; this.jajT = 0; const l = this.l, S0 = [[2.6, 10.4], [6.8, 11.2], [-1.6, 10.2], [6.4, -2.6], [4.2, -3.2], [3.4, -6], [3.4, -1.6], [8.6, -6.4]]; this.oboz = 0;
    this.P = Array.from({length: 14}, (_, i) => { const rod = i < 8 ? 'kura' : i < 11 ? 'ges' : i < 13 ? 'pawica' : 'paw', [u, v] = i < 8 ? S0[i] : i < 11 ? [5.6 + (i - 8) * .9, -7.4 + (i % 2) * .7] : i < 13 ? [GRZ.u0 + .15 + (i - 11) * 3.95, GRZ.v] : PAW0, grz = rod === 'pawica', wew = grz || [3, 4, 6].includes(i); return {i, rod, u, v, z: grz ? GRZ.z : this.gr(u, v), kat: grz ? -PI / 2 : l() * TAU, wsp: 0, faza: l(), dz: 0, gl: 0, glc: 0, kl: 0, og: 0, ogc: 0, ku: grz ? .5 : 0, kuc: 0, pod: 0, stan: grz ? 'grzeda' : 'stoi', t: l() * 4, cel: null, plosz: 0, wew, wyb: wew, bok: v > 4 ? 'przod' : 'tyl', dom: v > 4 ? 'przod' : 'tyl', trasa: [], sr: this.los(35, 80), wid: 1, sk: SKALA[rod] * (i < 8 ? .94 + l() * .14 : 1), fi: l() * 9, gz: GRZ.z, miejsce: grz ? u : GRZ.u0 + .55 + i * .33, dol: 9 + (i - 11) * 21}; });
  }
   
  zakaz(p, u, v) {
    const o = this.ogon; if (!o || p.wyb || p.rod === 'paw') return null; const x = u - o.u, y = v - o.v, f = x * o.c + y * o.s, s = -x * o.s + y * o.c, r = p.rod === 'ges' ? .74 : p.rod === 'pawica' ? .7 : .55, df = f + .3, ds = s - ogr(s, -PIO, PIO), d = hypot(df, ds);
    if (d < r) return d > .001 ? [df / d, ds / d, r - d] : [-1, 0, r]; if (f > -.2 && f < o.R && abs(s) < KLIN) return [0, s < 0 ? -1 : 1, KLIN - abs(s)]; return null;
  }
   
  pchnij(p, du, dv) { const s = this.strefa(p), u = p.u + du, v = p.v + dv; if (u >= s[0] && u <= s[1]) p.u = u; if (v >= s[2] && v <= s[3]) p.v = v; }
  gr(u, v) { return this.H(...naPlan(u, v)) - GDZIE.z; }
  strefa(p) { return p.wyb ? STR.wyb : p.trasa.length ? STR.droga : STR[p.bok][p.rod === 'ges' ? 'ges' : p.rod === 'paw' ? 'paw' : 'kura']; }
   
  idz(p, dokad) {
    const T = [], tu = p.wyb ? 'wyb' : p.bok; if (tu === dokad) return; if (tu === 'wyb') T.push(...[...BRAMKA].reverse()); if (tu === 'przod' || dokad === 'przod') T.push(...(tu === 'przod' ? OBEJSCIE : [...OBEJSCIE].reverse())); if (dokad === 'wyb') T.push(...BRAMKA); const d = p.i % 3 * .3 - .3; p.trasa = T.map(([u, v]) => u < 0 ? [u + d, v + d] : [u, v]); p.dokad = dokad; p.cel = null; p.ogc = 0;
  }
   
  mur(p) {
    if (p.wyb || p.stan === 'dziura') return; const wyp = (a, b, c, d) => { if (p.u <= a || p.u >= b || p.v <= c || p.v >= d) return; const m = [p.u - a, b - p.u, p.v - c, d - p.v], i = m.indexOf(min(...m)); if (i === 0) p.u = a; else if (i === 1) p.u = b; else if (i === 2) p.v = c; else p.v = d; };
    wyp(-.35, L + .4, -.4, W + .35); if (!(p.trasa.length && abs(p.v + 2.65) < .75)) wyp(.05, PROG + .3, -4.6, 0);
  }
  los(a, b) { return a + (b - a) * this.l(); }
  punkt(p, r, u0 = p.u, v0 = p.v) { const s = this.strefa(p); for (let k = 0; k < 6; k++) { const a = this.l() * TAU, d = this.los(.4, r), u = ogr(u0 + cos(a) * d, s[0], s[1]), v = ogr(v0 + sin(a) * d, s[2], s[3]); if (!(p.wyb ? PRW : PRZ).some(q => hypot(q[0] - u, q[1] - v) < q[2] + .15) && !this.zakaz(p, u, v)) return [u, v]; } return [p.u, p.v]; }
  skok(p, u, v, z, stan, czas, h) { Object.assign(p, {stan: 'skok', sk0: [p.u, p.v, p.z], sk1: [u, v, z], skt: 0, skc: czas, skh: h, potem: stan, cel: null, kuc: 0, ogc: 0}); }
  krok(dt, gracz, noc) {
    this.t += dt; uP.kT.value = this.t % 1000; this.noc = noc; let gu = 1e3, gv = 1e3;
    if (gracz && dt > 0) { [gu, gv] = zPlanu(gracz.x + OX, OY - gracz.z); if (this.g) { const a = (gu - this.g[0]) / dt, b = (gv - this.g[1]) / dt; if (hypot(a, b) < 25) { const k = min(1, dt * 6); this.pv[0] += (a - this.pv[0]) * k; this.pv[1] += (b - this.pv[1]) * k; } else this.pv = [0, 0]; } this.g = [gu, gv]; this.v = hypot(...this.pv); } else { this.g = null; this.pv = [0, 0]; this.v = 0; }
    if (this.ziarno > 0) this.ziarno -= dt; const w = this.P[13]; this.dlugo = gu < 999 && hypot(w.u - gu, w.v - gv) < 10 && this.v < 2.7 ? this.dlugo + dt : max(0, this.dlugo - dt * 2);
    this.ogon = w.stan !== 'skok' && w.stan !== 'grzeda' && (w.ogc || w.og > .08) ? {u: w.u, v: w.v, c: cos(w.kat), s: sin(w.kat), R: ogr(hypot(w.u - gu, w.v - gv), 2, 7)} : null;
    if (this.jajT > 0) this.jajT -= dt; else if (this.jaj < ILEJ) this.jaj = min(ILEJ, this.jaj + dt / 7);  
    for (const p of this.P) { this.jeden(p, dt, gu, gv); if (p.stan !== 'skok' && p.stan !== 'grzeda') this.mur(p); }
    if ((this.oboz += dt) > 1) { this.oboz = 0; const g = this.P[8]; for (const p of this.P) { if (this.noc > .3 || p.wyb || p.trasa.length || p.plosz > 0 || p.stan === 'skok' || p.stan === 'grzeda' || p.rod === 'pawica' || this.ziarno > 0) continue; if ((p.rod === 'ges' ? p.i === 8 : 1) && (p.sr -= 1) < 0 && !p.ogc && !(p.rod === 'paw' && this.dlugo > 0)) { p.sr = this.los(60, 130); const d = p.bok === 'przod' ? 'tyl' : 'przod'; for (const q of p.rod === 'ges' ? [p, this.P[9], this.P[10]] : [p]) this.idz(q, d); } } }  
    if (this.ogon) for (let i = 0; i < 13; i++) { const p = this.P[i], q = p.stan === 'skok' || p.stan === 'grzeda' || p.trasa.length ? null : this.zakaz(p, p.u, p.v); if (!q) continue; const o = this.ogon, k = min(q[2], dt * 1.9), du = (q[0] * o.c - q[1] * o.s) * k, dv = (q[0] * o.s + q[1] * o.c) * k; this.pchnij(p, du, dv); if (p.stan !== 'ucieka') { p.wsp = max(p.wsp, .75); p.kat = this.obrot(p.kat, atan2(dv, du), dt * 5); if (p.cel) { p.cel = null; p.stan = 'stoi'; p.t = this.los(.4, 1.6); } } }  
    const chodzi = p => p.stan !== 'skok' && p.stan !== 'grzeda' && p.stan !== 'dziura'; for (let i = 0; i < 13; i++) for (let j = i + 1; j < 14; j++) { const a = this.P[i], b = this.P[j]; if (a.wyb !== b.wyb || a.wid < .5 || b.wid < .5 || !chodzi(a) || !chodzi(b)) continue; const x = b.u - a.u, y = b.v - a.v, d = hypot(x, y), r = j < 8 ? .42 : .75; if (d < r && d > .001) { const k = (r - d) * .5 * min(1, dt * 7) / d; this.pchnij(a, -x * k, -y * k); this.pchnij(b, x * k, y * k); } }
  }
  jeden(p, dt, gu, gv) {
    const V = this.v, od = hypot(p.u - gu, p.v - gv), ges = p.rod === 'ges', paw = p.rod === 'paw', noc = this.noc > .3; p.t -= dt; let cel = 0, dz = 0;
    if (p.stan === 'skok') { p.skt += dt / p.skc; const t = min(1, p.skt), a = p.sk0, b = p.sk1; p.u = mix(a[0], b[0], t); p.v = mix(a[1], b[1], t); p.z = mix(a[2], b[2], t) + 4 * p.skh * t * (1 - t); p.kat = this.obrot(p.kat, atan2(b[1] - a[1], b[0] - a[0]), dt * 9); p.kl = 1; p.wsp = 0; if (t >= 1) { p.stan = p.potem; p.t = this.los(1, 3); } return this.wyslij(p, dt); }
    if (p.stan === 'dziura') {  
      const m = (KLAPKA.s0 + KLAPKA.s1) / 2, g0 = this.gr(m, -RAMPA) + .05, T = 1.9, ile = p.sk0[0], t = p.skt += dt, q = t < T ? t / T : t < T + ile ? 1 : 1 - (t - T - ile) / T; p.u = m; p.v = mix(-RAMPA - .1, .3, gl(q)); p.z = mix(g0, KLAPKA.d, gl((p.v + RAMPA) / RAMPA)); p.kat = this.obrot(p.kat, t < T + ile * .5 ? PI / 2 : -PI / 2, dt * 6); p.wsp = q < 1 ? .5 : 0; p.wid = ogr(p.v < .02 ? 1 : 1 - (p.v - .02) * 4.5, 0, 1); if (t > T * 2 + ile) { p.wid = 1; p.stan = 'stoi'; p.t = 1; p.cel = null; } return this.wyslij(p, dt);
    }
    if (p.stan === 'grzeda') {
      p.kuc = noc ? .9 : .5; p.z = p.gz; p.kat = this.obrot(p.kat, (paw ? PI / 2 : -PI / 2) + sin(p.fi * 5) * .35, dt * 3); p.glc = noc ? 0 : sin(this.t * .5 + p.fi) * .8; if (V > 4.5 && od < 9 && p.t < 0) { p.kl = .8; p.t = 3; }
      if (p.rod === 'pawica') p.dol -= dt; if (this.noc < .2 && p.t < 0 && (p.rod !== 'pawica' || (p.dol < 0 && (V < 3 || od > 12)))) { p.dol = this.los(26, 48); if (p.rod === 'pawica') { p.wew = this.l() < .4; p.dom = this.l() < .5 ? 'przod' : 'tyl'; } if (paw) { p.wyb = false; p.bok = 'przod'; this.skok(p, ...PAW0, this.gr(...PAW0), 'stoi', 2.6, 1.2); } else this.skok(p, p.u, GRZ.v - .95, this.gr(p.u, GRZ.v - .95), 'stoi', .6, .25); } p.kl = max(0, p.kl - dt * 1.4); return this.wyslij(p, dt);
    }
     
    const blok = p.wyb ? .55 : 1; if ((V > 4.2 && od < 8.5 * blok) || (V > 1 && od < 2 * blok)) {
      if (p.plosz <= 0) zd('sploszony', ges ? 'ges' : paw ? 'paw' : 'kura', p); p.plosz = this.los(1.4, 2.6); p.ogc = 0; const vx = V > .5 ? this.pv[0] / V : 0, vy = V > .5 ? this.pv[1] / V : 0, dx = (p.u - gu) / (od || 1), dy = (p.v - gv) / (od || 1), s = dy * vx - dx * vy >= 0 ? 1 : -1;
      let a = dx * .8 - vy * s * .9 + cos(p.fi + this.t) * .25, b = dy * .8 + vx * s * .9 + sin(p.fi * 2 + this.t) * .25; const st = this.strefa(p); if ((p.v > st[3] - .6 && b > 0) || (p.v < st[2] + .3 && b < 0)) b *= -.4; if ((p.u < st[0] + .6 && a < 0) || (p.u > st[1] - .4 && a > 0)) a *= -.4; const q = hypot(a, b) || 1; p.cel = [p.u + a / q * 2, p.v + b / q * 2];
    }
    if (p.plosz > 0) { p.plosz -= dt; cel = paw ? 3 : ges ? 2.8 : 3.6; p.kl = min(1, p.kl + dt * 7); p.stan = 'ucieka'; p.kuc = 0; if (p.plosz <= 0) { p.stan = 'stoi'; p.cel = null; p.t = this.los(.6, 2); } }
    else {
      p.kl = max(0, p.kl - dt * 2.5); p.kuc = 0;
      const wraca = p.rod === 'pawica' && (p.dol -= dt) < 0; p.luz = wraca; if (noc || wraca) {  
        p.ogc = 0; if (ges) { if (!p.trasa.length) { p.kuc = .95; p.cel = null; } p.glc = 0; }
        else if (paw) { if (p.bok !== 'przod') { if (!p.trasa.length) this.idz(p, 'przod'); } else if (!p.trasa.length) { p.cel = [BELKA[0], 10.6]; cel = .9; if (hypot(p.u - BELKA[0], p.v - 10.6) < .5) { p.gz = BELKA[2]; p.wyb = true; this.skok(p, ...BELKA, 'grzeda', 2.1, 1.2); return this.wyslij(p, dt); } } }  
        else if (!p.wyb) { if (!p.trasa.length) this.idz(p, 'wyb'); }
        else if (p.trasa.length) {   }
        else { p.cel = [p.miejsce, GRZ.v - .75]; cel = .9; if (hypot(p.u - p.miejsce, p.v - p.cel[1]) < .45) { p.dol = this.los(30, 60); this.skok(p, p.miejsce, GRZ.v, GRZ.z, 'grzeda', .6, .45); return this.wyslij(p, dt); } }
      } else if (p.trasa.length) {   }
      else if (p.wyb && !p.wew && (p.rod === 'kura' || p.rod === 'pawica')) this.idz(p, p.dom);  
      else if (paw && od < 9 && V < 2.7 && this.dlugo > .5) { p.cel = null; p.kat = this.obrot(p.kat, atan2(gv - p.v, gu - p.u), dt * (p.og > .3 ? 1 : 1.8)); if (!p.ogc) { p.ogc = 1; zd('paw_otwiera', 'paw_ogon', p); } }  
      else if (this.ziarno > 0 && !paw && this.zp[1] > 4 === (!p.wyb && p.bok === 'przod') && hypot(p.u - this.zp[0], p.v - this.zp[1]) < 14) { const a = p.fi * 2.4, st = this.strefa(p), c = [ogr(this.zp[0] + cos(a) * .75, st[0], st[1]), ogr(this.zp[1] + sin(a) * .75, st[2], st[3])]; if (hypot(p.u - c[0], p.v - c[1]) > .35) { p.cel = c; cel = 1.7; } else { p.cel = null; dz = gl(sin(this.t * 6 + p.fi) * 1.6 + .3); p.kat = this.obrot(p.kat, atan2(this.zp[1] - p.v, this.zp[0] - p.u), dt * 4); } }
      else {
        if (paw && (od > 13 || V > 2.9)) p.ogc = 0; if (p.cel) { cel = ges ? .55 : paw ? .5 : .62; if (p.doDziury && hypot(p.cel[0] - p.u, p.cel[1] - p.v) < .25) { p.doDziury = 0; p.stan = 'dziura'; p.skt = 0; p.sk0 = [this.los(3, 9)]; return this.wyslij(p, dt); } if (hypot(p.cel[0] - p.u, p.cel[1] - p.v) < .15 || p.t < -5) { p.doDziury = 0; p.cel = null; p.stan = this.l() < .72 ? 'dziobie' : 'stoi'; p.t = this.los(1.5, 5); } }
        else if (p.t < 0 && !p.ogc) { if (p.wyb && p.rod === 'kura' && !noc && this.l() < .16 && !this.P.some(q => q.stan === 'dziura')) { p.doDziury = 1; p.cel = [(KLAPKA.s0 + KLAPKA.s1) / 2, -RAMPA - .1]; p.stan = 'idzie'; p.t = 4; return this.wyslij(p, dt); } const w = this.P[8]; p.cel = ges && p.i !== 8 ? this.punkt(p, 1.5, w.u, w.v) : this.punkt(p, paw ? 2 : 3); p.stan = 'idzie'; p.t = 1; if (this.l() < .1 && od < 22) zd('gada', ges ? 'ges' : paw ? 'paw' : 'kura', p); }
        if (!p.cel) { if (p.stan === 'dziobie') { const c = (this.t * .9 + p.fi) % 2.6; dz = c < 1.5 ? .82 + .18 * sin(c * 17) : 0; } else if (this.ogon && !paw && !p.wyb && hypot(p.u - this.ogon.u, p.v - this.ogon.v) < 6) { p.kat = this.obrot(p.kat, atan2(this.ogon.v - p.v, this.ogon.u - p.u), dt * 1.4); p.glc = 0; }   else p.glc = sin(this.t * .7 + p.fi) > 0 ? .7 : -.6; }
      }
    }
    if (p.trasa.length && p.plosz <= 0) {  
      const q = p.trasa[0], dl = hypot(p.u - q[0], p.v - q[1]); p.cel = q; p.stan = 'idzie'; cel = max(cel, ges ? .95 : paw ? .85 : 1.15); if (dl < .4 || (p.tt = (p.tt || 0) + dt) > 26) { p.trasa.shift(); p.tt = 0; p.cel = null; if (!p.trasa.length) { if (p.dokad !== 'wyb') { p.bok = p.dokad; p.wyb = false; } else p.wyb = true; p.t = .5; p.stan = 'stoi'; } } if (p.dokad === 'wyb') { if (p.u < PROG - .1 && abs(p.v + 2.65) < .6 && p.trasa.length < 2) p.wyb = true; } else if (p.wyb && p.u > PROG + .1) { p.wyb = false; p.bok = 'tyl'; }
    }
     
    p.wsp += (cel - p.wsp) * min(1, dt * (cel > 2 ? 9 : 5)); if (cel && p.cel) p.kat = this.obrot(p.kat, atan2(p.cel[1] - p.v, p.cel[0] - p.u), dt * (cel > 2 ? 11 : 4));
    if (p.wsp > .02) { const st = this.strefa(p), luz = ((noc || p.luz) && !p.wyb) || p.trasa.length > 0, u = p.u + cos(p.kat) * p.wsp * dt, v = p.v + sin(p.kat) * p.wsp * dt; p.u = luz ? u : ogr(u, min(st[0], p.u), max(st[1], p.u)); p.v = luz ? v : ogr(v, min(st[2], p.v), max(st[3], p.v)); for (const [a, b, r] of p.wyb ? PRW : PRZ) { const x = p.u - a, y = p.v - b, d = hypot(x, y); if (d < r) { p.u = a + x / (d || 1) * r + y * .02; p.v = b + y / (d || 1) * r - x * .02; } } }
    if (!p.wyb && gu < 999) { const x = p.u - gu, y = p.v - gv, d = hypot(x, y); if (d < 1.05) { p.u = gu + (d > .01 ? x / d : 1) * 1.05; p.v = gv + (d > .01 ? y / d : 0) * 1.05; p.kl = 1; if (p.pod <= 0) p.pod = 1; } }  
    p.pod = max(0, p.pod - dt * 2.2); p.z = this.gr(p.u, p.v) + (p.stan === 'ucieka' ? abs(sin(p.faza * TAU)) * .1 : 0) + p.pod * (1 - p.pod) * 1.6; p.dz += (dz - p.dz) * min(1, dt * 12); if (cel || dz) p.glc = 0; this.wyslij(p, dt);
  }
  obrot(a, b, k) { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return a + d * min(1, k); }
  wyslij(p, dt) {
    p.gl += (p.glc - p.gl) * min(1, dt * 7); p.ku += (p.kuc - p.ku) * min(1, dt * 4); p.og += ogr(p.ogc - p.og, -dt / 1.1, dt / 1.7); p.faza = (p.faza + dt * (p.wsp > .03 ? .6 + p.wsp : 0)) % 1000; const [x, y] = naPlan(p.u, p.v), i = p.i;
    uP.kA.value[i].set(x - OX, GDZIE.z + p.z - p.ku * NOGA[p.rod] * p.sk * .95, OY - y, p.kat + KAT * RAD); uP.kB.value[i].set(p.faza, min(1, p.wsp * 1.5), p.dz, p.gl); uP.kC.value[i].set(p.kl, gl(p.og), p.sk * p.wid, min(.95, p.ku));
  }
}

let ST = null;
export const stanPtakow = () => ST && {jajka: ST.jaj, pawOtwarty: ST.P[13].og, noc: ST.noc > .3, ptaki: ST.P.map(p => { const [x, y] = naPlan(p.u, p.v); return {rod: p.rod, x, y, z: GDZIE.z + p.z, stan: p.stan, bok: p.wyb ? 'wybieg' : p.bok}; })};
 
const zTylu = (u, v) => u > -4 && u < 14 && v < -3 && v > -11.5;
export function kurnikPrzy(x, y) {
  if (!ST || ST.lot) return null; const [u, v] = zPlanu(x, y); if (hypot(u - 3.6, v - 8.4) < 3 && ST.jaj >= .99) return {id: 'jajka', nazwa: 'Koszyk z jajkami', podpowiedz: 'Weź jajko', ile: floor(ST.jaj + .01)};
  if (((u > -7 && u < 13 && v > 7.6 && v < 16.6) || zTylu(u, v)) && ST.ziarno <= 0 && ST.noc <= .3) return {id: 'ziarno', nazwa: 'Kurnik', podpowiedz: 'Sypnij ziarna'}; return null;
}
export function uzyj(id, {x, y} = {}) {
  if (!ST) return false;
  if (id === 'jajka') {  
    if (ST.jaj < .99 || ST.lot) return false; ST.jaj = floor(ST.jaj + .01) - 1; ST.jajT = 10; const [a, b] = naPlan(KOSZ[0], KOSZ[1]), cel = x == null ? naPlan(KOSZ[0], KOSZ[1] + 2.5) : [x, y]; ST.lot = {t: 0, a: [a - OX, GDZIE.z + KOSZ[2] + .05, OY - b], b: [cel[0] - OX, GDZIE.z + 1.5, OY - cel[1]]};
    const k = ST.P.slice(0, 8).reduce((q, p) => hypot(p.u - KOSZ[0], p.v - KOSZ[1]) < hypot(q.u - KOSZ[0], q.v - KOSZ[1]) ? p : q); k.kl = 1; if (k.stan !== 'grzeda' && k.stan !== 'skok') { k.pod = 1; k.cel = null; k.stan = 'stoi'; k.t = 2.5; k.kat = atan2(KOSZ[1] - k.v, KOSZ[0] - k.u); } zd('jajko', 'kura', k); return true;
  }
  if (id !== 'ziarno' || ST.ziarno > 0 || ST.noc > .3) return false;
  let [u, v] = x == null ? [1, 11] : zPlanu(x, y); const tyl = zTylu(u, v), GR = tyl ? [-1, 11, -7.8, -5.3] : [-2.1, 9.5, 9.6, 12.4]; { u = ogr(u, GR[0], GR[1]); v = ogr(v + (tyl ? 1.6 : -1.6), GR[2], GR[3]);
    const o = ST.ogon, f = o && (u - o.u) * o.c + (v - o.v) * o.s; if (o && f > -1.2 && o.v > 4 !== tyl) { let naj = 1e9, w = [u, v]; for (const s of [-2.1, 2.1]) for (const g of [.7, 1.5, 2.3]) { const a = o.u + g * o.c - s * o.s, b = o.v + g * o.s + s * o.c, k = hypot(a - u, b - v); if (a > GR[0] - .4 && a < GR[1] + .6 && b > GR[2] - .5 && b < GR[3] + .6 && k < naj) { naj = k; w = [a, b]; } } [u, v] = w; } }  
  ST.zp = [u, v]; ST.ziarno = 13; const [a, b] = naPlan(u, v); uP.kA.value[ZIARNO].set(a - OX, GDZIE.z + ST.gr(u, v), OY - b, 0); zd('ziarno', 'ziarno', {u, v}); return true;
}

 
export const KOLIZJE = (() => {
  const K = [], d = (x, y, r, co) => K.push({x, y, r, co}), lin = (a, b, f, r, co) => { const n = max(1, ceil(hypot(b[0] - a[0], b[1] - a[1]) / (r * 1.5))); for (let i = 0; i <= n; i++) d(...f(mix(a[0], b[0], i / n), mix(a[1], b[1], i / n)), r, co); };
  lin([WY.u0, WY.v1], [WY.u1, WY.v1], tylPlan, .45, 'kurnik_plot'); lin([WY.u0, W], [WY.u0, WY.br[0] - .25], tylPlan, .4, 'kurnik_plot'); d(...tylPlan(WY.u0, WY.br[1] + .25), .4, 'kurnik_plot');   lin([WY.u1, W + .4], [WY.u1, WY.v1 - .4], tylPlan, .4, 'kurnik_plot'); lin([3, W + .4], [4.1, W + .4], naPlan, .45, 'kurnik_lawka'); d(...naPlan(.75, W + .5), .5, 'kurnik_beczka'); d(...naPlan(1.9, W + .3), .5, 'kurnik_skrzynia');
  for (const s of STOSY) lin([s.u0, FS - .2], [s.u1, FS - .2], na11, .5, 'drewno'); d(...na11(10.9, 9.6), .5, 'drewno'); d(...na11(9.55, 9.55), .8, 'drewno'); return K;
})();

 
export default function kurnik(H) {
  GDZIE.z = H(P0[0] + 3, P0[1]) - .05; const z = new Zbior('kurnik', {zasieg: 260, bliz: 20, prog: 34, ziarno: 11}), d = new Zbior('drewno_opalowe', {zasieg: 170, bliz: 14, prog: 14, ziarno: 12}), sia = new Siatka(), czo = new Czola(); let rz;
  z.w(...P0, GDZIE.z, KAT, () => { z.plama(L / 2, W / 2, L / 2 + .8, W / 2 + .9, 0, .55); z.plama(...doTylu(8.7, 9.5), 4.2, 2.3, 0, .3); z.grunt(GDZIE.z, .8, .66); z.H0 = (u, v) => H(...naPlan(u, v)) - GDZIE.z; mury(z); z.grunt(); dach(z); z.grunt(GDZIE.z, .4, .72); z.w(L, W, 0, 180, () => wybieg(z, H, sia)); przed(z, H); z.grunt(); rz = roze(z); }); z.kolizje.push(...KOLIZJE);
  const z0 = H(186, 121) - .12; d.w(...B11, z0, KAT, () => { d.plama(9.6, FS, 8.8, .8, 0, .5); d.grunt(z0, .5, .7); drewno(d, H, z0, czo); });
  const st = ST = new Stado(H), si = sia.siatka(), cz = czo.siatka(), mat = ozyw(prosteUv(S.malowany({name: 'ptaki', map: atlas(), vertexColors: true, przestrzen: 'obiekt', skala: 2.2, rim: .45, alphaTest: .4, side: T.DoubleSide})), 'kurnikPtaki', 1), dep = ozyw(new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking, map: atlas(), alphaTest: .4, side: T.DoubleSide}), 'kurnikPtakiCien');
  const [cx, cy] = naPlan(4.5, 3), sr = new T.Vector3(cx - OX, GDZIE.z + 1.5, OY - cy), zrob = lekko => { const g = geoPtakow(lekko); g.boundingSphere = new T.Sphere(sr.clone(), 17); const m = new T.Mesh(g, mat); m.name = lekko ? 'ptaki_daleko' : 'ptaki'; m.customDepthMaterial = dep; m.castShadow = m.receiveShadow = true; m.userData.styl = false; m.matrixAutoUpdate = false; return m; }, A = zrob(false), D = zrob(true);
  const ko = S.kontur(A, {grubosc: .009, przerwy: .05}), kg = new T.BufferGeometry(); ozyw(ko.material, 'kurnikPtakiKontur'); for (const n of ['position', 'normal', 'nKontur', 'aCz', 'aOs']) kg.setAttribute(n, A.geometry.attributes[n]); kg.setIndex(A.geometry.userData.tusz); kg.boundingSphere = A.geometry.boundingSphere; ko.geometry = kg;
  const k = new T.Vector3(); uP.kC.value[ZIARNO].set(0, 0, 0, 0); uP.kC.value[KUR].set(0, 0, 0, 0); { const [a, b] = naPlan(KOSZ[0], KOSZ[1]); uP.kA.value[JAJA].set(a - OX, GDZIE.z + KOSZ[2] - .03, OY - b, 0); uP.kC.value[JAJA].set(ILEJ, 0, 1, 0); uP.kC.value[JAJKO].set(0, 0, 0, 0); } let zal = 0, raz = 0; D.visible = false; st.krok(.02, null, 0);
  const aktualizuj = (dt, kamera, gracz) => {
    kamera.getWorldPosition(k); const e = k.distanceTo(sr), o = S.U.uOkna.value; A.visible = e < 30; D.visible = !A.visible && e < 130; ko.visible = e < 17; if (raz++ % 8 === 0) { const w = czo.box.distanceToPoint(k); cz.visible = w > 5 && w < 170; si.visible = e < 60; rz.visible = e < 130; rz.count = e < 34 ? rz.userData.pelna : max(30, round(rz.userData.pelna * .5)); }
    zal += min(dt, .1); if (e > 75 && zal < .1) return; st.krok(min(zal, .2), gracz, max(o.r, o.g, o.b)); zal = 0; uP.kC.value[ZIARNO].z = st.ziarno > 0 ? min(1, st.ziarno * .5, (13.1 - st.ziarno) * 3) : 0;
    uP.kC.value[JAJA].x = st.jaj; const j = st.lot; if (j) { if (gracz) j.b = [gracz.x, gracz.y + 1.75, gracz.z]; j.t += dt / 1.25; const s = gl(j.t), q = sin(PI * min(1, j.t)); uP.kA.value[JAJKO].set(mix(j.a[0], j.b[0], s), mix(j.a[1], j.b[1], s) + q * 1.1, mix(j.a[2], j.b[2], s), atan2(k.x - j.a[0], k.z - j.a[2]) + sin(j.t * 9) * .5); uP.kC.value[JAJKO].z = min(3.4, 1 + j.t * 9) * min(1, (1 - j.t) * 6); if (j.t >= 1) { st.lot = null; uP.kC.value[JAJKO].z = 0; } }
  };
  return {siatki: [z, d, si, cz, rz, A, D], aktualizuj, stado: st};
}
 
export function postawKurnik(scena, wysokosc) {
  ustawGrunt(wysokosc); const G = new T.Group(); G.name = 'kurnik'; const r = kurnik(wysokosc), Z = r.siatki.filter(q => q instanceof Zbior), lampy = Z.flatMap(q => q.lampy), V = new Widok(Z); G.add(V.g, ...r.siatki.filter(q => q.isObject3D)); scena?.add(G);
  return {grupa: G, widok: V, lampy, kolizje: KOLIZJE, stado: r.stado, aktualizuj(dt, kamera, gracz) { V.aktualizuj(kamera); r.aktualizuj(dt, kamera, gracz); }};
}
