 
 
 
import {M} from '../mapa.js';
import {RAD, sin, cos} from './baza.js';
import {nagrobek, naZdarzenie} from './grob.js';
export {naZdarzenie};
const O = M.obiekty.find(o => o.typ === 'pamiatka_diany') || {x: 152.4, y: 108}, KAT = 125, C = cos(KAT * RAD), S = sin(KAT * RAD), plan = (x, y) => [O.x + x * C - y * S, O.y + x * S + y * C];  
export const DIANA = {p: [O.x, O.y], stoi: plan(0, -2.6), lawka: [O.x + 1.4, O.y + 3.7], katLawki: 11, r: 5.2};
const lawka = (z, H) => { const [lx, ly] = DIANA.lawka, gl0 = H(lx, ly); z.w(lx, ly, gl0, DIANA.katLawki, () => { z.plama(0, 0, .78, .3, 0, .6); for (const s of [-1, 1]) z.glaz(s * .46, 0, .13, .2, .2, .25, {d: 0, c: '#938d83', mech: .5, nr: 3 + s}); z.fbox(0, 0, .35, 1.5, .38, .09, .02, {c: '#a77d55', t: 'belka', spod: 1}); for (const s of [-1, 0, 1]) z.kol(s * .5, 0, .24); }); };
export default H => nagrobek(H, {klucz: 'diana', x: O.x, y: O.y, kat: KAT, imiona: 'Diana', napis: 'Diana. Dobry pies.', r: DIANA.r, potem: lawka,
  kwiaty: [[-.62, -.55, '#f4eef0', 4], [-.28, -.72, '#e3a9c0', 3], [.2, -.7, '#f6f1e4', 4], [.58, -.52, '#dd9ab8', 4], [.88, -.12, '#f4eef0', 3], [-.95, .1, '#c9a6d8', 3], [-.02, -.92, '#c9a6d8', 3], [.42, -.84, '#f4eef0', 3], [-.8, -.3, '#f6f1e4', 3]]});
