




import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
import {M} from '../mapa.js';
import {Zbior, Widok, ustawGrunt, materialy, kolor, P as PASY, losy, mix, gl, RAD, PI, TAU, sin, cos, min, max, abs, hypot, floor, round, ceil, atan2} from '../miejsca/baza.js';
import {tekst} from '../miejsca/napisy.js';
import {plyta} from '../miejsca/ogrod.js';
import {kleby} from '../miejsca/ogien.js';

const O0 = M.obiekty.find(o => o.id === 'ruina_glazy') || {x: 134.2, y: 75.2, kat: -6};
export const GDZIE = {x: O0.x, y: O0.y, kat: O0.kat || 0, z: -1.98}, A = 6.5, B = 5.75, GR = .72;
const C0 = cos(GDZIE.kat * RAD), S0 = sin(GDZIE.kat * RAD);

export const naPlan = (x, y) => [GDZIE.x + x * C0 - y * S0, GDZIE.y + x * S0 + y * C0];
const naSwiat = (x, y, z) => { const [a, b] = naPlan(x, y); return new T.Vector3(a - OX, GDZIE.z + z, OY - b); };



const MURY = [
  {n: 'S', a: [-A, -B], b: [A, -B], P: [[0, 2.45], [.8, 2.5], [1.6, 2.05], [3, 2.25], [4.4, 1.95], [5.6, 2.4], [7.2, 2.1], [8.6, 2.42], [10, 2], [11.3, 2.3], [12, 2.9], [12.6, 3.3], [13, 3.3]]},
  {n: 'E1', a: [A, -B], b: [A, B], P: [[0, 3.3], [.5, 3.3], [.8, 2.7], [1.1, 2.1], [1.5, 1.6], [2, 1.15], [3.6, 1.05], [4.2, 1.35], [4.4, 2.55], [5.2, 2.7]], cegla: [[4.4, 5.2]]},
  {n: 'E2', a: [A, -B], b: [A, B], P: [[7.6, 2.3], [8.3, 2.15], [8.6, 1.5], [9.8, 1.7], [10.4, 2.3], [10.9, 2.9], [11.5, 3]], cegla: [[7.6, 8.3]]},
  {n: 'N1', a: [A, B], b: [-A, B], P: [[0, 3], [.5, 3], [.9, 2.2], [1.4, 1.15], [2, .55], [3, .6], [3.3, 1.15], [4.4, 1.35], [6.4, 1.3], [7.2, 1.5], [7.6, 1.3]], cegla: [[4.5, 6.2]]},
  {n: 'N2', a: [A, B], b: [-A, B], P: [[10.7, 1.55], [11.4, 1.8], [12, 2.3], [13, 2.5]]},
  {n: 'W', a: [-A, B], b: [-A, -B], P: [[0, 2.5], [.7, 2.5], [1.4, 1.95], [3, 2.05], [3.25, .95], [4.7, .95], [4.95, 2.1], [6.4, 1.9], [8, 2.2], [9.5, 2], [11.5, 2.45]], cegla: [[2.2, 3.1]]},
];

const jas = (c, k) => { const q = new T.Color(c); return [q.r * k, q.g * k, q.b * k]; };
const lam = (P, s) => { for (let i = 1; i < P.length; i++) if (s <= P[i][0]) return mix(P[i - 1][1], P[i][1], (s - P[i - 1][0]) / (P[i][0] - P[i - 1][0] || 1)); return P[P.length - 1][1]; };
const kier = m => { const L = hypot(m.b[0] - m.a[0], m.b[1] - m.a[1]), u = [(m.b[0] - m.a[0]) / L, (m.b[1] - m.a[1]) / L]; return {L, u, N: [u[1], -u[0]]}; };
const KAMIENIE = ['#c4b9a6', '#b0a89a', '#c99a86', '#bfa78f', '#a3a49c', '#d2a993', '#c7b79c', '#a98a7c', '#b7b3a4', '#8f938f'], ZAPR = '#c2b59d', CEG = ['#ab6c52', '#bd9468', '#9f5f49'], MECH = kolor('#7f9150');
const JAK = {S: [1, 1, 2.1, 1.5], E1: [2, 2, 1.1, 1.2], E2: [2, 1, 1.1, 1.2], N1: [2, 1, 1.2, 1.4], N2: [2, 1, 1.1, 1.2], W: [1, 1, 1.6, 1.3]};
const PRZEJSCIA = {wschod: [A, .65], polnoc: [-2.65, B]};


function kamien(z, P, N, g, c, kl = 2, mech = 0, ton = z.los(.86, 1.1), szew = z.los(.014, .026), obl = 1) {
  const n = P.length, C = [0, 1, 2].map(e => P.reduce((q, p) => q + p[e] / n, 0)), k = kolor(c), u0 = z.los(0, 4), poz = abs(N[2]) > .7;
  const w = (p, sk, d, t, j) => { const q = [0, 1, 2].map(e => p[e] - C[e]), l = hypot(...q) || 1, y = poz ? .4 : q[2] / l, m = mech * gl((y - .1) / .5), f = d ? z.los(-.09, .09) : 0; return z.v(...[0, 1, 2].map(e => C[e] + q[e] * sk + N[e] * d), ...[0, 1, 2].map(e => N[e] * (1 - t * obl * .5) + q[e] / l * t * obl + (e === 2 ? f : f * .6 * (1 - abs(N[e])))), u0 + (abs(N[0]) > .7 ? q[1] : q[0]) * sk, min(.97, max(.03, .5 - (poz ? q[1] : q[2]) * sk * .8)), PASY.kamien, k.map((v, e) => mix(v, MECH[e], m)), ton * j * (1 + y * .13)); };
  const O = P.map(p => w(p, 1 - min(.12, (szew && szew + z.los(0, .012)) / (hypot(p[0] - C[0], p[1] - C[1], p[2] - C[2]) || 1)), 0, .85, .66)); if (kl < 2) { const s = z.v(...[0, 1, 2].map(e => C[e] + N[e] * g), ...N, u0, .5, PASY.kamien, k, ton * 1.05); for (let i = 0; i < n; i++) z.tr(O[i], O[(i + 1) % n], s); return; }
  const sk = z.los(.68, .78), I = P.map(p => w(p, sk + z.los(-.03, .03), g * z.los(.7, 1.25), .34, 1.03)); for (let i = 0; i < n; i++) { const f = (i + 1) % n; z.tr(O[i], O[f], I[f]); z.tr(O[i], I[f], I[i]); } for (let i = 1; i < n - 1; i++) z.tr(I[0], I[i], I[i + 1]);
}
const otoczka = L => { const Q = [...L].sort((a, b) => a[0] - b[0] || a[1] - b[1]), pol = Q => { const S = []; for (const p of Q) { while (S.length > 1) { const [a, b] = S.slice(-2); if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 1e-4) break; S.pop(); } S.push(p); } S.pop(); return S; }; return [...pol(Q), ...pol(Q.reverse())]; };

function lico(z, pt, N, L, h, S, jak, g) {
  const M = [], R = .72, h0 = h, pt0 = pt, L0 = L; L = L0 * R; h = s => h0(s / R); pt = (s, y) => pt0(s / R, y); { const j = jak; jak = (s, y) => j(s / R, y); } let hm = 0; for (let s = 0; s <= L; s += .2) hm = max(hm, h(s));  for (let y = -.18; y < hm;) { const r = (.52 - .16 * min(1, max(0, y) / 2)) * S * z.los(.75, 1.25); let s = -z.los(0, .6) * r; while (s < L) { const w = r * z.los(.5, 2.1); M.push([s + w / 2, y + r / 2 + z.los(-.27, .27) * r, w * w * .2]); s += w; } y += r; }
  for (const [x, y, w] of M) {
    let P = [[max(0, x - 1.3), y - .9], [min(L, x + 1.3), y - .9], [min(L, x + 1.3), y + .9], [max(0, x - 1.3), y + .9]]; if (P[1][0] <= P[0][0]) continue;
    for (const [a, b, v] of M) { const dx = a - x, dy = b - y; if ((!dx && !dy) || abs(dx) > 2.6 || abs(dy) > 1.8) continue; const d = (a * a + b * b - v - x * x - y * y + w) / 2, f = p => p[0] * dx + p[1] * dy - d, Q = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], e = f(p), o = f(q); if (e <= 0) Q.push(p); if (e * o < 0) { const t = e / (e - o); Q.push([mix(p[0], q[0], t), mix(p[1], q[1], t)]); } } P = Q; if (P.length < 3) break; } if (P.length < 3) continue;

    const x0 = min(...P.map(p => p[0])), x1 = max(...P.map(p => p[0])); let uskok = 0, gdzie = 0; for (let s = x0; s < x1 - .02; s += .05) { const r = abs(h(min(x1, s + .16)) - h(s)); if (r > uskok) { uskok = r; gdzie = s + .08; } }
    const tnij = zn => { const Q = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], e = (p[0] - gdzie) * zn, o = (q[0] - gdzie) * zn; if (e >= 0) Q.push(p); if (e * o < 0) Q.push([gdzie, mix(p[1], q[1], e / (e - o))]); }); return Q; }; if (uskok > .22 && y > -.1) { for (const zn of [1, -1]) { const Q = tnij(zn); if (Q.length > 2) poloz(Q); } } else poloz(P);
  }
  function poloz(P) {
    const cs = P.reduce((q, p) => q + p[0] / P.length, 0), kr = min(h(min(L, max(0, cs))), ...P.map(p => h(p[0]) + .28)) + z.los(-.1, .12), Q = otoczka(P.map(([s, v]) => [s, max(-.2, min(v, kr + z.los(-.03, .03), h(s) + .06))])).filter((p, i, W) => { const q = W[(i + 1) % W.length]; return hypot(p[0] - q[0], p[1] - q[1]) > .1 * S; }); if (Q.length < 3) return; let pole = 0, sr = 0; Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; pole += (p[0] * q[1] - q[0] * p[1]) / 2; sr = max(sr, ...Q.map(q => hypot(p[0] - q[0], p[1] - q[1])), 0); }); if (pole / sr < .12 || Q.some((p, i) => { const q = Q[(i + 1) % Q.length]; return (p[1] + q[1]) / 2 > h((p[0] + q[0]) / 2) + .14; })) return;
    const xs = Q.map(p => p[0]), ys = Q.map(p => p[1]), sz = max(...xs) - min(...xs), wy = max(...ys) - min(...ys), kl = jak(cs, (max(...ys) + min(...ys)) / 2); if (!kl || sz < .17 || wy < .15) return; kamien(z, Q.map(p => pt(...p)), N, g * z.los(.75, 1.35) * min(1.15, .55 + min(sz, wy)), z.z(...KAMIENIE), kl, z.l() < .2 || kr - max(...ys) < .15 && z.l() < .4 ? z.los(.4, .9) : 0);
  }
}

const LATY = {S: [[9.9, 10.9]], N1: [[4.5, 6.2]], W: [[2.2, 3.1], [7.2, 8]]};
function mury(z) {
  for (const m of MURY) {
    const {L, u, N} = kier(m), p = (s, w, d = 0) => [m.a[0] + u[0] * s + N[0] * d, m.a[1] + u[1] * s + N[1] * d, w], s0 = m.P[0][0], s1 = m.P[m.P.length - 1][0], w = (R, s) => R?.some(([a, b]) => s > a && s < b), ceg = s => w(m.cegla, s), wn = s => ceg(s) || w(LATY[m.n], s);
    const G = [...m.P.map(q => q[0]), ...(m.cegla || []).flat(), ...(LATY[m.n] || []).flat()].sort((a, b) => a - b).filter((s, i, W) => !i || s - W[i - 1] > .04), K = []; for (let i = 1; i < G.length; i++) { const [a, b] = [G[i - 1], G[i]], n = max(1, round((b - a) / (abs(lam(m.P, b) - lam(m.P, a)) > (b - a) ? .4 : 1.2))); for (let k = 0; k < n; k++) K.push(a + (b - a) * k / n); } K.push(s1);
    const h = K.map(s => lam(m.P, s) - .05 + (s > s0 + .2 && s < s1 - .2 ? z.los(-.07, .07) : 0)), D = -.25; let pop = 0;
    const lice = (a, b, c, d, cg, rz) => { const ton = z.los(.95, 1.05), k = z.z(...CEG); cg ? z.quad(a, b, c, d, {c: k, t: 'mur', rz, j: .12}) : z.osobno(() => z.quad(a, b, c, d, {c: ZAPR, t: 'gladkie', rz: 1, ton}), () => z.quad(a, b, c, d, {c: '#b9b2a6', t: 'otoczaki', rz: 1, ton})); };
    for (let i = 0; i < K.length - 1; i++) {
      const a = K[i], b = K[i + 1], st = abs(lam(m.P, b) - lam(m.P, a)) > (b - a) * .9, sr = (h[i] + h[i + 1]) / 2, ha = st ? sr : h[i], hb = st ? sr : h[i + 1], q = {c: ZAPR, t: 'kamien', rz: 1, j: .1}, s = (a + b) / 2;
      lice(p(a, D), p(b, D), p(b, hb), p(a, ha), ceg(s), max(1, round((ha + .25) / .5))); lice(p(b, D, -GR), p(a, D, -GR), p(a, ha, -GR), p(b, hb, -GR), wn(s), 4);
      if (i && abs(ha - pop) > .03) ha > pop ? z.quad(p(a, pop, -GR), p(a, pop), p(a, ha), p(a, ha, -GR), q) : z.quad(p(a, ha), p(a, ha, -GR), p(a, pop, -GR), p(a, pop), q); pop = hb;
      z.quad(p(a, ha), p(b, hb), p(b, hb, -GR), p(a, ha, -GR), st ? {c: z.z(...KAMIENIE), t: 'kamien', rz: 1} : {c: z.z('#7c8a47', '#8a9450', '#6d8040'), t: 'slama', rz: 1, j: .14});
    }
    const hk = h[h.length - 1], kon = (s, f, s2, W) => { ceg(s) ? z.quad(...W, {c: CEG[f], t: 'mur', rz: 5}) : z.quad(...W, {c: ZAPR, t: 'kamien', rz: 2}); }; kon(s0 + .1, 0, s0, [p(s0, D, -GR), p(s0, D), p(s0, h[0]), p(s0, h[0], -GR)]); kon(s1 - .1, 2, s1, [p(s1, D), p(s1, D, -GR), p(s1, hk, -GR), p(s1, hk)]);

    const H = s => lam(m.P, s) - .02, rog = (s, d) => (s0 < .1 && s < d) || (s1 > L - .1 && s > s1 - d), [zw, we, Sz, Sw] = JAK[m.n]; z.blisko(() => {
      lico(z, (s, y) => p(s + s0, y), [...N, 0], s1 - s0, s => H(s + s0), Sz, s => ceg(s + s0) || rog(s + s0, .7) ? 0 : zw, .13); lico(z, (s, y) => p(s1 - s, y, -GR), [-N[0], -N[1], 0], s1 - s0, s => H(s1 - s), Sw, (s, y) => ceg(s1 - s) || wn(s1 - s) && y < H(s1 - s) - .25 || rog(s1 - s, .9) || (m.n === 'S' && y < 1.7 && (s1 - s > 7 && s1 - s < 10.9 || s1 - s > 3.1 && s1 - s < 5.5)) || (m.n === 'W' && y < .45 && s1 - s > 1.9 && s1 - s < 3.8) ? 0 : we, .11);
      for (const [s, z1, k] of [[s0, h[0], -1], [s1, hk, 1]]) if (!ceg(s - k * .1) && !(s < .1 || s > L - .1)) for (let y = -.15; y < z1 - .1;) { const r = min(z1 + .06 - y, z.los(.38, .66)), Q = [[0, y], [-GR, y + z.los(-.05, .05)], [-GR, y + r], [0, y + r - z.los(0, .06)]].map(([d, w]) => p(s, w, d)); kamien(z, k > 0 ? Q : [Q[1], Q[0], Q[3], Q[2]], [u[0] * k, u[1] * k, 0], .13, z.z(...KAMIENIE)); y += r; }
    });

    for (let s = s0 + .5; s < s1 - .3; s += z.los(1.7, 3.2)) if (!ceg(s) && !ceg(s - .3) && !ceg(s + .3)) z.glaz(...p(s, lam(m.P, s) + .04, -GR / 2 + z.los(-.16, .16)), z.los(.2, .46), z.los(.2, .34), z.los(.14, .3), {d: 0, c: z.z(...KAMIENIE), mech: .55});
  }

  for (const [x, y, H, sx, sy] of [[A, -B, 3.62, -1, 1], [A, B, 3.2, -1, -1], [-A, B, 2.62, 1, -1], [-A, -B, 2.6, 1, 1]]) {
    let w = -.2, i = 0; while (w < H - .1) { const hh = min(H - w, z.los(.34, .8)), k = 1 - gl((w - 1.4) / 2.4) * .42, dx = (i % 2 ? 1.3 : .74) * k * z.los(.88, 1.1), dy = (i % 2 ? .74 : 1.3) * k * z.los(.88, 1.1), x0 = x + sx * (dx / 2 - z.los(.03, .14)), y0 = y + sy * (dy / 2 - z.los(.03, .14)), c = z.z('#b0afa9', '#bcb0a2', '#a3a5a3', '#c2a292'), ton = z.los(.92, 1.08), R = [[-1, -1], [1, -1], [1, 1], [-1, 1]], rr = (a, zz) => R.map(([p, q]) => [x0 + p * dx / 2 + z.los(-a, a), y0 + q * dy / 2 + z.los(-a, a), zz + z.los(-a, a) * .7]), Dl = rr(.05, w), Gr = rr(.08, w + hh);
      z.osobno(() => { for (let e = 0; e < 4; e++) { const f = (e + 1) % 4, N = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][e], zew = e === 0 ? sy > 0 : e === 1 ? sx < 0 : e === 2 ? sy < 0 : sx > 0; kamien(z, [Dl[e], Dl[f], Gr[f], Gr[e]], N, zew ? .07 : .04, c, zew ? 2 : 1, 0, ton, 0, .55); } kamien(z, Gr, [0, 0, 1], .05, c, 1, .5, ton, 0); }, () => z.box(x0, y0, w, dx, dy, hh, {c, t: 'kamien', ton})); w += hh; i++; }
    z.glaz(x + sx * .28, y + sy * .28, H, .3, .26, .13, {d: 0, mech: .9});
  }

  z.glaz(-A + 1.55, B + .15, .5, .72, .4, .62, {c: '#b7806f', lod: 1, kat: 10}); z.glaz(A + .55, B + .5, .15, .62, .42, .5, {c: '#a9675c', lod: 1, kat: 40, mech: .2});
  for (const [x, y, n, r] of [[4.2, B + .6, 6, 1], [A + .75, -2.5, 3, .8], [-5.3, B + .9, 3, .6], [2.4, B + .55, 2, .7]]) for (let i = 0; i < n; i++) { const s = z.los(.16, .38); z.glaz(x + z.los(-r, r), y + z.los(-.35, .35), -.1 + s * .4, s * 1.1, s, s * .8, {d: 0, c: z.z(...KAMIENIE, '#b7806f'), mech: z.l() < .5 ? .6 : 0}); }

  z.quad([-A + GR, -B + GR, 0], [A - GR, -B + GR, 0], [A - GR, B - GR, 0], [-A + GR, B - GR, 0], {c: jas('#dcae80', 1.55), t: 'mur', rz: 11, j: .04});
  const [ex, ey] = PRZEJSCIA.wschod, [nx, ny] = PRZEJSCIA.polnoc, G = {c: '#b7ab97', t: 'mur', rz: 2};
  z.quad([ex - GR, ey - 1.18, .005], [ex + .1, ey - 1.18, .005], [ex + .1, ey + 1.18, .005], [ex - GR, ey + 1.18, .005], G); z.quad([ex + .1, ey - 1.18, .005], [ex + 1.1, ey - 1.05, -.2], [ex + 1.1, ey + 1.05, -.2], [ex + .1, ey + 1.18, .005], G);
  z.quad([nx - 1.5, ny - GR, .005], [nx + 1.5, ny - GR, .005], [nx + 1.5, ny + .1, .005], [nx - 1.5, ny + .1, .005], G); z.quad([nx - 1.5, ny + .1, .005], [nx + 1.5, ny + .1, .005], [nx + 1.3, ny + 1.2, -.2], [nx - 1.3, ny + 1.2, -.2], G);
}


const DX = 7.75, DY = 7.05, ZO = 4.3, ZK = 5.95, zD = y => ZK - (ZK - ZO) * abs(y) / DY, SX = [-4.4, 0, 4.4], SY = 3.6, STAL = '#46534f', DREW = '#c98f58', MOS = '#d2a54a', SW = .62;
function dach(z) {
  const PY = [2.15, 5.05], AR = 1.5, OBR = '#5d6d6a', gora = p => [p[0], p[1], p[2] + .07], dol = p => [p[0], p[1], p[2] - .1];
  for (const s of [-1, 1]) {
    for (const y of PY) { const h = zD(y) - .42; z.belka([-DX + .25, s * y, h], [DX - .25, s * y, h], .14, {c: jas(DREW, 1.25), kon: '#e6bd86'}, .32); }
    for (let i = 0; i < 10; i++) { const x = -DX + .3 + i * (2 * DX - .6) / 9; z.belka([x, s * .06, zD(.06) - .19], [x, s * (DY - .12), zD(DY - .12) - .19], .08, {c: jas('#d49b62', 1.3), kon: '#e6bd86'}, .17); }
    const y0 = s * SW, y1 = s * DY, a = [-DX, y1, ZO], b = [DX, y1, ZO], c = [DX, y0, zD(SW)], d = [-DX, y0, zD(SW)], Q = s < 0 ? [a, b, c, d] : [b, a, d, c];
    z.quad(...Q.map(gora), {c: '#93a5a2', t: 'metal', rz: 1, j: .03}); z.quad(dol(Q[1]), dol(Q[0]), dol(Q[3]), dol(Q[2]), {c: jas('#f2ac66', 1.95), t: 'deski', rz: 5, j: .03}); z.quad(dol(Q[0]), dol(Q[1]), gora(Q[1]), gora(Q[0]), {c: OBR}); for (const [e, f] of [[Q[1], Q[2]], [Q[3], Q[0]]]) z.quad(dol(e), dol(f), gora(f), gora(e), {c: OBR});

    z.osobno(() => { const e = .034; for (let i = 0; i <= 12; i++) { const x = -DX + .03 + i * (2 * DX - .06) / 12; for (const [f, g, ef, eg, k] of [[x - .016, x, 0, e, '#a9b9b5'], [x, x + .016, e, 0, '#74868a']]) { const zz = ZO + .07, zw = zD(SW) + .07, P = [[f, y1, zz + ef], [g, y1, zz + eg], [g, y0, zw + eg], [f, y0, zw + ef]]; s < 0 ? z.quad(...P, {c: k}) : z.quad(P[1], P[0], P[3], P[2], {c: k}); } } });
    z.rura([[-DX - .05, s * (DY + .07), ZO + .02], [DX + .05, s * (DY + .07), ZO - .06]], .075, 6, {c: OBR, t: 'metal'});
  }

  z.belka([-DX + .15, 0, ZK - .22], [DX - .15, 0, ZK - .22], .11, {c: STAL, t: 'metal'}, .26); z.blisko(() => { for (let i = 0; i < 10; i++) { const x = -DX + .3 + i * (2 * DX - .6) / 9; for (const e of [-1, 1]) z.quad([x + e * .047, -e * .27, ZK - .38], [x + e * .047, e * .27, ZK - .38], [x + e * .047, e * .27, ZK - .17], [x + e * .047, -e * .27, ZK - .17], {c: STAL, t: 'metal', rz: 1}); } });

  const zs = zD(SW) + .13, zg = ZK + .3; for (const s of [-1, 1]) z.szyba(...(s < 0 ? [[-DX + .1, -SW - .06, zs], [DX - .1, -SW - .06, zs], [DX - .1, 0, zg], [-DX + .1, 0, zg]] : [[DX - .1, SW + .06, zs], [-DX + .1, SW + .06, zs], [-DX + .1, 0, zg], [DX - .1, 0, zg]]), {c: '#a9c4c2'});
  for (let i = 0; i < 6; i++) { const x = -DX + .14 + i * (2 * DX - .28) / 5; for (const s of [-1, 1]) z.belka([x, s * (SW + .08), zs + .02], [x, 0, zg + .03], .05, {c: STAL, t: 'metal', bezk: 1}); } z.belka([-DX, 0, zg + .05], [DX, 0, zg + .05], .12, {c: STAL, t: 'metal'}, .06);

  for (const x of SX) for (const sy of [-1, 1]) {
    const y = sy * SY; z.rura([[x, y, -.05], [x, y, 2.95]], .068, 8, {c: STAL, t: 'metal'}); z.tocz(x, y, 2.86, [[.07, 0], [.125, .1], [.05, .24]], 6, {c: STAL, t: 'metal'}); z.walec(x, y, -.02, .23, .1, 8, {c: '#aaa396', t: 'beton'});
    z.blisko(() => { z.box(x, y, .08, .3, .3, .022, {c: STAL, t: 'metal'}); for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; z.tocz(x + cos(a) * .17, y + sin(a) * .17, .1, [[.03, 0], [0, .05]], 3, {c: MOS, t: 'metal'}); } for (const q of [0, PI / 2]) z.wiel([[x + cos(q) * .068, y + sin(q) * .068, .1], [x + cos(q) * .15, y + sin(q) * .15, .1], [x + cos(q) * .068, y + sin(q) * .068, .34]], {c: STAL, dwa: 1}); });
    for (const ax of [-1, 1]) for (const py of PY) { const e = [x + ax * AR, sy * py, zD(py) - .6]; z.rura([[x + ax * .05, y + (sy * py - y) * .05, 3.02], e], [.04, .03], 4, {c: STAL, t: 'metal', bezk: 1}); z.blisko(() => { z.box(e[0], e[1], e[2] - .05, .15, .18, .28, {c: STAL, t: 'metal'}); if (py < 3) z.rura([[e[0], e[1] - .13, e[2] - .01], [e[0], e[1] + .13, e[2] - .01]], .034, 3, {c: MOS, t: 'metal', bezk: 1}); }); }
  }

  z.blisko(() => { for (const x of [SX[0], SX[2]]) { z.rura([[x, -SY, 2.98], [x, SY, 2.98]], .011, 4, {c: STAL, bezk: 1}); z.rura([[x, -.14, 2.98], [x, .14, 2.98]], .024, 6, {c: MOS, t: 'metal'}); } });

  const lx = DX - .15, ly = DY + .07; z.blisko(() => { for (let i = 0; i < 9; i++) z.tocz(lx, ly, ZO - .35 - i * .42, [[.012, 0], [.058, .12]], 4, {c: '#b97a4e', t: 'metal'}); z.rura([[lx, ly, ZO], [lx, ly, .3]], .008, 3, {c: '#8a5a3c', bezk: 1}); });
  z.tocz(lx, ly, -.2, [[.34, 0], [.44, .16], [.45, .4], [.36, .42], [.3, .34], [0, .32]], 10, {c: '#8f9598', t: 'kamien'}); z.szyba([lx - .23, ly - .23, .15], [lx + .23, ly - .23, .15], [lx + .23, ly + .23, .15], [lx - .23, ly + .23, .15], {c: '#5f8f8a'});
}


const PIE = {x: 1.15, y: B - GR, w: .95, g: 1.02}, uPiec = {value: new T.Vector2()};
class Swiatla {
  constructor() { this.p = []; this.c = []; this.m = []; }
  
  quad(z, L, k, k2 = k, mig = 0) { const a = new T.Color(k), b = new T.Color(k2), P = L.map(q => z.punkt(...q)); for (const i of [0, 1, 2, 0, 2, 3]) { const q = i < 2 ? a : b; this.p.push(P[i].x, P[i].y, P[i].z); this.c.push(q.r, q.g, q.b); this.m.push(mig); } }
  kula(z, x, y, h, r, k) { const a = new T.OctahedronGeometry(r, 0).attributes.position, P = z.punkt(x, y, h), q = new T.Color(k); for (let i = 0; i < a.count; i++) { this.p.push(P.x + a.getX(i), P.y + a.getY(i) * 1.3, P.z + a.getZ(i)); this.c.push(q.r, q.g, q.b); this.m.push(0); } }
  siatka(uW) {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setAttribute('mig', new T.Float32BufferAttribute(this.m, 1)); g.computeBoundingSphere();
    const m = new T.Mesh(g, new T.ShaderMaterial({name: 'ruina_swiatla', uniforms: {...S.U, uW, uZar, uPiec}, side: T.DoubleSide,
      vertexShader: 'attribute vec3 color; attribute float mig; varying vec3 vC, vP; varying float vM; void main(){ vC=color; vM=mig; vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }',
      fragmentShader: `uniform sampler2D uPedzel; uniform float uCzas,uW,uZar; uniform vec2 uPiec; uniform vec3 uMgla,uPolcien; uniform vec4 uMglaP; varying vec3 vC, vP; varying float vM;
void main(){ float vm=min(vM,1.); float n=texture2D(uPedzel,(vP.xy+vP.z*vec2(.7,.2))*.4+vec2(0.,-uCzas*.05*vm)).g-.5; vec3 k=vC*(1.+n*(.25+vm*.7))*(1.+vm*.12*sin(uCzas*7.3)*sin(uCzas*4.1)); k*=mix(uPolcien*.95,vec3(1.02),clamp(uW+vm*(.4+uZar*.6),0.,1.))*(1.+uZar*vm*.3); if(vM>1.5) k=mix(vec3(.028,.02,.022),vC*(1.+n*.9)*(1.+.12*sin(uCzas*7.3)*sin(uCzas*4.1)),vM>2.5?uPiec.y:uPiec.x);
 float od=distance(cameraPosition,vP); k=mix(k,uMgla,(1.-exp(-max(od-uMglaP.x,0.)*uMglaP.y))*.8); gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}`})); m.name = 'ruina_swiatla'; m.userData.styl = false; return m;
  }
}


const DRZWI = [-1.11, -.33, 1.74];

function drzwi() {
  const w = DRZWI[1] - DRZWI[0] - .02, h = DRZWI[2] - .02, z = new Zbior('ruina_drzwi'), pas = PASY.deski, k = jas('#b0713f', 1.15), T2 = L => L.map(p => new T.Vector2(...p)), hx = w / 2, hz = 1.36, ser = [[0, -.12], [.11, .03], [.09, .1], [.03, .1], [0, .06], [-.03, .1], [-.09, .1], [-.11, .03]].map(([x, y]) => [hx + x, hz + y]), ob = [[.01, .01], [w, .01], [w, h], [.01, h]], tr = T.ShapeUtils.triangulateShape(T2(ob), [T2(ser)]), W = [...ob, ...ser];
  z.w(OX, OY, 0, 0, () => { for (const [y, s] of [[-.06, -1], [0, 1]]) { const I = W.map(([x, q]) => z.v(x, y, q, 0, s, 0, q, min(.98, x / w), pas, k)); for (const [a, b, c] of tr) { const P = [W[a], W[b], W[c]], ccw = (P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0]) > 0; ccw === s < 0 ? z.tr(I[a], I[b], I[c]) : z.tr(I[a], I[c], I[b]); } }
    z.quad([w, -.06, .01], [w, 0, .01], [w, 0, h], [w, -.06, h], {c: k}); z.quad([.01, 0, .01], [.01, -.06, .01], [.01, -.06, h], [.01, 0, h], {c: k}); for (const q of [.24, 1.52]) z.quad([.01, -.07, q], [.6, -.07, q + .02], [.6, -.07, q + .06], [.01, -.07, q + .09], {c: '#2c2a2e'}); z.belka([w - .1, -.1, .72], [w - .1, -.1, 1.1], .04, {c: MOS, t: 'metal'}); });
  const b = z.K.baza, g = new T.BufferGeometry(); for (const [n, a, i] of [['position', b.p, 3], ['normal', b.n, 3], ['uv', b.u, 2], ['color', b.c, 3]]) g.setAttribute(n, new T.Float32BufferAttribute(a, i)); g.setIndex(b.i); const m = new T.Mesh(g, materialy().bryla); m.name = 'ruina_drzwi'; m.userData.styl = false; m.receiveShadow = true;
  m.position.copy(naSwiat(SAU.x - DRZWI[0], SAU.y + SAU.g / 2 + .005, .18)); m.userData.kat0 = m.rotation.y = (GDZIE.kat + 180) * RAD; return m;
}
const SAU = {x: -2.2, y: -3.62, w: 3, g: 2.5};
function sauna(z, sw) {
  const {x, y, w, g} = SAU, a = w / 2, f = g / 2, D = jas('#7d5038', 1.25), R = jas('#a0683f', 1.2), zp = .18, h = 2.05, hk = 3.25;
  z.w(x, y, 0, 180, () => {
    z.box(0, 0, -.02, w + .3, g + .3, zp, {c: '#a09a8f', t: 'kamien'}); const de = {c: D, t: 'deski', j: .06}, V = {obr: true, rz: 5};
    const [d0, d1, dh] = DRZWI, ry = -f + .92; z.quad([-a, -f, zp], [d0, -f, zp], [d0, -f, h], [-a, -f, h], {...de, obr: true, rz: 1}); z.quad([d1, -f, zp], [a, -f, zp], [a, -f, h], [d1, -f, h], {...de, obr: true, rz: 3}); z.quad([d0, -f, zp + dh], [d1, -f, zp + dh], [d1, -f, h], [d0, -f, h], {...de, rz: 1});

    sw.quad(z, [[d0, ry, zp], [d1, ry, zp], [d1, ry, h], [d0, ry, h]], '#8a3512', '#f08a32', .8); const wn = {c: jas('#8a4a28', 1.5), t: 'deski'}; z.quad([d0, -f, zp], [d0, ry, zp], [d0, ry, h], [d0, -f, h], wn); z.quad([d1, ry, zp], [d1, -f, zp], [d1, -f, h], [d1, ry, h], wn); z.quad([d0, ry, h], [d1, ry, h], [d1, -f, h], [d0, -f, h], wn);
    z.blisko(() => { const px = (d0 + d1) / 2 + .1, pf = ry - .4; z.box(px, ry - .2, zp, .5, .4, .62, {c: '#3a3032', t: 'metal', pom: 't'}); sw.quad(z, [[px - .17, pf - .006, zp + .14], [px + .17, pf - .006, zp + .14], [px + .14, pf - .006, zp + .44], [px - .14, pf - .006, zp + .44]], '#d8300a', '#ff9a24', 1); for (const [q, r, e] of [[-.12, .15, .1], [.13, .13, .09], [.02, .12, .2]]) z.glaz(px + q, ry - .2, zp + .6 + e, r, .14, .12, {d: 0, c: '#a08f86'}); }); z.wiel([[-a, -f, h], [a, -f, h], [0, -f, hk]], {c: jas('#6d4430', 1.25), t: 'deski'}); z.quad([a, f, zp], [-a, f, zp], [-a, f, h], [a, f, h], {...de, rz: 3}); z.wiel([[a, f, h], [-a, f, h], [0, f, hk]], {c: D});
    z.quad([a, -f, zp], [a, f, zp], [a, f, h], [a, -f, h], {...de, ...V}); z.quad([-a, f, zp], [-a, -f, zp], [-a, -f, h], [-a, f, h], {...de, ...V});

    const ok = .28, za = h - ok * (hk - h) / a, fy = -f - .75, by = f + .12, up = p => [p[0], p[1], p[2] + .09]; for (const s of [-1, 1]) { const P = [[s * (a + ok), fy, za], [s * (a + ok), by, za], [0, by, hk], [0, fy, hk]], q = s > 0 ? P : [P[1], P[0], P[3], P[2]]; z.quad(...q.map(up), {c: '#7f8a5a', t: 'trzcina', rz: 4, j: .06}); z.quad(q[1], q[0], q[3], q[2], {c: '#b98556', t: 'deski', rz: 3}); z.quad(...(s > 0 ? [P[3], P[0], up(P[0]), up(P[3])] : [P[0], P[3], up(P[3]), up(P[0])]), {c: R, dwa: 1}); z.quad(q[0], q[1], up(q[1]), up(q[0]), {c: R}); z.belka([s * (a + .05), fy + .1, zp], [s * (a + .05), fy + .1, za + .12], .1, {c: R}); }

    const wx = .58, ww = .56, w0 = zp + .72, w1 = zp + 1.68, yw = -f - .012; sw.quad(z, [[wx - ww, yw, w0], [wx + ww, yw, w0], [wx + ww, yw, w1], [wx - ww, yw, w1]], '#ff6a14', '#ffb440', 1); for (const [q, d] of [[w0 - .05, .08], [w1 - .02, .09]]) z.box(wx, yw - .03, q, 2 * ww + .16, .1, d, {c: R}); for (const e of [-1, 0, 1]) z.box(wx + e * (ww + .02), yw - .03, w0, e ? .08 : .045, .09, w1 - w0, {c: R});
    z.blisko(() => { const c = {c: '#8a3d18', ton: .9}, pol = (x0, x1, q, d) => z.quad([x0, yw - .006, q], [x1, yw - .006, q], [x1, yw - .006, q + d], [x0, yw - .006, q + d], c); pol(wx - ww, wx + ww, w0 + .2, .07); pol(wx + .02, wx + ww, w0 + .48, .06); z.tocz(wx - .3, yw - .02, w0 + .27, [[.11, 0], [.13, .1], [.08, .2], [0, .23]], 6, {...c, sp: [1, .1]}); });
    z.box(.58, fy + .42, zp + .02, 1.1, .34, .4, {c: '#c48c55', t: 'deski'}); z.quad([-a - .1, fy, .16], [a + .1, fy, .16], [a + .1, -f, .16], [-a - .1, -f, .16], {c: '#b98556', t: 'deski', rz: 3}); z.box(0, fy + .06, -.02, w + .2, .1, .19, {c: R});
    const u = .62, v0 = 2.12, v1 = 2.42; z.box(0, -f - .04, v0 - .03, 1.32, .05, .36, {c: '#e9d7ae'}); z.obraz([-u, -f - .072, v0], [u, -f - .072, v0], [u, -f - .072, v1], [-u, -f - .072, v1], tekst('SAUNA', 192, 48, '#e9d7ae', '#8a3d18', 36));

    z.blisko(() => { const wia = (X, Y, Z, s) => { z.tocz(X, Y, Z, [[.13 * s, 0], [.16 * s, .24 * s], [.14 * s, .24 * s], [.12 * s, .16 * s], [0, .16 * s]], 8, {c: '#b98556', t: 'belka'}); z.tocz(X, Y, Z + .15 * s, [[.152 * s, 0], [.157 * s, .03 * s]], 8, {c: MOS, t: 'metal'}); }; wia(-.2, fy + .35, .17, 1.15); z.rura([[-.2, fy + .35, .4], [-.08, fy + .1, .62]], .012, 4, {c: '#d9b27c'}); wia(.16, fy + .42, zp + .42, .34); });
  });

  const kx = x - .75, ky = y - .35, kz = zD(ky); z.rura([[kx, ky, 2.5], [kx, ky, kz + 1.35]], .085, 8, {c: '#33383a', t: 'metal'}); z.tocz(kx, ky, kz + .02, [[.3, 0], [.22, .14], [.1, .2]], 8, {c: '#5d6d6a', t: 'metal'}); z.tocz(kx, ky, kz + 1.36, [[.06, 0], [.2, .06], [0, .2]], 8, {c: '#33383a', t: 'metal'}); z.dym(kx, ky, kz + 1.5, .5, {ile: 7, wys: 4.6, siny: .12});

  const px = -5, py = -2.6; for (const s of [-1, 1]) z.belka([px, py + s * .5, 0], [px, py + s * .5, 2.5], .09, {c: '#b98556'}); z.belka([px, py - .66, 2.5], [px, py + .66, 2.5], .1, {c: '#b98556'}, .12); z.w(px + .08, py, 2.06, 0, () => { z.tocz(0, 0, 0, [[0, 0], [.17, 0], [.22, .34], [.19, .34], [.17, .26], [0, .26]], 10, {c: '#c48c55', t: 'belka'}); z.tocz(0, 0, .24, [[.208, 0], [.215, .04]], 10, {c: MOS, t: 'metal'}); }, {ry: 14}); z.box(px + .1, py, 0, .9, 1, .06, {c: '#a5764c', t: 'deski', rz: 5});
  z.blisko(() => { z.rura([[px + .2, py + .2, 2.3], [px + .25, py + .22, 1.1]], .012, 4, {c: '#e6dcc4'}); z.tocz(px + .25, py + .22, 1.02, [[0, 0], [.035, .03], [.035, .07], [0, .1]], 6, {c: '#c4513a'}); });

  z.w(-.27, -2.25, 0, -90, () => { z.belka([0, 0, 1.72], [1.1, 0, 1.72], .05, {c: '#b98556'}); for (const e of [0, 1.1]) z.belka([e, 0, 0], [e, 0, 1.78], .06, {c: '#b98556'}); for (const [e, b, l, k] of [[.08, .4, 1.05, '#e8b04a'], [.54, .28, .66, '#5f9aa0'], [.88, .09, .2, '#d9604a']]) for (const s of [-1, 1]) { const L = [[e, s * .035, 1.74 - l], [e + b, s * .035, 1.74 - l], [e + b, 0, 1.755], [e, 0, 1.755]]; z.plotno(...(s < 0 ? L : [L[1], L[0], L[3], L[2]]), {c: k, nu: 1, nv: 2, fal: (u, v) => (1 - v) * .1}); } });

  z.osobno(() => { for (let k = 0; k < 3; k++) for (let i = 0; i < 10 - (k > 1 ? 3 : k % 2); i++) { const Y = 1.95 + i * .204 + (k % 2) * .1 + (k > 1 ? .3 : 0), X = -5.22 + z.los(-.04, .06), Z = .11 + k * .18; if (k > 1 || !i || i > 7) z.rura([[X, Y, Z], [-5.72, Y, Z]], .102, 5, {c: '#7d6048', t: 'kora', bezk: 1}); z.wiel(Array.from({length: 5}, (_, q) => [X, Y + cos(q / 5 * TAU) * .102, Z + sin(q / 5 * TAU) * .102]), {c: jas(z.z('#e0bd86', '#d3a86e', '#e9cc9c'), 1.2)}); } }, () => z.box(-5.48, 2.8, 0, .46, 1.9, .6, {c: '#c9a26c', t: 'kora'})); z.box(-4.55, 2.7, 0, .42, .42, .42, {c: '#8a6a48', t: 'kora', gora: {c: '#dfb983', t: 'gladkie'}});
}



export const PIEC = {p: naPlan(PIE.x, PIE.y - PIE.g - 1.1), kat: GDZIE.kat + 90, paszcza: [...naPlan(PIE.x, PIE.y - PIE.g), GDZIE.z + 1.1]};
let lampaPieca;

export const ustawPiec = ({ogien, lampka} = {}) => { if (ogien != null) uPiec.cel.x = ogien; if (lampka != null) uPiec.cel.y = lampka; }; uPiec.cel = new T.Vector2();
function piec(z, sw) {
  const {w, g} = PIE, C = ['#b0704f', '#a5634a', '#bb8057'], f = -g, n = 8, zp = .98, luk = (rx, rz, i) => { const a = PI * (1 - i / n); return [cos(a) * rx, zp + sin(a) * rz]; };
  z.w(PIE.x, PIE.y, 0, 0, () => {
    z.quad([-w, f, -.05], [w, f, -.05], [w, f, .7], [-w, f, .7], {c: ZAPR, t: 'kamien', rz: 1}); z.blisko(() => lico(z, (s, y) => [s - w, f, y], [0, -1, 0], 2 * w, () => .66, .85, () => 2, .09)); for (const s of [-1, 1]) z.quad(...(s > 0 ? [[w, f, -.05], [w, 0, -.05], [w, 0, zp], [w, f, zp]] : [[-w, 0, -.05], [-w, f, -.05], [-w, f, zp], [-w, 0, zp]]), {c: '#b5aa98', t: 'kamien', rz: 1});
    for (const s of [-1, 1]) z.quad(...[[s < 0 ? -w : .42, f, .7], [s < 0 ? -.42 : w, f, .7], [s < 0 ? -.42 : w, f, zp], [s < 0 ? -w : .42, f, zp]], {c: C[0], t: 'mur', rz: 1});
    for (let i = 0; i < n; i++) { const [a, b, c, d] = [luk(.42, .32, i), luk(.42, .32, i + 1), luk(w, .78, i + 1), luk(w, .78, i)], P = (q, y) => [q[0], y, q[1]]; z.quad(P(a, f), P(b, f), P(c, f), P(d, f), {c: C[i % 3], t: 'mur', rz: 2, obr: false}); z.quad(P(d, f - .02), P(c, f - .02), P(c, 0), P(d, 0), {c: C[(i + 1) % 3], t: 'mur', rz: 2, obr: false}); z.quad(P(b, f), P(a, f), P(a, f + .5), P(b, f + .5), {c: '#5a4038', t: 'mur', rz: 1}); }
    sw.quad(z, [[-.42, f + .5, .7], [.42, f + .5, .7], [.4, f + .5, 1.32], [-.4, f + .5, 1.32]], '#f03c06', '#ff8a1c', 2); z.quad([-.42, f, .7], [.42, f, .7], [.42, f + .5, .7], [-.42, f + .5, .7], {c: '#6b5148', t: 'mur', rz: 1});
    z.box(0, f - .12, .62, 1.3, .32, .09, {c: '#a9a196', t: 'kamien', spod: 1}); z.box(.28, -.32, 1.5, .56, .52, 1.32, {c: C[1], t: 'mur', rz: 0}); z.box(.28, -.32, 2.82, .7, .66, .1, {c: '#a9a196', t: 'kamien', spod: 1});

    z.w(-.45, f - .02, .72, -118, () => { z.box(.21, 0, 0, .42, .035, .52, {c: '#3d3a3d', t: 'metal', spod: 1}); z.box(.33, .035, .24, .05, .05, .05, {c: MOS, t: 'metal'}); }); z.rura([[0, f, 1.62], [0, f - .16, 1.66]], .014, 3, {c: '#2c2a2e', bezk: 1}); for (const [a, b] of [[-.05, 0], [0, -.05]]) sw.quad(z, [[a, f - .16 + b, 1.48], [-a, f - .16 - b, 1.48], [-a, f - .16 - b, 1.62], [a, f - .16 + b, 1.62]], '#ffb04a', '#ffe0a0', 3); z.tocz(0, f - .16, 1.62, [[.08, 0], [0, .07]], 5, {c: '#33383a'});
    z.blisko(() => { z.belka([w + .16, f + .1, 0], [w + .06, f + .32, 1.5], .035, {c: '#c9a26c', bezk: 1}); z.belka([w + .06, f + .32, 1.45], [w + .03, f + .39, 1.95], .26, {c: '#d3ae78'}, .025); z.tocz(.36, f - .13, .71, [[.15, 0], [.17, .05], [.1, .13], [0, .15]], 7, {c: '#c98a4a', sp: [1, .75]}); });
    lampaPieca = {p: z.punkt(0, f - .35, 1.15), kolor: '#ff8a34', r: .01, moc: 0}; z.lampy.push(lampaPieca);
  });
}


export const AUTOMATY = {
  kawa: {nazwa: 'Kawa', podpowiedz: 'Nalej kawę', x: 1.12, y: -4.52, napoj: '#5b3420', kubek: '#f4ead2', swiatlo: '#ffb45e'},
  kola: {nazwa: 'Kola', podpowiedz: 'Nalej kolę', x: 2.4, y: -4.52, napoj: '#4a2018', kubek: '#f2a33a', swiatlo: '#ff8f6a'},
  woda: {nazwa: 'Woda', podpowiedz: 'Nalej wodę', podpowiedzKon: 'Napój konia', x: 3.72, y: -4.52, napoj: '#8fd0dc', kubek: '#dff1ee', swiatlo: '#7fd6d8'},
};
const NIS = {z: 1.02, h: .42, w: .46}, PRZOD = .38;
function automat(z, sw, id) {
  const a = AUTOMATY[id], [c, c2] = {kawa: ['#ecd9ae', '#8a4f30'], kola: ['#8f3a55', '#f0b95a'], woda: ['#3f8f92', '#e9d7ae']}[id], W = .98, G = .76, f = -PRZOD, H = 1.86;
  z.w(a.x, a.y, 0, 180, () => {
    z.blisko(() => { for (const s of [-1, 1]) for (const q of [-1, 1]) z.tocz(s * .38, q * .26, 0, [[.055, 0], [.065, .14]], 4, {c: MOS, t: 'metal'}); }); z.box(0, 0, .06, .7, .5, .08, {c: '#2c2027', pom: 'g'});
    z.fbox(0, 0, .13, W, G, H - .13, .07, {c: jas(c, 1.3), j: .05}); z.box(0, 0, .3, W + .02, G + .02, .1, {c: c2}); z.box(0, 0, H - .37 + .26, W + .02, G + .02, .05, {c: c2});

    const y = f - .005, n0 = NIS.z, n1 = n0 + NIS.h, nw = NIS.w / 2, w0 = id === 'woda' ? .695 : .62; z.quad([-nw, y, n0], [nw, y, n0], [nw, y, n1], [-nw, y, n1], {c: '#2c2027'}); sw.quad(z, [[-nw + .03, y - .004, n0 + .05], [nw - .03, y - .004, n0 + .05], [nw - .05, y - .004, n1 - .03], [-nw + .05, y - .004, n1 - .03]], a.swiatlo, '#ffe9b4');
    for (const s of [-1, 1]) z.box(s * (nw + .02), y - .03, n0, .05, .12, NIS.h, {c: c2}); z.box(0, y - .03, n1, NIS.w + .1, .14, .05, {c: c2}); z.box(0, y - .1, n0 - .05, NIS.w + .12, .26, .05, {c: '#8a9496', t: 'metal', spod: 1}); z.rura([[0, y - .1, n1], [0, y - .1, n1 - .08]], .028, 6, {c: MOS, t: 'metal'});
    for (const s of [-1, 1]) z.w(s * .24, f, n1 + .19, 0, () => { z.tocz(0, 0, 0, [[.115, 0], [.115, .05], [.09, .06]], 8, {c: MOS, t: 'metal'}); z.tocz(0, 0, .045, [[.092, 0], [0, .006]], 8, {c: '#fdf6e4'}); }, {rx: 90});
    z.obraz([-.36, y - .002, w0], [.36, y - .002, w0], [.36, y - .002, w0 + .23], [-.36, y - .002, w0 + .23], tekst(a.nazwa.toUpperCase(), 160, 52, id === 'kawa' ? c2 : c, '#fff0cf', 38)); z.w(.4, f - .01, .92, 0, () => z.tocz(0, 0, 0, [[.05, 0], [.05, .03], [0, .045]], 8, {c: '#d9604a'}), {rx: 90});
    if (id === 'kawa') {
      for (const s of [-1, 1]) z.rura([[s * .02, y - .12, n1 + .055], [s * .14, y - .13, n1 + .03], [s * .27, y - .11, n1 + .05], [s * .36, y - .08, n1 + .14]], [.045, .05, .032, .01], 5, {c: '#6b3a22', t: 'kora'});
      z.tocz(-.18, .02, H, [[.27, 0], [.29, .1], [.26, .3], [.12, .42], [.05, .46], [.05, .52], [0, .54]], 8, {c: '#c9784a', t: 'metal'}); z.rura([[-.18, .02, H + .5], [-.18, -.05, H + .68], [.05, -.1, H + .7], [.1, -.1, H + .55]], .028, 5, {c: MOS, t: 'metal'});
      z.tocz(.25, -.02, H, [[.2, 0], [.2, .03], [.07, .05], [.12, .1], [.19, .24], [.2, .34], [.17, .34], [.14, .27], [0, .27]], 8, {c: '#fdf6e4'}); z.tocz(.25, -.02, H + .275, [[.16, 0], [0, .004]], 10, {c: '#5b3420'}); z.rura([[.42, -.02, H + .3], [.53, -.02, H + .27], [.5, -.02, H + .14], [.38, -.02, H + .13]], .022, 5, {c: '#fdf6e4'});
    } else if (id === 'kola') {
      z.w(-.12, 0, H - .02, 0, () => { z.tocz(0, 0, 0, [[.2, 0], [.235, .06], [.235, .3], [.18, .42], [.2, .5], [.1, .72], [.075, .86], [.085, .88], [.085, .94], [0, .94]], 8, {c: '#5a2436', t: 'metal'}); z.tocz(0, 0, .16, [[.242, 0], [.242, .14]], 8, {c: '#f0b95a'}); z.tocz(0, 0, .92, [[.115, 0], [.1, .06], [0, .075]], 8, {c: '#f0b95a', plaskie: 1}); }, {ry: -9});
      z.tocz(.33, -.02, H, [[.1, 0], [.1, .05], [.07, .05]], 8, {c: MOS, t: 'metal'}); sw.quad(z, [[.27, -.095, H + .05], [.39, -.095, H + .05], [.39, -.095, H + .7], [.27, -.095, H + .7]], '#c4513a', '#f7b56a'); for (const e of [-1, 1]) z.rura([[.33 + e * .068, -.09, H + .04], [.33 + e * .068, -.09, H + .7]], .012, 4, {c: MOS, bezk: 1}); z.box(.33, 0, H + .05, .13, .15, .65, {c: '#a8483a'}); z.tocz(.33, -.02, H + .7, [[.08, 0], [.1, 0], [.1, .05], [0, .11]], 8, {c: MOS, t: 'metal'});
      z.wiel([[-.08, y - .24, n0 - .1], [0, y - .24, n0 - .13], [.08, y - .24, n0 - .1], [.1, y - .235, n0 - .012], [-.1, y - .235, n0 - .012]], {c: '#e8705a', dwa: 1});
    } else {
      z.w(0, 0, H + .24, 0, () => { z.tocz(0, 0, -.42, [[0, 0], [.2, 0], [.27, .2], [.28, .42], [.27, .64], [.2, .84], [0, .84]], 8, {c: '#b98556', t: 'deski'}); for (const e of [-.3, -.02, .25]) z.tocz(0, 0, e, [[.272, 0], [.284, .05]], 8, {c: MOS, t: 'metal'}); }, {ry: 90}); z.rura([[-.5, 0, 1.2], [-.54, 0, 1.62], [-.58, -.05, 1.7], [-.68, -.3, 1.62], [-.7, -.42, 1.35]], [.035, .035, .03, .026, .03], 6, {c: '#d9604a', t: 'metal'}); z.tocz(-.7, -.43, 1.27, [[0, 0], [.045, .03], [.045, .08], [0, .11]], 7, {c: '#fdf6e4'});
      const ky = f - .5, L = 1.34, g = .62, h = .66; for (const [X, Y, dx, dy] of [[0, -g / 2 + .06, L, .12], [0, g / 2 - .06, L, .12], [-L / 2 + .06, 0, .12, g - .24], [L / 2 - .06, 0, .12, g - .24]]) z.box(X, ky + Y, 0, dx, dy, h, {c: '#9aa0a0', t: 'kamien', j: .04}); z.szyba([-L / 2 + .1, ky - g / 2 + .1, h - .1], [L / 2 - .1, ky - g / 2 + .1, h - .1], [L / 2 - .1, ky + g / 2 - .1, h - .1], [-L / 2 + .1, ky + g / 2 - .1, h - .1], {c: '#5fa6b0'}); z.rura([[.42, y + .02, .93], [.42, y - .3, .94], [.42, y - .36, .82]], .035, 6, {c: MOS, t: 'metal'}); z.glaz(L / 2 + .1, ky - .2, .05, .16, .14, .12, {d: 0, mech: .8});
    }
  }); z.lampy.push({p: z.punkt(a.x, a.y + 1.1, 1.5), kolor: a.swiatlo, r: 3.6, moc: 1});
}


const LATARNIE = [[-4.65, B - .35, 1.68, 1], [-.65, B - .35, 1.42, 1], [A - .35, -.95, 2.62, .9], [A - .35, 2.2, 2.32, .9], [3.1, 2.75, .77, .75], [-A + .35, 1.8, .97, 1]];
function sprzety(z, sw) {

  z.box(5.35, -2.95, .4, .42, 2.3, .07, {c: '#c48c55', t: 'deski', spod: 1}); for (const e of [-3.85, -2.05]) z.box(5.35, e, 0, .34, .2, .4, {c: '#8f9598', t: 'kamien'});
  z.tocz(3.1, 2.7, .62, [[.3, 0], [.68, 0], [.7, .13], [.66, .16], [.1, .15], [0, .1]], 11, {c: '#b0a798', t: 'kamien'}); z.tocz(3.1, 2.7, 0, [[.3, 0], [.2, .3], [.26, .62]], 6, {c: '#8a6a48', t: 'kora'}); for (const [x, y] of [[2.1, 2.3], [3.5, 1.65], [4.05, 3.25]]) z.tocz(x, y, 0, [[.23, 0], [.2, .44, '#e0bd86'], [0, .45]], 7, {c: '#7d6048', t: 'kora'});
  z.blisko(() => { for (const [x, y, c] of [[3.3, 2.5, '#f4ead2'], [2.75, 2.9, '#f2a33a']]) z.tocz(x, y, .77, [[.03, 0], [.05, .1], [.04, .1], [0, .03]], 8, {c}); });
  for (const [x, y, h, s] of LATARNIE) { POSWIATY.push([z.punkt(x, y, h + .16), 1.3 * s]); z.w(x, y, h, 20, () => { const a = .07 * s, t = .26 * s; z.box(0, 0, 0, .2 * s, .2 * s, .04, {c: '#33383a'}); for (const [p, q, r, o] of [[-a, -a, a, -a], [a, -a, a, a], [a, a, -a, a], [-a, a, -a, -a]]) sw.quad(z, [[p, q, .04], [r, o, .04], [r, o, t], [p, q, t]], '#ffc266', '#ff9a3c', .5); z.tocz(0, 0, t, [[.15 * s, 0], [.05 * s, .1 * s], [.03 * s, .12 * s], [0, .15 * s]], 4, {c: '#33383a', plaskie: 1, faza: 45}); }); }

  const luk = (a, b, zw, n) => { const L = Array.from({length: n + 1}, (_, i) => { const t = i / n; return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t) - zw * 4 * t * (1 - t)]; }); z.blisko(() => z.rura(L, .009, 3, {c: '#2c2a2e', bezk: 1})); L.slice(1, -1).forEach(p => { sw.kula(z, p[0], p[1], p[2] - .06, .05, '#ffc05a'); POSWIATY.push([z.punkt(p[0], p[1], p[2] - .06), .6]); }); }; luk([-4.4, 3.6, 2.9], [0, -3.6, 2.9], .32, 8); luk([0, -3.6, 2.9], [4.4, 3.6, 2.9], .32, 8);
  z.lampy.push({p: z.punkt(-1.2, -1.3, 1.5), kolor: '#ff9a42', r: 7, moc: 1.5}, {p: z.punkt(1.4, 1, 2.7), kolor: '#ffc97a', r: 10, moc: 1.6}, {p: z.punkt(-2.6, B + .5, 1.7), kolor: '#ffb45e', r: 6.5, moc: 1.4});
}

function pnacza(z) {
  const l = losy(613), L = [], kw = [], kepa = (m, sr, szer, h0, h1, ile, kwiaty) => { const {L: D, u, N} = kier(m); for (let i = 0; i < ile; i++) { const t = (i + .5) / ile, w = szer * (1 - t * .45), s = min(D - .1, max(.1, sr + (l() - .5) * 2 * w)), h = mix(h0, min(h1, lam(m.P, s) + .12), t), d = .12 + l() * .14, x = m.a[0] + u[0] * s + N[0] * d, y = m.a[1] + u[1] * s + N[1] * d; L.push([x, y, h, N[0], N[1], .42 + l() * .3]); if (l() < kwiaty) kw.push([x + N[0] * .12, y + N[1] * .12, h + (l() - .5) * .3, N]); } };
  kepa(MURY[1], .9, .9, .1, 3.4, 48, .34); kepa(MURY[2], 8.3, .75, .1, 2.2, 42, .3); kepa(MURY[0], 4.6, 1.8, .1, 2.5, 50, .1); kepa(MURY[4], 12.1, .75, .1, 2.6, 42, 0); kepa(MURY[5], 9.6, 1.6, .1, 2.4, 52, 0); kepa(MURY[3], 2.4, .8, .05, .9, 24, .3);

  for (const [m, od, ko, n] of [[MURY[0], 10.4, 13, 26], [MURY[2], 9.4, 11.4, 34], [MURY[5], 5, 7.4, 22], [MURY[3], .1, 1.4, 16]]) { const {L: D, u, N} = kier(m); for (let i = 0; i < n; i++) { const t = (i + l()) / n, s = min(D - .02, max(.02, mix(od, ko, .5 + (l() - .5) * (1.05 - t * .55)))), h = t * lam(m.P, s); L.push([m.a[0] + u[0] * s + N[0] * (.15 + l() * .07), m.a[1] + u[1] * s + N[1] * (.15 + l() * .07), h, N[0], N[1], .3 + l() * .16, .15, 1]); } }
  for (const [x, y, s] of [[-5.45, .55, .6], [5.45, 4.55, .75], [4.6, 4.8, .55], [1.4, B + .4, .7], [A + .45, 3.4, .75], [A + .45, -4.6, .8], [-A - .4, 2.4, .7], [-4.6, B + .5, .6], [A + .4, -.9, .5]]) for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + l(), g0 = abs(x) < A - .5 && abs(y) < B - .5 ? .02 : -.12, c = cos(a), d = sin(a); L.push([x + c * .2 * s, y + d * .2 * s, g0 + .24 * s, c, d, s * (.62 + l() * .2), .75, 1]); }
  for (let i = 0; i < 16; i++) { const a = i * 2.4; L.push([4.4 + cos(a) * .13, 3.6 + sin(a) * .13, .2 + i * .19, cos(a), sin(a), .34 + l() * .16]); }
  z.blisko(() => { for (const [x, y, h, N] of kw) { const a = l() * .6, r = .062 + l() * .04, b = z.K.blisko, pt = (f, R) => [x - N[1] * cos(f) * R + N[0] * .03, y + N[0] * cos(f) * R + N[1] * .03, h + sin(f) * R], n = [N[0], N[1], .25], sr = z.v(x + N[0] * .07, y + N[1] * .07, h, ...n, 0, .5, 0, kolor('#cfd49a'), 1.1), O = Array.from({length: 8}, (_, i) => z.v(...pt(i / 8 * TAU + a, r * (i % 2 ? .98 : 1.16)), ...n, 0, .5, 0, kolor('#fbf6e8'), 1.12)); for (let i = 0; i < 8; i++) z.tr(sr, O[i], O[(i + 1) % 8]); } });
  const g = new T.PlaneGeometry(1, 1), m = new T.InstancedMesh(g, S.materialLisci({wind: {sila: .05, od: -.6, do: .6}}), L.length), q = new T.Quaternion(), up = new T.Vector3(0, 0, 1), m4 = new T.Matrix4(), kk = new T.Color(); g.setAttribute('color', new T.Float32BufferAttribute([1, 1, 1, 1, 1, 1, .7, .7, .7, .7, .7, .7], 3));
  for (let i = L.length - 1; i > 0; i--) { const j = floor(l() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } L.forEach(([x, y, h, a, b, r, ku = .35, od = 0], i) => { const n = new T.Vector3(a * C0 - b * S0, ku, -(a * S0 + b * C0)).normalize(); q.setFromUnitVectors(up, n).multiply(new T.Quaternion().setFromAxisAngle(up, l() * TAU)); m.setMatrixAt(i, m4.compose(naSwiat(x, y, h), q, new T.Vector3(r, r, r))); const t = .26 + l() * .3; m.setColorAt(i, od ? kk.setRGB(t * .42, t * .74, t * .36) : kk.setRGB(t * .85, t, t * .6)); });
  m.computeBoundingSphere(); m.name = 'ruina_pnacza'; m.userData.styl = false; m.receiveShadow = true; m.userData.pelna = L.length; return m;
}


const JEST_POMOST = false;
const POMOST = {id: 'pomost_ruina', a: [146.7, 80.3], b: [152.3, 83.6], szer: 2, h: -2.12};
function doWody(z, H) {
  if (!M.drogi.some(d => d.id === 'sciezka_ruina')) { const P = [naPlan(A + 1.2, .75), [142.55, 76.55], [143.35, 78.2], [144.3, 79.3]], sp = []; for (let i = 1; i < P.length; i++) { const L = hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), n = round(L / .62); for (let k = 0; k < n; k++) sp.push([mix(P[i - 1][0], P[i][0], k / n), mix(P[i - 1][1], P[i][1], k / n), atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0])]); } z.blisko(() => sp.forEach(([x, y, k], i) => plyta(z, x - sin(k) * (i % 2 ? .3 : -.3), y + cos(k) * (i % 2 ? .3 : -.3), H, z.los(.34, .44), i % 4 === 0))); }
  if (!JEST_POMOST) return; const {a, b, szer, h} = POMOST, L = hypot(b[0] - a[0], b[1] - a[1]), kat = atan2(b[1] - a[1], b[0] - a[0]) / RAD, gotowy = M.pomosty.some(p => p.id === POMOST.id), y0 = -szer / 2;
  z.w(a[0], a[1], h, kat, () => {
    if (!gotowy) { const D = '#9c744c'; for (const s of [-1, 1]) { z.belka([0, s * (szer / 2 - .2), -.14], [L, s * (szer / 2 - .2), -.14], .12, {c: '#7a5a3e'}, .18); for (const x of [2.2, 4.2, L - .15]) z.bal([x, s * (szer / 2 - .1), -1.7], [x, s * (szer / 2 - .1), x > L - 1 ? .72 : -.02], .09, {c: '#6b523c'}); } z.osobno(() => { for (let x = .1; x < L; x += .2) z.box(x, z.los(-.02, .02), -.05, .18, szer + z.los(-.06, .04), .05, {c: D, t: 'belka', obr: true, rz: 1, j: .25}); }, () => z.box(L / 2, 0, -.05, L, szer, .05, {c: D, t: 'deski'})); z.quad([-.5, y0, -.16], [.02, y0, 0], [.02, -y0, 0], [-.5, -y0, -.16], {c: D, t: 'deski'}); }

    z.box(L - 1.4, y0 + .24, .38, 1.4, .34, .06, {c: '#c48c55', t: 'deski', spod: 1}); for (const e of [-.5, .5]) z.box(L - 1.4 + e, y0 + .24, 0, .1, .3, .38, {c: '#7a5a3e'}); z.plotno([L - 1.1, y0 + .04, .02], [L - .8, y0 + .04, .02], [L - .8, y0 + .09, .45], [L - 1.1, y0 + .09, .45], {c: '#e8b04a', nu: 1, nv: 2, fal: (u, v) => (1 - v) * .2});
    z.blisko(() => { for (const s of [-1, 1]) z.rura([[L - .05, .45 + s * .22, .55], [L + .12, .45 + s * .22, .5], [L + .12, .45 + s * .22, -.95]], .025, 6, {c: '#b9c2c2', t: 'metal'}); for (const e of [-.18, -.45, -.72]) z.box(L + .12, .45, e, .1, .44, .035, {c: '#c48c55', spod: 1}); });
  });
}


const uW = {value: 0}, uMoc = {value: new T.Vector4(0, 1, 0, 0)}, uZar = {value: 0}, uIskry = {value: new T.Vector3()};
const POSWIATY = [];
function drobinki() {
  const l = losy(77), P = [], W = [], K = AUTOMATY, dod = (p, typ, sk, wys, n, roz) => { for (let i = 0; i < n; i++) { P.push(p.x + (l() - .5) * roz, p.y, p.z + (l() - .5) * roz, (i + l() * .6) / n); W.push(typ, sk, wys, l()); } };
  dod(naSwiat(K.kawa.x, K.kawa.y + PRZOD + .1, NIS.z + .16), 0, .16, .75, 9, .05); dod(naSwiat(K.kola.x - .33, K.kola.y + .115, 1.93), 1, .03, .58, 12, .05); dod(naSwiat(SAU.x + .62, SAU.y + SAU.g / 2 + .1, .3), 2, .26, 1.15, 14, .4); Object.values(K).forEach((a, i) => dod(naSwiat(a.x, a.y + PRZOD + .16, NIS.z + .2), 5, .075, i, 6, .02)); dod(naSwiat(K.woda.x - .42, K.woda.y + PRZOD + .37, .58), 3, .035, .32, 16, .12);
  for (const [p, r] of POSWIATY) { P.push(p.x, p.y, p.z, 0); W.push(4, r, 0, l()); }
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('gdzie', new T.InstancedBufferAttribute(new Float32Array(P), 4)); g.setAttribute('wym', new T.InstancedBufferAttribute(new Float32Array(W), 4)); g.instanceCount = W.length / 4;
  const m = new T.Mesh(g, new T.ShaderMaterial({name: 'ruina_drobinki', uniforms: {...S.U, uMoc, uW, uIskry}, transparent: true, depthWrite: false, vertexShader: `attribute vec4 gdzie, wym; uniform float uCzas; uniform vec4 uMoc; uniform vec3 uIskry; uniform float uW; varying vec2 vU; varying float vA, vT; void main(){ vU=position.xy; vT=wym.x; float t=wym.x, isk=wym.z<.5?uIskry.x:wym.z<1.5?uIskry.y:uIskry.z, moc=t<.5?uMoc.x:t<1.5?uMoc.y:t<2.5?uMoc.z:t<3.5?uMoc.w:t<4.5?uW:step(.001,isk), sz=t<.5?.32:t<1.5?.4:t<2.5?.3:1.5, f=fract(uCzas*sz+gdzie.w); vec3 p=gdzie.xyz; float r=wym.y;
 if(t>4.5){ float a=gdzie.w*6.283, e=1.-(1.-isk)*(1.-isk); p+=vec3(cos(a)*.42,sin(a)*.36+.14-isk*isk*.2,0.)*e+vec3(${(-S0).toFixed(3)},0.,${(-C0).toFixed(3)})*.1*e; r*=1.-isk*.6; vA=1.-isk*isk; } else if(t>.5&&t<1.5){ p.y+=f*wym.z; vA=.9; } else if(t>3.5){ vA=.9+.1*sin(uCzas*5.+wym.w*30.); } else if(t>2.5){ float a=wym.w*6.283; p+=vec3(cos(a)*f*.3,wym.z*(f-f*f)*3.2,sin(a)*f*.3); vA=1.-f; } else { p+=vec3(sin(f*4.+wym.w*20.)*.12,f*wym.z,cos(f*3.+wym.w*14.)*.12)*vec3(r*2.,1.,r*2.); if(t>1.5) p+=vec3(${(-S0).toFixed(3)},0.,${(-C0).toFixed(3)})*f*1.1+vec3(.5*f,0.,0.); r*=.6+f*1.8; vA=smoothstep(0.,.15,f)*(1.-f)*.62; }
 vA*=moc; vec4 q=viewMatrix*vec4(p,1.); if(t>3.5) q.z+=.12; q.xy+=position.xy*r*step(.01,moc); gl_Position=projectionMatrix*q; }`,
    fragmentShader: `uniform sampler2D uPedzel; varying vec2 vU; varying float vA, vT; uniform vec3 uCienG; void main(){ float d=length(vU)*2.; vec3 k; float a; if(vT>4.5){ vec2 q=abs(vU)*2.; if(sqrt(q.x)+sqrt(q.y)>1.) discard; k=vec3(1.,.86,.42); a=vA; } else if(vT>.5&&vT<1.5){ if(d>1.||d<.55&&vU.x+vU.y<.25) discard; k=vec3(1.,.93,.78); a=.9; } else if(vT>3.5){ a=pow(max(0.,1.-d),2.2)*vA*.75; k=vec3(1.,.6,.22); } else if(vT>2.5){ if(d>1.) discard; k=vec3(.82,.95,.98); a=vA; } else { float n=texture2D(uPedzel,vU*.4+vA*.2).g-.5; a=smoothstep(1.,.45,d+n*.6)*vA; k=mix(uCienG+.35,vec3(1.,.97,.92),.65); } if(a<.01) discard; gl_FragColor=vec4(k,a);\n#include <colorspace_fragment>\n}`})); m.name = 'ruina_drobinki'; m.frustumCulled = false; m.renderOrder = 15; m.userData.styl = false; return m;
}
const STANY = {}, SLUCH = [];

export const MIEJSCA_UZYCIA = {...Object.fromEntries(Object.entries(AUTOMATY).map(([id, a]) => [id, {p: naPlan(a.x, a.y + (id === 'woda' ? 1.75 : 1.35)), kat: GDZIE.kat - 90}])), sauna: {p: naPlan(SAU.x + .7, SAU.y + SAU.g / 2 + 1.35), kat: GDZIE.kat - 90}};
Object.assign(MIEJSCA_UZYCIA.woda, {kon: naPlan(AUTOMATY.woda.x, AUTOMATY.woda.y + 1.95), pysk: [...naPlan(AUTOMATY.woda.x, AUTOMATY.woda.y + .88), GDZIE.z + .56]});
/** f({co, id, dzwiek, x, y}); co: 'start' | 'kubek' | 'leje' | 'kon_pije' | 'para' (sauna) | 'gotowe' | 'kubek_w_rece' | 'koniec'. dzwiek = nazwa dla modulu dzwieku albo null. Zwraca funkcje, ktora wypisuje. */
export const naZdarzenie = f => { SLUCH.push(f); return () => { const i = SLUCH.indexOf(f); if (i >= 0) SLUCH.splice(i, 1); }; };
const nadaj = (co, id, dzwiek) => { const [x, y] = MIEJSCA_UZYCIA[id].p; for (const f of [...SLUCH]) f({co, id, dzwiek, x, y}); };

export function automatPrzy(x, y, {kon = false, zasieg = kon ? 2.2 : 1.5} = {}) { let n = null, d0 = zasieg; for (const [id, q] of Object.entries(MIEJSCA_UZYCIA)) { const d = hypot(q.p[0] - x, q.p[1] - y); if (d < d0) { d0 = d; n = {id, nazwa: AUTOMATY[id]?.nazwa || 'Sauna', podpowiedz: kon && AUTOMATY[id]?.podpowiedzKon || AUTOMATY[id]?.podpowiedz || 'Zajrzyj do sauny', zajety: !!STANY[id]}; } } return n; }
/** reka = punkt zaczepienia w dloni (np. kotwice.dlonP): gotowy kubek trafia do niej na 3 s, bez niej znika w automacie. Uruchamia; gdy juz dziala, zwraca false. {kon: true} przy wodzie: bez kubka, woda leci do koryta, po 1,1 s zdarzenie 'kon_pije'. */
export function uzyj(id, {kon = false, reka = null} = {}) { if (!MIEJSCA_UZYCIA[id] || STANY[id]) return false; STANY[id] = {t: 0, kon: kon && id === 'woda', reka: kon ? null : reka, byl: {}}; nadaj('start', id, id === 'sauna' ? 'skrzyp' : 'klik'); return true; }
const ILE_ZR = 6;
function naczynia() {
  const g = new T.CylinderGeometry(1, .78, 1, 6).translate(0, .5, 0), m = new T.InstancedMesh(g, S.malowany({name: 'ruina_kubki', przestrzen: 'obiekt', emissive: '#55483c', emissiveIntensity: .5}), 15), K = new T.Color(); for (let i = 0; i < 6; i++) m.setColorAt(i, K.set('#1c1418')); Object.values(AUTOMATY).forEach((a, i) => { m.setColorAt(i + 6, K.set(a.kubek)); m.setColorAt(i + 9, K.set(a.napoj)); m.setColorAt(i + 12, K.set(a.napoj)); }); m.name = 'ruina_kubki'; m.userData.styl = false; m.count = ILE_ZR; m.frustumCulled = false; return m;
}
const _qz = new T.Quaternion(), _bok = new T.Vector3(1, 0, 0); let _cel = null;

function zrenice(kub, czas) {
  _qz.setFromUnitVectors(_bok.set(0, 1, 0), new T.Vector3(-S0, 0, -C0)); Object.entries(AUTOMATY).forEach(([id, a], i) => {
    const st = STANY[id], t = st?.t ?? 9, W = _cel && [(_cel[0] - a.x) * .3, .1]; let dx = 0, dz = -.004; if (W) { dx = max(-1, min(1, W[0])) * .034; } if (st) { const k = t < .3 ? 0 : t < 2.9 ? 1 : 0; dz = k ? -.036 : .02; if (k) dx = 0; }
    const m = (czas * .23 + i * .37) % 1 < .025 || (t > .05 && t < .24) || (t > 2.95 && t < 3.12); for (const s of [-1, 1]) { const z0 = st && dz < -.03 ? -s * -.014 : 0; kub.setMatrixAt(i * 2 + (s > 0 ? 1 : 0), _m4.compose(naSwiat(a.x - s * .24 + dx + z0, a.y + PRZOD + .046, NIS.z + NIS.h + .19 + dz), _qz, _s.set(.04, .016, m ? .006 : .04))); }
  }); kub.instanceMatrix.needsUpdate = true;
}
const kubkiWRece = []; let _gk;
function doReki(id, reka) { const a = AUTOMATY[id]; _gk ||= new T.CylinderGeometry(.062, .048, .15, 8); const g = new T.Group(), k = new T.Mesh(_gk, S.malowany({name: 'ruina_kubek', przestrzen: 'obiekt', color: a.kubek})), n = new T.Mesh(_gk, S.malowany({name: 'ruina_napoj', przestrzen: 'obiekt', color: a.napoj})); n.scale.set(.86, .1, .86); n.position.y = .07; g.add(k, n); g.name = 'ruina_kubek'; g.userData.styl = k.userData.styl = n.userData.styl = false; reka.add(g); kubkiWRece.push({g, t: 0}); }
const odbicie = t => t < .55 ? 1 - (t / .55) ** 2 : t < .8 ? .14 * (1 - ((t - .675) / .125) ** 2) : t < .95 ? .04 * (1 - ((t - .875) / .075) ** 2) : 0;
const _m4 = new T.Matrix4(), _q = new T.Quaternion(), _s = new T.Vector3(), _pw = new T.Vector3(), _q2 = new T.Quaternion();
function palPiec(dt) { const v = uPiec.value, c = uPiec.cel, k = min(1, dt * 1.5); v.x += (c.x - v.x) * k; v.y += (c.y - v.y) * k; if (abs(v.x - c.x) + abs(v.y - c.y) < .004) v.copy(c); const m = max(v.x, v.y * .3); Object.assign(lampaPieca, {moc: 1.7 * m, r: m > .02 ? 7 : .01, ogien: m > .02}); }
function krok(dt, kub, drz) {
  const ust = (i, x, y, z, a, h) => kub.setMatrixAt(i, _m4.compose(naSwiat(x, y, z), _q, _s.set(max(a, 1e-4), max(h, 1e-4), max(a, 1e-4)))), raz = (st, id, co, t, dz) => { if (st.t >= t && !st.byl[co]) { st.byl[co] = 1; nadaj(co, id, dz); } }; let ile = 0; uMoc.value.x = uMoc.value.z = uMoc.value.w = 0; uIskry.value.set(0, 0, 0);
  Object.entries(AUTOMATY).forEach(([id, a], i) => {
    const st = STANY[id]; for (const k of [6, 9, 12]) ust(i + k, a.x, a.y, 0, 0, 0); if (!st) return; ile++; st.t += dt; const t = st.t, y = a.y + PRZOD + .1, leje = t > 1.1 && t < 2.8, pel = min(1, max(0, (t - 1.2) / 1.5));
    if (st.kon) { raz(st, id, 'leje', .5, 'kropla'); raz(st, id, 'kon_pije', 1.1, 'chlup'); if (t > .45 && t < 4.6) { ust(i + 9, a.x - .42, a.y + PRZOD + .37, .56, .026, .27); uMoc.value.w = 1; } raz(st, id, 'gotowe', 4.8, 'punkt'); if (t > 5.2) { delete STANY[id]; nadaj('koniec', id, null); } return; }
    const oddany = st.reka && t > 3.7, hop = t > 2.95 && t < 3.55 ? .1 * abs(sin((t - 2.95) / .3 * PI)) * (t > 3.25 ? .45 : 1) : 0; if (t > 2.95 && t < 3.75) uIskry.value.setComponent(i, (t - 2.95) / .8); if (oddany && !st.byl.reka) { st.byl.reka = 1; doReki(id, st.reka); nadaj('kubek_w_rece', id, null); }
    if (t > .3 && !oddany) { const w = t > 6.2 ? 1 - gl((t - 6.2) / .35) : 1; ust(i + 6, a.x, y, NIS.z + .005 + .22 * odbicie((t - .3) / .7) + hop, .062 * w, .15 * w); if (pel > 0) ust(i + 12, a.x, y, NIS.z + .02 + hop, .057 * w, .135 * pel * w + .002); } if (leje) ust(i + 9, a.x, y, NIS.z + .03, .014, NIS.h - .1);
    raz(st, id, 'kubek', .7, 'drag'); raz(st, id, 'leje', 1.1, 'kropla'); raz(st, id, 'gotowe', 2.9, 'punkt'); if (id === 'kawa') uMoc.value.x = gl((t - 1.5) / .8) * (1 - gl((t - 5.6) / .8)); if (t > (st.reka ? 4 : 6.6)) { delete STANY[id]; nadaj('koniec', id, null); }
  });
  const sa = STANY.sauna; let otw = 0; if (sa) { sa.t += dt; const t = sa.t; otw = gl(t / .7) * (1 - gl((t - 4.6) / .6)); raz(sa, 'sauna', 'para', 1, 'chlup'); if (t > 4.7 && !sa.byl.zam) { sa.byl.zam = 1; nadaj('gotowe', 'sauna', 'skrzyp'); } uMoc.value.z = gl((t - .9) / .4) * (1 - gl((t - 3.6) / 1.4)); if (t > 5.4) { otw = 0; uMoc.value.z = 0; delete STANY.sauna; nadaj('koniec', 'sauna', null); } }
  uZar.value = otw; if (drz) drz.rotation.y = drz.userData.kat0 - otw * 1.3 + (otw > .9 ? sin((sa?.t || 0) * 5) * .02 : 0);
  for (let i = kubkiWRece.length - 1; i >= 0; i--) { const q = kubkiWRece[i]; q.t += dt; q.g.parent.matrixWorld.decompose(_pw, _q2, _s); q.g.quaternion.copy(_q2).invert(); q.g.scale.setScalar(gl(q.t / .2) * gl((3 - q.t) / .25) / _s.x + 1e-4);  if (q.t > 3) { q.g.removeFromParent(); q.g.children.forEach(m => m.material.dispose()); kubkiWRece.splice(i, 1); } }
  kub.count = ile ? 15 : ILE_ZR; kub.instanceMatrix.needsUpdate = true;
}


export function kolizje() {
  const K = [], dod = (x, y, r, co) => { const [a, b] = naPlan(x, y); K.push({x: +a.toFixed(2), y: +b.toFixed(2), r, co}); };
  for (const m of MURY) { const {u, N} = kier(m), s0 = m.P[0][0] + .4, s1 = m.P[m.P.length - 1][0] - .4, n = max(1, ceil((s1 - s0) / .72)); for (let i = 0; i <= n; i++) { const s = mix(s0, s1, i / n); dod(m.a[0] + u[0] * s - N[0] * GR / 2, m.a[1] + u[1] * s - N[1] * GR / 2, .44, 'ruina_mur'); } }
  for (const x of SX) for (const s of [-1, 1]) dod(x, s * SY, .16, 'ruina_slup'); for (const x of [-.95, 0, .95]) for (const y of [-.7, .1, .85]) dod(SAU.x + x, SAU.y + y, .56, 'ruina_sauna'); for (const a of Object.values(AUTOMATY)) dod(a.x, a.y, .55, 'ruina_automat'); for (const e of [-.4, 0, .4]) dod(AUTOMATY.woda.x + e, AUTOMATY.woda.y + .88, .34, 'ruina_koryto');
  for (const [x, y, r] of [[5.35, -3.6, .3], [5.35, -2.95, .3], [5.35, -2.3, .3], [3.1, 2.7, .72], [2.1, 2.3, .22], [3.5, 1.65, .22], [4.05, 3.25, .22], [-5, -2.6, .5], [-5.45, 2.2, .4], [-5.45, 2.8, .4], [-5.45, 3.4, .4], [-4.55, 2.7, .28], [-.27, -2.4, .2], [-.27, -2.9, .2], [DX - .15, DY + .07, .45]]) dod(x, y, r, 'ruina_sprzet'); for (const e of [-.5, 0, .5]) dod(PIE.x + e, PIE.y - .5, .56, 'piec_chlebowy');
  if (JEST_POMOST) { const {a, b, szer} = POMOST, L = hypot(b[0] - a[0], b[1] - a[1]), c = (b[0] - a[0]) / L, s = (b[1] - a[1]) / L, pom = (x, y, r) => K.push({x: +(a[0] + x * c - y * s).toFixed(2), y: +(a[1] + x * s + y * c).toFixed(2), r, co: 'ruina_pomost'}); for (const e of [-.5, 0, .5]) pom(L - 1.4 + e, .26 - szer / 2, .24); pom(L + .1, .45, .24); }
  return K;
}

export default function ruina(H) {
  let h = -99; for (let x = -A; x <= A; x += 1.3) for (let y = -B; y <= B; y += 1.15) h = max(h, H(...naPlan(x, y))); GDZIE.z = h + .03; MIEJSCA_UZYCIA.woda.pysk[2] = GDZIE.z + .56; PIEC.paszcza[2] = GDZIE.z + 1.1;
  const z = new Zbior('ruina_wiata', {zasieg: 125, bliz: 24, prog: 30, ziarno: 5}), sw = new Swiatla(); let pn;
  z.w(GDZIE.x, GDZIE.y, GDZIE.z, GDZIE.kat, () => { z.plama(0, 0, A + 1, B + 1, 0, .55); z.grunt(h, .7, .62); mury(z); z.grunt(); dach(z); z.grunt(h, .35, .7); sauna(z, sw); piec(z, sw); for (const id in AUTOMATY) automat(z, sw, id); sprzety(z, sw); z.grunt(); pn = pnacza(z); }); z.kolizje.push(...kolizje());
  const w = new Zbior('ruina_do_wody', {zasieg: 150, bliz: 20, prog: 24}); doWody(w, H);
  const sl = sw.siatka(uW), dr = drobinki(), kub = naczynia(), drz = drzwi(), sr = naSwiat(0, 0, 2), k = new T.Vector3(); let n = 0;
  const aktualizuj = (dt, kamera, gracz) => { if (!uPiec.value.equals(uPiec.cel)) palPiec(min(dt, .1)); if (n++ % 8 === 0) { kamera.getWorldPosition(k); const d = k.distanceTo(sr), o = S.U.uOkna.value; uW.value = min(1, max(o.r, o.g, o.b) * 1.25); sl.visible = d < 130; pn.visible = d < 170; pn.count = d < 40 ? pn.userData.pelna : max(40, round(pn.userData.pelna * .55)); dr.visible = d < (uW.value > .05 ? 70 : 26); drz.visible = d < 90; kub.visible = d < 24; const c = gracz || k, X = c.x + OX - GDZIE.x, Y = OY - c.z - GDZIE.y; _cel = [X * C0 + Y * S0, -X * S0 + Y * C0]; if (kub.visible) zrenice(kub, S.U.uCzas.value); } const ruch = Object.keys(STANY).length > 0 || kubkiWRece.length > 0; if (ruch || byl) { if (ruch) zrenice(kub, S.U.uCzas.value); krok(min(dt, .1), kub, drz); } byl = ruch; }; let byl = false; zrenice(kub, 0);
  return {siatki: [z, w, sl, pn, dr, kub, drz], aktualizuj};
}

export function postawRuine(scena, wysokosc) {
  ustawGrunt(wysokosc); const G = new T.Group(); G.name = 'ruina_park'; const r = ruina(wysokosc), Z = r.siatki.filter(q => q instanceof Zbior), lampy = Z.flatMap(q => q.lampy), dym = kleby(Z.flatMap(q => q.dymy)), V = new Widok(Z); G.add(V.g, dym, ...r.siatki.filter(q => q.isObject3D)); scena?.add(G); const k = new T.Vector3();
  return {grupa: G, widok: V, lampy, kolizje: kolizje(), aktualizuj(dt, kamera, gracz) { V.aktualizuj(kamera); r.aktualizuj(dt, kamera, gracz); kamera.getWorldPosition(k); const c = gracz || k, w = uW.value, L = lampy.map(q => [q, q.p.distanceTo(c)]).filter(q => q[1] < q[0].r + 26 && w > .05).sort((a, b) => a[1] / a[0].r - b[1] / b[0].r); for (let i = 0; i < 3; i++) { const q = L[i]?.[0]; q ? S.lampa(3 - i, q.p, q.kolor, q.r, q.moc * w) : S.lampa(3 - i); } }};
}
export const doTestow = {MURY, SAU, kamien, PRZEJSCIA, SX, SY, DX, DY, zD, POMOST};
