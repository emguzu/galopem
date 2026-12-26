 
 
export const WAR = {tynk: 0, cegla: 1, bielona: 2, jodelka: 3, deski: 4, plytki: 5, malowane: 6, drewno: 7, tkanina: 8, dywan: 9, ksiazki: 10, kafle: 11, obrazy: 12, tapeta: 13, gladkie: 14, osb: 15, boazeria: 16};
export const SKALA = [3, 1.04, 1.04, 1.28, 1.44, 1.2, 1.6, 1.2, .5, 1, 1.6, .8, 1, 1.28, 2, 1.5, 1.25];  
export const GEST = {parter: 24, pietro: 16}, SZER = 1024, naPietrze = g => g === 'pietro' || g.startsWith('p:');  
const od = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dl = a => Math.hypot(a[0], a[1], a[2]), ns = a => { const l = dl(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const il = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sk = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export class Bryly {
  constructor() { this.k = []; this.st = [[1, 0, 0, 0, 0]]; this.g = 'parter'; this.szyby = []; this.kol = []; this.lampy = []; this.blyski = []; this.ruchy = {}; }
   
  w(x, y, z, obr, f) { const [c, s, X, Y, Z] = this.st.at(-1), a = obr * Math.PI / 180, C = Math.cos(a), S = Math.sin(a); this.st.push([c * C - s * S, s * C + c * S, X + c * x - s * y, Y + s * x + c * y, Z + z]); f(this); this.st.pop(); return this; }
  p([x, y, z]) { const [c, s, X, Y, Z] = this.st.at(-1); return [X + c * x - s * y, Y + s * x + c * y, Z + z]; }
  v([x, y, z]) { const [c, s] = this.st.at(-1); return [c * x - s * y, s * x + c * y, z]; }
   
  ruch(nazwa, p, os, f) { const g = this.g; this.g = nazwa; this.ruchy[nazwa] = {p: this.p(p), os: this.v(os)}; f(this); this.g = g; return this; }
   
  q(a, b, c, d, o = {}) {
    let n = o.n || ns(il(od(b, a), od(d, a).every(v => Math.abs(v) < 1e-9) ? od(c, a) : od(d, a))); const N = Array.isArray(n[0]) ? n : [n, n, n, n], W = Math.max(dl(od(b, a)), dl(od(c, d))), H = Math.max(dl(od(d, a)), dl(od(c, b)));
    const l = WAR[o.l || 'gladkie'], sk1 = l === 12 ? 1 : SKALA[l], uv = o.uv || (o.obr ? [[0, 0], [0, W], [H, W], [H, 0]] : [[0, 0], [W, 0], [W, H], [0, H]]), D = (naPietrze(this.g) ? GEST.pietro : GEST.parter) * (o.gest || 1), du = o.du || [0, 0];
    this.k.push({g: o.g || this.g, P: [a, b, c, d].map(v => this.p(v)), N: N.map(v => this.v(v)), uv: uv.map(u => [(u[0] + du[0]) / sk1, (u[1] + du[1]) / sk1]), l, c: o.c || '#ffffff', em: o.em || 0, tr: o.tr || null, w: Math.max(2, Math.min(500, Math.ceil(W * D) + 1)), h: Math.max(2, Math.min(500, Math.ceil(H * D) + 1))}); return this;
  }
   
  taf(o0, U, V, W, H, T, o = {}) { const p = (s, t) => [0, 1, 2].map(i => o0[i] + U[i] * s + V[i] * t); return this.q(p(0, 0), p(W, 0), p(W, H), p(0, H), {...o, n: o.n || ns(il(U, V)), tr: T.map(([s, t]) => [s / W, t / H])}); }
   
  kl(x0, y0, z0, x1, y1, z1, o = {}) {
    const b = o.bez ?? 'd', P = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], du = o.du || [x0 * 1.7 + y0, z0], S = (z, a, B, c, d, e, f) => { if (!b.includes(z)) this.q(a, B, c, d, {...o, du, obr: o.obr ? !!f : false, ...e}); };
    const L = [x1 - x0, y1 - y0, z1 - z0], mx = L.indexOf(Math.max(...L));  
    const ob = i => o.l === 'drewno' || o.l === 'deski' || o.l === 'malowane' ? i : false;
    S('f', P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1), {obr: ob(mx === 0)}); S('t', P(1, 1, 0), P(0, 1, 0), P(0, 1, 1), P(1, 1, 1), {obr: ob(mx === 0)});
    S('l', P(0, 1, 0), P(0, 0, 0), P(0, 0, 1), P(0, 1, 1), {obr: ob(mx === 1)}); S('p', P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1), {obr: ob(mx === 1)});
    S('g', P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1), {obr: ob(mx === 0)}); S('d', P(0, 1, 0), P(1, 1, 0), P(1, 0, 0), P(0, 0, 0), {obr: ob(mx === 0)}); return this;
  }
   
  belka(p, r, a, h, o = {}) { const d = ns(od(r, p)); let s = Math.abs(d[2]) > .99 ? [1, 0, 0] : ns(il(d, [0, 0, 1])); const u = il(s, d), L = dl(od(r, p)), R = (q, i, j) => [0, 1, 2].map(k => q[k] + s[k] * a / 2 * i + u[k] * h / 2 * j), K = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) { const A = K[i], B = K[(i + 1) % 4], w = i % 2 ? h : a; if ((o.bez || '').includes(i)) continue; this.q(R(p, ...A), R(p, ...B), R(r, ...B), R(r, ...A), {...o, n: [u.map(v => -v), s, u, s.map(v => -v)][i], uv: [[0, 0], [w, 0], [w, L], [0, L]], du: [p[0] * .7 + i * .3, p[1]]}); }
    if (o.konce) { this.q(...K.map(k => R(p, ...k)), {...o, n: d.map(v => -v)}); this.q(...K.map(k => R(r, ...k)), {...o, n: d}); } return this; }
   
  tocz(cx, cy, F, o = {}, n = 10, od0 = 0, do0 = 2 * Math.PI) {
    for (let j = 0; j < F.length - 1; j++) { const [r0, z0] = F[j], [r1, z1] = F[j + 1], L = Math.hypot(r1 - r0, z1 - z0) || 1e-6, nr = (z1 - z0) / L, nz = -(r1 - r0) / L; if (r0 + r1 < 1e-6) continue;
      for (let i = 0; i < n; i++) { const a = od0 + (do0 - od0) * i / n, b = od0 + (do0 - od0) * (i + 1) / n, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), rm = Math.max(r0, r1);
        this.q([cx + r0 * ca, cy + r0 * sa, z0], [cx + r0 * cb, cy + r0 * sb, z0], [cx + r1 * cb, cy + r1 * sb, z1], [cx + r1 * ca, cy + r1 * sa, z1], {...o, n: [[ca * nr, sa * nr, nz], [cb * nr, sb * nr, nz], [cb * nr, sb * nr, nz], [ca * nr, sa * nr, nz]], uv: [[a * rm, z0], [b * rm, z0], [b * rm, z1], [a * rm, z1]]}); } } return this; }
  walec(x, y, z0, z1, r, o = {}, n = 8, r1 = r) { return this.tocz(x, y, [[r, z0], [r1, z1], [0, z1]], o, n); }
  kula(x, y, z, a, b, c, o = {}, n = 8, m = 5, od1 = -1, do1 = 1) { const e = o.se || 1, se = v => Math.sign(v) * Math.abs(v) ** e, P = (i, j) => { const f = (od1 + (do1 - od1) * j / m) * Math.PI / 2, t = 2 * Math.PI * i / n; return [Math.cos(f) * Math.cos(t), Math.cos(f) * Math.sin(t), Math.sin(f)]; }, R = v => { const w = o.se ? Math.hypot(v[0], v[2]) || 1 : 1, m = o.se ? w / Math.max(Math.abs(v[0]), Math.abs(v[2]), 1e-6) * (.78 + .0 * e) + 0 : 1; void se; return [x + v[0] * a * (o.se ? 1 + (m - .78) * .9 : 1), y + v[1] * b, z + v[2] * c * (o.se ? 1 + (m - .78) * .9 : 1)]; }, Q = v => ns([v[0] / a, v[1] / b, v[2] / c]);
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const V = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]; this.q(...V.map(R), {...o, n: V.map(Q)}); } return this; }
   
  rura(P, r, o = {}, n = 5) { const R = i => Array.isArray(r) ? r[i] : r, pier = P.map((p, i) => { const d = ns(od(P[Math.min(i + 1, P.length - 1)], P[Math.max(i - 1, 0)])), s = ns(Math.abs(d[2]) > .95 ? il(d, [0, 1, 0]) : il(d, [0, 0, 1])), u = il(s, d); return Array.from({length: n + 1}, (_, k) => { const a = 2 * Math.PI * k / n, c = Math.cos(a), t = Math.sin(a), v = [0, 1, 2].map(q => s[q] * c + u[q] * t); return [[0, 1, 2].map(q => p[q] + v[q] * R(i)), v]; }); });
    for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < n; k++) { const A = [pier[i][k], pier[i][k + 1], pier[i + 1][k + 1], pier[i + 1][k]]; this.q(...A.map(a => a[0]), {...o, n: A.map(a => a[1])}); } return this; }
  zderz(x0, y0, x1, y1, z0, z1, co = 'mebel') { const P = [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]].map(q => this.p(q)), Z = this.st.at(-1)[4], X = P.map(q => q[0]), Y = P.map(q => q[1]); this.kol.push([Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y), z0 + Z, z1 + Z, co]); return this; }
}
 
export function uloz(K) { const I = K.map((_, i) => i).sort((a, b) => K[b].h - K[a].h || K[b].w - K[a].w || a - b); let x = 0, y = 0, h = 0; for (const i of I) { const q = K[i]; if (x + q.w > SZER) { x = 0; y += h; h = 0; } q.lx = x; q.ly = y; x += q.w; h = Math.max(h, q.h); } return y + h; }
const bil = (V, s, t) => V[0].map((_, i) => (V[0][i] * (1 - s) + V[1][i] * s) * (1 - t) + (V[3][i] * (1 - s) + V[2][i] * s) * t);
 
const rowne = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 1e-6, T3 = ({P}) => [[0, 1, 2], [0, 2, 3]].filter(([a, b, c]) => !rowne(P[a], P[b]) && !rowne(P[b], P[c]) && !rowne(P[a], P[c]));
export const trojkaty = K => K.reduce((s, q) => s + (q.tr ? q.tr.length / 3 : T3(q).length), 0);
 
export function tablice(K, H, SL = [0, 0, 0]) {
  let nv = 0, ni = 0; for (const q of K) { nv += q.tr ? q.tr.length : 4; ni += q.tr ? q.tr.length : 3 * T3(q).length; } const poz = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), lm = new Float32Array(nv * 2), kol = new Uint8Array(nv * 4), dodF = new Float32Array(nv * 4), ix = new Uint32Array(ni); let v = 0, i = 0; const R4 = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (const q of K) { const S = q.tr || R4, c = parseInt(q.c.slice(1), 16), b = v; for (const [s, t] of S) { poz.set(bil(q.P, s, t), v * 3); uv.set(bil(q.uv, s, t), v * 2); lm[v * 2] = (q.lx + .5 + s * (q.w - 1)) / SZER; lm[v * 2 + 1] = (q.ly + .5 + t * (q.h - 1)) / H; kol.set([c >> 16, c >> 8 & 255, c & 255, 255], v * 4); dodF.set([q.l, q.em / 4, Math.max(0, sk(bil(q.N, s, t), SL)), 0], v * 4); v++; } if (q.tr) for (let j = 0; j < S.length; j++) ix[i++] = b + j; else for (const t of T3(q)) for (const j of t) ix[i++] = b + j; }
  return {poz, uv, lm, kol, dodF, ix};
}
