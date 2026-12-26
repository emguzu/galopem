 
import {Zbior, RAD, hypot, round} from '../miejsca/baza.js';
import {O, KAT, naPlan} from './uklad.js';
import {MUREK, GLAZY_S, przekroj, punkt} from './skarpa_uklad.js';
const KAM = ['#aea79b', '#9b9791', '#c1b39d', '#94989a', '#bda293', '#a79f8a', '#cbbfab'], CEGLA = '#b98368', CEGLA2 = '#a06a54', FUGA = '#c4b9a6';
export default function skarpa(H, X) {
  const z = new Zbior('ogrod_skarpa', {zasieg: 120, bliz: 13, prog: 18}); z.X = X; const kam = (s, v, r, h = 0, o = {}) => { const [x, y] = punkt(s, v); z.glaz(x, y, H(x, y) + h, r, r * z.los(.72, .92), r * z.los(.6, .8), {d: 0, c: z.z(...KAM), kat: z.los(0, 360), ...o}); };
   
  for (let s = 14.3; s < 43;) { const [vk] = przekroj(s), r = z.los(.24, .4); kam(s, vk + .16 + z.los(-.05, .05), r, .06, r > .27 ? {d: undefined, lod: 1, mech: .25} : {}); s += r * 1.62; }
  z.blisko(() => { for (let s = 14.4; s < 43; s += z.los(.26, .42)) kam(s, przekroj(s)[0] - .1 + z.los(-.05, .05), z.los(.12, .2), .16); for (let s = 14.5; s < 43; s += z.los(.4, .75)) kam(s, przekroj(s)[0] + .5 + z.los(-.12, .2), z.los(.12, .24), .02); });
   
  for (let s = 14.2; s < 43;) { const vs = przekroj(s)[2], r = z.los(.2, .33); kam(s, vs - .08 + z.los(-.05, .05), r, .04); s += r * 1.75; }
   
  for (const [s, t, r] of GLAZY_S) { const [vk, , vs] = przekroj(s); kam(s, vk + (vs - vk) * t, r, r * .12, {d: undefined, lod: 1, mech: .3}); }
  z.blisko(() => { for (let i = 0; i < 170; i++) { const s = z.los(14.6, 42.5), [vk, , vs] = przekroj(s); kam(s, vk + (vs - vk) * z.los(.18, .92), z.los(.09, .24), .01); } });
   
  z.w(O[0], O[1], 0, KAT, () => { const {a, b, h0, h1, gr} = MUREK, L = hypot(b[0] - a[0], b[1] - a[1]), sp = (h0 - h1) / L, g = gr / 2;
    const bok = (A, B, nx, znak) => { const zs = znak > 0 ? h0 : h1, f = (s, zz, w = 0) => [A[0] + (B[0] - A[0]) * s / L + nx * (g + w), A[1] + (B[1] - A[1]) * s / L, zz - znak * sp * s], grunt = s => H(...naPlan(...f(s, 0, .3))) + znak * sp * s, d0 = zs - (znak > 0 ? 1.75 : .9);
      z.X.lico.sciana(z, f, L, d0, zs - .2, [nx, 0], {ile: znak > 0 ? 9 : 0, gr: grunt}); z.osobno(() => 0, () => z.quad(f(0, d0, -.05), f(L, d0, -.05), f(L, zs - .2, -.05), f(0, zs - .2, -.05), {c: FUGA})); z.quad(f(0, zs - .21, .03), f(L, zs - .21, .03), f(L, zs - .07, .03), f(0, zs - .07, .03), {c: CEGLA2, t: 'mur', rz: 2, ciem: [.8, 1]}); };
    bok(a, b, 1, 1); bok(b, a, -1, -1);
    const n = round(L / .125), zc = v => h0 - (v - a[1]) * sp; z.osobno(() => { for (let i = 0; i < n; i++) { const v = a[1] + (i + .5) * L / n; z.w(a[0], v, zc(v) - .09, 0, () => z.box(0, 0, 0, gr + .1, L / n - .014, .09, {c: z.z(CEGLA, CEGLA, CEGLA2, '#c59277', '#a87762'), t: 'gladkie', j: .2}), {rx: -Math.atan(sp) / RAD}); } }, () => { const e = gr / 2 + .05; z.quad([a[0] - e, a[1], zc(a[1])], [a[0] + e, a[1], zc(a[1])], [a[0] + e, b[1], zc(b[1])], [a[0] - e, b[1], zc(b[1])], {c: CEGLA, t: 'mur'}); });
    for (const [dx, dy, r, hz] of [[0, .1, .3, -.3], [.22, .3, .24, -.36], [-.16, .34, .2, -.4]]) z.glaz(b[0] + dx, b[1] + dy, h1 + hz, r, r * .85, r * .95, {lod: 1, mech: .3, c: '#a59c90'}); z.box(a[0], a[1] - .02, h0 - .9, gr + .08, .2, .86, {c: '#a59c90', t: 'kamien'}); });
  return z;
}
