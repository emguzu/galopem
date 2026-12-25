


import * as T from '../lib/three.module.js';
import * as S from '../swiat/styl.js';
const {sin, cos, PI, max, min, hypot, atan2, acos, abs, sqrt, exp} = Math;
export const kl = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, gl = t => (t = kl(t, 0, 1), t * t * (3 - 2 * t)), prz = (a, b, x) => gl((x - a) / (b - a)), frac = q => q - Math.floor(q);
export const losy = z => () => (z = Math.imul(z, 48271) % 2147483647, (z & 0x7fffffff) / 2147483647);
const KOL = new Map(); export const kolor = c => { if (Array.isArray(c)) return c; let q = KOL.get(c); if (!q) { const k = new T.Color(c); KOL.set(c, q = [k.r, k.g, k.b]); } return q; };
export const mieszK = (a, b, t) => { a = kolor(a); b = kolor(b); return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
export const ton = (c, m) => kolor(c).map(v => v * m);



export const kap = (a, b, ra, rb, kosc, {k = .06, sz = 1} = {}) => {
  const z0 = (a[2] + b[2]) / 2, A = [a[0], a[1], (a[2] - z0) / sz], B = [b[0], b[1], (b[2] - z0) / sz], d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], L = d[0] * d[0] + d[1] * d[1] + d[2] * d[2] || 1e-9, m = min(1, sz);
  return {kosc, k, f(x, y, z) { const px = x - A[0], py = y - A[1], pz = (z - z0) / sz - A[2], h = kl((px * d[0] + py * d[1] + pz * d[2]) / L, 0, 1); return (hypot(px - d[0] * h, py - d[1] * h, pz - d[2] * h) - mix(ra, rb, h)) * m; }};
};

export const el = (c, r, kosc, {k = .06, kat = 0} = {}) => { const s = sin(kat), o = cos(kat); return {kosc, k, f(x, y, z) { const X = x - c[0], Y = y - c[1], Z = z - c[2], u = X * o + Y * s, v = -X * s + Y * o, a = hypot(u / r[0], v / r[1], Z / r[2]), b = hypot(u / r[0] ** 2, v / r[1] ** 2, Z / r[2] ** 2); return b < 1e-6 ? -min(...r) : a * (a - 1) / b; }}; };

export const dol = p => ({...p, minus: true});
export const para = f => [f(-1), f(1)].flat();
export const pole = L => { const P = L.filter(p => !p.minus), M = L.filter(p => p.minus), F = (x, y, z) => { let d = 1e3; for (const p of P) { const e = p.f(x, y, z), h = max(p.k - abs(d - e), 0) / p.k; d = min(d, e) - h * h * p.k * .25; } for (const p of M) { const e = -p.f(x, y, z), h = max(p.k - abs(d - e), 0) / p.k; d = max(d, e) + h * h * p.k * .25; } return d; }; F.P = P; return F; };
const gradient = (F, x, y, z, e = .006) => { const a = F(x + e, y, z) - F(x - e, y, z), b = F(x, y + e, z) - F(x, y - e, z), c = F(x, y, z + e) - F(x, y, z - e), l = hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };

const wagiZ = (F, x, y, z, tau) => { const m = new Map(); let d0 = 1e3; const D = F.P.map(p => { const d = p.f(x, y, z); d0 = min(d0, d); return d; }); F.P.forEach((p, i) => { const w = exp(-(D[i] - d0) / tau); for (const [k, v] of typeof p.kosc === 'string' ? [[p.kosc, 1]] : p.kosc) m.set(k, max(m.get(k) || 0, w * v)); }); return [...m].sort((a, b) => b[1] - a[1]).slice(0, 4).filter(q => q[1] > .02); };

export function promien(F, s, d, dalej = 1.2) { let t = 0, e = F(...s); if (e > 0) return 0; const g = q => F(s[0] + d[0] * q, s[1] + d[1] * q, s[2] + d[2] * q); while (t < dalej) { const n = t + max(.006, -e * .8); const f = g(n); if (f > 0) { let a = t, b = n; for (let i = 0; i < 9; i++) { const c = (a + b) / 2; g(c) > 0 ? b = c : a = c; } return (a + b) / 2; } t = n; e = f; } return t; }
const a3 = new T.Vector3(), b3 = new T.Vector3(), c3 = new T.Vector3(), q0 = new T.Quaternion();
const W1 = w => typeof w === 'string' ? [[w, 1]] : w;


export const LOD_POSTACI = {drobne: 16, daleko: 24, tusz: 60};

export class Model {
  constructor() { this.K = {}; this.L = []; this.R = new Map(); this.p = []; this.n = []; this.c = []; this.m = []; this.u = []; this.si = []; this.sw = []; this.i = []; this.ik = []; this.tusz = true; this.fi = []; this.fk = []; this.wl = []; this.wst = 0; this.drobne = false; }
  
  kosc(n, rodzic, p) { const b = new T.Bone(); b.name = n; const r = rodzic ? this.R.get(rodzic) : [0, 0, 0]; b.position.set(p[0] - r[0], p[1] - r[1], (p[2] || 0) - r[2]); if (rodzic) this.K[rodzic].add(b); this.R.set(n, [p[0], p[1], p[2] || 0]); this.K[n] = b; b.userData.nr = this.L.push(b) - 1; b.userData.p0 = b.position.clone(); return this; }
  pkt(x, y, z, n, k, W, maska = 0, uv = [0, 0], wl) { this.p.push(x, y, z); wl ? this.wl.push(...wl) : this.wl.push(0, 0, 0); this.n.push(...n); this.c.push(...kolor(k)); this.m.push(maska); this.u.push(...uv); const w = [0, 0, 0, 0], s = [0, 0, 0, 0]; let su = 0; W = W1(W).slice(0, 4); W.forEach(([b, v], i) => { s[i] = this.K[b].userData.nr; w[i] = v; su += v; }); this.si.push(...s); this.sw.push(...w.map(v => v / su)); return this.p.length / 3 - 1; }
  
  tr(a, b, c) { this.i.push(a, b, c); this.fi.push(this.drobne); if (this.tusz) { this.ik.push(a, b, c); this.fk.push(this.drobne); } }
  siatkaPunktow(R, n, zamkniete) { for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < (zamkniete ? n : n - 1); j++) { const a = R[i] + j, b = R[i] + (j + 1) % n, c = R[i + 1] + j, d = R[i + 1] + (j + 1) % n; this.tr(a, c, b); this.tr(b, c, d); } }
  
  normalne(st, ist, ostre = 0) { const V = new Map(), k = i => `${Math.round(this.p[i * 3] * 4e3)},${Math.round(this.p[i * 3 + 1] * 4e3)},${Math.round(this.p[i * 3 + 2] * 4e3)}`; const P = i => a3.set(this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2]).clone(); for (let q = ist; q < this.i.length; q += 3) { const [a, b, c] = [this.i[q], this.i[q + 1], this.i[q + 2]], A = P(a), N = P(b).sub(A).cross(P(c).sub(A)); for (const v of [a, b, c]) { const z = k(v); if (!V.has(z)) V.set(z, new T.Vector3()); V.get(z).add(N); } } for (let i = st; i < this.p.length / 3; i++) { const v = V.get(k(i)); if (v) { v.lengthSq() > 0 && v.normalize(); this.n[i * 3] = v.x; this.n[i * 3 + 1] = v.y; this.n[i * 3 + 2] = v.z; } } return this; }
  



  loft(F, o) {
    const {srodki: C, n = 12, FN = F, kol, maska = 0, zam = [1, 1], ref = [0, 0, 1], osie = {}, gora = {}, kat, off = 0, brzeg = 0, tau = .045, uv, geo = false, W, dalej, eN} = o, st = this.p.length / 3, ist = this.i.length, R = [], ile = C.length, kol2 = typeof kol === 'function' ? kol : () => kol, msk = typeof maska === 'function' ? maska : () => maska;
    const pier = (i, od, doo, dod, mn) => { const c = C[i], A = C[max(0, i - 1)], B = C[min(ile - 1, i + 1)]; osie[i] ? a3.set(...osie[i]) : a3.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); a3.normalize(); b3.set(...ref); b3.addScaledVector(a3, -b3.dot(a3)).normalize(); c3.crossVectors(b3, a3).normalize(); const w = [b3.x, b3.y, b3.z], v0 = [c3.x, c3.y, c3.z], vg = gora[i]; R.push(this.p.length / 3);
      const m = kat ? n + 1 + (brzeg ? 2 : 0) : n; for (let j = 0; j < m; j++) { let q = j, br = mn; if (kat && brzeg) { if (j === 0) { q = 0; br = 0; } else if (j === m - 1) { q = n; br = 0; } else q = j - 1; } const f = kat ? mix(od, doo, q / n) : q / n * 2 * PI, v = vg && sin(f) > 0 ? v0.map((e, k) => mix(e, vg[k], min(1, sin(f) * 1.5))) : v0, d = [w[0] * cos(f) + v[0] * sin(f), w[1] * cos(f) + v[1] * sin(f), w[2] * cos(f) + v[2] * sin(f)], t0 = promien(F, c, d, dalej), of = typeof off === 'function' ? off(i, f) : off; let x = c[0] + d[0] * t0, y = c[1] + d[1] * t0, z = c[2] + d[2] * t0; const N = gradient(FN, x, y, z, eN), w8 = (typeof W === 'function' ? W(i) : W) || wagiZ(F, x, y, z, tau); const oo = of * br - (br ? 0 : .004); x += N[0] * oo; y += N[1] * oo; z += N[2] * oo; this.pkt(x, y, z, N, kol2(x, y, z, N, i, f), w8, msk(x, y, z), uv ? uv(x, y, z) : undefined); } return m; };
    const ka = i => typeof kat === 'function' ? kat(i) : kat || [0, 0]; let m; if (kat && brzeg) m = pier(0, ...ka(0), 0, 0); for (let i = 0; i < ile; i++) m = pier(i, ...ka(i), 0, 1); if (kat && brzeg) pier(ile - 1, ...ka(ile - 1), 0, 0); this.siatkaPunktow(R, m, !kat);
    if (!kat) for (const [e, i, s] of [[0, 0, -1], [1, ile - 1, 1]]) if (zam[e]) { const A = C[max(0, i - 1)], B = C[min(ile - 1, i + 1)]; osie[i] ? a3.set(...osie[i]) : a3.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); a3.normalize().multiplyScalar(s); const d = [a3.x, a3.y, a3.z], t = promien(F, C[i], d, .5), x = C[i][0] + d[0] * t, y = C[i][1] + d[1] * t, z = C[i][2] + d[2] * t, N = gradient(FN, x, y, z, eN), k = this.pkt(x, y, z, N, kol2(x, y, z, N, i, PI / 2), (typeof W === 'function' ? W(i) : W) || wagiZ(F, x, y, z, tau), msk(x, y, z), uv ? uv(x, y, z) : undefined), r = R[i]; for (let j = 0; j < n; j++) s < 0 ? this.tr(k, r + j, r + (j + 1) % n) : this.tr(k, r + (j + 1) % n, r + j); }
    if (geo) this.normalne(st, ist); return this;
  }
  
  rura(P, n = 8, {bok = [0, 0, 1], zam = [1, 1], kat0 = 0, maska = 0, n4 = 2} = {}) {
    const st = this.p.length / 3, ist = this.i.length, R = [], sg = v => (v < 0 ? -1 : 1) * abs(v) ** (2 / n4); P.forEach((r, i) => { const A = P[max(0, i - 1)].p, B = P[min(P.length - 1, i + 1)].p; r.os ? a3.set(...r.os) : a3.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); a3.normalize(); b3.set(...(r.bok || bok)); b3.addScaledVector(a3, -b3.dot(a3)).normalize(); c3.crossVectors(b3, a3).normalize(); R.push(this.p.length / 3);
      for (let j = 0; j < n; j++) { const f = kat0 + j / n * 2 * PI, u = sg(cos(f)) * r.a, v = sg(sin(f)) * r.b; this.pkt(r.p[0] + b3.x * u + c3.x * v, r.p[1] + b3.y * u + c3.y * v, r.p[2] + b3.z * u + c3.z * v, [0, 1, 0], typeof r.k === 'function' ? r.k(f, i) : r.k, r.w, r.m ?? maska); } }); this.siatkaPunktow(R, n, true);
    for (const [e, i, s] of [[0, 0, 1], [1, P.length - 1, 0]]) if (zam[e]) { const r = P[i], k = this.pkt(...r.p, [0, 1, 0], typeof r.k === 'function' ? r.k(PI / 2, i) : r.k, r.w, r.m ?? maska); for (let j = 0; j < n; j++) { const a = R[i] + j, b = R[i] + (j + 1) % n; s ? this.tr(k, a, b) : this.tr(k, b, a); } }
    return this.normalne(st, ist);
  }
  
  kula(p, r, k, w, {nx = 10, ny = 7, obr = [0, 0, 0], f0 = 0, f1 = PI, maska = 0} = {}) { if (typeof r === 'number') r = [r, r, r]; q0.setFromEuler(new T.Euler(...obr)); const R = []; for (let j = 0; j <= ny; j++) { const f = mix(f0, f1, j / ny); R.push(this.p.length / 3); for (let i = 0; i < nx; i++) { const t = i / nx * 2 * PI, u = [sin(f) * cos(t), cos(f), sin(f) * sin(t)], kk = typeof k === 'function' ? k(...u) : k; a3.set(u[0] * r[0], u[1] * r[1], u[2] * r[2]).applyQuaternion(q0); b3.set(u[0] / r[0], u[1] / r[1], u[2] / r[2]).normalize().applyQuaternion(q0); this.pkt(p[0] + a3.x, p[1] + a3.y, p[2] + a3.z, [b3.x, b3.y, b3.z], kk, w, maska); } } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = R[j] + i, b = R[j] + (i + 1) % nx, c = R[j + 1] + i, d = R[j + 1] + (i + 1) % nx; if (j > 0 || f0 > 0) this.tr(a, b, c); if (j < ny - 1 || f1 < PI) this.tr(b, d, c); } return this; }
  
  kreska(F, P, gr, k, {W, off = .003, tau = .03, maska = 0, pasm = 0} = {}) { const R = [], t0 = this.tusz, d0 = this.drobne; this.tusz = false; this.drobne = true; const Q = P.map(p => { let q = [...p]; for (let i = 0; i < 4; i++) { const N = gradient(F, ...q), d = F(...q); q = q.map((v, j) => v - N[j] * d); } return q; }); if (pasm) this.wst++; const zz = pasm ? pasm + .1 + frac(this.wst * .618) * .8 : 0; Q.forEach((q, i) => { const N = gradient(F, ...q), A = Q[max(0, i - 1)], B = Q[min(Q.length - 1, i + 1)]; a3.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]).normalize(); b3.set(...N).cross(a3).normalize(); const u = i / (Q.length - 1), g = typeof gr === 'function' ? gr(u) : gr, w = W || wagiZ(F, ...q, tau); R.push(this.p.length / 3); for (const s of [-1, 1]) this.pkt(q[0] + N[0] * off + b3.x * g * s / 2, q[1] + N[1] * off + b3.y * g * s / 2, q[2] + N[2] * off + b3.z * g * s / 2, N, k, w, maska, undefined, pasm && [pasm < 0 ? 0 : u, s, zz]); }); for (let i = 0; i < R.length - 1; i++) { const a = R[i], c = R[i + 1]; this.tr(a, c, a + 1); this.tr(a + 1, c, c + 1); } this.tusz = t0; this.drobne = d0; return this; }
  
  pukiel(P, {szer, gr, k0, k1, W, n = 5, plasko, maska = 0, kr = 1}) { const m = P.length - 1; return this.rura(P.map((p, i) => { const t = i / m; return {p, a: max(.002, szer(t)), b: max(.002, gr(t)), k: f => { const c = mieszK(k0, k1, t ** kr); return sin(f) > .3 ? c : c.map(v => v * .82); }, w: W(t), bok: plasko ? plasko(t, p) : undefined, m: maska}; }), n, {zam: [0, 0]}); }
  /** Wstega wlosow: plaska tasma wzdluz sciezki, a shader wycina z niej 'pasm' osobnych pasm o postrzepionych koncach, ze smugami i tuszem na brzegu (bez tekstury i bez konturu).
   *  szer(u) = szerokosc, bok = kierunek szerokosci (wektor | (u, p) => wektor), N = kierunek na zewnatrz, k0->k1 kolory, W(u) wagi, jedna = tylko strona zewnetrzna */
  wstega(P, {szer, k0, k1, W, bok = [0, 0, 1], N = [0, 1, 0], pasm = 4, kr = 1, jedna = false, u0 = 0, maska = 0}) {
    const m = P.length - 1, R = [], t0 = this.tusz, z = pasm + .1 + frac(++this.wst * .618) * .8; this.tusz = false; P.forEach((p, i) => { const u = i / m, A = P[max(0, i - 1)], B = P[min(m, i + 1)], n = typeof N === 'function' ? N(u, p) : N; a3.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]).normalize(); b3.set(...(typeof bok === 'function' ? bok(u, p) : bok)); b3.addScaledVector(a3, -b3.dot(a3)).normalize(); c3.crossVectors(a3, b3); if (c3.x * n[0] + c3.y * n[1] + c3.z * n[2] < 0) { b3.negate(); c3.negate(); } const g = szer(u) / 2, c = mieszK(k0, k1, u ** kr), w = W(u); R.push(this.p.length / 3);
      for (const s of [-1, 1]) { const x = [c3.x + b3.x * s * .45, c3.y + b3.y * s * .45, c3.z + b3.z * s * .45], l = hypot(...x); this.pkt(p[0] + b3.x * g * s, p[1] + b3.y * g * s, p[2] + b3.z * g * s, x.map(v => v / l), c, w, maska, undefined, [mix(u0, 1, u), s, z]); } });
    for (let i = 0; i < m; i++) { const a = R[i], c = R[i + 1]; this.tr(a, c, a + 1); this.tr(a + 1, c, c + 1); if (!jedna) { this.tr(a, a + 1, c); this.tr(a + 1, c + 1, c); } } this.tusz = t0; return this;
  }
  
  spodnica(RR, {pasm, kol, W, os, maska = 0}) { const n = RR[0].length, t0 = this.tusz, z = pasm + .1 + frac(++this.wst * .618) * .8, id = []; this.tusz = false; RR.forEach((L, r) => { id.push(this.p.length / 3); for (let j = 0; j <= n; j++) { const p = L[j % n], o = os(p), N = [p[0] - o[0], .25 * hypot(p[0] - o[0], p[2] - o[2]), p[2] - o[2]], l = hypot(...N) || 1; this.pkt(...p, N.map(v => v / l), kol(r, j % n), W(r, j % n), maska, undefined, [r / (RR.length - 1), j / n * 2 - 1, z]); } });
    for (let r = 0; r < RR.length - 1; r++) for (let j = 0; j < n; j++) { const a = id[r] + j, b = a + 1, c = id[r + 1] + j, d = c + 1; this.tr(a, b, c); this.tr(b, d, c); this.tr(a, c, b); this.tr(b, c, d); } this.tusz = t0; return this; }
  
  uprosc(cel, I) { const n = this.p.length / 3, P = this.p, N = this.n; let lo = .02, hi = .3, naj = I; if (I.length / 3 <= cel) return I; for (let it = 0; it < 7; it++) { const c = (lo + hi) / 2, K = new Map(), rep = new Int32Array(n).fill(-1); const od = new Float32Array(n); for (const v of I) { if (rep[v] >= 0) continue; const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], a = N[v * 3], b = N[v * 3 + 1], d = N[v * 3 + 2], A = abs(a), B = abs(b), D = abs(d), os = A > B && A > D ? (a > 0 ? 0 : 1) : B > D ? (b > 0 ? 2 : 3) : d > 0 ? 4 : 5, w = this.wl[v * 3 + 2], k = w ? `w${w}|${this.wl[v * 3 + 1]}|${Math.round(this.wl[v * 3] * .12 / c)}` : `${Math.floor(x / c)},${Math.floor(y / c)},${Math.floor(z / c + .5)},${os},${Math.round(this.c[v * 3] * 2.4)}${Math.round(this.c[v * 3 + 1] * 2.4)}${Math.round(this.c[v * 3 + 2] * 2.4)}${this.u[v * 2 + 1] < .9 ? 't' : ''}`, q = K.get(k); q === undefined ? (K.set(k, v), rep[v] = v) : rep[v] = q; } const W = new Set(), O = []; for (let i = 0; i < I.length; i += 3) { const a = rep[I[i]], b = rep[I[i + 1]], d = rep[I[i + 2]]; if (a === b || b === d || a === d) continue; const k = a < b && a < d ? `${a},${b},${d}` : b < d ? `${b},${d},${a}` : `${d},${a},${b}`; if (W.has(k)) continue; W.add(k); O.push(a, b, d); } O.length / 3 > cel ? lo = c : (hi = c, naj = O); } return naj; }
  
  plyta(O, g, k, w, {z = 0, faza = .01, gdzie = (...p) => p, kB} = {}) { const st = this.p.length / 3, ist = this.i.length, c = [0, 0]; for (const q of O) { c[0] += q[0] / O.length; c[1] += q[1] / O.length; } const n = O.length, w2 = O.map(([x, y]) => { const l = hypot(x - c[0], y - c[1]) || 1; return [x - (x - c[0]) / l * faza, y - (y - c[1]) / l * faza]; }), R = []; for (const [L, zz] of [[w2, g / 2], [O, g / 2 - faza], [O, -g / 2 + faza], [w2, -g / 2]]) { R.push(this.p.length / 3); for (const [x, y] of L) this.pkt(...gdzie(x, y, z + zz), [0, 0, 1], k, w); }
    const pas = (a, b) => { for (let j = 0; j < n; j++) { const e = (j + 1) % n; this.tr(a + j, b + j, a + e); this.tr(a + e, b + j, b + e); } }; for (let i = 0; i < 3; i++) pas(R[i], R[i + 1]); const F2 = T.ShapeUtils.triangulateShape(w2.map(q => new T.Vector2(...q)), []); for (const [a, b, d] of F2) { this.tr(R[0] + a, R[0] + b, R[0] + d); this.tr(R[3] + a, R[3] + d, R[3] + b); } return this.normalne(st, ist); }
  gotowe({nazwa, kontur = .015, rim = .5, skala = 1.6, plamy, jablka, bialy, mapa, przezr = 0, cien = true, siersc, daleko = 0, sylw = 0, fas = 1} = {}) {
    const g = new T.BufferGeometry(), F = (n, v, k) => g.setAttribute(n, new T.Float32BufferAttribute(v, k)); F('position', this.p, 3); F('normal', this.n, 3); F('color', this.c, 3); F('aMaska', this.m, 1); if (mapa) F('uv', this.u, 2); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(this.si, 4)); F('skinWeight', this.sw, 4); if (this.wst) F('aWlos', this.wl, 3); const dziel = (I, f) => { const a = [], b = []; f.forEach((d, i) => (d ? b : a).push(I[i * 3], I[i * 3 + 1], I[i * 3 + 2])); return [a.concat(b), a.length]; }, [iS, nS] = dziel(this.i, this.fi), [iK, nK] = dziel(this.ik, this.fk), iD = daleko ? this.uprosc(daleko, iS.slice(0, nS)) : [], nD0 = iS.length, zK = iK.length, bezW = iD.length ? iD.filter((_, i) => { const t = i - i % 3; return !this.wl[iD[t] * 3 + 2]; }) : []; g.setIndex(iS.concat(iD)); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.5;
    const m = przezr ? new T.MeshBasicMaterial({color: '#fff3cf', transparent: true, opacity: przezr, depthWrite: false}) : material({rim, skala, plamy, jablka, bialy, mapa, siersc, sylw, fas}), s = new T.SkinnedMesh(g, m); s.name = nazwa; s.userData.styl = false; s.castShadow = cien && !przezr; s.receiveShadow = !przezr; s.boundingSphere = g.boundingSphere; if (przezr) s.renderOrder = 2;
    for (const b of this.L) if (!(b.parent && b.parent.isBone)) s.add(b); s.updateMatrixWorld(true); this.szkielet = new T.Skeleton(this.L); s.bind(this.szkielet); this.trojkaty = this.i.length / 3;
    if (kontur && !przezr) { const q = S.kontur(s, {grubosc: kontur, przerwy: .02}), g2 = new T.BufferGeometry(); for (const a of ['position', 'normal', 'nKontur', 'skinIndex', 'skinWeight']) g2.setAttribute(a, g.attributes[a]); g2.setIndex(iK.concat(bezW)); g2.boundingSphere = g.boundingSphere; q.geometry = g2; q.boundingSphere = g.boundingSphere; this.kontur = q; q.onBeforeRender = (r, sc, k) => { const d = odl(k); d > LOD_POSTACI.tusz ? g2.setDrawRange(0, 0) : bezW.length && d > LOD_POSTACI.daleko ? g2.setDrawRange(zK, bezW.length) : g2.setDrawRange(0, d > LOD_POSTACI.drobne ? nK : zK); }; }
    const odl = k => { const a = k.matrixWorld.elements, b = s.matrixWorld.elements; return k.isPerspectiveCamera ? hypot(a[12] - b[12], a[13] - b[13], a[14] - b[14]) * Math.tan(k.fov * PI / 360) * 2.05 : 0; }; s.onBeforeRender = (r, sc, k) => { if (k.isPerspectiveCamera) s.userData.kam = k; const d = odl(k); iD.length && d > LOD_POSTACI.daleko ? g.setDrawRange(nD0, iD.length) : g.setDrawRange(0, d > LOD_POSTACI.drobne ? nS : nD0); }; if (iD.length) s.onBeforeShadow = () => g.setDrawRange(nD0, iD.length); this.trojkatySrednio = nS / 3; this.trojkatyDaleko = (iD.length || nS) / 3;
    this.siatka = s; this.p = this.n = this.c = this.m = this.u = this.si = this.sw = this.i = this.ik = this.fi = this.fk = this.wl = null; return s;
  }
  zniszcz() { this.siatka.geometry.dispose(); this.siatka.material.dispose(); if (this.kontur) { this.kontur.geometry.dispose(); this.kontur.material.dispose(); } this.szkielet.dispose(); }
}



export const FASETY = {gestosc: 1.5, moc: .8, pedzel: 1};

export function material({rim = .5, skala = 1.6, plamy = [], bialy = '#f3ead8', jablka, mapa, siersc = 0, sylw = 0, fas = 1} = {}) {
  const m = S.malowany({vertexColors: true, przestrzen: 'obiekt', rim, skala, ...(mapa ? {map: mapa} : {})}), stare = m.onBeforeCompile, N = plamy.length, d = m.defines; if (N) d.PLAMY = N; if (jablka) d.JABLKA = 1;
  const u = {uPlA: {value: plamy.map(p => new T.Vector4(p[0], p[1], p[2], p[6]))}, uPlB: {value: plamy.map(p => new T.Vector4(p[3], p[4], p[5], p[7] || 0))}, uBialy: {value: new T.Color(bialy)}, uJablka: {value: new T.Color(jablka?.kolor || '#fff')}, uJabP: {value: new T.Vector4(...(jablka?.gdzie || [0, 1, .6, .4]))}, uJabS: {value: jablka?.skala || 1}, uSylw: {value: sylw}, uFas: {value: new T.Vector3(FASETY.gestosc, FASETY.moc * fas, FASETY.pedzel * fas)}};
  m.userData.plamy = u;
  m.onBeforeCompile = (s, r) => { stare(s, r); Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aMaska; varying float vMaska; attribute vec3 aWlos; varying vec3 vWlos; varying vec3 vNs, vLs; uniform vec3 uSlonce; uniform vec4 uBohater;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMaska=aMaska; vWlos=aWlos;').replace('vec4 pSw=vec4(transformed,1.);', `vNs=normal; { vec3 sw=(modelMatrix*vec4(transformed,1.)).xyz, wi=normalize(cameraPosition-sw), li=normalize(mix(uSlonce,wi*.55+vec3(0.,.75,0.)+uSlonce*.35+vec3(uSlonce.z,0.,-uSlonce.x)*.45,uBohater.x)); mat3 mw=mat3(modelMatrix);
#ifdef USE_SKINNING
mw=mw*mat3(skinMatrix);
#endif
vLs=normalize(li*mw); }
vec4 pSw=vec4(transformed,1.);`);
    s.fragmentShader = s.fragmentShader.replace('void main(){', `varying float vMaska; varying vec3 vWlos, vNs, vLs; uniform vec3 uFas; uniform float uSylw; uniform vec3 uBialy, uJablka; uniform vec4 uJabP; uniform float uJabS;
#ifdef PLAMY
uniform vec4 uPlA[PLAMY], uPlB[PLAMY];
#endif
void main(){`).replace('#include <color_fragment>', `#include <color_fragment>
if(vWlos.z>.5){
  float wn=floor(vWlos.z), wr=fract(vWlos.z)*37., wu=vWlos.x, wx=(vWlos.y*.5+.5)*wn+(sin(wu*5.+wr)*.3+b.g*.5)*wu, id=floor(wx), wf=abs(fract(wx)-.5)*2., wh=fract(sin(id*12.99+wr*7.13)*4375.85), kon=(mix(.66,1.,wh)-wu)/.27, farba=step(vMaska,-.5); if(farba>.5) kon=min(kon,(wu-.3*fract(wh*7.3))/.2);
  if(kon<wf) discard; float px=fwidth(wx)*2.+1e-4, pu=px+fwidth(wu)/.27, bl=smoothstep(1.4,.5,px), lin=smoothstep(1.-px*1.1,1.-px*.2,wf)*step(.35,wh)*bl, brz=(1.-smoothstep(.9,1.9,(kon-wf)/pu))*bl;
  brz=max(brz,(1.-smoothstep(.9,1.8,(1.-abs(vWlos.y))/fwidth(vWlos.y)))*smoothstep(.06,.2,wu)*bl);
  float fut=step(.5,vMaska), sm=mix(mix(.74,1.24,wh),1.,farba)*(1.+.22*sin(wx*19.+wr+wu*3.)*smoothstep(.35,.12,px))*mix(.82,1.,smoothstep(0.,.18,wu));
  sm=mix(sm,.9+.2*wh,fut); diffuseColor.rgb*=sm*(1.+.45*(1.-fut)*step(.4,wh)*smoothstep(.16,.0,abs(wu-.36-.12*wh+b.g*.2)))*(1.-.5*lin*(1.-farba)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.016,.022),brz*mix(.8,.45,fut)*(1.-farba)); }
#if defined(PLAMY) || defined(JABLKA)
if(vMaska>.01){ vec3 ps=vPed/PED_OBIEKT;
#ifdef JABLKA
{ vec2 q=ps.xy*uJabS*13.+b.rg*.25, c=floor(q); float pl=0.; for(int i=-1;i<2;i++) for(int j=-1;j<2;j++){ vec2 e=c+vec2(i,j), h=fract(sin(vec2(dot(e,vec2(127.1,311.7)),dot(e,vec2(269.5,183.3))))*43758.5); float l=length((e+.22+h*.56-q)*vec2(1.,1.15)), w=.24+.2*h.x*h.y+.08*h.y; pl=max(pl,smoothstep(w+.09,w-.09,l)); }
  float gd=1.-smoothstep(.45,1.,length((ps.xy-uJabP.xy)/uJabP.zw)); diffuseColor.rgb=mix(diffuseColor.rgb,uJablka,pl*gd*.8*vMaska); }
#endif
#ifdef PLAMY
{ float pd=9., nz=b.r*.6+b.g*.5+b.b*.5; for(int i=0;i<PLAMY;i++){ vec3 A=uPlA[i].xyz, D=uPlB[i].xyz-A, p2=ps; float st=uPlB[i].w; if(st==0.){ p2.z=abs(p2.z); } vec3 w=p2-A; float h=clamp(dot(w,D)/max(dot(D,D),1e-5),0.,1.), r=uPlA[i].w; pd=min(pd,length(w-D*h)-r+nz*min(.045,r*.34)); }
  diffuseColor.rgb=mix(uBialy,diffuseColor.rgb,smoothstep(-.004,.006,pd)*vMaska+(1.-vMaska)); }
#endif
}
#endif
float fKr=0.; vec3 fQ=vec3(0.); {
  vec3 n0=normalize(vNs), q=(n0+(b.rgb*.5+b.gbr*.3)*.2)*uFas.x, f=fract(q+.5), e=min(f,1.-f)/(fwidth(n0)*uFas.x+1e-4); fQ=normalize(floor(q+.5)+1e-3)-n0;
  float bez=step(vWlos.z,.5); fQ*=bez; fKr=bez*(1.-smoothstep(.7,1.9,min(e.x,min(e.y,e.z))))*smoothstep(.02,.16,b.g+b.r*.6+.05); float h=fract(sin(dot(floor(q+.5),vec3(12.7,31.1,7.7)))*437.5); diffuseColor.rgb*=mix(1.,.93+.15*h,bez*uFas.z); }`).replace('float ndl=dot(N,uSlonce);', 'float ndl=dot(N,uSlonce); float fM=uFas.y;\n#ifdef USE_MAP\nif(vMapUv.y<.9){ fQ=normalize(vec3(1.,.22,.12*sign(vNs.z)))-normalize(vNs); fM=.62; fKr=0.; } // twarz: jedna duza, jasna plaszczyzna\n#endif').replace('#ifdef LISCIE\n  ndl=ndl*.85+.12;', 'ndl+=dot(fQ,vLs)*fM;\n  #ifdef LISCIE\n  ndl=ndl*.85+.12;').replace('ndl+szer*.34,', `ndl+szer*${siersc ? '.27' : '.2'},`).replace(`ndl+szer*${siersc ? '.27' : '.2'},-.02,`, `ndl+szer*${siersc ? '.27' : '.2'},${siersc ? '-.13' : '-.02'},`).replace('+szer*a*.5;', '+szer*a*.22;').replace('ndl+szer*.42,', `ndl+szer*${siersc ? '.32' : '.24'},`).replace('prog(mapa+szer*.5,', `prog(mapa+szer*${siersc ? '.32' : '.5'},`).replace(/vec2 uv=vMapUv\+[^\n]*uDetal\);/, 'vec4 tx=texture2D(map,vMapUv+vec2(b.g,b.r)*.004,-.6);').replace('float ndv=max(dot(N,V),0.);', `float ndv=max(dot(N,V),0.);
#ifdef USE_MAP
k=max(k,alb*(uPolcien+uSwiatlo*.3)*vec3(.6,.51,.46)*mix(.5,1.,step(vMapUv.y,.9)));
#endif
k+=alb*uSwiatlo*fKr*uFas.z*.3*smoothstep(-.1,.3,ndl)*smoothstep(26.,12.,od);
{ float ps=uSylw*smoothstep(.3,.92,dot(-V,uSlonce)); k=mix(k,(alb*.62+.035)*mix(uCienD,uCienG,.6)*1.5,ps); }`); };
  m.customProgramCacheKey = () => 'malowanyPostac' + (siersc ? 'S' : ''); return m;
}



export class Spr { constructor(k = 120, t = 14, w = 0) { Object.assign(this, {k, t, w, v: 0}); } krok(cel, dt) { dt = min(dt, .1); for (let n = max(1, Math.ceil(dt / .009)), h = dt / n; n-- > 0;) { this.v += ((cel - this.w) * this.k - this.v * this.t) * h; this.w += this.v * h; } return this.w; } }
export const dogon = (a, b, k, dt) => a + (b - a) * (1 - exp(-k * dt));

export function ik2(tx, ty, L1, L2, zg) { let d = hypot(tx, ty); d = kl(d, abs(L1 - L2) + 1e-3, L1 + L2 - 1e-4); const f = atan2(ty, tx), g = acos(kl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)) * zg, a = f + g, kx = cos(a) * L1, ky = sin(a) * L1, ex = cos(f) * d, ey = sin(f) * d; return [a, atan2(ey - ky, ex - kx)]; }
export const kat = a => atan2(sin(a), cos(a));
const t3 = new T.Vector3(), bg = new T.Vector3(), d1 = new T.Vector3(), d2 = new T.Vector3(), QA = new T.Quaternion(), QB = new T.Quaternion(), mA = new T.Matrix4(), xA = new T.Vector3(), yA = new T.Vector3(), zA = new T.Vector3();
const baza = (kier, przod, q) => { yA.copy(kier).normalize().negate(); xA.copy(przod).addScaledVector(yA, -przod.dot(yA)); if (xA.lengthSq() < 1e-8) xA.set(1, 0, 0).addScaledVector(yA, -yA.x); xA.normalize(); zA.crossVectors(xA, yA); return q.setFromRotationMatrix(mA.makeBasis(xA, yA, zA)); };

export function konczyna(gora, dolna, k, cel, biegun) {
  t3.copy(cel).sub(gora.position); let d = t3.length(); d = kl(d, abs(k.L1 - k.L2) + .02, k.L1 + k.L2 - .002); t3.normalize(); bg.copy(biegun).addScaledVector(t3, -biegun.dot(t3)); if (bg.lengthSq() < 1e-6) bg.set(1, 0, 0).addScaledVector(t3, -t3.x); bg.normalize();
  const x = (k.L1 * k.L1 + d * d - k.L2 * k.L2) / (2 * d), h = sqrt(max(0, k.L1 * k.L1 - x * x)); d1.copy(t3).multiplyScalar(x).addScaledVector(bg, h); d2.copy(t3).multiplyScalar(d).sub(d1);
  if (!k.q1) { k.q1 = baza(k.r1, k.p, new T.Quaternion()).invert(); k.q2 = baza(k.r2, k.p, new T.Quaternion()).invert(); k.wyj = new T.Quaternion(); }
  baza(d1, bg, QA).multiply(k.q1); baza(d2, bg, QB).multiply(k.q2); gora.quaternion.copy(QA); dolna.quaternion.copy(QA).invert().multiply(QB); return k.wyj.copy(QB);
}
export {T, S};
