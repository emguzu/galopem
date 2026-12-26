 
import {POKOJE, PRZEJSCIA, OKNA, DRZWI, SCIANY_ZEW, SCHODY, polac, P0, S0, P1, ZK} from './plan.js';
const N10 = 8, bl = (a, b) => Math.abs(a - b) < .03;
export const luk = (o, u) => o.okr ? (o.d + o.g) / 2 + (o.g - o.d) / 2 * Math.sqrt(Math.max(0, 1 - u * u)) : o.g - o.st * u * u;
const dolny = (o, u) => o.okr ? (o.d + o.g) / 2 - (o.g - o.d) / 2 * Math.sqrt(Math.max(0, 1 - u * u)) : o.d;
export const obrys = (o, n = N10) => { const P = []; if (o.okr) { for (let i = 0; i < 16; i++) P.push([o.sz / 2 * Math.cos(i * Math.PI / 8), (o.d + o.g) / 2 + (o.g - o.d) / 2 * Math.sin(i * Math.PI / 8)]); return P; } P.push([-o.sz / 2, o.d], [o.sz / 2, o.d]); for (let i = 0; i <= n; i++) { const u = 1 - 2 * i / n; P.push([o.sz / 2 * u, luk(o, u)]); } return P; };
 
export const ZEWN = [...OKNA.map(o => ({...o, co: 'okno'})), ...DRZWI.map(o => ({...o, co: 'drzwi'}))].map(o => { const s = SCIANY_ZEW[o.sc], a = s.l, b = s.l + s.k * (o.co === 'drzwi' ? (o.sc === 'H' ? .17 : .33) : (s.gl ?? .30)), lo = Math.min(a, b), hi = Math.max(a, b); return {...o, os: s.os, k: s.k, lico: a, szk: b, r: s.os === 'x' ? [o.o - o.sz / 2, lo, o.o + o.sz / 2, hi] : [lo, o.o - o.sz / 2, hi, o.o + o.sz / 2]}; });
const WSZ = [...PRZEJSCIA.map(o => { const dx = o.r[2] - o.r[0], dy = o.r[3] - o.r[1], os = dx > .5 ? 'x' : 'y'; return {...o, os, sz: os === 'x' ? dx : dy}; }), ...ZEWN];
 
export function naKrawedzi(A, B, z0 = 0, z1 = 20) {
  const X = bl(A[1], B[1]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), i = X ? 1 : 0, kier = Math.sign(B[1 - i] - A[1 - i]), W = [];
  for (const o of WSZ) { if (o.os !== (X ? 'x' : 'y') || o.g < z0 || o.d > z1 || !bl(o.r[i], A[i]) && !bl(o.r[i + 2], A[i])) continue; const a = (o.r[1 - i] - A[1 - i]) * kier, b = (o.r[3 - i] - A[1 - i]) * kier, s0 = Math.min(a, b), s1 = Math.max(a, b); if (s1 > .02 && s0 < L - .02) W.push({s0, s1, o}); } return W.sort((a, b) => a.s0 - b.s0);
}
 
export function lico(b, A, B, z0, z1, W, o, gora = null, lam = []) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), U = [(B[0] - A[0]) / L, (B[1] - A[1]) / L, 0], n = [-U[1], U[0], 0], T = [], zg = s => Math.min(z1, gora ? gora(s) : z1);
  const pole = (s0, s1, d0, d1, g0, g1) => { if (g0 - d0 < .002 && g1 - d1 < .002 || s1 - s0 < 1e-4) return; g0 = Math.max(g0, d0); g1 = Math.max(g1, d1); T.push([s0, d0 - z0], [s1, d1 - z0], [s1, g1 - z0], [s0, d0 - z0], [s1, g1 - z0], [s0, g0 - z0]); };
  const kol = (s0, s1, f, g) => { const S = [s0, ...lam.filter(l => l > s0 + 1e-3 && l < s1 - 1e-3), s1]; for (let i = 0; i < S.length - 1; i++) pole(S[i], S[i + 1], f(S[i]), f(S[i + 1]), g(S[i]), g(S[i + 1])); };
  let s = 0; const G = []; for (const w of W) { const q = G.at(-1); if (q && w.s0 < q.s1 - .01) { q.L.push(w); q.s1 = Math.max(q.s1, w.s1); } else G.push({s0: w.s0, s1: w.s1, L: [w]}); }
  for (const g of G) {
    kol(s, Math.max(0, g.s0), () => z0, zg); s = g.s1; const Q = g.L.map(w => w.o).sort((a, e) => a.d - e.d), m = 10, c = (g.s0 + g.s1) / 2, h = (g.s1 - g.s0) / 2, u = t => Math.max(-1, Math.min(1, (t - c) / h));
    for (let i = 0; i < m; i++) { const a = Math.max(0, g.s0 + 2 * h * i / m), e = Math.min(L, g.s0 + 2 * h * (i + 1) / m); if (e <= a) continue; let f = () => z0; for (const q of Q) { const p = f; kol(a, e, p, t => Math.min(zg(t), dolny(q, u(t)))); f = t => Math.max(z0, luk(q, u(t))); } kol(a, e, f, zg); }
  }
  kol(s, L, () => z0, zg); if (!T.length) return; const H = Math.max(...T.map(t => t[1])); b.taf([A[0], A[1], z0], U, [0, 0, 1], L, H, T, {...o, n, du: [A[0] * U[0] + A[1] * U[1], o.l === 'boazeria' ? 0 : z0]});
}
 
const uk = o => { const X = o.os === 'x', [x0, y0, x1, y1] = o.r, c = X ? (x0 + x1) / 2 : (y0 + y1) / 2; return {X, c, P: (s, z, w) => X ? [c + s, w, z] : [w, c + s, z], a: X ? y0 : x0, b: X ? y1 : x1, n3: (ns, nz) => X ? [ns, 0, nz] : [0, ns, nz]}; };
function oscieza(b, o, q, bezDolu = 0) { const K = obrys(o), {P, a: w0, b: w1, n3} = uk(o); for (let i = bezDolu; i < K.length; i++) { const a = K[i], e = K[(i + 1) % K.length], dx = e[0] - a[0], dz = e[1] - a[1], l = Math.hypot(dx, dz); if (l < .005) continue; b.q(P(...a, w0), P(...e, w0), P(...e, w1), P(...a, w1), {...q, n: n3(-dz / l, dx / l)}); } }
function opaska(b, o, wsp, k, sz, wyst, q) {
  const K = obrys(o), {X, P, n3} = uk(o), cz = (o.d + o.g) / 2, n = X ? [0, k, 0] : [k, 0, 0], h = o.sz / 2, w = wsp + k * wyst, Z = K.map(([s, z], i) => o.okr ? [s * (1 + sz / h), cz + (z - cz) * (1 + sz / h)] : i < 2 ? [s + Math.sign(s) * sz, z] : [s + sz * s / h, z + sz]);
  for (let i = o.okr ? 0 : 1; i < K.length; i++) { const j = (i + 1) % K.length, d = [Z[j][0] - Z[i][0], Z[j][1] - Z[i][1]], l = Math.hypot(...d) || 1; b.q(P(...K[i], w), P(...K[j], w), P(...Z[j], w), P(...Z[i], w), {...q, n, obr: q.obr && i > 1 && j > 1}); b.q(P(...Z[i], w), P(...Z[j], w), P(...Z[j], wsp), P(...Z[i], wsp), {...q, n: n3(d[1] / l, -d[0] / l)}); }
}
const BRAZ = '#a87a52', BIEL = '#f3e8d2';
function stolarka(b, o) {  
  const {X, c} = uk(o), w = o.szk - o.k * .03, kol = o.pi ? BRAZ : BIEL, P = (s, z, d = 0) => X ? [c + s, w - o.k * d, z] : [w - o.k * d, c + s, z], n = X ? [0, -o.k, 0] : [-o.k, 0, 0], q = {l: 'malowane', c: kol}, K = obrys(o), m = 1 - .07 / (o.sz / 2), cz = (o.d + o.g) / 2, R = K.map(([s, z]) => [s * m, o.okr ? cz + (z - cz) * m : z <= o.d + 1e-6 ? z + .07 : z - .07]);
  for (let i = 0; i < K.length; i++) { const j = (i + 1) % K.length; b.q(P(...K[i]), P(...K[j]), P(...R[j]), P(...R[i]), {...q, n}); b.q(P(...R[i]), P(...R[j]), P(...R[j], -.05), P(...R[i], -.05), {...q, c: '#a5835f'}); }
  const pr = (s0, s1, z0, z1, d = .015) => { const a = P(s0, z0, d), e = P(s1, z1, -.04); b.kl(Math.min(a[0], e[0]), Math.min(a[1], e[1]), z0, Math.max(a[0], e[0]), Math.max(a[1], e[1]), z1, {...q, bez: X ? (o.k > 0 ? 't' : 'f') : (o.k > 0 ? 'p' : 'l')}); }, h = o.sz / 2 - .06, ok = o.co === 'okno';
  if (o.okr) { pr(-.018, .018, o.d + .05, o.g - .05); pr(-h, h, cz - .018, cz + .018); } else { const gl = o.sl || o.g; if (ok) pr(-.035, .035, o.d + .06, gl - .02); if (o.sl) { pr(-h, h, o.sl - .05, o.sl + .05, .03); if (ok) pr(-.014, .014, o.sl + .05, o.g - .06); } if (ok && gl - o.d > 1) { const z = o.d + (gl - o.d) / 2; pr(-h, h, z - .014, z + .014, 0); } }
  const S = ok ? K : o.sl ? obrys({...o, d: o.sl}) : null; if (S) b.szyby.push({P: S.map(([s, z]) => P(s, z, -.03)), n, pi: o.pi ? 1 : 0, o});
}
export function mury(b) {
  for (const r of POKOJE) {
    b.g = r.dach ? 'pietro' : 'parter'; const z0 = r.z0 ?? P0, z1 = r.dach ? 11 : r.z1 ?? S0, n = r.obrys.length, bel = {l: 'drewno', c: r.belki?.[2]};
    if (r.podl) for (const [x0, y0, x1, y1] of r.prost) b.q([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], {l: r.podl[0], c: r.podl[1], uv: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]});
    if (r.sufit) for (const [x0, y0, x1, y1] of r.prost) b.q([x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1], {l: r.sufit[0], c: r.sufit[1], uv: [[y1, x0], [y1, x1], [y0, x1], [y0, x0]], gest: .6});
    if (r.id === 'klatka') { const SN = P1 - .12; b.q([-6.07, -5.93, SN], [-4.92, -5.93, SN], [-4.92, -7.62, SN], [-6.07, -7.62, SN], {l: 'tynk', c: '#efe2c8', gest: .6, n: [0, 0, -1]}); b.q([-6.07, -5.93, SN], [-4.92, -5.93, SN], [-4.92, -5.93, P1], [-6.07, -5.93, P1], {l: 'tynk', c: '#e9d3a2', n: [0, 1, 0]}); b.q([-7.6, -2.0, P1 - .01], [-4.92, -2.0, P1 - .01], [-4.92, -2.35, P1 - .01], [-7.6, -2.35, P1 - .01], {l: 'tynk', c: '#efe2c8', n: [0, 0, -1]}); b.kl(-7.6, -2.42, S0 + .3, -4.92, -2.35, P1 + .02, {l: 'drewno', c: '#8a5f3e', bez: ''}); }
    for (let i = 0; i < n; i++) {
      const A = r.obrys[i], B = r.obrys[(i + 1) % n], L = Math.hypot(B[0] - A[0], B[1] - A[1]), U = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], nr = [-U[1], U[0]], N = [...nr, 0], W = naKrawedzi(A, B, z0 - .02, z1), lam = r.dach ? [Math.abs(U[0]) > .5 ? (.1 - A[0]) * U[0] : -A[1] * U[1]] : [], Q = (t, w, z) => [A[0] + U[0] * t + nr[0] * w, A[1] + U[1] * t + nr[1] * w, z]; let zd = z0;
      for (const [zg, l, c] of r.pasy) { if (zd >= z1) break; lico(b, A, B, zd, Math.min(zg, z1), W, {l, c}, r.dach ? s => polac(A[0] + U[0] * s + nr[0] * .01, A[1] + U[1] * s + nr[1] * .01) : null, lam); zd = zg; }
      if (r.dach || r.id === 'klatka') continue;
      const odc = z => { const G = []; let s = 0; for (const w of W) if (w.o.d < z) { if (w.s0 - .1 > s + .05) G.push([s, w.s0 - .1]); s = w.s1 + .1; } if (s < L - .05) G.push([s, L]); return G; }, listwa = (z, wys, w, c, H) => { for (const [a, e] of H) { b.q(Q(a, w, z), Q(e, w, z), Q(e, w, z + wys), Q(a, w, z + wys), {l: 'malowane', c, n: N}); b.q(Q(a, w, z + wys), Q(e, w, z + wys), Q(e, 0, z + wys + .01), Q(a, 0, z + wys + .01), {l: 'malowane', c, n: [0, 0, 1]}); } };
      const [zl, w0, c0] = r.pasy[0]; if (!r.surowy) listwa(z0, .15, .025, r.pasy.length > 1 && w0 !== 'kafle' ? c0 : '#b98f62', odc(z0 + .05)); if (w0 === 'boazeria' || w0 === 'deski') listwa(zl - .05, .07, .035, c0, odc(zl));
      if (r.gzyms) for (const [a, e] of [[[0, z1 - .2], [.06, z1 - .13]], [[.06, z1 - .13], [.18, z1]]]) b.q(Q(0, ...a), Q(L, ...a), Q(L, ...e), Q(0, ...e), {l: 'malowane', c: r.gzyms, n: [nr[0] * .7, nr[1] * .7, -.7]});
    }
    if (r.belki) { const [os, co] = r.belki, X = os === 'x'; for (const [x0, y0, x1, y1] of r.prost) { const a = X ? x0 : y0, e = X ? x1 : y1; if (e - a < 1) continue; for (let t = Math.ceil((a + .12) / co) * co; t < e - .1; t += co) X ? b.kl(t - .09, y0, z1 - .22, t + .09, y1, z1, {...bel, bez: 'gft'}) : b.kl(x0, t - .08, z1 - .2, x1, t + .08, z1, {...bel, bez: 'glp'}); } }
  }
  for (const o of WSZ) {
    b.g = o.pi ? 'pietro' : 'parter'; const pr = !o.co, X = o.os === 'x', [x0, y0, x1, y1] = o.r, q = o.cegla ? {l: 'cegla', c: '#ffffff'} : pr ? {l: 'malowane', c: o.op} : {l: o.pi ? 'bielona' : 'tynk', c: o.pi ? '#ffe8cc' : '#f6ead2'};
    oscieza(b, o, q, o.co === 'okno' ? 0 : 1); const prog = e => b.q([x0 - (X ? 0 : e), y0 - (X ? e : 0), o.d + .002], [x1 + (X ? 0 : e), y0 - (X ? e : 0), o.d + .002], [x1 + (X ? 0 : e), y1 + (X ? e : 0), o.d + .002], [x0 - (X ? 0 : e), y1 + (X ? e : 0), o.d + .002], {l: 'drewno', c: '#9a6a44', obr: !X});
    if (pr) { prog(0); for (const [w, k] of X ? [[y0, -1], [y1, 1]] : [[x0, -1], [x1, 1]]) opaska(b, o, w, k, o.cegla ? .3 : .1, .03, o.cegla ? {l: 'cegla', c: '#ffffff', obr: 1} : {l: 'malowane', c: o.op}); continue; }
    stolarka(b, o); if (o.co === 'drzwi') { prog(0); opaska(b, o, o.lico, -o.k, .1, .03, {l: 'malowane', c: BIEL}); continue; } if (o.okr) continue; if (!o.pi) opaska(b, o, o.lico, -o.k, .1, .03, {l: 'malowane', c: BIEL});
    const e = .1, w0 = o.k > 0 ? -.1 : .03, w1 = o.k > 0 ? -.03 : .1, p = {l: 'malowane', c: o.pi ? BRAZ : BIEL, bez: ''}; X ? b.kl(x0 - e, y0 + w0, o.d - .05, x1 + e, y1 + w1, o.d + .005, p) : b.kl(x0 + w0, y0 - e, o.d - .05, x1 + w1, y1 + e, o.d + .005, p);
  }
   
  b.g = 'parter'; const D = {l: 'drewno', c: '#a87a58'}, zp = S0 - .46; b.kl(3.95, .10, zp, 13.03, .48, S0, {...D, bez: 'glp'}); b.kl(12.6, .08, P0, 13.03, .5, zp, {l: 'malowane', c: '#4a6e61', bez: 'dp'}); b.zderz(12.6, .08, 13.03, .5, P0, S0, 'mur');
  for (const x of [7.05, 9.85]) { b.kl(x - .13, .16, P0 + .25, x + .13, .42, zp, {...D, bez: 'dg'}); b.kl(x - .2, .09, P0, x + .2, .49, P0 + .25, {c: '#b9ab93'}); for (const k of [-1, 1]) b.belka([x + k * .1, .29, S0 - 1.15], [x + k * .72, .29, S0 - .5], .14, .14, D); b.zderz(x - .2, .09, x + .2, .49, P0, S0, 'slup'); }
  schody(b); wiezba(b); b.g = 'parter';
}
function schody(b) {
  b.g = 'parter'; const {x0, x1, X0, X1, y0, y1, ya, zs, n} = SCHODY, D = {l: 'drewno', c: '#c08a58'}, J = {l: 'malowane', c: '#efe0c0'}, h = (zs - P0) / n, t2 = (y0 - y1) / (n - 1), t1 = (ya - y1) / (n - 1), SP = {l: 'tynk', c: '#e9d3a2'}, CZ = '#a8663f';
  const bieg = (a, e, zp, ys, k, t) => { for (let i = 0; i < n; i++) { const y = ys + k * t * i, z = zp + h * i; b.q([a, y, z], [e, y, z], [e, y, z + h], [a, y, z + h], {...J, n: [0, -k, 0]}); if (i < n - 1) { const u = [y - k * .03, y + k * t].sort((p, q) => p - q); b.kl(a, u[0], z + h - .035, e, u[1], z + h, D); } } const y2 = ys + k * t * (n - 1), z2 = zp + h * (n - 1) - .1; b.q([a, ys, zp - .1], [e, ys, zp - .1], [e, y2, z2], [a, y2, z2], {...SP, n: [0, k * .5, -.86]}); };
  bieg(x0, x1, P0, ya, -1, t1); bieg(X0, X1, zs, y1, 1, t2);
  const pod = (X, Y, X2, Y2, z, o) => b.q([X, Y, z], [X2, Y, z], [X2, Y2, z], [X, Y2, z], o), dk = {l: 'deski', c: '#d9a873'};
  pod(X0, -5.93, x1, y1, zs, dk); pod(-6.07, -7.62, x1, -5.93, zs, dk); pod(X0, -5.93, x1, y1, zs - .22, {...SP, n: [0, 0, -1]}); b.q([X0, y1, zs - .22], [x1, y1, zs - .22], [x1, y1, zs], [X0, y1, zs], {l: 'drewno', c: '#8a5f3e', n: [0, 1, 0]});
  b.q([x0, ya, P0 - .7], [x0, -5.93, P0 - .7], [x0, -5.93, zs - .1], [x0, ya, P0], {l: 'malowane', c: '#9c5f45', n: [-1, 0, 0]});  
  pod(X0, -3.4, x0, -2.0, P0, dk); pod(x0, ya, x1, -2.0, P0, dk); for (let i = 0; i < 4; i++) { const y = -3.4 - i * .275, z = P0 - i * .17; b.q([X0, y, z - .17], [x0, y, z - .17], [x0, y, z], [X0, y, z], {c: '#cdbb9c', n: [0, -1, 0]}); pod(X0, y - .275, x0, y, z - .17, {c: '#d8c8aa'}); } pod(X0, -6.3, x0, -4.5, .02, {l: 'plytki', c: '#c9b494'});
   
  const dr = {l: 'drewno', c: CZ}, por = (P, Q, m) => { b.belka([P[0], P[1], P[2] + .95], [Q[0], Q[1], Q[2] + .95], .07, .06, {...dr, konce: 1}); b.belka([P[0], P[1], P[2] + .08], [Q[0], Q[1], Q[2] + .08], .05, .05, dr); for (let i = 1; i < m; i++) { const f = i / m, [x, y, z] = [0, 1, 2].map(k => P[k] + (Q[k] - P[k]) * f); b.tocz(x, y, [[.014, z + .08], [.026, z + .3], [.013, z + .5], [.013, z + .94]], J, 4); } }, sl = (x, y, z, w = 1.1) => { b.kl(x - .055, y - .055, z, x + .055, y + .055, z + w, dr); b.kula(x, y, z + w + .05, .06, .06, .065, {l: 'drewno', c: '#a8683f'}, 7, 4); };
  const xb = x0 + .05, xt = X1 - .05, xl = X0 - .06; sl(xb, ya + .08, P0); sl(xb, y1 - .06, zs - .25, 1.35); por([xb, ya, P0 + .16], [xb, y1, zs], 14); por([xt, y1, zs + .1], [xt, y0, P1], 14);
  b.g = 'pietro'; for (const [x, y] of [[xt, y0 + .02], [xl, y0], [-4.86, y0], [xl, -5.8], [-4.86, -5.93], [-5.71, -5.93]]) sl(x, y, P1); por([xt, y0, P1], [-4.92, y0, P1], 8); por([xl, y0, P1], [xl, -5.8, P1], 17); por([-4.86, y0, P1], [-4.86, -5.93, P1], 17); por([-5.71, -5.93, P1], [-4.86, -5.93, P1], 5);
  b.zderz(x0 - .02, y1, x0 + .1, ya + .12, 0, 5.7, 'balustrada'); b.zderz(x0 - .02, -6.4, x0 + .1, y1, 0, 2.5, 'mur'); b.zderz(xt, y0 - .05, -4.86, y0 + .05, P1 - .3, 5.7, 'balustrada'); b.zderz(xl - .05, -5.93, xl + .05, y0, P1 - .3, 5.7, 'balustrada'); b.zderz(-4.92, -5.93, -4.8, y0, P1 - .3, 5.7, 'balustrada'); b.zderz(-5.77, -5.98, -4.80, -5.88, P1 - .3, 5.7, 'balustrada');
}
function wiezba(b) {
  b.g = 'pietro'; const D = {l: 'deski', c: '#dcb08a'}, R = {l: 'drewno', c: '#b98a68'}, e = 1e-4;
   
  const cz = (P, os, k = .613, zn = 1) => { const V = P.map(([x, y]) => [x, y, os === 'y' ? ZK - k * Math.abs(y) : ZK - k * Math.abs(x - .1)]), l = Math.hypot(1, k); b.q(...V, {...D, n: os === 'y' ? [0, -zn * k / l, -1 / l] : [-zn * k / l, 0, -1 / l], uv: V.map(p => os === 'y' ? [p[1] * l, p[0]] : [p[0] * l, p[1]]), gest: .8}); };
  for (const [a, c] of [[-12.77, -5.77], [6.03, 13.03]]) { cz([[a, 0], [a, -5.93], [c, -5.93], [c, 0]], 'y', .613, -1); cz([[a, 0], [a, 5.9], [c, 5.9], [c, 0]], 'y', .613, 1); }
  for (const [xs, zn] of [[-5.77, -1], [6.03, 1]]) { const m = (xs + .1) / 2, h = Math.abs(xs - .1); cz([[xs, 0], [xs, -h], [m, -h / 2], [.1, 0]], 'y', .613, -1); cz([[.1, 0], [xs, -h], [xs, -7.62], [.1, -7.62]], 'x', .613, zn); }
  for (const [xk, xs, zn] of [[2.49, 6.03, 1], [-2.30, -5.77, -1]]) { const yk = Math.abs(xk - .1) * .644 / .613, zc = ZK - .644 * Math.abs(xk - .1); cz([[xs, yk], [xs, 5.9], [xk, 5.9], [xk, yk]], 'y'); cz([[xs, 0], [xs, yk], [xk, yk], [.1, 0]], 'y'); cz([[.1, 0], [xk, yk], [xk, 7.09], [.1, 7.09]], 'x', .644, zn); b.q([xk, yk, zc], [xk, (yk + 5.9) / 2, ZK - .613 * (yk + 5.9) / 2], [xk, 5.9, ZK - .613 * 5.9], [xk, 5.9, zc], {l: 'deski', c: '#c79a6c', n: [-zn, 0, 0]}); } void e;
   
  for (const x of [-12.2, -11, -9.8, -8.6, -7.4, -6.2, 6.5, 7.7, 8.9, 10.1, 11.3, 12.5]) { for (const k of [-1, 1]) b.belka([x, k * .02, ZK - .08], [x, k * 5.9, ZK - .08 - .613 * 5.88], .12, .16, {...R, bez: '2'}); b.belka([x, -3.9, 7.22], [x, 3.9, 7.22], .1, .16, R); }
  for (const y of [-7.3, -6.3]) for (const [k, l] of [[-1, 5.85], [1, 5.9]]) b.belka([.1 + k * .02, y, ZK - .08], [.1 + k * l, y, ZK - .08 - .613 * l], .12, .16, {...R, bez: '2'});
  for (const k of [-1, 1]) { b.belka([-12.75, k * 2.95, 7.06], [k < 0 ? -2.9 : -2.55, k * 2.95, 7.06], .18, .2, R); b.belka([k < 0 ? 3.1 : 2.7, k * 2.95, 7.06], [13.0, k * 2.95, 7.06], .18, .2, R); } b.belka([-12.75, 0, ZK - .14], [13, 0, ZK - .14], .14, .2, R);
  for (const [x, y, z] of [[-10.4, -2.95, 0], [-10.4, 2.95, 0], [-5.2, 2.95, 0], [-2.95, -2.95, -1], [3.15, -2.95, 1], [6.6, -2.95, 0], [6.6, 2.95, 0], [10.4, -2.95, 0], [10.4, 2.95, 0], [2.9, 2.95, 1], [-2.75, 2.95, -1]]) { b.kl(x - .1, y - .1, P1, x + .1, y + .1, 6.98, {...R, bez: 'dg'}); b.zderz(x - .1, y - .1, x + .1, y + .1, P1, 7, 'slup'); for (const k of [-1, 1]) if (!z || k === z) b.belka([x + k * .08, y, 6.3], [x + k * .62, y, 6.95], .1, .1, R); }
   
  for (const [x, y, a, c] of [[-9.7, 2.3, .62, .32], [-1.5, 1.5, .43, .31]]) { b.kl(x - a, y - c, P1, x + a, y + c, polac(x, y) + .3, {l: 'cegla', c: '#ffe0cc', bez: 'dg'}); b.zderz(x - a, y - c, x + a, y + c, P1, 9, 'komin'); }
}
