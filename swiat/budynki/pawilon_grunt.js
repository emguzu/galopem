 
 
 
import {us10, xy10, DECK as D} from './poludnie_grunt.js';
import {poziom} from './poziomy.js';
const ul = (a, b, t) => a + (b - a) * t, C = Math.cos(-35.3 * Math.PI / 180), S = Math.sin(-35.3 * Math.PI / 180);
export {D, us10, xy10};
 
export const SPOD = D - .06, KROK = .32;
 
export const SCHODY = [[22.3, 25.5], [28.8, 32]], DOL_SCHODOW = -.85;
export const POWIERZCHNIE = [
  {id: 'weranda', r: [.2, .25, 32.62, 4.75], z0: D, z1: D},
  {id: 'taras', r: [32.62, .2, 39.5, 5.6], z0: D, z1: D},
  ...SCHODY.map(([a, b], i) => ({id: 'schody_' + i, r: [a, DOL_SCHODOW, b, .3], z0: D - .72, z1: D})),
];
 
const KOL = [];
{
  const k = (id, a, b, c, e, z0, z1) => KOL.push({id: 'pawilon_' + id, r: [a, b, c, e], z0, z1}), W = -9;
  k('pod_weranda', .2, .27, 32.62, 4.75, W, D - .03);  
  k('tyl_domu', .2, 4.75, 32.5, 10.6, W, D + 6); k('tyl_domu_2', .2, 4.75, 26, 10.6, W, D + 6);
  k('lewy_koniec', -.3, .25, .2, 4.75, W, D + 2.2);
  for (const u of [1.5, 4.2, 6.9, 9.6, 12.3, 15, 17.7, 20.4, 23.1, 25.8, 28.6, 30.6, 32.1]) k('slup_' + u, u - .13, .47, u + .13, .73, D - 1.2, D + 2.2);  
  k('taras_jezioro', 32.6, .1, 39.6, .46, D, D + 1); k('taras_wschod', 39.34, .1, 39.6, 5.6, D, D + 1); k('taras_slup_pergoli', 39.3, 1.6, 39.5, 1.8, D, D + 2.4);
  for (const [u, s, dl] of [[7.2, 1.3, 1.7], [10.9, 4.3, 1.6], [18.6, 4.3, 1.6], [26.6, 1.25, 1.7], [27.2, 3.9, 1.6], [30.6, 1.3, 1.4]]) k('lawka_' + u, u - dl / 2, s - .22, u + dl / 2, s + .3, D, D + .6);
  for (const [u, s, dl] of [[11, 3.55, 1.8], [18.7, 3.4, 2], [27, 2.1, 1.7]]) k('stol_' + u, u - dl / 2, s - .43, u + dl / 2, s + .43, D, D + .75);
  k('stolik_taras', 33.65, 2.6, 35.55, 3.6, D, D + .75); k('sofa_taras_1', 36.6, 4.4, 38.6, 5.1, D, D + .7); k('sofa_taras_2', 38.4, 2.6, 39.1, 4.2, D, D + .7);
  for (const u of [33.1, 39.2]) for (const s of [.9, 5.3]) k('filar_' + u + '_' + s, u - .1, s - .1, u + .1, s + .1, D - 3, D);  
  k('skarpa_tyl', 32.62, 4.5, 39.5, 5.6, W, D - .03); k('skarpa_lewa', 32.62, .2, 34.1, 4.5, W, D - .03); k('skarpa_prawa', 38.1, .2, 39.5, 4.5, W, D - .03);  
  for (const u of [34.35, 37.75]) k('slup_hamaka_' + u, u - .1, 3.2, u + .1, 3.4, D - 3, D); k('skrzynia_kaczek', 36.75, 1.75, 37.65, 2.25, D - 3, D);
}
export const KOLIZJE = KOL;
const pr = ([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]].map(([u, s]) => xy10(u, s));
 
export const OBRYS_DOMU = [[.2, 4.75], [32.5, 4.75], [32.5, 10.6], [26, 10.6], [26, 8.4], [.2, 8.4]].map(([u, s]) => xy10(u, s));
export const OBRYSY_BLOKU = [[-.35, DOL_SCHODOW - .45, 32.7, 4.8], [32.6, -3.7, 39.8, 5.9]].map(pr);
const sufit = (u, s, z) => z > D - .5 ? Infinity : u > .1 && u < 39.6 && s > .1 && s < 5.7 && (u < 32.7 ? s > .2 && s < 4.8 : true) ? SPOD : Infinity, g = t => Math.max(0, Math.min(1, t));
const dach = (u, s, z) => z < D - .5 ? g(1 - Math.max(0, .3 - s, s - 5.7) / 1.2) * g((u + .5) / 1) * g((40.2 - u) / 1) : u > 32.7 ? 0 : g(1 - Math.max(0, -.1 - s, s - 5, -u - .3, u - 32.8) / 1.2);  
 
export const PAWILON = poziom({X: 216, Y: 81.2, kat: -35.3, zakres: [-.9, -4.2, 40.6, 6.6], pow: POWIERZCHNIE, kol: KOL, zDom: D, krok: KROK, sufit, dach});
export const naPawilonie = PAWILON.na, gruntPawilonu = PAWILON.grunt, odPrzeszkodyPawilonu = PAWILON.odPrzeszkody, sufitPawilonu = PAWILON.sufit, dachKamery = PAWILON.dach;
