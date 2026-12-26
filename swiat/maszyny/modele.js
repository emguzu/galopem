 
import {RAD, TAU, sin, cos, max, mix} from '../miejsca/baza.js';
import {kolo, os, swiatlo, kogut, blotnik, kabina, lusterko, komin, stopnie, dyszel, silownik, skosy, me, CZ, ST, SZ, BC} from './czesci.js';

 
export const maz = (z, P, L) => z.blisko(() => { for (const [a, b, v, g, c] of L) z.quad(P(a, v - g * .3), P(b, v - g * .12), P(mix(a, b, .93), v + g * .5), P(mix(a, b, .12), v + g * .7), {c, dwa: 0, j: .04, rz: 1, obr: false}); });
 
export const mazBoki = (z, y, L) => { for (const s of [-1, 1]) maz(z, (u, v) => [u, s * y, v], s < 0 ? L : L.map(([a, b, ...r]) => [b, a, ...r])); };
export const OBT = {jasna: '#ef8f78', ciemna: '#8c1a20'};  

 
const CIAG = {
  duzy: {xt: -1.62, xp: 1.42, R: 1.05, r: .82, wt: .76, wp: .62, yt: 1.04, yp: 1.02, x1: 2.62, h0: 1.12, hp: 1.8, hk: 2.2, hw: .48, c: '#c4282e', f: '#d6d1c4', d: '#b3242b', xa: -1.62, xb: -.12, y: .84, hc: 1.62, hd: 3.12, koniec: 3.3, kom: 3.2},
  sredni: {xt: -1.2, xp: 1.22, R: .92, r: .72, wt: .66, wp: .56, yt: 1.0, yp: .98, x1: 2.12, h0: 1.0, hp: 1.62, hk: 1.94, hw: .44, c: '#bd2a2e', f: '#ddd8ca', d: '#35333a', xa: -1.36, xb: -.08, y: .8, hc: 1.42, hd: 2.78, koniec: 2.6, kom: 2.6},
  stary: {xt: -1.1, xp: 1.15, R: .88, r: .56, wt: .56, wp: .4, yt: .89, yp: .86, x1: 1.98, h0: .92, hp: 1.48, hk: 1.6, hw: .35, c: '#b34334', f: '#a83a2e', d: '#d9c8a4', xa: -1.5, xb: -.14, y: .68, hc: 1.3, hd: 2.5, koniec: 2.4, kom: 2.35, kant: 1},
  rozowy: {xt: -1.32, xp: 1.2, R: .95, r: .74, wt: .68, wp: .54, yt: .98, yp: .95, x1: 2.0, h0: 1.12, hp: 1.86, hk: 2.02, hw: .45, c: '#c4483f', f: '#e6e0d0', d: '#e8dfcb', xa: -1.5, xb: -.1, y: .78, hc: 1.5, hd: 2.92, koniec: 2.8, kom: 2.7, kant: 1},
};
export function ciagnik(z, co) {
  const o = CIAG[co], {xt, xp, R, r, x1, h0, hp, hk, hw, c} = o, roz = co === 'rozowy', farba = co === 'stary' ? {t: 'rdza', tb: 'rdza'} : {tb: 'glina'};  
  for (const s of [-1, 1]) { kolo(z, xt, s * o.yt, R, o.wt, o.f, s); kolo(z, xp, s * o.yp, r, o.wp, o.f, s); blotnik(z, xt, s * (o.yt - .04), [R + .15, R], o.wt * .98, c, 8, 158, .06, 6); if (!o.kant) blotnik(z, xp, s * o.yp, [r + .12, r], o.wp * .92, CZ, 25, 150, .04, 5); }
  os(z, xt, .8, R, .17); os(z, xp, .75, r, .12); z.box((xt + xp) / 2 + .2, 0, R * .55, xp - xt + .9, .5, .55, me(SZ, {spod: 1}));
   
  const MA = o.kant ? [[-.15, h0], [x1, h0], [x1 + .09, h0 + .2], [x1 + .02, hp - .06], [x1 - .22, hp + .04], [-.15, hk]] : [[-.15, h0], [x1 - .3, h0 - .02], [x1 - .06, h0 + .1], [x1 - .04, hp - .28], [x1 - .3, hp], [mix(-.15, x1, .45), hk - .06], [-.15, hk]], xc = x1 - (o.kant ? .07 : .62);
  z.profil(MA, -hw, hw, me(c, {...farba, sciecie: o.kant ? .09 : .13}));
  if (!o.kant) {
    z.profil([[xc, h0 - .06], [x1 + .02, h0 - .02], [x1 + .1, h0 + .2], [x1 + .02, hp - .22], [x1 - .3, hp + .015], [xc - .1, hp + .06], [xc + .16, h0 + .34]], -hw - .02, hw + .02, me(CZ, {sciecie: .1}));
    for (const s of [-1, 1]) { swiatlo(z, x1 + .06, s * hw * .64, h0 + .36, .11); z.blisko(() => { for (let i = 0; i < 4; i++) z.box(xc - .3 - i * .2, s * (hw + .004), h0 + .2, .12, .012, .3, me(CZ, {ry: 16, pom: 'lr'})); }); z.quad(...(s < 0 ? [[.05, -hw - .008, hk - .5], [xc - .2, -hw - .008, hp - .34], [xc - .2, -hw - .008, hp - .28], [.05, -hw - .008, hk - .4]] : [[xc - .2, hw + .008, hp - .34], [.05, hw + .008, hk - .5], [.05, hw + .008, hk - .4], [xc - .2, hw + .008, hp - .28]]), {c: '#d8d6d0'}); }
  } else {
    z.box(x1 + .08, 0, h0 + .06, .05, hw * 1.6, hp - h0 - .16, me(roz ? '#3a3036' : '#4a3a38', {pom: 'l'})); for (const s of [-1, 1]) { swiatlo(z, x1 + .13, s * hw * .72, h0 + .34, roz ? .12 : .1); z.blisko(() => { for (let i = 0; i < 4; i++) z.box(.55 + i * .2, s * (hw + .004), h0 + .22, .1, .012, .24, me(CZ, {pom: 'lr', ry: 6 - i * 4})); }); }
  }
  mazBoki(z, hw + .012, [[.0, mix(0, x1, .5), hk - .17, .05, OBT.jasna], [.15, mix(0, x1, .42), h0 + .1, .06, OBT.ciemna], [mix(0, x1, .3), x1 - (o.kant ? .3 : .75), h0 + .05, .035, OBT.jasna]]);
   
  if (co === 'sredni' || co === 'stary') { z.box(x1 + .1, 0, h0 - .42, .4, .5, .42, me(CZ)); for (const s of [-1, 1]) z.belka([x1 + .1, s * .3, h0 - .25], [o.koniec, s * .36, h0 - .42], .1, me(SZ)); }
  else { z.fbox(x1 + .12, 0, h0 - .5, .6, .7, .46, .05, me(SZ, {spod: 1})); z.fbox(x1 + .42, 0, h0 - .46, .5, roz ? 1.25 : 1.5, roz ? .62 : .54, .1, me(CZ, {spod: 1})); z.blisko(() => { for (let i = 0; i < 7; i++) z.box(x1 + .675, -.6 + i * .2, h0 - .38, .02, .03, .36, {c: '#0f0f12'}); }); }
   
  for (const s of [-1, 1]) z.fbox((xt + R + xp - r) / 2, s * (o.y + .06), .52, max(.5, xp - r - xt - R + .1), .42, .78, .07, me(o.kant ? SZ : '#3a3a42', {spod: 1})); stopnie(z, (xt + R + xp - r) / 2, o.y + .34, .4, 4);
  kabina(z, {xa: o.xa, xb: o.xb, y: o.y, h0: o.hc, h1: o.hd, dach: o.d, dg: o.kant ? .08 : .2, wys: .2, ok: .2}); for (const s of [-1, 1]) { lusterko(z, o.xb - .05, s * o.y, o.hd - .35); swiatlo(z, o.xb - (o.kant ? .02 : .14), s * o.y * .7, o.hd + .06, .06); z.zar(() => z.box(xt - R * .55, s * (o.yt + .1), R + .52, .05, .22, .1, {c: '#e2402c'})); }
  if (!roz) kogut(z, o.xa + .3, o.y * .75, o.hd + .13); komin(z, .06, -(o.y + .02), h0 + (roz ? .5 : .2), o.kom);
   
  for (const s of [-1, 1]) { z.belka([xt - .25, s * .32, .72], [-o.koniec + .25, s * .44, .52], .1, me(SZ)); silownik(z, [xt - .2, s * .3, 1.35], [-o.koniec + .5, s * .42, .62], .1); } z.box(xt - .42, 0, .44, .5, .3, .1, me(SZ)); z.box(xt - .1, 0, .9, .5, .7, .55, me(CZ));
}

 
 
export function heder(z) {
  const L = 4.35, Z = '#7cb83a'; z.belka([-L, 0, .52], [L + .1, 0, .52], .16, me('#6f972e')); for (const x of [-2.6, 2.3]) { for (const s of [-1, 1]) kolo(z, x, s * .82, .34, .2, '#c0392b', s, {ciezkie: false, n: 12}); os(z, x, .78, .36, .06); z.belka([x, -.5, .55], [x, .7, .78], .1, me(SZ)); }
  z.w(0, 0, .72, -90, () => {  
    z.profil([[-.75, 0], [.62, -.02], [.74, .04], [.1, .14], [-.45, .34], [-.62, 1.02], [-.78, 1.02]], -L, L, me(Z)); for (const s of [-1, 1]) { z.profil([[-.8, -.06], [.72, -.06], [1.0, .1], [.62, .5], [-.3, 1.06], [-.8, 1.06]], s * L - .05, s * L + .05, me('#d5d8d6')); z.belka([-.66, s * (L - .1), .98], [.2, s * (L - .1), 1.0], .1, me('#c0392b')); }
    z.rura([[-.28, -L + .1, .36], [-.28, L - .1, .36]], .19, 8, me('#c3c6c2')); z.blisko(() => { for (let i = 0; i < 40; i++) { const a = i * .9, y = -L + .2 + i * .212; z.belka([-.28 + cos(a) * .18, y, .36 + sin(a) * .18], [-.28 + cos(a + .6) * .3, y + (y > 0 ? -.09 : .09), .36 + sin(a + .6) * .3], .045, me(ST, {bezk: 1})); } for (let i = 0; i < 42; i++) z.wiel([[.7, -L + .1 + i * .206, .03], [.7, -L + .22 + i * .206, .03], [.88, -L + .16 + i * .206, .04]], {c: ST, dwa: 1}); });
  });
}
export function siewnik(z) {  
  const C = '#a5323f', Y = '#dcb43a', w = 1.95, x0 = -.7; z.profil([[x0 - .62, 1.62], [x0 - .2, 1.18], [x0 + .25, 1.18], [x0 + .62, 1.62], [x0 + .62, 2.14], [x0 - .62, 2.14]], -w, w, me(C, {sciecie: .05})); z.profil([[x0 - .66, 2.14], [x0 + .66, 2.14], [x0 + .3, 2.42], [x0 - .3, 2.42]], -w - .03, w + .03, me('#b7404c')); for (const s of [-1, 1]) z.quad(...(s > 0 ? [[x0 + .635, -w + .2, 1.92], [x0 + .635, w - .2, 1.92], [x0 + .635, w - .2, 2.04], [x0 + .635, -w + .2, 2.04]] : [[x0 - .635, w - .2, 1.92], [x0 - .635, -w + .2, 1.92], [x0 - .635, -w + .2, 2.04], [x0 - .635, w - .2, 2.04]]), {c: Y});
  z.belka([x0, -w, .92], [x0, w, .92], .18, me(C)); z.belka([x0 + .95, -w, .72], [x0 + .95, w, .72], .15, me(C)); for (const s of [-1, 1]) { z.belka([x0, s * w * .8, 1.2], [x0, s * w * .8, .9], .12, me(C)); z.belka([x0 + .95, s * w * .6, .74], [x0, s * w * .6, .92], .12, me(C)); }
  for (let i = 0; i < 8; i++) kolo(z, x0 - .55, -w + .24 + i * (2 * w - .48) / 7, .36, .2, Y, 1, {ciezkie: false, n: 10}); const n = 13;
  for (let i = 0; i < n; i++) { const y = -w + .14 + i * (2 * w - .28) / (n - 1); z.os(x0 + .55, y, .24, [[0, -.015], [.24, 0], [0, .015]], 8, me(ST)); z.belka([x0 + .95, y, .7], [x0 + 1.28, y, .34], .05, me(C, {bezk: 1})); z.blisko(() => { z.rura([[x0 + .1, y, 1.2], [x0 + .24, y, .8], [x0 + .5, y, .42]], .025, 4, {c: CZ, bezk: 1}); z.box(x0 + 1.25, y, .3, .3, .16, .12, me(Y)); z.os(x0 + 1.35, y, .22, [[0, -.015], [.22, 0], [0, .015]], 7, me(ST)); }); }
  z.belka([x0 - 1.35, -w, .5], [x0 - 1.35, w, .5], .06, me(C)); for (const s of [-1, 1]) z.belka([x0 - .6, s * w * .7, .8], [x0 - 1.35, s * w * .7, .5], .07, me(C)); z.blisko(() => { for (let i = 0; i < 18; i++) z.belka([x0 - 1.35, -w + .1 + i * .218, .5], [x0 - 1.6, -w + .1 + i * .218, .04], .022, {c: SZ, bezk: 1}); });
  dyszel(z, x0 + 1, 3.05, .9, .75, C, .55); z.belka([x0 + .7, w - .1, 1.0], [x0 - .1, w + .02, 2.95], .09, me(C)); z.os(x0 - .15, w, 2.98, [[0, -.02], [.24, 0], [0, .02]], 12, me(Y)); z.box(x0 - .95, 0, 1.05, .34, 3.2, .05, me(SZ, {spod: 1}));  
}
export function grubber(z) {  
  const C = '#c42c37', w = 1.45; for (const x of [1.0, .1, -.8]) z.belka([x, -w, 1.12], [x, w, 1.12], .15, me(C)); for (const y of [-.7, 0, .7]) z.belka([1.35, y * .7, 1.2], [-1.6, y, 1.2], .13, me(C));
  const zab = (x, y) => { z.rura([[x, y, 1.05], [x - .18, y, .75], [x - .05, y, .35], [x + .2, y, .06]], [.06, .065, .055, .045], 5, me(SZ)); z.wiel([[x + .42, y, .04], [x + .02, y + .22, .06], [x + .08, y, .16]], me('#d5dadb', {dwa: 1})); z.wiel([[x + .42, y, .04], [x + .08, y, .16], [x + .02, y - .22, .06]], me('#c4cacb', {dwa: 1})); z.blisko(() => silownik(z, [x - .1, y, 1.2], [x - .22, y, .78], .1)); };
  for (const [x, L] of [[1.0, [-.95, 0, .95]], [.1, [-1.3, -.45, .45, 1.3]], [-.8, [-.9, 0, .9]]]) for (const y of L) zab(x, y); z.belka([-1.6, -w, .95], [-1.6, w, .95], .12, me(C)); for (const s of [-1, 1]) z.belka([-1.6, s * w * .92, .95], [-2.25, s * w * .92, .34], .1, me(C)); os(z, -2.3, w - .05, .33, .05);
  for (let i = 0; i < 13; i++) z.w(-2.3, -w + .12 + i * .22, .33, i * 7, () => z.osobno(() => { const P = Array.from({length: 14}, (_, k) => { const a = k / 14 * TAU, r = k % 2 ? .33 : .25; return [cos(a) * r, sin(a) * r]; }); for (let k = 0; k < 14; k++) { const A = P[k], B = P[(k + 1) % 14], e = k % 2 ? .05 : -.05; z.wiel([[0, 0, 0], [A[0], e, A[1]], [B[0], -e, B[1]]], me(k % 2 ? '#e4e9ea' : '#b4bbbd', {dwa: 1, j: 0})); } }, () => z.os(0, -.04, 0, [[0, 0], [.3, .04], [0, .08]], 8, me('#cdd3d4'))));
  z.belka([1.35, -.5, 1.0], [1.35, .5, 1.0], .14, me(C)); z.belka([1.35, 0, 1.1], [1.35, 0, 1.85], .12, me(C)); z.belka([1.35, 0, 1.82], [.1, 0, 1.24], .09, me(C)); for (const s of [-1, 1]) z.belka([1.35, s * .45, 1.0], [2.7, s * .3, .62], .12, me(C)); z.box(2.6, 0, .54, .3, .7, .14, me(SZ));
}
export function talerzowka(z) {  
  const C = '#a8393d', K = '#c99a4c'; dyszel(z, .4, 3.2, .55, .95, C, .55); z.belka([.6, 0, 1.0], [2.4, 0, .72], .24, me(C)); for (const s of [-1, 1]) { kolo(z, -.55, s * .7, .46, .3, '#dcb43a', s, {ciezkie: false}); z.belka([.6, s * .55, .95], [-2.3, s * .55, .95], .15, me(C)); } os(z, -.55, .6, .46);
  z.belka([-.2, -1.1, .98], [-.2, 1.1, .98], .16, me(C)); z.belka([-1.7, -1.1, .98], [-1.7, 1.1, .98], .16, me(C)); const tal = (x, y, h) => z.w(x, y, h, 0, () => z.osobno(() => { z.os(0, 0, 0, [[0, -.05], [.16, -.02], [.27, .05]], 12, me(K)); z.os(0, 0, 0, [[.27, .05], [0, .0]], 12, me('#8a6a38')); })); const tys = (x, y) => z.osobno(() => {}, () => { for (const [h, d] of [[.86, .5], [1.58, .5], [2.3, .5]]) z.box(x, y, h, .5, .1, .62, me(K, {zw: [.8, 1]})); });
  for (const s of [-1, 1]) for (const x of [.15, -.75, -1.65]) { z.belka([x, s * 1.18, .9], [x, s * 1.28, 3.05], .13, me(C)); tys(x + .2, s * 1.34); for (let i = 0; i < 6; i++) { tal(x + .2, s * 1.34, 1.05 + i * .36); z.blisko(() => z.belka([x, s * 1.2, 1.1 + i * .36], [x + .2, s * 1.32, 1.05 + i * .36], .05, me(C))); } }
  for (const s of [-1, 1]) { silownik(z, [-.75, s * .4, 1.0], [-.75, s * 1.15, 2.1], .13); z.belka([.15, s * 1.24, 2.85], [-1.65, s * 1.24, 2.85], .1, me(C)); z.belka([-2.2, s * .55, .95], [-2.6, s * .9, .4], .11, me(C)); } for (let i = 0; i < 12; i++) z.os(-2.6, -1.3 + i * .22, .36, [[.1, 0], [.34, .04], [.36, .1], [.34, .16], [.1, .2]], 9, me('#8a5238')); z.blisko(() => { for (const s of [-1, 1]) z.rura([[2.3, s * .1, .9], [1.2, s * .3, 1.35], [0, s * .35, 1.15]], .03, 5, {c: CZ}); });
}
export function opryskiwacz(z) {  
  const Y = '#e6d94f', C = '#cc3a35'; for (const s of [-1, 1]) kolo(z, -.95, s * 1.08, .98, .36, Y, s); os(z, -.95, .95, .98, .12); for (const s of [-1, 1]) z.belka([-2.6, s * .42, 1.02], [2.2, s * .42, 1.02], .2, me(C)); dyszel(z, 2.0, 3.95, .45, 1.0, C, .55);
  z.tocz(-.35, 0, 2.12, [[0, -.92], [.62, -.86], [1.02, -.5], [1.1, 0], [.98, .5], [.6, .86], [.3, .96], [0, .98]].map(([a, b]) => [a * .94, b]), 16, {c: Y, sp: [1.62, .98], j: .03}); z.tocz(-.1, 0, 3.02, [[.26, 0], [.26, .12], [0, .16]], 10, me(CZ)); z.fbox(2.0, 0, 1.12, .95, 1.35, .85, .12, {c: '#3b3b44', spod: 1}); z.tocz(1.95, .3, 1.96, [[.3, 0], [.34, .3], [.2, .42], [0, .44]], 10, {c: Y});
  for (const s of [-1, 1]) { const y = s * 1.24, x0 = -3.4, x1 = 2.9, f = x => 2.1 + (x - x0) * .07, n = 9; for (const h of [0, .55]) z.rura([[x0, y, f(x0) + h], [x1, y, f(x1) + h * .5]], .045, 5, me(C, {bezk: 1})); for (let i = 0; i < n; i++) { const a = mix(x0, x1, i / n), b = mix(x0, x1, (i + 1) / n), t = .55 * (1 - .5 * i / n); z.belka([a, y, f(a)], [mix(a, b, .5), y, f(a) + t], .05, me(C, {bezk: 1})); z.belka([mix(a, b, .5), y, f(a) + t], [b, y, f(b)], .05, me(C, {bezk: 1})); } z.belka([-3.2, s * .5, 1.1], [-3.35, y, 2.7], .14, me(C)); z.belka([1.9, s * .5, 1.1], [2.0, y, 2.5], .1, me(C)); }
  z.fbox(-3.0, 0, 1.0, .9, 1.4, 1.35, .06, me(C, {spod: 1})); skosy(z, (a, b, w = 0) => [-3.46 - w * .01, .65 - a, 1.05 + b], 1.3, .24, BC, 5); stopnie(z, 2.1, .8, .45, 4); z.blisko(() => { for (const y of [.55, 1.02]) z.rura([[1.7, y, 1.9], [1.7, y, 2.75], [2.5, y, 2.75], [2.5, y, 1.9]], .025, 5, me(C)); });
}
export function rozrzutnik(z) {  
  const C = '#b0504d', x0 = -.6, L = 2.35, W = '#6b2c2a'; for (const s of [-1, 1]) { kolo(z, x0 - .3, s * 1.18, .92, .48, '#c0392b', s); const P = [[x0 - L, .68, 1.05], [x0 + L, .68, 1.05], [x0 + L, 1.02, 2.45], [x0 - L, 1.02, 2.45]].map(p => [p[0], p[1] * s, p[2]]), Q = [P[1], P[0], P[3], P[2]]; z.quad(...(s < 0 ? P : Q), me(C)); z.quad(...(s < 0 ? Q : P), me(W)); z.belka(P[3], P[2], .13, me('#c25a56')); for (let i = 0; i < 6; i++) z.belka([x0 - L + .1 + i * .9, s * .7, 1.05], [x0 - L + .1 + i * .9, s * 1.05, 2.42], .08, me('#93403e')); }
  os(z, x0 - .3, 1, .92, .15); z.box(x0, 0, .85, 2 * L, 1.36, .22, me(SZ, {spod: 1})); z.quad([x0 + L, -.68, 1.05], [x0 + L, .68, 1.05], [x0 + L, 1.02, 2.6], [x0 + L, -1.02, 2.6], me(C, {dwa: 1})); dyszel(z, x0 + L, 3.4, .55, .95, C, .55); z.glaz(x0 - .1, 0, 1.55, 2.1, .85, .62, {c: '#6d4d31', t: 'slama', d: 1, kat: 0, nr: 3});
  for (const y of [-.55, .55]) { z.rura([[x0 - L - .2, y, 1.0], [x0 - L - .2, y, 2.7]], .1, 7, me(SZ)); for (let i = 0; i < 11; i++) { const a = i * .95; z.box(x0 - L - .2 + cos(a) * .2, y + sin(a) * .2, 1.05 + i * .145, .3, .09, .035, me('#c25a56', {rz: a / RAD})); } } for (const h of [.95, 2.7]) z.belka([x0 - L - .2, -1.05, h], [x0 - L - .2, 1.05, h], .14, me(C)); for (const s of [-1, 1]) { z.belka([x0 - L - .2, s * 1.02, .95], [x0 - L - .2, s * 1.02, 2.7], .1, me(C)); z.zar(() => z.box(x0 - L - .3, s * .9, .8, .05, .24, .13, {c: '#e2402c', pom: 'r'})); }
}
export function przyczepa(z) {  
  const G = '#8fd0ad', E = '#74b793', C = '#c0453f', x0 = -.55, L = 3.0, h0 = 1.12, h1 = 2.82; for (const x of [-1.75, -.72]) { for (const s of [-1, 1]) kolo(z, x, s * 1.0, .48, .36, '#d9d7d0', s, {ciezkie: false}); os(z, x, .9, .48, .09); } for (const s of [-1, 1]) z.belka([x0 - L, s * .45, .98], [x0 + L, s * .45, .98], .2, me(C)); dyszel(z, x0 + L - .3, 3.95, .5, .95, C, .6); z.belka([3.0, 0, .85], [3.0, 0, .02], .13, me('#4c5a58')); z.box(3.0, 0, 0, .36, .36, .07, {c: '#a9a396', t: 'beton'});
  z.box(x0, 0, h0, 2 * L, 2.46, h1 - h0, me(G, {pom: 'g', spod: 1})); for (const s of [-1, 1]) { const pom = s < 0 ? 't' : 'p'; for (let i = 0; i <= 10; i++) z.box(x0 - L + .1 + i * .58, s * 1.25, h0 + .03, .09, .06, h1 - h0 - .06, me(E, {pom})); for (const h of [h0, 2.0, h1 - .1]) z.box(x0, s * 1.25, h, 2 * L + .04, .07, .12, me('#a3dcbd', {pom, spod: 1})); }
  for (const e of [-1, 1]) { z.wiel((e > 0 ? [[-1.23, h1], [1.23, h1], [0, h1 + .5]] : [[1.23, h1], [-1.23, h1], [0, h1 + .5]]).map(([y, h]) => [x0 + e * L, y, h]), me(G)); for (let i = 0; i < 4; i++) z.box(x0 + e * (L + .02), -1 + i * .66, h0 + .05, .05, .08, h1 - h0, me(E)); }
  for (const s of [-1, 1]) { const A = [[x0 - L - .05, s * 1.3, h1 - .02], [x0 + L + .05, s * 1.3, h1 - .02], [x0 + L + .05, 0, h1 + .54], [x0 - L - .05, 0, h1 + .54]]; z.quad(...(s < 0 ? A : [A[1], A[0], A[3], A[2]]), {c: s < 0 ? '#ecc63e' : '#e6bd36', j: .04, n: [6, 1]}); z.zar(() => z.box(x0 - L - .06, s * .95, .82, .05, .3, .14, {c: '#e2402c', pom: 'r'})); } stopnie(z, x0 + L - .5, -1.36, .7, 6, .3, .4); skosy(z, (a, b, w = 0) => [x0 - L - .05 - w * .01, 1.1 - a, .98 + b], 2.2, .14, BC, 7);
}
export function plug(z) {  
  const C = '#2f6fa8', n = 6; z.belka([1.7, .62, 1.0], [-2.0, -.72, 1.0], .2, me(C)); z.belka([1.6, -.35, 1.0], [1.6, .8, 1.0], .15, me(C)); z.belka([1.6, 0, 1.0], [1.6, 0, 1.7], .12, me(C)); z.belka([1.6, 0, 1.66], [.1, .04, 1.08], .09, me(C)); for (const s of [-1, 1]) z.belka([1.6, s * .4, .8], [2.2, s * .4, .74], .09, me(SZ));
  for (let i = 0; i < 4; i++) { const t = .08 + i * .27, x = mix(1.7, -2.0, t), y = mix(.62, -.72, t), f = (u, v) => { const tw = u * u * 1.15; return [x + .5 - u * 1.1, y - .07 - .07 * v - tw * .46 * (.55 + v * .7), .03 + v * .56 + u * .1 + (v > .5 ? tw * .1 : 0)]; }; z.rura([[x, y, 1.0], [x - .14, y, .66], [x + .06, y - .02, .22]], [.085, .08, .055], 6, me(C)); z.osobno(() => { for (let a = 0; a < n; a++) for (let b = 0; b < 2; b++) z.quad(f((a + 1) / n, b / 2), f(a / n, b / 2), f(a / n, (b + 1) / 2), f((a + 1) / n, (b + 1) / 2), {c: '#ccd2d4', t: 'metal', dwa: 1, j: .03}); }, () => z.quad(f(1, 0), f(0, 0), f(0, 1), f(1, 1), {c: '#ccd2d4', dwa: 1})); z.box(x + .26, y - .08, 0, .56, .1, .08, me('#6a6a70')); }
  z.belka([-1.1, -.4, 1.0], [-1.6, .5, .85], .09, me(C)); z.belka([-1.6, .5, .85], [-1.6, .5, .32], .08, me(C)); kolo(z, -1.6, .64, .33, .15, '#dcb43a', 1, {ciezkie: false, n: 12});
}
