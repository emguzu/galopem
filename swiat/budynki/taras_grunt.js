 
 
 
import {zPrzyDworze} from './dwor_grunt.js';
const PX = 147.708, PY = 158.892, Z0 = 1, R = Math.SQRT1_2, YS = -8.19;
export const naPlan = (x, y) => [PX + R * (x + y), PY + R * (y - x)], lok = (X, Y) => [R * ((X - PX) - (Y - PY)), R * ((X - PX) + (Y - PY))];
const ul = (a, b, t) => a + (b - a) * t;
export const PT = .73, PB = 4.53, DNO = -1.2, MUR = .3;  
 
export const T0 = {x0: -5.93, x1: 6.19, y0: -14.31, xl: -6.56, xp: 6.82, wl: -6.25, wp: 6.51, yw: -14.45, sx0: -1.64, sx1: 1.9, zx1: -2.02, kx1: -1.9, ox0: 6.72, ox1: 13.62, oy0: -9.62, oy1: -6.5};
 
export const SCHODY = (() => { let yf = -16.4, w; for (let i = 0; i < 6; i++) { const gr = zPrzyDworze(.13, yf - .1), prog = PT - gr, n = Math.ceil(prog / .175); yf = -14.3125 - .3 * (n - 1); w = {prog, n, r: prog / n, yg: -14.3125, yf, gr}; } return w; })();
 
export const ZEJSCIE = (() => { let ye = -15.9, w; for (let i = 0; i < 6; i++) { const gr = zPrzyDworze(-4, ye), n = Math.ceil((gr - DNO) / .175); ye = T0.yw - .3 * n; w = {n, r: (gr - DNO) / n, ye, gr}; } let yb = -15.3; for (let i = 0; i < 6; i++) yb = T0.yw - 1.4 * (zPrzyDworze(2.3, yb) - DNO); return {...w, yb, gb: zPrzyDworze(2.3, yb)}; })();

export const DONICE = [[-2.15, -13.72, PT, .27, .95], [2.42, -13.72, PT, .27, .95], [-5.4, -8.75, PT, .3, 1.15], [5.72, -13.7, PT, .26, .9], [-5.45, -8.75, PB, .24, .8], [5.72, -8.75, PB, .24, .8], [8.6, -7.0, PT, .3, 1.35], [13.0, -7.1, PT, .32, 1.6], [12.95, -9.0, PT, .28, 1.0]];  
export const SKRZYNIE = [-3.9, 4.1], YSKRZ = -13.8, STOL = [3.9, -10.75], SOFA = [11.1, -7.12];
 
const LOK = [], BR = [];
{
  const B = SCHODY, Q = ZEJSCIE, d = -3, bal = 1.6, pw = (id, a, b, c, e, z0, z1 = z0) => LOK.push({id, r: [a, b, c, e], z0, z1}), ko = (id, a, b, c, e, z0, z1) => BR.push({id, r: [a, b, c, e], z0, z1});  
  pw('taras', T0.x0, T0.y0, T0.x1, YS, PT); pw('lacznik', T0.x1, T0.oy0, T0.ox0, YS, PT); pw('ogrod_zimowy', T0.ox0, T0.oy0, 13.55, T0.oy1, PT); pw('balkon', T0.x0, -11.24, T0.x1, YS, PB); pw('schody', T0.sx0, B.yf - .3, T0.sx1, T0.y0, B.gr, PT);
  pw('dno', T0.wl, T0.yw, T0.wp, YS, DNO); pw('zejscie', T0.wl, Q.ye, T0.zx1, T0.yw, Q.gr, DNO); pw('skarpa', T0.kx1, Q.yb, T0.wp, T0.yw, Q.gb, DNO);
  ko('sciana_dworu', -6.07, YS, 6.6, -6.4, d, 9); ko('sciana_wneki', 6.6, T0.oy1, 13.7, -6, d, 9);
  ko('mur_l', T0.xl, Q.ye, T0.wl, YS, d, MUR + .3); ko('mur_p', T0.wp, Q.ye, T0.xp, YS, d, MUR + .3); ko('policzek', T0.zx1 - .14, Q.ye, T0.kx1, T0.yw, d, Q.gr + .95); ko('podest_ogrod', T0.xp, T0.oy0, T0.ox1, T0.oy1, d, PT - .36);
  for (const x of [-1.65, 1.91]) ko('porecz_' + (x < 0 ? 'l' : 'p'), x - .05, B.yf - .1, x + .05, T0.y0, d, PT + bal);
  ko('balustrada_l', -6.03, -14.29, -1.6, -14.17, PT, PT + bal); ko('balustrada_p', 1.86, -14.29, 6.29, -14.17, PT, PT + bal); ko('bok_l', -6.03, -14.29, -5.93, YS, PT, PT + bal); ko('bok_p', 6.19, -14.29, 6.29, -9.65, PT, PT + bal); ko('bok_lacznik', 6.24, -9.72, 6.76, -9.62, PT, PT + bal);
  for (const [n, x, y, a, z] of [['dom_l', -5.98, -8.42, .12, PB], ['dom_p', 6.24, -8.42, .12, PB], ['srodek_l', -6.02, -11.24, .16, PB], ['srodek_p', 6.28, -11.24, .16, PB], ['przod_l', -5.995, -14.16, .13, PT], ['przod_p', 6.255, -14.16, .13, PT]]) ko('slup_' + n, x - a, y - a, x + a, y + a, d, z);
  for (const [n, x] of [['l', -6.72], ['p', 6.98]]) ko('drabinka_' + n, x - .15, -12.6, x + .15, -11.15, d, 4.4);
  ko('szklo_przod', T0.ox0, T0.oy0, T0.ox1, -9.48, PT, 3.2); ko('szklo_bok', 13.5, T0.oy0, T0.ox1, T0.oy1, PT, 4); ko('szklo_taras_1', T0.ox0, T0.oy0, 6.86, -9.42, PT, 3.4); ko('szklo_taras_2', T0.ox0, -8.40, 6.86, YS, PT, 3.8); ko('drzwi_ogrod', 5.8, -9.49, 6.74, -9.38, PT, PT + 2.1);  
  ko('balkon_przod', -6.03, -11.3, 6.29, -11.18, PB, PB + bal); ko('balkon_l', -6.03, -11.3, -5.93, YS, PB, PB + bal); ko('balkon_p', 6.19, -11.3, 6.29, YS, PB, PB + bal);
  DONICE.forEach(([x, y, z, q], i) => ko('donica_' + i, x - q * .8, y - q * .8, x + q * .8, y + q * .8, z, z + 1)); SKRZYNIE.forEach((x, i) => ko('skrzynia_' + i, x - .75, YSKRZ - .175, x + .75, YSKRZ + .175, PT, PT + .8));
  { const [x, y] = STOL, [u, v] = SOFA; ko('stol', x - 1.05, y - .85, x + 1.05, y + .85, PT, PT + .8); ko('sofa', u - 1.2, v - .45, u + 1.2, v + .45, PT, PT + .85); ko('stolik', u - .4, v - 1.45, u + .4, v - .65, PT, PT + .45); }
}
const pr = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(p => naPlan(...p));
 
export const POWIERZCHNIE = LOK.map(({id, r, z0, z1}) => ({id, obrys: pr(...r), h0: z0 + Z0, h1: z1 + Z0}));
 
export const KOLIZJE = BR.map(({id, r, z0, z1}) => ({id, obrys: pr(...r), z0: z0 + Z0, z1: z1 + Z0}));
 
const BRYLA = [[-6.9, ZEJSCIE.ye - .05, 7.16, -6.4], [-2.0, SCHODY.yf - .5, 2.26, ZEJSCIE.ye], [6.8, -9.75, 13.75, -6.4]];
export const OBRYSY = BRYLA.map((r, i) => ({id: 'taras_dworu_' + i, obrys: i === 1 ? [[r[0], r[1]], [r[2], r[1]], [r[2] + 1.4, r[3]], [r[0] - 1.4, r[3]]].map(p => naPlan(...p)) : i === 2 ? [[7.1, -11.25], [8.7, r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]].map(p => naPlan(...p)) : pr(...r)}));  
 
export function naTarasie(X, Y, zapas = 0) { if (Math.abs(X - PX) > 24 || Math.abs(Y - PY) > 24) return false; const [x, y] = lok(X, Y); return BRYLA.some(([a, b, c, d]) => x > a - zapas && x < c + zapas && y > b - zapas && y < d + zapas); }
 
export function pokladTarasu(X, Y, z = 0, krok = .4) { const [x, y] = lok(X, Y); let h = null; for (const {r: [a, b, c, d], z0, z1} of LOK) if (x >= a && x <= c && y >= b && y <= d) { const q = ul(z0, z1, (y - b) / (d - b)) + Z0; if (q <= z + krok && (h === null || q > h)) h = q; } return h; }
 
export function gruntTarasu(X, Y, z = 99) { if (Math.abs(X - PX) > 24 || Math.abs(Y - PY) > 24) return null; const h = pokladTarasu(X, Y, z > 50 ? 3 : z, .15); if (h !== null) return h; const [x, y] = lok(X, Y); for (const {id, r: [a, b, c, d], z0, z1} of LOK) if ((id === 'dno' || id === 'zejscie' || id === 'skarpa') && x >= a && x <= c && y >= b && y <= d) return ul(z0, z1, (y - b) / (d - b)) + Z0; return null; }
 
export function kolizjaTarasu(X, Y, z, r = .3, w = 1.4) { const [x, y] = lok(X, Y); return BR.find(({r: [a, b, c, d], z0, z1}) => z + .35 < z1 + Z0 && z + w > z0 + Z0 && Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d)) < r) || null; }
 
export function odPrzeszkody(X, Y, z, w = 1.4) {
  const [x, y] = lok(X, Y); let n = null; for (const {id, r: [a, b, c, d], z0, z1} of BR) { if (z + .35 >= z1 + Z0 || z + w <= z0 + Z0 || x < a - 1 || x > c + 1 || y < b - 1 || y > d + 1) continue;
    const dx = x < a ? x - a : x > c ? x - c : 0, dy = y < b ? y - b : y > d ? y - d : 0; let q, nx, ny; if (dx || dy) { q = Math.hypot(dx, dy); nx = dx / q; ny = dy / q; } else { const e = [x - a, c - x, y - b, d - y], i = e.indexOf(Math.min(...e)); q = -e[i]; nx = [-1, 1, 0, 0][i]; ny = [0, 0, -1, 1][i]; }
    if (!n || q < n.d) n = {d: q, nx: R * (nx + ny), ny: R * (ny - nx), co: 'taras_' + id}; }
  return n;
}
 
const DZIURY = [[T0.xl + .02, ZEJSCIE.yb, T0.xp - .02, -8.15], [T0.xl + .02, ZEJSCIE.ye, T0.kx1 - .03, ZEJSCIE.yb]];
 
export const nadWykopem = (x, y) => DZIURY.some(([a, b, c, d]) => x > a - .05 && x < c + .05 && y > b - .05 && y < d + .05);
 
export function wytnijWykop(I, naLok, dodaj) {
  const [gx0, gy0, gx1, gy1] = [T0.xl, ZEJSCIE.ye, T0.xp, -8.15]; let W = I;
  for (const [x0, y0, x1, y1] of DZIURY) {
    const N = []; for (let i = 0; i < W.length; i += 3) {
      const t = [W[i], W[i + 1], W[i + 2]], q = t.map(naLok); if (q.every(p => p[0] <= gx0) || q.every(p => p[0] >= gx1) || q.every(p => p[1] <= gy0) || q.every(p => p[1] >= gy1)) { N.push(...t); continue; }
      let P = t; for (const [os, zn, g] of [[0, 1, x0], [0, -1, x1], [1, 1, y0], [1, -1, y1]]) {  
        const f = P.map(k => (naLok(k)[os] - g) * zn); if (f.every(v => v >= 0)) continue; const w = [], z = []; for (let a = 0; a < P.length; a++) { const b = (a + 1) % P.length; (f[a] >= 0 ? w : z).push(P[a]); if (f[a] >= 0 !== f[b] >= 0) { const n = dodaj(P[a], P[b], f[a] / (f[a] - f[b])); w.push(n); z.push(n); } }
        for (let a = 1; a < z.length - 1; a++) N.push(z[0], z[a], z[a + 1]); P = w; if (P.length < 3) break; }
    } W = N;
  } return W;
}
