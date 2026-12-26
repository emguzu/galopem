 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {Zbior, RAD, PI, TAU, sin, cos, max, min, abs, hypot, atan2, mix, round} from '../miejsca/baza.js';
import {CZ, OCY, BIEL, me, lina, zwoj} from './wspolne.js';
import {WODA} from './lodz.js';
import {odbicie} from './odbicie.js';
import {Szklo} from './szklo.js';
 
let SZ; const szyba = (z, a, b, c, d, w = [0, 0]) => { SZ.szyba(z, a, b, c, d); z.osobno(() => {}, () => z.quad(...[a, b, c, d].map(q => [q[0] + w[0], q[1] + w[1], q[2]]), {c: '#4a5560', dwa: 1, j: .1})); };
export const DOM = {x: 5.9, y: 178.2, kat: 173.7, poklad: .62, u0: -6, u1: 6, kabina: [-5.1, 2.8, 2.0], h: 2.32};
export const KLADKA = {a: [32.4, 179.05], b: [6, 182], szer: 1.32, h: .4};
export const naPokladzie = (u, v) => { const c = cos(DOM.kat * RAD), s = sin(DOM.kat * RAD); return [DOM.x + c * u - s * v, DOM.y + s * u + c * v]; };
const p = DOM.poklad, [k0, k1, kv] = DOM.kabina, h = DOM.h, CR = '#34343b', PIA = '#c4a26c', FI = '#7a4dff';

export function latarnia(z, x, y, g, s = 1, moc = .8) {
  z.w(x, y, g, 20, () => {
    z.box(0, 0, 0, .19 * s, .19 * s, .025, me(CZ)); for (const a of [45, 135, 225, 315]) z.belka([cos(a * RAD) * .115 * s, sin(a * RAD) * .115 * s, 0], [cos(a * RAD) * .115 * s, sin(a * RAD) * .115 * s, .28 * s], .016, me(CZ));
    z.zar(() => z.tocz(0, 0, .03, [[.055 * s, 0], [.055 * s, .14 * s], [.015, .17 * s], [0, .24 * s]], 7, {c: '#ffe0a0', j: 0}), 0, 0, .2, {r: 5 * s + 1, moc}); z.tocz(0, 0, .28 * s, [[.14 * s, 0], [.12 * s, .025], [.03, .1 * s], [0, .11 * s]], 4, {c: CZ, faza: 45, plaskie: 1});
  });
}
export function kladka(H) {
  const z = new Zbior('czerwona_kladka', {zasieg: 230, bliz: 24}), {a, b, szer, h} = KLADKA, l = hypot(b[0] - a[0], b[1] - a[1]), kat = atan2(b[1] - a[1], b[0] - a[0]) / RAD, z0 = max(h, H(...a) - WODA + .06), f = u => u < 5 ? mix(z0, h, min(1, u / 5)) : h, K = ['#c4644a', '#cd6f53', '#b95a42', '#c96a50', '#c0604a'];
  z.w(a[0], a[1], WODA, kat, () => {
    z.osobno(() => { const n = round(l / .19); for (let i = 0; i < n; i++) { const u = (i + .5) * l / n; z.box(u, z.los(-.012, .012), f(u) - .045, l / n - .014, szer, .045, {c: K[(i * 7 + (i >> 2)) % 5], t: 'belka', obr: true, j: .1, pom: i % 2 ? '' : 'rl'}); } },
      () => { for (let i = 0; i < 6; i++) { const q = l * i / 6, w = l * (i + 1) / 6; z.quad([q, -szer / 2, f(q)], [w, -szer / 2, f(w)], [w, szer / 2, f(w)], [q, szer / 2, f(q)], {c: '#c4644a', t: 'deski', rz: 1}); for (const s of [-1, 1]) { const A = [q, s * szer / 2, f(q) - .06], B = [w, s * szer / 2, f(w) - .06], u = e => [e[0], e[1], e[2] + .06]; z.quad(...(s < 0 ? [A, B, u(B), u(A)] : [B, A, u(A), u(B)]), {c: '#9a4633'}); } } });
    for (let u = 3.4; u < l - .5; u += 2.55) z.box(u, 0, -.2, 2.42, szer - .1, h + .14, {c: '#26262c', t: 'metal', j: .05}); for (const v of [-.6, .6]) z.belka([0, v, f(0) - .1], [5, v, f(5) - .1], .09, {c: '#3a3338'}, .1); for (let i = 1; i < 5; i++) z.box(l * i / 5, 0, f(l * i / 5) + .001, .05, szer, .004, {c: '#6b2c20'});
    for (const [u, v] of [[.4, -.58], [l * .38, .58], [l * .72, -.58], [l - .35, -.52]]) latarnia(z, u, v, f(u));  
    zwoj(z, l - 1.5, .42, h, .19);
  }); return z;
}
function boki(z) {
  const sc = (a, b, s, o) => { const v = s * kv; z.quad(...(s < 0 ? [[a, v, p], [b, v, p], [b, v, p + h], [a, v, p + h]] : [[b, v, p], [a, v, p], [a, v, p + h], [b, v, p + h]]), o); };
  const zeb = (a, b, s) => { const n = round((b - a) / .16); z.osobno(() => { sc(a, b, s, {c: '#2a2a30', j: 0}); for (let i = 0; i < n; i++) z.box(a + (i + .5) * (b - a) / n, s * (kv + .015), p, (b - a) / n * .62, .035, h, {c: CR, j: .1, pom: 'g'}); }, () => sc(a, b, s, {c: CR, j: 0})); };
  const okna = (a, b, n, s) => { const v = s * kv, d = (b - a) / n; for (let i = 0; i < n; i++) { const q = a + i * d + .05, w = a + (i + 1) * d - .05; szyba(z, ...(s < 0 ? [[q, v, p + .1], [w, v, p + .1], [w, v, p + h - .1], [q, v, p + h - .1]] : [[w, v, p + .1], [q, v, p + .1], [q, v, p + h - .1], [w, v, p + h - .1]]), [0, -s * .06]); if (d < .7 && n === 1) z.quad([q, v - s * .05, p + .1], [w, v - s * .05, p + .1], [w, v - s * .05, p + h - .1], [q, v - s * .05, p + h - .1], {c: '#59636b', dwa: 1}); } for (let i = 0; i <= n; i++) z.box(a + i * d, v, p, .09, .09, h, {c: BIEL, j: 0}); for (const [w, e] of [[p, .1], [p + h - .1, .1]]) z.box((a + b) / 2, v, w, b - a, .085, e, {c: BIEL, j: 0}); };
  okna(k0 + .05, k0 + 2.0, 3, -1); zeb(k0 + 2.05, -.05, -1); okna(0, k1 - .02, 3, -1);  
  for (let i = 0; i < 3; i++) z.w(k0 + 2.65 + i * .94, -kv - .07, p + .42, 0, () => { z.box(0, 0, 0, .88, .035, 1.42, me('#9ba3a8')); z.quad([-.41, -.02, .03], [.41, -.02, .03], [.41, -.02, 1.39], [-.41, -.02, 1.39], {c: '#232a3c', j: .05}); z.blisko(() => { for (let k = 1; k < 5; k++) z.box(-.41 + k * .164, -.021, .03, .008, .004, 1.36, {c: '#59647c'}); for (let k = 1; k < 9; k++) z.box(0, -.021, .03 + k * .151, .82, .004, .008, {c: '#59647c'}); }); });
  okna(k0 + .05, k0 + 1.9, 3, 1); zeb(k0 + 1.95, -1.15, 1); okna(-1.1, -.72, 1, 1); zeb(-.67, -.05, 1); okna(0, k1 - .02, 3, 1);  
}
function rufa(z) {
  const u = k0, q0 = {c: BIEL, j: 0}, R = (v0, v1, z0, z1, d, o) => z.box(u - d / 2, (v0 + v1) / 2, z0, d, v1 - v0, z1 - z0, o); R(-kv, kv, p, p + h, .04, {c: '#2a2a30', j: 0}); R(.75, 1.95, p + .1, p + h - .05, .09, q0); z.blisko(() => { for (let i = 0; i < 15; i++) R(.83, 1.87, p + .2 + i * .125, p + .3 + i * .125, .115, {c: '#dfded6', j: .03}); });
  for (const v of [-.05, -1.05]) { R(v - .42, v + .42, p + .04, p + 2.1, .1, q0); z.box(u, v, p + .28, .108, .52, 1.69, {c: '#353b45', j: 0}); z.blisko(() => { z.quad([u - .056, v + .25, p + .3], [u - .056, v + .1, p + .3], [u - .056, v + .14, p + 1.95], [u - .056, v + .25, p + 1.95], {c: '#8a857c', j: 0}); }); SZ.szyba(z, [u - .062, v + .25, p + .3], [u - .062, v - .25, p + .3], [u - .062, v - .25, p + 1.95], [u - .062, v + .25, p + 1.95]); }
  for (const v of [-1.95, -1.4]) z.belka([-5.95, v, p - .1], [-5.55, v, p + h + .7], .05, me(OCY)); for (let i = 1; i < 10; i++) z.box(-5.95 + .04 * i, -1.675, p - .1 + i * .3, .16, .52, .035, me(OCY));
  for (const v of [-.55, .55]) { z.rura([[-6.2, v, .75], [-6.28, v, .3], [-6.3, v, -.3]], [.09, .05], 6, me('#3a3b42')); z.fbox(-6.2, v, .62, .2, .18, .36, .05, me('#aeb4b8')); } z.box(-6.12, 0, .36, .1, 1.5, .3, me('#8f979b'));
}
function wnetrze(z, srodek) {  
  const q0 = {c: BIEL, j: 0}; for (const v of [-kv, 0, kv]) z.box(k1, v, p, .1, .11, h, q0); z.box(k1, 0, p + h - .12, .1, kv * 2, .12, q0); z.box(k1, kv / 2, p, .1, kv, .09, q0);
  szyba(z, [k1, .06, p + .1], [k1, kv - .06, p + .1], [k1, kv - .06, p + h - .12], [k1, .06, p + h - .12], [-.05, 0]); SZ.szyba(z, [k1 - .06, -.62, p + .08], [k1 - .06, -.02, p + .08], [k1 - .06, -.02, p + h - .12], [k1 - .06, -.62, p + h - .12]); if (!srodek) return;
  z.quad([0, -kv + .06, p + .012], [k1, -kv + .06, p + .012], [k1, kv - .06, p + .012], [0, kv - .06, p + .012], {c: '#8d7459', t: 'deski', rz: 5}); z.quad([.05, -kv + .05, p], [.05, kv - .05, p], [.05, kv - .05, p + h], [.05, -kv + .05, p + h], {c: '#77736f', j: 0});
  z.blisko(() => { z.box(.09, -1.2, p, .06, .8, 2.0, {c: '#4b4038'}); z.fbox(.75, .95, p + .02, .9, 1.7, .36, .07, {c: '#8e939b'}); z.fbox(.4, .95, p + .36, .24, 1.7, .42, .07, {c: '#9ba0a8'}); z.fbox(.62, 1.35, p + .38, .18, .45, .34, .06, {c: '#d9b35a'}); z.box(1.75, .7, p + .3, .6, .9, .04, {c: '#5b4433', spod: 1}); z.box(1.75, .7, p, .1, .1, .3, me(CZ)); });
  { const w = k0 + 2.03; z.quad([k0, -kv + .06, p + .012], [w, -kv + .06, p + .012], [w, kv - .06, p + .012], [k0, kv - .06, p + .012], {c: '#7d6750', t: 'deski', rz: 5}); z.quad([w, kv - .05, p], [w, -kv + .05, p], [w, -kv + .05, p + h], [w, kv - .05, p + h], {c: '#8a8175', j: 0});  
    z.blisko(() => { z.fbox(w - .72, .35, p + .02, 1.35, 1.7, .34, .05, {c: '#6b5140'}); z.fbox(w - .74, .35, p + .36, 1.3, 1.62, .16, .06, {c: '#e8e2d4'}); z.fbox(w - .95, .35, p + .5, .85, 1.66, .06, .03, {c: '#4f7f8f'}); for (const v of [-.05, .75]) z.fbox(w - .22, v, p + .52, .32, .62, .13, .05, {c: '#f4efe4'}); z.box(w - .03, .35, p + 1.25, .03, .7, .46, {c: '#c49a5a'}); z.box(w - .05, .35, p + 1.29, .02, .6, .38, {c: '#5f8ea6'}); z.box(w - .3, -1.35, p, .5, .45, .5, {c: '#5b4433'}); }); z.zar(() => z.tocz(w - .3, -1.35, p + .5, [[.05, 0], [.13, .1], [.09, .3], [0, .3]], 8, {c: '#ffd48a', j: 0}), w - .3, -1.2, p + .9, {r: 4.5, moc: .8, kolor: '#ffbf78'}); }
  z.blisko(() => { z.box(.12, .95, p + 1.15, .03, 1.1, .7, {c: '#4b4038'}); z.quad([.14, .45, p + 1.2], [.14, 1.45, p + 1.2], [.14, 1.45, p + 1.8], [.14, .45, p + 1.8], {c: '#c9a56a', j: 0}); z.quad([.145, .45, p + 1.2], [.145, 1.45, p + 1.2], [.145, 1.45, p + 1.42], [.145, .45, p + 1.5], {c: '#4d7c8e', j: 0}); z.fbox(.78, .5, p + .44, .5, .42, .14, .05, {c: '#5e8f86'}); z.tocz(1.7, .55, p + .34, [[.05, 0], [.06, .1], [.045, .11]], 8, {c: '#c8573f'}); z.tocz(1.85, .95, p + .34, [[.12, 0], [.17, .07], [.1, .05]], 9, {c: '#e6dfcf'}); z.box(1.62, -1.72, p, .5, .42, .82, {c: '#e4e0d6'}); z.box(1.62, -1.72, p + .82, .54, .46, .04, {c: '#a9764a', t: 'belka'}); z.tocz(1.62, -1.72, p + .86, [[.07, 0], [.1, .12], [.04, .17]], 8, me(OCY)); });  
  z.box(1.05, -1.72, p, .46, .4, 1.15, me(CZ)); z.belka([1.05, -1.72, p + 1.15], [1.05, -1.72, p + h], .14, me(CZ));  
  z.zar(() => z.tocz(1.5, .1, p + h - .62, [[.02, .3], [.06, .26], [.2, .06], [.21, 0], [0, .05]], 10, {c: '#ffd48a', dwa: 1, j: 0}), 1.5, 0, p + 1.7, {r: 7, moc: 1.3, kolor: '#ffbf78'});
}
function reling(z, P, w, zam) { const n = P.length; for (let i = 0; i < n; i++) { z.belka([...P[i], w], [...P[i], w + 1.02], .05, me('#c3cacb')); if (i < n - 1 || zam) { const A = P[i], B = P[(i + 1) % n]; lina(z, [...A, w + 1.0], [...B, w + 1.0], .09, '#26262b', .022, 5); z.blisko(() => { for (const e of [.36, .68]) z.belka([...A, w + e], [...B, w + e], .01, me('#d5dadb', {bezk: 1})); }); } } }
 
function naDachu(z, g) {
  z.w(3.25, -1.2, g, 0, () => { for (const a of [60, 180, 300]) z.belka([0, 0, 1.0], [cos(a * RAD) * .34, sin(a * RAD) * .34, 0], .035, {c: '#a9744a'}); z.box(0, 0, .98, .1, .1, .1, {c: '#c98a4a', j: 0}); z.rura([[-.34, 0, 1.13], [-.2, 0, 1.13], [-.19, 0, 1.13], [.16, 0, 1.17], [.17, 0, 1.17], [.5, 0, 1.21]], [.032, .032, .045, .045, .06, .062], 10, {c: '#c9893c', j: 0}); z.blisko(() => { for (const [u, r] of [[-.19, .05], [.165, .066], [.49, .07]]) z.rura([[u, 0, 1.155 + u * .11], [u + .03, 0, 1.158 + u * .11]], r, 10, {c: '#7a4e2c', j: 0}); }); });
  z.blisko(() => { for (const [v, c, d] of [[-.55, '#f3e8d4', '#4f9a9c'], [.75, '#f3e8d4', '#d0563c']]) z.w(-.2, v, g, 0, () => { for (const s of [-1, 1]) { z.belka([.85, s * .27, .3], [-.35, s * .27, .3], .04, {c: '#a9744a'}); z.belka([-.35, s * .27, .3], [-.85, s * .27, .78], .04, {c: '#a9744a'}); for (const u of [.7, -.3]) z.belka([u, s * .27, .3], [u - .1, s * .27, 0], .035, {c: '#a9744a'}); } for (let i = 0; i < 6; i++) z.quad([.65 - i * .2, -.25, .325], [.85 - i * .2, -.25, .325], [.85 - i * .2, .25, .325], [.65 - i * .2, .25, .325], {c: i % 2 ? c : d, dwa: 1, j: .04}); for (let i = 0; i < 4; i++) { const a = -.35 - i * .125, b = a - .125, A = .325 + i * .12; z.quad([b, -.25, A + .12], [a, -.25, A], [a, .25, A], [b, .25, A + .12], {c: i % 2 ? c : d, dwa: 1, j: .04}); } }); z.fbox(-.95, .1, g, .5, .4, .3, .04, {c: '#c49a62', t: 'deski'}); z.tocz(-.95, .1, g + .3, [[.04, 0], [.055, .1], [.05, .11]], 8, {c: '#f0b83e'}); });
}
function donica(z, u, v, s, c) {
  z.tocz(u, v, p, [[.17 * s, 0], [.23 * s, .3 * s], [.21 * s, .32 * s], [0, .28 * s]], 10, {c}); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .34 * s * (.6 + (i % 3) * .25), hh = (.75 + (i % 4) * .2) * s, C = cos(a), D = sin(a), w = .13 * s, o = {c: i % 2 ? '#5f8f4c' : '#7ba65a', dwa: 1, fal: (a, b) => .15 + b * .3}, P = (q, k, e) => [[u + C * q - D * w * k, v + D * q + C * w * k, e], [u + C * q + D * w * k, v + D * q - C * w * k, e]], A = P(.03, .12, p + .3 * s), M = P(r * .6, 1, p + hh), E = P(r * 1.6, .1, p + hh * .92); z.do_('tkanina', () => { z.quad(A[0], A[1], M[1], M[0], o); z.quad(M[0], M[1], E[1], E[0], o); }); }
}
 
export function houseboat({srodek = true} = {}) {
  SZ = new Szklo('szyby_houseboat');
  const z = new Zbior('houseboat', {zasieg: 320, bliz: 21, prog: 24});
  z.w(DOM.x, DOM.y, WODA, DOM.kat, () => {
    for (const v of [-1.72, 1.72]) { z.w(0, v, .1, 0, () => z.tocz(0, 0, -5.8, [[0, 0], [.47, .02], [.48, .1], [.48, 10.4], [.4, 10.9], [.2, 11.4], [.05, 11.55]], 11, {c: '#2a2a31', t: 'metal', j: 0}), {ry: 90}); z.blisko(() => { for (let u = -4.4; u < 4.5; u += 1.5) z.w(u, v, .1, 0, () => z.tocz(0, 0, -.02, [[.485, 0], [.49, .02], [.485, .04]], 11, {c: '#1b1b20'}), {ry: 90}); }); }
     
    const PK = [[-6, -2.2], [5.35, -2.2], [6, -1.65], [6, 1.65], [5.35, 2.2], [-6, 2.2]]; for (let i = 0; i < 6; i++) { const [a, b] = PK[i], [c, d] = PK[(i + 1) % 6]; z.belka([a, b, p - .09], [c, d, p - .09], .06, me('#c3cacb', {bezk: 1}), .16); } z.box(-.2, 0, p - .2, 11.2, 4.1, .1, me('#6f777b', {pom: 'g'}));
    z.osobno(() => { const n = 22; for (let i = 0; i < n; i++) { const v = -2.2 + (i + .5) * .2, w = max(0, abs(v) + .1 - 1.65), e = 6 - w * 1.18, o = {c: PIA, t: 'belka', j: .1, pom: 'prtl'}; z.box((k1 + e) / 2, v, p - .03, e - k1, .186, .03, o); z.box(-5.55, v, p - .03, .9, .186, .03, o); if (abs(v) > kv - .05) z.box((k0 + k1) / 2, v, p - .03, k1 - k0 + .02, .186, .03, o); } z.wiel(PK.map(q => [...q, p - .012]), {c: '#7a6040', j: 0}); }, () => { z.wiel(PK.map(q => [...q, p]), {c: PIA}); });
    for (const s of [-1, 1]) { z.box(-1.15, s * 2.48, p - .035, 7.9, .52, .04, {c: PIA, t: 'deski', obr: true, j: .06, spod: 1}); z.box(-1.15, s * 2.75, p - .07, 7.96, .04, .08, me('#c3cacb')); z.blisko(() => { for (let u = -5; u <= 2.8; u += 1.3) z.belka([u, s * 2.2, p - .16], [u, s * 2.72, p - .06], .04, me(OCY)); }); }
    boki(z); rufa(z); wnetrze(z, srodek);
     
    z.fbox(-.8, 0, p + h, 10.2, 4.7, .3, .04, {c: '#f4f2ea', j: 0, spod: 1}); z.box(-.8, 0, p + h + .301, 9.9, 4.4, .01, {c: '#c9cbc8', j: 0}); for (const [a, b] of [[4.75, 4.15], [-5.55, -5.7]]) for (const s of [-1, 1]) z.belka([a, s * 2.12, p], [b, s * 2.12, p + h + .04], .1, me('#c3cacb'), .07);
    reling(z, [[4.0, -2.13], [5.3, -2.13], [5.93, -1.6], [5.93, 0], [5.93, 1.6], [5.3, 2.13], [4.0, 2.13]], p); reling(z, [[4.2, 1.15], [4.2, -.45], [4.2, -2.12], [2.2, -2.12], [0, -2.12], [-2.2, -2.12], [-4.2, -2.12], [-5.7, -2.12], [-5.7, 0], [-5.7, 2.12], [-4.2, 2.12], [-2.2, 2.12], [0, 2.12], [2.2, 2.12], [4.2, 2.12]], p + h + .3); naDachu(z, p + h + .31);
     
    z.fbox(4.55, -1.55, p, .34, .5, .95, .05, me(CZ)); z.w(4.36, -1.55, p + .82, 0, () => { z.rura(Array.from({length: 11}, (_, i) => [0, cos(i / 5 * PI) * .2, sin(i / 5 * PI) * .2]), .018, 5, me('#1e1e23', {bezk: 1})); for (const a of [0, 60, 120]) z.belka([0, cos(a * RAD) * .19, sin(a * RAD) * .19], [0, -cos(a * RAD) * .19, -sin(a * RAD) * .19], .02, me(CZ)); });
    for (const [u, v, k] of [[3.55, 1.05, -8], [3.6, .1, 10]]) z.w(u, v, p, k, () => { z.fbox(0, 0, .06, .85, .8, .32, .07, {c: '#8c929b', t: 'plecionka', j: .05}); z.fbox(-.36, 0, .34, .2, .8, .42, .06, {c: '#989ea7'}); z.fbox(.03, 0, .36, .62, .68, .12, .05, {c: '#b4b9bf'}); }); z.w(3.5, 1.05, p + .45, 20, () => z.fbox(-.12, .1, .02, .16, .4, .34, .06, {c: '#c8573f'}));
    z.blisko(() => { z.fbox(3.35, -1.0, p, .62, 1.0, .03, .01, {c: '#d8cfc0', t: 'plecionka'}); for (const [u, v, c] of [[3.9, -.9, '#4f7f8f'], [4.02, -.78, '#4f7f8f'], [3.95, -.5, '#c8573f'], [4.08, -.46, '#c8573f']]) z.fbox(u, v, p, .22, .09, .06, .02, {c}); });
    donica(z, 3.05, -1.78, 1, '#7f97a8'); donica(z, 2.98, 1.85, .8, '#a8583a');
    { const g = h + 1.25, U = q => 5.02 - .7 * q / (h + .31); for (const s of [-1, 1]) z.belka([U(0), 1.55 + s * .23, p], [U(g), 1.55 + s * .23, p + g], .05, me('#c9cfd1')); for (let q = .3; q < g; q += .3) z.box(U(q), 1.55, p + q, .07, .42, .03, me('#c9cfd1')); }
    const reka = (A, B, t0, t1, dl, c, c2) => { const f = t => [mix(A[0], B[0], t), mix(A[1], B[1], t), p + 1.0 - .36 * t * (1 - t)], P = f(t0), Q = f(t1), d = (q, e) => [q[0], q[1], q[2] - e]; z.plotno(P, Q, d(Q, dl), d(P, dl), {c, dwa: 1, nu: 2, nv: 3, fal: (a, b) => b * .5}); if (c2) z.plotno(d(P, dl * .72), d(Q, dl * .72), d(Q, dl * .82), d(P, dl * .82), {c: c2, dwa: 1, nu: 2, nv: 1, fal: () => .4}); };
    reka([4.0, 2.15], [5.3, 2.15], .12, .55, .7, '#e6e1d2', '#c8573f'); reka([4.0, 2.15], [5.3, 2.15], .62, .92, .78, '#5b8fb0'); reka([5.3, 2.15], [5.95, 1.62], .2, .85, .95, '#33343c', '#6fae9f');
    latarnia(z, 5.6, -1.35, p, 1.1); latarnia(z, 5.62, 1.2, p, .9); latarnia(z, 2.95, -.28, p, 1.2, .9); zwoj(z, 5.2, -1.6, p, .2);
    z.w(-1.6, -2.95, p - .1, 0, () => z.box(0, 0, 0, .8, .55, .04, {c: '#c4644a', t: 'deski', rx: 12, spod: 1}));  
    z.kol(4.55, -1.55, .3); z.kol(3.5, .6, .62); z.kol(4.98, 1.55, .18);
  }); return [z, SZ.mesh(320)];
}
 
export function tasma() {
  const P = [], C = [], c = cos(DOM.kat * RAD), s = sin(DOM.kat * RAD), W = (u, v, w) => [DOM.x + c * u - s * v - OX, WODA + w, OY - (DOM.y + s * u + c * v)], F = [.42, .2, 1.0], B = [1, .8, .55];
  const pas = (a, b, g, k) => { const A = W(...a), B = W(...b), A2 = W(a[0], a[1], a[2] + g), B2 = W(b[0], b[1], b[2] + g); for (const q of [A, B, B2, A, B2, A2]) { P.push(...q); C.push(...k); } };
  for (const e of [-1, 1]) { const v = e * (kv + .055); pas([0, v, p + h - .16], [k1, v, p + h - .16], .05, F); pas([0, v, p + .1], [k1, v, p + .1], .035, F); pas([k0, v, p + h - .16], [k0 + 1.9, v, p + h - .16], .05, F); } pas([k1 + .06, -kv, p + h - .17], [k1 + .06, kv, p + h - .17], .05, F); for (const v of [-1.5, 1.5]) pas([6.05, v - .15, p - .24], [6.05, v + .15, p - .24], .08, B);
  const g = new T.BufferGeometry(), U = {uNoc: {value: 0}}; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
  const m = new T.ShaderMaterial({name: 'tasma_led', uniforms: U, side: T.DoubleSide, vertexShader: 'attribute vec3 color; varying vec3 vC; void main(){ vC=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform float uNoc; varying vec3 vC; void main(){ gl_FragColor=vec4(mix(vec3(.7,.7,.74),vC*1.5+vec3(.12),uNoc),1.);\n#include <colorspace_fragment>\n}'}), q = new T.Mesh(g, m); q.name = 'tasma_led'; q.userData.styl = false; q.noc = n => { U.uNoc.value = n; }; return q;
}
 
export function odbicieDomu() {
  const H = p + h + .32;
  return odbicie({...DOM, pudlo: [DOM.u0, DOM.u1, 2.3, H], zapas: 9, moc: .86, nazwa: 'odbicie_houseboat', rysuj(g, w, hh, sw) {
    const X = u => (u - DOM.u0) / 12 * w, Y = q => (1 - q / H) * hh, R = (a, b, c, d, k) => { g.fillStyle = k; g.fillRect(X(a), Y(d), X(b) - X(a), Y(c) - Y(d)); };
    if (!sw) { R(-6, 6, 0, .5, '#1f1f26'); R(-6, 6, .5, p, '#b9a27c'); R(k0, k1, p, p + h, '#2c2c33'); R(-5.9, 4.3, p + h, H, '#f0eee4'); for (const [a, b] of [[k0, k0 + 2], [0, k1]]) { R(a, b, p, p + h, '#e8e6de'); for (let i = 0; i < 3; i++) { const d = (b - a) / 3; R(a + i * d + .09, a + (i + 1) * d - .06, p + .1, p + h - .1, '#6d8791'); } } R(4.15, 4.3, p, p + h, '#c3cacb'); for (const u of [5.3, 5.95]) R(u - .04, u + .04, p, p + 1, '#c3cacb'); return; }
    for (const [a, b] of [[k0, k0 + 2], [0, k1]]) { R(a, b, p + .1, p + h - .1, '#b06a2c'); R(a, b, p + h - .2, p + h - .08, FI); R(a, b, p + .05, p + .13, FI); } R(k1, 4.2, p + h - .1, p + h, '#5a3cc0'); R(5.5, 5.7, p + .1, p + .4, '#ffb45e');
  }});
}
