 
 
import {Model, ton} from '../../postacie/rdzen.js';
const {sin, cos, PI, max} = Math, R = (p, a, b, k, w, o = {}) => ({p, a, b, k, w, ...o});
export const NAZWY = ['butelka', 'kopczyk', 'dol', 'skrzynia', 'wieko', 'zloto', 'list', 'kapelusz', 'ziemia', 'pilka'];
export function stworzRek({kontur = true} = {}) {
  const M = new Model(), K = M.K; M.kosc('korzen', null, [0, 0, 0]); for (const n of NAZWY) if (n !== 'wieko' && n !== 'zloto') M.kosc(n, 'korzen', [0, 0, 0]); M.kosc('wieko', 'skrzynia', [0, .3, -.17]); M.kosc('zloto', 'skrzynia', [0, 0, 0]);
   
  { const w = 'butelka', sz = '#7fd0a8', g = (x, r, q = 1) => R([x, .045, 0], r, r * .96, ton(sz, q), w);
    M.rura([g(-.15, .01, .85), g(-.14, .036, .9), g(-.11, .046, 1), g(.04, .047, 1.04), g(.085, .04, 1), g(.12, .022, .96), g(.15, .017, .95)], 10, {zam: [1, 1]});
    M.kula([-.04, .06, .015], [.07, .012, .02], '#d6ffe8', w, {nx: 6, ny: 3, obr: [.1, 0, .3]});  
    M.rura([R([.15, .045, 0], .02, .02, '#a97a4c', w), R([.172, .045, 0], .02, .02, '#b98a5a', w)], 8, {zam: [1, 1]});  
    M.rura([R([.165, .046, 0], .0145, .0145, '#fff4d2', w), R([.2, .052, 0], .017, .016, '#f6e8c4', w), R([.245, .068, 0], .018, .017, '#fff4d2', w), R([.285, .09, 0], .017, .016, '#f2e2b8', w), R([.3, .1, 0], .005, .005, '#2b2036', w)], 8, {zam: [0, 1]});  
    M.kula([.06, .006, 0], [.22, .014, .1], '#dcc58a', w, {nx: 9, ny: 3}); }
   
  { const w = 'kopczyk', z = '#6b4a30'; M.kula([0, .02, 0], [.62, .2, .56], (x, y) => ton(z, .8 + y * .35), w, {nx: 12, ny: 6, f1: PI / 2 + .1}); M.kula([.12, .13, -.1], [.28, .1, .26], ton(z, 1.12), w, {nx: 8, ny: 4, f1: PI / 2 + .1}); for (let i = 0; i < 7; i++) { const a = i * 2.2; M.kula([cos(a) * .55, .02, sin(a) * .5], [.08, .05, .07], i % 2 ? ton(z, 1.1) : ton(z, .9), w, {nx: 6, ny: 3}); }
    for (const s of [-1, 1]) M.rura([R([-.34, .22, -.28 * s], .022, .02, '#8b6a45', w), R([0, .42, 0], .02, .019, '#9a7650', w), R([.34, .62, .28 * s], .016, .014, '#8b6a45', w)], 6, {zam: [1, 1]}); }
   
  { const w = 'dol'; M.kula([0, .0, 0], [.62, .04, .56], '#3a2a1c', w, {nx: 12, ny: 3}); M.kula([0, .03, 0], [.4, .02, .36], '#241811', w, {nx: 10, ny: 3}); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; M.kula([cos(a) * .66, .04, sin(a) * .6], [.14, .075, .12], ton('#6b4a30', .85 + (i % 3) * .12), w, {nx: 6, ny: 4}); } }
   
  { const w = 'skrzynia', d = '#8a5a32', box = (x0, x1, y, hz, hy, k, ww, sc = 1) => M.rura([R([x0, y, 0], hz * sc / .707, hy / .707, k, ww), R([x1, y, 0], hz * sc / .707, hy / .707, k, ww)], 4, {kat0: PI / 4, zam: [1, 1], bok: [0, 0, 1]});
    box(-.27, .27, .15, .18, .15, d, w); for (const x of [-.2, .2]) box(x - .018, x + .018, .15, .192, .162, '#c9a850', w); box(-.275, -.265, .15, .13, .08, '#d9b84c', w);  
    M.kula([0, .285, 0], [.24, .05, .15], '#f0c03a', 'zloto', {nx: 9, ny: 4}); for (let i = 0; i < 6; i++) M.kula([-.17 + i * .07, .3 + (i % 2) * .02, ((i * 5) % 7 - 3) * .03], [.032, .012, .032], i % 2 ? '#ffe27a' : '#e6a92c', 'zloto', {nx: 6, ny: 3});
    const v = 'wieko'; box(-.28, .28, .325, .185, .035, ton(d, 1.1), v); for (const x of [-.2, .2]) box(x - .02, x + .02, .325, .197, .042, '#c9a850', v); M.kula([0, .355, 0], [.28, .045, .17], ton(d, 1.2), v, {nx: 10, ny: 3, f1: PI / 2}); }
   
  { const w = 'list'; M.rura([R([-.1, 0, 0], .028, .028, '#f6ecd0', w), R([0, .003, 0], .03, .03, '#fff4d8', w), R([.1, 0, 0], .028, .028, '#f2e4bc', w)], 9, {zam: [1, 1]}); M.kula([0, .028, 0], [.012, .012, .03], '#c4472d', w, {nx: 6, ny: 3}); }
   
  { const w = 'kapelusz', c = '#2a2530';
    M.kula([0, .06, 0], [.17, .045, .15], c, w, {nx: 12, ny: 4, f1: PI / 2 + .3}); M.kula([0, .105, 0], [.115, .1, .105], ton(c, 1.1), w, {nx: 10, ny: 6, f1: PI / 2 + .6});
    for (const [a, h] of [[0, .1], [PI * 2 / 3, .08], [PI * 4 / 3, .08]]) M.kula([cos(a) * .17, .08 + h * .2, sin(a) * .15], [.1, .028 + h * .1, .08], ton(c, .95), w, {nx: 8, ny: 4, obr: [0, -a, .5]});
    M.rura(Array.from({length: 11}, (_, i) => R([cos(i / 10 * PI * 2) * .118, .098, sin(i / 10 * PI * 2) * .108], .013, .011, '#d8b24a', w)), 6, {zam: [0, 0]});
    M.kula([-.112, .12, 0], [.012, .03, .03], '#f4efe0', w, {nx: 6, ny: 4}); }
   
  { const w = 'ziemia'; M.kula([0, 0, 0], [.09, .06, .08], '#6b4a30', w, {nx: 6, ny: 4}); }
   
  { const w = 'pilka', r = .13; M.kula([0, 0, 0], [r, r, r], '#fbf5e8', w, {nx: 12, ny: 8}); const f = (1 + Math.sqrt(5)) / 2, l = Math.hypot(1, f); for (const [a, b] of [[1, f], [-1, f], [1, -f], [-1, -f]]) for (const p of [[0, a, b], [a, b, 0], [b, 0, a]]) { const q = p.map(v => v / l * r * .8); M.kula(q, [.036, .036, .036], '#2f3a5c', w, {nx: 7, ny: 5}); } }
  M.pkt(0, -.1, 0, [0, 1, 0], '#fff', 'korzen'); const S = M.gotowe({nazwa: 'siwobrody_rekwizyty', kontur: kontur ? .006 : 0, rim: .5, skala: 1.6, cien: false}); S.frustumCulled = false; for (const n of NAZWY) if (n !== 'wieko' && n !== 'zloto') K[n].scale.setScalar(.001);
  return {siatka: S, K, M, trojkaty: M.trojkaty,
    ustaw(n, x, y, z, ry = 0, sk = 1, rx = 0, rz = 0) { const b = K[n]; b.position.set(x, y, z); b.rotation.set(rx, ry, rz, 'YXZ'); b.scale.setScalar(max(.001, sk)); }, schowaj(n) { K[n].scale.setScalar(.001); }, widac: n => K[n].scale.x > .01, zniszcz() { M.zniszcz(); }};
}
