 
 
import {Zbior, sin, cos, PI, max} from './baza.js';
export default function (H) {
  const z = new Zbior('przed_dworem', {zasieg: 150, bliz: 30, prog: 26}), l = (a, b) => z.los(a, b), glaz = (x, y, r, wys = .7, kol = 1) => { z.glaz(x, y, H(x, y) + r * wys * .3, r, r * .82, r * wys, {c: z.z('#a39c90', '#948d84', '#b0a797'), kat: l(0, 180)}); z.plama(x, y, r * 1.25, r * 1.1, 0, .6); if (kol) z.kol(x, y, r * .9); };
   
  z.w(173.2, 163.6, H(173.2, 163.6), 20, () => { z.profil([[-.45, -.2], [.45, -.2], [.42, .78], [.3, 1.02], [-.36, .96], [-.44, .6]], -.2, .2, {c: '#7d776f', t: 'kamien', pom: 'g'}); z.plama(0, 0, .7, .45, 0, .7); z.kol(0, 0, .42); });
  glaz(175.6, 165.9, .5); glaz(174.8, 167.5, .44); for (const [x, y, r] of [[171.4, 165.2, .2], [172.2, 166.6, .24], [171.7, 161.9, .22], [173.6, 160.9, .26], [177.3, 163.9, .22]]) glaz(x, y, r, .7, 0);
   
   
  const roza = (x, y, r, kw) => { const h = H(x, y); for (let i = 0; i < 4; i++) { const a = i * 1.7 + l(0, 1), q = r * .45; z.glaz(x + cos(a) * q, y + sin(a) * q, h + r * .5, r * l(.5, .7), r * .6, r * l(.55, .8), {c: z.z('#4c7a38', '#5c8b40', '#3f6c34'), kat: l(0, 180)}); } z.osobno(() => { for (let i = 0; i < 15; i++) { const a = l(0, 6.28), e = l(.1, 1), q = r * .98 * Math.sqrt(1 - e * e * .8); z.glaz(x + cos(a) * q, y + sin(a) * q, h + r * (.45 + e * .75), .085, .085, .07, {c: z.z(...kw)}); } }); z.plama(x, y, r * 1.2, r * 1.2, 0, .6); };
  for (const [x, y, r, i] of [[172.3, 150.7, .75, 0], [173.8, 148.4, .65, 1], [171.6, 148.6, .7, 2], [175.6, 146.0, .6, 0], [170.0, 151.4, .55, 1]]) roza(x, y, r, [['#d94a6b', '#e87f97'], ['#f3d9dc', '#eab5c0'], ['#c93a45', '#e2606a']][i]);
   
  { const A = [139.7, 173.1], B = [134, 167.7], D = [137.6, 175.2], w = (u, v) => { const x = A[0] + (B[0] - A[0]) * u + (D[0] - A[0]) * v, y = A[1] + (B[1] - A[1]) * u + (D[1] - A[1]) * v; return [x, y, H(x, y) + .06]; }, pl = (u0, v0, u1, v1, o) => z.quad(w(u0, v0), w(u0, v1), w(u1, v1), w(u1, v0), {n: [2, 2], ...o});
    for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) pl(i / 9, j / 4, (i + 1) / 9, (j + 1) / 4, {c: z.z('#a9573f', '#9c4d38', '#b5654a'), t: 'mur'}); const [cx, cy] = w(.5, .5), n = 14; for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) { const f = (a, q) => { const x = cx + cos(a / n * 2 * PI) * q, y = cy + sin(a / n * 2 * PI) * q; return [x, y, H(x, y) + .085]; }, q0 = r ? .42 : .02, q1 = r ? .75 : .4; z.quad(f(i, q0), f(i, q1), f(i + 1, q1), f(i + 1, q0), {c: z.z('#aaa294', '#99917f', '#bdb4a2'), t: 'otoczaki'}); } }
   
  z.plama(129.9, 139, 1.2, 1.1, 0, .95); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; glaz(129.9 + cos(a) * 1.15, 139 + sin(a) * 1.05, l(.13, .2), .8, 0); }
  for (const [x, y, r] of [[134.6, 133.5, .62], [135.5, 133.1, .48], [134.1, 132.6, .5], [135.1, 134.2, .4], [133.7, 133.8, .36]]) glaz(x, y, r); z.glaz(134.8, 133.3, H(134.8, 133.3) + .62, .45, .4, .34, {c: '#a89f92'});
  for (let i = 0; i < 16; i++) { const a = i * 2.4, q = .28 * Math.sqrt(i) * 1.5; z.glaz(132.6 + cos(a) * q * 1.3, 126 + sin(a) * q, H(132.6, 126) + max(.1, .56 - q * .3), l(.3, .5), l(.28, .42), l(.24, .36), {c: z.z('#8f8a7c', '#7f8468', '#9a9284'), kat: l(0, 180)}); } z.glaz(132.6, 126, H(132.6, 126) + .12, .95, .8, .42, {c: '#7f8468'});   z.kol(132.6, 126, 1.7);
  return {siatki: [z]};
}
