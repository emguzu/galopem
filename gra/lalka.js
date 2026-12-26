 
import * as T from '../lib/three.module.js';
import * as S from '../swiat/styl.js';
const {sin, cos, PI, max, min, hypot, atan2, acos, abs, sqrt} = Math;
export const kl = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, gl = t => (t = kl(t, 0, 1), t * t * (3 - 2 * t));
 
export class Spr { constructor(k = 120, t = 14, w = 0) { Object.assign(this, {k, t, w, v: 0}); } krok(cel, dt) { for (let n = max(1, Math.ceil(dt / .009)), h = dt / n; n--;) { this.v += ((cel - this.w) * this.k - this.v * this.t) * h; this.w += this.v * h; } return this.w; } }
const C = new Map(), kol = c => { let q = C.get(c); if (!q) C.set(c, q = new T.Color(c)); return q; }, a3 = new T.Vector3(), b3 = new T.Vector3(), c3 = new T.Vector3(), Q1 = new T.Quaternion(), Q2 = new T.Quaternion(), DOL = new T.Vector3(0, -1, 0);

export class Lalka {
  constructor() { this.K = {}; this.L = []; this.p = []; this.c = []; this.si = []; this.sw = []; this.i = []; this.R = new Map(); }
   
  kosc(n, rodzic, x, y, z = 0) { const b = new T.Bone(); b.name = n; const r = rodzic ? this.R.get(rodzic) : [0, 0, 0]; b.position.set(x - r[0], y - r[1], z - r[2]); if (rodzic) this.K[rodzic].add(b); this.R.set(n, [x, y, z]); this.K[n] = b; b.nr = this.L.push(b) - 1; b.userData.p0 = b.position.clone(); return this; }
  pkt(x, y, z, k, W) { this.p.push(x, y, z); const q = kol(k); this.c.push(q.r, q.g, q.b); const w = [0, 0, 0, 0], s = [0, 0, 0, 0]; let su = 0; W.slice(0, 4).forEach(([n, v], i) => { s[i] = this.K[n].nr; w[i] = v; su += v; }); this.si.push(...s); this.sw.push(...w.map(v => v / su)); return this.p.length / 3 - 1; }
   
  rura(P, n = 10, {bok = [0, 0, 1], zam = [1, 1], kat0 = 0} = {}) {
    const od = []; P.forEach((r, i) => {
      const A = P[max(0, i - 1)].p, B = P[min(P.length - 1, i + 1)].p; a3.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]).normalize(); b3.set(...(r.bok || bok)); b3.addScaledVector(a3, -b3.dot(a3)).normalize(); c3.crossVectors(b3, a3).normalize(); const w = typeof r.w === 'string' ? [[r.w, 1]] : r.w, st = this.p.length / 3; od.push(st);
      for (let j = 0; j < n; j++) { const f = kat0 + j / n * 2 * PI, u = cos(f) * r.a, v = sin(f) * r.b; this.pkt(r.p[0] + b3.x * u + c3.x * v, r.p[1] + b3.y * u + c3.y * v, r.p[2] + b3.z * u + c3.z * v, typeof r.k === 'function' ? r.k(f, i) : r.k, w); }
    });
    for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < n; j++) { const a = od[i] + j, b = od[i] + (j + 1) % n, c = od[i + 1] + j, d = od[i + 1] + (j + 1) % n; this.i.push(a, c, b, b, c, d); }
    for (const [e, i, s] of [[0, 0, 1], [1, P.length - 1, 0]]) if (zam[e]) { const r = P[i], k = this.pkt(...r.p, typeof r.k === 'function' ? r.k(PI / 2, i) : r.k, typeof r.w === 'string' ? [[r.w, 1]] : r.w); for (let j = 0; j < n; j++) { const a = od[i] + j, b = od[i] + (j + 1) % n; s ? this.i.push(k, a, b) : this.i.push(k, b, a); } }
    return this;
  }
   
  kula(p, r, k, w, {nx = 10, ny = 7, obr = [0, 0, 0], f0 = 0, f1 = PI} = {}) { const q = Q1.setFromEuler(new T.Euler(...obr)).clone(), W = typeof w === 'string' ? [[w, 1]] : w, st = this.p.length / 3; if (typeof r === 'number') r = [r, r, r]; for (let j = 0; j <= ny; j++) { const f = f0 + (f1 - f0) * j / ny; for (let i = 0; i < nx; i++) { const t = i / nx * 2 * PI; a3.set(sin(f) * cos(t) * r[0], cos(f) * r[1], sin(f) * sin(t) * r[2]); const kk = typeof k === 'function' ? k(a3.x / r[0], a3.y / r[1], a3.z / r[2]) : k; a3.applyQuaternion(q); this.pkt(p[0] + a3.x, p[1] + a3.y, p[2] + a3.z, kk, W); } } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = st + j * nx + i, b = st + j * nx + (i + 1) % nx, c = a + nx, d = b + nx; this.i.push(a, b, c, b, d, c); } return this; }
   
  skrz(p, d, k, w, {obr = [0, 0, 0], zw = 1} = {}) { const [x, y, z] = d.map(v => v / 2); q4.setFromEuler(new T.Euler(...obr)); const W = typeof w === 'string' ? [[w, 1]] : w; const S8 = (sx, sy, sz) => { a3.set(sx * x * (sy > 0 ? zw : 1), sy * y, sz * z * (sy > 0 ? zw : 1)).applyQuaternion(q4); return [p[0] + a3.x, p[1] + a3.y, p[2] + a3.z]; }; for (const [a, b, c, e] of [[[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]], [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]]) { const v = [a, b, c, e].map(q => this.pkt(...S8(...q), k, W)); this.i.push(v[0], v[1], v[2], v[0], v[2], v[3]); } return this; }
   
  kolo(p, r, gr, w, {opona = '#2c2836', obrecz = '#d9d2c4', n = 18} = {}) { const st = this.p.length / 3, m = 6; for (let i = 0; i < n; i++) { const f = i / n * 2 * PI, kl2 = i % 2 ? 1 : .955; for (let j = 0; j < m; j++) { const g = j / m * 2 * PI, R = (r - gr + cos(g) * gr) * (cos(g) > .4 ? kl2 : 1); this.pkt(p[0] + cos(f) * R, p[1] + sin(f) * R, p[2] + sin(g) * gr, cos(g) < -.3 ? obrecz : opona, [[w, 1]]); } } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = st + i * m + j, b = st + ((i + 1) % n) * m + j, c = st + i * m + (j + 1) % m, d = st + ((i + 1) % n) * m + (j + 1) % m; this.i.push(a, b, c, b, d, c); } for (let i = 0; i < 6; i++) { const f = i / 6 * 2 * PI, x = cos(f), y = sin(f); this.rura([{p: [p[0], p[1], p[2]], a: .018, b: .018, k: obrecz, w}, {p: [p[0] + x * (r - gr * 1.8), p[1] + y * (r - gr * 1.8), p[2]], a: .012, b: .012, k: obrecz, w}], 4, {zam: [0, 0]}); } return this; }
  gotowe({kontur = .016, rim = .55, nazwa = 'lalka', skala = 1, przezr = 0} = {}) {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(this.si, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(this.sw, 4)); g.setIndex(this.i); g.computeVertexNormals();
    const m = przezr ? new T.MeshBasicMaterial({color: '#fff3cf', transparent: true, opacity: przezr, depthWrite: false}) : S.malowany({vertexColors: true, przestrzen: 'obiekt', rim, skala}), s = new T.SkinnedMesh(g, m); s.name = nazwa; s.userData.styl = false; s.frustumCulled = false; s.castShadow = !przezr; s.receiveShadow = !przezr;
    const kor = this.L.filter(b => !(b.parent && b.parent.isBone)); for (const b of kor) s.add(b); s.updateMatrixWorld(true); s.bind(new T.Skeleton(this.L)); if (kontur && !przezr) this.kontur = S.kontur(s, {grubosc: kontur}); this.siatka = s; this.p = this.c = this.si = this.sw = this.i = null; return s;
  }
  rot(n, x = 0, y = 0, z = 0) { this.K[n].rotation.set(x, y, z); }
}
const q4 = new T.Quaternion();
 
export function ik2(tx, ty, L1, L2, a0, b0, zgiecie) { let d = hypot(tx, ty); const m = L1 + L2 - .004; if (d > m) { tx *= m / d; ty *= m / d; d = m; } d = max(d, abs(L1 - L2) + .02); const f = atan2(ty, tx), g = acos(kl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)) * zgiecie, a = f + g, kx = cos(a) * L1, ky = sin(a) * L1, b = atan2(ty - ky, tx - kx), n = q => atan2(sin(q), cos(q)); return [n(a - a0), n(n(b - b0) - n(a - a0)), n(b - b0)]; }
 
const d1 = new T.Vector3(), d2 = new T.Vector3(), bg = new T.Vector3(), t3 = new T.Vector3();
export function ik3(gora, dol, L1, L2, cel, biegun, q = Q2) { t3.copy(cel).sub(gora.position); let d = t3.length(); d = kl(d, abs(L1 - L2) + .02, L1 + L2 - .003); t3.normalize(); bg.copy(biegun).addScaledVector(t3, -biegun.dot(t3)); if (bg.lengthSq() < 1e-6) bg.set(1, 0, 0); bg.normalize(); const x = (L1 * L1 + d * d - L2 * L2) / (2 * d), h = sqrt(max(0, L1 * L1 - x * x)); d1.copy(t3).multiplyScalar(x).addScaledVector(bg, h); d2.copy(t3).multiplyScalar(d).sub(d1).normalize(); d1.normalize(); gora.quaternion.setFromUnitVectors(DOL, d1); Q1.copy(gora.quaternion).invert(); d2.applyQuaternion(Q1); dol.quaternion.setFromUnitVectors(DOL, d2); return q.copy(gora.quaternion).multiply(dol.quaternion); }
 
export class Lancuch {
  constructor(L, {k = 60, t = 7, spoz = .75} = {}) { this.L = L; this.z = L.map((_, i) => new Spr(k * spoz ** i, t * spoz ** (i / 2))); this.y = L.map((_, i) => new Spr(k * spoz ** i, t * spoz ** (i / 2))); this.z0 = L.map(b => b.rotation.z); }
  krok(dt, unies, bok, t, fala = .1, czest = 7) { this.L.forEach((b, i) => { b.rotation.z = this.z0[i] + this.z[i].krok(unies * (i ? .55 : 1) + sin(t * czest - i * 1.1) * fala, dt); b.rotation.y = this.y[i].krok(bok * (i ? .7 : 1) + sin(t * czest * .73 - i * 1.3) * fala * .8, dt); }); }
}
