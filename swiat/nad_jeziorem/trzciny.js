 
 
import {Zbior, TAU, RAD, sin, cos, max, hypot, atan2} from '../miejsca/baza.js';
import {Liscie} from './liscie.js';
import {osPomostu} from './pomost.js';
import {KLADKA} from './houseboat.js';
import {WODA} from './lodz.js';
const TR = ['#5f9048', '#6d9c4e', '#80a856', '#a0b864', '#8fae58'];
 
export function sciany(H, nazwa, pasy, ziarno) {
  const L = new Liscie(nazwa, ziarno); for (const [a, b, s0, s1, b0, b1, od, bez] of pasy) { const l = hypot(b[0] - a[0], b[1] - a[1]), c = (b[0] - a[0]) / l, s = (b[1] - a[1]) / l;
    for (const e of [-1, 1]) for (let w = 0, v0 = b0; v0 <= b1; w++, v0 += od * .95) for (let u0 = s0 + (w % 2) * od * .5; u0 < s1; u0 += od) { const u = u0 + L.los(-.3, .3) * od, v = e * (v0 + L.los(-.12, .3) * od), x = a[0] + c * u - s * v, y = a[1] + s * u + c * v, g = H(x, y); if (g > WODA + .2 || g < WODA - 2.6 || bez?.(u, v)) continue;
      const k = L.los(.78, 1.12) * (g > WODA ? .8 : 1) * (w ? 1 : .86), n = w ? 2 : 3; L.krzyz('trzcina', x, y, max(g, WODA - .35) - .28, 1.5 * k, 2.75 * k, n, {c: TR[L.l() * TR.length | 0], cd: .38, cg: 1.05}); if (w === 0) L.krzyz(L.l() < .35 ? 'palka' : 'miecz', x - e * -s * .2, y - e * c * .2, max(g, WODA - .2) - .05, .8, 1.25, 1, {c: TR[L.l() * 3 | 0], cd: .45}); } }
  return L.mesh(170);
}
export function trzciny(H) {
  const O = osPomostu(), {a, b} = KLADKA, k = atan2(b[1] - a[1], b[0] - a[0]), z = new Zbior('nenufary', {zasieg: 90});
  const W = [sciany(H, 'nj_trzciny_dojscie', [[O.dojscie[0], O.dojscie.at(-1), .6, 7.6, 1.25, 4.3, .85, (u, v) => u > 6.1 && Math.abs(v) < 2.3]], 11), sciany(H, 'nj_trzciny_kladka', [[a, b, 1.2, 15.6, 1.3, 4.4, .95, (u, v) => u > 12.5 && v > 0]], 12)];  
  for (let i = 0; i < 34; i++) { const u = z.los(12, 21), v = z.los(3.4, 9.5), x = a[0] + cos(k) * u - sin(k) * v, y = a[1] + sin(k) * u + cos(k) * v, r = z.los(.16, .32), f = z.l() * TAU, n = 7; if (H(x, y) > WODA - .3) continue; z.wiel(Array.from({length: n}, (_, j) => { const q = f + (j + .2) / (n + .4) * TAU * .97; return [x + cos(q) * r, y + sin(q) * r, WODA + .035]; }), {c: z.z('#5f8a4a', '#719a52', '#86a85c')}); if (i % 6 === 0) z.tocz(x + .1, y, WODA + .04, [[.03, 0], [.1, .05], [.07, .11], [0, .09]], 7, {c: '#f4efe2'}); }
  return [...W, z];
}
