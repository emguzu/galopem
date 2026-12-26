 
 
import {swiat, OX, OY} from '../../kit.js';
import {DOM, naPokladzie} from '../../nad_jeziorem/houseboat.js';
import {WODA} from '../../nad_jeziorem/lodz.js';
const {min, max, abs} = Math;
export const KAT = DOM.kat, P = DOM.poklad, [K0, K1, KV] = DOM.kabina, H = DOM.h, ZD = P + H + .31, SC = -1.6;  
const a = KAT * Math.PI / 180, C = Math.cos(a), D = Math.sin(a);
export const naPlan = naPokladzie, doSwiata = (u, v, z = 0) => swiat(...naPlan(u, v), WODA + z);
export const zPlanu = (x, y) => { x -= DOM.x; y -= DOM.y; return [x * C + y * D, -x * D + y * C]; }, zSwiata = p => [...zPlanu(p.x + OX, OY - p.z), p.y - WODA];
 
export const katX = k => (k + KAT) * Math.PI / 180, obrotY = k => (k + KAT - 90) * Math.PI / 180;
export const PRZEJSCIE = [-.8, .15, 2.0], DRZWI = [-1.9, -.62];  
export const LAMPA = [1.3, .3, P + 1.72], PIEC = [-.38, 1.6], STOLIK = [1.3, .3], LUNETA = [3.25, -1.2, ZD + 1.16], DRAB = {dol: [5.12, 1.55, P], gora: [4.28, 1.55, ZD], na: [3.4, 1.5, ZD]};
export const STOI = {ryby: [5.45, .72, 0], luneta: [2.72, -1.2, 0], drabina: [5.3, 1.45, 180]}, TRAP = [-1.6, -2.42];
 
export function podloga(u, v, z = 0, tol = .55) {
  const w = abs(v); if (z + tol >= ZD) return u > -5.55 && u < 4.12 && w < 2.02 ? ZD : null; if (z + tol < P) return null;
  if (u > -5.0 && u < 2.98 && w < 2.64) return P; if (u >= 2.8 && u < 5.68 && w < (u < 3.85 ? 2.26 : min(1.9, 1.9 - max(0, u - 5.15) * .7))) return P; return null;
}
export const pokojW = (u, v, z) => z > 2.4 ? ['dach', 'Dach z widokiem'] : u > K1 || abs(v) > 2.05 ? ['poklad', 'Pokład'] : u < SC ? ['koja', 'Sypialnia na rufie'] : ['salon', 'Dom na wodzie'];
