 
 
import * as T from '../../lib/three.module.js';
import {Budynek, mat} from '../kit.js';
import {wysokosc, JEZIORO} from './teren.js';
import {gruntDomu10, DECK} from './poludnie_grunt.js';
import {KOPY} from '../../gra/wiaty.js';
import {zLod, sciana, polac} from './lod.js';
let zi = 5; const los = () => (zi = Math.imul(zi, 48271) % 2147483647, (zi & 0x7fffffff) / 2147483647), W = (x, y) => gruntDomu10(x, y, wysokosc(x, y)), k = c => mat('kolor', c);
 
const VC = new T.MeshLambertMaterial({vertexColors: true, side: T.DoubleSide}); VC.name = 'kolory';
const NAD = true;  
const KURNIK = true;  
class Zbior extends Budynek {
  constructor(nazwa) { super({nazwa}); }
  dodaj(g, m) {
    g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count; if (!g.attributes.normal) g.computeVertexNormals(); if (!g.attributes.uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(n * 2), 2));
    for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
    if (!m.map && !m.name.startsWith('szklo') && m.side === T.DoubleSide) { const c = new Float32Array(n * 3); for (let i = 0; i < n; i++) m.color.toArray(c, i * 3); g.setAttribute('color', new T.BufferAttribute(c, 3)); m = VC; }
    if (!this.w.has(m)) this.w.set(m, []); this.w.get(m).push(g); return this;
  }
}
 
class Uklad extends Budynek {
  constructor(zb, {x, y, z = 0, kat = 0, L = 1, S = 1}) { super({nazwa: '', L, S}); this.zb = zb; const a = kat * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); this.P = new T.Matrix4().set(c, -s, 0, x, s, c, 0, y, 0, 0, 1, z, 0, 0, 0, 1); this.xy = (u, v) => [x + c * u - s * v, y + s * u + c * v]; this.z = z; }
  dodaj(g, m) { if (g.index) g = g.toNonIndexed(); if (!g.attributes.normal) g.computeVertexNormals(); if (this.uvk && g.attributes.uv) { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * this.uvk, u.getY(i) * this.uvk); } g.applyMatrix4(this.P); this.zb.dodaj(g, m); return this; }
  grunt(u, v) { return W(...this.xy(u, v)) - this.z; }
   
  pl(P, m, uv) { const a = P[0], b = P.find(p => Math.hypot(p[0] - a[0], p[1] - a[1]) > .05) || P[1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return this.wielokat(P, m, uv || (p => [(p[0] - a[0]) * e[0] + (p[1] - a[1]) * e[1], p[2]])); }
   
  lata(P, m, na) { const g = new T.ShapeGeometry(new T.Shape(P.map(p => new T.Vector2(...p)))), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...na(p.getX(i), p.getY(i))); g.deleteAttribute('normal'); return this.dodaj(g.toNonIndexed(), m); }
   
  daszek(zA, zk, ok, szcz, gr, m, pod) { const {L, S} = this, sp = (zk - zA) / (S / 2); for (const q of [0, 1]) { const v = q ? S + ok : -ok, z = zA - ok * sp, P = d => [[-szcz, v, z + d], [L + szcz, v, z + d], [L + szcz, S / 2, zk + d], [-szcz, S / 2, zk + d]], [a, b, c, e] = P(0), [A, B, C, E] = P(gr); this.wielokat([A, B, C, E], m, p => [p[0], Math.abs(p[1] - v) * 1.15]); this.wielokat([a, b, c, e], pod); for (const w of [[a, b, B, A], [b, c, C, B], [e, a, A, E]]) this.wielokat(w, m); } return this; }
  rura(a, b, r, m, n = 6, otw = false) { const p = new T.Vector3(...a), q = new T.Vector3(...b), d = q.clone().sub(p), g = new T.CylinderGeometry(r, r, d.length(), n, 1, otw); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())); g.translate(...p.add(q).multiplyScalar(.5).toArray()); return this.dodaj(g, m); }
  kula(x, y, z, r, m, d = 1, sz = 1) { const g = new T.IcosahedronGeometry(r, d); g.scale(1, 1, sz); g.translate(x, y, z); return this.dodaj(g, m); }
  glaz(x, y, z, r, m, sz = .7) { const g = new T.IcosahedronGeometry(r, r > .5 ? 1 : 0), p = g.attributes.position, f = los() * 9; for (let i = 0; i < p.count; i++) { const q = 1 + .16 * Math.sin(p.getX(i) / r * 2.7 + f) * Math.cos(p.getY(i) / r * 2.2 + f * 2); p.setXYZ(i, p.getX(i) * q, p.getY(i) * q * .85, p.getZ(i) * q * sz); } g.rotateZ(f); g.computeVertexNormals(); g.translate(x, y, z); return this.dodaj(g, m); }
}
 
const tekst = (sw, sh, w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.repeat.set(1 / sw, 1 / sh); return new T.MeshLambertMaterial({map: t, side: T.DoubleSide}); };
const glazy = () => tekst(5, 3, 500, 300, (g, w, h) => {  
  const K = ['#5a5246', '#6a5f50', '#54524b', '#71654f', '#645a53', '#5f5c4a', '#786a5a', '#4d4a43', '#80735f'].map(c => { const q = new T.Color(c).convertLinearToSRGB(); return [q.r * 255, q.g * 255, q.b * 255]; }), Q = [], odl = (x, y, q) => { let dx = Math.abs(x - q[0]), dy = Math.abs(y - q[1]); dx = Math.min(dx, w - dx); dy = Math.min(dy, h - dy); return [dx, dy]; };
  for (const [n, R] of [[42, 25], [60, 16], [260, 7]]) for (let i = 0, ile = 0; i < n * 8 && ile < n; i++) { const x = los() * w, y = los() * h; if (Q.every(q => Math.hypot(...odl(x, y, q)) > (q[3] + R) * .93)) { ile++; Q.push([x, y, K[los() * 9 | 0], R, .8 + los() * .4, los() * 6.3]); } }
  const im = g.createImageData(w, h), C = 20, KAND = new Map(), blisko = (x, y) => {  
    const k = Math.floor(x / C) + Math.floor(y / C) * 100; let L = KAND.get(k); if (!L) { const cx = (Math.floor(x / C) + .5) * C, cy = (Math.floor(y / C) + .5) * C, D = Q.map(q => { const [dx, dy] = odl(cx, cy, q); return Math.hypot(dx * q[4], dy / q[4]) - q[3]; }), g2 = [...D].sort((a, b) => a - b)[1] + 38; KAND.set(k, L = D.map((d, i) => i).filter(i => D[i] <= g2)); } return L; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 1e9, b = 1e9, n = 0; for (const i of blisko(x, y)) { const q = Q[i]; let dx = Math.abs(x - q[0]), dy = Math.abs(y - q[1]); if (w - dx < dx) dx = w - dx; if (h - dy < dy) dy = h - dy; const d = Math.hypot(dx * q[4], dy / q[4]) - q[3]; if (d < a) { b = a; a = d; n = i; } else if (d < b) b = d; } const e = b - a + (los() - .5) * .8, m = e < 1.6 ? 1 : e < 3.4 ? (3.4 - e) / 1.8 : 0, q = Q[n], s = (1.03 - a / 110 + .07 * Math.sin(x * .35 + q[5]) * Math.sin(y * .3 + q[5])) * (.93 + los() * .14), c = q[2], o = (y * w + x) * 4; [115, 105, 88].forEach((z, i) => im.data[o + i] = c[i] * s * (1 - m) + z * m); im.data[o + 3] = 255; }
  g.putImageData(im, 0, 0);
});
const odcien = c => { const q = new T.Color(c); return (d = 0) => '#' + q.clone().offsetHSL(0, 0, d).getHexString(); };
const cegBiel = () => tekst(6, 3.6, 768, 460, (g, w, h) => {  
  const n = 48, bh = h / n, bw = w / 24, C = odcien('#87594a'), B = odcien('#a99a8b'), pl = (x, y) => Math.sin(x * 2 * 6.283 / w + 1.7 * Math.sin(y * 6.283 / h)) + .8 * Math.sin(y * 2 * 6.283 / h + 2 * Math.sin(x * 6.283 / w)) + .5 * Math.sin(x * 5 * 6.283 / w + y * 3 * 6.283 / h); g.fillStyle = '#8f8374'; g.fillRect(0, 0, w, h);
  for (let j = 0; j < n; j++) for (let i = -1; i < 25; i++) { const x = i * bw + j % 2 * bw / 2, y = j * bh, f = pl(((x % w) + w) % w, y) + (los() - .5) * 2.8; g.fillStyle = f > -.15 ? B((los() - .5) * .1) : C((los() - .5) * .12); g.fillRect(x + .7, y + .7, bw - 1.4, bh - 1.4); }
});
const gont = () => tekst(1.2, .84, 256, 180, (g, w, h) => { const C = odcien('#574f50'); g.fillStyle = C(-.08); g.fillRect(0, 0, w, h); for (let j = 6; j >= -1; j--) for (let i = -1; i < 7; i++) { const x = (i + (j & 1) * .5 + .5) * w / 6, y = j * h / 6, r = w / 12 - .6; for (const [d, c] of [[13, C(-.12)], [10, C(((i + 6) % 6 * 7 + (j + 6) % 6 * 5) % 5 * .012 - .02)]]) { g.fillStyle = c; g.beginPath(); g.arc(x, y + h / 6 - r + d, r, 0, 3.15); g.lineTo(x - r, y - 8); g.lineTo(x + r, y - 8); g.fill(); } } });
const wiklina = () => tekst(.16, .16, 64, 64, (g, w, h) => { const C = odcien('#a9a9a9'); g.fillStyle = C(-.1); g.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { g.fillStyle = C(((i + 4) % 4 * 3 + j * 5) % 4 * .025 - .02); g.fillRect((i + (j % 2) * .5) * 16 + 1, j * 8 + 1, 13, 6); } });
const paski = () => tekst(.36, .36, 72, 8, (g, w, h) => { ['#e9ece6', '#7fa9c4', '#e9ece6', '#a9c4a0', '#f1f1ec', '#5d86ab', '#dfe6e2', '#8fbcc8'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 9, 0, 9, h); }); });
const szczapy = () => tekst(2, 2, 256, 256, (g, w, h) => { g.fillStyle = '#5b4630'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { const x = los() * w, y = los() * h, a = (los() - .5) * 1.5, l = 34 + los() * 34, b = 6 + los() * 7, c = odcien(['#bea078', '#a9875c', '#cdb18a', '#94734e'][i % 4])((los() - .5) * .08); for (const dx of [0, w, -w]) for (const dy of [0, h, -h]) { if (x + dx < -70 || x + dx > w + 70 || y + dy < -70 || y + dy > h + 70) continue; g.save(); g.translate(x + dx, y + dy); g.rotate(a); g.fillStyle = '#4a3826'; g.fillRect(-l / 2, -b / 2 + 2, l, b); g.fillStyle = c; g.fillRect(-l / 2, -b / 2, l, b); g.restore(); } } });
const siatkaT = () => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = 'rgba(40,44,48,.16)'; g.fillRect(0, 0, 64, 64); g.strokeStyle = 'rgba(28,30,34,.55)'; g.lineWidth = 1.5; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(i * 16 + 8, 0); g.lineTo(i * 16 + 8, 64); g.moveTo(0, i * 16 + 8); g.lineTo(64, i * 16 + 8); g.stroke(); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.repeat.set(2, 2); return new T.MeshLambertMaterial({map: t, transparent: true, depthWrite: false, side: T.DoubleSide, name: 'siatka'}); };
const deskiPoz = (kol, r, li = .1) => tekst(2, 1.28, 128, 128, (g, w, h) => { const d = q => '#' + new T.Color(kol).offsetHSL(0, 0, q).getHexString(); for (let i = 0; i < 8; i++) { g.fillStyle = d((los() - .5) * r); g.fillRect(0, i * h / 8, w, h / 8); g.fillStyle = d(-li); g.fillRect(0, i * h / 8, w, 2); } });
const krata = () => tekst(1, 1, 128, 128, (g, w, h) => { g.fillStyle = '#4b4034'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6b5540'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); for (let j = 0; j <= 8; j++) g.lineTo(j * 16, i * 32 + (j % 2 ? 26 : 4)); g.stroke(); } g.strokeStyle = '#7d8a72'; g.lineWidth = 5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); } });
const okrag = (n, f) => { for (let i = 0; i < n; i++) f(i / n * 6.2832, (i + 1) / n * 6.2832, i); };

export const BEZ_HUSTAWKI = true;
export default () => {
  const DW = mat('deski', '#96643f'), DN = mat('deski', '#8a7350'), DB = k('#91694a'), DP = mat('deski', '#87796b'), TK = mat('deski', '#73554b'), TB = k('#f7f8f4'), TBE = k('#e3cda4'), BL = k('#969fa4'), OC = k('#a6adad'), SZ = k('#8d8478'), BET = mat('tynk', '#aca595'), CZ = k('#26262a'), SZK = mat('szklo', '#33454f'), PODB = mat('deski', '#7a5337');
  const CEG = mat('cegla', '#96604c'), CEW = cegBiel(), CEGB = mat('cegla', '#c9bfae'), TS = mat('tynk', '#c4c0b5'), KAM = glazy(), RUDE = deskiPoz('#98522f', .04, .055), w = [];
  const lawka = (b, x, y, z, m = SZ, dl = 1.5) => { b.klocek(x, y, z + .42, dl, .45, .06, m); b.klocek(x, y + .24, z + .55, dl, .05, .42, m); for (const s of [-1, 1]) { b.klocek(x + s * (dl / 2 - .08), y - .16, z, .07, .07, .62, m); b.klocek(x + s * (dl / 2 - .08), y + .2, z, .07, .07, .6, m); } };
  const stol = (b, x, y, z, m = SZ, dl = 1.8) => { b.klocek(x, y, z + .7, dl, .85, .07, m); for (const s of [-1, 1]) b.klocek(x + s * (dl / 2 - .2), y, z, .1, .6, .7, m); };

  {  
     
    const zb = new Zbior('dom nad jeziorem'), ref = new Uklad(zb, {x: 216, y: 81.2, kat: -35.3}); const D = DECK;  
    const b = new Uklad(zb, {x: 216, y: 81.2, z: D, kat: -35.3, L: 32.4, S: 8.4}), LE = 32.7, UK = 26, Z0 = 2.45, Zz = 2.95, ZT = 2.45, zd = s => s < 2.8 ? Z0 + (Zz - Z0) * s / 2.8 : Zz - (s - 2.8) / 5.6 * (Zz - ZT), G = .12;
    const PJ = k('#5b5f69'), PT = k('#44474f');
     
    const pol = (u0, u1, s0, s1, m, d = 0) => b.wielokat([[u0, s0, zd(s0) + d], [u1, s0, zd(s0) + d], [u1, s1, zd(s1) + d], [u0, s1, zd(s1) + d]], m);
    pol(0, LE, 0, 2.8, PJ, G); pol(0, UK, 2.8, 8.4, PT, G); pol(UK, LE, 2.8, 4.7, PT, G); pol(0, LE, 0, 2.8, PODB); pol(0, UK, 2.8, 8.4, PODB); pol(UK, LE, 2.8, 4.7, PODB);
    b.klocek(14.75, -.015, Z0 - .02, 29.5, .03, G + .05, BL); b.klocek(31.1, -.015, Z0 - .06, 3.2, .03, G + .05, BL); b.klocek(13, 8.415, ZT - .02, 26, .03, G + .04, BL);
    for (const u of [-.015, LE + .015]) for (const [p, q] of [[0, 2.8], [2.8, u < 0 ? 8.4 : 4.7]]) b.pl([[u, p, zd(p) - .03], [u, q, zd(q) - .03], [u, q, zd(q) + G + .03], [u, p, zd(p) + G + .03]], BL);
    for (const u of [UK, 29.5]) for (const [p, q] of [[.02, 2.8], [2.8, u < 27 ? 8.43 : 4.7]]) b.belka([u, p, zd(p) + G + .03], [u, q, zd(q) + G + .03], .16, BL, .06);
     
    for (let u = .3; u < LE; u += .9) b.belka([u, .06, zd(.06) - .09], [u, 2.8, Zz - .09], .09, DB, .17);
    const SL = [1.5, 4.2, 6.9, 9.6, 12.3, 15, 17.7, 20.4, 23.1, 25.8, 28.6, 30.6, 32.1]; b.klocek(16.35, .6, 2.17, 32.5, .18, .2, DB);
    for (const u of SL) { b.klocek(u, .6, -.02, .18, .18, 2.2, DB); for (const q of [-1, 1]) if (!(u > 31.5 && q > 0)) b.belka([u + q * .06, .6, 1.52], [u + q * .68, .6, 2.2], .13, DB, .11); }
    for (let u = .45; u < 32; u += 5.4) b.klocek(u, 2.8, 0, .35, .35, 2.18, DW); b.klocek(16.3, 2.8, 2.18, 32.2, .16, .22, DB);
    b.pl([[.26, 2.88, 2.2], [32.4, 2.88, 2.2], [32.4, 4.7, 2.2], [.26, 4.7, 2.2]], PODB, p => [p[1], p[0]]);
     
    const okno = (s, sz, g = 2) => ({s, sz, d: .95, g, co: 'okno', rama: '#eceae4', szkl: '#2f3b42', szpros: [1, 0], gr: .06, gl: .1, parapet: k('#d8d4c8')}), drz = (s, sz, kol) => ({s, sz, d: .02, g: 2.05, co: 'drzwi', skrzydlo: kol, gl: .08}), O = [];
    for (let i = 0; i < 5; i++) O.push(okno(2.2 + i * 3.6, 1.4), drz(4.1 + i * 3.6, .9, '#4a3024'));
    O.push(okno(21.5, 1.4), drz(23.15, .9, '#4a3024'), okno(25.15, 1.3), drz(27.4, .8, '#4a3024'), drz(30.35, .9, '#a8703c'), okno(31.6, .8, 1.95));
    b.sciana('A', {od: .25, dl: 32.15, cof: 4.7, dol: -.15, gora: 2.2, mat: DW, otwory: O.map(o => ({...o, s: o.s - .25}))});
    for (const o of O) { const m = k(o.co === 'okno' ? '#7d5535' : '#b49a78'), x0 = o.s - o.sz / 2, x1 = o.s + o.sz / 2; for (const x of [x0 - .05, x1 + .05]) b.klocek(x, 4.68, o.d, .1, .04, o.g - o.d + .09, m); b.klocek(o.s, 4.68, o.g, o.sz, .04, .09, m); if (o.co === 'okno' && o.s < 28) b.klocek(o.s, 4.74, o.g - .3, o.sz - .02, .04, .28, k('#3c3a3a')); }
    okrag(10, (a, c) => b.belka([19.9 + .25 * Math.cos(a), 4.66, 1.6 + .25 * Math.sin(a)], [19.9 + .25 * Math.cos(c), 4.66, 1.6 + .25 * Math.sin(c)], .025, k('#c9b08a')));
     
    const de = .25; b.pl([[de, 8.15, .1], [de, 4.7, .1], [de, 4.7, zd(4.7)], [de, 8.15, zd(8.15)]], DN); b.pl([[de, 4.7, 2.12], [de, .05, 2.12], [de, .05, zd(.05)], [de, 2.8, Zz], [de, 4.7, zd(4.7)]], DN); b.klocek(de - .01, 6.42, -.5, .14, 3.5, .62, BET);
    { const BT = k('#e9ece9'); for (const [s, m] of [[6.12, BT], [5.57, k('#c3d6e2')]]) { b.klocek(de - .035, s, .95, .03, .45, .78, BT); if (m !== BT) { b.klocek(de - .052, s, .99, .01, .38, .7, m); b.klocek(de - .062, s + .03, 1.13, .01, .22, .3, k('#7fa9c6')); } } b.klocek(de - .1, 5.0, .92, .14, .47, .83, k('#dcdcd4')); b.klocek(de - .19, 5.0, -.05, .06, .1, 1.75, DN); }
     
    b.sciana('B', {od: 30.4, dl: 1.75, cof: .3, dol: -.6, gora: ZT + .02, mat: TB}); b.sciana('B', {od: 6.4, dl: 24, cof: .3, dol: -.6, gora: ZT + .02, mat: TBE});
    b.belka([.1, 8.5, ZT - .06], [UK, 8.5, ZT - .06], .13, OC); b.rura([.5, 8.48, ZT - .1], [.5, 8.2, ZT - .55], .05, OC); b.rura([.5, 8.2, ZT - .55], [.5, 8.2, 0], .05, OC); for (const u of [4.2, 6]) okrag(9, (a, c) => b.belka([u + .28 * Math.cos(a), 8.17, 1.2 + .28 * Math.sin(a)], [u + .28 * Math.cos(c), 8.17, 1.2 + .28 * Math.sin(c)], .07, k('#d7d2b8')));
     
    const p2 = b.xy(UK, 4.72), B2 = new Uklad(zb, {x: p2[0], y: p2[1], z: D, kat: -35.3, L: 6.4, S: 5.88}), za = s => 3 - .5 * s / 5.88, KR = k('#4b4e52');
    B2.sciana('P', {dol: -1.4, gora: [[0, 2.65], [5.88, 2.15]], mat: TB, otwory: [{s: 3.35, sz: 2.2, d: 1.4, g: 2.1, co: 'okno', rama: '#ffffff', szkl: '#2c3940', szpros: [2, 0], gr: .08, gl: .1, parapet: k('#ffffff')}]});
    B2.sciana('B', {dol: -1, gora: 2.5, mat: TB, otwory: [{s: 5, sz: .9, d: 0, g: 2, co: 'drzwi', skrzydlo: '#5f2d2d', gl: .1}]}); B2.klocek(1.4, 5.8, 1.45, .35, .03, .35, k('#c9c2ae')); B2.pl([[0, 5.88, -1], [0, 3.38, -1], [0, 3.38, 2.75], [0, 5.88, 2.5]], TB);
    B2.pl([[0, 0, za(0) - .12], [6.4, 0, za(0) - .12], [6.4, 5.88, 2.38], [0, 5.88, 2.38]], PT); B2.belka([6.47, -.02, 2.78], [6.47, 6.03, 2.27], .16, TB, .45); B2.belka([6.47, -.04, 3.015], [6.47, 6.05, 2.505], .2, KR, .04); B2.klocek(3.15, 5.96, 2.1, 6.45, .14, .4, TB); B2.klocek(3.15, 5.96, 2.5, 6.45, .18, .03, KR); B2.klocek(3.2, .02, 2.62, 6.3, .06, .36, TB); B2.rura([-.05, 6.1, 2.07], [6.62, 6.1, 2.02], .055, BL, 6); for (let u = .4; u < 6.5; u += 1.5) B2.klocek(u, 6.07, 2.02, .03, .12, .1, BL);
     
    for (let i = 0; i < 3; i++) {
      const u0 = 22.4 + i * 2.45, u1 = u0 + 2.3, zA = 2.86, zB = 4.45, sA = .9, sB = 1.58; for (let j = 0; j < 20; j++) { const u = u0 + .06 + j * 2.18 / 19; b.rura([u, sA, zA], [u, sB, zB], .037, k(j % 2 ? '#3f557a' : '#374b6b'), 4, true); } b.klocek(u0 + 1.15, sA - .01, zA - .05, 2.25, .06, .07, CZ);
      b.belka([u0, sB + .02, zB + .04], [u1, sB + .02, zB + .04], .15, k('#c8cdcd')); b.belka([u0, sA + .05, zA - .06], [u1, sA + .05, zA - .06], .05, OC);
      for (const u of [u0, (u0 + u1) / 2, u1]) { b.belka([u, sA, zA - .1], [u, sB, zB], .045, OC); b.belka([u, sB, zB], [u, 2.75, 3.06], .045, OC); b.belka([u, sA, 2.74], [u, 2.75, 3.06], .045, OC); b.belka([u, 1.28, 3.72], [u, 2.1, 2.96], .035, OC); } b.belka([u0, 2.7, 3.12], [u1, 1.75, 4.1], .035, OC);
    }
    for (const [u, s, h] of [[20.5, 7.6, .65], [24, 7.9, .5], [27.6, 8.6, .55]]) b.walec(u, s, 2.45, .05, h, BL, 8); b.klocek(29.1, 3.6, 2.8, .4, .4, .45, k('#b05a43')); b.klocek(29.1, 3.6, 2.8, .52, .52, .2, BL);
    { const g = new T.SphereGeometry(.38, 12, 5, 0, 6.2832, 0, 1); g.rotateX(-1.1); g.translate(31.6, 5.6, 3.3); b.dodaj(g, k('#d5d8d8')); b.rura([31.6, 5.6, 2.8], [31.6, 5.6, 3.6], .025, OC); }
     
    b.klocek(16.4, 2.5, -.06, 32.4, 4.5, .06, DP); b.klocek(16.4, .27, -.26, 32.4, .06, .2, SZ); for (let u = .4; u < 33; u += 2.3) { const h = Math.max(.05, -b.grunt(u, .45) + .1); b.klocek(u, .5, -.26 - h, .25, .3, h, BET); } { const z0 = Math.min(b.grunt(32, 1), b.grunt(16, 1), -.4) - .2; b.klocek(16.4, 1.1, z0, 32.4, .05, -.1 - z0, k('#2c2622')); }
    const schody = (u0, u1) => {  
      const c = (u0 + u1) / 2, n = b.grunt(c, -.6) < -.62 ? 3 : 2, h = Math.min(.2, -b.grunt(c, -.5) / (n + 1) + .02); for (let i = 1; i <= n; i++) { b.klocek(c, .24 - i * .32 + .01, -i * h - .05, u1 - u0, .34, .05, DP); b.klocek(c, .08 - i * .32 + .04, -(i + 1) * h - .06, u1 - u0 - .06, .03, h, SZ); }
      for (const u of [u0 - .03, u1 + .03]) { const Z = i => -i * h - .02, P = [[.25, -.04]]; for (let i = 1; i <= n; i++) P.push([.25 - (i - 1) * .32, Z(i)], [.25 - i * .32, Z(i)]); P.push([.25 - n * .32, -(n + 1) * h - .4], [.25, -(n + 1) * h - .4]); for (const d of [-.02, .02]) b.lata(P, SZ, (s, z) => [u + d, s, z]); for (let i = 1; i <= n; i++) b.klocek(u, .25 - i * .32 + .16, Z(i) - .02, .06, .33, .03, SZ); }
    }; schody(22.3, 25.5); schody(28.8, 32);
    b.wielokat([[-3.4, .9], [-.3, -.2], [.24, 2.4], [.24, 4.9], [-2.2, 4.7]].map(([u, s]) => [u, s, Math.max(-.03, b.grunt(u, s) + .05)]), BET);  
     
    lawka(b, 7.2, 1.3, 0, SZ, 1.7); lawka(b, 10.9, 4.3, 0, SZ, 1.6); stol(b, 11, 3.55, 0); lawka(b, 18.6, 4.3, 0, SZ, 1.6); stol(b, 18.7, 3.4, 0, SZ, 2); lawka(b, 26.6, 1.25, 0, SZ, 1.7); lawka(b, 27.2, 3.9, 0, SZ, 1.6); stol(b, 27, 2.1, 0, SZ, 1.7); lawka(b, 30.6, 1.3, 0, SZ, 1.4);
    for (const u of [2.8, 8.2, 13.6, 19, 21.7, 27.2, 29.6]) { const s = .85; b.walec(u, s, 1.52, .11, .2, k('#b0603f'), 8, .17); b.kula(u, s, 1.8, .22, k('#5f8a45'), 0, .8); for (const q of [-.12, .12]) b.belka([u + q, s, 1.7], [u, s, 2.56], .012, CZ); }
    { const u = 24.6, s = .95, m = k('#2f6fc4'); b.klocek(u, s, .42, .36, .34, .06, m); b.klocek(u, s + .16, .48, .36, .05, .34, m); b.klocek(u, s - .16, .48, .36, .05, .2, m); for (const q of [-.2, .2]) { b.klocek(u + q, s, .45, .04, .34, .24, m); b.belka([u + q, s, .65], [u + q * 1.6, s, 2.6], .015, k('#d8cfae')); } }
    { const u = 16.2, s = 1.5, m = k('#ded6c2'); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; b.belka([u + .4 * Math.cos(a), s + .4 * Math.sin(a), .45], [u + .1 * Math.cos(a), s + .1 * Math.sin(a), 1.7], .02, m); } b.belka([u, s, 1.7], [u, s, 2.76], .02, m); b.walec(u, s, .4, .4, .08, m, 10); }
     
    const T0 = 32.62, T1 = 39.5; b.klocek((T0 + T1) / 2, 2.9, -.05, T1 - T0, 5.4, .05, TK); {  
      const z0 = Math.min(b.grunt(T1, .3), b.grunt(T1, 5)) - .2, UL = 34.2, UP = 37.9, zl = Math.min(b.grunt(T0, .3), b.grunt(UL, .3)) - .2, zp = Math.min(b.grunt(UP, .3), b.grunt(T1, .3)) - .2, zt = Math.min(b.grunt(T0, 5.6), b.grunt(T1, 5.6)) - .2;
      b.klocek((T0 + UL) / 2, .26, zl, UL - T0, .08, -.06 - zl, TK); b.klocek((UP + T1) / 2, .26, zp, T1 - UP, .08, -.06 - zp, TK); b.klocek(T1 - .04, 2.9, z0, .08, 5.3, -.06 - z0, TK); b.klocek((T0 + T1) / 2, 5.58, zt, T1 - T0, .06, -.06 - zt, TK);
      for (const u of [UL, UP]) b.klocek(u, .26, -.9, .14, .14, .84, k('#3c342d')); b.klocek((UL + UP) / 2, .26, -.9, UP - UL, .1, .06, k('#3c342d'));  
      for (const [u, s] of [[33.1, .9], [39.2, .9], [33.1, 5.3], [39.2, 5.3]]) { const g = b.grunt(u, s) - .1; b.klocek(u, s, g, .2, .2, -.06 - g, DB); }  
      for (const u of [34.35, 37.75]) { const g = b.grunt(u, 3.3) - .1; b.klocek(u, 3.3, g, .16, .16, 1.9, DB); b.klocek(u, 3.3, g + 1.9, .26, .05, .05, k('#3c342d')); }  
      { const g = b.grunt(37.2, 2) - .05, m = mat('deski', '#6e4a2c'); b.klocek(37.2, 2, g, .9, .5, .4, m); b.klocek(37.2, 2, g + .4, .94, .54, .05, k('#4b3320')); for (const q of [-.3, .3]) b.klocek(37.2 + q, 2, g + .15, .05, .54, .05, k('#8e8e8e')); }  
    }
    for (const [u, s] of [[33, .3], [35.2, .3], [37.4, .3], [39.4, .3], [39.4, 2.8], [39.4, 5.3]]) b.klocek(u, s, -.05, .12, .12, .89, OC); b.klocek(36.2, .3, .84, 6.53, .13, .12, OC); b.klocek(39.4, 2.87, .84, .13, 5, .12, OC);
    b.klocek(39.4, 1.7, -.05, .14, .14, 2.45, OC); b.belka([31.9, 1.7, 2.48], [39.6, 1.7, 2.48], .15, OC, .2);
    for (const [u, s] of [[34.1, .3], [36.4, .3], [38.6, .3], [39.4, 3.7]]) { b.walec(u, s, .96, .14, .16, k('#ecebe6'), 10, .27); b.kula(u, s, 1.17, .22, k('#4f7d3a'), 0, .6); for (let i = 0; i < 4; i++) b.klocek(u + .13 * Math.cos(i * 1.57), s + .13 * Math.sin(i * 1.57), 1.24 + .03 * (i % 2), .09, .09, .07, k('#d02a2f'), i * 25); }
    for (const [s0, s1] of [[5.62, 8.6], [8.64, 11.4]]) for (let i = 0; i < 4; i++) { const a = 32.45 + 2.4 * i, c = a + 2.36, dol = Math.min(b.grunt(a, s0), b.grunt(c, s1), b.grunt(c, s0)) - .3; b.klocek((a + c) / 2, (s0 + s1) / 2, dol, c - a, s1 - s0, -.06 - dol, BET); }
    { const PA = paski(), CM = k('#4a4f54'); b.klocek(34.6, 3.1, .72, 1.9, .95, .04, k('#e9e4e6')); for (const u of [33.8, 35.4]) for (const v of [2.75, 3.45]) b.klocek(u, v, 0, .045, .045, .72, CM); for (const v of [2.75, 3.45]) b.klocek(34.6, v, .64, 1.6, .03, .05, CM);
      for (const [u, s, q] of [[34, 2.05, 1], [35.2, 2.05, 1], [34.3, 4.15, -1]]) { b.klocek(u, s, .38, .5, .5, .09, PA); b.belka([u, s - q * .27, .46], [u, s - q * .52, 1.08], .48, PA, .07); for (const w of [-.27, .27]) { b.belka([u + w, s - q * .24, 0], [u + w, s - q * .54, 1.1], .035, CM); b.klocek(u + w, s + q * .24, 0, .035, .035, .6, CM); b.klocek(u + w, s, .6, .045, .56, .03, CM); } } }
    { const R = wiklina(), P = k('#77787c'); for (const [u, s, du, ds] of [[37.6, 4.75, 2, .75], [38.75, 3.4, .75, 1.6]]) { b.klocek(u, s, .02, du, ds, .32, R); b.klocek(u, s, .34, du - .1, ds - .1, .12, P); } b.klocek(37.6, 5.13, .34, 2, .14, .36, R); b.klocek(39.12, 3.4, .34, .14, 1.6, .36, R); b.klocek(36.67, 4.75, .34, .14, .72, .22, R); b.klocek(38.75, 2.67, .34, .72, .14, .22, R); b.klocek(37.2, 3.5, .02, 1.2, .65, .38, R); b.klocek(37.2, 3.5, .4, 1.24, .69, .02, k('#c5cfd0')); }
     
    const mu = [[235, 102.5], [246.5, 84.5], [252, 73.5], [254.5, 68.6]], ZIE = ['#4c7034', '#587c3a', '#426330'].map(k);
    for (let i = 0; i < 3; i++) {
      const [p, q] = [mu[i], mu[i + 1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(l / 1.1), kt = Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.296;
      for (let j = 0; j < n; j++) { const t = (j + .5) / n, x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, m = new Uklad(zb, {x, y, z: W(x, y), kat: kt}); m.klocek(0, 0, -.4, l / n, .3, 1, BET); const g = new T.BoxGeometry(l / n + .06, .75, 2.05, 1, 1, 2), a = g.attributes.position; for (let v = 0; v < a.count; v++) { const X = a.getX(v), Y = a.getY(v), Z = a.getZ(v), gx = j + (X > .3 ? 1 : X < -.3 ? 0 : .5), f = Math.sin(gx * 5.1 + Z * 3.3 + i) * .09; a.setXYZ(v, X, Y + Math.sign(Y) * f, Z + (Z > .9 ? f * 1.4 : 0)); } g.computeVertexNormals(); g.translate(0, 0, 1.2); m.dodaj(g, ZIE[(j * 7 + i) % 3]); }
    }
     
    { const q = b.xy(39.7, 9.1), s = new Uklad(zb, {x: q[0], y: q[1], z: D - .06, kat: -35.3, L: 2, S: 2}), m = deskiPoz('#5d4534', .04); s.sciana('A', {dol: -.4, gora: 1.7, mat: m, otwory: [{s: 1, sz: .9, d: 0, g: 1.55, co: 'drzwi', skrzydlo: '#6d5340', gl: .04}]}); s.sciana('B', {dol: -.4, gora: 1.7, mat: m}); for (const q of ['P', 'K']) s.sciana(q, {dol: -.4, gora: [[0, 1.7], [1, 2.1], [2, 1.7]], mat: m}); s.daszek(1.7, 2.1, .15, .12, .05, k('#3d3a3a'), k('#4a382c')); }
     
    { const s = new Uklad(zb, {x: 246, y: 90, z: W(250, 87.5) - .2, kat: -59.5, L: 10.4, S: 5.6}), m = mat('blachodachowka', '#b8503c'), d = mat('deski', '#8a5a3a'); for (const q of ['P', 'K']) s.sciana(q, {dol: -.5, gora: [[.05, .3], [2.8, 7], [5.55, .3]], mat: d, otwory: [{s: 2.8, sz: 1.5, d: .3, g: 2.3, co: 'okno', szpros: [1, 0]}, {s: 2.8, sz: 1.1, d: 3.5, g: 4.7, co: 'okno', szpros: [1, 0]}]}); s.dach2({zA: .3, zk: 7.1, ok: .3, szczyt: .5, gr: .15, m}); }
    zb.daleko = {uklad: {x: 216, y: 81.2, z: D, kat: -35.3}, surowe: 1.4, wnetrze: [[.3, 32.2, 4.8, 8, -.1, 2.4]], sciany: [sciana('A', .5, 0, LE, -.9, 2.3, {przod: .8, tyl: .35, azur: 1}), sciana('A', 4.7, .2, 32.4, -.2, 2.25, {przod: .5, tyl: .3}), polac(22.3, 29.7, .88, 2.8, 1.62, 4.5, {przod: .35, tyl: .3, gest: 1})]};
    w.push(zb);
  }

  {  
    const zb = new Zbior('plac zabaw i trawnik'), U = (x, y, kat = 0, o = {}) => new Uklad(zb, {x, y, z: W(x, y), kat, ...o}), DR = k('#8f5636'), GO = gont();
    {  
      const x = 237.6, y = 55.2, b = U(x, y, 55), P = 1.4, H = .92, HW = P + H, gr = (u, v) => b.grunt(u, v); for (const u of [-.86, .86]) for (const v of [-.86, .86]) b.klocek(u, v, Math.min(gr(u, v), 0) - .1, .1, .1, P + .1 - Math.min(gr(u, v), 0), DR);
      b.klocek(0, 0, P - .1, 1.84, 1.84, .1, DR); const o0 = b.xy(-.9, -.9), B = new Uklad(zb, {x: o0[0], y: o0[1], z: b.z, kat: 55, L: 1.8, S: 1.8});  
      B.sciana('K', {dol: P, gora: [[0, HW], [.9, HW + .5], [1.8, HW]], mat: RUDE}); B.sciana('A', {dl: 1.25, dol: P, gora: HW, mat: RUDE}); B.sciana('B', {od: .55, dl: 1.25, dol: P, gora: HW, mat: RUDE}); B.sciana('P', {dol: P, cof: .55, gora: [[0, HW], [.9, HW + .5], [1.8, HW]], mat: RUDE, otwory: [{s: .9, sz: .52, d: P + .01, g: HW + .1, co: 'nisza', wyp: k('#1d1512'), gl: .05}, ...[.32, 1.48].map(s => ({s, sz: .46, d: P + .42, g: HW - .06, co: 'nisza', wyp: k('#2b2320'), gl: .05}))]});
      B.daszek(HW, HW + .52, .16, .14, .05, GO, DR);
      { const sp = .52 / .9, l = Math.hypot(1, sp), n = 9, r = 2.08 / n / 2; for (const q of [0, 1]) for (let i = 0; i < n; i++) { const u = -.14 + r * (2 * i + 1), P = []; for (let j = 0; j <= 5; j++) { const a = j / 5 * Math.PI, d = (r * .95 * Math.sin(a)) / l, v = -.16 - d; P.push([u + r * Math.cos(a), q ? 1.8 - v : v, HW + v * sp + .045]); } B.wielokat(P, k('#4d4546')); } }  
      for (const v of [.05, 1.75]) B.klocek(1.75, v, P, .09, .09, H, DR); for (const v of [.6, 1.2]) B.klocek(1.78, v, P, .06, .06, H + .3, DR);
      for (const v0 of [.1, 1.25]) { for (let i = 0; i < 5; i++) B.klocek(1.78, v0 + i * .1, P, .03, .05, .5, DR); B.klocek(1.78, v0 + .2, P + .5, .06, .5, .06, DR); } for (const v of [.02, 1.78]) { for (let i = 0; i < 4; i++) B.klocek(1.32 + i * .11, v, P, .05, .03, .5, DR); B.klocek(1.5, v, P + .5, .5, .05, .06, DR); }
      for (const v of [-.86, .86]) for (const q of [-1, 1]) { b.belka([q * .8, v, P - .5], [q * .4, v, P - .08], .07, DR); b.belka([v, q * .8, P - .5], [v, q * .4, P - .08], .07, DR); }
       
      { const m = k('#a5d737'), m2 = k('#8dbd2b'), N = 9, v = -.45, f = t => [.92 + t * 2.3, P * (1 - t) ** 1.25 + .1 * Math.sin(t * 6.28) + (gr(3.2, v) + .16) * t]; for (let i = 0; i < N; i++) { const [u0, z0] = f(i / N), [u1, z1] = f((i + 1) / N); b.wielokat([[u0, v - .22, z0], [u1, v - .22, z1], [u1, v + .22, z1], [u0, v + .22, z0]], m); for (const q of [-1, 1]) { b.wielokat([[u0, v + q * .22, z0], [u1, v + q * .22, z1], [u1, v + q * .27, z1 + .17], [u0, v + q * .27, z0 + .17]], m2); b.wielokat([[u0, v + q * .27, z0 + .17], [u1, v + q * .27, z1 + .17], [u1, v + q * .32, z1 + .13], [u0, v + q * .32, z0 + .13]], m); } } b.klocek(2.95, v, gr(2.95, v) - .05, .1, .4, .2, m2); }
      for (const v of [.15, .65]) b.belka([.95, v, P], [1.75, v, gr(1.7, v)], .08, DR, .05); for (let i = 1; i < 6; i++) { const t = i / 6; b.klocek(.95 + .8 * t, .4, P + (gr(1.7, .4) - P) * t, .07, .5, .035, DR); }  
      { const z0 = gr(.2, 1.9); b.wielokat([[-.25, .95, P], [.55, .95, P], [.55, 1.75, z0], [-.25, 1.75, z0]], RUDE, p => [p[0], p[2]]); for (let i = 0; i < 6; i++) { const t = .15 + i * .14; b.kula(-.1 + (i * .37 % 1) * .5, .95 + .8 * t + .04, P + (z0 - P) * t + .04, .05, k(['#d23b3b', '#3f7fd0', '#e8c22f', '#59b04a'][i % 4]), 0); } }  
      for (const [u, v, du, dv] of [[0, -1.0, 2.06, .06], [0, 1.0, 2.06, .06], [-1, 0, .06, 1.94], [1, 0, .06, 1.94]]) b.klocek(u, v, -.25, du, dv, .43, DR); b.klocek(0, 0, -.25, 1.94, 1.94, .34, k('#cdb488'));
       
      const p = b.xy(-.92, 0), h = new Uklad(zb, {x: p[0], y: p[1], z: b.z, kat: 218}), zg = 2.12, e = 3.5; h.belka([0, 0, zg], [e + .15, 0, zg], .1, DR, .14); for (const q of [-1, 1]) h.belka([e, q * .05, zg + .05], [e + .1, q * .95, h.grunt(e, q * .95) - .05], .1, DR); h.belka([e + .06, -.55, 1], [e + .06, .55, 1], .08, DR);
      for (const [u, m] of [[2.4, k('#2c67cf')]]  ) { const z = h.grunt(u, 0) + .5; h.klocek(u, 0, z, .42, .16, .03, m); for (const q of [-.18, .18]) h.belka([u + q, 0, z + .02], [u + q, 0, zg - .05], .018, k('#dcdad0')); }
    }
    {  
      const b = U(237, 59), R = [[-.3, .86], [.15, .68], [.6, .54], [1.7, .48], [3.3, .46], [4.95, .44]], KP = ['#a09383', '#8c7f6e', '#ada291', '#82766a', '#b3a896', '#968876'].map(k), CI = k('#544b40'), A = [], N = 26;  
      for (let i = 0; i < N; i++) { const a = (i + (los() - .5) * .6) / N * 6.283; A.push([a, i % 9 === 4 ? CI : KP[los() * 6 | 0]]); if (i % 9 === 4) A.push([a + .05, KP[i % 6]]); } const M = A.length, q = (a, r, z) => r * (1 + .05 * Math.sin(a * 3 + 1) + .035 * Math.sin(a * 7 + z * .5) + .02 * Math.sin(z * 1.9 + a * 2)) + (r > .55 ? .5 * Math.max(0, Math.sin(a * 4)) * (r - .5) : 0), p = (i, [z, r]) => { const a = A[i % M][0], d = q(a, r, z); return [d * Math.cos(a) + z * .035 + .03 * Math.sin(z), d * Math.sin(a) - z * .012, z]; };
      for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < M; i++) b.wielokat([p(i, R[j]), p(i + 1, R[j]), p(i + 1, R[j + 1]), p(i, R[j + 1])], A[i][1]); b.wielokat(Array.from({length: M}, (_, i) => p(i, R[5])), k('#8b7f6d')); b.belka([.25, .4, 3.9], [.35, .7, 4.12], .08, KP[0]);
    }
    {  
      const b = U(234.3, 61, 35), h = [[-.4, .55], [-.4, .95], [-.2, 1.22], [.2, 1.22], [.4, .95], [.4, .55], [.25, .42], [-.25, .42]]; for (let i = 0; i < 8; i++) { const a = h[i], c = h[(i + 1) % 8]; b.wielokat([[-.65, ...a], [.65, ...a], [.65, ...c], [-.65, ...c]], k('#8a3a2c')); } for (const u of [-.65, .65]) b.wielokat(h.map(q => [u, ...q]), k('#7a3226')); for (const u of [-.5, .5]) for (const v of [-.24, .24]) b.belka([u, v, .5], [u * 1.15, v * 1.4, b.grunt(u, v) - .05], .04, k('#5f2c22')); b.belka([-.3, -.45, .95], [.3, -.45, .95], .03, CZ); b.klocek(0, 0, .8, 1.34, .84, .03, k('#6c2b20'));
      const q = U(233.5, 58.4, 40).xy(-.9, -.5), c = new Uklad(zb, {x: q[0], y: q[1], z: W(233.5, 58.4), kat: 40, L: 1.8, S: 1}), kk = KAM; c.uvk = 2.5; for (const s of ['A', 'P', 'K', 'B']) c.sciana(s, {dol: -.3, gora: .8, mat: kk, otwory: s === 'B' ? [{s: 1.15, sz: .9, d: .05, g: .6, typ: 'pelny', co: 'nisza', wyp: k('#1d1a18'), gl: .5}] : []}); c.klocek(.9, .5, .8, 1.9, 1.1, .08, KAM); c.klocek(.9, .55, .88, .9, .5, .03, k('#4a423c')); for (let i = 0; i < 9; i++) c.klocek(.05 + i * .213, i % 2 ? .08 : .93, .86, .19, .16, .06 + los() * .07, KAM, los() * 20 - 10);
    }
    for (const [x, y] of NAD ? [[190.6, 104.6]] : [[234.3, 62], [245.7, 45.5], [190.6, 104.6]]) {  
      const b = U(x, y), m = k('#698f72'); b.walec(0, 0, -.2, .04, 1.5, m, 7); b.walec(0, 0, 1.3, .03, 1.75, m, 6); b.walec(0, 0, 2.98, .075, .08, m, 7); b.kula(0, 0, 3.22, .19, k('#efeee6'), 2); }
    { const b = U(247, 57, 40), m = k('#6fa27e'); for (const u of [-1.1, 1.1]) for (const q of [-1, 1]) b.belka([u * .75, 0, 2.2], [u, q * .9, b.grunt(u, q * .9) - .05], .05, m); b.belka([-.85, 0, 2.2], [.85, 0, 2.2], .06, m); for (const u of [-1.05, 1.05]) b.belka([u, -.75, .35], [u, .75, .35], .04, m); }
    if (!NAD) {  
      const b = U(219, 62), N = 16, r = 1.85, z = .85, c = (i, R = r, n = N) => [R * Math.cos(i / n * 6.283), R * Math.sin(i / n * 6.283)], SIA = siatkaT(); b.walec(0, 0, z - .03, r - .3, .03, k('#1e1f22'), N);
      for (let i = 0; i < N; i++) { const p = c(i), q = c(i + 1), p1 = c(i, r - .3), q1 = c(i + 1, r - .3), s = c(i, r - .14), t = c(i + 1, r - .14); b.wielokat([[...p, z], [...q, z], [...q1, z], [...p1, z]], k('#2d3338')); b.belka([...p, z - .04], [...q, z - .04], .05, OC); b.belka([...s, 2.62], [...t, 2.62], .04, CZ); b.wielokat([[...s, z], [...t, z], [...t, 2.62], [...s, 2.62]], SIA, p => [Math.hypot(p[0] - s[0], p[1] - s[1]), p[2] - z]); }
      for (let i = 0; i < 6; i++) { const p = c(i, r, 6), q = c(i, r + .28, 6), s = c(i, r - .1, 6); b.belka([...p, b.grunt(...p) - .05], [...p, z], .05, OC); b.belka([...p, z], [...q, 1.7], .045, CZ); b.belka([...q, 1.7], [...s, 2.64], .045, CZ); }
    }
    if (!NAD) { const b = U(219, 48), K = ['#5d4a3a', '#6d5846', '#4e4136', '#786553'].map(k); for (let i = 0; i < 42; i++) { const a = los() * 6.283, r = 2.6 * Math.sqrt(los()), h = 1.4 * (1 - r / 3), x = r * Math.cos(a), y = r * Math.sin(a), d = los() * 6.283, l = .8 + los() * 1.1, z = b.grunt(x, y) + h * (.35 + .65 * los()); b.belka([x - l * Math.cos(d) / 1.5, y - l * Math.sin(d) / 1.5, z - .15], [x + l * Math.cos(d) / 1.5, y + l * Math.sin(d) / 1.5, z + .25 * los()], .06 + los() * .1, K[i % 4]); } }  
    if (!NAD) for (const [x, y, r] of [[230, 36, .95], [230.2, 33.6, .8], [228.4, 35.2, .9]]) new Uklad(zb, {x, y, z: Math.max(W(x, y), JEZIORO - .5)}).glaz(0, 0, .25, r, k(r > .9 ? '#a59b91' : '#9c8f88'), .75);
    {  
       
      const s0 = U(254, 54, 195), b = new Uklad(zb, {x: 254, y: 54, kat: 195, z: s0.z + Math.max(...[[1.2, -1.5], [1.2, 1.5], [-1.2, -1.5], [-1.2, 1.5]].map(p => s0.grunt(...p)), 0) - .08}), A = 1.9, H = 1.12, N = 32, q = (i, s = 1) => { const a = i / N * 6.283, c = Math.cos(a), d = Math.sin(a), e = .86; return [A * s * Math.sign(c) * Math.abs(c) ** e, H + .2 + H * s * Math.sign(d) * Math.abs(d) ** e]; }, m = deskiPoz('#a54b32', .05, .07), GD = mat('eternit', '#8b8d8f'), f = 1.0, e = f + .26, D1 = -1.25, KB = k('#7a3a27'), JS = k('#93452f');
      for (let i = 0; i < N; i++) { const p = q(i), r = q(i + 1), g = i < 14 && i > 0, P1 = q(i, .965), R1 = q(i + 1, .965); b.wielokat([[D1, ...p], [e, ...p], [e, ...r], [D1, ...r]], g ? GD : m, t => [t[0], g ? t[1] : t[2] * 1.2]); b.wielokat([[f, ...P1], [e, ...P1], [e, ...R1], [f, ...R1]], JS); b.wielokat([[e, ...p], [e, ...r], [e, ...R1], [e, ...P1]], KB); } for (const u of [f, D1 + .01]) b.wielokat(Array.from({length: N}, (_, i) => [u, ...q(i, .99)]), m, t => [t[1], t[2]]);
      const R = k('#b9674a'), sz = (P, mm, d) => b.wielokat(P.map(p => [f + d, ...p]), mm), pr = (y0, y1, z0, z1, d = .035, mm = R) => b.klocek(f + d / 2, (y0 + y1) / 2, z0, d, y1 - y0, z1 - z0, mm), d0 = -.98, d1 = -.18;  
      pr(d0, d1, .24, 2.06, .03, JS); pr(d0, d0 + .09, .2, 2.12, .06); pr(d1 - .09, d1, .2, 2.12, .06); pr(d0, d1, 2.03, 2.12, .065); pr(d0, d1, .2, .38, .05); sz([[d0 + .09, .38], [d1 - .09, .38], [d1 - .09, 2.03], [d0 + .09, 2.03]], SZK, .036); pr((d0 + d1) / 2 - .02, (d0 + d1) / 2 + .02, .38, 2.03, .055); for (let i = 1; i < 4; i++) pr(d0 + .09, d1 - .09, .38 + i * .41 - .02, .38 + i * .41 + .02, .058); pr(d1 - .06, d1 - .03, 1.05, 1.25, .1, CZ);
      pr(.08, .53, .24, 1.45, .025, k('#e4e3dd')); pr(.17, .45, .72, .95, .05, k('#3b3836')); pr(.17, .45, .32, .5, .05, k('#3b3836')); b.rura([f + .04, .4, 1.12], [f + .15, .4, 1.16], .085, k('#3f4042'), 8); b.rura([f + .15, .4, 1.1], [f + .15, .4, 2.78], .085, k('#b9bdbf'), 10); b.rura([f + .15, .4, 2.8], [f + .15, .4, 2.88], .13, k('#9a9ea0'), 10); pr(.33, .47, 1.85, 1.89, .15, CZ);
      { const c0 = .72, z0 = 1.4, wx = .92, wz = .58, L = [[c0, z0], [c0 + wx, z0]]; for (let i = 1; i < 6; i++) { const a = i / 6 * 1.5708; L.push([c0 + wx * Math.cos(a), z0 + wz * Math.sin(a)]); } L.push([c0, z0 + wz]); sz(L, SZK, .02); pr(c0 - .05, c0 + wx + .06, z0 - .05, z0 + .02, .05); pr(c0 - .05, c0 + .02, z0, z0 + wz + .05, .05); pr(c0 + .43, c0 + .47, z0, z0 + .5, .045); pr(c0, c0 + .78, z0 + .28, z0 + .32, .045); for (let i = 1; i < L.length - 1; i++) b.belka([f + .03, ...L[i]], [f + .03, ...L[i + 1]], .05, R); }
      for (let r = 0; r < 7; r++) { const z = .4 + r * .115, m0 = A * .955 * Math.sqrt(Math.max(0, 1 - ((z - H - .2) / H) ** 2)) ** .86, n = Math.max(1, Math.round((7 - r) * .6)); for (let i = 0; i < n; i++) b.belka([f + .02, m0 - .1 - i * .14, z], [e - .01 + los() * .05, m0 - .1 - i * .14, z], .1 + los() * .025, k(['#b9905f', '#c9a878', '#9b7550'][(r + i * 2) % 3]), .095); }
      for (const u of [-.8, .8]) b.klocek(u, 0, -.06, .16, 2.3, .34, KB); for (const u of [-.8, .8]) for (const v of [-.95, .95]) { const g = b.grunt(u, v); if (g < -.05) b.klocek(u, v, g - .2, .22, .22, .16 - g, BET); }
    }
    if (!NAD) { const S = Array.from({length: 6}, (_, i) => { const p = k => [1.95 * Math.cos(k * Math.PI / 3), 1.95 * Math.sin(k * Math.PI / 3)], a = p(i), b = p(i + 1); return {o: [...a, -.1], a: [b[0] - a[0], b[1] - a[1], 0], b: [0, 0, 2.85], przod: .45, tyl: .45, gest: 2.2, krata: '#24282c'}; }); zb.daleko = {uklad: {x: 219, y: 62, z: W(219, 62)}, sciany: S}; }  
    w.push(zb);
  }

  {  
    const zb = new Zbior('magazyn drewna i ruina'), kat = -45.95, b = new Uklad(zb, {x: 175.65, y: 124.3, z: W(186, 121) - .12, kat, L: 19.2, S: 9.9}), a0 = .6, a1 = 18.6, c0 = .4, c1 = 8.9, gr = .42, ZM = 5.7, SZ1 = 9.15, zr = s => s <= SZ1 ? 6.5 + .3 * s / SZ1 : 6.8 - (s - SZ1) * .98, ST = k('#74797d'), BLG = new T.MeshLambertMaterial({color: '#c3c6c3', side: T.FrontSide, name: 'blacha wierzch'}), BLD = new T.MeshLambertMaterial({color: '#959ba0', side: T.BackSide, name: 'blacha spod'}), WI = k('#a5a39b'), dol = -1.2, pe = b.L - a1;
     
    const lp = (st, P, m, cof) => b.lata(P, m, (s, z) => [st === 'P' ? b.L - cof : cof, s, z]);
    { const T1 = [[c0, 4.42], [2.9, 4.38], [3.9, 4.3], [4.6, 4.28], [4.85, 4.12], [5.1, 4.27], [6.4, 4.33], [7.6, 4.29], [c1, 4.34]], ZG = [[2.9, 4.38], [3.3, 4.47], [3.9, 4.48], [4.05, 4.62], [4.45, 4.72], [4.6, 4.86], [5.05, 4.92], [5.2, 5.08], [5.55, 5.2], [5.75, 5.42], [6.1, 5.5], [6.35, ZM]];  
      lp('P', [[c0, dol], [c1, dol], ...[...T1].reverse()], TS, pe); lp('P', [T1[0], T1[1], ...ZG.slice(1), [c0, ZM]], CEGB, pe); lp('P', [...T1.slice(1), [c1, ZM], ...[...ZG].reverse().slice(0, -1)], CEG, pe); }
    { const E = [[c0, 3.2], [2.4, 3.3], [2.5, 3.05], [5, 3.1], [5.1, 3.4], [c1, 3.5]]; lp('P', [[c0, dol], [c1, dol], ...[...E].reverse()], TS, pe + gr); lp('P', [...E, [c1, ZM], [c0, ZM]], CEW, pe + gr); }
    lp('K', [[c0, dol], [c1, dol], [c1, 3.4], [c0, 3.4]], CEG, a0); lp('K', [[c0, 3.4], [1.2, 3.4], [1.2, ZM], [c0, ZM]], CEG, a0); lp('K', [[1.2, 4.5], [c1, 5.4], [c1, ZM], [1.2, ZM]], CEG, a0); lp('K', [[1.2, 3.4], [c1, 3.4], [c1, 5.4], [1.2, 4.5]], CEGB, a0);
    { const E = [[c0, 3.9], [1.7, 3.8], [1.8, 3.55], [3.2, 3.62], [3.4, 3.85], [4.7, 3.8], [4.9, 3.45], [6.6, 3.55], [6.75, 3.35], [c1, 3.4]]; lp('K', [[c0, dol], [c1, dol], ...[...E].reverse()], TS, a0 + gr); lp('K', [...E, [c1, ZM], [c0, ZM]], CEW, a0 + gr); }  
     
    const Lw = a1 - a0, pol = Lw / 4, ot = []; for (const i of [4.3, 11.4]) for (const q of [-.8, .8]) ot.push({s: i + q, sz: 1.3, d: 4.25, g: 5.35, co: 'przelot', gl: gr}); const A = (o0, dl, d, g, m, cof = c0, O) => b.sciana('A', {od: a0 + o0, dl, dol: d, gora: g, mat: m, cof, otwory: O});
    A(0, Lw - 4.2, dol, 1.9, CEG); A(0, Lw - 4.2, 1.9, 4.1, CEGB); A(Lw - 4.2, 4.2, dol, 4.1, TS); A(0, Lw, 4.1, ZM, CEW, c0, ot);
    { const c = c0 + gr, na = (s, z) => [a0 + s, c, z], E = [[0, 3.7], [2.3, 3.75], [2.32, 2.2], [3.3, 2.05], [3.9, 2.35], [5.2, 2.2], [6.4, 2.3], [6.42, 3.6], [8, 3.7], [9.2, 3.55], [9.22, 3.3], [11.3, 3.4], [11.45, 3.65], [13.6, 3.6], [13.62, 3.85], [16.5, 3.75], [Lw, 3.8]]; b.lata([[0, dol], [Lw, dol], ...[...E].reverse()], TS, na); b.lata([...E, [Lw, 4.1], [0, 4.1]], CEW, na); }
    A(0, Lw, 4.1, ZM, CEW, c0 + gr, ot.map(o => ({...o, gl: .005}))); for (const i of [2.3, 6.4, 9.2, 13.6]) b.klocek(a0 + i, c0 + gr + .1, dol, .4, .2, ZM - dol, CEW);
     
    b.klocek((a0 + a1) / 2, c0 + gr / 2, ZM, Lw, gr + .04, .2, WI); for (const u of [a0 + gr / 2, a1 - gr / 2]) { b.klocek(u, (c0 + c1) / 2 + gr / 2, ZM, gr + .04, c1 - c0 - gr, .2, WI); const hp = u < 9 ? 3.6 : 4.34; b.klocek(u, c1 + .03, hp, gr + .1, .5, ZM + .22 - hp, CEG); b.klocek(u, c1 + .03, dol, gr + .1, .5, hp - dol, TS); }
     
    for (const [s0, s1] of [[0, SZ1], [SZ1, 10.45]]) { const h = .07, P = []; for (let u = 0; u < 19.19; u += .4) P.push([u, 0], [u + .15, 0], [u + .2, h], [u + .35, h]); P.push([19.2, 0]); for (let i = 0; i < P.length - 1; i++) { const [a, p] = P[i], [c, q] = P[i + 1]; for (const [m, d] of [[BLG, 0], [BLD, -.012]]) b.wielokat([[a, s0, zr(s0) + p + d], [c, s0, zr(s0) + q + d], [c, s1, zr(s1) + q + d], [a, s1, zr(s1) + p + d]], m); } }  
    for (const u of [-.02, 19.22]) for (const [s0, s1] of [[0, SZ1], [SZ1, 10.45]]) b.belka([u, s0, zr(s0) + .01], [u, s1, zr(s1) + .01], .13, k('#484c50'), .04);
     
    for (const u of [a0 + gr + .25, a0 + pol, a0 + 2 * pol, a0 + 3 * pol, a1 - gr - .25]) {
      const g = s => zr(s) - .2, d = s => zr(s) - .72, n = 7, s0 = c0 + .2, ds = (c1 - s0) / n; b.belka([u, s0, g(s0)], [u, SZ1, g(SZ1)], .09, ST); b.belka([u, SZ1, zr(SZ1) - .12], [u, 10.35, zr(10.35) - .12], .09, ST); b.belka([u, s0 + ds * .5, d(s0)], [u, c1, d(c1)], .07, ST);
      for (let i = 0; i < n; i++) { const p = s0 + i * ds; b.belka([u, p, g(p)], [u, p + ds / 2, d(p + ds / 2)], .045, ST); b.belka([u, p + ds / 2, d(p + ds / 2)], [u, p + ds, g(p + ds)], .045, ST); } b.belka([u, c1, 5.3], [u, 10.2, zr(10.2) - .14], .07, ST); b.klocek(u, c0 + .2, ZM + .15, .12, .12, .45, ST); b.klocek(u, c1 - .05, ZM + .1, .12, .12, .85, ST);
    }
    for (const u of [a0 + gr / 2, a1 - gr / 2]) for (const s of [c0 + .3, 4.9, c1 - .15]) { b.klocek(u, s, ZM + .18, .3, .34, .1, WI); b.klocek(u, s, ZM + .26, .1, .1, zr(s) - ZM - .3, ST); }  
    { const s = c1 - .1, zg = zr(s) - .22, zd = 5.95, n = 18, du = (Lw - .8) / n; b.belka([a0 + .4, s, zd], [a1 - .4, s, zd], .09, ST); b.belka([a0, s, zg], [a1, s, zg], .09, ST); for (let i = 0; i < n; i++) { const u = a0 + .4 + i * du; b.belka([u, s, zd], [u + du / 2, s, zg], .045, ST); b.belka([u + du / 2, s, zg], [u + du, s, zd], .045, ST); } }
    for (const s of [.1, 1.9, 3.6, 5.3, 7, 8.7, 9.7, 10.25]) { const z = zr(s) - (s > SZ1 ? .15 : .07); b.belka([.05, s, z], [19.15, s, z], .08, ST, .1); }  
    b.belka([.1, -.06, 6.42], [19.1, -.06, 6.42], .12, OC); b.rura([a0 + .1, -.02, 6.36], [a0 + .1, c0 - .07, 5.6], .06, k('#4a3228')); b.rura([a0 + .1, c0 - .07, 5.6], [a0 + .1, c0 - .07, -.2], .06, k('#4a3228'));
    {  
      const u = a1, s = c0 + (c1 - c0) * .5, OB = k('#c8552e'); b.klocek(u + .28, s, 3.0, .04, 1.05, .75, k('#e9e9e4')); b.klocek(u + .15, s, 3.2, .26, .08, .3, ST); okrag(14, (p, q, i) => { b.belka([u + .56 + .23 * Math.cos(p), s + .23 * Math.sin(p), 3.05], [u + .56 + .23 * Math.cos(q), s + .23 * Math.sin(q), 3.05], .025, OB); if (i % 2) b.belka([u + .56 + .23 * Math.cos(p), s + .23 * Math.sin(p), 3.05], [u + .56 + .13 * Math.cos(p + .3), s + .13 * Math.sin(p + .3), 2.65], .012, k('#dedede')); });
      b.belka([u, c1, 5], [u + .7, c1 + .5, 5.3], .05, ST); b.klocek(u + .8, c1 + .55, 5.2, .35, .3, .12, k('#55595c'), 35);
      const G = ['#8a4c44', '#96554b', '#7f453d', '#9a968c', '#8f8b82', '#a5a197'].map(k); let q = c0 + 2.2, i = 0; while (q < c1 - .1) { const d = .46 + los() * .14; b.klocek(u + .45 + los() * .08, q + d / 2, b.grunt(u + .4, q) - .1, .42, d - .03, .95 + los() * .15, G[i++ % 3 + (q > 5.3 && i !== 8 ? 3 : 0)]); q += d; }
    }
    {  
      const K = ['#bea078', '#a98a60', '#cdb18a', '#94734e', '#b89568'].map(k), SP = szczapy(), kopa = (cu, cs, ru, rs, h, n) => {  
        const g0 = b.grunt(cu, cs), Q = [[1, -.1], [.78, h * .42], [.42, h * .8], [.12, h * .97]], fa = a => 1 + .09 * Math.sin(a * 3 + cu) + .06 * Math.sin(a * 5 + cs), p = (a, [r, z]) => [cu + ru * r * fa(a) * Math.cos(a), cs + rs * r * fa(a) * Math.sin(a), g0 + z]; okrag(14, (a, c) => { const uv = t => { const w = Math.atan2(t[1] - cs, t[0] - cu), d = w - a; return [(a + d - Math.round(d / 6.2832) * 6.2832) * ru, t[2] * 1.4]; }; for (let j = 0; j < 3; j++) b.wielokat([p(a, Q[j]), p(c, Q[j]), p(c, Q[j + 1]), p(a, Q[j + 1])], SP, uv); b.wielokat([p(a, Q[3]), p(c, Q[3]), [cu, cs, g0 + h]], SP); });
        const prof = r => { for (let j = 0; j < 3; j++) if (r >= Q[j + 1][0]) return Q[j + 1][1] + (Q[j][1] - Q[j + 1][1]) * (r - Q[j + 1][0]) / (Q[j][0] - Q[j + 1][0]); return h * .98; }; for (let i = 0; i < n; i++) { const a = -.35 + los() * 3.84, r = .08 + .97 * Math.sqrt(los()), z = g0 + prof(Math.min(1, r)) + .045, t = a + 1.57 + (los() - .5) * 1.7, l = .22 + los() * .11, x = cu + ru * r * fa(a) * Math.cos(a), y = cs + rs * r * fa(a) * Math.sin(a), e = (los() - .5) * .16; b.belka([x - l * Math.cos(t), y - l * Math.sin(t), z - e], [x + l * Math.cos(t), y + l * Math.sin(t), z + e], .11 + los() * .06, K[i % 5], .045 + los() * .03); }
      }; for (const q of KOPY) kopa(...q);  
    }
    if (!KURNIK) {  
      const u0 = -3.6, u1 = -.2, s0 = 7.9, s1 = 10.9, z = s => 3.75 + (s - s0) * .1; for (const u of [u0 + .1, u1 - .1]) for (const s of [s0 + .1, s1 - .15]) b.klocek(u, s, b.grunt(u, s) - .2, .12, .12, z(s) - b.grunt(u, s) + .15, ST);
      for (let u = u0 - .2; u < u1 + .1; u += .3) for (const [p, h, q, e] of [[0, 0, .1, 0], [.1, 0, .15, .06], [.15, .06, .25, .06], [.25, .06, .3, 0]]) b.wielokat([[u + p, s0 - .2, z(s0) + h], [u + q, s0 - .2, z(s0) + e], [u + q, s1 + .25, z(s1) + e], [u + p, s1 + .25, z(s1) + h]], k('#8d9294')); for (const s of [s0 + .1, s1 - .15]) b.belka([u0, s, z(s) - .06], [u1, s, z(s) - .06], .1, ST);
      const g = b.grunt(-1.9, 9.4); b.klocek(-1.9, 9.3, g + 1.35, 2.5, 1.7, 1.35, k('#6e8295')); b.klocek(-1.9, 9.3, g + 2.7, 2.56, 1.76, .05, k('#8494a2')); b.klocek(-1.9, 9.3, g + 1.2, 2.7, 1.9, .14, ST); for (const u of [-3, -.8]) for (const s of [8.6, 10]) b.klocek(u, s, g - .1, .1, .1, 1.3, ST);
      for (const u of [-1.5, -.7]) { b.belka([u, 10.3, g + 1.3], [u, 11.8, g + .05], .05, OC, .14); b.belka([u, 10.3, g + 2.1], [u, 11.7, g + 1], .035, OC); b.belka([u, 11.7, g], [u, 11.7, g + 1], .035, OC); } for (let i = 1; i < 6; i++) b.klocek(-1.1, 10.3 + i * .25, g + 1.28 - i * .21, .8, .22, .03, OC);
    } {  
      b.belka([a0 + .2, c1 + .28, 4.3], [a0 + .2, 10.1, 4.45], .05, CZ); b.belka([a0 + .2, c1 + .28, 3.8], [a0 + .2, 9.7, 4.4], .035, CZ); b.walec(a0 + .2, 10.05, 3.95, .1, .3, k('#d9d4bf'), 6, .16); b.walec(a0 + .2, 10.05, 4.25, .2, .14, CZ, 6, .04);
    }
    if (!KURNIK) {  
      const p0 = b.xy(-12.4, .3), r = new Uklad(zb, {x: p0[0], y: p0[1], z: W(p0[0] + 3, p0[1]) - .05, kat, L: 12.95, S: 7.4}), G = .5, CC = mat('cegla', '#a06a4e'), TY = mat('tynk', '#c2b393');
       
      const mur = (st, kor, O, m, m2 = KAM) => {
        const n = kor.length, dl = kor[n - 1][0], f = r.rama(st), nn = r.norm(st), at = (s, d) => { const q = f(s); return [q[0] - nn[0] * d, q[1] - nn[1] * d]; }; r.sciana(st, {dl, dol: -.6, gora: kor, mat: m, otwory: O.map(o => ({gl: G, co: 'przelot', ...o}))}); r.sciana(st, {dl, dol: -.6, gora: kor, mat: m2, cof: G, otwory: O.map(o => ({...o, co: 'przelot', gl: .005}))});
        for (let i = 0; i < n - 1; i++) { const [a, z] = kor[i], [c, q] = kor[i + 1]; r.pl([[...at(a, 0), z], [...at(c, 0), q], [...at(c, G), q], [...at(a, G), z]], m2, p => [p[0] + p[2], p[1]]); } for (const [s, z] of {A: [kor[n - 1]], B: [kor[0]], K: []}[st]) r.pl([[...at(s, 0), -.6], [...at(s, G), -.6], [...at(s, G), z], [...at(s, 0), z]], m2); return at;
      };
      const osc = (at, s0, s1, d, g, kl) => { for (const s of [s0 - .16, s1 + .16]) { const p = at(s, .23); r.klocek(p[0], p[1], d, .32, .52, g - d, CC); } if (kl) { const p = at((s0 + s1) / 2, .23); r.klocek(p[0], p[1], g, s1 - s0 + .64, .52, .3, CC); } };
      const kr = (s, d, g, sz, np, nz, y) => { for (let i = 0; i <= np; i++) r.klocek(s - sz / 2 + sz * i / np, y, d, .025, .025, g - d, CZ); for (let i = 0; i <= nz; i++) r.klocek(s, y, d + (g - d) * i / nz - .012, sz, .025, .025, CZ); };
      let at = mur('A', [[0, 3.35], [.2, 3.6], [.42, 3.5], [.5, 2.75], [.62, 2.5], [.68, 1.35], [.95, .95], [1.18, 1.1], [1.2, 2.85], [1.5, 3.05], [1.52, 1], [2.5, .85], [3.5, 1.05], [3.52, 3.4], [4.6, 3.6], [5.6, 3.55], [6.3, 3.75], [7.4, 3.5], [8.6, 3.65], [9.6, 3.5], [10.6, 3.7], [11.6, 3.55], [12.9, 3.75]], [{s: 6.45, sz: .75, d: 1.3, g: 2.9}, {s: 9.8, sz: .75, d: 1.3, g: 2.9}], KAM);
      osc(at, 1.5, 3.5, .9, 3.05); osc(at, 6.075, 6.825, 1.3, 2.9, 1); osc(at, 9.425, 10.175, 1.3, 2.9, 1); for (let i = 0; i < 13; i++) r.klocek(.3 + (i % 3) * .07, .22, 1.2 + i * .19, .5 + (i % 2) * .16, .56, .17, i % 4 === 1 ? KAM : CC); r.klocek(9.8, .25, 1.3, .75, .3, 1.6, CC); r.klocek(6.45, .25, 1.3, .75, .3, .75, CC); kr(6.45, 2.05, 2.9, .75, 3, 3, .15);
      at = mur('B', [[0, 3.4], [1.6, 3.5], [3, 3.3], [4.4, 3.45], [6, 3.4], [7.4, 3.55], [8.6, 3.3], [9.3, 3.05], [9.4, 3.2], [10.2, 3.1], [11.2, 2.85], [11.3, 3.05], [12.3, 2.9], [12.95, 3.1]], [{s: 3.9, sz: 1, d: -.05, g: 2.1, co: 'drzwi', skrzydlo: '#5e4a38', gl: .2}, {s: 6.6, sz: .9, d: 1, g: 2.3}, {s: 11.15, sz: .8, d: 1, g: 2.35}], TY, CEW); kr(12.95 - 11.15, 1, 2.35, .8, 2, 3, 7.25); r.klocek(3.0, 6.75, 0, .45, .3, 2.75, CC);  
      kr(12.95 - 6.6, 1, 2.3, .9, 3, 5, 7.25); for (const [s, d, sz, h] of [[1.75, -.3, 2.7, 2.8], [5.28, -.3, 1.3, 2.85], [8.6, -.3, 2.5, 2.8], [12.2, -.3, 1.0, 2.6]]) { const p = at(s, -.03); r.klocek(p[0], p[1], d, sz, .06, h, KAM); }
      mur('K', [[0, 3.1], [1.1, 2.9], [1.2, 3.1], [2.6, 2.85], [3.4, 3], [4, 2.8], [5.2, 3.05], [6.4, 3.1], [7.4, 3.35]], [], KAM);
      const RK = ['#5a5246', '#665b4c', '#6f624f', '#6b5d54', '#80735f'].map(k); for (let i = 0; i < 18; i++) { const s = 3.9 + los() * 8.8; r.glaz(s, .02, r.grunt(s, -.05) + .15 + los() * .4, .24 + los() * .18, RK[i % 5]); } for (let i = 0; i < 11; i++) { const x = -.8 + los() * 2.4, y = -.7 + los() * 2; r.glaz(x, y, r.grunt(x, y) + .1, .15 + los() * .25, RK[i % 5]); }
      for (let i = 0; i < 40; i++) { const q = i < 28, x = q ? 2.6 + (los() - .5) * 2.6 : 1 + los() * 11, y = q ? -.3 + (los() - .5) * 1.6 : 1 + los() * 5, h = q ? .55 * Math.max(0, 1 - Math.hypot(x - 2.6, (y + .1) * 1.4) / 1.5) : .15; r.klocek(x, y, r.grunt(x, y) + h * los() - .02, .25, .12, .1, i % 4 ? CC : KAM, los() * 180); }
       
      const x0 = 2.2, x1 = 7.2, y0 = 7.5, y1 = 11, SW = k('#a89a86'); for (const [x, y] of [[x0, y0 + .3], [x0, y1], [(x0 + x1) / 2, y1], [x1, y1], [x1, y0 + .3]]) r.klocek(x, y, r.grunt(x, y) - .1, .12, .12, 2.3 - r.grunt(x, y), SW); for (const z of [.15, 1.2, 2.1]) { r.belka([x0, y1, z], [x1, y1, z], .06, SW); for (const x of [x0, x1]) r.belka([x, y0, z], [x, y1, z], .06, SW); }
      for (let i = 1; i < 12; i++) r.klocek(x0 + (x1 - x0) * i / 12, y1, .1, .01, .01, 2, OC); for (let i = 1; i < 8; i++) for (const x of [x0, x1]) r.klocek(x, y0 + 3.5 * i / 8, .1, .01, .01, 2, OC); r.wielokat([[x0 - .1, y0, 2.6], [x1 + .1, y0, 2.6], [x1 + .1, y0 + 1.7, 2.3], [x0 - .1, y0 + 1.7, 2.3]], k('#8f9493'));
    }
    zb.daleko = {uklad: {x: 175.65, y: 124.3, z: W(186, 121) - .12, kat}, surowe: 1.7, wnetrze: [], sciany: [polac(-.2, 19.4, -.6, zr(-.6) + .15, SZ1, zr(SZ1) + .15, {przod: .5, tyl: .7}), polac(-.2, 19.4, 10.4, zr(10.4) + .15, SZ1, zr(SZ1) + .15, {przod: .5, tyl: .5}), sciana('K', a0, c0, c1, dol, ZM, {przod: .5, tyl: .3}), sciana('P', a1, c0, c1, dol, ZM, {przod: .5, tyl: .3})]};
    w.push(zb);
  }

  {  
    const zb = new Zbior('budka i zbiorniki'), q0 = new Uklad(zb, {x: 240.7, y: 241.8, kat: 44}).xy(-1.8, -1.55), b = new Uklad(zb, {x: q0[0], y: q0[1], z: W(240.7, 241.8), kat: 44, L: 3.6, S: 3.1}), t = mat('tynk', '#c8c6be');
    b.sciana('A', {dol: -.5, gora: 3, mat: t, otwory: [{s: 2.6, sz: .85, d: 0, g: 2.05, co: 'drzwi', skrzydlo: '#7b7f82'}]}); b.sciana('B', {dol: -.5, gora: 3, mat: t}); b.sciana('K', {dol: -.5, gora: 3, mat: t, otwory: [{s: 1.55, sz: .8, d: .9, g: 2.4, co: 'okno', rama: '#f0f0ec', szpros: [0, 1]}]}); b.sciana('P', {dol: -.5, gora: 3, mat: t}); b.klocek(1.8, 1.55, 3, 3.9, 3.4, .2, k('#b5b3ab'));
    const wieza = (x, y, kat, r, dl, h, kol, nog) => {
      const c = new Uklad(zb, {x, y, z: W(x, y), kat}), m = k(kol), n = k(nog), a = dl * .36, g = r * .8; c.rura([-dl / 2, 0, h + r], [dl / 2, 0, h + r], r, m, 18); for (const q of [-1, 1]) { c.rura([q * dl / 2, 0, h + r], [q * (dl / 2 + .15), 0, h + r], r * .7, m, 18); c.rura([q * dl * .3, 0, h + r], [q * dl * .3 + .06, 0, h + r], r + .025, k('#3f4447'), 18); }
      for (const u of [-a, a]) { for (const v of [-g, g]) c.belka([u, v, -.15], [u, v, h + .25], .13, n); c.belka([u, -g, h], [u, g, h], .12, n); c.belka([u, -g, .4], [u, g, h - .2], .05, n); } for (const v of [-g, g]) { c.belka([-a, v, h], [a, v, h], .12, n); c.belka([-a, v, .4], [a, v, h - .2], .05, n); } c.rura([a + .1, 0, h + .1], [a + .1, 0, 1.2], .05, CZ);
    }; wieza(177.4, 168.2, -38, .85, 2.6, 3, '#3e78b4', '#d9b23c'); wieza(178.7, 170.9, -38, 1.05, 2.2, 4, '#3f8f4c', '#a8402f'); w.push(zb);
  }

  if (!NAD) {  
    const zb = new Zbior('pomost'), kat = Math.atan2(26.5 - 38, 250.5 - 248.5) * 57.296, b = new Uklad(zb, {x: 248.5, y: 38, z: JEZIORO, kat, L: 11.7, S: 3}), H = .55, L = 11.7, MI = [k('#78aa91'), k('#83b39b')], KRA = krata(), n = 8;
    b.klocek(L / 2, 0, -.5, L, 3, H + .46, k('#5f735f')); for (let i = 0; i < n; i++) for (const v of [-1, 1]) b.klocek((i + .5) * L / n, v * .74, H - .04, L / n - .04, 1.42, .05, i % 2 ? KRA : MI[(i >> 1) % 2]); b.klocek(L / 2, 0, H - .035, L, .05, .05, k('#45584a')); for (const v of [-1.5, 1.5]) b.klocek(L / 2, v, H - .06, L + .04, .07, .1, k('#5f8a70'));
    for (const v of [-1, 1]) for (const u of [1.6, 4.3, 7, 9.6]) { const g = new T.TorusGeometry(.27, .1, 4, 9); g.rotateX(Math.PI / 2); g.translate(u, v * 1.62, .22); b.dodaj(g, CZ); } for (const [u, v] of [[.4, 1.35], [.4, -1.35], [6.2, 1.35], [L - .4, -1.35]]) b.walec(u, v, H, .08, .45, k('#4f7d62'), 8);
    { const u = L - .7; b.klocek(u, -.5, H + .42, .34, 1.9, .06, k('#77664f')); for (const v of [-1.2, .2]) b.klocek(u, v, H, .26, .07, .42, k('#6b5a45')); b.klocek(u - .1, 1.05, H + .82, .6, 1, .05, k('#6d7f70')); for (const v of [.75, 1.35]) b.klocek(u - .1, v, H, .09, .09, .82, k('#4f8a68')); }
    {  
      const p = b.xy(0, 0), q = [248.2, 46.2], l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = new Uklad(zb, {x: p[0], y: p[1], z: JEZIORO, kat: Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.296}), z1 = Math.max(.35, d.grunt(l, 0) + .1), f = u => H - .03 + (z1 - H + .03) * u / l;
      for (let u = .12; u < l; u += .24) d.klocek(u, 0, f(u), .21, 1.2, .045, SZ); for (const v of [-.45, .45]) d.belka([0, v, f(0) - .06], [l, v, f(l) - .06], .08, SZ); for (let u = 1.2; u < l; u += 2) for (const v of [-.5, .5]) d.klocek(u, v, d.grunt(u, v) - .4, .1, .1, f(u) - d.grunt(u, v) + .4, SZ);
    }
    {  
      const q0 = b.xy(6.3, 3.1), c = new Uklad(zb, {x: q0[0], y: q0[1], z: JEZIORO, kat}), N = 10, hw = t => 1.12 * Math.sqrt(Math.max(.0001, 1 - Math.max(0, (t - .45) / .55) ** 2.2)), pt = i => { const t = i / N; return {u: -3 + 6 * t, v: hw(t), z: .72 + .28 * t * t, d: hw(t) * .72, dz: -.3 + .35 * t ** 4}; }, BI = k('#eceae6'), BOR = k('#a81c25'), SK = k('#b9784f'), sr = p => [p.u, p.v * .93, p.z * .45];
      for (let i = 0; i < N; i++) {
        const a = pt(i), e = pt(i + 1); for (const s of [-1, 1]) { const f = ([u, v, z]) => [u, v * s, z], pw = (P, m) => c.wielokat(P.map(f), m); pw([[a.u, a.d, a.dz], [e.u, e.d, e.dz], sr(e), sr(a)], BI); pw([sr(a), sr(e), [e.u, e.v, e.z], [a.u, a.v, a.z]], BOR); pw([[a.u, a.v, a.z], [e.u, e.v, e.z], [e.u, e.v * .8, e.z + .03], [a.u, a.v * .8, a.z + .03]], BI); if (i < 6) pw([[a.u, a.v * .8, a.z], [e.u, e.v * .8, e.z], [e.u, e.v * .8, .25], [a.u, a.v * .8, .25]], BI); }
        const g = i < 6 ? [.25, .25] : [a.z + .03, e.z + .03]; c.wielokat([[a.u, -a.v * .8, g[0]], [e.u, -e.v * .8, g[1]], [e.u, e.v * .8, g[1]], [a.u, a.v * .8, g[0]]], i < 6 ? k('#b08a62') : BI);
      }
      const a = pt(0); c.wielokat([[a.u, -a.d, a.dz], [a.u, a.d, a.dz], [a.u, a.v, a.z], [a.u, -a.v, a.z]], BI); c.klocek(-2.2, 0, .25, .7, 1.6, .42, SK); for (const v of [-.45, .45]) c.klocek(-.4, v, .25, .5, .5, .5, SK); c.wielokat([[.55, -.85, .85], [.55, .85, .85], [.2, .75, 1.3], [.2, -.75, 1.3]], SZK); for (const s of [-1, 1]) { c.belka([-.1, s * .95, .8], [-.8, s * .9, 2.05], .07, CZ); c.belka([-1.3, s * .95, .8], [-.8, s * .9, 2.05], .07, CZ); } c.klocek(-.75, 0, 2.03, 1.5, 1.8, .06, CZ);
    }
    w.push(zb);
  }

  if (!NAD) {  
    const zb = new Zbior('kladka i houseboat'), A = [29.6, 179.4], E = [6, 182], l = Math.hypot(E[0] - A[0], E[1] - A[1]), b = new Uklad(zb, {x: A[0], y: A[1], z: JEZIORO, kat: Math.atan2(E[1] - A[1], E[0] - A[0]) * 57.296}), H = .36, zp = Math.max(H, b.grunt(0, 0) + .08), f = u => u < 3 ? zp + (H - zp) * u / 3 : H;
    { const DK = tekst(2.352, 1, 256, 8, (g, w, h) => { const n = 16; for (let i = 0; i < n; i++) { g.fillStyle = ['#be5f4b', '#c76a54', '#b45744', '#c4644f'][(i * 7 + (i >> 2)) % 4]; g.fillRect(i * w / n, 0, w / n, h); g.fillStyle = '#4a221b'; g.fillRect(i * w / n, 0, 1.6, h); } });
      for (const [a, c] of [[0, 3], [3, l]]) for (const [v0, z0, v1, z1] of [[-.65, .04, .65, .04], [-.65, -.02, -.65, .04], [.65, .04, .65, -.02]]) b.wielokat([[a, v0, f(a) + z0], [c, v0, f(c) + z0], [c, v1, f(c) + z1], [a, v1, f(a) + z1]], DK); b.wielokat([[l, -.65, H - .02], [l, .65, H - .02], [l, .65, H + .04], [l, -.65, H + .04]], k('#b45744')); }
    for (const v of [-.6, .6]) { b.belka([0, v, f(0) - .08], [3, v, H - .08], .1, CZ, .16); b.klocek((3 + l) / 2, v, H - .3, l - 3, .1, .28, CZ); } for (let u = 4; u < l; u += 3) b.klocek(u, 0, -.25, 2.2, 1.08, .5, k('#1f2226'));
     
    const c = new Uklad(zb, {x: 5.4, y: 178.75, z: JEZIORO, kat: 173.7}), BI = k('#eeefec'), CR = mat('blacha', '#2a2c2f'), PO = mat('deski', '#b0905f'), OCY = k('#b4babc'), p = .62, h = 2.35, u0 = -4.9, u1 = 2.9, hv = 1.75;
    for (const v of [-1.35, 1.35]) { c.rura([-5.3, v, .08], [4.9, v, .08], .48, k('#1d2126'), 10); const g = new T.ConeGeometry(.48, .7, 10); g.rotateZ(-Math.PI / 2); g.translate(5.25, v, .08); c.dodaj(g, k('#1d2126')); }
    c.klocek(0, 0, p - .16, 11.1, 4.5, .1, OCY); c.klocek(0, 0, p - .06, 11, 4.4, .06, PO); c.klocek(0, 0, p + h, 10.6, 4.2, .06, k('#dfe1de')); c.klocek(.15, 0, p + h + .06, 10.5, 4.3, .26, BI); c.klocek(.15, 0, p + h + .32, 10.56, 4.36, .04, k('#c4c8c7')); for (const v of [-2.05, 2.05]) c.klocek(5.33, v, p + h + .02, .3, .34, .28, k('#b98a5e'));
     
    for (const v of [hv, -hv]) { const s = Math.sign(v), cz = (a, e, m) => c.pl([[a, v, p], [e, v, p], [e, v, p + h], [a, v, p + h]], m), rama = (a, e, n) => { cz(a, e, SZK); for (let i = 0; i <= n; i++) c.klocek(a + (e - a) * i / n, v + s * .02, p, .1, .06, h, BI); for (const [z, d] of [[p, .1], [p + h - .12, .12]]) c.klocek((a + e) / 2, v + s * .02, z, Math.abs(e - a), .05, d, BI); }; rama(u1, u1 - 3, 3); cz(u1 - 3, u1 - 3.4, CR); rama(u1 - 3.4, u1 - 4, 1); cz(u1 - 4, u1 - 5.7, CR); rama(u1 - 5.7, u1 - 6.8, 2); cz(u1 - 6.8, u0, CR); }
    c.pl([[u0, -hv, p], [u0, hv, p], [u0, hv, p + h], [u0, -hv, p + h]], CR); c.klocek(u0 - .03, 0, p, .05, .9, 2, BI); c.pl([[u1, -hv, p], [u1, hv, p], [u1, hv, p + h], [u1, -hv, p + h]], SZK); for (const v of [-hv, 0, hv]) c.klocek(u1 + .02, v, p, .1, .14, h, BI); for (const v of [-1.15, -.6]) c.klocek(u1 + .02, v, p, .07, .07, h, BI); c.klocek(u1 + .02, 0, p, .07, 3.5, .1, BI); c.klocek(u1 + .02, 0, p + h - .14, .07, 3.5, .14, BI); c.klocek(3.5, -1.4, p, .4, .4, 1.2, CZ); c.klocek(3.6, .1, p, .4, .5, .7, CZ);
    for (const v of [-2.1, 2.1]) c.belka([5.45, v, p], [5, v, p + h], .08, OCY);
    const rel = (P, z, H) => { for (let i = 0; i < P.length; i++) { c.klocek(...P[i], z, .05, .05, H, OCY); if (i) for (const [q, m, r] of [[H - .02, CZ, .035], [H * .55, OCY, .012]]) { const [a, e] = [P[i - 1], P[i]], mid = [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2, z + q - (q > H * .8 ? .1 : 0)]; c.belka([...a, z + q], mid, r, m); c.belka(mid, [...e, z + q], r, m); } } };
    rel([[3.2, -2.1], [5.4, -2.1], [5.4, -.7], [5.4, .7], [5.4, 2.1], [3.2, 2.1]], p, 1); rel([[-4.6, -1.8], [-2.4, -1.8], [-.2, -1.8], [2, -1.8], [2, 1.8], [-.2, 1.8], [-2.4, 1.8], [-4.6, 1.8], [-4.6, -1.8]], p + h + .34, 1); c.klocek(-5.3, 0, .1, .3, .4, 1, CZ); for (const q of [-.22, .22]) c.belka([3.9 + q, 2.02, p], [3.4 + q * .8, 1.98, p + h + .35], .035, OCY); for (let i = 1; i < 9; i++) c.klocek(3.9 - .5 * i / 9, 2.0, p + (h + .3) * i / 9, .42, .06, .03, OCY);
    w.push(zb);
  }
  return w.map(b => zLod(b.siatka(), {czesci: [{nazwa: b.nazwa, surowe: /budka/.test(b.nazwa) ? .55 : 1, ...b.daleko}]}));  
};
