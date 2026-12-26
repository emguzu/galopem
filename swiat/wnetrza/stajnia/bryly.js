 
import * as T from '../../../lib/three.module.js';
export const los = z => () => (z = Math.imul(z, 48271) % 2147483647, (z & 0x7fffffff) / 2147483647);
const PX = 256, ZP = 16;  
 
export const PASY = {cegla: 1.155, bruk: .875, deski: .5, sloma: .625, gladki: .12}, OD = {}; { let y = 0; for (const k in PASY) { OD[k] = y + ZP; y += Math.round(PASY[k] * PX) + 2 * ZP; } }
const rgb = (c, k = 1) => `rgb(${c.map(v => Math.round(Math.max(0, Math.min(255, v * k)))).join()})`;
export function tekstura() {
  const N = 1024, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = los(77); g.fillStyle = '#ccc'; g.fillRect(0, 0, N, N);
  const pas = (k, f) => { const h = Math.round(PASY[k] * PX), t = document.createElement('canvas'); t.width = N; t.height = h; f(t.getContext('2d'), N, h); g.save(); g.beginPath(); g.rect(0, OD[k] - ZP, N, h + 2 * ZP); g.clip(); for (const d of [-h, 0, h]) g.drawImage(t, 0, OD[k] + d); g.restore(); };
  const owin = (w, h, x, y, R, f) => { for (const a of [-w, 0, w]) for (const b of [-h, 0, h]) if (x + a > -R && x + a < w + R && y + b > -R && y + b < h + R) f(x + a, y + b); };
  const plamy = (q, w, h, n, r0, r1, K, al) => { for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, R = r0 + r() * (r1 - r0), e = .4 + r() * .5, o = r() * 3; q.fillStyle = K[r() * K.length | 0]; q.globalAlpha = al * (.4 + r() * .6); owin(w, h, x, y, R, (a, b) => { q.beginPath(); q.ellipse(a, b, R, R * e, o, 0, 7); q.fill(); }); } q.globalAlpha = 1; };
  pas('cegla', (q, w, h) => { q.fillStyle = rgb([222, 210, 184]); q.fillRect(0, 0, w, h); const bh = h / 15, W = [[250, 242, 222], [246, 236, 213], [253, 247, 232], [242, 231, 207]]; for (let j = 0; j < 15; j++) { const bw = w / (j % 2 ? 32 : 16), d = j % 2 ? bw / 2 : (j % 4 ? bw / 2 : 0), n = Math.round(w / bw); for (let i = 0; i < n; i++) { const rud = r() < .022, k = .96 + r() * .08, x = i * bw + d; for (const o of [0, -w]) { q.fillStyle = rud ? rgb([204, 142, 110], k) : rgb(W[r() * 4 | 0], k); q.fillRect(x + o + 1.5, j * bh + 1.5, bw - 3, bh - 3); q.fillStyle = 'rgba(120,90,80,.16)'; q.fillRect(x + o + 1.5, j * bh + bh - 4, bw - 3, 2.5); } } } plamy(q, w, h, 34, 30, 110, ['#fffaf0', '#e2cfa8', '#efe2ca'], .22); });
  pas('bruk', (q, w, h) => { q.fillStyle = '#8d7c70'; q.fillRect(0, 0, w, h); plamy(q, w, h, 60, 6, 30, ['#a08d78', '#7c6d68'], .4); const K = [[196, 180, 160], [180, 168, 158], [206, 186, 160], [188, 162, 144], [170, 166, 166]]; for (let j = 0; j < 7; j++) for (let i = 0; i < 30; i++) { const x = (i + .5 + (j % 2) * .5) * w / 30 + (r() - .5) * 5, y = (j + .5) * h / 7 + (r() - .5) * 4, c2 = K[r() * 5 | 0], k = .92 + r() * .16, a = 14 + r() * 3.4, b = 13 + r() * 2.5, o = (r() - .5) * .5; owin(w, h, x, y, 20, (X, Y) => { q.fillStyle = rgb(c2, k * .78); q.beginPath(); q.ellipse(X, Y + 1.5, a, b, o, 0, 7); q.fill(); q.fillStyle = rgb(c2, k); q.beginPath(); q.ellipse(X - .5, Y - 1, a - 1.5, b - 2, o, 0, 7); q.fill(); q.fillStyle = 'rgba(255,246,226,.22)'; q.beginPath(); q.ellipse(X - 3, Y - 4, a * .5, b * .35, o, 0, 7); q.fill(); }); } });
  pas('deski', (q, w, h) => { const n = 4, b = h / n; for (let i = 0; i < n; i++) { const k = .92 + r() * .14; q.fillStyle = rgb([226, 200, 164], k); q.fillRect(0, i * b, w, b); for (let j = 0; j < 26; j++) { q.fillStyle = r() < .5 ? 'rgba(120,78,50,.16)' : 'rgba(255,240,210,.2)'; const x = r() * w, d = 60 + r() * 260, y = i * b + 3 + r() * (b - 7); q.fillRect(x, y, d, 1.6); q.fillRect(x - w, y, d, 1.6); } for (let j = 0; j < 3; j++) { const x = 20 + r() * (w - 40), y = i * b + b * (.3 + r() * .4); q.fillStyle = 'rgba(110,66,42,.5)'; q.beginPath(); q.ellipse(x, y, 5, 3, 0, 0, 7); q.fill(); } q.fillStyle = 'rgba(84,54,44,.75)'; q.fillRect(0, i * b, w, 2.2); q.fillStyle = 'rgba(255,244,216,.35)'; q.fillRect(0, i * b + 2.4, w, 1.6); } });
  pas('sloma', (q, w, h) => { q.fillStyle = '#cfa24f'; q.fillRect(0, 0, w, h); const K = ['#f3d68a', '#e6bf66', '#b98a3e', '#fae7ad', '#d6ab54', '#a87a38']; q.lineCap = 'round'; for (let i = 0; i < 1500; i++) { const x = r() * w, y = r() * h, o = (r() - .5) * 1.5 + (r() < .2 ? 1.4 : 0), d = 10 + r() * 34; q.strokeStyle = K[r() * 6 | 0]; q.lineWidth = 1.2 + r() * 2.2; owin(w, h, x, y, 44, (X, Y) => { q.beginPath(); q.moveTo(X, Y); q.lineTo(X + Math.cos(o) * d, Y + Math.sin(o) * d); q.stroke(); }); } });
  pas('gladki', (q, w, h) => { q.fillStyle = '#f0ece6'; q.fillRect(0, 0, w, h); plamy(q, w, h, 40, 8, 40, ['#ffffff', '#e2dcd4'], .4); });
  const t = new T.CanvasTexture(c); t.wrapS = T.RepeatWrapping; t.wrapT = T.ClampToEdgeWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.flipY = false; return t;
}
const M4 = T.Matrix4, KOL = new Map(), barwa = c => { let q = KOL.get(c); if (!q) KOL.set(c, q = new T.Color(c)); return q; };
export class Bryly {
  constructor(swiatlo = () => 1) { Object.assign(this, {p: [], n: [], t: [], c: [], st: [new M4()], swiatlo, r: los(5), kol: []}); this._a = new T.Vector3(); this._n = new T.Vector3(); }
   
  w(x, y, z, k, f, {sk = 1, pu = 0, pv = 0} = {}) { const R = Math.PI / 180; this.st.push(this.st.at(-1).clone().multiply(new M4().makeTranslation(x, y, z)).multiply(new M4().makeRotationZ(k * R)).multiply(new M4().makeRotationY(pv * R)).multiply(new M4().makeRotationX(pu * R)).multiply(new M4().makeScale(sk, sk, sk))); f(this); this.st.pop(); return this; }
  pkt(p, n, u, v, k, ton) { const M = this.st.at(-1), a = this._a.set(...p).applyMatrix4(M), b = this._n.set(...n).transformDirection(M), s = this.swiatlo(a.x, a.y, a.z, b) * ton; this.p.push(a.x, a.z, -a.y); this.n.push(b.x, b.z, -b.y); this.t.push(u, v); this.c.push(k.r * s, k.g * s, k.b * s); }
   
  q(a, b, c, d, pas, kolor = '#fff', {l, h, ou, ov, N, ton = 1, obr} = {}) {
    const od = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); l ??= Math.max(od(a, b), od(c, d)); h ??= Math.max(od(a, d), od(b, c)); if (obr) return this.q(b, c, d, a, pas, kolor, {l: h, h: l, ou, ov, N: N && [N[1], N[2], N[3], N[0]], ton});
    const H = PASY[pas], hh = Math.min(h, H); ou ??= this.r() * 4; ov ??= this.r() * (H - hh); const k = barwa(kolor), x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; if (Math.hypot(...y) < 1e-6) { y[0] = c[0] - a[0]; y[1] = c[1] - a[1]; y[2] = c[2] - a[2]; } let n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]; const w = Math.hypot(...n) || 1; n = n.map(v => v / w); N ??= [n, n, n, n];
    const U0 = ou / 4, U1 = (ou + l) / 4, V = z => (OD[pas] + (H - z) * PX) / 1024, V0 = V(ov), V1 = V(ov + hh), R = [[a, N[0], U0, V0], [b, N[1], U1, V0], [c, N[2], U1, V1], [d, N[3], U0, V1]], zd = (i, j) => R[i][0].every((q, m) => Math.abs(q - R[j][0][m]) < 1e-6);
    if (!zd(0, 1) && !zd(1, 2)) for (const i of [0, 1, 2]) this.pkt(...R[i], k, ton); if (!zd(2, 3) && !zd(3, 0)) for (const i of [0, 2, 3]) this.pkt(...R[i], k, ton); return this;
  }
  tr(a, b, c, pas, kolor, o) { return this.q(a, b, c, c, pas, kolor, o); }
   
  kl(u0, u1, v0, v1, z0, z1, pas = 'deski', kolor, {bez = 'd', ton} = {}) {
    const f = (k, a, b, c, d) => { if (bez.includes(k)) return; const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), h = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]); this.q(a, b, c, d, pas, kolor, {ton, obr: h > l && pas !== 'cegla'}); };
    f('s', [u0, v0, z0], [u1, v0, z0], [u1, v0, z1], [u0, v0, z1]); f('n', [u1, v1, z0], [u0, v1, z0], [u0, v1, z1], [u1, v1, z1]); f('z', [u0, v1, z0], [u0, v0, z0], [u0, v0, z1], [u0, v1, z1]); f('w', [u1, v0, z0], [u1, v1, z0], [u1, v1, z1], [u1, v0, z1]); f('g', [u0, v0, z1], [u1, v0, z1], [u1, v1, z1], [u0, v1, z1]); f('d', [u0, v1, z0], [u1, v1, z0], [u1, v0, z0], [u0, v0, z0]); return this;
  }
   
  rura(P, r, n = 5, pas = 'gladki', kolor, {kon = false, ton} = {}) {
    const V = P.map(p => new T.Vector3(...p)), R = [], up = new T.Vector3(.13, .21, .97); let x0 = null; V.forEach((p, i) => { const d = (V[i + 1] || p).clone().sub(V[i - 1] || p).normalize(), x = x0 ? x0.clone().addScaledVector(d, -x0.dot(d)).normalize() : new T.Vector3().crossVectors(Math.abs(d.dot(up)) > .95 ? new T.Vector3(1, 0, 0) : up, d).normalize(), y = new T.Vector3().crossVectors(d, x); x0 = x; const q = Array.isArray(r) ? r[i] : r; R.push(Array.from({length: n + 1}, (_, j) => { const f = j / n * 6.2832, m = x.clone().multiplyScalar(Math.cos(f)).addScaledVector(y, Math.sin(f)); return [p.clone().addScaledVector(m, q).toArray(), m.toArray()]; })); });
    const sr = (Array.isArray(r) ? Math.max(...r) : r) * 6.28 / n; for (let i = 0; i < R.length - 1; i++) { const l = V[i].distanceTo(V[i + 1]); for (let j = 0; j < n; j++) { const a = R[i][j], b = R[i + 1][j], c = R[i + 1][j + 1], d = R[i][j + 1]; this.q(a[0], b[0], c[0], d[0], pas, kolor, {N: [a[1], b[1], c[1], d[1]], l, h: sr, ton}); } }
    if (kon) for (const [E, p] of [[R[0], P[0]], [R.at(-1), P.at(-1)]]) for (let j = 0; j < n; j++) this.tr(p, E[j][0], E[j + 1][0], pas, kolor, {ton}); return this;
  }
   
  walec(x, y, z, r, h, r2 = r, n = 8, pas = 'gladki', kolor, {g = '', wn = '#444', ton} = {}) {
    const k = (i, R, Z) => { const f = i / n * 6.2832; return [x + Math.cos(f) * R, y + Math.sin(f) * R, Z]; }, m = i => [Math.cos(i / n * 6.2832), Math.sin(i / n * 6.2832), 0], ob = 6.2832 * r / n; for (let i = 0; i < n; i++) { this.q(k(i, r, z), k(i + 1, r, z), k(i + 1, r2, z + h), k(i, r2, z + h), pas, kolor, {N: [m(i), m(i + 1), m(i + 1), m(i)], l: ob, h, ou: pas === 'gladki' ? undefined : i * ob, ton}); if (g.includes('g')) this.tr(k(i, r2, z + h), k(i + 1, r2, z + h), [x, y, z + h], pas, kolor, {ton}); if (g.includes('w')) this.tr(k(i, r2 * .93, z + h * .8), k(i + 1, r2 * .93, z + h * .8), [x, y, z + h * .8], pas, wn); } return this;
  }
  kula(x, y, z, a, b, c, nx = 7, ny = 5, pas = 'gladki', kolor, {od = 0, do: dd = Math.PI, ton} = {}) {
    const P = (i, j) => { const f = i / nx * 6.2832, t = od + (dd - od) * j / ny, n = [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)]; return [[x + n[0] * a, y + n[1] * b, z + n[2] * c], [n[0] / a, n[1] / b, n[2] / c].map((v, _, A) => v / Math.hypot(...A))]; }; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const A = P(i, j + 1), B = P(i + 1, j + 1), D2 = P(i + 1, j), E = P(i, j); this.q(A[0], B[0], D2[0], E[0], pas, kolor, {N: [A[1], B[1], D2[1], E[1]], l: a * 6.28 / nx, h: c * 3.14 / ny, ton}); } return this;
  }
  zderz(u0, v0, u1, v1, z1 = 1.2, typ = 'mebel', z0 = 0) { this.kol.push([Math.min(u0, u1), Math.min(v0, v1), Math.max(u0, u1), Math.max(v0, v1), z0, z1, typ]); return this; }
  geo() { const g = new T.BufferGeometry(), f = (k, a, n) => g.setAttribute(k, new T.Float32BufferAttribute(a, n)); f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.t, 2); f('color', this.c, 3); return g; }
  get trojkaty() { return this.p.length / 9; }
}
