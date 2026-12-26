 
import {Bryly} from './bryly.js';
import {wyposazenie} from './wyposazenie.js';
import {L, S, MUR, VK, ZK, OKNA_SE, OKNA_NW, LUKARNY, WROTA, WROTA_NE, OKNO_K, OKNO_P, MOD, PRZOD, B0, ZB, SRODKI, dachZ} from './plan.js';
const {min, max, sin, cos, abs, exp} = Math, gl = (a, b, t) => { t = max(0, min(1, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
const Vi = MUR, Va = S - MUR, Ui = MUR, Ua = L - MUR, WAP = '#fff6e6';
export const BARWY = ['#6fa08c', '#e0a244', '#c9604a', '#6f94b8', '#a3b35c', '#b87a9c'], DR = '#c98f5c', DRJ = '#e8bd84', DRC = '#8a5a3e', ZEL = '#38323c', ZL = '#e0b24a';


export function skorupa(sl) {
  const p = [], q = (a, c, d, e) => { for (const w of [a, c, d, a, d, e]) p.push(w[0], w[2], -w[1]); }, s = [sl.x, -sl.z, sl.y], O = .6; let zamek = 0;
  const plyta = (os, na, z0Otworu, A0, A1, Z0, Z1, dz) => {  
    const t = (na - z0Otworu) / s[os], in2 = 1 - os, H = t > 0 && abs(s[os]) > .15 ? dz.map(([a, c, d, g]) => [a + s[in2] * t, c + s[in2] * t, d + s[2] * t, g + s[2] * t]) : [], X = [...new Set([A0, A1, ...H.flatMap(h => [h[0], h[1]])])].filter(x => x >= A0 && x <= A1).sort((a, c) => a - c), Zy = [...new Set([Z0, Z1, ...H.flatMap(h => [h[2], h[3]])])].sort((a, c) => a - c), P = (x, z) => os ? [x, na, z] : [na, x, z];
    for (let i = 0; i < X.length - 1; i++) { let od = Z0; for (let j = 0; j < Zy.length - 1; j++) { const x = (X[i] + X[i + 1]) / 2, z = (Zy[j] + Zy[j + 1]) / 2, dziura = H.some(h => x > h[0] && x < h[1] && z > h[2] && z < h[3]); if (dziura) { if (Zy[j] > od) q(P(X[i], od), P(X[i + 1], od), P(X[i + 1], Zy[j]), P(X[i], Zy[j])); od = Zy[j + 1]; } } if (od < Z1) q(P(X[i], od), P(X[i + 1], od), P(X[i + 1], Z1), P(X[i], Z1)); }
    return H;
  };
  const D = v => dachZ(v) + .74, w0 = -O, w1 = S + O;
  plyta(1, w0, .13, -1.5, L + 1.5, -1, D(w0) + .02, s[1] < 0 ? OKNA_SE : []); plyta(1, w1, S - .13, -1.5, L + 1.5, -1, D(w1) + .02, s[1] > 0 ? OKNA_NW : []);
  const dach = (a, c, v0, v1) => q([a, v0, D(v0)], [c, v0, D(v0)], [c, v1, D(v1)], [a, v1, D(v1)]); dach(-1.5, L + 1.5, VK, w1 + .02); { let a = -1.5; for (const m of LUKARNY) { dach(a, m - .95, VK, w0 - .02); dach(m - .95, m + .95, VK, 3.3); a = m + .95; } dach(a, L + 1.5, VK, w0 - .02); }
  plyta(0, L + O, L - .1, -1.5, S + 1.5, -1, 7.2, []); const B = WROTA.brama, M = WROTA.padok; plyta(0, w0, .02, -1.5, S + 1.5, -1, 7.2, s[0] < 0 ? [[B[0], B[1], -.5, B[2]], [M[0], M[1] + .1, -.5, M[2]]] : []);
  zamek = p.length / 3; { const t = (w0 - .02) / s[0], h = t > 0 ? t : 0; q([w0, M[0] - .05 + s[1] * h, -1], [w0, M[1] + .3 + s[1] * h, -1], [w0, M[1] + .3 + s[1] * h, M[2] + .1 + s[2] * h], [w0, M[0] - .05 + s[1] * h, M[2] + .1 + s[2] * h]); }
  return {p, zamek};
}
 
const swiatlo = (u, v, z, n) => { const sc = min(v - Vi, Va - v, u - Ui, Ua - u); let s = z < .12 ? .74 + .26 * gl(0, .9, sc) : .78 + .22 * gl(0, .7, z); if (v < PRZOD - .1 && z < 1.25 && u > B0) s *= .84 + .16 * gl(0, 1.3, z); s *= 1 - .3 * gl(3, 6.2, z); s *= .98 + .1 * gl(.3, 2.5, v); s *= 1 + .22 * exp(-max(0, u) / 3) * gl(3.4, 5.6, v); return s * (n.z < -.5 ? .82 : n.z > .5 ? 1.04 : 1); };

export function zbuduj() {
  const b = new Bryly(swiatlo), r = b.r, szyby = [], swiatla = [];  
  const mur = (f, X, Zy, dziury) => {  
    X = [...new Set(X.map(x => +x.toFixed(3)))].sort((p, q) => p - q); Zy = [...new Set(Zy)].sort((p, q) => p - q);
    for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Zy.length - 1; j++) {
      const x = (X[i] + X[i + 1]) / 2, z = (Zy[j] + Zy[j + 1]) / 2; if (dziury.some(d => x > d[0] && x < d[1] && z > d[2] && z < d[3])) continue;
      for (let z0 = Zy[j]; z0 < Zy[j + 1] - 1e-4;) { const nr = Math.floor((z0 + .11) / 1.155 + 1e-4), z1 = min(Zy[j + 1], (nr + 1) * 1.155 - .11); b.q(f(X[i], z0), f(X[i + 1], z0), f(X[i + 1], z1), f(X[i], z1), 'cegla', WAP, {ou: X[i], ov: max(0, z0 + .11 - 1.155 * nr)}); z0 = z1; }
    }
  };
   
  for (const [O, v, w, k] of [[OKNA_SE, Vi, 0, 1], [OKNA_NW, Va, S, -1]]) {
    mur((u, z) => [u, v, z], [Ui - .3, Ua + .3, ...O.flatMap(o => [o[0], o[1]])], [0, O[0][2], O[0][3], dachZ(Vi) + .08], O);
    for (const [a, c, d, g] of O) {
      const e = w + k * .13, y = e + k * .05, m = (a + c) / 2; b.q([a, v, d], [a, e, d], [a, e, g], [a, v, g], 'cegla', '#fffaf0'); b.q([c, v, d], [c, e, d], [c, e, g], [c, v, g], 'cegla', '#fffaf0'); b.q([a, v, g], [c, v, g], [c, e, g], [a, e, g], 'cegla', '#efe2cc'); { const x = v + k * .06, A = a - .06, B = c + .06; b.q([A, e, d], [B, e, d], [B, x, d], [A, x, d], 'deski', DRJ); b.q([A, x, d - .06], [B, x, d - .06], [B, x, d], [A, x, d], 'deski', DR); }
      szyby.push([[a, e, d], [c, e, d], [c, e, g], [a, e, g]]); for (const [p, q, z0, z1] of [[a, c, g - .06, g], [m - .025, m + .025, d, g]]) b.q([p, y, z0], [q, y, z0], [q, y, z1], [p, y, z1], 'gladki', '#fbf3e2');
    }
  }
   
  for (const [u, W, [vo, zo], k] of [[Ui, Object.values(WROTA), OKNO_K, 1], [Ua, WROTA_NE, OKNO_P, -1]]) {
    const G = W.map(([a, c, g]) => [a, c, 0, g]), hw = q => max(0, (ZK - q) / .73); mur((v, z) => [u, v, z], [0, S, ...G.flatMap(o => [o[0], o[1]])], [0, ...G.map(o => o[3]), 2.9], G);
    for (let z = 2.9; z < 6.1; z += 1.155) { const z1 = min(z + 1.155, 6.2); b.q([u, VK - hw(z), z], [u, VK + hw(z), z], [u, VK + hw(z1), z1], [u, VK - hw(z1), z1], 'cegla', WAP, {ou: 0, ov: 0}); }
    const uz = k > 0 ? .02 : L - .02; for (const [a, c, , g] of G) { b.q([u, a, 0], [uz, a, 0], [uz, a, g], [u, a, g], 'cegla', WAP); b.q([u, c, 0], [uz, c, 0], [uz, c, g], [u, c, g], 'cegla', WAP); b.kl(min(u, u + k * .1), max(u, u + k * .1), a - .15, c + .15, g, g + .2, 'deski', DR, {bez: ''}); b.q([u, a, g], [u, c, g], [uz, c, g], [uz, a, g], 'deski', DRC); }
    const P = (i, R, x) => { const f = i / 12 * 6.2832; return [x, vo + cos(f) * R, zo + sin(f) * R]; }, x0 = u + k * .02, x1 = u + k * .05; for (let i = 0; i < 12; i++) b.q(P(i, .44, x1), P(i, .64, x1), P(i + 1, .64, x1), P(i + 1, .44, x1), 'cegla', '#d99a7c'); for (let i = 0; i < 12; i += 2) szyby.push([[x0, vo, zo], P(i, .45, x0), P(i + 1, .45, x0), P(i + 2, .45, x0)]);
    for (const [p, q, s, t] of [[.025, .45], [.45, .025]].map(([p, q]) => [vo - p, vo + p, zo - q, zo + q])) b.kl(min(x0, x1), max(x0, x1), p, q, s, t, 'gladki', '#fbf3e2', {bez: ''});
  }
  b.q([.3, Va - .03, 0], [.3, S, 0], [.3, S, 2.2], [.3, Va - .03, 2.2], 'cegla', WAP);  
   
  for (const [u, k, W] of [[.12, 1, [WROTA.boczne]], [L - .12, -1, WROTA_NE]]) for (const [a, c, g] of W) { for (let v = a; v < c - .01; v += .5) { const e = min(c, v + .5); b.q([u, v, 0], [u, e, 0], [u, e, g], [u, v, g], 'deski', '#b98a62', {obr: 1}); } for (const [z, q] of [[.45, .06], [g - .5, .06], [g * .5, .1]]) b.kl(min(u, u + k * q), max(u, u + k * q), a + .05, c - .05, z, z + .14, 'deski', q > .08 ? DRC : DR, {bez: ''}); }
   
  const U = [0, ...LUKARNY.flatMap(u => [u - .95, u + .95]), L], pol = (u0, u1, v0, v1) => { const n = Math.ceil(abs(v1 - v0) * 1.24); for (let i = 0; i < n; i++) { const p = v0 + (v1 - v0) * i / n, q = v0 + (v1 - v0) * (i + 1) / n; b.q([u0, p, dachZ(p)], [u1, p, dachZ(p)], [u1, q, dachZ(q)], [u0, q, dachZ(q)], 'deski', i % 2 ? '#e2b98c' : '#d8ae82', {h: .5, ou: u0}); } };
  pol(0, L, VK, S - .1);
  for (let i = 0; i < U.length - 1; i++) {
    const a = U[i], c = U[i + 1]; if (i % 2 === 0) { pol(a, c, VK, .1); continue; }
    const m = (a + c) / 2, ze = 4.02, zk = 4.85, ve = VK - (ZK - .12 - ze) / .73, vk = VK - (ZK - .12 - zk) / .73, vf = .25, p = (x0, x1, z0, z1, kol = '#c89468', pas = 'deski', v = vf) => b.q([x0, v, z0], [x1, v, z0], [x1, v, z1], [x0, v, z1], pas, kol); pol(a, c, VK, vk);
    for (const x of [a, c]) { b.tr([x, ve, ze], [m, vk, zk], [x, vk, zk], 'deski', '#d8ae82'); b.tr([x, vf, dachZ(vf)], [x, ve, ze], [x, vf, ze], 'deski', '#e2b98c'); b.q([x, vf, ze], [x, ve, ze], [m, vk, zk], [m, vf, zk], 'deski', '#d8ae82', {h: .5}); }
    p(a, m - .44, 2.7, ze); p(m + .44, c, 2.7, ze); p(a, c, 2.7, 3.14); b.tr([a, vf, ze], [c, vf, ze], [m, vf, zk], 'deski', '#c89468'); szyby.push([[m - .44, vf - .03, 3.14], [m + .44, vf - .03, 3.14], [m + .44, vf - .03, ze], [m - .44, vf - .03, ze]]); for (const [x0, x1, z0, z1] of [[m - .03, m + .03, 3.14, ze], [m - .44, m + .44, 3.46, 3.5], [m - .44, m + .44, 3.74, 3.78]]) p(x0, x1, z0, z1, '#cfe0e4', 'gladki', vf + .02); b.kl(a, c, .3, .5, 2.86, 2.95, 'deski', DR, {bez: ''});
  }
  const belkaV = (u, v0, z0, v1, z1, sz, wy) => { const g = sz / 2; for (const x of [u - g, u + g]) b.q([x, v0, z0 - wy], [x, v1, z1 - wy], [x, v1, z1], [x, v0, z0], 'deski', DR, {h: .125}); b.q([u - g, v0, z0 - wy], [u + g, v0, z0 - wy], [u + g, v1, z1 - wy], [u - g, v1, z1 - wy], 'deski', DR, {obr: 1, ton: .9}); };
  for (let u = .9; u < L; u += 1.81) { belkaV(u, S - .3, dachZ(S - .3), VK, dachZ(VK), .11, .15); const d = LUKARNY.some(m => abs(u - m) < 1.05) ? 3.1 : .3; belkaV(u, d, dachZ(d), VK, dachZ(VK), .11, .15); }
  b.kl(.35, Ua, VK - .09, VK + .09, 5.86, 6.08, 'deski', DR, {bez: 'zwg'});
   
  const RAMY = Array.from({length: 13}, (_, i) => 2.44 + MOD * i).filter(u => u < Ua - .3);
  for (const u of RAMY) { b.kl(u - .085, u + .085, Vi, Va, 2.72, 2.92, 'deski', DR, {bez: 'sn'}); b.kl(u - .08, u + .08, PRZOD - .02, PRZOD + .14, 0, 2.72, 'deski', DR, {bez: 'dg'}); b.kl(u - .07, u + .07, VK - .07, VK + .07, 2.92, 5.9, 'deski', DR, {bez: 'dg'}); for (const s of [-1, 1]) belkaV(u, VK + s * 1.5, 2.95, VK, 4.5, .09, .13); belkaV(u, PRZOD + .1, 2.05, PRZOD + .75, 2.74, .09, .12); b.zderz(u - .08, PRZOD - .02, u + .08, PRZOD + .14, 5, 'slup'); }
   
  const Xu = [Ui, 1.2, 2.44, 6.06, 11, 16.9, 22.4, ZB, ZB + MOD, ZB + 3 * MOD, 42.5, 45.5, Ua], bruk = (u0, u1, v0, v1, kol) => { const n = Math.ceil((v1 - v0) / .875 - 1e-6), X = [u0, ...Xu.filter(x => x > u0 + .05 && x < u1 - .05), u1]; for (let i = 0; i < n; i++) for (let j = 0; j < X.length - 1; j++) { const p = v0 + .875 * i, q = min(v1, p + .875); b.q([X[j], p, 0], [X[j + 1], p, 0], [X[j + 1], q, 0], [X[j], q, 0], 'bruk', kol, {ou: X[j], ov: 0, h: q - p}); } };
  bruk(-.1, L, PRZOD, Va + .02, '#f1e2cc'); bruk(0, B0, Vi, PRZOD, '#ecdcc6'); bruk(ZB, ZB + MOD + .06, Vi, PRZOD, '#c3cdd0'); bruk(ZB + 3 * MOD, L, Vi, PRZOD, '#e6d2b4');
  for (let v = Vi; v < PRZOD - .01; v += .5) { const q = min(PRZOD, v + .5); b.q([ZB + MOD, v, .02], [ZB + 3 * MOD, v, .02], [ZB + 3 * MOD, q, .02], [ZB + MOD, q, .02], 'deski', '#dba877', {ov: 0}); }
  b.kl(ZB + MOD, ZB + 3 * MOD, PRZOD - .1, PRZOD + .04, 0, .045, 'deski', DRC, {bez: 'dzw'});
  b.kl(ZB + MOD - .07, ZB + MOD + .07, Vi, PRZOD + .04, -.01, .05, 'deski', DRC, {bez: 'dsn'});  
  for (let v = 4.7; v < S; v += .875) b.q([-1.0, v, -.01], [-.1, v, -.01], [-.1, v + .875, -.01], [-1.0, v + .875, -.01], 'bruk', '#f1e2cc', {ov: 0});  
   
  const deski = b.deski = (p, q, z0, z1, kol, ton) => { for (let z = z0; z < z1 - .01; z += .5) { const g = min(z1, z + .5); b.q([...p, z], [...q, z], [...q, g], [...p, g], 'deski', kol, {ov: 0, ton}); } };
  for (let i = 0; i < 6; i++) {
    const m = SRODKI[i], u0 = m - MOD / 2, u1 = m + MOD / 2, dw = .68, F = PRZOD - .03, nx = 4, ny = 3, x0 = u0 + .02, x1 = u1 - .02;
    { const P = (i2, j) => { const e = min(i2, j, nx - i2, ny - j) === 0 ? .15 : 1; return [x0 + (x1 - x0) * i2 / nx, Vi + (PRZOD - .1 - Vi) * j / ny, .015 + e * .1 * (.4 + .6 * abs(sin(i2 * 2.7 + j * 1.9 + x0)))]; }; for (let p = 0; p < nx; p++) for (let q = 0; q < ny; q++) b.q(P(p, q), P(p + 1, q), P(p + 1, q + 1), P(p, q + 1), 'sloma', '#fff', {ou: p * .9, ov: 0, h: .625, l: 1.1}); }
    for (const [p, q] of [[u0, m - dw], [m + dw, u1]]) { deski([p, F + .07], [q, F + .07], .04, 1.24, DRJ); b.kl(p, q, F - .03, F + .12, 1.24, 1.32, 'deski', DR, {bez: 'dzw'}); b.zderz(p, F, q, F + .1, 1.32, 'boks'); }
    for (const x of [m - dw, m + dw]) { b.kl(x - .06, x + .06, F - .02, F + .11, 0, 2.38, 'deski', DR, {bez: 'dg'}); b.zderz(x - .06, F, x + .06, F + .1, 2.4, 'slup'); } b.kl(u0, u1, F - .02, F + .12, 2.38, 2.5, 'deski', DR, {bez: 'zw'});
    b.kl(m - .42, m + .42, F + .13, F + .17, 2.4, 2.74, 'deski', '#a8714a', {bez: 's'});  
  }
  b.kl(B0, ZB, PRZOD - .1, PRZOD + .06, 0, .05, 'deski', DRC, {bez: 'dzw'}); b.kl(B0, ZB, Vi, Vi + .05, 1.0, 1.14, 'deski', DR, {bez: 'dzw'});
  for (let i = 0; i <= 6; i++) { const u = B0 + MOD * i, K = [[Vi, 2.1], [1.5, 2.0], [2.7, 1.62], [3.7, 1.38], [PRZOD, 1.3]]; for (let j = 0; j < 4; j++) { const [v0, h0] = K[j], [v1, h1] = K[j + 1]; { const x = u; for (let z = 0; z < 1; z += .5) b.q([x, v0, z], [x, v1, z], [x, v1, z + .5], [x, v0, z + .5], 'deski', DRJ, {ov: 0, ou: v0}); b.q([x, v0, 1], [x, v1, 1], [x, v1, h1], [x, v0, h0], 'deski', DRJ, {ov: 0, ou: v0, h: .5}); } b.q([u - .05, v0, h0], [u + .05, v0, h0], [u + .05, v1, h1], [u - .05, v1, h1], 'deski', DRC, {obr: 1}); } b.zderz(u - .04, Vi, u + .04, PRZOD, 1.9, 'boks'); }
  wyposazenie(b, {RAMY, swiatla, deski, r});
   
  b.zderz(-2, -1, L + 1, Vi, 9, 'mur'); b.zderz(-2, Va, L + 1, S + 1, 9, 'mur'); b.zderz(Ua, -1, L + 1, S + 1, 9, 'mur'); b.zderz(-2, -1, Ui, WROTA.brama[0], 9, 'mur'); b.zderz(-2, WROTA.brama[1], Ui, WROTA.padok[0], 9, 'mur');
  return {b, szyby, swiatla, ramy: RAMY};
}
