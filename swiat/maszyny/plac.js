 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {Splajn} from '../mapa.js';
import {Zbior, ziarnoZ, RAD, PI, TAU, sin, cos, max, min, abs, hypot, atan2, round, floor, mix, losy} from '../miejsca/baza.js';
import {koleiny} from '../miejsca/trasy_pomoc.js';
import {KU, naPlan, STALE, PETLE, Petla} from './uklad.js';
import {RYS, warsztat, walH} from './modele2.js';
import {SZCZ} from './czesci.js';
import {krzywo} from './bajka.js';
import {tasmociag} from './pojazdy.js';

 
const PROSTE = /wal|klody|worki|opony|glazy|rama|heder|automat|zbiornik/;  
export function postawRzeczy(R) {
  for (const o of STALE) {
    const wal = o.typ === 'wal_szczap', q = R.nowa(o.id, {stoi: 1, prog: wal ? 3 : 7, srednio: wal ? 4 : 20, zasieg: 150, r: o.dl / 2, ziarno: ziarnoZ(o.id), krzywy: PROSTE.test(o.typ) ? null : krzywo(o.dl, .95)}); if (wal || /klody|glazy/.test(o.typ)) q.farba = 0; if (wal) q.cala = 1;  
    q.kosc(q.kor, [0, 0, 0], z => { z.grunt(0, .6, .62); RYS[o.typ](z, o); if (o.typ === 'automat') { tasmociag(z); z.tocz(2.2, 0, 0, [[1.5, -.1], [1.1, .22], [.5, .62], [0, .74]], 11, {c: '#e8c493', t: 'glina', sp: [1.2, 1], j: .1}); } }); q.ustaw(o.x, o.y, o.g0 - .02, o.kat * RAD, o.poch);
  }
}
export function stojace(H) {
  const W = []; for (const o of STALE) {
    const z = new Zbior(o.id, {zasieg: 60}), c = cos(o.kat * RAD), s = sin(o.kat * RAD), q = [[.4, 0], [-.4, 0], [0, .4], [0, -.4]].map(([a, b]) => H(o.x + a * o.dl * c - b * o.szer * s, o.y + a * o.dl * s + b * o.szer * c)); o.g = (q[0] + q[1] + q[2] + q[3]) / 4; o.g0 = (q[0] + q[1]) / 2; o.poch = -atan2(q[0] - q[1], o.dl * .8); W.push(z);
    z.w(o.x, o.y, 0, o.kat, () => z.plama(0, 0, o.dl * .54, o.szer * .54, 0, .85));
    if (!o.wMapie) { const n = max(1, round(o.dl / o.szer * 1.3)); for (let i = 0; i < n; i++) { const a = n > 1 ? mix(-1, 1, i / (n - 1)) * (o.dl / 2 - o.szer * .42) : 0; z.kol(o.x + a * c, o.y + a * s, o.szer * .5); } }
  }
  const nowy = (n, o) => { const z = new Zbior('maszyny_' + n, {zasieg: 130, bliz: 9, prog: 11, ...o}); W.push(z); return z; }, pt = (u, v, d = 0) => { const [x, y] = naPlan(u, v); return [x, y, H(x, y) + d]; };
  { const z = nowy('warsztat'), [x, y] = naPlan(27, 1.35), g = H(x, y); z.grunt(g, .6, .6); z.w(x, y, g, KU, () => { z.plama(0, .4, 4.2, 1.1, 0, .6); warsztat(z); for (const q of [-2.1, -.9, .4, 1.2, 2.3, 3.5]) z.kol(q, .4, .62); }); }
  {  
    const z = nowy('row', {zasieg: 90}), Z = ['#8a6a48', '#9a7a54', '#7f6244']; for (const [u, v] of [[58.3, 22.6], [58.6, 24.8], [58.9, 27], [59.2, 29.2]]) { const [x, y] = naPlan(u, v); z.plama(x, y, .75, 1.5, KU, 1); } for (let i = 0; i < 8; i++) { const p = pt(59.7 + z.los(-.15, .3) + i * .05, 21.6 + i * 1.1, -.12); z.glaz(...p, z.los(.6, .8), z.los(.7, .95), z.los(.3, .48), {d: 1, c: z.z(...Z), t: 'glina', mech: .5}); }
    const p = pt(55, 22.9); z.grunt(p[2], .5, .7); z.glaz(p[0], p[1], p[2] - .05, 1.35, 1.25, .8, {d: 1, c: Z[1], t: 'glina', nr: 2}); z.glaz(p[0] + .9, p[1] + .5, p[2] - .05, .7, .7, .42, {d: 1, c: Z[0], t: 'glina'}); z.glaz(p[0] - .8, p[1] - .7, p[2] - .05, .6, .7, .36, {d: 1, c: Z[2], t: 'glina'}); z.kol(p[0], p[1], 1);
  }
  {  
    const z = nowy('sloma', {zasieg: 40}); z.blisko(() => { for (const [u, v, r, n] of [[4, 2.4, 1.3, 26], [16, 2.0, 1.6, 30], [30.6, 1.6, 1.2, 28], [24.5, 7.8, 1.6, 26], [36, 9.5, 1.2, 18], [-9, 8.5, 1.1, 14]]) for (let i = 0; i < n; i++) { const a = z.los(0, TAU), d = r * Math.sqrt(z.l()), [x, y, h0] = pt(u + cos(a) * d, v + sin(a) * d * .7, .015), k = z.los(0, PI), l = z.los(.08, .24), p = cos(k) * l, q = sin(k) * l; z.quad([x - p - q * .06, y - q + p * .06, h0], [x - p + q * .06, y - q - p * .06, h0], [x + p + q * .06, y + q - p * .06, h0 + z.los(0, .03)], [x + p - q * .06, y + q + p * .06, h0 + .01], {c: z.z('#e2c465', '#d2ae50', '#ecd488'), dwa: 1}); } });
  }
  {  
    const z = nowy('slady', {zasieg: 60}); for (const [n, roz, szer] of [['gasienicowy', 1.12, .42], ['teleskopowa', .8, .2], ['kombajn', 1.3, .42], ['burtowa', .72, .24]]) { const p = new Petla(PETLE[n]), L = []; for (let t = 0; t < p.T; t += .5) { const w = p.w(t); if (w.jedzie && !w.wMiejscu && (!L.length || hypot(L.at(-1)[0] - w.x, L.at(-1)[1] - w.y) > .8)) L.push([w.x, w.y]); if (n === 'kombajn' && L.length > 5) break; } const sp = new Splajn(L.slice(0, n === 'teleskopowa' ? 26 : 99), n === 'gasienicowy', 1); koleiny(z, H, sp, 0, sp.dl, {roz, szer, moc: .5, OX, OY}); }
  }
  return W;
}

 
export const KS = SZCZ.map(c => new T.Color(c));
export class Stos {  
  constructor(H, u, v, r, h, n, ile, zi) { Object.assign(this, {u, v, n, ile}); const l = losy(zi); this.L = Array.from({length: n}, (_, i) => { const q = Math.cbrt((i + 1) / n), a = i * 2.4 + l(), d = r * q * Math.sqrt(l()), [x, y] = naPlan(u + cos(a) * d, v + sin(a) * d * .85); return {x: x - OX, y: H(x, y) + .06 + h * q * (1 - d / (r * q + .01)), z: OY - y, rz: l() * TAU, ry: (l() - .5) * .8, rx: l() * 3, dl: .34 + l() * .16, g: .13 + l() * .07, c: KS[floor(l() * KS.length)]}; }); }
  cel(i) { return this.L[max(0, min(this.n - 1, i))]; }
}
 
export const polanaWalu = o => { const f = walH(o.dl, o.szer, 1.75), l = losy(77), c = cos(o.kat * RAD), s = sin(o.kat * RAD), L = []; for (let i = 0; i < o.dl * o.szer * 4; i++) { const x = (l() - .5) * (o.dl + .6), y = (l() - .5) * (o.szer + .9), h = f(x, y), brzeg = h < .12; L.push({x: o.x + x * c - y * s - OX, y: o.g + (brzeg ? .07 : h - .02), z: OY - (o.y + x * s + y * c), rz: l() * TAU, ry: brzeg ? 0 : (l() - .5) * .9, rx: l() * 3, dl: .4 + l() * .2, g: .17 + l() * .08, c: KS[floor(l() * KS.length)]}); } return L; };
