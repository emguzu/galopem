 
 
import * as T from '../../lib/three.module.js';
import * as S from '../styl.js';
import {OX, OY} from '../kit.js';
import {UV, atlas} from '../rabaty/atlas.js';
import {materialRabat} from '../rabaty/material.js';
import {losy, mix, kolor} from '../miejsca/baza.js';
const {sin, cos, PI, min, max, hypot, round, floor, abs} = Math;

export class Karty {
   
  constructor(nazwa, zasieg = 40) { Object.assign(this, {nazwa, zasieg, p: [], n: [], u: [], x: [], t: [], k: [], i: [], l: losy(nazwa.length * 131 + nazwa.charCodeAt(6))}); }
  los(a = 0, b = 1) { return a + (b - a) * this.l(); }
   
  pas(z, rys, L, N, c, {dol = .6, lis = 1, w = .2, j = .22, odwr = this.l() < .5} = {}) {
    const [u0, v0, u1, v1] = UV[rys] || (atlas(), UV[rys]), k = kolor(c), m = z.M.elements, o = this.p.length / 3, s = 1 + (this.l() - .5) * j, nx = m[0] * N[0] + m[4] * N[1] + m[8] * N[2], ny = m[1] * N[0] + m[5] * N[1] + m[9] * N[2], nz = m[2] * N[0] + m[6] * N[1] + m[10] * N[2], nl = hypot(nx, ny, nz) || 1;
    L.forEach(([a, b, v], q) => { for (const [e, i] of [[a, 0], [b, 1]]) { const [X, Y, Z] = z.plan(...e), t = s * mix(dol, 1, v); this.p.push(X - OX, Z, OY - Y); this.n.push(nx / nl, nz / nl, -ny / nl); this.u.push((odwr ? 1 - i : i) ? u1 : u0, mix(v0, v1, v)); this.x.push(w * v * v, lis, 0, 0); this.t.push(k[0] * t, k[1] * t, k[2] * t); } if (q) { const f = o + q * 2; this.i.push(f - 2, f - 1, f + 1, f - 2, f + 1, f); } }); return this;
  }
   
  lisc(z, rys, x, y, h, az, e0, e1, dl, sz, c, o = {}) {
    const ca = cos(az), sa = sin(az), P = [[x, y, h]], maly = dl < .37; for (const e of maly ? [(e0 + e1) / 2] : [e0, e1]) { const p = P.at(-1); const d = maly ? dl : dl / 2; P.push([p[0] + ca * cos(e) * d, p[1] + sa * cos(e) * d, p[2] + sin(e) * d]); } const e = (e0 + e1) / 2, r = q => [[q[0] + sa * sz / 2, q[1] - ca * sz / 2, q[2]], [q[0] - sa * sz / 2, q[1] + ca * sz / 2, q[2]]];
    return this.pas(z, rys, P.map((q, i) => [...r(q), i / (P.length - 1)]), [ca * (.35 - sin(e) * .4), sa * (.35 - sin(e) * .4), .55 + cos(e) * .4], c, {lis: 2, ...o});
  }
   
  kepka(z, rys, x, y, h, n, dl, sz, K, e0 = .5, e1 = 1.2, o = {}) { const f = this.los(0, 6); for (let i = 0; i < n; i++) { const e = mix(e1, e0, (i + .5) / n); this.lisc(z, rys, x, y, h, f + i * 2.4, e, e - .5, dl * this.los(.82, 1.12), sz, K[floor(this.l() * K.length) % K.length], o); } return this; }
   
  krzyz(z, rys, x, y, h, n, wys, sz, c, o = {}) { const f = this.los(0, PI); for (let i = 0; i < n; i++) { const a = f + i / n * PI, dx = cos(a) * sz / 2, dy = sin(a) * sz / 2; this.pas(z, rys, [[[x - dx, y - dy, h], [x + dx, y + dy, h], 0], [[x - dx, y - dy, h + wys], [x + dx, y + dy, h + wys], 1]], [dy, -dx, .6], c, o); } return this; }
   
  tarcza(z, rys, p, N, s, c, o = {}) {
    const l = hypot(...N) || 1, n = N.map(q => q / l), a = abs(n[2]) > .9 ? [1, 0, 0] : [-n[1], n[0], 0], al = hypot(...a), A = a.map(q => q / al), B = [n[1] * A[2] - n[2] * A[1], n[2] * A[0] - n[0] * A[2], n[0] * A[1] - n[1] * A[0]], f = this.los(0, 6.28), cf = cos(f) * s / 2, sf = sin(f) * s / 2, q = (i, j) => p.map((v, e) => v + A[e] * (i * cf - j * sf) + B[e] * (i * sf + j * cf)), N2 = [n[0], n[1], n[2] + .35];
    return this.pas(z, rys, [[q(-1, -1), q(1, -1), 0], [q(-1, 1), q(1, 1), 1]], N2, c, {dol: .85, w: .1, ...o});
  }
  siatka() {
    const g = new T.BufferGeometry(), a = (n, L, k) => g.setAttribute(n, new T.Float32BufferAttribute(L, k)); a('position', this.p, 3); a('normal', this.n, 3); a('uv', this.u, 2); a('cecha', this.x, 4); a('ton', this.t, 3); a('kw', this.t, 3); a('sr', this.t, 3); g.setIndex(this.i); g.computeBoundingBox(); g.computeBoundingSphere();
    const q = new T.Mesh(g, materialRabat()); q.name = this.nazwa; q.userData.styl = false; q.receiveShadow = true; q.matrixAutoUpdate = false; this.box = g.boundingBox; this.q = q; return q;
  }
  widac(k, skala = 1) { const d = this.box.distanceToPoint(k), z = this.zasieg * skala; this.q.visible = d < z + (this.q.visible ? 1.5 : 0); }
}

 
const W = 7, H = 1.75, PX = 1024 / W, KAM = ['#8f867a', '#77736e', '#a2947e', '#87796f', '#97796a', '#ab9d86', '#6f706e', '#998672', '#7f6b5d'], ZAPR = '#dccfb6';  
let KOM; const l0 = losy(5222);
 
function komorki() {
  if (KOM) return KOM; const Z = []; for (const [r, prob] of [[.25, 26], [.19, 70], [.135, 160], [.09, 420], [.06, 700]]) for (let i = 0; i < prob; i++) { const x = l0() * W, y = l0() * H; if (Z.every(q => { const dx = abs(q.x - x), d = hypot(min(dx, W - dx), q.y - y); return d > (q.r + r) * .93; })) Z.push({x, y, r}); }
  return KOM = Z.map(a => { let P = [[a.x - .6, max(-.02, a.y - .6)], [a.x + .6, max(-.02, a.y - .6)], [a.x + .6, min(H + .02, a.y + .6)], [a.x - .6, min(H + .02, a.y + .6)]]; for (const b of Z) for (const o of [-W, 0, W]) { const dx = b.x + o - a.x, dy = b.y - a.y, d = hypot(dx, dy); if (d < 1e-6 || d > 1.2) continue; const t = min(d * .8, (d * d + a.r * a.r - b.r * b.r) / 2 / d) - .011, nx = dx / d, ny = dy / d, w = p => (p[0] - a.x) * nx + (p[1] - a.y) * ny - t, N = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = w(p), v = w(q); if (u <= 0) N.push(p); if (u * v < 0) { const f = u / (u - v); N.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]); } }); P = N; if (!P.length) break; }
    return {...a, P, c: KAM[floor(l0() * KAM.length)], t: .84 + l0() * .3}; }).filter(q => q.P.length > 2);
}
let TEX; function rysunek() {
  if (TEX) return TEX; const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'), l = losy(77); g.fillStyle = ZAPR; g.fillRect(0, 0, 1024, 256); for (let i = 0; i < 700; i++) { g.fillStyle = l() < .5 ? 'rgba(150,132,108,.22)' : 'rgba(245,236,214,.3)'; g.fillRect(l() * 1024, l() * 256, 2 + l() * 9, 1.5 + l() * 2); }
  const X = x => x * PX, Y = y => 256 - y * PX, hex = (k, t) => `rgb(${[1, 3, 5].map(i => min(255, parseInt(k.slice(i, i + 2), 16) * t) | 0).join()})`;
  for (const k of komorki()) for (const o of k.x < 1 ? [0, W] : k.x > W - 1 ? [0, -W] : [0]) {
    const P = k.P.map(([x, y]) => [X(x + o), Y(y)]), n = P.length, sr = [X(k.x + o), Y(k.y)], sc = d => { const p = new Path2D(); P.forEach((a, i) => { const b = P[(i + 1) % n], L = hypot(b[0] - a[0], b[1] - a[1]), q = min(.45, 6 / L), a1 = [mix(a[0], b[0], q) + d, mix(a[1], b[1], q) + d], b1 = [mix(b[0], a[0], q) + d, mix(b[1], a[1], q) + d], e = P[(i + 2) % n], L2 = hypot(e[0] - b[0], e[1] - b[1]), q2 = min(.45, 6 / L2); if (!i) p.moveTo(...a1); p.lineTo(...b1); p.quadraticCurveTo(b[0] + d, b[1] + d, mix(b[0], e[0], q2) + d, mix(b[1], e[1], q2) + d); }); p.closePath(); return p; };
    g.fillStyle = 'rgba(92,74,62,.75)'; g.fill(sc(1.6)); const p = sc(0); g.fillStyle = hex(k.c, k.t); g.fill(p); g.save(); g.clip(p); const R = k.r * PX * 1.5;
    for (let i = 0; i < 9 + k.r * 90; i++) { const x = sr[0] + (l() - .5) * R * 2, y = sr[1] + (l() - .5) * R * 2, j = (y - sr[1]) / R; g.fillStyle = l() < .5 - j * .4 ? `rgba(248,238,216,${.1 + l() * .16})` : `rgba(66,52,58,${.08 + l() * .16})`; g.beginPath(); g.ellipse(x, y, 3 + l() * 12, 1.5 + l() * 5, (l() - .5) * 1.4, 0, 7); g.fill(); }
    g.lineWidth = 5; g.strokeStyle = 'rgba(58,44,50,.42)'; g.stroke(sc(-2.2)); g.lineWidth = 2.6; g.strokeStyle = 'rgba(255,246,224,.42)'; g.stroke(sc(1.4)); g.restore(); }
  TEX = new T.CanvasTexture(c); TEX.wrapS = TEX.wrapT = T.RepeatWrapping; TEX.colorSpace = T.SRGBColorSpace; TEX.anisotropy = 4; return TEX;
}
 
function materialMuru() { const m = S.malowany({name: 'ogrod_mur', map: rysunek(), vertexColors: true, rim: .15}), st = m.onBeforeCompile; m.onBeforeCompile = s => { st(s); s.fragmentShader = s.fragmentShader.replace('vec2 uv=vMapUv+vec2(b.g,b.r)*.012;', 'vec2 uv=vMapUv+vec2(b.g,b.r)*.0022;').replace('texture2D(map,uv,4.5)', 'texture2D(map,uv,2.)'); }; m.customProgramCacheKey = () => 'malowany-ogrod-mur'; return m; }
export class Lico {
  constructor() { Object.assign(this, {p: [], n: [], u: [], c: [], i: [], nr: 0}); }
  w(z, P, N, u, v, t) { const [X, Y, Z] = z.plan(...P), m = z.M.elements; this.p.push(X - OX, Z, OY - Y); this.n.push(m[0] * N[0] + m[4] * N[1], N[2], -(m[1] * N[0] + m[5] * N[1])); this.u.push(u / W, v / H); this.c.push(t, t, t); return this.p.length / 3 - 1; }
   
  sciana(z, f, L, h0, h1, n, {dziury = [], ile = 0, gr = () => h0} = {}) {
    const ds = this.nr++ * 2.9, N = [...n, 0], dz = dziury[0], R = dz ? [[0, dz[0], h0, h1], [dz[1], L, h0, h1], [dz[0], dz[1], h0, dz[2]], [dz[0], dz[1], dz[3], h1]] : [[0, L, h0, h1]], t = (s, h) => mix(.62, 1.02, max(0, min(1, (h - gr(s)) / .55)));
    for (const [a, b, c, d] of R) { const m = max(1, round((b - a) / 2.5)), q = [c, ...[.25, .8].map(e => mix(h0, h1, e)).filter(e => e > c + .1 && e < d - .1), d]; for (let i = 0; i < m; i++) for (let j = 0; j < q.length - 1; j++) { const s0 = mix(a, b, i / m), s1 = mix(a, b, (i + 1) / m), I = [[s0, q[j]], [s1, q[j]], [s1, q[j + 1]], [s0, q[j + 1]]].map(([s, h]) => this.w(z, f(s, h, 0), N, s + ds, h - h0, t(s, h))); this.i.push(I[0], I[1], I[2], I[0], I[2], I[3]); } }
    if (!ile) return; const K = []; for (const k of komorki()) for (let o = -1; o <= L / W + 2; o++) { const s = k.x + o * W - ds, h = k.y + h0, r = max(...k.P.map(p => hypot(p[0] - k.x, p[1] - k.y))); if (k.r > .1 && s - r > .05 && s + r < L - .05 && h - r * .5 > gr(s) - .1 && h + r < h1 - .02 && !dziury.some(d => s + r > d[0] - .1 && s - r < d[1] + .1 && h + r > d[2] - .1 && h - r < d[3] + .1)) K.push([k, s, h]); }
    const kr = max(1, K.length / ile); for (let q = .4 * kr; q < K.length; q += kr) { const [k, s, h] = K[floor(q)], wy = .03 + (k.x * 7.3 % 1) * .035, O = [], I = [], A = f(s, h, 0), B = f(s + .1, h, 0), e = [(B[0] - A[0]) * 10, (B[1] - A[1]) * 10], j = .96 + (k.y * 9.1 % 1) * .12;
      for (const [x, y] of k.P) { const a = x - k.x, b = y - k.y, r = hypot(a, b) || 1, g = .8, m = [n[0] + e[0] * a / r * .5, n[1] + e[1] * a / r * .5, b / r * .5]; O.push(this.w(z, f(s + a, h + b, 0), m, x + 0, y, j * t(s, h) * (b < 0 ? .78 : 1))); I.push(this.w(z, f(s + a * g, h + b * g, wy), [n[0] + e[0] * a * .2, n[1] + e[1] * a * .2, b * .3], k.x + a * g, k.y + b * g, j * t(s, h) * 1.05)); }
      const m = O.length; for (let i = 0; i < m; i++) { const d = (i + 1) % m; this.i.push(O[i], O[d], I[d], O[i], I[d], I[i]); if (i > 1) this.i.push(I[0], I[i - 1], I[i]); } }
  }
  siatka() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); g.computeBoundingSphere(); const q = new T.Mesh(g, materialMuru()); q.name = 'ogrod_mur'; q.userData.styl = false; q.receiveShadow = true; q.matrixAutoUpdate = false; return q; }
}
