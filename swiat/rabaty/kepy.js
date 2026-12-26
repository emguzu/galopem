 
 
import * as T from '../../lib/three.module.js';
import {UV, losy, atlas} from './atlas.js';
const {PI, sin, cos, sqrt, max, min, abs} = Math, D = PI / 180;
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), gl = t => (t = max(0, min(1, t)), t * t * (3 - 2 * t));
const Y = V(0, 1, 0), razy = (c, m) => c.length ? c.map(q => q * m) : c * m;

export class Bud {
  constructor(z, srodek = '#d9a520') { atlas(); this.los = losy(z); this.P = []; this.N = []; this.U = []; this.C = []; this.K = []; this.S = []; this.X = []; this.I = []; this.sr = new T.Color(srodek); }
  w(p, n, u, v, c, k, x) {
    this.P.push(p.x, p.y, p.z); this.N.push(n.x, n.y, n.z); this.U.push(u, v); this.C.push(...(c.length ? c : [c, c, c])); this.K.push(...(k.length ? k : [k, k, k])); this.S.push(this.sr.r, this.sr.g, this.sr.b); this.X.push(...x);
    return this.P.length / 3 - 1;
  }
   
  karta(r, s, a, b, {t = 1, k = 1, n, w = .1, lis = 1, dol = 1, lus = this.los() < .5} = {}) {
    const [u0, v0, u1, v1] = UV[r], nn = n || V().crossVectors(a, b).normalize(), I = [];
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = s.clone().addScaledVector(a, i).addScaledVector(b, j); I.push(this.w(p, nn, (lus ? -i : i) < 0 ? u0 : u1, j < 0 ? v0 : v1, razy(t, j < 0 ? dol : 1), razy(k, j < 0 ? .5 + dol / 2 : 1), [typeof w === 'number' ? w * (j < 0 ? .6 : 1) : w(p), lis, 0, 0])); }
    this.I.push(I[0], I[1], I[2], I[0], I[2], I[3]); return this;
  }
   
  bil(r, p, rx, ry = rx, {t = 1, k = 1, w = .12, kat = 0, lus = this.los() < .5} = {}) {
    const cf = cos(kat), sf = sin(kat), [u0, v0, u1, v1] = UV[r], I = []; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) I.push(this.w(p, Y, (lus ? -i : i) < 0 ? u0 : u1, j < 0 ? v0 : v1, t, razy(k, j < 0 ? .74 : 1.02), [w, 2, i * rx * cf - j * ry * sf, i * rx * sf + j * ry * cf]));
    this.I.push(I[0], I[1], I[2], I[0], I[2], I[3]); return this;
  }
   
  kwiat(r, p, s, n, o = {}) {
    const q = n.clone().normalize(), a = V().crossVectors(abs(q.y) > .95 ? V(1, 0, 0) : Y, q).normalize(), b = V().crossVectors(q, a), f = this.los() * 6;
    return this.karta(r, p, a.clone().multiplyScalar(cos(f) * s).addScaledVector(b, sin(f) * s), b.clone().multiplyScalar(cos(f) * s).addScaledVector(a, -sin(f) * s), {n: q.clone().add(V(0, .5, 0)).normalize(), lis: 2, w: .16, ...o});
  }
   
  luk(r, {az = 0, x = 0, y = 0, z = 0, dl = .5, sz = .05, e0 = 75, e1 = -10, seg = 3, t = 1, k = 1, w = .22, dol = .5, ep = 1.2, lis = 2} = {}) {
    const [u0, v0, u1, v1] = UV[r], p = V(x, y, z), bok = V(-sin(az), 0, cos(az)), W = [];
    for (let i = 0; i <= seg; i++) {
      const f = i / seg, e = (e0 + (e1 - e0) * f ** ep) * D, n = V(-cos(az) * sin(e), cos(e), -sin(az) * sin(e)), q = dol + (1 - dol) * gl(f * 1.6);
      if (n.y < 0) n.negate(); n.add(V(cos(az) * .35, .5, sin(az) * .35)).normalize();
      for (const j of [-1, 1]) W.push(this.w(p.clone().addScaledVector(bok, j * sz), n, j < 0 ? u0 : u1, v0 + (v1 - v0) * f, razy(t, q), razy(k, q), [w * f * f, lis, 0, 0]));
      p.addScaledVector(V(cos(az) * cos(e), sin(e), sin(az) * cos(e)), dl / seg);
    }
    for (let i = 0; i < seg; i++) { const A = W[i * 2]; this.I.push(A, A + 1, A + 3, A, A + 3, A + 2); } return p;
  }
  lodyga(a, b, s = .008, t = .8) { const d = b.clone().sub(a), k = V(d.z + .01, 0, -d.x).normalize().multiplyScalar(s); return this.karta('wstega', a.clone().add(b).multiplyScalar(.5), k, d.multiplyScalar(.5), {t, lis: 2, n: V(.3, .8, .3).normalize(), dol: .5, w: .1}); }
   
  rdzen(R, H, {x = 0, z = 0, t = .34, m = 6, k = 2} = {}) {
    const [u0, v0, u1, v1] = UV.kora, W0 = this.P.length / 3;
    for (let i = 0; i <= k; i++) for (let j = 0; j <= m; j++) { const e = i / k * PI / 2, a = j / m * 2 * PI, q = 1 + .12 * sin(a * 3 + i); this.w(V(x + cos(a) * cos(e) * R * q, sin(e) * H - .04, z + sin(a) * cos(e) * R * q), V(cos(a) * cos(e), sin(e) + .3, sin(a) * cos(e)).normalize(), u0 + (u1 - u0) * abs(j / m * 2 - 1), v0 + (v1 - v0) * i / k, t * (.6 + .4 * i / k), 1, [.03 * i, 2, 0, 0]); }
    for (let i = 0; i < k; i++) for (let j = 0; j < m; j++) { const A = W0 + i * (m + 1) + j, B = A + m + 1; this.I.push(A, B, A + 1); if (i < k - 1) this.I.push(A + 1, B, B + 1); } return this;
  }
   
  kopula(n, R, H, f, {od = 0, plat = .14, x = 0, z = 0, dol = .06, faza = 1} = {}) {
    for (let i = 0; i < n; i++) { const u = (i + .5) / n, s = od + (1 - od) * u, a = i * 2.39996 + this.los() * .35, q = 1 + plat * (sin(a * 2 + faza) * .55 + sin(a * 3 + s * 4 + faza * 2) * .45), c = sqrt(max(0, 1 - s * s)); f(V(x + cos(a) * R * c * q, H * (dol + (1 - dol) * s) * (1 + (q - 1) * .7), z + sin(a) * R * c * q), V(cos(a) * c, s * R / H * .9 + .12, sin(a) * c).normalize(), s, i); } return this;
  }
   
  listowie(r, n, R, H, s, {t = 1, w = .12, roz = .7, ...o} = {}) {
    return this.kopula(n, R, H, (p, od, h) => {
      const L = this.los, nn = od.clone().add(V((L() - .5) * roz, (L() - .4) * roz, (L() - .5) * roz)).normalize(), a = V().crossVectors(Y, nn).normalize(), b = V().crossVectors(nn, a), f = (L() - .5) * 1.2, q = s * (.8 + L() * .4), ton = (.5 + .5 * gl(h * 1.5 + .1)) * (.86 + L() * .26) * t;
      this.karta(r, p, a.clone().multiplyScalar(cos(f) * q).addScaledVector(b, sin(f) * q), b.clone().multiplyScalar(cos(f) * q).addScaledVector(a, -sin(f) * q), {t: [ton * (.94 + L() * .14), ton, ton * .95], n: od.clone().multiplyScalar(1.1).add(nn.multiplyScalar(.5)).normalize(), w: w * (.3 + h), dol: .8});
    }, o);
  }
   
  tarcza(r, x, y, z, a, s, {poch = .5, od = 1, ...o} = {}) { const n = V(cos(a) * poch, 1, sin(a) * poch).normalize(), b = V(cos(a), -poch, sin(a)).normalize(); return this.karta(r, V(x, y, z), V().crossVectors(b, n).multiplyScalar(s), b.multiplyScalar(s * od), {n, lis: 2, w: .05, ...o}); }
   
  spirala(n, R, f) { for (let i = 0; i < n; i++) { const a = i * 2.39996, r = R * sqrt((i + .3) / n); f(cos(a) * r, sin(a) * r, a, i / n, this.los()); } return this; }
  wstegi(n, dl, sz, {e0 = 80, e1 = -25, R = .06, seg = 3, r = 'wstega', t = 1, dol = .45, ep = 1.2} = {}) { return this.spirala(n, R, (x, z, a, f, l) => this.luk(r, {az: a + l, x, z, dl: dl * (.72 + l * .5), sz, e0: e0 - f * 14 + l * 8, e1: e1 + (1 - f) * 40 + l * 20, seg, t: t * (.82 + l * .3), dol, ep})); }
   
  kamien(R, H, m, k, nier) {
    const [u0, v0, u1, v1] = UV.kamien, f = this.los() * 6, P = [];
    for (let i = 0; i <= k; i++) for (let j = 0; j < m; j++) { const e = i / k * PI * .5, a = (j + i * .35) / m * 2 * PI, g = 1 + nier * (sin(a * 2 + f) * .7 + sin(a * 3 + e * 3 + f * 2) * .6), c = i === k ? 0 : cos(e) ** .8; P.push(V(cos(a) * c * R * g * 1.15, i ? sin(e) * H * (.94 + g * .08) : -H * .35, sin(a) * c * R * g * .9)); }
    const tr = (a, b, c) => {
      const n = V().crossVectors(b.clone().sub(a), c.clone().sub(a)); if (n.lengthSq() < 1e-10) return; n.normalize(); if (n.dot(V(a.x + b.x + c.x, a.y + b.y + c.y, a.z + b.z + c.z)) < 0) { n.negate(); [b, c] = [c, b]; }
      const t = .82 + .3 * this.los(), mech = n.y > .75 && this.los() < .3 ? [.72, .86, .5] : [1, 1, 1];
      for (const p of [a, b, c]) this.I.push(this.w(p, n.clone().multiplyScalar(.75).add(p.clone().normalize().multiplyScalar(.45)).normalize(), u0 + (u1 - u0) * (p.x / R * .38 + .5 + p.y * .02), v0 + (v1 - v0) * (p.z / R * .38 + .5), mech.map(q => q * t * (p.y < 0 ? .55 : 1)), 1, [0, 0, 0, 0]));
    };
    for (let i = 0; i < k; i++) for (let j = 0; j < m; j++) { const a = P[i * m + j], b = P[i * m + (j + 1) % m], c = P[(i + 1) * m + j], d = P[(i + 1) * m + (j + 1) % m]; tr(a, b, c); if (i < k - 1) tr(b, d, c); } return this;
  }
   
  otoczak(R, H, m, k, nier) {
    const [u0, v0, u1, v1] = UV.kamien, f = this.los() * 6, W0 = this.P.length / 3;
    for (let i = 0; i <= k; i++) for (let j = 0; j < (i === k ? 1 : m); j++) { const e = -.5 + i / k * (PI / 2 + .5), a = (j + i * .5) / m * 2 * PI, g = 1 + nier * (sin(a * 2 + f) + .5 * sin(a * 3 + f * 2 + e * 2)), c = i === k ? 0 : cos(e), x = cos(a) * c * 1.2 * g, z = sin(a) * c * .85 * g, y = sin(e); this.w(V(x * R, y * H, z * R), V(x * .7, y + .15, z).normalize(), u0 + (u1 - u0) * (x * .38 + .5), v0 + (v1 - v0) * (z * .5 + .5), i ? .8 + .32 * i / k : .5, 1, [0, 0, 0, 0]); }
    for (let i = 0; i < k; i++) for (let j = 0; j < m; j++) { const A = W0 + i * m + j, B = W0 + i * m + (j + 1) % m; if (i === k - 1) this.I.push(A, W0 + k * m, B); else this.I.push(A, A + m, B, B, A + m, B + m); } return this;
  }
  geometria() {
    const g = new T.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new T.Float32BufferAttribute(a, k)); f('position', this.P, 3); f('normal', this.N, 3); f('uv', this.U, 2); f('ton', this.C, 3); f('kw', this.K, 3); f('sr', this.S, 3); f('cecha', this.X, 4); g.setIndex(this.I);
    let R = 0, y0 = 0, y1 = 0; for (let i = 0; i < this.P.length / 3; i++) { const r = abs(this.X[i * 4 + 2]), h = abs(this.X[i * 4 + 3]); R = max(R, Math.hypot(this.P[i * 3], this.P[i * 3 + 2]) + r); y0 = min(y0, this.P[i * 3 + 1] - h); y1 = max(y1, this.P[i * 3 + 1] + h); }
    Object.assign(g.userData, {tr: this.I.length / 3, R, y0: max(y0, -.08), y1}); return g;
  }
}
