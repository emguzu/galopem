 
 
const {cos, sin, PI, max, min} = Math, uklad = (x, y, kat) => { const c = cos(kat * PI / 180), s = sin(kat * PI / 180); return {pl: (u, v) => [x + u * c - v * s, y + u * s + v * c], lok: (X, Y) => { const a = X - x, b = Y - y; return [a * c + b * s, -a * s + b * c]; }}; };
const SIL = uklad(197.42, 247.06, 44), MAG = uklad(175.65, 124.3, -45.95), PO = {u0: 48, u1: 56.1, v0: -.5, v1: 14.5, z: .7};
import {OBRYS_DOMU, OBRYSY_BLOKU} from '../swiat/budynki/pawilon_grunt.js';
export const PRZEJEZDNE = new Set(['wiata_zboza', 'wiata45', 'b11', 'b10', 'wiatka_owiec']);  
const box = (U, u0, u1, v0, v1, id, niski = 0) => ({id, obrys: [U.pl(u0, v0), U.pl(u1, v0), U.pl(u1, v1), U.pl(u0, v1)], niski}), kol = (U, u, v, r) => { const [x, y] = U.pl(u, v); return {x, y, r}; };
 
export const KOPY = [[14.2, 3.0, 2.7, 1.9, 2.1, 80], [9.4, 2.7, 2.6, 1.7, 1.6, 48], [5, 2.4, 1.6, 1.2, 1, 18]];
export const WIATKA = uklad(-146, 88, 20);  
export const sciany = () => [
   
  box(WIATKA, -2.6, 2.6, 1.4, 1.62, 'wiatka_tyl'), box(WIATKA, 2.45, 2.62, -1.5, 1.5, 'wiatka_bok'), box(WIATKA, -2.62, -2.45, -1.5, 1.5, 'wiatka_bok'), ...[-2.5, 0, 2.5].map(u => kol(WIATKA, u, -1.5, .1)),
   
  {id: 'pawilon_dom', obrys: OBRYS_DOMU}, ...OBRYSY_BLOKU.map(obrys => ({id: 'pawilon_blok', obrys})),
   
  ...[[48.3, 0], [55.6, 0], [48.3, 14], [55.6, 14]].map(([u, v]) => kol(SIL, u, v, .24)), box(SIL, 48.68, 48.82, .1, 4.7, 'wiata_bariera', .75), box(SIL, 50.28, 50.42, 9.5, 13, 'wiata_bariera', .6), box(SIL, 48.45, 49.95, 11.8, 12, 'wiata_bariera'), box(SIL, 46.55, 46.7, 4.4, 12.4, 'wiata_szopka'), box(SIL, 46.6, 48.45, 12.2, 12.4, 'wiata_szopka'), kol(SIL, 49.95, 5.2, .12),
   
  box(MAG, .6, 18.6, .4, .85, 'magazyn_mur'), box(MAG, .6, 1.05, .4, 9.2, 'magazyn_mur'), box(MAG, 18.15, 18.6, .4, 9.2, 'magazyn_mur'), ...KOPY.map(([u, s, a, b]) => box(MAG, u - a * .8, u + a * .8, max(.8, s - b), s + b * .8, 'magazyn_drewno'))];
 
export function plyta(x, y, h) { if (x < 218 || x > 245 || y < 274 || y > 300) return h; const [u, v] = SIL.lok(x, y), d = max(PO.u0 - u, u - PO.u1, PO.v0 - v, v - PO.v1); return d >= 1 ? h : d <= 0 ? max(h, PO.z) : max(h, h + (PO.z - h) * (1 - d)); }
const DACHY = [[SIL, 'wiata', 47.9, 56, -.8, 14.9], [MAG, 'magazyn', 0, 19.2, 0, 10.4], [uklad(190.6, 165, 41.5), 'wiata', 1, 29.9, -9.8, 0]];
export const podDachem = (x, y) => { for (const [U, n, a, b, c, d] of DACHY) { const [u, v] = U.lok(x, y); if (u > a && u < b && v > c && v < d) return n; } return null; };
const NISKO = [[-245.1, 129.3], [-270.2, 192.8], [-146, 88]];  
export const niskiDach = (x, y) => { let n = 0; for (const [a, b] of NISKO) n = max(n, 1 - max(0, Math.hypot(x - a, y - b) - 7) / 5); return max(n, dachLodzi(x, y)); };
 
export const dachLodzi = (x, y) => max(0, 1 - max(0, Math.hypot(x - 5.9, y - 178.2) - 7) / 3);  
