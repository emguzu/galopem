 
 
 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as St from '../styl.js';
import {Zbior, materialy, RAD, PI, TAU, sin, cos, min, max, hypot} from './baza.js';
const KAT = 42.7, C = cos(KAT * RAD), S = sin(KAT * RAD), X0 = 125.75, Y0 = 173.28, YC = -2.58, YB = -.71;
export const naPlan = (s, v) => [X0 + s * C - v * S, Y0 + s * S + v * C];
const A = {s: 39.2, v: -5.81}, KO = {s: 39.2, v: -4.93}, PAL = {s: 37.35, v: -4.75}, CY = {s: 36.66, z: 3.5, h: .7};
export const KOWAL = {p: naPlan(KO.s, KO.v), kat: (KAT - 90) * RAD, kowadlo: naPlan(A.s, A.v)}, OGIEN = naPlan(PAL.s, PAL.v), MUR = {p: naPlan(CY.s, YB - 4.2), kat: (KAT + 90) * RAD, srodek: [...naPlan(CY.s, YB - .05), CY.z + .3], zero: [...naPlan(CY.s + .15, YB - .09), CY.z + CY.h / 2]};
const ZLOTE = '#ffc85e', ZEL = '#5a5660', DRE = '#7d5a3c', SKO = '#e2a480';
 
const CYFRY = {1: [[[-.17, .62], [.02, .98], [.1, 1], [.08, .5], [.1, 0]]], 9: [[[.16, .72], [.1, .95], [-.06, 1], [-.2, .84], [-.16, .64], [-.02, .58], [.12, .68], [.17, .84], [.18, .5], [.12, .2], [-.02, 0]]], 2: [[[-.2, .72], [-.1, .95], [.08, .98], [.18, .82], [.1, .55], [-.06, .28], [-.22, .04], [.02, .02], [.24, .02], [.25, .14]]]};
let ZL; const zlote = () => ZL ||= St.malowany({name: 'kute_cyfry', vertexColors: true, przestrzen: 'obiekt', emissive: '#d0903a', emissiveIntensity: 1});  
export function zeroSiatka(sk = 1) { const g = new T.TorusGeometry(.145, .033, 7, 20).scale(1, 1.62, .8), n = g.attributes.position.count, k = new Float32Array(n * 3), a = new T.Color(ZLOTE); for (let i = 0; i < n; i++) k.set([a.r, a.g, a.b], i * 3); g.setAttribute('color', new T.BufferAttribute(k, 3)); g.attributes.uv.array.fill(.02); const m = new T.Mesh(g, zlote()); m.scale.setScalar(sk); m.name = 'kute_zero'; m.userData.styl = false; m.receiveShadow = true; return m; }

 
export const naSiatke = f => zGeo(f);
function zGeo(f) { const z = new Zbior('kowal', {ziarno: 9}); z.k = 'blisko'; z.K.blisko = {p: [], n: [], u: [], c: [], i: [], w: []}; z.w(OX, OY, 0, 0, () => f(z)); const b = z.K.blisko, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(b.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); g.setIndex(b.i); const m = new T.Mesh(g, materialy().bryla); m.userData.styl = false; m.receiveShadow = true; m.castShadow = true; return m; }
const kula = (z, x, y, h, a, b, c, o, n = 12) => z.tocz(x, y, h, Array.from({length: 7}, (_, i) => { const t = -PI / 2 + i / 6 * PI; return [max(0, cos(t)) * a, sin(t) * c]; }), n, {...o, sp: [1, b / a], j: .05});
export function figura() {
  const KOSZ = '#8d7f5c', FAR = '#6e4a32', POR = '#55503e', BRO = '#8d867e';  
  const cialo = zGeo(z => {
    for (const s of [-1, 1]) { z.rura([[0, s * .15, .82], [.03, s * .19, .46], [0, s * .2, .12]], [.15, .125, .105], 9, {c: POR}); kula(z, .07, s * .2, .08, .19, .11, .1, {c: '#3c2a24'}, 9); }
    z.tocz(0, 0, 0, [[.2, .72], [.33, .84], [.4, 1.05], [.41, 1.25], [.36, 1.44], [.2, 1.56], [.1, 1.62]], 16, {c: KOSZ, sp: [.88, 1.08], j: .04});
    const R = [[.44, .36], [.435, .62], [.425, .86], [.44, 1.05], [.435, 1.24], [.385, 1.4]], pt = (a, [r, h], w = 0) => [cos(a) * (r + w) * .9, sin(a) * (r + w) * 1.08, h];  
    for (let q = 0; q < R.length - 1; q++) for (let i = 0; i < 6; i++) { const sz = q > 2 ? .62 : 1.02, a = -sz + i * sz / 3, b = a + sz / 3; z.quad(pt(a, R[q]), pt(b, R[q]), pt(b, R[q + 1]), pt(a, R[q + 1]), {c: FAR, j: .05, dwa: q < 2}); }
    for (const s of [-1, 1]) z.rura([[.34, s * .2, 1.38], [.2, s * .24, 1.52], [-.12, s * .2, 1.52]], .025, 5, {c: '#4d3222'}); z.rura(Array.from({length: 13}, (_, i) => pt(i * TAU / 12, [.415, .98])), .03, 5, {c: '#3f2a20', bezk: 1}); z.box(.41, 0, .94, .03, .1, .09, {c: ZLOTE});
    z.tocz(0, 0, 1.52, [[.12, 0], [.11, .16]], 10, {c: SKO}); kula(z, .02, 0, 1.8, .175, .165, .2, {c: SKO}, 14); kula(z, .2, 0, 1.79, .05, .045, .042, {c: '#d98a68'}, 8); for (const s of [-1, 1]) { kula(z, 0, s * .17, 1.79, .035, .025, .05, {c: '#d98a68'}, 7); kula(z, .155, s * .062, 1.835, .032, .03, .036, {c: '#fffaf0'}, 8); kula(z, .184, s * .06, 1.832, .012, .015, .02, {c: '#2b2036'}, 6); z.rura([[.17, s * .015, 1.885], [.175, s * .07, 1.9], [.14, s * .12, 1.882]], .016, 5, {c: BRO}); z.rura([[.2, 0, 1.745], [.19, s * .07, 1.735], [.15, s * .14, 1.765]], [.032, .03, .008], 6, {c: BRO}); }
    kula(z, .075, 0, 1.655, .135, .145, .125, {c: BRO}, 12); kula(z, .11, 0, 1.55, .075, .085, .11, {c: BRO}, 9); z.tocz(-.025, 0, 1.885, [[.172, 0], [.178, .03], [.15, .085], [.085, .122], [0, .132]], 14, {c: '#99938a', sp: [1, .98]}); for (const s of [-1, 1]) kula(z, -.05, s * .15, 1.85, .07, .035, .08, {c: '#99938a'}, 7);
    z.rura([[0, .4, 1.42], [.09, .5, 1.17]], [.125, .115], 9, {c: KOSZ}); z.rura([[.09, .5, 1.17], [.34, .34, 1.02]], [.085, .07], 8, {c: SKO}); kula(z, .4, .3, 1.0, .075, .07, .07, {c: SKO}, 8); for (const d of [-.012, .012]) z.rura([[.3, .36 + d, 1.05], [.62, .16 + d, .93], [.84, .05 - d * 2, .9]], .014, 4, {c: ZEL});  
  }), reka = zGeo(z => { z.rura([[0, 0, 0], [.13, -.09, -.25]], [.128, .115], 9, {c: KOSZ}); z.rura([[.13, -.09, -.25], [.42, .05, -.38]], [.088, .07], 8, {c: SKO}); kula(z, .47, .08, -.4, .08, .075, .075, {c: SKO}, 8); z.rura([[.4, .03, -.4], [.82, .32, -.41]], .019, 6, {c: '#a5763f'}); z.w(.8, .3, -.41, 34, () => { z.box(0, 0, -.1, .1, .1, .21, {c: '#6d6a78', spod: 1}); z.box(0, 0, -.115, .115, .115, .03, {c: '#a9a8b4', spod: 1}); }); });
  for (const m of [cialo, reka]) { const k = m.geometry.attributes.color.array; for (let i = 0; i < k.length; i++) k[i] = min(1.25, k[i] * 1.5); }  
  reka.position.set(0, 1.42, .4); const g = new T.Group(); g.add(cialo, reka); g.name = 'kowal'; g.userData.styl = false; return {g, reka, cialo};
}
let F = null, zeroM = null, tryb = 'kuje', faza = 0, chce = 0, H = () => 0, MOW = 0; const SL = [];
export const naUderzenie = f => { SL.push(f); }; const nadaj = (gdzie, p) => { for (const f of SL) f({gdzie, x: p[0], y: p[1], z: p[2]}); };
export function ustawKowala(t) { tryb = t; faza = 0; chce = 0; stan(); } export const kowalTryb = () => tryb; export const mlot = () => { chce++; };
 
let PYT = null, srodek = false, licz = 0; export const naDworze = f => { PYT = f; }, wSrodku = () => srodek && tryb === 'kuje';
function gdzieKowal(d) { if (!PYT || licz++ % 20) return; const tu = PYT(); if (tu) srodek = false; else if (!srodek && (d > 26 || licz < 60)) srodek = true; }  
export function ustawZero(b) { if (zeroM) zeroM.visible = !!b; }
function stan() { if (!F) return; if (tryb === 'drabina') { const [x, y] = naPlan(CY.s + .3, YB - .8); F.g.position.set(x - OX, H(x, y) + 1.52, OY - y); F.g.rotation.set(0, (KAT + 90) * RAD, 0); } else { const [x, y] = KOWAL.p; F.g.position.set(x - OX, H(x, y), OY - y); F.g.rotation.set(0, KOWAL.kat, 0); } }
const RAZ = .5, rzut = f => f < .55 ? 1.35 * sin(f / .55 * PI / 2) : f < .72 ? 1.35 * (1 - ((f - .55) / .17) ** 2) : -.03 * sin((f - .72) / .28 * PI);  

export default function (h) {
  H = h; const W = [], z = new Zbior('kuznia', {zasieg: 170, bliz: 24, prog: 30}), g0 = h(...KOWAL.p); W.push(z); const hs = (s, v) => h(...naPlan(s, v));
  z.grunt(g0, .5, .6); z.w(X0, Y0, 0, KAT, () => {
    const g = hs(A.s, A.v); z.plama(A.s, A.v, .5, .45, 0, .8).plama(KO.s, KO.v, .5, .42, 0, .6).plama(PAL.s, PAL.v, .75, .65, 0, .8);
     
    z.tocz(A.s, A.v, g - .05, [[.34, 0], [.31, .1], [.29, .56]], 12, {c: DRE, t: 'kora'}).tocz(A.s, A.v, g + .5, [[.29, 0], [0, .012]], 12, {c: '#cfa671', plaskie: 0}); for (const q of [.12, .42]) z.tocz(A.s, A.v, g + q, [[.318, 0], [.318, .035]], 12, {c: ZEL, t: 'metal'});
    z.fbox(A.s, A.v, g + .51, .46, .3, .07, .015, {c: ZEL, t: 'metal'}); z.box(A.s, A.v, g + .58, .26, .17, .1, {c: '#4b4852', zw: [1.25, 1.1]}); z.fbox(A.s + .04, A.v, g + .68, .5, .19, .13, .015, {c: '#6f6c78', t: 'metal'}); z.w(A.s - .2, A.v, g + .75, 0, () => z.rura([[0, 0, 0], [-.18, 0, .012], [-.34, 0, .035]], [.075, .05, .008], 8, {c: '#75727e', t: 'metal'}));
    z.zar(() => { z.rura([[A.s + .02, A.v - .09, g + .825], [A.s + .12, A.v - .07, g + .825], [A.s + .16, A.v + .02, g + .825], [A.s + .1, A.v + .09, g + .825], [A.s - .02, A.v + .09, g + .825]], .02, 5, {c: '#ffb04a'}); });
     
    const p = hs(PAL.s, PAL.v); z.fbox(PAL.s, PAL.v, p - .1, 1.1, .92, .82, .02, {c: '#a65a42', t: 'mur'}); z.fbox(PAL.s, PAL.v, p + .7, 1.2, 1.02, .08, .02, {c: '#8f8a84', t: 'kamien'}); for (const [x, y, a, b] of [[0, .43, 1.1, .1], [-.5, 0, .1, .9], [.5, 0, .1, .9]]) z.box(PAL.s + x, PAL.v + y, p + .78, a, b, .14, {c: '#9a5340', t: 'mur'});
    z.zar(() => { for (let i = 0; i < 9; i++) z.glaz(PAL.s + z.los(-.32, .32), PAL.v + z.los(-.3, .28), p + .81, .11, .11, .07, {c: z.z('#ff8a2c', '#ffb347', '#e8501e'), d: 0, t: 'gladkie'}); }, PAL.s, PAL.v, p + 1.15, {r: 7, moc: 1.1}); for (let i = 0; i < 12; i++) z.glaz(PAL.s + z.los(-.4, .4), PAL.v + z.los(-.4, .36), p + .79, .1, .1, .06, {c: '#2f2a30', d: 0}); z.ogien(PAL.s, PAL.v, p + .84, .34).dym(PAL.s, PAL.v, p + 1.5, .16, {ile: 3, wys: 3, siny: .4});
    z.w(PAL.s - .95, PAL.v + .15, p, 0, () => { z.profil([[-.45, .62], [.4, .74], [.4, .84], [-.45, 1.12]], -.2, .2, {c: '#8a4a34', t: 'deski'}); z.rura([[.38, 0, .79], [.6, 0, .8]], .035, 6, {c: ZEL}); for (const s of [-1, 1]) z.belka([-.3, s * .17, 0], [-.3, s * .17, .8], .06, {c: DRE}); z.belka([.3, 0, 0], [.3, 0, .74], .07, {c: DRE}); z.rura([[-.42, 0, 1.08], [-.66, 0, 1.2]], .022, 5, {c: '#c79a62'}); });  
     
    const b = hs(38.05, -5.75); z.tocz(38.05, -5.75, b, [[.23, 0], [.29, .34], [.24, .68]], 12, {c: '#8a6242', t: 'deski'}); for (const q of [.12, .52]) z.tocz(38.05, -5.75, b + q, [[.272, 0], [.276, .05]], 12, {c: ZEL}); z.tocz(38.05, -5.75, b + .62, [[.225, 0], [0, .005]], 12, {c: '#5f8f9c'}); z.plama(38.05, -5.75, .36, .36, 0, .7);
    const l = hs(41.4, -5.2); z.box(41.4, -5.2, l + .46, 1.5, .42, .07, {c: '#a5764c', t: 'deski', spod: 1}); for (const s of [-.6, .6]) z.box(41.4 + s, -5.2, l, .1, .36, .46, {c: DRE, t: 'belka'}); z.plama(41.4, -5.2, .85, .35, 0, .7); const podk = (x, y, q, k) => z.rura(Array.from({length: 7}, (_, i) => { const a = k + .7 + i * (TAU - 1.4) / 6; return [x + cos(a) * .085, y + sin(a) * .1, q]; }), .017, 5, {c: '#7b7888', t: 'metal'}); for (const [i, x] of [40.85, 41.12, 41.42, 41.45, 41.85].entries()) podk(x, -5.2 + (i % 2) * .1 - .04, l + .55 + (i === 3 ? .035 : 0), i * 1.3);
     
    const w = YC + .045; z.zar(() => { z.quad([39.64, w, .16], [40.66, w, .16], [40.66, w, 1.98], [39.64, w, 1.98], {c: '#ff8f35', n: [1, 4], ciem: [1.15, .5], obr: false}); z.quad([39.7, w - .02, 2.1], [40.6, w - .02, 2.1], [40.6, w - .02, 2.38], [39.7, w - .02, 2.38], {c: '#ffae55'}); }, 40.15, YC - .7, 1.3, {r: 7, moc: 1.2, kolor: '#ff9a4c'}); z.box(40.72, YC - .5, .17, .05, .98, 1.8, {c: '#5d7a62', t: 'deski', obr: true, rz: 4, spod: 1}); for (const q of [.45, 1.6]) z.box(40.685, YC - .5, q, .02, .9, .06, {c: '#3d3436'}); z.rura([[40.05, w - .01, 1.98], [40.05, w - .01, 1.45], [40.1, w - .01, 1.36], [40.16, w - .01, 1.44]], .018, 4, {c: '#3a2420'}); z.box(39.9, w - .012, .16, .42, .01, .5, {c: '#4a2a22'}); z.box(39.9, w - .014, .6, .56, .012, .1, {c: '#3a2420'}); z.tocz(40.42, w - .01, .16, [[.14, 0], [.16, .3], [.13, .42]], 8, {c: '#4a2a22', sp: [1, .1]});
     
    const sr = CY.s, R = 3.1; for (let i = -10; i <= 10; i++) { const a = i * .0238, x = sr + sin(a) * R, q = CY.z - .34 - R + cos(a) * R; z.w(x, YB - .03, q, 0, () => z.box(0, 0, 0, .062, .09, .25, {c: i % 3 ? '#b4583f' : '#c96f4c', t: 'gladkie', j: .2, spod: 1}), {ry: a / RAD}); }
    z.box(sr, YB - .012, CY.z - .1, 1.5, .03, CY.h + .2, {c: '#d48a66', t: 'mur'});
    for (const [k, x] of [['1', -.52], ['9', -.2], ['2', .52]]) for (const L of CYFRY[k]) z.rura(L.map(([a, q]) => [sr + x + a * .62, YB - .08, CY.z + q * CY.h]), .038, 6, {c: '#5b3c22', t: 'metal', j: 0}); z.box(sr + .16, YB - .03, CY.z + .24, .17, .012, .2, {c: '#33252a'}); z.rura([[sr + .13, YB - .02, CY.z + .3], [sr + .16, YB - .09, CY.z + .38]], .012, 4, {c: ZEL});
    const d = hs(sr + .3, YB - 1.1); for (const s of [-.2, .2]) z.belka([sr + .3 + s, YB - 1.15, d], [sr + .3 + s, YB - .1, 3.25], .06, {c: '#b08a58'}); for (let i = 1; i < 9; i++) { const u = i / 9; z.rura([[sr + .09, YB - 1.15 + u * 1.05, d + u * (3.25 - d)], [sr + .51, YB - 1.15 + u * 1.05, d + u * (3.25 - d)]], .022, 5, {c: '#c59f6a'}); }
    z.kol(PAL.s, PAL.v, .68).kol(PAL.s - .95, PAL.v + .15, .45).kol(38.05, -5.75, .32).kol(KO.s, KO.v, .42).kol(41, -5.2, .32).kol(41.8, -5.2, .32).kol(sr + .3, YB - .9, .4);
  });
  F = figura(); stan(); zeroM = zeroSiatka(CY.h / .53); { const [x, y, q] = MUR.zero; zeroM.position.set(x - OX, q, OY - y); zeroM.rotation.set(0, KOWAL.kat + PI / 2, 0); zeroM.visible = false; }
  const cyf = zGeo(z => { for (const [k, x] of [['1', -.67], ['9', -.35], ['2', .37]]) for (const L of CYFRY[k]) z.rura(L.map(([a, q]) => [-.0, -(x + a * .62), q * CY.h - CY.h / 2]), .033, 6, {c: ZLOTE, t: 'gladkie', j: 0}); }); cyf.material = zlote(); cyf.castShadow = false; cyf.name = 'cyfry_19_2'; cyf.position.copy(zeroM.position); cyf.rotation.y = KOWAL.kat + PI;
  const k = new T.Vector3(); let ost = 9; W.push(F.g, zeroM, cyf);
  return {siatki: W, aktualizuj(dt, kam) {
    kam.getWorldPosition(k); const d = hypot(k.x - F.g.position.x, k.z - F.g.position.z); gdzieKowal(d); F.g.visible = d < 60 && !wSrodku() && !F.g.userData.zastapiony;   cyf.visible = d < 48; if (d > 60 || !dt) return; let u = 0;
    if (tryb === 'kuje') { faza += dt; const c = faza % 3.1, i = Math.floor(c / RAZ); if (i < 4) { u = c / RAZ - i; } } else if (chce || faza > 0) { if (faza === 0) chce--; faza += dt / (RAZ * .62); u = faza; if (faza >= 1) { faza = 0; u = 0; } }  
    if (tryb !== 'kuje' && u > 0 && u < .5 && ost === 9) { u = max(u, .3); }
    F.reka.rotation.z = rzut(u) + (tryb === 'drabina' ? .75 : 0); F.cialo.rotation.z = -.035 * (1 - min(1, rzut(u))) ; F.g.scale.y = 1 + sin(k.x * 0 + performance.now() / 700) * .004;
    if (u >= .72 && ost < .72) { if (tryb === 'drabina') nadaj('mur', MUR.zero); else if (wSrodku()) nadaj('srodek', [...naPlan(40.15, YC), 1]); else nadaj('kowadlo', [...KOWAL.kowadlo, F.g.position.y + .86]); } ost = u || 0;
  }};
}
