

import * as T from '../../lib/three.module.js';
import {UV, losy} from './atlas.js';
const {PI, sin, cos, sqrt, max, min, abs, hypot, floor} = Math, D = PI / 180, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), gl = t => (t = max(0, min(1, t)), t * t * (3 - 2 * t));
const HEX = new Map(), lin = h => { let k = HEX.get(h); if (!k) HEX.set(h, k = new T.Color(h)); return k; };

export const zListy = (L, v) => { if (!Array.isArray(L)) return lin(L); const f = max(0, min(.9999, v)) * (L.length - 1), i = f | 0; return new T.Color().copy(lin(L[i])).lerp(lin(L[min(L.length - 1, i + 1)]), f - i); };

export class Kreator {
  constructor(ziarno = 1, kolory = {}, lod = 0) { this.lod = lod; this.los = losy(ziarno * 7919 + 13); for (let i = 0; i < 5; i++) this.los(); this.k = kolory; this.P = []; this.N = []; this.UV = []; this.C = []; this.C2 = []; this.X = []; this.I = []; }
  get trojkaty() { return this.I.length / 3; }
  wierzch(p, n, u, v, c, c2, gnie, lis, ao) { this.P.push(p.x, p.y, p.z); this.N.push(n.x, n.y, n.z); this.UV.push(u, v); this.C.push(c.r * ao, c.g * ao, c.b * ao); this.C2.push(c2.r * (.35 + ao * .65), c2.g * (.35 + ao * .65), c2.b * (.35 + ao * .65)); this.X.push(gnie, lis); return this.P.length / 3 - 1; }
  
  karta(rys, s, a, b, {kol = 'lisc', kol2 = 'kwiat', v = .5, v2 = this.los(), ao = 1, gnie = .3, norm, lustro = this.los() < .5, lis = 1} = {}) {
    const [u0, w0, u1, w1] = UV[rys], c = zListy(this.k[kol] || '#777777', v), d = zListy(this.k[kol2] || '#ffffff', v2), nn = norm ? null : V().crossVectors(a, b).normalize(), I = [];
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = s.clone().addScaledVector(a, i).addScaledVector(b, j); I.push(this.wierzch(p, norm ? norm(p) : nn, (lustro ? -i : i) < 0 ? u0 : u1, j < 0 ? w0 : w1, c, d, typeof gnie === 'number' ? gnie : gnie(p), lis, typeof ao === 'number' ? ao : ao(p))); }
    this.I.push(I[0], I[1], I[2], I[0], I[2], I[3]); return this;
  }
  
  rura(K, R, n, {kora = 'kora', kol = 'kora', gnie = 0, ao = 1, powt = 1.6, dno = 0} = {}) {
    const [u0, w0, u1, w1] = UV[kora], c = zListy(this.k[kol] || '#777777', .5), d = zListy(this.k.kora2 || this.k[kol] || '#777777', .5), t = V(), X = V(), Y = V(), o = V(); let bz = null, dl = 0, pop = null; const m = K.length - 1;
    for (let i = 0; i <= m; i++) {
      t.copy(K[min(m, i + 1)]).sub(K[max(0, i - 1)]).normalize(); if (!bz) bz = abs(t.y) > .9 ? V(1, 0, 0) : V(0, 1, 0); X.copy(bz).addScaledVector(t, -bz.dot(t)).normalize(); bz = X.clone(); Y.crossVectors(t, X); if (i) dl += K[i].distanceTo(K[i - 1]);
      const q = dl / powt, w = abs((q % 2) - 1), g = typeof gnie === 'number' ? gnie : gnie(K[i]), W = []; for (let j = 0; j <= n; j++) { const a = j / n * 2 * PI, r = R[i] * (dno && i === 0 ? 1 + .28 * sin(a * 5 + 1) : 1); o.set(0, 0, 0).addScaledVector(X, cos(a)).addScaledVector(Y, sin(a)); W.push(this.wierzch(K[i].clone().addScaledVector(o, r), o, u0 + (u1 - u0) * (abs(j / n * 2 - 1) * .96 + .02), w0 + (w1 - w0) * (w * .96 + .02), c, d, g, 0, typeof ao === 'number' ? ao : ao(K[i]))); }
      if (pop) for (let j = 0; j < n; j++) this.I.push(pop[j], pop[j + 1], W[j], W[j], pop[j + 1], W[j + 1]); pop = W;
    } return this;
  }


  /* s: {H wysokosc, pnie:{n, r, krz krzywizna, roz rozchylenie}, korona:{od, do, R, prof(t)->0-1, plat nieregularnosc}, konary:{n, a0, a1 kat od pionu na dole i na gorze, luk + w gore / - w dol, r}, gal:{n, dl, a}, lis:{rys, r rozmiar, na kart na kepe, jak:'kula'|'poziom'|'zwis'|'ped', gest}, kora} */
  szkielet(s) {
    const {los} = this, H = s.H, ko = {od: .25, do: 1, R: H * .32, plat: .18, prof: t => Math.pow(sin(PI * (t * .85 + .12)), .6), ...s.korona}, kn = {n: 12, a0: 75, a1: 25, luk: .25, r: .42, ...s.konary}, ga = {n: 4, dl: .42, a: 50, ...s.gal}, pn = {n: 1, r: H * .022, krz: .03, roz: 0, ...s.pnie}, G = [], L = [], y0 = H * ko.od, hk = H * (ko.do - ko.od), fz = [los() * 6, los() * 6, los() * 6];
    const env = (y, a) => { const t = (y - y0) / hk; return t < 0 || t > 1 ? 0 : ko.R * ko.prof(t) * (1 + ko.plat * (sin(a * 2 + fz[0]) * .5 + sin(a * 3 + t * 5 + fz[1]) * .5 + sin(t * 11 + a + fz[2]) * .4)); };
    const idz = (p, d, dlMax, luk, krok, poza = 1) => { const K = [p.clone()], q = p.clone(), k = d.clone(); let l = 0, r0 = hypot(p.x, p.z); while (l < dlMax) { k.y += luk * krok / max(1, dlMax) * 1.6; k.x += (los() - .5) * .16; k.z += (los() - .5) * .16; k.normalize(); q.addScaledVector(k, krok); l += krok; const rq = hypot(q.x, q.z), eq = env(max(q.y, y0 + hk * .06), Math.atan2(q.z, q.x)) * poza; if (q.y > H) break; if (rq > eq) { if (K.length > 1 && rq > r0) break; if (K.length > 2) break; } r0 = rq; K.push(q.clone()); if (q.y < .25) break; } if (K.length < 2) K.push(q.clone()); return K; };
    const katn = (d, a, az) => { const X = V(d.y, -d.x, 0).lengthSq() > .01 ? V(d.y, -d.x, 0).normalize() : V(1, 0, 0), Y = V().crossVectors(d, X); return d.clone().multiplyScalar(cos(a)).addScaledVector(X, sin(a) * cos(az)).addScaledVector(Y, sin(a) * sin(az)).normalize(); };
    for (let t = 0; t < pn.n; t++) {
      const az0 = t / pn.n * 2 * PI + los(), roz = pn.n > 1 ? pn.roz * D * (.7 + los() * .6) : 0, Ht = H * (ko.do - .04) * (pn.n > 1 ? .82 + los() * .18 : 1), m = 7, K = [V(cos(az0) * pn.r * (pn.n > 1 ? 1.1 : 0), -.15, sin(az0) * pn.r * (pn.n > 1 ? 1.1 : 0))], kr = los() * 6;
      for (let i = 1; i <= m; i++) { const f = i / m, w = f * Ht, o = Math.tan(roz) * Ht * Math.pow(f, .8) * (1 - f * .25); K.push(V(cos(az0) * (o + pn.r) + sin(f * 4 + kr) * pn.krz * H * f, w, sin(az0) * (o + pn.r) + cos(f * 3.4 + kr) * pn.krz * H * f)); }
      const rT = f => pn.r * (pn.n > 1 ? .8 : 1) * (f < .06 ? 1.55 - f * 9 : 1.02 - f * .9); G.push({K, R: K.map((_, i) => max(.012, rT(i / m))), lev: 0}); const na = f => { const q = f * m, i = min(m - 1, q | 0); return K[i].clone().lerp(K[i + 1], q - i); };
      const N = Math.ceil(kn.n / pn.n);
      for (let i = 0; i < N; i++) {
        const pt = kn.pietra, f = (i + (pn.n > 1 ? (t * .618) % 1 : .3) * .8 + .1 + los() * .3) / N, h = max(.12, (ko.od * .8 + (ko.do * .93 - ko.od * .8) * (pt ? (min(pt - 1, floor(f * pt)) + .4 + (i % 3) * .05) / pt : Math.pow(f, kn.p || 1))) * H / Ht), p = na(min(.97, h)), az = i * 2.39996 + los() * .7 + az0, a = (kn.a0 + (kn.a1 - kn.a0) * f + (los() - .5) * 12) * D, d = V(cos(az) * sin(a), cos(a), sin(az) * sin(a));
        const KK = idz(p, d, ko.R * 2.2, kn.luk, max(.18, ko.R / 5)), dl = KK.reduce((q, v, j) => j ? q + v.distanceTo(KK[j - 1]) : 0, 0), r0 = min(rT(h) * .62, pn.r * kn.r) * (.55 + .45 * min(1, dl / ko.R)); G.push({K: KK, R: KK.map((_, j) => max(.008, r0 * (1 - j / (KK.length - 1) * .85))), lev: 1});
        const pkt = u => { const q = u * (KK.length - 1), j = min(KK.length - 2, q | 0); return [KK[j].clone().lerp(KK[j + 1], q - j), KK[j + 1].clone().sub(KK[j]).normalize()]; };
        for (let j = 0; j < ga.n; j++) { const u = .3 + .62 * (j + .5) / ga.n + (los() - .5) * .08, [q, e] = pkt(u), z = katn(e, ga.a * D * (.8 + los() * .4), (j % 2 ? 0 : PI) + (los() - .5) * 1.6); if (ga.plask) { z.y *= .3; z.normalize(); } const Kg = idz(q, z, dl * ga.dl * (1.2 - u * .5), ga.luk ?? kn.luk * .6, max(.15, dl * ga.dl / 4), 1.04); G.push({K: Kg, R: Kg.map((_, w) => max(.006, r0 * .42 * (1 - w / (Kg.length - 1) * .8))), lev: 2}); const e2 = Kg.at(-1).clone().sub(Kg[0]).normalize(); L.push({p: Kg.at(-1), d: e2}); if (Kg.length > 2) L.push({p: Kg[Kg.length >> 1], d: e2}); }
        L.push({p: KK.at(-1), d: pkt(1)[1]}); if (s.lis?.wzdluz) for (let u = .3; u < .95; u += s.lis.wzdluz) L.push({p: pkt(u)[0], d: V(0, 1, 0)});
      }
      L.push({p: K.at(-1), d: V(0, 1, 0)}); if (ko.czub !== 0) L.push({p: na(.93), d: V(0, 1, 0)});
    }
    return {G, L, env, y0, hk, ko, H};
  }
  drzewo(s, lod = 0) {
    const S = this.szkielet(s), {los} = this, li = {r: 1.2, na: 3, jak: 'kula', rozrz: .45, ...s.lis}, yc = S.y0 + S.hk * .45, H = S.H, gn = p => gl((p.y / H - .12) / .9) * .5 + .12 * min(1, hypot(p.x, p.z) / S.ko.R), T0 = {kora: s.kora || 'kora', powt: s.powt || H * .11, gnie: gn};
    for (const g of S.G) { if (lod && g.lev === 2 || lod === 2 && g.lev) continue; let {K, R} = g; if (lod || g.lev === 2) { const w = K.map((_, i) => i).filter(i => i % 2 === 0 || i === K.length - 1); K = w.map(i => K[i]); R = w.map(i => R[i]); } this.rura(K, R, g.lev === 0 ? (lod === 2 ? 3 : lod ? 5 : 8) : g.lev === 1 ? (lod ? 3 : 5) : 3, {...T0, dno: g.lev === 0 && !lod, ao: p => .62 + .38 * (1 - gl((p.y - S.y0) / (S.hk * .3)))}); }
    if (!li.rys) return this; const co = [1, 3, 7][lod], kr = li.r * [li.nd === 0 ? 1 : .84, 1.62, 2.1][lod] * (lod ? li.dal || 1 : 1), na = lod === 2 ? 1 : lod ? max(1, Math.round(li.na * .8)) : li.na, nd = lod ? 0 : li.nd ?? 3;
    S.L.forEach((k, nr) => {
      if (nr % co) return; const od = V(k.p.x, (k.p.y - yc) * .8, k.p.z).normalize(), sr = k.p.clone().addScaledVector(k.d, kr * .12);
      for (let i = 0; i < na; i++) this.lisc(li, sr, od, k.d, kr, S, yc, gn, i, i > 0 && li.kwiat && los() < li.kwUdz);
      for (let i = 0; i < nd; i++) this.lisc({...li, rozrz: li.rozrz * 1.5}, sr.clone().addScaledVector(od, li.r * .3), od, k.d, li.r * (li.rd || .5), S, yc, gn, i, li.kwiat && los() < li.kwUdz);
    });
    if (s.owoce && lod < 2) for (let i = 0, o = s.owoce, n = lod ? o.n * .5 : o.n; i < n; i++) { const q = S.L[(i * 11 + 3) % S.L.length], od = V(q.p.x, 0, q.p.z).normalize(), p = q.p.clone().addScaledVector(od, li.r * .42).add(V(0, -o.r * .7, 0)), r = o.r * (lod ? 1.5 : .85 + los() * .3), a = los() * 3; for (const u of lod ? [0] : [0, PI / 2]) this.karta(o.rys, p, V(cos(a + u), 0, sin(a + u)).multiplyScalar(r), V(0, r, 0), {kol: 'lodyga', gnie: gn(p) + .1, norm: () => od.clone().add(V(0, .4, 0)).normalize(), lustro: false}); }
    if (li.swiece && lod === 0) for (let i = 0; i < li.swiece; i++) { const k = S.L[(i * 7) % S.L.length], od = V(k.p.x, max(.1, k.p.y - yc), k.p.z).normalize(), p = k.p.clone().addScaledVector(od, li.r * .55), h = li.swR || .55; if (p.y > yc - S.hk * .2) for (const a of [0, PI / 2]) this.karta(li.swRys || 'klos', p.clone().add(V(0, h * .8, 0)), V(cos(a + i), 0, sin(a + i)).multiplyScalar(h * .5), V(0, h, 0), {kol: 'lisc', v: .6, gnie: gn(p), norm: () => od}); }
    return this;
  }
  
  lisc(li, sr, od, dg, r, S, yc, gn, nr, kw) {
    const {los} = this, w = r * (.82 + los() * .36) / 2, p = sr.clone().add(V(los() - .5, (los() - .5) * (li.plaskie ? .22 : .8), los() - .5).multiplyScalar(max(r, li.r * .7) * li.rozrz * 2)), a = V(), b = V(), n = V(); let hh = w;
    if (li.jak === 'zwis') { const az = los() * 6.3; a.set(cos(az), 0, sin(az)); b.set((los() - .5) * .16, 1, (los() - .5) * .16); hh = w * (li.dl || 1.5) * (.7 + los() * .7); const g = p.y + .1, d0 = .15 + los() * .7; if (g - 2 * hh < d0) hh = max(.25, (g - d0) / 2); p.y = g - hh; }
    else if (li.jak === 'ped') { b.copy(dg).add(V(los() - .5, (los() - .5) * .6, los() - .5).multiplyScalar(.7)).normalize(); a.crossVectors(b, V(los() - .5, 1, los() - .5)).normalize(); if (nr % 2) a.crossVectors(a, b).normalize(); p.addScaledVector(b, w * .6); }
    else { const poz = li.jak === 'poziom'; if (nr % 3 === 1) n.set(-od.z + od.x * .35, (los() - .3) * .8, od.x + od.z * .35); else n.copy(od).multiplyScalar(poz ? .6 : 1); n.normalize().add(V((los() - .5) * 1.1, (los() - .5) * 1.1 + (poz ? (nr % 3 === 1 ? .3 : li.plaskie ? 1.5 : .7) : .12), (los() - .5) * 1.1)).normalize(); a.crossVectors(V(los() - .5, los() - .5, los() - .5).normalize(), n).normalize(); b.crossVectors(n, a); if (li.jak === 'poziom') hh = w * .8; }
    const t = max(0, min(1, (p.y - S.y0) / S.hk)), e = min(1.1, hypot(p.x, p.z) / (S.ko.R * max(.25, S.ko.prof(t)))), wn = max(e, gl((t - .55) / .45)), ao = .5 + .5 * gl((wn - .15) / .75), C = V(0, yc, 0), v = max(0, min(1, los() * .75 + .25 * (t * .6 + e * .4) + (li.grad ? (t - .5) * li.grad : 0)));
    this.karta(kw ? li.kwiat : li.rys, p, a.multiplyScalar(w), b.multiplyScalar(hh), {v, gnie: gn(p) + .1, ao: q => ao * (.86 + .22 * gl((q.y - sr.y) / r + .5)), norm: q => q.clone().sub(C).multiply(V(1, .85, 1)).normalize().multiplyScalar(.8).add(q.clone().sub(sr).multiplyScalar(.75 / r)).add(V(0, .16, 0)).normalize(), lustro: li.jak === 'ped' ? false : undefined});
  }


  /* {R, H, n karty lisci, rys, r wielkosc karty, jak 'kula'|'gora', wzn wzniesienie kart 'gora', y0, rdzen, kepy = ile kopul (1 = strzyzony), ksztalt(t)->promien, kw: {rys, n, r, h (gdy pionowy), pion}} */
  krzew({R = .8, H = 1, n = 60, rys, r = .5, jak = 'kula', wzn = .9, y0 = .02, rdzen = 1, kepy = 5, ksztalt, kw, x = 0, z = 0}, lod = 0) {
    const {los} = this, B = [], kr = ksztalt || (t => sqrt(max(.02, 1 - Math.pow(abs(t * 1.3 - .3), 2.3)))), f0 = los() * 6; if (lod) { n = Math.ceil(n * .5); r *= 1.4; } else n = Math.ceil(n * 1.55);
    if (kepy < 2) B.push({x, z, R, H, w: 1}); else { B.push({x, z, R: R * .66, H, w: 1.25}); for (let i = 1; i < kepy; i++) { const a = i / (kepy - 1) * 2 * PI + f0, q = R * (.42 + los() * .14); B.push({x: x + cos(a) * q, z: z + sin(a) * q, R: R * (.5 + los() * .12), H: H * (.58 + los() * .3), w: .8}); } }
    const sw = B.reduce((a, b) => a + b.w, 0), sr = V(x, y0 + H * .36, z), wn = (p, b) => B.some(c => c !== b && (t => t > 0 && t < .92 && hypot(p.x - c.x, p.z - c.z) < c.R * kr(t) * .82)((p.y - y0) / c.H));
    const nor = b => g => V((g.x - b.x) / b.R * .7 + (g.x - x) / R * .6, (g.y - y0 - b.H * .4) / b.H * 1.3 + .3, (g.z - b.z) / b.R * .7 + (g.z - z) / R * .6).normalize(), cien = g => .42 + .58 * gl((g.y - y0) / (H * .72) + .1);
    if (lod === 2) { B.length = 1; B[0].R = R; } if (rdzen) for (const b of B) { const W = [], m = lod ? 5 : 6, k = lod ? 2 : 3, c = zListy(this.k.lisc, .1), [u0, w0, u1, w1] = UV.mech; for (let i = 0; i <= k; i++) for (let j = 0; j <= m; j++) { const t = i / k, q = j / m * 2 * PI, rr = b.R * (lod === 2 ? .92 : .66) * kr(t) * rdzen, p = V(b.x + cos(q) * rr, y0 + b.H * .8 * t, b.z + sin(q) * rr); W.push(this.wierzch(p, nor(b)(p), u0 + (u1 - u0) * abs(j / m * 2 - 1), w0 + (w1 - w0) * t, c, c, .06 * t, 2, .3 + .2 * t)); } for (let i = 0; i < k; i++) for (let j = 0; j < m; j++) { const A = i * (m + 1) + j; this.I.push(W[A], W[A + m + 1], W[A + 1], W[A + 1], W[A + m + 1], W[A + m + 2]); } }
    if (lod === 2) return this;
    for (const b of B) {
      const ile = Math.round(n * b.w / sw), N = nor(b); for (let i = 0; i < ile; i++) {
        const t = Math.pow((i + .5) / ile, .85), q = i * 2.39996 + los() * .5, rr = b.R * kr(t) * (.86 + los() * .16), p = V(b.x + cos(q) * rr, y0 + b.H * t, b.z + sin(q) * rr); if (wn(p, b)) continue; const od = N(p), a = V(), c = V(), w = r * (.78 + los() * .44) / 2;
        if (jak === 'gora') { a.set(-sin(q) + (los() - .5) * .7, 0, cos(q) + (los() - .5) * .7).normalize(); c.copy(od).multiplyScalar(.75).add(V(0, wzn, 0)).normalize(); p.addScaledVector(c, -w * .35); } else { const nn = od.clone().add(V((los() - .5) * 1.1, (los() - .35) * 1.1, (los() - .5) * 1.1)).normalize(); a.crossVectors(V(los() - .5, 1, los() - .5), nn).normalize(); c.crossVectors(nn, a); }
        this.karta(rys, p, a.multiplyScalar(w), c.multiplyScalar(w), {v: min(1, los() * .7 + t * .35), ao: cien, gnie: .05 + .16 * t, norm: N, lis: kepy < 2 ? 2 : 1});
      }
      if (kw) for (let i = 0, m = Math.round(kw.n * 1.8 * b.w / sw * (lod ? .7 : 1)); i < m; i++) {
        const t = .22 + .78 * (i + .5) / m, q = i * 2.39996 + 1 + los() * .4, rr = b.R * kr(t) * 1.04, p = V(b.x + cos(q) * rr, y0 + b.H * t * 1.04, b.z + sin(q) * rr); if (wn(p, b)) continue; const od = V(cos(q) * rr / b.R, t * 1.1 - .15, sin(q) * rr / b.R).normalize(), N2 = g => od.clone().multiplyScalar(.6).addScaledVector(N(g), .5).add(V(0, .15, 0)).normalize(), R1 = kw.r * (.82 + los() * .36) * (lod ? 1.15 : 1), v2 = los(), o = {kol: 'lisc', v: .5, v2, ao: g => .7 + .3 * cien(g), gnie: .08 + .2 * t, norm: N2};
        if (kw.pion) { const g = od.clone().multiplyScalar(.75).add(V(0, .75, 0)).normalize(), h = R1 * 2, s = p.clone().addScaledVector(g, h * .35), e = V().crossVectors(g, od).normalize(), e2 = V().crossVectors(e, g); this.karta(kw.rys, s, e.multiplyScalar(R1), g.clone().multiplyScalar(h), {...o, lustro: false}); if (!lod) this.karta(kw.rys, s, e2.multiplyScalar(R1), g.clone().multiplyScalar(h), {...o, lustro: false}); }
        else { const e = V().crossVectors(V(0, 1, 0), od).normalize(), g = V().crossVectors(od, e); this.karta(kw.rys, p.clone().addScaledVector(od, R1 * .25), e.clone().multiplyScalar(R1), g.clone().multiplyScalar(R1), o); if (kw.kula && !lod) { this.karta(kw.rys, p, od.clone().multiplyScalar(R1), g.multiplyScalar(R1), o); } }
      }
    } return this;
  }
  
  lisc1(rys, x, y, z, az, r, {poch = .5, v = this.los(), gnie = .12, ao = .85} = {}) { const n = V(cos(az) * poch, 1, sin(az) * poch).normalize(), b = V(cos(az), -poch, sin(az)).normalize(); return this.karta(rys, V(x, y, z), V().crossVectors(b, n).setLength(r), b.multiplyScalar(r), {v, gnie, ao, lis: 2, lustro: false, norm: () => n}); }


  
  luk(rys, {az = 0, x = 0, y = 0, z = 0, dl = .6, sz = .2, e0 = 70, e1 = -20, seg = 3, v = .5, v2 = .5, gnie = .3, kol = 'lisc', kol2 = 'kwiat', skret = 0, rynna = 0, ao0 = .45, odwr = 0, zw = 1, ep = 1.15} = {}) {
    let [u0, w0, u1, w1] = UV[rys]; if (odwr) [w0, w1] = [w1, w0]; const c = zListy(this.k[kol], v), d = zListy(this.k[kol2] || '#ffffff', v2), p = V(x, y, z), W = [], bok = V(-sin(az), 0, cos(az)), kol3 = rynna ? 3 : 2;
    for (let i = 0; i <= seg; i++) { const t = i / seg, e = (e0 + (e1 - e0) * Math.pow(this.lod ? (i + .5) / (seg + .2) : t, ep)) * D, k = V(cos(az) * cos(e), sin(e), sin(az) * cos(e)), n = V(-cos(az) * sin(e), cos(e), -sin(az) * sin(e)); if (n.y < 0) n.negate(); n.y += .5; n.normalize(); const b = bok.clone().addScaledVector(V(0, 1, 0), skret).normalize(); for (let j = 0; j < kol3; j++) { const u = j / (kol3 - 1), q = p.clone().addScaledVector(b, (u - .5) * sz * (zw + (1 - zw) * gl(t * 1.6))); if (rynna && j !== 1) q.y += rynna * sz; const nn = n.clone().addScaledVector(b, rynna ? (.5 - u) * 1.1 : 0).normalize(); W.push(this.wierzch(q, nn, u0 + (u1 - u0) * u, w0 + (w1 - w0) * t, c, d, gnie * t, 2, ao0 + (1 - ao0) * gl(t * 1.7))); } p.addScaledVector(k, dl / seg); }
    for (let i = 0; i < seg; i++) for (let j = 0; j < kol3 - 1; j++) { const A = W[i * kol3 + j], B = A + kol3; this.I.push(A, A + 1, B, B, A + 1, B + 1); } return p;
  }
  rozeta(rys, n, o = {}) { if (this.lod) { n = Math.ceil(n * .55); o = {...o, sz: o.sz * 1.35, seg: 2, rynna: 0}; } for (let i = 0; i < n; i++) { const {los} = this, f = i / n, z = o.zewn ? f : 1; this.luk(rys, {...o, az: i * 2.39996 + los() * .5, dl: o.dl * (.78 + los() * .35) * (.75 + .25 * z), sz: o.sz * (.85 + los() * .3), e0: (o.e0 ?? 70) + (1 - z) * 16 + (los() - .5) * 14, e1: (o.e1 ?? -20) + (1 - z) * 40 + (los() - .5) * 20, x: (o.x || 0) + (los() - .5) * (o.rozrz || .06), z: (o.z || 0) + (los() - .5) * (o.rozrz || .06), v: los(), v2: los(), skret: (los() - .5) * .5}); } return this; }
  
  krzyz(rys, {x = 0, y = 0, z = 0, w = 1, h = 1, n = 2, pochyl = 0, v, kol = 'lisc', kol2 = 'kwiat', gnie = .3, ao0 = .5, a0 = this.los() * 3, wyp = 0, kv = this.los(), lis = 1} = {}) {
    if (this.lod) n = min(n, 2); v ??= this.los(); for (let i = 0; i < n; i++) { const a = a0 + i / n * PI, r = V(cos(a), 0, sin(a)), t = V(-sin(a), 0, cos(a)), g = V(0, 1, 0).addScaledVector(t, pochyl * (i % 2 ? -1 : 1)).normalize(), s = V(x, y, z).addScaledVector(g, h / 2).addScaledVector(t, wyp * (i % 2 ? -1 : 1)); this.karta(rys, s, r.multiplyScalar(w / 2), g.multiplyScalar(h / 2), {kol, kol2, v, v2: kv, lis, gnie: p => gnie * gl((p.y - y) / h), ao: p => ao0 + (1 - ao0) * gl((p.y - y) / h * 1.5), norm: p => V((p.x - x) / w * .9, .75, (p.z - z) / w * .9).normalize()}); } return this;
  }
  
  kwiat(rys, p, r, n = V(0, 1, 0), {v, gnie = .3, kol2 = 'kwiat', ao = 1} = {}) { const q = n.clone().normalize(), a = V().crossVectors(abs(q.y) > .95 ? V(1, 0, 0) : V(0, 1, 0), q).normalize(), b = V().crossVectors(q, a), k = q.clone().add(V(0, .6, 0)).normalize(); return this.karta(rys, p, a.multiplyScalar(r), b.multiplyScalar(r), {kol: 'lodyga', kol2, v2: v ?? this.los(), gnie, ao, norm: () => k}); }
  lodyga(a, b, r = .008, kol = 'lodyga') { if (this.lod) return this; return this.rura([a, b], [r, r * .7], 3, {kora: 'kora_gladka', kol, gnie: p => p === b ? .3 : 0}); }
  
  lezy(rys, x, y, z, r, {v = this.los(), v2 = this.los(), kol = 'lisc', kol2 = 'kwiat', a = this.los() * 6.3, gnie = 0, ao = 1} = {}) { return this.karta(rys, V(x, y, z), V(cos(a), 0, sin(a)).multiplyScalar(r), V(sin(a), 0, -cos(a)).multiplyScalar(r), {kol, kol2, v, v2, gnie, ao, lis: 2, norm: () => V(0, 1, 0)}); }
  
  bryla(rys, {x = 0, y = -.05, z = 0, R = .5, H = .3, m = 8, k = 3, nier = .2, kol = 'lisc', pelna = 0, ao0 = .5, mech, ostre = 0} = {}) {
    const {los} = this, [u0, w0, u1, w1] = UV[rys], f = los() * 6, W = [], s = V(x, y, z); for (let i = 0; i <= k; i++) for (let j = 0; j <= m; j++) { const e = i / k * PI / 2 - (i ? 0 : pelna), q = j / m * 2 * PI, g = 1 + nier * (sin(q * 2 + f) * .6 + sin(q * 3 + e * 4 + f * 2) * .5 + sin(e * 5 + q + f) * .4) * cos(e * .8), p = V(x + cos(q) * cos(e) * R * g, y + sin(e) * H * g, z + sin(q) * cos(e) * R * g); const nn = p.clone().sub(s).divide(V(R, H, R)).normalize(), kb = zListy(this.k[kol], .3 + .5 * i / k); if (mech) kb.lerp(zListy(this.k[mech], .5), gl((nn.y - .5) * 3 + sin(q * 3 + f) * .5)); W.push(this.wierzch(p, nn, u0 + (u1 - u0) * (.04 + .92 * (.5 + .46 * cos(q) * cos(e))), w0 + (w1 - w0) * (.04 + .92 * (.5 + .46 * sin(q) * cos(e))), kb, zListy(this.k.kwiat || '#8fae4a', .5), 0, 0, ao0 + (1 - ao0) * gl(i / k * 1.6))); }
    for (let i = 0; i < k; i++) for (let j = 0; j < m; j++) { const A = W[i * (m + 1) + j], B = A + m + 1; if (!ostre) { this.I.push(A, B, A + 1, A + 1, B, B + 1); continue; } for (const T3 of [[A, B, A + 1], [A + 1, B, B + 1]]) this.sciana3(T3); } return this;
  }
  
  skala({x = 0, y = 0, z = 0, s = [.8, .5, .7], ciec = 11, m = 10, k = 5, mech = .5, pochyl = 0} = {}) {
    const {los} = this, P = [[0, 1, 0, .78 + los() * .1]]; for (let i = 0; i < ciec; i++) { const bok = i < ciec * .55, a = bok ? i / (ciec * .55) * 6.28 + los() * .7 : i * 2.4 + los(), e = bok ? los() * .28 : .5 + los() * .55; P.push([cos(a) * cos(e), sin(e), sin(a) * cos(e), bok ? .66 + los() * .24 : .74 + los() * .2]); } const [u0, w0, u1, w1] = UV.skala, W = [], c2 = zListy(this.k.lisc, .55), obr = los() * 6;
    for (let i = 0; i <= k; i++) for (let j = 0; j <= m; j++) { const e = -.35 + i / k * (PI / 2 + .35), q = j / m * 2 * PI + obr + (i % 2) * .3, d = V(cos(q) * cos(e), sin(e), sin(q) * cos(e)); let r = 1; for (const [a, b, c, h] of P) { const t = d.x * a + d.y * b + d.z * c; if (t > .05) r = min(r, h / t); } const p = V(d.x * r * s[0], d.y * r * s[1], d.z * r * s[2]), n = V(d.x / s[0], d.y / s[1], d.z / s[2]).normalize(); p.x += p.y * pochyl; const g = gl((n.y - .75 + mech * .5) * 1.6 + .1); W.push(this.wierzch(p.add(V(x, y, z)), n, u0 + (u1 - u0) * (.5 + .47 * d.x * r * (1 - max(0, d.y) * .25)), w0 + (w1 - w0) * (.5 + .47 * (abs(d.z) > .001 ? d.z * r * .7 + d.y * .3 : d.y * .3)), zListy(this.k.skala, .25 + los() * .5), c2, 0, 4 + g * .98, .5 + .5 * gl((p.y - y) / s[1] * 1.6 + .25))); }
    for (let i = 0; i < k; i++) for (let j = 0; j < m; j++) { const A = W[i * (m + 1) + j], B = A + m + 1; const uv = (n, p) => { const X = (abs(n.x) > abs(n.z) ? p.z - z : p.x - x) * .42, Y = (abs(n.y) > .75 ? p.z - z : p.y - y) * .42; return [u0 + (u1 - u0) * max(0, min(1, .5 + X)), w0 + (w1 - w0) * max(0, min(1, .4 + Y))]; }; this.sciana3([A, B, A + 1], uv); this.sciana3([A + 1, B, B + 1], uv); } return this;
  }
  
  sciana3(T3, uv) { const w = i => V(this.P[i * 3], this.P[i * 3 + 1], this.P[i * 3 + 2]), [a, b, c] = T3.map(w), n = V().crossVectors(c.clone().sub(a), b.clone().sub(a)); if (n.lengthSq() < 1e-9) return; n.normalize(); if (n.dot(V(this.N[T3[0] * 3], this.N[T3[0] * 3 + 1], this.N[T3[0] * 3 + 2])) < 0) n.negate(); for (const i of T3) { this.I.push(this.P.length / 3); for (const [A, k] of [[this.P, 3], [this.C, 3], [this.C2, 3], [this.UV, 2], [this.X, 2]]) for (let j = 0; j < k; j++) A.push(A[i * k + j]); if (uv) { const q = uv(n, w(i)); this.UV[this.UV.length - 2] = q[0]; this.UV[this.UV.length - 1] = q[1]; } const m = n.clone().multiplyScalar(.85).add(V(this.N[i * 3], this.N[i * 3 + 1], this.N[i * 3 + 2]).multiplyScalar(.3)).normalize(); this.N.push(m.x, m.y, m.z); } }
  geometria() {
    const g = new T.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new T.Float32BufferAttribute(a, k)); f('position', this.P, 3); f('normal', this.N, 3); f('uv', this.UV, 2); f('color', this.C, 3); f('kol2', this.C2, 3); f('cecha', this.X, 2); g.setIndex(this.I); g.computeBoundingBox(); g.computeBoundingSphere(); return g;
  }
}
export {V, D, gl};
