
import * as T from '../lib/three.module.js';
import {mergeGeometries} from '../lib/BufferGeometryUtils.js';
export const OX = 205, OY = 195, swiat = (x, y, z = 0) => new T.Vector3(x - OX, z, -(y - OY));

const los = (() => { let s = 7; return () => (s = Math.imul(s, 48271) % 2147483647, (s & 0x7fffffff) / 2147483647); })();
const odc = (c, d) => { const q = new T.Color(c); const k = 1 + d; return `rgb(${[q.r, q.g, q.b].map(v => Math.round(Math.max(0, Math.min(1, T.ColorManagement.enabled ? Math.pow(v, 1 / 2.2) * k : v * k)) * 255)).join()})`; };
const RYS = {
  cegla: [2, 1.2, 512, 307, (g, w, h, k) => { g.fillStyle = odc(k, .22); g.fillRect(0, 0, w, h); const n = 16, bh = h / n, bw = w / 8; for (let j = 0; j < n; j++) for (let i = -1; i < 9; i++) { const d = (j % 2) * bw / 2; g.fillStyle = odc(k, (los() - .5) * .34 - (los() < .1 ? .18 : 0)); g.fillRect(i * bw + d + 1, j * bh + 1, bw - 2, bh - 2); } }],
  tynk: [3, 3, 256, 256, (g, w, h, k) => { g.fillStyle = odc(k, 0); g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = odc(k, (los() - .5) * .16); g.globalAlpha = .4; const r = 2 + los() * 14; g.fillRect(los() * w, los() * h, r, r * .7); } g.globalAlpha = 1; }],
  blachodachowka: [2.2, .7, 256, 82, (g, w, h, k) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, odc(k, -.28)); q.addColorStop(.2, odc(k, .05)); q.addColorStop(1, odc(k, .1)); g.fillStyle = q; g.fillRect(0, 0, w, h); for (let i = 0; i < 10; i++) { g.fillStyle = odc(k, -.22); g.fillRect(i * w / 10, 0, 4, h); g.fillStyle = odc(k, .22); g.fillRect(i * w / 10 + 9, 0, 5, h); } }],
  blacha: [1.2, 1.2, 128, 128, (g, w, h, k) => { g.fillStyle = odc(k, 0); g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { g.fillStyle = odc(k, -.2); g.fillRect(i * w / 6, 0, 3, h); g.fillStyle = odc(k, .15); g.fillRect(i * w / 6 + 5, 0, 4, h); } }],
  eternit: [1.2, 1.2, 256, 256, (g, w, h, k) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = odc(k, (los() - .5) * .22); g.fillRect(i * w / 4, j * h / 4, w / 4, h / 4); g.fillStyle = odc(k, -.35); g.fillRect(i * w / 4, j * h / 4, w / 4, 3); g.fillRect(i * w / 4 + (j % 2 ? w / 8 : 0), j * h / 4, 2, h / 4); } }],
  deski: [1.2, 2, 256, 256, (g, w, h, k) => { for (let i = 0; i < 8; i++) { g.fillStyle = odc(k, (los() - .5) * .3); g.fillRect(i * w / 8, 0, w / 8, h); g.fillStyle = odc(k, -.45); g.fillRect(i * w / 8, 0, 2, h); } }],
  bruk: [2, 2, 512, 512, (g, w, h, k) => { g.fillStyle = odc(k, -.4); g.fillRect(0, 0, w, h); for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) for (const dx of [0, w, -w]) { g.fillStyle = odc(['#9b8f84', '#a78678', '#8a8a88', k][(i * 7 + j * 5) % 4], (((i * 31 + j * 17) % 10) / 10 - .5) * .3); g.beginPath(); g.ellipse((i + .5 + (j % 2) * .5) * w / 12 + dx, (j + .5) * h / 12, w / 26, h / 28, ((i * j) % 7) * .3, 0, 7); g.fill(); } }],
  kamien: [2, 1, 256, 128, (g, w, h, k) => { g.fillStyle = odc(k, -.35); g.fillRect(0, 0, w, h); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { g.fillStyle = odc(k, (los() - .5) * .4); g.beginPath(); g.ellipse((i + .5 + (j % 2) * .4) * w / 6, (j + .5) * h / 3, w / 13, h / 7, 0, 0, 7); g.fill(); } }],
};
const MAT = new Map();
export function mat(rodzaj, kolor = '#cccccc', o = {}) {
  const key = rodzaj + kolor + JSON.stringify(o); if (MAT.has(key)) return MAT.get(key); let m;
  if (RYS[rodzaj]) { const [sw, sh, w, h, f] = RYS[rodzaj], c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h, kolor); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.repeat.set(1 / sw, 1 / sh); m = new T.MeshLambertMaterial({map: t, side: T.DoubleSide, ...o}); }
  else if (rodzaj === 'szklo') m = new T.MeshLambertMaterial({color: kolor, emissive: '#1a2a36', side: T.DoubleSide, ...o});
  else m = new T.MeshLambertMaterial({color: kolor, side: T.DoubleSide, ...o});
  m.name = rodzaj + kolor; MAT.set(key, m); return m;
}

export class Budynek {

  constructor({nazwa, x = 0, y = 0, kat = 0, z = 0, L = 10, S = 8}) { Object.assign(this, {nazwa, L, S}); this.w = new Map(); const a = kat * Math.PI / 180; this.M = new T.Matrix4().set(Math.cos(a), -Math.sin(a), 0, x - OX, 0, 0, 1, z, -Math.sin(a), -Math.cos(a), 0, y - OY, 0, 0, 0, 1); this.M.elements[14] = -(y - OY); }
  dodaj(g, m) { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); if (!g.attributes.normal) g.computeVertexNormals(); if (!this.w.has(m)) this.w.set(m, []); this.w.get(m).push(g); return this; }
  siatka() { const gr = new T.Group(); gr.name = this.nazwa; for (const [m, L] of this.w) { const g = mergeGeometries(L); g.applyMatrix4(this.M); const q = new T.Mesh(g, m); q.castShadow = q.receiveShadow = true; gr.add(q); } return gr; }

  klocek(cx, cy, z, dx, dy, dz, m, obrot = 0) { const g = new T.BoxGeometry(dx, dy, dz); uvBox(g, dx, dy, dz); g.rotateZ(obrot * Math.PI / 180); g.translate(cx, cy, z + dz / 2); return this.dodaj(g, m); }
  walec(cx, cy, z, r, h, m, n = 16, r2 = r) { const g = new T.CylinderGeometry(r2, r, h, n); g.rotateX(Math.PI / 2); g.translate(cx, cy, z + h / 2); return this.dodaj(g, m); }
  belka(a, b, gr, m, gr2 = gr) { const p = new T.Vector3(...a), q = new T.Vector3(...b), d = q.clone().sub(p), g = new T.BoxGeometry(gr, gr2, d.length()); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), d.clone().normalize())); g.translate(...p.add(q).multiplyScalar(.5).toArray()); return this.dodaj(g, m); }
  wielokat(P, m, uv) {
    const g = new T.BufferGeometry(), v = [], t = []; for (let i = 1; i < P.length - 1; i++) for (const p of [P[0], P[i], P[i + 1]]) { v.push(...p); t.push(...(uv ? uv(p) : [p[0], p[1]])); } g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(t, 2)); return this.dodaj(g, m); }

  rama(st, od = 0, cof = 0) { const {L, S} = this; return {A: s => [s + od, cof, 0], B: s => [L - s - od, S - cof, 0], P: s => [L - cof, s + od, 0], K: s => [cof, S - s - od, 0]}[st]; }
  norm(st) { return {A: [0, -1], B: [0, 1], P: [1, 0], K: [-1, 0]}[st]; }
  /* sciana(st, {dl, od, gora: h | [[s,z],...] obrys gorny od lewej do prawej, dol, mat, cof, otwory:[...]})
     otwor: {s: srodek od lewej, sz, d: dol, g: gora, typ:'luk'|'pelny'|'prost'|'okr', co:'okno'|'drzwi'|'brama'|'nisza'|'przelot'|'luksfery', rama:'#kolor', szkl:'#', szpros:[pion,poziom], gl: glebokosc, skrzydlo:'#kolor drzwi', nadproze: material, parapet: material} */
  sciana(st, o) {
    const dl = o.dl ?? (st === 'A' || st === 'B' ? this.L : this.S), f = this.rama(st, o.od || 0, o.cof || 0), [nx, ny] = this.norm(st), dol = o.dol || 0, gora = Array.isArray(o.gora) ? o.gora : [[0, o.gora], [dl, o.gora]];
    const sh = new T.Shape(); sh.moveTo(0, dol); sh.lineTo(dl, dol); for (const [s, z] of [...gora].reverse()) sh.lineTo(s, z); sh.closePath(); const na = (s, z, w = 0) => { const p = f(s); return [p[0] + nx * w, p[1] + ny * w, z]; };
    for (const q of o.otwory || []) { const K = obrysOtworu(q), h = new T.Path(); K.forEach(([a, b], i) => i ? h.lineTo(a, b) : h.moveTo(a, b)); h.closePath(); sh.holes.push(h); this.otwor(q, K, na, o.mat); }
    const g = new T.ShapeGeometry(sh), p = g.attributes.position, uv = new Float32Array(p.count * 2), n = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const s = p.getX(i), z = p.getY(i), q = na(s, z); uv[2 * i] = s; uv[2 * i + 1] = z; p.setXYZ(i, ...q); n[3 * i] = nx; n[3 * i + 1] = ny; } g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setAttribute('normal', new T.BufferAttribute(n, 3)); return this.dodaj(g, o.mat);
  }
  otwor(q, K, na, m) {
    const gl = q.gl ?? (q.co === 'nisza' ? .1 : .16), rm = mat('kolor', q.rama || '#e9e6df'), x0 = q.s - q.sz / 2, x1 = q.s + q.sz / 2;
    for (let i = 0; i < K.length; i++) { const a = K[i], b = K[(i + 1) % K.length]; this.wielokat([na(...a), na(...b), na(...b, -gl), na(...a, -gl)], m, p => [p[0] + p[1], p[2]]); }
    const tafla = (mm, w) => { const s = new T.Shape(K.map(p => new T.Vector2(...p))), g = new T.ShapeGeometry(s), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...na(p.getX(i), p.getY(i), w)); g.deleteAttribute('normal'); const uv = g.attributes.uv; this.dodaj(g, mm); };
    const lis = (a, b, c, d, w, mm = rm) => this.wielokat([na(a, b, w), na(c, b, w), na(c, d, w), na(a, d, w)], mm);
    if (q.co === 'nisza') { tafla(q.wyp || m, -gl); return; } if (q.co === 'przelot') return;
    if (q.co === 'drzwi' || q.co === 'brama') { tafla(mat('deski', q.skrzydlo || '#5a3d2b'), -gl); if (q.szyba) lis(x0 + .15, q.szyba[0], x1 - .15, q.szyba[1], -gl + .02, mat('szklo', '#33434d')); if (q.sz > 1.3) lis(q.s - .02, q.d, q.s + .02, q.g - .05, -gl + .03, mat('kolor', '#2a2420')); return; }
    tafla(mat('szklo', q.szkl || '#3d5566'), -gl); const r = q.gr ?? .07, w = -gl + .03;
    if (q.typ !== 'okr') { lis(x0, q.d, x0 + r, q.g - (q.typ === 'luk' ? q.strz ?? q.sz * .12 : 0), w); lis(x1 - r, q.d, x1, q.g - (q.typ === 'luk' ? q.strz ?? q.sz * .12 : 0), w); lis(x0, q.d, x1, q.d + r, w); lis(x0 + r, q.g - (q.typ === 'luk' ? q.strz ?? q.sz * .12 : 0) - r, x1 - r, q.g - (q.typ === 'luk' ? q.strz ?? q.sz * .12 : 0) + (q.typ === 'luk' ? .02 : 0), w); }
    const [pi, po] = q.szpros || [1, 1]; for (let i = 1; i <= pi; i++) { const s = x0 + q.sz * i / (pi + 1); lis(s - r * .45, q.d, s + r * .45, q.g - .03, w + .005); } for (let i = 1; i <= po; i++) { const z = q.d + (q.g - q.d) * i / (po + 1); lis(x0, z - r * .35, x1, z + r * .35, w + .005); }
    if (q.parapet !== 0) { const p = na(q.s, q.d - .06, .03), A = nyA(na); this.klocek(p[0], p[1], q.d - .08, A ? q.sz + .12 : .16, A ? .16 : q.sz + .12, .07, q.parapet || m); }
    if (q.nadproze) { const N = Math.max(3, Math.round(q.sz / .09)); for (let i = 0; i < N; i++) { const t = (i + .5) / N, s = x0 + q.sz * t, z = q.g + (q.typ === 'luk' ? -(q.strz ?? q.sz * .12) * (2 * t - 1) ** 2 : 0); lis(s - q.sz / N * .42, z + .02, s + q.sz / N * .42, z + .27, .025, q.nadproze); } }
  }

  pas(st, z, h, wys, m, {od = 0, dl} = {}) { const d = dl ?? (st === 'A' || st === 'B' ? this.L : this.S), f = this.rama(st, od), a = f(0), b = f(d), [nx, ny] = this.norm(st), A = ny !== 0; return this.klocek((a[0] + b[0]) / 2 + nx * wys / 2, (a[1] + b[1]) / 2 + ny * wys / 2, z, A ? d + wys * 2 : wys, A ? wys : d + wys * 2, h, m); }

  dach2({zA, zB = zA, zk, vk = this.S / 2, ok = .4, szczyt = .3, gr = .16, m, podb = mat('deski', '#6b4a34'), u0 = 0, u1 = this.L}) {
    const a = u0 - szczyt, b = u1 + szczyt, S = this.S, sA = (zk - zA) / vk, sB = (zk - zB) / (S - vk), kA = [-ok, zA - sA * ok], kB = [S + ok, zB - sB * ok];
    for (const [k, sp] of [[kA, sA], [kB, sB]]) { const l = Math.hypot(k[0] - vk, zk - k[1]), U = z0 => p => [p[0], Math.hypot(p[1] - k[0], p[2] - z0)]; this.wielokat([[a, k[0], k[1] + gr], [b, k[0], k[1] + gr], [b, vk, zk + gr], [a, vk, zk + gr]], m, U(k[1] + gr)); this.wielokat([[a, k[0], k[1]], [b, k[0], k[1]], [b, vk, zk], [a, vk, zk]], podb, p => [p[1], p[0]]); this.wielokat([[a, k[0], k[1]], [b, k[0], k[1]], [b, k[0], k[1] + gr], [a, k[0], k[1] + gr]], podb); for (const u of [a, b]) this.wielokat([[u, k[0], k[1]], [u, vk, zk], [u, vk, zk + gr], [u, k[0], k[1] + gr]], podb); }
    this.belka([a, vk, zk + gr + .03], [b, vk, zk + gr + .03], .22, m, .1); return this;
  }
  rynna(st, z, kol, {od = 0, dl, wys = .45, rury = []} = {}) { const d = dl ?? this.L, f = this.rama(st, od), [nx, ny] = this.norm(st), m = mat('kolor', kol), a = f(0), b = f(d); this.belka([a[0] + nx * wys, a[1] + ny * wys, z], [b[0] + nx * wys, b[1] + ny * wys, z], .13, m); for (const s of rury) { const p = f(s); this.belka([p[0] + nx * wys, p[1] + ny * wys, z], [p[0] + nx * .09, p[1] + ny * .09, z - .5], .09, m); this.belka([p[0] + nx * .09, p[1] + ny * .09, z - .5], [p[0] + nx * .09, p[1] + ny * .09, .15], .09, m); } return this; }
}
const nyA = na => { const a = na(0, 0), b = na(1, 0); return Math.abs(a[0] - b[0]) > .5; };
function uvBox(g, dx, dy, dz) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i); if (Math.abs(n.getZ(i)) > .5) u.setXY(i, X, Y); else if (Math.abs(n.getX(i)) > .5) u.setXY(i, Y, Z); else u.setXY(i, X, Z); } }
export function obrysOtworu(q) {
  const a = q.s - q.sz / 2, b = q.s + q.sz / 2, P = []; if (q.typ === 'okr') { const r = q.sz / 2, c = (q.d + q.g) / 2; for (let i = 0; i < 16; i++) P.push([q.s + r * Math.cos(i / 8 * Math.PI), c + r * Math.sin(i / 8 * Math.PI)]); return P; }
  P.push([a, q.d], [b, q.d]); if (q.typ === 'luk' || q.typ === 'pelny') { const h = q.typ === 'pelny' ? q.sz / 2 : q.strz ?? q.sz * .12; for (let i = 0; i <= 8; i++) { const t = 1 - i / 8, x = 2 * t - 1; P.push([a + q.sz * t, q.g - h + h * (q.typ === 'pelny' ? Math.sqrt(Math.max(0, 1 - x * x)) : 1 - x * x)]); } } else P.push([b, q.g], [a, q.g]); return P;
}
