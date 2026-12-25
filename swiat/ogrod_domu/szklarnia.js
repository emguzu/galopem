

import {Zbior, sin, cos, abs, mix} from '../miejsca/baza.js';
import {SZK, BECZKA, WARZYWNIK, TRUSKAWKI, MALINY} from './uklad.js';
const ZIEL = ['#6f9f45', '#82ad4e', '#5d8c40', '#94b85c'], ALU = {c: [.84, .9, .92], t: 'gladkie', j: .06}, owoc = (z, x, y, h, r, c) => z.tocz(x, y, h, [[0, -r], [r * .9, -r * .35], [r * .85, r * .45], [0, r * .85]], 5, {c, j: .12}), jagoda = (z, x, y, h, r, c) => z.tocz(x, y, h, [[0, -r], [r, .1 * r], [0, r]], 4, {c, j: .12});

function dom(z) {
  const s = SZK, h = s.dl / 2, b = s.szer / 2, d = s.drzwi, c0 = s.coko, zD = s.kal - (s.kal - s.okap) * d / b, K = z.X.szk, da = s.dl / s.pol;
  z.grunt(s.z - .1, .3, .75); for (const e of [-1, 1]) { z.box(0, e * b, -.45, s.dl + .1, .11, .45 + c0, {c: '#d6d0c3', t: 'beton'}); z.box(-h, e * (b + d) / 2, -.45, .11, b - d, .45 + c0, {c: '#d6d0c3', t: 'beton'}); } z.box(h, 0, -.45, .11, s.szer, .45 + c0, {c: '#d6d0c3', t: 'beton'}); z.box(-h - .02, 0, -.3, .16, d * 2, .325, {c: '#c9c2b4', t: 'beton'}); z.grunt();
  z.quad([-h, -d - .12, .015], [h - .05, -d - .12, .015], [h - .05, d + .12, .015], [-h, d + .12, .015], {c: '#b9a88f', t: 'kamien', rz: 1, obr: false}); z.box(-h - .42, .1, -.25, .62, 1.0, .25, {c: '#a7a196', t: 'kamien', rz: 3});
  const pr = (a, q, g = .035) => z.belka(a, q, g, ALU);
  for (let i = 0; i <= s.pol; i++) { const a = -h + i * da, w = i % s.pol ? .024 : .05; for (const e of [-1, 1]) { pr([a, e * b, c0], [a, e * b, s.okap], w); pr([a, e * b, s.okap], [a, 0, s.kal], w); } if (i % s.pol && i % 2) z.blisko(() => pr([a, -.42, s.kal - .34], [a, .42, s.kal - .34], .02)); }
  for (const e of [-1, 1]) { pr([-h - .03, e * b, s.okap], [h + .03, e * b, s.okap], .06); pr([-h, e * b, c0 + .02], [h, e * b, c0 + .02], .045); for (const [a, q] of [[-h, -h + da], [h, h - da]]) z.blisko(() => pr([a, e * (b - .02), s.okap - .05], [q, e * (b - .02), c0 + .05], .022)); }
  pr([-h - .05, 0, s.kal + .01], [h + .05, 0, s.kal + .01], .065);
  for (const a of [-h, h]) { if (a > 0) pr([a, -b, s.okap], [a, b, s.okap], .035); else for (const e of [-1, 1]) pr([a, e * d, s.okap], [a, e * b, s.okap], .035); for (const e of [-1, 1]) { pr([a, e * d, a < 0 ? .02 : c0], [a, e * d, zD], .035); if (a > 0) z.blisko(() => pr([a, e * b, s.okap - .05], [a, e * d, c0 + .05], .02)); } }

  { const x = -h - .06, y0 = d + .02, y1 = d * 3 - .02; pr([x, -d, 1.93], [x, y1 + .1, 1.93], .055); for (const y of [y0, y1]) pr([x, y, .06], [x, y, 1.9], .042); for (const q of [.08, .72, 1.08, 1.86]) pr([x, y0, q], [x, y1, q], .04); }
  { const a = .3, f = .26, k = (s.kal - s.okap) / b, P = (q, y, w = 0) => [q, -y, s.kal - k * y + w]; for (const q of [a, a + da]) pr(P(q, .08, .04), [q, -.78, s.kal - k * .78 + .3], .028); pr([a, -.78, s.kal - k * .78 + .3], [a + da, -.78, s.kal - k * .78 + .3], .03); void f; z.blisko(() => pr(P(a + da / 2, .7), [a + da / 2, -.76, s.kal - k * .76 + .28], .018)); }

  const y0 = b - .31; for (const e of [-1, 1]) z.box(.05, e * y0, 0, s.dl - .3, .52, .24, {c: '#c09468', t: 'deski', gora: {c: '#5b4433', t: 'slama'}});
  for (const e of [-1, 1]) for (let i = 0; i < 7; i++) {
    if (e < 0 && i === 6) continue; const a = -h + .42 + i * .58, y = e * (y0 + .02), pap = i === 2 || i === 5, wys = pap ? .62 : 1.12 + z.los(0, .22);
    z.rura([[a, y, .22], [a + z.los(-.03, .03), y, .24 + wys * .5], [a + z.los(-.05, .05), y - e * .02, .24 + wys]], .011, 4, {c: pap ? '#6d9248' : '#8aa85a', bezk: 1}); if (!pap) z.blisko(() => z.rura([[a, y, .24 + wys], [a, y - e * .1, s.okap + .22]], .004, 3, {c: '#e6dcc2', bezk: 1}));
    const n = pap ? 8 : 13; for (let q = 0; q < n; q++) { const t = (q + .4) / n, az = q * 2.4 + z.los(-.4, .4), aisle = -e * sin(az) > .25 ? .62 : 1; K.lisc(z, pap ? 'galaz_h' : 'galaz_ro', a, y, .32 + t * wys, az, z.los(.1, .5), z.los(-.9, -.3), (pap ? .28 : mix(.5, .3, t)) * aisle, pap ? .24 : mix(.46, .3, t) * (aisle < 1 ? .8 : 1), z.z(...ZIEL), {dol: .8, w: .06}); }
    for (let q = 0; q < (pap ? 4 : 6); q++) { const t = .12 + (q >> 1) * .24 + (q % 2) * .05, k = (q >> 1) * 2.1 + i, r = pap ? .034 : z.los(.032, .046), f = () => owoc(z, a + cos(k) * .1 + (q % 2) * .05, y - e * (.09 + .08 * abs(sin(k))), .36 + t * wys, r, pap ? z.z('#c93a26', '#e39a2c') : z.z('#d8362b', '#e2502f', '#ecab36', '#9cba4e')); if (q < 2) f(); else z.blisko(f); }
  }
  z.blisko(() => { const y = -(b - .3), a = h - .5; z.box(a, y, .24, .56, .46, .04, {c: '#c79c6c', t: 'deski'}); for (const q of [-.16, .02, .18]) { z.tocz(a + q, y + .06, .28, [[.05, 0], [.07, .11], [.06, .11], [0, .1]], 7, {c: '#b9693f', t: 'glina'}); K.kepka(z, 'zurawka', a + q, y + .06, .38, 4, .12, .1, ['#93b85a', '#7da84c'], .3, 1.1); }
    z.tocz(-h + .5, -.33, .015, [[.09, 0], [.105, .2], [.045, .235]], 9, {c: '#b7c2c6', t: 'metal'}); z.rura([[-h + .58, -.33, .06], [-h + .8, -.33, .27]], .013, 5, {c: '#b7c2c6'});
    z.rura([[-.2, b - .34, .3], [-.12, b - .4, 1.3], [-.1, .5, 1.92]], .012, 4, {c: '#8aa85a', bezk: 1}); z.tocz(-.1, .52, 1.62, [[0, -.12], [.075, -.06], [.085, .02], [.04, .1], [.018, .2]], 8, {c: '#efab2c'}); });
  for (let i = 0; i < 3; i++) K.lisc(z, 'tarcza', -.1 + i * .12 - .1, .6, 1.72 + i * .08, 1.6 + i * 2, .3, -.6, .3, .28, '#86ab52', {w: .05});

  z.rura([[h - .2, .52, .24], [h - .2, .45, 1.3], [h - .4, .2, 2.12], [.4, .1, 2.25], [-1.1, -.06, 2.27]], [.026, .022, .018, .012, .007], 4, {c: '#7a5a42', t: 'kora', bezk: 1});
  for (let i = 0; i < 17; i++) { const t = i / 16; K.tarcza(z, 'klon', [mix(h - .35, -1.4, t), z.los(-.34, .34), z.los(2.05, 2.2)], [z.los(-.3, .3), z.los(-.4, .4), z.los(.5, 1)], z.los(.34, .5), z.z('#a3c355', '#86ad48', '#b7cf6b'), {w: .05, lis: 1}); }
  z.blisko(() => { for (const [a, y] of [[1.1, .2], [.35, -.22], [-.5, .16]]) for (let i = 0; i < 8; i++) jagoda(z, a + cos(i * 2.4) * .045 * (1 - i / 10), y + sin(i * 2.4) * .045 * (1 - i / 10), 2.0 - i * .024, .024, '#5b3a68'); });
  z.zar(() => z.tocz(0, 0, 1.93, [[0, 0], [.06, .04], [.045, .13], [0, .15]], 7, {c: '#ffd58c', ton: 1}), 0, 0, 1.9, {kolor: '#ffbe6a', r: 5.5, moc: .9}); z.plama(0, 0, 2.6, 1.6, 0, .5);
}


const WARZYWA = [[.5, .5, 'zurawka', 7, .23, .24, ['#a9d05a', '#bcdc72', '#93c04e'], .35, 1.15], [.62, .62, 'tarcza', 7, .3, .3, ['#8fb5a0', '#a5c8b0', '#7ba48c'], .3, 1.25], [.42, .36, 'zdzbla', 0, .44, .3, ['#83ad5a', '#9ac268']], [.5, .46, 'hosta', 6, .32, .15, ['#8f4458', '#6c9a4c', '#a2506a'], .7, 1.3], [.8, .8, 'tarcza', 7, .5, .42, ['#7fae52', '#92bf60'], .25, .9], [.45, .4, 'zdzbla', 0, .56, .24, ['#8bb884', '#a0c890']]];
function warzywnik(z, H) {
  const w = WARZYWNIK, n = w.zagony, dz = w.dl / n, l = 1.55, g = (a, c) => { const [x, y] = z.plan(a, c); return H(x, y); };
  for (let i = 0; i < n; i++) {
    const a = -w.dl / 2 + (i + .5) * dz, p = (u, v, h) => [a + u, v, g(a + u, v) + h], [du, dv, rys, ile, dl, sz, K, e0, e1] = WARZYWA[i % 6], X = z.X.war;
    for (let q = 0; q < 3; q++) { const c0 = -w.szer / 2 + q * w.szer / 3, c1 = c0 + w.szer / 3; z.quad(p(-l / 2, c0, .16), p(l / 2, c0, .16), p(l / 2, c1, .16), p(-l / 2, c1, .16), {c: '#6b4e39', t: 'slama', j: .1}); z.quad(p(-l / 2 - .12, c1, -.05), p(-l / 2 - .12, c0, -.05), p(-l / 2, c0, .16), p(-l / 2, c1, .16), {c: '#5a4130'}); z.quad(p(l / 2 + .12, c0, -.05), p(l / 2 + .12, c1, -.05), p(l / 2, c1, .16), p(l / 2, c0, .16), {c: '#5a4130'}); }
    for (let u = -l / 2 + du / 2 + .06; u < l / 2 - .1; u += du) for (let v = -w.szer / 2 + dv / 2; v < w.szer / 2; v += dv) { const h = g(a + u, v) + .17; ile ? X.kepka(z, rys, a + u, v, h, ile, dl, sz, K, e0, e1, {w: .1}) : X.krzyz(z, rys, a + u, v, h - .02, 2, dl, sz, z.z(...K), {w: .3}); }
    if (i === 4) z.blisko(() => { for (let q = 0; q < 3; q++) { const v = -1.4 + q * 1.4; z.tocz(a + .35, v, g(a, v) + .2, [[0, 0], [.17, .04], [.19, .12], [.1, .2], [0, .19]], 9, {c: '#d98a2e'}); } });
    if (i === 2) for (let q = 0; q < 5; q++) { const v = -1.8 + q * .9; for (const e of [-1, 1]) z.rura([[a + e * .5, v, g(a, v)], [a, v + e * .06, g(a, v) + 1.75]], .014, 4, {c: '#b99463', bezk: 1}); for (let k = 0; k < 6; k++) X.tarcza(z, 'galaz_h', [a + (k % 2 ? 1 : -1) * .5 * (1 - k / 6.5), v, g(a, v) + .25 + k / 6 * 1.3], [k % 2 ? 1 : -1, z.los(-.5, .5), .4], .42, z.z(...ZIEL), {lis: 2, w: .12}); }
  }
  for (const e of [-1, 1]) for (let i = 0; i < 14; i++) { const u = -w.dl / 2 + (i + .5) * w.dl / 14, v = e * (w.szer / 2 + .32); z.box(u, v, g(u, v) - .05, w.dl / 14 - .05, .42, .09, {c: '#a8a196', t: 'kamien', j: .16, rz: z.los(-2, 2)}); }
}
function truskawki(z, H) {
  const t = TRUSKAWKI, r = 5, g = (a, c) => { const [x, y] = z.plan(a, c); return H(x, y); };
  for (let i = 0; i < r; i++) {
    const v = -t.szer / 2 + (i + .5) * t.szer / r; for (let q = 0; q < 3; q++) { const u0 = -t.dl / 2 + q * t.dl / 3, u1 = u0 + t.dl / 3, p = (u, e, h) => [u, v + e, g(u, v + e) + h]; z.quad(p(u0, -.3, .1), p(u1, -.3, .1), p(u1, .3, .1), p(u0, .3, .1), {c: '#3c3a3d'}); z.quad(p(u0, -.42, 0), p(u1, -.42, 0), p(u1, -.3, .1), p(u0, -.3, .1), {c: '#343236'}); z.quad(p(u1, .42, 0), p(u0, .42, 0), p(u0, .3, .1), p(u1, .3, .1), {c: '#343236'}); }
    for (let u = -t.dl / 2 + .3; u < t.dl / 2; u += .52) { const h = g(u, v) + .11; z.X.tru.kepka(z, 'galaz_ro', u, v, h, 4, .3, .27, ['#5a9a48', '#6cab52', '#7fb85c'], .2, .95, {w: .08}); z.blisko(() => { for (let k = 0; k < 1; k++) jagoda(z, u + z.los(-.2, .2), v + z.z(-1, 1) * z.los(.16, .27), h + .02, .026, '#cf2b2a'); }); }
  }
}

export function szklarnia(H, X) {
  const z = new Zbior('ogrod_szklarnia', {zasieg: 130, bliz: 7, prog: 11}); z.X = X; z.w(SZK.x, SZK.y, SZK.z, SZK.kat, () => dom(z));
  const [x, y] = BECZKA, g = H(x, y); z.tocz(x, y, g - .03, [[.27, 0], [.3, .1], [.31, .45], [.3, .8], [.27, .92], [.24, .92], [.24, .86], [0, .86]], 12, {c: '#2b5aa8'}); z.plama(x, y, .42, .42, 0, .6);
  return z;
}
function maliny(z, H) {
  const [a, b] = MALINY, n = 13; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = mix(a[0], b[0], t) + z.los(-.15, .15), y = mix(a[1], b[1], t) + z.los(-.15, .15), g = H(x, y), w = z.los(1.15, 1.5);
    for (let q = 0; q < 13; q++) { const k = (q + .6) / 13; z.X.mal.lisc(z, 'galaz_ro', x, y, g + k * w, q * 2.4, z.los(.2, .7), z.los(-.7, 0), z.los(.4, .52), .42, z.z('#6fa353', '#82b35e', '#5c9148', '#98be6c'), {w: .2, dol: .75}); }
    z.blisko(() => { for (let q = 0; q < 4; q++) jagoda(z, x + cos(q * 2.4) * .24, y + sin(q * 2.4) * .24, g + .5 + q * .13, .03, '#c22a48'); }); }
}
export function grzadki(H, X) { const z = new Zbior('ogrod_grzadki', {zasieg: 110, bliz: 6, prog: 10}); z.X = X; z.w(WARZYWNIK.x, WARZYWNIK.y, 0, WARZYWNIK.kat, () => warzywnik(z, H)); z.w(TRUSKAWKI.x, TRUSKAWKI.y, 0, TRUSKAWKI.kat, () => truskawki(z, H)); maliny(z, H); return z; }
