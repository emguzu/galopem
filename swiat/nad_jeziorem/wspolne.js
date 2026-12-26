 
import {RAD, PI, TAU, sin, cos, max, min, abs, hypot, mix, gl, ogr, okrag} from '../miejsca/baza.js';
export const CZ = '#26262b', OCY = '#aab3b5', BIEL = '#f1efe8', MIOD = '#b87f48', ZIEL = '#6f9a78', TEAK = '#a9683d', BRAZ = '#8a7263';
export const me = (c, o = {}) => ({c, t: 'metal', j: .06, ...o});
 
export const tab = L => t => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t <= L[i][0]) { const [a, p] = L[i - 1], [b, q] = L[i]; return mix(p, q, gl((t - a) / (b - a)) * .5 + (t - a) / (b - a) * .5); } return L.at(-1)[1]; };
 
export function lawka(z, dl = 1.8, c = MIOD) {
  for (const s of [-1, 1]) { const y = s * (dl / 2 - .16), q = me(CZ, {bezk: 1}); z.rura([[.28, y, 0], [.2, y, .2], [.24, y, .4]], .026, 4, q); z.rura([[-.3, y, 0], [-.18, y, .2], [-.2, y, .42], [-.3, y, .86]], .026, 4, q); z.blisko(() => { z.rura([[.25, y, .4], [.27, y, .6], [.05, y, .66], [-.24, y, .62]], .02, 4, q); z.rura([[.2, y, .18], [0, y, .28], [-.18, y, .18]], .016, 3, q); }); z.belka([.24, y, .4], [-.2, y, .4], .035, me(CZ)); }
  for (const x of [.17, .02, -.13]) z.box(x, 0, .42, .125, dl, .035, {c, t: 'belka', obr: true, j: .2}); for (const [x, h] of [[-.235, .56], [-.275, .73]]) z.box(x, 0, h, .035, dl, .125, {c, t: 'belka', j: .2, ry: -12});
}
 
export function lampaKula(z, x, y, g) {
  z.w(x, y, g, 0, () => { z.tocz(0, 0, -.15, [[.075, 0], [.06, .5], [.045, 1.4], [.036, 1.45], [.032, 2.95]], 7, me(ZIEL)); z.tocz(0, 0, 2.78, [[.03, 0], [.075, .1], [.1, .16]], 8, me('#4f7d62')); z.zar(() => z.tocz(0, 0, 2.93, [[.09, 0], [.165, .05], [.21, .13], [.222, .215], [.205, .305], [.15, .38], [.075, .42], [0, .432]], 14, {c: '#f3f0e4', j: 0}), 0, 0, 3.1, {r: 8, kolor: '#ffd9a0', moc: .9}); z.kol(0, 0, .12); z.plama(0, 0, .3, .3); });
}
 
export function deska(z, dl, w, c, d, p, o = {}) {
  const n = o.n || 8, gr = o.gr || .045, K = []; for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, h = w / 2 * (1 - abs(t) ** (t > 0 ? o.nos || 2.4 : o.ogon || 3.6)) ** .7; K.push([t * dl / 2, max(h, .02), (o.lyzka ?? .05) * t * t * t * t]); }
  for (let i = 0; i < n; i++) { const [a, b, e] = K[i], [f, g, h] = K[i + 1]; z.quad([a, -b, e + gr], [f, -g, h + gr], [f, g, h + gr], [a, b, e + gr], {c, j: 0}); z.quad([a, b, e], [f, g, h], [f, -g, h], [a, -b, e], {c: d, j: 0}); for (const s of [-1, 1]) { const A = [a, s * b, e], B = [f, s * g, h], C = [f, s * g, h + gr], D = [a, s * b, e + gr]; s < 0 ? z.quad(A, B, C, D, {c: d, j: 0}) : z.quad(B, A, D, C, {c: d, j: 0}); } if (p && i > 0 && i < n - 1) z.quad([a, -.035, e + gr + .004], [f, -.035, h + gr + .004], [f, .035, h + gr + .004], [a, .035, e + gr + .004], {c: p, j: 0}); }
}
 
export const lina = (z, a, b, zw = .3, c = '#e8e2d0', r = .014, n = 8) => z.rura(Array.from({length: n + 1}, (_, i) => { const t = i / n; return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t) - 4 * zw * t * (1 - t)]; }), r, 4, {c, bezk: 1});
export const zwoj = (z, x, y, h, r = .26, c = '#e4dcc8') => z.blisko(() => { for (let k = 0; k < 3; k++) z.rura(Array.from({length: 13}, (_, i) => { const a = i / 12 * TAU; return [x + cos(a) * (r - k * .05), y + sin(a) * (r - k * .05) * .9, h + .02 + k * .025]; }), .017, 4, {c, bezk: 1}); });
 
export const opona = (z, x, y, h, r = .31) => z.os(x, y, h, [[r * .55, -.07], [r * .9, -.085], [r, -.04], [r, .04], [r * .9, .085], [r * .55, .07]], 12, {c: '#2b2a2f', t: 'opona', j: .1});
export const odbijacz = (z, x, y, h) => { z.tocz(x, y, h - .62, [[.02, 0, '#3a3a40'], [.1, .05, '#4a4a50'], [.13, .14, '#e6e3d8'], [.13, .5, '#eceade'], [.07, .6], [.03, .64]], 9, {c: '#eceade', j: 0}); z.belka([x, y, h], [x, y + (y < 0 ? .1 : -.1), h + .42], .014, {c: '#ddd6c4'}); };
 
export function plytaBruku(z, x, y, r, H, c) {
  const n = z.l() < .5 ? 5 : 6, f = z.l() * TAU, h = z.los(.02, .045), G = [], D = []; for (let i = 0; i < n; i++) { const a = f + i / n * TAU + z.los(-.22, .22), q = r * z.los(.82, 1.12), X = x + cos(a) * q, Y = y + sin(a) * q; D.push([X, Y, H(X, Y) - .02]); G.push([x + cos(a) * q * .84, y + sin(a) * q * .84, H(x + cos(a) * q * .84, y + sin(a) * q * .84) + h]); }
  const ton = z.los(.84, 1.16); z.wiel(G, {c, t: 'kamien', ton}); for (let i = 0; i < n; i++) { const k = (i + 1) % n; z.quad(D[i], D[k], G[k], G[i], {c, ton: ton * .74, rz: 1, obr: false}); }
}
 
export function placek(z, cx, cy, R, H, wys, o = {}, n = 16, m = 4) {
  const fa = Array.from({length: n}, () => z.los(.82, 1.12)), P = (i, k) => { const q = k / m, a = i % n / n * TAU, r = R * q * fa[i % n], x = cx + cos(a) * r, y = cy + sin(a) * r * (o.sp || 1); return [x, y, H(x, y) + wys(x, y, q) - (k === m ? .06 : 0)]; };
  for (let i = 0; i < n; i++) { z.wiel([P(0, 0), P(i, 1), P(i + 1, 1)], {...o, ton: z.los(.95, 1.05)}); for (let k = 1; k < m; k++) z.quad(P(i, k), P(i, k + 1), P(i + 1, k + 1), P(i + 1, k), {...o, rz: 1, obr: false}); }
}
 
export function fotel(z, c = '#2c332f', odch = 24) {
  z.box(.02, 0, .36, .5, .5, .05, {c, ry: 4}); z.w(-.22, 0, .38, 0, () => { z.box(0, 0, 0, .045, .5, .72, {c}); z.blisko(() => { for (const y of [-.14, 0, .14]) z.box(.03, y, .12, .012, .04, .48, {c: '#1c211f'}); }); }, {ry: -odch}); for (const s of [-1, 1]) { z.belka([.24, s * .25, 0], [.2, s * .25, .58], .045, {c}); z.belka([-.3, s * .25, 0], [-.22, s * .25, .56], .045, {c}); z.box(-.02, s * .27, .56, .56, .07, .035, {c}); }
}
