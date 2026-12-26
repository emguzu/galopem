 
 
 
import {T, Model, Spr, pole, el, kap, para, kl, mix, prz, mieszK, ton} from './rdzen.js';
const {sin, cos, PI, max, min, abs, exp} = Math, TAU = 2 * PI, RUDY = '#e2702a', CIEMNY = '#b9501e', BIAL = '#f6ead6', CZARNY = '#3a2426', STR = [['L', -1], ['P', 1]];

 
export function createFoxTail({dl = .86, gr = 1.08} = {}) {
  const N = 6, M = new Model(), od = dl / N; for (let i = 0; i <= N; i++) M.kosc('k' + i, null, [0, -i * od, 0]);
  const prom = u => gr * (u < .1 ? mix(.035, .07, u / .1) : .07 + .085 * sin(PI * min(1, (u - .1) / .9 * .93)) ** .75) * (u > .985 ? .2 : 1), W = u => { const q = u * N, i = min(N - 1, Math.floor(q)), f = q - i; return [['k' + i, 1 - f], ['k' + (i + 1), f]]; }, us = [0, .05, .12, .22, .34, .46, .58, .68, .76, .84, .92, .97, 1];
   
  M.rura(us.map((u, i) => ({p: [0, -u * dl, 0], a: prom(u), b: prom(u) * .86, w: W(u), k: f => u + .035 * sin(f * 3 + 1) > .64 ? BIAL : mieszK(RUDY, CIEMNY, .5 + .5 * sin(f * 2 + i * 1.7)), bok: [1, 0, 0]})), 10, {zam: [1, 1]});
  for (const [u0, a, l] of [[.3, .4, .2], [.42, 2.3, .22], [.5, 4.2, .2], [.62, 1.2, .2], [.66, 3.3, .19], [.58, 5.4, .2]]) { const r = prom(u0) * .96, c = cos(a), s = sin(a); M.wstega([0, .4, .75, 1].map(t => { const u = min(.99, u0 + t * l), q = prom(u) + .012 + .02 * t; return [c * (t ? q : r), -u * dl, s * (t ? q : r) * .9]; }), {szer: t => .1 * (1 - t * .3), k0: RUDY, k1: u0 > .45 ? BIAL : '#f0904a', W: t => W(min(.99, u0 + t * l)), bok: [-s, 0, c], N: [c, 0, s], pasm: 4}); }
   
  M.rura([[.045, .055], [.03, .08], [-.05, .084], [-.066, .06]].map(([y, r], i) => ({p: [0, y, 0], a: r * gr, b: r * gr, k: i % 2 ? '#fff3d6' : '#f4c95d', w: 'k0'})), 9); for (const s of [-1, 1]) M.kula([s * .06, .0, .085], [.058, .04, .022], '#c0342c', 'k0', {nx: 8, ny: 5, obr: [0, 0, s * .35]}); M.kula([0, 0, .1], [.02, .022, .018], ton('#c0342c', .75), 'k0', {nx: 6, ny: 4});
  const grupa = new T.Group(); grupa.name = 'kita'; const s = M.gotowe({nazwa: 'kita', kontur: .011, rim: .8, skala: 1.4}); s.frustumCulled = false; if (M.kontur) M.kontur.frustumCulled = false; grupa.add(s);
  const P = Array.from({length: N + 1}, (_, i) => new T.Vector3(0, -i * od, 0)), O = P.map(p => p.clone()), v = new T.Vector3(), d = new T.Vector3(), dol = new T.Vector3(0, -1, 0), q = new T.Quaternion(), q2 = new T.Quaternion(); let t = 0, zimny = true;
  return {grupa, model: M, dl, skocz() { zimny = true; },
     
    krok(dt, zaczep, wiatr, luz = 0, obrot = 0) {
      dt = min(dt, .05); t += dt; grupa.position.copy(zaczep); if (zimny || P[0].distanceTo(zaczep) > 2.5) { P.forEach((p, i) => { p.copy(zaczep); p.y -= i * od; O[i].copy(p); }); zimny = false; }
      const il = 2, h = dt / il, V = wiatr ? wiatr.length() : 0; for (let n = 0; n < il && h > 0; n++) { P[0].copy(zaczep); for (let i = 1; i <= N; i++) { const p = P[i], o = O[i], f = exp(-h * 3.2); v.copy(p).sub(o).multiplyScalar(f); o.copy(p); p.add(v); p.y -= 9 * h * h * 1.1; if (V > .3) { p.addScaledVector(wiatr, -h * h * (1.6 + .5 * luz)); const tr = (3 + V * 1.6 + luz * 5) * h * h; p.x += sin(t * 13 - i * 1.1) * tr; p.z += cos(t * 11 - i * 1.3) * tr; p.y += sin(t * 9 - i) * tr * .7 + V * h * h * .35; } } for (let k = 0; k < 5; k++) for (let i = 1; i <= N; i++) { d.copy(P[i]).sub(P[i - 1]); const l = d.length() || 1e-6, e = (l - od) / l; if (i > 1) { P[i - 1].addScaledVector(d, e * .5); P[i].addScaledVector(d, -e * .5); } else P[i].addScaledVector(d, -e); } for (let i = 1; i <= N; i++) { const lx = -sin(obrot), lz = -cos(obrot), b = (P[i].x - zaczep.x) * lx + (P[i].z - zaczep.z) * lz, m = .025 * i; if (b < m) { const e = m - b; P[i].x += lx * e; P[i].z += lz * e; O[i].x += lx * e; O[i].z += lz * e; } }   }
      q2.setFromAxisAngle(d.set(0, 1, 0), obrot); for (let i = 0; i <= N; i++) { const a = P[max(0, i - 1)], b = P[min(N, i + 1)], k = M.K['k' + i]; k.position.copy(P[i]).sub(zaczep); d.copy(b).sub(a).normalize(); q.setFromUnitVectors(dol, d); k.quaternion.copy(q).multiply(q2); }
      return this;
    }, zniszcz() { M.zniszcz(); }};
}

 
export function createFox({sk = 1.12} = {}) {
  const M = new Model(), K = M.K; M.kosc('biodra', null, [-.12, .16, 0]).kosc('piers', 'biodra', [.02, .36, 0]).kosc('glowa', 'piers', [.07, .55, 0]); for (const [n, s] of STR) M.kosc('uc' + n, 'glowa', [.03, .74, s * .085]).kosc('ng' + n, 'piers', [.08, .32, s * .07]); [[-.24, .08], [-.4, .07], [-.55, .13], [-.66, .24]].forEach(([x, y], i) => M.kosc('og' + i, i ? 'og' + (i - 1) : 'biodra', [x, y, 0]));
  const CI = pole([el([-.14, .16, 0], [.15, .15, .135], 'biodra', {k: .08}), kap([-.08, .22, 0], [.05, .44, 0], .115, .09, 'piers', {k: .09}), kap([.045, .44, 0], [.06, .6, 0], .085, .07, 'glowa', {k: .08}), ...para(s => el([-.05, .1, s * .1], [.13, .095, .062], 'biodra', {k: .05}))]);
  M.loft(CI, {srodki: [[-.17, .035], [-.15, .08], [-.13, .15], [-.095, .22], [-.055, .29], [-.01, .36], [.025, .43], [.045, .49], [.055, .55], [.06, .6]].map(([x, y]) => [x, y, 0]), osie: Object.fromEntries([0, 1, 2].map(i => [i, [.1, 1, 0]])), n: 13, kol: (x, y, z, n) => n[0] > .35 && y > .16 && abs(z) < .09 ? BIAL : mieszK(RUDY, CIEMNY, prz(.35, .02, y) * .6), tau: .05});
  for (const [n, s] of STR) { M.rura([[.05, .4, .055, .05, RUDY], [.085, .27, .042, .04, RUDY], [.1, .15, .031, .03, CZARNY], [.105, .05, .029, .03, CZARNY]].map(([x, y, a, b, k], i) => ({p: [x, y, s * (.065 + .008 * i)], a, b, k, w: i ? 'ng' + n : 'piers'})), 7, {zam: [0, 0]}); M.kula([.13, .026, s * .092], [.058, .03, .036], CZARNY, 'ng' + n, {nx: 8, ny: 5}); M.kula([.045, .026, s * .15], [.075, .028, .036], CZARNY, 'biodra', {nx: 8, ny: 5}); }
   
  const GL = pole([el([.06, .64, 0], [.125, .108, .135], 'glowa', {k: .06}), ...para(s => el([.055, .6, s * .085], [.085, .06, .06], 'glowa', {k: .05})), kap([.14, .612, 0], [.275, .59, 0], .056, .023, 'glowa', {k: .05})]);
  M.loft(GL, {srodki: [[-.05, .64], [-.02, .64], [.02, .638], [.06, .634], [.1, .628], [.14, .616], [.18, .606], [.225, .598], [.265, .592]].map(([x, y]) => [x, y, 0]), n: 14, kol: (x, y, z, n) => (y < .604 + abs(z) * .16 && x > -.01) || (x > .13 && y < .612) ? BIAL : RUDY, W: 'glowa'}); M.kula([.292, .6, 0], [.024, .02, .024], '#2a1c22', 'glowa', {nx: 8, ny: 5});
  for (const [n, s] of STR) {  
    M.rura([[0, .062, .03], [.35, .055, .026], [.7, .034, .018], [1, .004, .004]].map(([u, a, b], i) => ({p: [.035 - .03 * u, .715 + .17 * u, s * (.085 + .03 * u)], a, b, k: f => i > 1 ? CZARNY : i === 1 && cos(f + (s < 0 ? PI : 0)) > 2 ? BIAL : sin(f) * -1 > .3 ? '#f3c9a8' : RUDY, w: 'uc' + n, bok: [0, 0, 1]})), 8, {zam: [0, 1]});
    M.tusz = false; M.kula([.147, .664, s * .066], [.016, .031, .024], '#fffaf0', 'glowa', {nx: 9, ny: 6, obr: [0, s * -.5, 0]}); M.kula([.158, .662, s * .067], [.0095, .023, .0165], '#2a1c22', 'glowa', {nx: 8, ny: 5, obr: [0, s * -.5, 0]}); M.kula([.166, .672, s * .063], [.004, .007, .006], '#ffffff', 'glowa', {nx: 5, ny: 4});
    M.rura([0, .5, 1].map(u => ({p: [.152 - .03 * u, .703 + .012 * sin(PI * u), s * (.035 + .06 * u)], a: .011 - .006 * u, b: .006, k: CIEMNY, w: 'glowa'})), 5); M.rura([0, .33, .66, 1].map(u => ({p: [.262 - .1 * u, .574 - .012 * sin(PI * u) + .02 * u * u, s * (.012 + .05 * u)], a: .0045, b: .0045, k: CZARNY, w: 'glowa'})), 4); M.tusz = true;
  }
  const og = [[-.2, .1, .05], [-.29, .07, .085], [-.4, .07, .115], [-.5, .1, .128], [-.59, .16, .115], [-.66, .24, .08], [-.69, .31, .02]]; M.rura(og.map(([x, y, r], i) => ({p: [x, y + .03, 0], a: r, b: r * .9, k: f => i + .4 * sin(f * 3) > 4.3 ? BIAL : mieszK(RUDY, CIEMNY, .3 + .3 * sin(f * 2 + i)), w: i < 1 ? 'biodra' : 'og' + min(3, Math.floor((i - 1) * .75)), bok: [0, 0, 1]})), 9);
  const grupa = new T.Group(), c = new T.Group(); grupa.name = 'lisek'; grupa.add(c); c.scale.setScalar(sk); c.add(M.gotowe({nazwa: 'lisek', kontur: .0085, rim: .7, skala: 1.5, daleko: 700})); for (const n in K) K[n].userData.r0 = K[n].rotation.clone();
  const S = {p: new Spr(70, 9), g: new Spr(80, 10), h: new Spr(160, 12), y: new Spr(40, 9)}; let t = 0;
  return {grupa, model: M, zniszcz() { M.zniszcz(); },
    update(dt, {mode = 'siedzi', look = 0} = {}) {
      t += min(dt, .1); const ci = mode === 'cieszy' ? 1 : 0, uk = mode === 'klania' ? .5 - .5 * cos(min(1, (t % 2.6) / 2) * TAU) : 0, hop = S.h.krok(ci * max(0, sin(t * 8.5)) * .16, dt), p = S.p.krok(-uk * .62 + ci * .1, dt);
      K.biodra.position.y = K.biodra.userData.p0.y + hop; K.piers.rotation.set(0, 0, p + sin(t * 2.1) * .012); K.glowa.rotation.set(ci * sin(t * 4.2) * .16 + sin(t * .5) * .08, S.y.krok(kl(look, -1.3, 1.3), dt), -uk * .5 - p * .3 + sin(t * 1.1) * .04, 'YXZ'); for (const [i, [n, s]] of STR.entries()) { K['uc' + n].rotation.set(s * (uk * .5 + (sin(t * 1.3 + i * 2) > .95 ? sin(t * 40) * .2 : 0)), 0, uk * .4 - ci * .1); K['ng' + n].rotation.set(0, 0, -p + (ci && i ? max(0, sin(t * 8.5)) * .9 : 0) + uk * (i ? .75 : .1)); }
      for (let i = 0; i < 4; i++) K['og' + i].rotation.set(0, sin(t * (2.2 + ci * 7) - i * .7) * (.16 + ci * .16), i ? .03 * sin(t - i) : .1 + ci * .25); return this;
    }};
}
