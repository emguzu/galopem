 
import {RAD, PI, TAU, sin, cos, min, round, okrag, mix} from '../miejsca/baza.js';
export const CZ = '#26262b', OP = '#35333a', ST = '#a4abad', SZ = '#4b4b53', SZKLO = '#40525c';
export const me = (c, o = {}) => ({c, t: 'metal', j: .06, ...o});
 
export function kolo(z, x, y, r, w, F, bok = 1, {n = 14, ciezkie = true, q = .56, srodek = 0} = {}) {
  if (!srodek) r *= 1.07; w *= 1.15; const f = r * q, U = g => z.w(x, y, srodek ? 0 : r, bok > 0 ? 0 : 180, g);
  z.osobno(() => U(() => {
    z.os(0, -w / 2, 0, [[f, 0], [r * .82, 0], [r * .97, w * .12], [r * .97, w * .88], [r * .82, w], [f, w]], n, {c: OP, j: .05}); z.os(0, w / 2, 0, [[f * 1.03, 0], [f * .95, -.015], [f * .86, -w * .3], [f * .4, -w * .22], [f * .34, .01], [0, .02]], 12, me(F, {j: 0})); z.os(0, -w / 2, 0, [[0, .05], [f, .04]], 10, {c: '#4c4744'});
    if (ciezkie) z.blisko(() => { const m = round(r * 14 + 3); okrag(m, a => { for (const s of [-1, 1]) z.w(0, 0, 0, 0, () => z.w(0, s * w * .23, 0, s * 26, () => z.box(0, 0, r * .95, r * .12, w * .5, r * .062, {c: '#2d2b31', j: .1, zw: [.7, .95], pom: 'tp'})), {ry: (a + (s > 0 ? PI / m : 0)) / RAD}); }); okrag(6, a => z.box(cos(a) * f * .6, w * .27, sin(a) * f * .6 - .03, .06, .05, .06, {c: '#8b8f90'})); });
  }), () => U(() => { z.os(0, -w / 2, 0, [[r * .97, 0], [r * .97, w]], 9, {c: OP}); z.os(0, w / 2, 0, [[r * .97, 0, OP], [f, .005, F], [0, .02]], 9, {c: OP}); z.os(0, -w / 2, 0, [[0, 0], [r * .97, 0]], 9, {c: '#2b2a30'}); }));
}
export const os = (z, x, y, h, g = .12) => z.rura([[x, -y, h], [x, y, h]], g, 6, me(SZ, {bezk: 1}));
 
export const swiatlo = (z, x, y, h, r = .1, c = '#fff0c0', t = 1) => { const m = () => z.zar(() => z.box(x, y, h - r, .05, r * 2.2, r * 1.8, {c, pom: t > 0 ? 'l' : 'r'})); if (r < .08) return m(); z.w(x - .05 * t, y, h, 0, () => { z.tocz(0, 0, 0, [[r * 1.75, -.06], [r * 1.8, .05], [r * 1.3, .08]], 9, me(CZ)); z.zar(() => z.tocz(0, 0, .05, [[r * 1.4, 0], [r * 1.05, .06], [0, .1]], 8, {c})); }, {ry: 90 * t}); };
export const kogut = (z, x, y, h) => z.zar(() => z.tocz(x, y, h, [[.075, 0], [.075, .11], [.04, .16], [0, .17]], 7, {c: '#ff9a2c'}));
export const blotnik = (z, x, y, r, w, c, a0, a1, g = .05, n = 7) => { r = [r[0] * 1.08, r[1] * 1.07]; w *= 1.1; g *= 1.4; for (let i = 0; i < n; i++) { const a = mix(a0, a1, i / n) * RAD, b = mix(a0, a1, (i + 1) / n) * RAD, f = (q, e, s) => [x + cos(q) * e, y + s * w / 2, r[1] + sin(q) * e], A = [f(a, r[0], -1), f(a, r[0], 1), f(b, r[0], 1), f(b, r[0], -1)], B = [f(a, r[0] - g, -1), f(a, r[0] - g, 1), f(b, r[0] - g, 1), f(b, r[0] - g, -1)]; z.quad(A[0], A[1], A[2], A[3], me(c)); z.quad(B[1], B[0], B[3], B[2], {c, ton: .5}); z.quad(B[0], A[0], A[3], B[3], {c, ton: 1.12}); z.quad(A[1], B[1], B[2], A[2], {c, ton: 1.12}); } };
 
export function kabina(z, {xa, xb, y, h0, h1, dg = .16, tg = .08, dach = '#a83038', slupki = CZ, otwarta = 0, wys = .16, ok = .12, srodek = 1, dno = .35, przod = 1}) {
  const y0 = y * .93, y1 = y * 1.04; wys *= 1.3; ok *= 1.35; for (const s of [-1, 1]) { const A = [xa, s * y0, h0], B = [xb, s * y0, h0], D = [xb - dg, s * y1, h1], E = [xa + tg, s * y1, h1]; z.belka(B, D, .1, me(slupki)); z.belka(A, E, .1, me(slupki)); z.belka(A, B, .07, me(slupki)); if (srodek) z.belka([mix(xa, xb, .42), s * y0, h0], [mix(xa + tg, xb - dg, .4), s * y1, h1], .05, me(slupki)); if (!(otwarta && (otwarta === 2 || s > 0))) s < 0 ? z.szyba(A, B, D, E, {c: SZKLO}) : z.szyba(B, A, E, D, {c: SZKLO}); }
  if (przod) z.szyba([xb, -y0, h0], [xb, y0, h0], [xb - dg, y1, h1], [xb - dg, -y1, h1], {c: SZKLO}); z.szyba([xa, y0, h0], [xa, -y0, h0], [xa + tg, -y1, h1], [xa + tg, y1, h1], {c: SZKLO});
  if (dno) z.box((xa + xb) / 2, 0, h0 - dno, xb - xa, y0 * 2, dno, me(slupki)); z.fbox((xa + xb + tg - dg) / 2, 0, h1 - .02, xb - xa - dg + ok * 2 + .1, y * 2 + ok, wys, .05, me(dach, {spod: 1}));
}
export const lusterko = (z, x, y, h, d = .3) => z.blisko(() => { const s = Math.sign(y); z.belka([x, y, h], [x + .1, y + s * d, h + .04], .03, me(CZ)); z.box(x + .11, y + s * (d + .06), h - .16, .06, .2, .36, me(CZ)); });
export const komin = (z, x, y, h0, h1, r = .07) => { r *= 1.35; z.rura([[x, y, h0], [x + .03, y, h1 - .2], [x - .02, y, h1 - .05], [x - .16, y, h1 + .08]], [r, r, r * 1.1, r * 1.5], 7, me(SZ)); z.rura([[x, y, h0 + .1], [x, y, h0 + (h1 - h0) * .62]], r * 1.7, 8, me(CZ)); };
export const stopnie = (z, x, y, h0, n, d = .27, sz = .42) => z.blisko(() => { for (let i = 0; i < n; i++) z.box(x, y, h0 + i * d, sz, .2, .04, me(SZ)); for (const s of [-1, 1]) z.belka([x + s * sz / 2, y, h0], [x + s * sz / 2, y, h0 + (n - 1) * d + .06], .035, me(SZ)); });
export const dyszel = (z, x, x1, y0, h, c, h1 = .5) => { for (const s of [-1, 1]) z.belka([x, s * y0, h], [x1 - .15, s * .05, h1], .13, me(c)); z.tocz(x1, 0, h1 - .03, [[.04, 0], [.11, 0], [.11, .06], [.04, .06]], 8, me(SZ)); z.belka([x1 - .5, .16, h1 + .12], [x1 - .5, .16, .05], .08, me(SZ)); z.box(x1 - .5, .16, 0, .26, .26, .05, me(SZ)); };
 
export const silownik = (z, a, b, g = .1) => { const s = [0, 1, 2].map(i => mix(a[i], b[i], .56)); z.rura([a, s], g * .55, 6, me(CZ)); z.rura([s, b], g * .32, 5, me('#d6dbdc')); };
 
export function skosy(z, P, L, H, K, n = 6) { z.quad(P(0, 0), P(L, 0), P(L, H), P(0, H), {c: K[0], j: 0}); for (let i = 0; i < n; i++) { const a = i / n * L, b = (i + .5) / n * L, d = min(H * .6, L / n); z.quad(P(a, 0, 1), P(b, 0, 1), P(min(L, b + d), H, 1), P(min(L, a + d), H, 1), {c: K[1], j: 0}); } }
export const BC = ['#f2efe6', '#d8382c'], ZC = ['#f0d24a', '#26262b'];
export const SZCZ = ['#f4dab0', '#ebcb9c', '#dcb686', '#cdbba2', '#b9aea2', '#e6c394', '#f8e4c0'];  
 
export function polano(z, x, y, h, dl, g, rz, ry, rx, c) { z.w(x, y, h, rz, () => { const a = dl / 2, P = [[-g * .55, -g * .35], [g * .55, -g * .35], [0, g * .6]], q = {c, t: 'belka', j: .2, rz: 1, obr: false}; for (let i = 0; i < 3; i++) { const A = P[i], B = P[(i + 1) % 3]; z.quad([-a, B[0], B[1]], [-a, A[0], A[1]], [a, A[0], A[1]], [a, B[0], B[1]], i === 1 ? {...q, c: '#7a5b42', t: 'kora'} : q); } z.wiel(P.map(p => [a, ...p]), {c: '#efd9b0'}); z.wiel([...P].reverse().map(p => [-a, ...p]), {c: '#efd9b0'}); }, {rx, ry}); }
