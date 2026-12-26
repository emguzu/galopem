 
import {SR, TAU, kl, bufor, normuj, filtr, bialy, mtof, ziarno} from './synteza.js';
function struna(d, n, f, {jasn = .5, poz = .15, tlum = .996, miekko = 0}) {
  miekko *= Math.min(1, (330 / f) ** .8);  
   
  const okr = SR / f - miekko, N = Math.max(2, Math.floor(okr - .3)), fr = okr - N, al = (1 - fr) / (1 + fr), b = new Float32Array(N), e = new Float32Array(N); let l = 0, sr = 0;
  for (let i = 0; i < N; i++) { l += ((Math.random() * 2 - 1) - l) * jasn; e[i] = l; sr += l / N; }
  const p = Math.max(1, N * poz | 0); for (let i = 0; i < N; i++) b[i] = e[i] - .9 * e[(i - p + N) % N] - .1 * sr;
  let w = 0, y1 = 0, ax = 0, ay = 0; for (let i = 0; i < n; i++) { const x = b[w], y = tlum * ((1 - miekko) * x + miekko * y1), ap = al * y + ax - al * ay; y1 = x; ax = y; ay = ap; b[w] = ap; d[i] = x; if (++w === N) w = 0; }
}
const pudlo = (d, L) => { const s = d.slice(); for (const [f, q, g] of L) { const x = filtr(s.slice(), 'bp', f, q); for (let i = 0; i < d.length; i++) d[i] += x[i] * g; } };
const zanik = (d, sek) => { const k = sek * SR | 0; for (let i = 0; i < k; i++) d[d.length - 1 - i] *= i / k; };
const flet = (dech, wib, HA, skok) => (d, n, f) => {
  const s = filtr(bialy(n), 'bp', f * 1.02, 6), s2 = filtr(bialy(n), 'bp', Math.min(f * 3, 9000), .8); let p = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, nar = kl(t / .055), w = kl((t - .3) / .5) * wib, v = Math.sin(TAU * 5.1 * t); p += f * (1 + w * v * .0055 - skok * Math.exp(-t * 38)) / SR; let x = 0; for (let k = 0; k < HA.length; k++) x += HA[k] * Math.sin(TAU * p * (k + 1)) * (k ? .75 + .25 * w * v : 1); d[i] = nar * (x * (1 + w * v * .13) + s[i] * dech * 2.4 + s2[i] * dech * (.35 + 1.3 * Math.exp(-t * 32))) * (1 + .25 * Math.exp(-t * 16)); }
};
const sumaSin = L => (d, n, f) => { for (const [k, a, t] of L) if (f * k < SR * .45) for (let i = 0; i < n; i++) d[i] += a * Math.sin(TAU * f * k * i / SR) * Math.exp(-i / SR * t); };
export const INST = {
  gitara: [2.6, (d, n, f) => { struna(d, n, f, {jasn: .42, poz: .2, tlum: .9975, miekko: .42}); pudlo(d, [[112, 3, .7], [218, 3, .5], [410, 2, .3]]); }],
  harfa: [3.2, (d, n, f) => { struna(d, n, f, {jasn: .3, poz: .42, tlum: .9988, miekko: .35}); pudlo(d, [[260, 1.5, .5]]); }],
  koto: [2.8, (d, n, f) => { struna(d, n, f, {jasn: .85, poz: .09, tlum: .9984, miekko: .3}); pudlo(d, [[330, 3, .5], [840, 3, .6], [1650, 2, .4]]); }],
  bas: [1.8, (d, n, f) => { struna(d, n, f, {jasn: .16, poz: .25, tlum: .9965, miekko: .5}); normuj(d); filtr(d, 'lp', 900); for (let i = 0; i < n; i++) d[i] += .5 * Math.sin(TAU * f * i / SR) * Math.exp(-i / SR * 2.4) + .2 * Math.sin(TAU * 2 * f * i / SR) * Math.exp(-i / SR * 4); }],
  kalimba: [1.5, (d, n, f) => { sumaSin([[1, 1, 3.4], [2.02, .12, 6], [5.42, .22, 16], [8.9, .08, 34]])(d, n, f); for (let i = 0; i < 200; i++) d[i] += (Math.random() - .5) * .25 * (1 - i / 200); }],
  flet: [2.6, flet(.16, 1, [1, .22, .1, .03], .012)], fujarka: [3.2, flet(.42, .8, [1, .1, .2, .04, .05], .05)], gwizd: [2, flet(.07, .6, [1, .06, .015], .02)],
  smyczki: [5, (d, n, f) => { for (let k = 0; k < 6; k++) { const g = f * (1 + (k - 2.5) * .0022); let p = Math.random(); for (let i = 0; i < n; i++) { p += g * (1 + .0016 * Math.sin(TAU * (4.3 + k * .27) * i / SR + k)) / SR; d[i] += (p % 1) * 2 - 1; } } filtr(d, 'lp', Math.min(1900, f * 4.5), .5); filtr(d, 'lp', 2600, .6); }],
   
  mruk: [5, (d, n, f) => { const r = bialy(n); let p = 0, q = 0; for (let i = 0; i < n; i++) { const w = 1 + .003 * Math.sin(TAU * 4.6 * i / SR); p += f * w / SR; q += f * 1.004 * w / SR; d[i] = (p % 1) + (q % 1) - 1 + r[i] * .04; } const s = d.slice(), b = filtr(s.slice(), 'bp', 820, 4), c = filtr(s, 'lp', 210, .7); filtr(d, 'bp', 340, 2.2); for (let i = 0; i < n; i++) d[i] += b[i] * .3 + c[i] * .8; }],
  przester: [2.4, (d, n, f) => { const o = {jasn: .7, poz: .13, tlum: .9992, miekko: .22}, G = [1, 1.4983, 2.003].map(k => { const a = new Float32Array(n); struna(a, n, f * k, o); return normuj(a, 1); }); for (let i = 0; i < n; i++) d[i] = Math.tanh((G[0][i] + G[1][i] * .8 + G[2][i] * .6) * 4); filtr(d, 'lp', 3400, .7); filtr(d, 'hp', 90, .7); pudlo(d, [[1100, 1.2, .5]]); }],
  tlumik: [.35, (d, n, f) => { const o = {jasn: .55, poz: .1, tlum: .985, miekko: .35}, G = [1, 1.4983].map(k => { const a = new Float32Array(n); struna(a, n, f * k, o); return normuj(a, 1); }); for (let i = 0; i < n; i++) d[i] = Math.tanh((G[0][i] + G[1][i] * .8) * 4) * Math.exp(-i / SR * 11); filtr(d, 'lp', 2100, .8); filtr(d, 'hp', 80, .7); }],
  solo: [2.6, (d, n, f) => { struna(d, n, f, {jasn: .6, poz: .2, tlum: .9996, miekko: .15}); normuj(d, 1); let p = 0; for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] * 6); filtr(d, 'lp', 2700, .8); filtr(d, 'hp', 250, .7); pudlo(d, [[900, 1.4, .6]]); }],
  fortepian: [3.4, (d, n, f) => { for (const o of [-.0006, .0007]) sumaSin([1, 2, 3, 4, 5, 6, 7].map(k => [k * Math.sqrt(1 + .0005 * k * k) * (1 + o), .8 / k ** 1.25, .9 + k * .75 * (f / 260) ** .5]))(d, n, f); const s = filtr(bialy(n), 'bp', 420, .8); for (let i = 0; i < 2400; i++) d[i] = d[i] * Math.min(1, i / 60) + s[i] * .25 * Math.exp(-i / 420); }],
  dzwonek: [3, sumaSin([[1, 1, 1.5], [2.41, .5, 2.4], [3.9, .3, 4], [5.2, .16, 7]])],
};
const modal = (L, sF, sA, sT) => (d, n) => { for (const [f, a, t, sp = 0] of L) { let p = 0; for (let i = 0; i < n; i++) { const s = i / SR; p += f * (1 + sp * Math.exp(-s * 42)) / SR; d[i] += a * Math.sin(TAU * p) * Math.exp(-s * t); } } if (sA) { const z = normuj(filtr(bialy(n), 'bp', sF, .7), 1); for (let i = 0; i < n; i++) d[i] += z[i] * sA * Math.exp(-i / SR * sT); } };
export const PERK = {
  dum: [1.1, modal([[82, 1, 5.5, .35], [131, .5, 8], [176, .35, 10], [246, .2, 14]], 700, .5, 60)], tek: [.3, modal([[410, .4, 26], [655, .5, 30], [930, .3, 38]], 2600, .8, 55)], stopa: [.4, modal([[50, 1, 9, 2.4]], 2600, .35, 190)], werbel: [.35, modal([[188, .6, 20, .3], [331, .3, 26]], 2900, 1.1, 17)],
  hat: [.09, modal([], 9000, 1, 60)], hatO: [.4, modal([], 8600, 1, 11)], tom: [.6, modal([[98, 1, 7, .6], [152, .4, 11]], 1400, .3, 80)], drewno: [.2, modal([[880, 1, 38], [1410, .4, 52]], 3000, .15, 200)], talerz: [2, modal([], 7000, 1, 2.8)],
  shaker: [.14, (d, n) => { const z = filtr(bialy(n), 'bp', 6200, 1); for (let i = 0; i < n; i++) d[i] = z[i] * Math.sin(Math.PI * (i / n) ** .7) ** 2; }],
  klask: [.25, (d, n) => { const z = filtr(bialy(n), 'bp', 1500, 1.1); for (let i = 0; i < n; i++) { const t = i / SR; d[i] = z[i] * (t < .033 ? Math.exp(-(t % .011) * 260) : Math.exp(-(t - .033) * 28)); } }],
  grzech: [.4, (d, n) => { const s = filtr(bialy(n), 'bp', 3700, 2.5); for (let i = 0; i < n; i++) d[i] = s[i] * (1 - i / n) ** 2 * (.3 + .7 * Math.abs(Math.sin(i * .0061 + Math.sin(i * .0017) * 3))); }],
  miotla: [.22, (d, n) => { const z = filtr(bialy(n), 'bp', 3600, .5); for (let i = 0; i < n; i++) d[i] = z[i] * Math.exp(-i / SR * 20) * Math.min(1, i / 250); }],
};
export const kluczNuty = (i, m) => PERK[i] ? 'p_' + i : i + Math.round(m / 4) * 4;
 
export function nutaBufor(ctx, inst, m) {
  if (PERK[inst]) { const [s, f] = PERK[inst]; return [bufor(ctx, 'p_' + inst, s, (d, n) => { f(d, n); normuj(d); zanik(d, .02); }), 1]; }
  const [s, f] = INST[inst], b = Math.round(m / 4) * 4; return [bufor(ctx, inst + b, s, (d, n) => { f(d, n, mtof(b)); normuj(d); zanik(d, .12); }), 2 ** ((m - b) / 12)];
}
