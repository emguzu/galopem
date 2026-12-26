 
 
 
 
 
 
import * as T from '../../lib/three.module.js';
import {Budynek, mat} from '../kit.js';
import {wysokosc} from './teren.js';
import {teksturaLisci} from '../styl.js';
import {zLod, sciana, polac} from './lod.js';
let zi = 5; const los = () => (zi = Math.imul(zi, 48271) % 2147483647, (zi & 0x7fffffff) / 2147483647);
const PI = Math.PI, rad = a => a * PI / 180;
 
function tekstura(w, h, f, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = new T.MeshLambertMaterial({map: t, side: T.DoubleSide, ...o}); return m; }
const sz = (a, k = 1) => `rgb(${a.map(v => Math.max(0, Math.min(255, v * k | 0))).join()})`;
function plaszcz() {  
  return tekstura(1024, 512, (g, w, h) => {
    for (let j = 0; j < 6; j++) for (let i = -1; i < 20; i++) { g.fillStyle = sz([196, 203, 207], .95 + los() * .1); g.fillRect((i + (j % 2) * .5) * w / 20, j * h / 6, w / 20 + 1, h / 6 + 1); }
    for (const [c, r, k, a] of [[.63, .1, '255,252,240', .95], [.63, .2, '240,244,246', .4], [.2, .06, '255,253,244', .85], [.2, .15, '240,244,246', .4], [.41, .13, '104,122,146', .55], [.9, .16, '104,122,146', .5]]) { const q = g.createLinearGradient((c - r) * w, 0, (c + r) * w, 0); q.addColorStop(0, `rgba(${k},0)`); q.addColorStop(.38, `rgba(${k},${a})`); q.addColorStop(.62, `rgba(${k},${a})`); q.addColorStop(1, `rgba(${k},0)`); g.fillStyle = q; g.fillRect((c - r) * w, 0, 2 * r * w, h); }
    for (let i = 0; i < 48; i++) { const y = i * h / 48; g.fillStyle = 'rgba(52,64,84,.2)'; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(255,255,252,.3)'; g.fillRect(0, y + 5, w, 3); }
    g.fillStyle = 'rgba(48,58,76,.4)'; for (let j = 0; j < 6; j++) { g.fillRect(0, j * h / 6 - 1, w, 3); for (let i = 0; i < 20; i++) g.fillRect((i + (j % 2) * .5) * w / 20, j * h / 6, 2, h / 6); }
    const q = g.createLinearGradient(0, h * .7, 0, h); q.addColorStop(0, 'rgba(120,116,96,0)'); q.addColorStop(1, 'rgba(120,116,96,.22)'); g.fillStyle = q; g.fillRect(0, h * .7, w, h * .3);  
  }, {name: 'stalSilosu'});
}
const M = {
  pl: plaszcz(),
  dach: tekstura(64, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, sz([150, 158, 166])); q.addColorStop(.3, sz([190, 197, 202])); q.addColorStop(1, sz([214, 219, 221])); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(40,40,40,.55)'; g.fillRect(0, 0, 6, h); g.fillStyle = 'rgba(235,235,230,.75)'; g.fillRect(6, 0, 8, h); g.fillStyle = 'rgba(60,60,56,.25)'; g.fillRect(38, h * .25, 10, h * .6); }),
  suszB: tekstura(128, 512, (g, w, h) => { for (let j = 0; j < 12; j++) { const y = j * h / 12; g.fillStyle = sz([184, 191, 196], .92 + los() * .16); g.fillRect(0, y, w, h / 12); g.fillStyle = 'rgba(40,42,45,.6)'; g.fillRect(0, y, w, 5); g.fillStyle = 'rgba(230,232,232,.5)'; g.fillRect(0, y + 6, w, 4); } }),
  kon: mat('kolor', '#cdd3d5'), bialy: mat('kolor', '#f1f1ea'), stal: mat('kolor', '#aebccb'), nieb: mat('kolor', '#2a66bd'), ciemny: mat('kolor', '#3a3f45'),
  krata: tekstura(64, 64, (g, w, h) => { g.fillStyle = '#565c60'; g.fillRect(0, 0, w, h); g.fillStyle = '#a3aaad'; for (let i = 0; i < 4; i++) { g.fillRect(0, i * 16, w, 4); g.fillRect(i * 16, 0, 5, h); } }), beton: mat('tynk', '#a9a598'), falista: mat('blacha', '#b3bdc3'), zol: mat('kolor', '#e0a91e'),
  mieta: mat('kolor', '#7fcdbb'), zielzb: mat('kolor', '#96cdb4'), granat: mat('kolor', '#5e656c'), rdza: mat('kolor', '#7d4c37'), galaz: mat('kolor', '#5f4c3a'), deski: mat('deski', '#a8703f'), zloto: mat('kolor', '#f2b632', {emissive: '#3a2200'}), zar: mat('kolor', '#ffe3a6', {emissive: '#ff9c2e'}), czerw: mat('kolor', '#c8452e'),
  lisc: Object.assign(new T.MeshLambertMaterial({map: teksturaLisci(), color: '#7d9c48', alphaTest: .45, side: T.DoubleSide, name: 'pnacze'}), {userData: {styl: {liscie: true, rim: .3, wind: {sila: .06, od: 0, do: 6}}}})
};
for (const k of ['pl', 'dach', 'suszB']) M[k].userData.styl = {rim: .5};  
 
const rura = (B, a, b, r, m, n = 6) => { const p = new T.Vector3(...a), d = new T.Vector3(...b).sub(p), g = new T.CylinderGeometry(r, r, d.length(), n, 1, true); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize())); g.translate(...p.addScaledVector(d, .5).toArray()); B.dodaj(g, m); };
const pret = (B, a, b, gr, m) => { const p = new T.Vector3(...a), d = new T.Vector3(...b).sub(p), n = gr < .095 ? 3 : 4, g = new T.CylinderGeometry(gr * .7, gr * .7, d.length(), n, 1, true); g.rotateY(PI / n); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize())); g.translate(...p.addScaledVector(d, .5).toArray()); B.dodaj(g.toNonIndexed(), m); };
const stozek = (B, x, y, z0, r0, z1, r1, m, n = 24, rep = 0, du = 0, kv = 1) => { const g = new T.CylinderGeometry(r1, r0, z1 - z0, n, 1, true); g.rotateX(PI / 2); g.translate(x, y, (z0 + z1) / 2); const u = g.attributes.uv; if (rep) for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * rep + du, u.getY(i) * kv); B.dodaj(g, m); };
const krag = (B, x, y, z, r, m, n = 24) => { const g = new T.CircleGeometry(r, n); g.translate(x, y, z); B.dodaj(g, m); };
 
const karta = (B, p, n, s) => { const g = new T.PlaneGeometry(s, s), q = new T.Vector3(n[0] + (los() - .5) * .7, n[1] + (los() - .5) * .7, n[2] + (los() - .3) * .7).normalize(); g.rotateZ(los() * 6.28); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), q)); g.translate(...p); B.dodaj(g, M.lisc); };
 
const pnacze = (B, x, y, z0, z1, r, ile, s = .8) => { for (let i = 0; i < ile; i++) { const t = Math.pow((i + .5) / ile, 1.25), a = i * 2.4, R = r * (1.25 - t * .6); karta(B, [x + R * Math.cos(a), y + R * Math.sin(a), z0 + (z1 - z0) * t], [Math.cos(a), Math.sin(a), .25], s * (1.2 - t * .5) * (.8 + los() * .4)); } };
 
function sznur(B, a, b, w, ile, flagi) { const P = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - 4 * w * t * (1 - t)], n = 6; for (let i = 0; i < n; i++) pret(B, P(i / n), P((i + 1) / n), .025, M.ciemny); for (let i = 0; i < ile; i++) { const t = (i + .5) / ile, p = P(t); if (flagi) { const q = P(t + .32 / ile), o = P(t - .32 / ile); B.wielokat([o, q, [p[0], p[1], p[2] - .62]], [M.zloto, M.nieb, M.bialy][i % 3]); } else { const g = new T.OctahedronGeometry(.16, 0); g.translate(p[0], p[1], p[2] - .13); B.dodaj(g, M.zar); } } }
 
const latarnia = (B, x, y, z, dx, dy) => { const a = x + dx * .55, b = y + dy * .55; pret(B, [x, y, z + .35], [a, b, z + .42], .05, M.ciemny); stozek(B, a, b, z + .16, .3, z + .42, .06, M.ciemny, 8); const g = new T.OctahedronGeometry(.17, 0); g.scale(1, 1, 1.3); g.translate(a, b, z + .06); B.dodaj(g, M.zar); };
 
const KON = [[1.55, 1.72], [1.47, 1.6], [1.22, 1.66], [1.12, 1.5], [.98, 1.08], [1.3, 1], [1.62, .78], [1.5, .42], [1.4, .44], [1.46, .72], [1.2, .84], [.9, .78], [1, .5], [1.28, .18], [1.2, .1], [.86, .4], [.64, .8], [.1, .84], [-.3, .92], [-.5, .72], [-.28, .42], [-.45, .06], [-.57, .06], [-.46, .4], [-.78, .76], [-1.02, .56], [-1.3, .36], [-1.62, .1], [-1.7, .18], [-1.42, .5], [-1.16, .8], [-1.04, 1.12], [-1.24, 1.14], [-1.5, 1], [-1.78, .72], [-1.68, 1.14], [-1.38, 1.38], [-.98, 1.44], [-.5, 1.4], [0, 1.32], [.4, 1.42], [.62, 1.75], [.85, 2.08], [1.08, 2.2], [1.1, 2.38], [1.2, 2.2], [1.36, 2.02]];
const wiatrowskaz = (B, x, y, z, k) => { rura(B, [x, y, z], [x, y, z + 2.1 + .95 * k], .06, M.ciemny, 5);   const g = new T.ExtrudeGeometry(new T.Shape(KON.map(p => new T.Vector2(p[0] * k, p[1] * k))), {depth: .07, bevelEnabled: false}); g.rotateX(PI / 2); g.translate(x, y, z + 2.1); B.dodaj(g, M.zloto); const o = new T.OctahedronGeometry(.24, 0); o.translate(x, y, z + 1.55); B.dodaj(o, M.zloto); B.klocek(x, y, z + 1.0, 2.6, .07, .07, M.zloto); B.wielokat([[x + 1.75, y, z + 1.035], [x + 1.2, y, z + 1.3], [x + 1.2, y, z + .77]], M.zloto); B.wielokat([[x - 1.6, y, z + 1.3], [x - 1.1, y, z + 1.035], [x - 1.6, y, z + .77]], M.zloto); };
 
function kratownica(B, x, y, z0, z1, a, b, h, gr, m, a1 = a, b1 = b) {
  const N = Math.max(1, Math.round((z1 - z0) / h)), P = (i, k) => { const t = i / N, da = (a + (a1 - a) * t) / 2, db = (b + (b1 - b) * t) / 2, [s, q] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][k % 4]; return [x + s * da, y + q * db, z0 + (z1 - z0) * t]; };
  for (let k = 0; k < 4; k++) { pret(B, P(0, k), P(N, k), gr, m); for (let i = 0; i < N; i++) { pret(B, P(i + 1, k), P(i + 1, k + 1), gr * .6, m); pret(B, P(i, k + (i % 2)), P(i + 1, k + 1 - (i % 2)), gr * .55, m); } }
}
 
function bariera(B, P, h = 1.1, m = M.bialy, gr = .05, co = 1.8) { for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / co)); for (const k of [1, .5]) pret(B, [a[0], a[1], a[2] + h * k], [b[0], b[1], b[2] + h * k], gr, m); for (let j = i ? 1 : 0; j <= n; j++) { const t = j / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t; pret(B, [x, y, z], [x, y, z + h], gr, m); } } }
 
function drabina(B, cx, cy, r, at, z0, z1, zk, m = M.bialy) {
  const c = Math.cos(rad(at)), s = Math.sin(rad(at)), p = (d, w, z) => [cx + c * (r + d) - s * w, cy + s * (r + d) + c * w, z]; for (const w of [-.22, .22]) pret(B, p(.18, w, z0), p(.18, w, z1), .05, m);
  for (let z = z0 + .35; z < z1; z += .45) B.wielokat([p(.18, -.22, z), p(.18, .22, z), p(.2, .22, z + .04), p(.2, -.22, z + .04)], m);
  const L = [[.18, -.3], [.55, -.36], [.88, -.17], [.88, .17], [.55, .36], [.18, .3]]; for (let z = zk; z <= z1 + .01; z += (z1 - zk) / Math.max(1, Math.round((z1 - zk) / 1.15))) for (let i = 0; i < 5; i++) B.wielokat([p(...L[i], z), p(...L[i + 1], z), p(...L[i + 1], z + .07), p(...L[i], z + .07)], m); for (const l of [L[1], L[2], L[3], L[4]]) pret(B, p(...l, zk), p(...l, z1 + .05), .03, m);
}
 
function silos(B, x, y, {zp, zr, zo, zs, r = 3, lej = zp + .95, nog = 8, lad, wlaz, du = 0, kv = 1, ln = true, zeb = 16, mn = M.stal}) {
  const n = 24, zm = zr + (zo - zr) * .5; stozek(B, x, y, zr, r, zo, r, M.pl, n, 1, du, kv); stozek(B, x, y, lej, .22, zr, r - .02, M.kon, n); rura(B, [x, y, lej + .05], [x, y, lej - .3], .24, M.kon, 8);
  for (const [z, h, w] of [[zr - .09, .16, .07], [zm - .05, .1, .05]]) { stozek(B, x, y, z, r + w, z + h, r + w, M.stal, n); const g = new T.RingGeometry(r - .03, r + w, n, 1); g.translate(x, y, z); B.dodaj(g, M.stal);   }
  for (let i = 0; i < zeb; i++) { const a = (i + .5) / zeb * 360; const P = (d, w, z) => [x + (r + d) * Math.cos(rad(a)) - w * Math.sin(rad(a)), y + (r + d) * Math.sin(rad(a)) + w * Math.cos(rad(a)), z], q = zr + .05, h = zm - .04; for (const [d, w, e, f] of [[-.02, -.1, .08, 0], [.08, 0, -.02, .1]]) B.wielokat([P(d, w, q), P(e, f, q), P(e, f, h), P(d, w, h)], M.stal); }
  for (let i = 0; i < 12; i++) { const a = rad(i * 30 + 11), q = rad(i * 30 + 41), P = (al, t) => { const R = .24 + (r - .26) * t; return [x + R * 1.004 * Math.cos(al), y + R * 1.004 * Math.sin(al), lej + (zr - lej) * t - .02]; }; const o = .025 / r; B.wielokat([P(a - o * 5, 0), P(a + o * 5, 0), P(a + o, .97), P(a - o, .97)], M.stal); }
  if (zs != null) { stozek(B, x, y, zo - .06, r + .13, zs, .38, M.dach, 32, 32); stozek(B, x, y, zo - .16, r + .13, zo - .06, r + .13, M.ciemny, 32); stozek(B, x, y, zs - .1, .46, zs + .07, .46, M.ciemny, 16); stozek(B, x, y, zs + .07, .46, zs + .15, .22, M.ciemny, 16); krag(B, x, y, zs + .15, .22, M.ciemny, 16); }
  else { stozek(B, x, y, zo - .22, r + .05, zo, r + .05, M.ciemny, n); krag(B, x, y, zr + .05, r - .03, M.kon, n); }
  const rn = r - .04; for (let i = 0; i < nog; i++) { const a = rad((i + .5) / nog * 360), b = rad((i + 1.5) / nog * 360), P = (q, z) => [x + rn * Math.cos(q), y + rn * Math.sin(q), z]; rura(B, P(a, zp), P(a, zr - .02), .1, mn, 5); if (i % 2 === 0) rura(B, P(a, zr - .3), P(b, zp + .25), .06, mn, 4); }
  if (lad != null) { drabina(B, x, y, r, lad, zr + .25, zo + .95, zr + 2.2, ln ? M.bialy : M.stal);
    const a = lad + 14, c = Math.cos(rad(a)), s = Math.sin(rad(a)), p = (d, w, z) => [x + c * (r + d) - s * w, y + s * (r + d) + c * w, z];  
    B.klocek(...p(.42, .15, 0).slice(0, 2), zr + .75, .8, 1.25, .06, M.krata, a); B.klocek(...p(.05, .15, 0).slice(0, 2), zr + 1.0, .1, .7, .8, M.kon, a); pret(B, p(.8, -.45, zr + .15), p(.05, -.45, zr + .15), .04, M.bialy); for (const w of [-.45, .75]) pret(B, p(.05, w, zr + .1), p(.78, w, zr + .75), .05, M.bialy); bariera(B, [p(.1, .77, zr + .8), p(.8, .77, zr + .8), p(.8, -.45, zr + .8)], .95, M.bialy, .04, .9); }
  if (wlaz != null) { const c = Math.cos(rad(wlaz)), s = Math.sin(rad(wlaz)), R = r - .4, g = new T.BoxGeometry(.75, .95, .42), pl2 = Math.atan2(zs - zo, r); g.rotateY(pl2); g.rotateZ(rad(wlaz)); g.translate(x + c * R, y + s * R, zo + .4 * Math.tan(pl2) + .2); B.dodaj(g, M.kon); }
}
 
function dzwigar(B, a, c, b, h, co, gr, m) { const A = new T.Vector3(...a), D = new T.Vector3(...c).sub(A), n = Math.max(1, Math.round(D.length() / co)), w = new T.Vector3(-D.y, D.x, 0).normalize().multiplyScalar(b / 2), P = (i, s, z) => { const p = A.clone().addScaledVector(D, i / n).addScaledVector(w, s); return [p.x, p.y, p.z + z * h]; };
  for (const s of [-1, 1]) for (const z of [0, 1]) pret(B, P(0, s, z), P(n, s, z), gr, m); for (let i = 0; i <= n; i++) { for (const s of [-1, 1]) { pret(B, P(i, s, 0), P(i, s, 1), gr * .7, m); if (i < n) pret(B, P(i, s, i % 2), P(i + 1, s, 1 - i % 2), gr * .7, m); } for (const z of [0, 1]) pret(B, P(i, -1, z), P(i, 1, z), gr * .6, m); } }
 
function falista(B, u0, u1, v0, v1, z, dz, m, co = .3, am = .07) { const n = Math.round((u1 - u0) / co) * 2, x = i => u0 + (u1 - u0) * i / n, h = i => z + dz * i / n + (i % 2 ? am : 0); for (let i = 0; i < n; i++) B.wielokat([[x(i), v0, h(i)], [x(i + 1), v0, h(i + 1)], [x(i + 1), v1, h(i + 1)], [x(i), v1, h(i)]], m); }

export const BEZ_BOCIANOW = true;
export default () => {
   
  const A = new Budynek({nazwa: 'silosy', x: 197.42, y: 247.06, kat: 44}), S = .8, pod = -.6, vE = -2.1, vW = 5.85, uk = i => 6.8 + 6.95 * i, uD = uk(5) + 3.1;
  const CZ = [.3, 17.2, 31.1, 44.6], odc = f => { for (let i = 0; i < 3; i++) f(CZ[i], CZ[i + 1]); };  
  odc((a, b) => { a = Math.max(a, 2.3); if (b > 44) b = uD; A.klocek((a + b) / 2, 1.75, pod, b - a, 14.7, S - pod, M.beton); });
  for (let i = 0; i < 6; i++) { silos(A, uk(i), vE, {zp: S, zr: S + 3, zo: S + 9.25, zs: S + 10.7, lad: 268, wlaz: 252}); silos(A, uk(i), vW, {zp: S, zr: S + 3, zo: S + 9.25, zs: S + 10.7, lad: 62, wlaz: 88}); }
  for (const v of [vE, vW]) { odc((a, b) => { a = Math.max(a, 3); if (b > 44) b = uD; A.klocek((a + b) / 2, v, S + .2, b - a, .5, .42, M.bialy); }); for (let u = 4; u < uD; u += 3.475) A.klocek(u + .3, v, S, .1, .36, .2, M.stal); }  
   
  const zP = S + 15.1, vP = 2, u0 = .3, u1 = 44.6; odc((a, b) => { A.klocek((a + b) / 2, vP, zP + .3, b - a, .58, .6, M.bialy); for (const q of [-1, 1]) A.klocek((a + b) / 2, vP + q * .78, zP, b - a, .62, .05, M.krata); }); for (let u = u0 + .6; u < u1; u += 1.74) A.klocek(u, vP, zP - .02, .1, .9, .32, M.bialy);  
 
  odc((a, b) => { dzwigar(A, [a, vP, zP - .62], [b, vP, zP - .62], 1.9, .58, 2.33, .09, M.bialy); if (a < 1) a += 2.4; for (const q of [1.08, -1.08]) bariera(A, [[a, vP + q, zP], [b, vP + q, zP]], 1.1, M.bialy, .045, 2.6); });
   
  A.klocek(1.2, vP, zP - .12, 3, 2.6, .1, M.krata); bariera(A, [[2.7, vP + 1.28, zP], [-.28, vP + 1.28, zP], [-.28, vP - 1.28, zP], [2.7, vP - 1.28, zP]], 1.1, M.bialy, .05, 1.5); A.klocek(.15, vP + .5, zP, .5, .9, .6, M.mieta); A.klocek(.65, vP - .35, zP + .02, .8, .7, .28, M.stal);
  for (let i = 0; i < 6; i++) kratownica(A, 3.325 + 6.95 * i, vP, S, zP - .62, 1.2, 1.2, 2.1, .1, M.bialy); rura(A, [2.2, vP + 1, zP - .3], [.9, vP + 6.2, S - .2], .11, M.bialy, 6);  
  for (let i = 0; i < 6; i++) for (const [v, s] of [[vE, -1], [vW, 1]]) { const k = v - s * .32; rura(A, [uk(i), vP + s * .3, zP - .25], [uk(i), k, S + 11.35], .15, M.bialy, 8); rura(A, [uk(i), k, S + 11.4], [uk(i), v, S + 10.75], .16, M.bialy, 8); }
   
  const tu = 45.75, tv = 1.0, zT = S + 17.2; kratownica(A, tu, tv, S - .2, zT, 2, 2, 1.75, .13, M.bialy); for (const d of [-.5, .5]) A.klocek(tu + .1, tv + d, S, .62, .42, zT + .9 - S, M.kon);
  A.klocek(tu - .25, tv + .2, zT, 3.1, 2.7, .1, M.krata); bariera(A, [[tu - 1.75, tv - 1.1, zT + .1], [tu + 1.25, tv - 1.1, zT + .1], [tu + 1.25, tv + 1.5, zT + .1], [tu - 1.75, tv + 1.5, zT + .1], [tu - 1.75, tv - 1.1, zT + .1]], 1.2, M.bialy, .06, 1.1); A.klocek(tu + .1, tv, zT + .1, 1.0, 1.5, 1.0, M.bialy); A.klocek(tu - 1.1, tv + .6, zT + .1, .5, .8, .5, M.mieta); pret(A, [tu + .9, tv - .9, zT], [tu + .9, tv - .9, zT + 1.9], .05, M.ciemny); for (const v of [-1, 1.4]) pret(A, [tu - 1.7, tv + v, zT], [tu - 1, tv + (v > 0 ? 1 : -1), zT - 1.6], .08, M.bialy);
  drabina(A, tu - 1.02, tv - .5, 0, 180, zP + .1, zT + 1.1, zP + 2.2); rura(A, [tu - .2, tv + .4, zT + .1], [u1 - .4, vP, zP + .85], .17, M.kon, 8); rura(A, [tu + .3, tv + .8, S + 8.6], [tu + 1.4, tv + 7.0, S - .1], .15, M.bialy, 6); rura(A, [tu - .6, tv + .8, S + 8.6], [tu - .7, tv + 4.6, S + .2], .1, M.bialy, 6);  
  A.klocek(tu + .3, tv, S + 8.55, 2.5, 2.5, .12, M.kon); A.klocek(tu + .5, 2.6, pod, 3.3, 13, S - .06 - pod, M.beton); A.klocek(tu + 1.6, 1, S - .055, 1.1, 8, .05, M.krata);  
   
  const fu = 40.3, fv = 12.55, s = 3.06, F = .5, zB = F + 5.75, zG = F + 11.8; A.klocek(fu, fv, pod, 8.2, 7, F - pod, M.beton);
  const dwu = (a, b, m = M.bialy, w = .24) => { const X = Math.abs(a[0] - b[0]) > .1; for (const z of [0, .24]) A.klocek((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2] + z, X ? Math.abs(a[0] - b[0]) : w, X ? w : Math.abs(a[1] - b[1]), .04, m); A.klocek((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2] + .03, X ? Math.abs(a[0] - b[0]) : .05, X ? .05 : Math.abs(a[1] - b[1]), .22, m); };
  for (const a of [-1, 1]) for (const b of [-1, 1]) { const x = fu + a * s, y = fv + b * s; for (const d of [-.13, .13]) A.klocek(x + d, y, F, .04, .28, zG - F, M.bialy); A.klocek(x, y, F + .001, .24, .05, zG - F - .002, M.bialy); A.klocek(x, y, F + .002, .5, .5, .05, M.stal); }
  for (const b of [-1, 0, 1]) dwu([fu - s, fv + b * s, zG - .28], [fu + s, fv + b * s, zG - .28]); for (const a of [-1, 1]) { dwu([fu + a * s, fv - s, zG - .28], [fu + a * s, fv + s, zG - .28]); dwu([fu + a * s, fv - s, zB - .3], [fu + a * s, fv + s, zB - .3], M.nieb, .3); dwu([fu - s, fv + a * s, zB - .3], [fu + s, fv + a * s, zB - .3], M.nieb, .3); }
  for (const a of [-1, 1]) for (const b of [-1, 1]) A.klocek(fu + a * 2.35, fv + b * 2.35, zB - .22, 2.2, .2, .18, M.nieb, -45 * a * b); A.klocek(fu + s + .02, fv - .2, zB - .31, .34, 1.5, .3, M.bialy); A.klocek(fu + .2, fv + s + .02, zB - .31, 1.5, .34, .3, M.bialy);  
  for (const a of [-1, 1]) for (const [p, q] of [[-1, 1], [1, -1]]) { rura(A, [fu + p * s, fv + a * (s - .16), zB + .1], [fu + q * s, fv + a * (s - .16), zG - .35], .018, M.stal, 3); rura(A, [fu + a * (s - .16), fv + p * s, zB + .1], [fu + a * (s - .16), fv + q * s, zG - .35], .018, M.stal, 3); }
  { const r = 2.88, z = zB + .02, n = 28; stozek(A, fu, fv, z, r, z + 2.3, r, M.pl, n, 1, 0, .4); stozek(A, fu, fv, z + 2.12, r + .03, z + 2.36, r + .03, M.ciemny, n); stozek(A, fu, fv, zB - 2.2, .3, z, r - .02, M.kon, n); stozek(A, fu, fv, zB - 2.38, .2, zB - 2.2, .32, M.kon, 14); for (let i = 0; i < 16; i++) { const a = i * 22.5 + 9, c = Math.cos(rad(a)), q = Math.sin(rad(a)); A.klocek(fu + (r + .04) * c, fv + (r + .04) * q, z, .08, .11, 2.34, M.stal, a); pret(A, [fu + .32 * c, fv + .32 * q, zB - 2.22], [fu + (r - .05) * c, fv + (r - .05) * q, z - .04], .03, M.stal); } }
   
  { const x = fu + 1.2, y = fv, z = F + 1, wal = (r, d, w, m) => { const g = new T.CylinderGeometry(r, r, w, 18); g.translate(x - .7, y + d, z + 1.12); A.dodaj(g, m); };
    for (const a of [-1.15, 1.15]) for (const b of [-.5, .5]) pret(A, [x + a, y + b, F], [x + a, y + b, z], .13, a > 0 ? M.ciemny : M.bialy); for (const b of [-.5, .5]) { pret(A, [x - 1.1, y + b, F + .1], [x + 1.1, y + b, z - .1], .06, M.ciemny); pret(A, [x + 1.1, y + b, F + .1], [x - 1.1, y + b, z - .1], .06, M.ciemny); }
    A.klocek(x, y, z, 2.6, 1.25, 1.7, M.mieta); for (const a of [-1.28, .05, 1.28]) A.klocek(x + a, y, z - .02, .09, 1.34, 1.76, M.mieta); A.klocek(x, y, z + 1.7, 2.66, 1.32, .07, M.mieta); A.klocek(x + .66, y + .632, z + .14, 1.06, .02, 1.4, M.ciemny); for (const [p, q, e, f] of [[.2, 1.15, 1.15, .4], [.45, .16, .5, 1.52], [.85, .16, .8, 1.52]]) pret(A, [x + p, y + .66, z + q], [x + e, y + .66, z + f], .05, M.mieta); { const g = new T.CylinderGeometry(.2, .2, .05, 12); g.translate(x + .75, y + .66, z + .5); A.dodaj(g, M.stal); }
    wal(.58, .85, .48, M.mieta); wal(.44, 1.1, .03, M.ciemny); wal(.37, 1.12, .04, M.mieta); wal(.12, 1.25, .3, M.mieta); A.klocek(x + 1.33, y - .1, z + .3, .03, .5, .35, M.ciemny); }
  A.klocek(fu + 3.3, fv - 1.9, pod, .7, .9, 1.05 - pod, M.kon);  
   
  const wu = [48.3, 55.6], wv = [0, 14], zW = .7, zb = zW + 6.25, zd = zb + 1.35; A.klocek(52.05, 7, pod, 8.1, 15, zW - pod, M.beton);
  for (const u of wu) for (const v of wv) { for (const d of [-.14, .14]) A.klocek(u, v + d, zW, .3, .04, zd - zW, M.stal); A.klocek(u, v, zW, .05, .26, zd - zW, M.stal); }
  for (const u of wu) dzwigar(A, [u, wv[0], zb], [u, wv[1], zb], .12, 1.25, 1.55, .13, M.stal); for (const v of wv) { A.klocek((wu[0] + wu[1]) / 2, v, zb - .02, wu[1] - wu[0], .2, .32, M.stal); A.klocek((wu[0] + wu[1]) / 2, v, zd - .12, wu[1] - wu[0], .12, .14, M.stal); const c = (wu[0] + wu[1]) / 2; pret(A, [c, v, zb + .2], [c, v, zd], .14, M.stal); for (const u of wu) pret(A, [c, v, zb + .3], [u, v, zd - .1], .07, M.stal); }
  for (const v of [3.5, 7, 10.5]) { pret(A, [wu[0], v, zd - .1], [wu[1], v, zd - .1], .14, M.stal); pret(A, [51.95, v, zd - .9], [51.95, v, zd - .1], .08, M.stal); for (const u of wu) pret(A, [51.95, v, zd - .9], [u, v, zd - .1], .07, M.stal); }
  falista(A, wu[0] - .4, wu[1] + .4, wv[0] - .8, wv[1] + .85, zd + .02, 0, M.falista, .3, .09);
   
  { const a = 46.6, b = 48.42, v = 12.3, H = 3.15; A.klocek((a + b) / 2, v, pod, b - a, .1, .95 - pod, M.stal); for (let i = 0; i < 9; i++) { const z = .95 + i * .235; A.wielokat([[a, v + .1, z], [b, v + .1, z], [b, v + .05, z + .235], [a, v + .05, z + .235]], M.deski, p => [p[2], p[0]]); } A.klocek((a + b) / 2, v, .95, b - a, .06, H - .95, M.stal);
    A.klocek(a, 8.4, pod, .06, 7.8, H + .1 - pod, M.deski); for (const [u, w] of [[a - .06, 4.6], [b, 12.2], [49.95, 11.9], [49.95, 5.2]]) A.klocek(u, w, 0, .12, .12, H - .1, M.stal); A.klocek(49.2, 11.9, zW, 1.45, .16, .95, M.stal);
    for (const w of [4.7, 8.4, 12.1]) pret(A, [45.4, w, H + .28], [50.1, w, H - .13], .1, M.stal); const n = 60; for (let i = 0; i < n; i++) { const w = 4.1 + i * .143, p = i % 2 ? .07 : 0, q = .07 - p; A.wielokat([[45.3, w, H + .36 + p], [50.2, w, H - .06 + p], [50.2, w + .143, H - .06 + q], [45.3, w + .143, H + .36 + q]], M.falista, k => [k[0], 0]); } }
  bariera(A, [[48.75, .2, zW], [48.75, 4.6, zW]], 1.05, M.bialy, .08, 1.4); bariera(A, [[50.35, 9.6, zW], [50.35, 12.9, zW]], .55, M.bialy, .1, 1.7);
  silos(A, 60.6, 11.4, {zp: .75, zr: .75 + 3.05, zo: .75 + 9.1, zs: null, lad: -65});  

   
  wiatrowskaz(A, tu - .2, tv + .2, zT + .6, 1.1);
  for (let i = 0; i < 5; i++) { sznur(A, [uk(i), vW + 3.15, S + 9.05], [uk(i + 1), vW + 3.15, S + 9.05], 1.15, 6); sznur(A, [uk(i), vE - 3.15, S + 9.05], [uk(i + 1), vE - 3.15, S + 9.05], 1.15, 6); }
  sznur(A, [uk(5), vW + 3.15, S + 9.05], [fu - s, fv + s, zG - .4], .9, 6); sznur(A, [fu - s, fv + s + .1, zG - .3], [fu + s, fv + s + .1, zG - .3], .7, 9, 1); sznur(A, [fu + s, fv + s, zG - .3], [wu[0], wv[1], zd], .9, 9, 1); sznur(A, [fu - s - .1, fv + s, zG - .3], [fu - s - .1, fv - s, zG - .3], .7, 9, 1);
  latarnia(A, fu - s, fv + s + .15, F + 3.7, 0, 1); latarnia(A, wu[0], wv[1] + .15, zW + 4, 0, 1); latarnia(A, wu[1], wv[1] + .15, zW + 4, 0, 1); latarnia(A, wu[0], wv[0] - .15, zW + 4, 0, -1); latarnia(A, wu[1], wv[0] - .15, zW + 4, 0, -1); latarnia(A, 47.5, 12.4, 2.35, 0, 1);
  pnacze(A, fu - s, fv + s, F, zG - .5, .34, 100); pnacze(A, fu + s, fv + s, F, zB + 1, .32, 42); pnacze(A, wu[1], wv[1], zW, zd - .2, .34, 50); pnacze(A, wu[0], wv[0], zW, zb - 1, .32, 34); pnacze(A, uD - .4, vW + 2.6, S - .3, S + 2.6, .5, 14);
  for (let i = 0; i < 230; i++) { const t = Math.sqrt((i + .5) / 230), a = rad(150 + (los() + los() - 1) * 72 * (1.15 - t * .75)), z = S + .1 + (1 - t) * 8.8, R = z < S + 3 ? 2.7 + los() * .4 : 3.12; karta(A, [uk(0) + R * Math.cos(a), vW + R * Math.sin(a), z], [Math.cos(a), Math.sin(a), .25], .75 + los() * .5); }  

   
  const B = new Budynek({nazwa: 'suszarnia', x: 266.9, y: 253.5, kat: 135}), G = .3;
  B.klocek(9.75, 5.2, -.5, 18.5, 9.2, G + .5 + .02, M.beton);
  { const x = 20.6, y = 3.05, z0 = G + 2, z1 = G + 9.4; B.klocek(x, y, -.4, 5, 5.2, .7, M.beton); const sc = (cx, cy, a, b, za, zb2) => { for (const [k, w, X] of [[-1, a, 0], [1, a, 0], [-1, b, 1], [1, b, 1]]) { const P = X ? [[cx + k * a / 2, cy - w / 2], [cx + k * a / 2, cy + w / 2]] : [[cx - w / 2, cy + k * b / 2], [cx + w / 2, cy + k * b / 2]]; B.wielokat([[...P[0], za], [...P[1], za], [...P[1], zb2], [...P[0], zb2]], M.suszB, p => [X ? p[1] : p[0], (p[2] - z0) / (z1 - z0)]); } };
    sc(x, y, 2.5, 2.4, z0, z1); B.klocek(x, y, z0 - .12, 2.6, 2.5, .13, M.ciemny); for (const a of [-1.1, 1.1]) for (const b of [-1.05, 1.05]) B.klocek(x + a, y + b, G, .24, .24, z0 - G - .1, M.zol); { const g = new T.CylinderGeometry(1.55, .25, 1.2, 4, 1, true); g.rotateY(PI / 4); g.rotateX(PI / 2); g.translate(x, y, z0 - .7); B.dodaj(g, M.zol); }
    { const g = new T.CylinderGeometry(.85, 1.73, 1.2, 4, 1); g.rotateY(PI / 4); g.rotateX(PI / 2); g.translate(x, y, z1 + .6); B.dodaj(g, M.falista); }
    for (const d of [-.5, .5]) { B.klocek(x + d, .95, G, .62, .62, G + 11.2, M.stal); B.klocek(x + d, .95, G + .01, .7, .7, 1.6, M.zol); } B.klocek(x + .1, 1.35, G + 11.35, 2.7, 2.2, .14, M.zol); bariera(B, [[x - 1.2, .3, G + 11.5], [x + 1.4, .3, G + 11.5], [x + 1.4, 2.4, G + 11.5], [x - 1.2, 2.4, G + 11.5], [x - 1.2, .3, G + 11.5]], 1.1, M.zol, .05, 1.1); for (const d of [-.5, .5]) { const h = new T.CylinderGeometry(.45, .45, .5, 12); h.rotateZ(PI / 2); h.translate(x + d, .95, G + 12); B.dodaj(h, M.zol); }
    { const h = new T.CylinderGeometry(.4, .4, .5, 12); h.rotateZ(PI / 2); h.translate(x + .3, y + .2, z1 + 1.55); B.dodaj(h, M.zol); } const cx = x - 1.75, cy = y + 1.25; rura(B, [x, y + .4, z1 + 1.55], [cx, cy, z1 + 1.55], .12, M.zol, 8); stozek(B, cx, cy, z1 + .55, .12, z1 + 1.25, .42, M.zol, 12); stozek(B, cx, cy, z1 + 1.25, .42, z1 + 1.75, .42, M.zol, 12); krag(B, cx, cy, z1 + 1.75, .42, M.zol, 12); rura(B, [cx, cy, z1 + 1.75], [cx, cy, z1 + 2.1], .13, M.ciemny, 8); rura(B, [cx, cy, G], [cx, cy, z1 + .6], .1, M.zol, 8);
    rura(B, [x - .2, y + 1.4, G + 2.4], [x - .2, y + 1.4, z1 + 2.7], .13, M.falista, 8); drabina(B, x + 1.27, y + .3, 0, 0, G + 2.2, z1 + .6, G + 4.4, M.zol); rura(B, [x + .9, .8, G + 11], [x + 4.6, -1.2, G + 8.3], .11, M.ciemny, 6);  
    pret(B, [x + 1.4, 2.4, G + 11.5], [x + 1.4, 2.4, G + 13.2], .06, M.ciemny); pret(B, [x + 1.4, 2.4, G + 13.2], [x + 2.1, 2.9, G + 13.35], .06, M.ciemny); }
  {  
    const a = 19.1, b = 23.9, v0 = 4.65, v1 = 8.75, h0 = 4.75, h1 = 4.05, W = M.bialy; for (const u of [a, b]) B.wielokat([[u, v0, 0], [u, v1, 0], [u, v1, h1], [u, v0, h0]], W); B.wielokat([[a, v1, 0], [b, v1, 0], [b, v1, h1], [a, v1, h1]], W); B.wielokat([[a, v0, 0], [b, v0, 0], [b, v0, h0], [a, v0, h0]], W);
    const g = (h0 - h1) / (v1 - v0), D = [[a - .3, v0 - .25, h0 + .25 * g + .03], [b + .3, v0 - .25, h0 + .25 * g + .03], [b + .3, v1 + .35, h1 - .35 * g + .03], [a - .3, v1 + .35, h1 - .35 * g + .03]], U = D.map(p => [p[0], p[1], p[2] + .14]); B.wielokat(U, M.falista); B.wielokat(D, M.bialy); for (let i = 0; i < 4; i++) B.wielokat([D[i], D[(i + 1) % 4], U[(i + 1) % 4], U[i]], M.stal); for (const z of [1.35, 2.7]) B.klocek((a + b) / 2, v1 + .005, z, b - a, .02, .03, M.kon); B.klocek(20.5, v1 + .01, .9, 1.1, .04, 1.0, M.ciemny); B.klocek(20.5, v1 + .02, .95, .95, .05, .9, M.zar); for (const [a2, b2] of [[.06, .9], [.95, .05]]) B.klocek(20.5, v1 + .03, a2 < .1 ? .95 : 1.38, a2, .06, b2, M.bialy); }
  for (const u of [14.1, 5.4]) {  
    const zt = G + 4.3, a = 2.5; for (const p of [-1, 1]) for (const q of [-1, 1]) { B.klocek(u + p * a, 5 + q * a, G, .34, .34, zt - G - .3, M.nieb); B.klocek(u + p * a, 5 + q * a, G + .003, .6, .6, .05, M.nieb); B.belka([u + p * a, 5 + q * a, zt - 1.5], [u + p * (a - 1.2), 5 + q * a, zt - .3], .2, M.nieb); B.belka([u + p * a, 5 + q * a, zt - 1.5], [u + p * a, 5 + q * (a - 1.2), zt - .3], .2, M.nieb); }
    for (const q of [-1, 1]) { B.klocek(u, 5 + q * a, zt - .32, 5.7, .32, .32, M.nieb); B.klocek(u + q * a, 5, zt - .31, .3, 4.68, .3, M.nieb); } silos(B, u, 5, {zp: zt, zr: zt + 1.75, zo: zt + 4.9, zs: zt + 6.4, r: 2.7, lej: zt - .55, lad: 52, du: .25, kv: .55, mn: M.bialy, zeb: 14}); }
  { const u = 9.75, v = 4.6, z = 17.6; kratownica(B, u, v, G, z, 1.9, 1.9, 1.5, .13, M.bialy); B.klocek(u, v, G, .4, .4, z - G, M.kon); B.klocek(u, v, z, 2.1, 2.1, .08, M.stal); bariera(B, [[u - 1, v - 1, z], [u + 1, v - 1, z], [u + 1, v + 1, z], [u - 1, v + 1, z], [u - 1, v - 1, z]], 1.1, M.bialy, .06, 1); for (const q of [-1, 1]) { B.klocek(u, v + q * 1.02, z + .35, 1.9, .03, .5, M.bialy); B.klocek(u + q * 1.02, v, z + .35, .03, 1.9, .5, M.bialy); } B.klocek(u + .2, v, z + .08, .9, .7, .7, M.bialy); drabina(B, u, v - 1.02, 0, 270, G + .3, z + 1, G + 2.6); }
  {  
    const v = 4.75, dv = 2.97, u = 19.6, du = 24.6, k = Math.atan2(dv, du), P = t => [u + du * t, v + dv * t]; dzwigar(B, [...P(0), G + 6.15], [...P(1), G + 6.15], .9, 1.2, 1.37, .11, M.bialy); B.klocek(...P(.5), G + 6.2, Math.hypot(du, dv) - .2, .5, .3, M.bialy, k / rad(1)); for (const d of [-.4, .4]) B.klocek(P(.683)[0] - d * Math.sin(k), P(.683)[1] + d * Math.cos(k), 0, .22, .16, G + 6.15, M.bialy, k / rad(1)); pnacze(B, ...P(.683), 0, 5.2, .42, 40); }
  sznur(B, [14.1, 7.85, G + 9.1], [5.4, 7.85, G + 9.1], 1.1, 9); sznur(B, [16.9, 7.6, G + 4.4], [2.6, 7.6, G + 4.4], .9, 14, 1); latarnia(B, 21.9, 8.8, 2.55, 0, 1); pnacze(B, 2.9, 7.5, G, G + 4, .3, 34); pnacze(B, 23.9, 8.7, 0, 4.1, .4, 36);
  B.klocek(22.6, 8.76, .02, 1.05, .06, 2.1, M.nieb); B.klocek(22.6, 8.75, 2.12, 1.3, .1, .1, M.ciemny); B.klocek(20.5, 8.95, .62, 1.3, .34, .28, M.nieb); for (let i = 0; i < 12; i++) karta(B, [19.95 + i * .1, 9 + los() * .1, .95 + los() * .1], [0, .6, .6], .4);  

   
  const zc = wysokosc(182, 197), C = new Budynek({nazwa: 'maszt i zbiorniki', x: 183.2, y: 195.2, kat: 127.5, z: zc});
   
  const vz = -1.0; C.klocek(6.1, vz, -.4, 12.4, 4.1, .5, M.beton);
  const zbiornik = (u, r, h, m, zeb, kop) => { const z = .1; stozek(C, u, vz, z, r, z + h, r, m, 16); for (let i = 1; i <= zeb; i++) { const q = z + h * i / (zeb + .6); stozek(C, u, vz, q - .06, r, q, r + .05, m, 16); stozek(C, u, vz, q, r + .05, q + .06, r, m, 16); } stozek(C, u, vz, z + h, r + .02, z + h + kop * .75, r * .55, m, 16); stozek(C, u, vz, z + h + kop * .75, r * .55, z + h + kop, .28, m, 16); stozek(C, u, vz, z + h + kop, .3, z + h + kop + .1, .3, m, 12); krag(C, u, vz, z + h + kop + .1, .3, m, 12); for (let i = 0; i < 8; i++) { const a = i * 45, c = Math.cos(rad(a)), s2 = Math.sin(rad(a)); C.belka([u + c * r * .96, vz + s2 * r * .96, z + h + .05], [u + c * r * .55, vz + s2 * r * .55, z + h + kop * .77], .16, m, .1); } };
  for (const u of [2.2, 4.72, 7.24]) zbiornik(u, 1.12, 1.95, M.granat, 5, .32); zbiornik(10.5, 1.75, 2.35, M.zielzb, 6, .55);
  C.klocek(2.45, vz + 1.12, .12, 1.0, .5, 1.85, M.zol); for (const q of [2.03, 2.45, 2.87]) C.klocek(q, vz + 1.375, .2, .025, .02, 1.7, M.granat); C.klocek(2.55, vz + 1.385, 1, .05, .04, .22, M.granat); C.klocek(2.95, vz + .95, .12, .04, .75, 1.75, M.granat);
   
  kratownica(C, 0, 0, -.3, 6.9, .62, .62, .55, .075, M.rdza, .4, .4); C.klocek(0, 0, 6.9, .42, .42, .42, M.rdza); rura(C, [0, 0, 7.3], [0, 0, 7.75], .1, M.rdza, 6); for (let i = 0; i < 8; i++) { const a = rad(i * 45); pret(C, [.75 * Math.cos(a), .75 * Math.sin(a), 7.72], [.24 * Math.cos(a), .24 * Math.sin(a), 6.2], .02, M.rdza); }
  stozek(C, 0, 0, 7.7, .62, 8.15, .92, M.galaz, 14); stozek(C, 0, 0, 8.15, .92, 8.5, .86, M.galaz, 14); krag(C, 0, 0, 7.7, .62, M.galaz, 14); stozek(C, 0, 0, 8.32, .3, 8.5, .86, M.rdza, 14); krag(C, 0, 0, 8.32, .31, M.rdza, 14);
  for (let i = 0; i < 70; i++) { const a = los() * 6.3, z = 7.72 + los() * .8, r = .7 + .25 * Math.min(1, (z - 7.7) * 2), b = a + (los() < .5 ? -1 : 1) * (.5 + los() * .5), R = r + los() * .22; rura(C, [r * Math.cos(a), r * Math.sin(a), z], [R * Math.cos(b), R * Math.sin(b), z + (los() - .4) * .22], .013 + los() * .01, i % 3 ? M.galaz : M.rdza, 3); }
  const bocian = (x, y, k) => { const c = Math.cos(k), q = Math.sin(k), p = (d, w, z) => [x + c * d - q * w, y + q * d + c * w, 8.36 + z], el = (d, z, a, b, h, m, t = 0) => { const g = new T.SphereGeometry(1, 7, 5); g.scale(a, b, h); g.rotateY(t); g.rotateZ(k); g.translate(...p(d, 0, z)); C.dodaj(g, m); }; el(0, .62, .3, .15, .16, M.bialy, .35); el(-.24, .55, .24, .12, .1, M.ciemny, -.45); rura(C, p(.2, 0, .68), p(.36, 0, 1.02), .05, M.bialy, 6); el(.39, 1.05, .09, .065, .065, M.bialy); rura(C, p(.44, 0, 1.04), p(.68, 0, .95), .017, M.czerw, 4); for (const w of [-.06, .06]) rura(C, p(0, w, 0), p(0, w, .52), .014, M.czerw, 4); };
  if (0) {  
    const k = 1.75, c = Math.cos(k), q = Math.sin(k), x = .1, y = .45, p = (d, w, z) => [x + c * d - q * w, y + q * d + c * w, 9.03 + z]; bocian(x, y, k);  
    for (const s of [-1, 1]) { C.wielokat([p(.22, s * .08, .06), p(.3, s * .6, .3), p(-.02, s * .66, .24), p(-.1, s * .08, .02)], M.bialy); C.wielokat([p(.3, s * .6, .3), p(.24, s * .95, .36), p(0, s * 1, .3), p(-.02, s * .66, .24)], M.bialy); for (let i = 0; i < 5; i++) { const a = i / 4; C.wielokat([p(.24 - .16 * a, s * (.93 - .03 * a), .36 - .05 * a), p(.16 - .2 * a, s * (.96 - .06 * a), .33 - .05 * a), p(.2 - .42 * a, s * (1.5 - .3 * a), .52 - .2 * a)], M.ciemny); } C.wielokat([p(-.02, s * .66, .24), p(0, s * 1, .3), p(-.24, s * .92, .2), p(-.3, s * .3, .04), p(-.1, s * .08, .02)], M.ciemny); } }
  pnacze(C, 0, 0, -.1, 5.2, .5, 90, .75); for (let i = 0; i < 26; i++) { const a = i * 2.4, R = .4 + .8 * Math.sqrt(los()); karta(C, [R * Math.cos(a), R * Math.sin(a), .15 + los() * .6 * (1.3 - R)], [Math.cos(a), Math.sin(a), .8], .8); }  
  for (let i = 0; i < 44; i++) { const a = rad(70 + (los() + los() - 1) * 60), z = .1 + los() * los() * 2.1; karta(C, [10.5 + 1.82 * Math.cos(a), vz + 1.82 * Math.sin(a), z], [Math.cos(a), Math.sin(a), .2], .6); }
   
  const kr = {przod: 1.1, tyl: 1.1, gest: .8, krata: '#d5d9da'}, bez = (u, v, z, dx, h, dz) => h < .3 && dx > 4 && dx < 7 && Math.abs(dx - dz) < .4  , waga = (dx, h, dz) => h < .22 && dx > 4 && dx < 7 && Math.abs(dx - dz) < .4 ? .14 : undefined  , wieza = (u, v, r, z0, z1) => [sciana('A', v, u - r, u + r, z0, z1, kr), sciana('P', u, v - r, v + r, z0, z1, kr)];
  const wzdluz = (x, y) => (x - 197.42) * Math.cos(rad(44)) + (y - 247.06) * Math.sin(rad(44)), wpoprzek = (x, y) => -(x - 197.42) * Math.sin(rad(44)) + (y - 247.06) * Math.cos(rad(44)), rzad = (a, b) => ({uklad: {x: 197.42, y: 247.06, kat: 44}, surowe: 1.95, pomin: bez, waga, sciany: [sciana('A', vP, a, b, S, zP - .8, {...kr, gest: .5}), sciana('A', vP - 1.1, a, b, zP - .8, zP + 1.25, {...kr, przod: .4, tyl: .5}), sciana('B', vP + 1.1, a, b, zP - .8, zP + 1.25, {...kr, przod: .4, tyl: .5}), polac(a, b, vP - 1.1, zP - .2, vP + 1.1, zP - .19, {przod: 1.2, tyl: .6})]});
  const rz = ['silosy_sw', 'silosy_srodek', 'silosy_ne'].map((nazwa, i) => ({...rzad(CZ[i], CZ[i + 1] + (i === 2 ? .3 : 0)), nazwa, gdzie: (x, y) => { const u = wzdluz(x, y); return u < CZ[i + 1] && !(u > 36.4 && wpoprzek(x, y) > 9.2); }})), kosz = {...rzad(0, 1), nazwa: 'silosy_kosz', surowe: 1.15, sciany: wieza(tu, tv, 1.9, S - .3, zT + 1.4)};  
  const D = [[...rz, kosz],
    {uklad: {x: 266.9, y: 253.5, kat: 135, z: 0}, surowe: 1.8, pomin: bez, waga, sciany: [...wieza(9.75, 4.6, 1.2, G, 18.8), sciana('A', 4.75, 19.6, 44, G + 6, G + 7.6, {...kr, przod: .8, tyl: 3.6})]},
    {uklad: {x: 183.2, y: 195.2, kat: 127.5, z: zc}, surowe: 1.7, pomin: (u, v, z, dx, h, dz) => h < .35 && dx > 2, sciany: [sciana('A', 0, -1.3, 1.3, -.2, 9.9, {...kr, krata: '#7d4c37'}), sciana('P', 0, -1.3, 1.3, -.2, 9.9, {...kr, krata: '#7d4c37'})]}];
  return [A, B, C].map((b, i) => zLod(b.siatka(), {czesci: [D[i]].flat().map(d => ({nazwa: b.nazwa, ...d}))}));
};
