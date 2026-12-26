 
 
import {B3} from '../../budynki/pierzeje.js';
import {swiat, OX, OY} from '../../kit.js';
export const {L, S, kat: KAT} = B3, Z0 = B3.z, MUR = .35, VK = 4.85, ZK = 6.3, T = .73;
const a = KAT * Math.PI / 180, C = Math.cos(a), D = Math.sin(a);
export const naPlan = (u, v) => [B3.x + u * C - v * D, B3.y + u * D + v * C], doSwiata = (u, v, z = 0) => swiat(...naPlan(u, v), Z0 + z);
export const zPlanu = (x, y) => { x -= B3.x; y -= B3.y; return [x * C + y * D, -x * D + y * C]; }, zSwiata = p => [...zPlanu(p.x + OX, OY - p.z), p.y - Z0];
 
export const katX = k => (k + KAT) * Math.PI / 180, obrotY = k => (k + KAT - 90) * Math.PI / 180;
export const dachZ = v => ZK - .12 - T * Math.abs(v - VK);  

 
const se = []; for (let i = 0; i < 10; i++) for (const d of [-.72, .72]) se.push(4.25 + i * 3.62 + d); se.push(40.1, 42, 43.9);
export const OKNA_SE = se.map(s => [s - .375, s + .375, 1.5, 2.2]);
const nw = []; for (let i = 0; i < 11; i++) for (const d of [-.6, .6]) nw.push(L - (5.2 + i * 3.6 + d)); export const OKNA_NW = nw.sort((p, q) => p - q).map(s => [s - .275, s + .275, 1.2, 2.2]);
export const LUKARNY = [11.6, 22.5, 33.5];  
 
export const WROTA = {brama: [S - 4.9, S - 2.3, 2.8], padok: [S - 1.5, S - .12, 2.1], boczne: [S - 7.9, S - 5.9, 2.3]}, WROTA_NE = [[1.3, 3.5, 2.4], [5.2, 7.4, 2.6]];
export const OKNO_K = [S - 3.9, 3.55], OKNO_P = [4.85, 3.85];  

 
export const MOD = 3.62, PRZOD = 4.6, B0 = 4.25 + MOD / 2, SRODKI = Array.from({length: 6}, (_, i) => 4.25 + MOD * (i + 1)), ZB = B0 + 6 * MOD;  
export const STREFY = [
  {id: 'brama', nazwa: 'Brama', r: [-1.2, 4.6, 2.4, 9.4]}, {id: 'pasza', nazwa: 'Kącik z paszą', r: [.3, .3, B0, 4.6]}, {id: 'boksy', nazwa: 'Boksy', r: [B0, .3, ZB, 4.6]},
  {id: 'myjka', nazwa: 'Myjka', r: [ZB, .3, ZB + MOD, 4.6]}, {id: 'siodlarnia', nazwa: 'Siodlarnia', r: [ZB + MOD, .3, ZB + 3 * MOD, 4.6]}, {id: 'siano', nazwa: 'Siano', r: [ZB + 3 * MOD, .3, L, 9.4]}, {id: 'korytarz', nazwa: 'Korytarz stajni', r: [2.4, 4.6, ZB + 3 * MOD, 9.4]}];
export const PADOK = [[0, 7.95], [-2.1, 7.95], [-2.1, 19.6], [20, 19.6], [20, 9.75]], FURTKA = [10.6, 13.0];  
