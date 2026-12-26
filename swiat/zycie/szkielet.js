 
import * as T from '../../lib/three.module.js'; import {konczyna, ik2, kl, gl, mix} from '../../postacie/rdzen.js';
const {sin, cos, PI, max, min, atan2, hypot} = Math, RIG = new Map(), STR = [['L', -1], ['P', 1]], M0 = new T.Matrix4(), M1 = new T.Matrix4(), M2 = new T.Matrix4(), q0 = new T.Quaternion(), E0 = new T.Euler(), v0 = new T.Vector3(), v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3(), jeden = new T.Vector3(1, 1, 1);
export function rig(w) {
  let R = RIG.get(w.nazwa); if (R) return R; R = {w, L: [], N: {}, R0: {}}; w.kosci.forEach(([n, r, p], i) => { const o = new T.Object3D(); o.name = n; const q = r < 0 ? [0, 0, 0] : w.kosci[r][2]; o.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); o.p0 = o.position.clone(); o.r = r; o.sp = p; o.mw = new T.Matrix4(); R.L.push(o); R.N[n] = o; R.R0[n] = p; });
  if (w.rodz === 'c') { const N = R.N, d = (a, b) => new T.Vector3(...R.R0[b]).sub(v0.set(...R.R0[a])), KO = R.KO = {}; N.glowa.position.y += w.szyja; N.glowa.p0.y += w.szyja; N.glowa.scale.setScalar(w.gs); for (const [n] of STR) { N['dl' + n].scale.setScalar(w.ds); KO['r' + n] = {r1: d('ra' + n, 'pr' + n), r2: d('pr' + n, 'dl' + n), p: new T.Vector3(-1, 0, 0)}; KO['n' + n] = {r1: d('ud' + n, 'ly' + n), r2: d('ly' + n, 'st' + n), p: new T.Vector3(1, 0, 0)}; for (const k of ['r', 'n']) { const q = KO[k + n]; q.L1 = q.r1.length(); q.L2 = q.r2.length(); } } R.hb = .62 - w.nq; R.WL = R.L.filter(o => /^w[LP]?\d$/.test(o.name)); }
  if (w.rodz === 's' || w.rodz === 'p') { R.NOGI = []; for (const [n, s] of STR) for (const [a, b, k] of w.rodz === 's' ? [['pg', 'pd', 'p'], ['tg', 'td', 't']] : [['ng', 'nd', 'n']]) { const A = R.N[a + n], B = R.N[b + n]; if (!A) continue; const g = A.sp, d = B.sp, l2 = hypot(d[0] - g[0], d[1]); R.NOGI.push({k, n, s, A, B, x: g[0], L1: hypot(d[0] - g[0], d[1] - g[1]), L2: l2, a1: atan2(d[1] - g[1], d[0] - g[0]), a2: atan2(-d[1], g[0] - d[0]), zg: d[0] < g[0] ? -1 : 1, g, i: R.NOGI.length}); } R.ya = R.R0.cialo[1]; }
  RIG.set(w.nazwa, R); return R;
}
 
export function licz(R, korzen, m) { const e = M0.elements; for (let i = 0; i < R.L.length; i++) { const o = R.L[i]; M1.compose(o.position, o.quaternion, o.scale); o.r < 0 ? o.mw.multiplyMatrices(korzen, M1) : o.mw.multiplyMatrices(R.L[o.r].mw, M1); M0.copy(o.mw); const [x, y, z] = o.sp; e[12] -= e[0] * x + e[4] * y + e[8] * z; e[13] -= e[1] * x + e[5] * y + e[9] * z; e[14] -= e[2] * x + e[6] * y + e[10] * z; m.set(e, i * 16); } }

 
 
export class Poza {
  constructor() { const a = this.a = new Float32Array(64), w = (o, n) => a.subarray(o, o + n), dw = o => [w(o, 3), w(o + 3, 3)]; Object.assign(this, {b: w(0, 3), br: w(3, 3), t: w(6, 3), p: w(9, 3), g: w(12, 3), h: dw(15), e: dw(21), r: dw(27), f: dw(33), k: dw(39), s: dw(45), c: w(51, 2), np: w(53, 3), nd: w(56, 3), nx: w(59, 3)}); }
   
  zeruj(hb) { this.a.fill(0); this.b[1] = hb; for (const [i, s] of [[0, -1], [1, 1]]) { u(this.h[i], .03, hb - .02, s * .235); u(this.e[i], -1, -.2, s * .5); u(this.r[i], 0, 0, .15); u(this.f[i], 0, .092, s * .09); u(this.k[i], 1, .1, s * .12); this.s[i][1] = -s * .16; this.c[i] = .4; } this.nd[1] = 1; this.nx[0] = 1; return this; }
}
export const u = (v, x, y, z) => { v[0] = x; v[1] = y; v[2] = z; return v; };
export const mieszaj = (cel, a, b, w) => { for (let i = 0; i < 62; i++) cel[i] = a[i] + (b[i] - a[i]) * w; };
const mL = new T.Matrix4(), mN = new T.Matrix4(), mP = new T.Matrix4(), qA = new T.Quaternion(), qB = new T.Quaternion(), qC = new T.Quaternion(), qP = new T.Quaternion();
 
export function ustawCzlowieka(R, P, t, ped = 0) {
  const N = R.N, nq = R.w.nq, B = N.biodra; B.position.set(P.b[0], P.b[1] + nq, P.b[2]); B.rotation.set(P.br[0], P.br[1], P.br[2], 'YXZ'); N.tulow.rotation.set(P.t[0], P.t[1], P.t[2], 'YXZ'); N.piers.rotation.set(P.p[0], P.p[1], P.p[2], 'YXZ'); N.glowa.rotation.set(P.g[0], P.g[1], P.g[2], 'YXZ');
  for (const k of [B, N.tulow, N.piers]) k.matrix.compose(k.position, k.quaternion, jeden); mP.multiplyMatrices(B.matrix, N.tulow.matrix).multiply(N.piers.matrix); mL.copy(mP).invert(); qA.setFromRotationMatrix(mP).invert(); mN.copy(B.matrix).invert(); qB.copy(B.quaternion).invert();
  for (let i = 0; i < 2; i++) { const n = i ? 'P' : 'L', sg = i ? 1 : -1, h = P.h[i], f = P.f[i]; v1.set(h[0], h[1] + nq, h[2]).applyMatrix4(mL); v2.set(P.e[i][0], P.e[i][1], P.e[i][2]).applyQuaternion(qA); konczyna(N['ra' + n], N['pr' + n], R.KO['r' + n], v1, v2); N['dl' + n].rotation.set(P.r[i][0], P.r[i][1], P.r[i][2]); const c = P.c[i]; N['pa' + n].rotation.x = sg * c * .95; N['pb' + n].rotation.x = sg * c * .85; N['kc' + n].rotation.set(sg * c * .35, -sg * c * .5, c * -.12);
    v1.set(f[0], f[1] + nq, f[2]).applyMatrix4(mN); v2.set(P.k[i][0], P.k[i][1], P.k[i][2]).applyQuaternion(qB); const qk = konczyna(N['ud' + n], N['ly' + n], R.KO['n' + n], v1, v2); qP.copy(B.quaternion).multiply(qk).invert(); N['st' + n].quaternion.copy(qP).multiply(qC.setFromEuler(E0.set(P.s[i][2], P.s[i][1], P.s[i][0], 'YXZ'))); N['cz' + n].rotation.z = max(0, -P.s[i][0]) * .5; }
  const poch = P.br[2] + P.t[2] + P.p[2] + P.g[2]; for (const o of R.WL) { const i = +o.name.at(-1); o.rotation.z = (i === 1 ? -poch * .8 - ped * .5 : -ped * .25) + sin(t * 3.1 - i * .9) * .05; o.rotation.x = sin(t * 2.3 - i) * .04; }
}
 
export function korzenCzlowieka(R, x, y, z, kat, cel, poch = 0) { const s = R.w.sk; cel.compose(v0.set(x, y, z), q0.setFromEuler(E0.set(0, kat, poch, 'YZX')), v1.set(s, s, s)); cel.multiply(M1.makeTranslation(0, -R.w.nq, 0)); return cel; }
 
export function narzedzie(R, P, korzen, m, sk = 1) { const s = R.w.sk; v0.set(P.np[0], P.np[1] + R.w.nq, P.np[2]).applyMatrix4(korzen); v1.set(P.nd[0], P.nd[1], P.nd[2]).transformDirection(korzen); v2.set(P.nx[0], P.nx[1], P.nx[2]).transformDirection(korzen); v2.addScaledVector(v1, -v2.dot(v1)).normalize(); v3.crossVectors(v2, v1); M2.makeBasis(v2, v1, v3).scale(v2.set(sk, sk, sk)).setPosition(v0); return M2; }

 
 
export function ustawZwierze(R, S) {
  const C = R.N.cialo, a = S.poch || 0, c = cos(a), s = sin(a), y = R.ya + (S.dy || 0), x = S.dx || 0; C.position.set(x, y, 0); C.rotation.set(S.przech || 0, 0, a, 'YZX');
  for (const n of R.NOGI) { const [fx, fy] = S.st?.[n.i] || [0, 0], gx = n.g[0], gy = n.g[1] - R.ya, hx = x + gx * c - gy * s, hy = y + gx * s + gy * c, [A, B] = ik2(n.x + fx - hx, fy - hy, n.L1, n.L2, n.zg); n.A.rotation.z = A - n.a1 - a; n.B.rotation.z = B - n.a2 - (A - n.a1); }
}
export {T, kl, gl, mix, STR};
