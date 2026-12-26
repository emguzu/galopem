 
import {M} from '../mapa.js';
import {Zbior, RAD, TAU, sin, cos} from './baza.js';
import {tekst} from './napisy.js';
export default function (H) {
  const t = M.trasy.find(q => q.id === 'lasek'), W = []; if (!t) return W; const sp = t.splajn, d = M.obiekty.find(o => o.id === 'drogowskaz_lasek');
  if (d) { const z = new Zbior('lasek_drogowskaz', {zasieg: 90, bliz: 18}), h = H(d.x, d.y); W.push(z); z.grunt(h, .5, .6); const D = {c: '#8f6a45', t: 'belka'}, tab = (s, k, napis) => z.w(0, 0, s, k, () => { z.box(.42, -.075, 0, 1.15, .045, .27, {c: '#b48a5c', t: 'deski'}); z.wiel([[.99, -.1, 0], [1.2, -.1, .135], [.99, -.1, .27]], {c: '#b48a5c', dwa: 1}); for (const e of [-1, 1]) z.obraz([.42 - e * .52, -.075 - e * .028, .03], [.42 + e * .52, -.075 - e * .028, .03], [.42 + e * .52, -.075 - e * .028, .24], [.42 - e * .52, -.075 - e * .028, .24], tekst(napis, 200, 44, '#5d4028', '#ffe9b8', 32)); });
    z.w(d.x, d.y, h, 0, () => { z.plama(0, 0, .4, .4, 0, .6); z.belka([0, 0, -.3], [.02, 0, 2.05], .13, D); z.tocz(.02, 0, 2.05, [[.1, 0], [.05, .08], [0, .12]], 6, {c: '#d9b98a'}); const kat = (x, y) => Math.atan2(y - d.y, x - d.x) / RAD; tab(1.62, kat(100.4, 227), 'LASEK'); tab(1.27, kat(118, 200), 'OGRÓD'); for (let i = 0; i < 4; i++) z.glaz(cos(i * 1.7) * .22, sin(i * 1.7) * .22, .02, .13, .11, .1, {d: 0}); }); }
  const z = new Zbior('lasek', {zasieg: 85, bliz: 20}); W.push(z); const bok = (s, o) => { const p = sp.w(s); return [p.x - sin(p.kat) * o, p.y + cos(p.kat) * o, p.kat]; };
   
  { const o = t.przeszkody[1], [x, y, k] = bok(o.s, -2.75), h = H(x, y); z.grunt(h, .5, .6); z.w(x, y, h, k / RAD - 90, () => { z.plama(0, 0, 1, 1, 0, .7); z.glaz(.2, 0, .62, .34, 1, .92, {d: 1, c: '#6b4c36', t: 'kora', cm: '#6d8c3a', mech: .35}); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, r = .75; z.rura([[.3, cos(a) * r * .6, .62 + sin(a) * r * .55], [.55, cos(a) * r * 1.2, .66 + sin(a) * r * 1.05], [.5 + z.los(0, .3), cos(a + .2) * r * 1.55, .7 + sin(a + .2) * r * 1.3]], [.075, .02], 5, {t: 'kora', c: '#7a5a42'}); } }).kol(x, y, .8); }
   
  for (const [s, o, dl, r] of [[36, 4.1, 5, .24], [180, -4.2, 4.2, .2]]) { const [x, y, k] = bok(s, o), c = cos(k + .2), i = sin(k + .2), L = [-1, 0, 1].map(e => { const X = x + c * e * dl / 2, Y = y + i * e * dl / 2; return [X, Y, H(X, Y) + r * .75]; }); z.grunt(H(x, y), .4, .6); z.rura(L, [r, r * .8], 8, {t: 'kora', c: '#80664e', kon: '#e3c08a'}); z.blisko(() => { for (let q = 0; q < 6; q++) { const e = z.los(-.9, .9); z.glaz(x + c * e * dl / 2, y + i * e * dl / 2, H(x + c * e * dl / 2, y + i * e * dl / 2) + r * 1.5, .22, .13, .05, {d: 0, c: '#6d8c3a', t: 'gladkie'}); } }); for (const e of [-.8, -.4, 0, .4, .8]) z.kol(x + c * e * dl / 2, y + i * e * dl / 2, r + .12); }
  return W;
}
