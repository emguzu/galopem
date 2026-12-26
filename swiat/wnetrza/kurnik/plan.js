 
 
import {swiat, OX, OY} from '../../kit.js';
export const KAT = 134.05, Z0 = .1; const L = 12.95, W = 7.4, KB = -45.95 * Math.PI / 180, CB = Math.cos(KB), SB = Math.sin(KB), X0 = 175.65 - 12.4 * CB - .3 * SB, Y0 = 124.3 - 12.4 * SB + .3 * CB;
export const naPlan = (u, v) => { const a = L - u, b = W - v; return [X0 + a * CB - b * SB, Y0 + a * SB + b * CB]; }, doSwiata = (u, v, z = 0) => swiat(...naPlan(u, v), Z0 + z);
export const zPlanu = (x, y) => { x -= X0; y -= Y0; return [L - (x * CB + y * SB), W - (-x * SB + y * CB)]; }, zSwiata = p => [...zPlanu(p.x + OX, OY - p.z), p.y - Z0];
 
export const katX = k => (k + KAT) * Math.PI / 180, obrotY = k => (k + KAT - 90) * Math.PI / 180;
export const U0 = 2.6, U1 = 8.7, V0 = .46, V1 = 6.94, H = 2.75, NISKO = {v: 1.6, z: 1.4}, DRZWI = [3.6, 4.7, 2.0], KLAPKA = [7.72, 8.42, .74], OKNO = [3.6, 4.4, 1.2, 2.1];
export const GN = {u: 8.18, v0: 2.15, w: .56, n: 5, z: [.42, .98]}, KASK = [5.55, 6.64, .98], POLKA = [4.75, 6.4];
 
export const JAJKA = [[8.4, 2.99, .6], [8.4, 4.11, 1.16], [8.4, 4.67, .6], [2.97, 1.98, .33], [4.1, 3.75, .06], [3.75, 6.42, .6]];
export function podloga(u, v) { return u > U0 - .3 && u < U1 + .3 && v > -1.2 && v < V1 + 1.2 ? 0 : null; }
