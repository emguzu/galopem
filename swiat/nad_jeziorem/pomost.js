 
import {M} from '../mapa.js';
import {Zbior, RAD, sin, cos, max, min, abs, hypot, atan2, mix, round} from '../miejsca/baza.js';
import {CZ, OCY, me, lina, zwoj, opona, odbijacz, lampaKula} from './wspolne.js';
import {WODA} from './lodz.js';
const MI = ['#8fbfa3', '#86b59a', '#9ac7ab'], RD = '#8a6a50';
export const osPomostu = () => { const P = M.pomosty.find(o => o.id === 'pomost_stalowy')?.punkty || [[248, 38.3], [250.5, 26.5]], [a, b] = P.slice(-2), D = M.pomosty.find(o => o.id === 'dojscie_pomost')?.punkty || [[246.8, 45], a]; return {a, b, dojscie: D, dl: hypot(b[0] - a[0], b[1] - a[1]), kat: atan2(b[1] - a[1], b[0] - a[0]) / RAD}; };
 
export const naPomoscie = (u, v = 0, O = osPomostu()) => { const c = cos(O.kat * RAD), s = sin(O.kat * RAD); return [O.a[0] + c * u - s * v, O.a[1] + s * u + c * v]; };
export function pomost(H) {
  const O = osPomostu(), h = .56, L = O.dl, z = new Zbior('pomost_nad_jeziorem', {zasieg: 210, bliz: 26}), W = [z];
  z.w(O.a[0], O.a[1], WODA, O.kat, () => {
    const nu = 8, d = L / nu; z.box(L / 2, 0, -.35, L, 3, h + .3, {c: '#6f8871', t: 'metal', pom: 'g'}); for (const v of [-1.5, 1.5]) z.box(L / 2, v, h - .14, L + .06, .08, .14, me('#7ea88b')); for (const u of [-.02, L + .02]) z.box(u, 0, h - .14, .08, 3.08, .14, me('#7ea88b'));
    for (let i = 0; i < nu; i++) for (const s of [-1, 1]) { const a = i * d + .02, b = (i + 1) * d - .02, y0 = s * .03, y1 = s * 1.47, q = (A, B, C, D, o) => s > 0 ? z.quad(A, B, C, D, o) : z.quad(D, C, B, A, o);
      if (i % 2 === 0) q([a, y0, h], [b, y0, h], [b, y1, h], [a, y1, h], {c: MI[(i + (s > 0 ? 1 : 0)) % 3], t: 'beton', rz: 2, j: .08}); else { q([a, y0, h - .025], [b, y0, h - .025], [b, y1, h - .025], [a, y1, h - .025], {c: '#a18d76', t: 'kamien', rz: 1, j: .06}); z.blisko(() => { const n = 3; for (let k = 0; k <= n; k++) z.belka([mix(a, b, k / n), y0, h - .012], [mix(a, b, k / n), y1, h - .012], .022, {c: RD, t: 'rdza', bezk: 1}); for (const m of [0, 1, 2]) z.belka([a, mix(y0, y1, m / 2), h - .012], [b, mix(y0, y1, m / 2), h - .012], .022, {c: RD, t: 'rdza', bezk: 1}); for (let k = 0; k < n; k++) for (const m of [0, 1]) { const x = (k + m) % 2 ? [k + 1, k] : [k, k + 1]; z.belka([mix(a, b, x[0] / n), mix(y0, y1, m / 2), h - .011], [mix(a, b, x[1] / n), mix(y0, y1, (m + 1) / 2), h - .011], .02, {c: RD, t: 'rdza', bezk: 1}); } }); } }
    z.belka([0, 0, h + .005], [L, 0, h + .005], .05, me('#6f9a80'));
    for (const [u, v] of [[1.6, -1.66], [4.6, -1.66], [7.4, -1.66], [10.2, -1.66], [2.6, 1.66], [8.6, 1.66]]) opona(z, u, v, .3); for (const v of [-.9, .4]) z.w(L + .16, v, .28, 90, () => opona(z, 0, 0, 0));
    for (const [u, v, g] of [[.3, -1.32, .9], [L - .3, -1.32, .85], [L - .3, 1.32, .5], [5.9, -1.36, .4]]) { z.tocz(u, v, h, [[.08, 0], [.08, g], [0, g + .03]], 8, me('#5f8d6c')); z.kol(u, v, .1); }
     
    { const u = L - 1.25; for (const e of [-.1, .1]) z.box(u + e, -.25, h + .43, .18, 1.9, .05, {c: '#8f7d64', t: 'belka', obr: true}); for (const v of [-1.0, .5]) { z.box(u, v, h, .3, .07, .43, {c: '#7a6a55', t: 'belka'}); } z.kol(u, -.9, .2); z.kol(u, .3, .2); z.plama(u, -.25, .4, 1.1); }
    { const u = L - 3.1; z.box(u, 1.12, h + .84, 1.15, .62, .045, {c: '#9aa796', t: 'beton', spod: 1}); for (const e of [-.42, .42]) z.box(u + e, 1.12, h, .09, .09, .84, me('#5f8d6c')); z.kol(u, 1.12, .35); }
    z.blisko(() => { z.w(L - 4.7, 1.0, h, 200, () => { const c = '#3f8f57'; z.box(0, 0, .4, .48, .5, .04, {c, spod: 1}); z.box(-.24, 0, .42, .04, .5, .44, {c, ry: -10}); for (const a of [-.2, .2]) for (const b of [-.21, .21]) z.belka([a * 1.15, b * 1.1, 0], [a, b, .4], .035, {c}); for (const s of [-1, 1]) z.box(0, s * .26, .6, .46, .05, .03, {c}); }); zwoj(z, 3.1, -.9, h); zwoj(z, L - .55, .75, h, .22); z.box(6.4, 1.05, h, .42, .28, .2, {c: '#3f7fb0', zw: [1.08, 1.08]}); for (const [a, b, r] of [[5.2, 1.3, .12], [5.45, 1.18, .09], [4.95, 1.2, .1]]) z.glaz(a, b, h + r * .5, r, r, r * .8, {d: 0}); });
  });
   
  { const [p, q] = [O.dojscie[0], O.dojscie.at(-1)], l = hypot(q[0] - p[0], q[1] - p[1]), kat = atan2(q[1] - p[1], q[0] - p[0]) / RAD, y = new Zbior('dojscie_na_pomost', {zasieg: 120, bliz: 22}); W.push(y);
    y.w(p[0], p[1], 0, kat, () => { const g0 = u => { const w = y.plan(u, 0); return H(w[0], w[1]); }, z0 = max(WODA + .5, g0(0) + .1), z1 = WODA + h + .02, f = u => mix(z0, z1, min(1, max(0, u / (l * .55)))), n = round(l / .155); y.osobno(() => { for (let i = 0; i < n; i++) { const u = (i + .5) * l / n; y.box(u, 0, f(u) - .035, l / n - .012, 1.24, .035, {c: '#8c7365', t: 'belka', obr: true, j: .1, pom: 'pt'}); } }, () => { for (let i = 0; i < 4; i++) { const a = l * i / 4, b = l * (i + 1) / 4; y.quad([a, -.62, f(a)], [b, -.62, f(b)], [b, .62, f(b)], [a, .62, f(a)], {c: '#8c7365', t: 'deski', rz: 1}); } }); for (const v of [-.65, .65]) for (let i = 0; i < 3; i++) { const a = l * i / 3, b = l * (i + 1) / 3; y.belka([a, v, f(a) - .03], [b, v, f(b) - .03], .05, {c: '#e9e7df', j: 0, bezk: 1}, .1); } for (let u = .5; u < l; u += 1.9) for (const v of [-.52, .52]) { const w = y.plan(u, v), g = H(w[0], w[1]) - .3; if (f(u) - g > .1) y.box(u, v, g, .1, .1, f(u) - g - .06, {c: '#6d5b4b', t: 'belka'}); } });
    y.w(0, 0, 0, 0, () => lampaKula(y, 245.7, 45.6, H(245.7, 45.6))); }
  return W;
}
 
export function cumy(z, l) { const O = osPomostu(), pt = (u, v) => [...naPomoscie(u, v, O), WODA + .56 + .4]; const a = l.punkt(-2.75, -1.1, .85), b = l.punkt(1.55, -1.15, .95); lina(z, pt(O.dl - .3, 1.32), a, .18); lina(z, pt(O.dl - .3, -1.32), b, .3); }
