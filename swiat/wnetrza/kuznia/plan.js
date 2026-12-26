 
 
 
import {swiat, OX, OY} from '../../kit.js';
export const KAT = 42.7, Z0 = .15, X0 = 125.75, Y0 = 173.28, S0 = 37.5, V0 = -2.58;
const a = KAT * Math.PI / 180, C = Math.cos(a), D = Math.sin(a), pl = (s, v) => [X0 + s * C - v * D, Y0 + s * D + v * C];
export const naPlan = (u, v) => pl(u + S0, v + V0), doSwiata = (u, v, z = 0) => swiat(...naPlan(u, v), Z0 + z);
export const zPlanu = (x, y) => { x -= X0; y -= Y0; return [x * C + y * D - S0, -x * D + y * C - V0]; }, zSwiata = p => [...zPlanu(p.x + OX, OY - p.z), p.y - Z0];
 
export const katX = k => (k + KAT) * Math.PI / 180, obrotY = k => (k + KAT - 90) * Math.PI / 180;

export const UL = .37, UP = 4.88, VF = .4, VT = 4.95, ZA = 3.24, ZP = -3.06, ZS = 4.0;  
export const VS = 2.46, VA = 3.5;  
export const dachZ = v => 4.72 + (v - VS) * .444;
export const DRZWI = [2.15, 3.15, 1.85, 2.25], OKNA = [[.78, 1.5, 1.1, 2.4], [3.8, 4.52, 1.1, 2.4]];  
export const BELKI = [1.86, 3.47], WYJP = [3.8, 4.7, 2.05];  
export const KLAPA = {u0: UL, u1: 1.2, v0: 2.5, v1: 4.4, v2: 4.78};  
export const SCH = {ld: 2.03, ll: 1.24, vd: 2.05, vs: 1.06, zs: 1.0, gp: 1.16};  
export const KOWADLO = [2.95, 2.68], KOWAL = [2.95, 3.56, -90], PAL = [4.35, 2.65, .84], MIECH = [4.42, 3.82], BECZKA = [3.62, 1.62];
export const STOI = {kuj: [2.95, 1.86, 90], miech: [3.7, 4.02, 0]};  
const kl = (t, x, y) => t < x ? x : t > y ? y : t, rampa = (v, v0, z0, v1, z1) => z0 + (z1 - z0) * kl((v - v0) / (v1 - v0), 0, 1);
export const biegDolny = v => rampa(v, SCH.vd, 0, SCH.vs, SCH.zs), biegGorny = v => rampa(v, SCH.vs, SCH.zs, VA, ZA), biegP = v => rampa(v, KLAPA.v0, 0, KLAPA.v1, ZP), biegW = v => rampa(v, .3, ZP, -2.2, -.5);
 
export function podloga(u, v, z = 0, tol = .55) {
  let n = null; const K = KLAPA, w = (u0, v0, u1, v1, h) => { if (u < u0 || u > u1 || v < v0 || v > v1) return; if (typeof h === 'function') h = h(v); if (h <= z + tol && (n === null || h > n)) n = h; };
  if (!(u < K.u1 + .02 && v > K.v0 && v < K.v2)) w(UL, VF, UP, VT, 0); w(DRZWI[0], -1.2, DRZWI[1], VF, 0);
  w(SCH.ll, SCH.vs, SCH.ld, SCH.vd, biegDolny); w(UL, VF, SCH.ld, SCH.vs, SCH.zs); w(UL, SCH.vs, SCH.gp, VA, biegGorny); w(UL, VA, UP, VT, ZA);
  w(K.u0, K.v0, K.u1, K.v1, biegP); w(UL, VF, UP, VT, ZP); w(WYJP[0], -2.2, WYJP[1], VF, biegW); return n;
}
export const pokojW = (u, v, z) => z < -1.4 ? ['piwnica', 'Skrytka pod kuźnią'] : z > 2.6 ? ['antresola', 'Antresola'] : ['kuznia', 'Kuźnia'];
