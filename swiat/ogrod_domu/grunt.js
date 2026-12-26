 
 
import {zPlanu, ZL, ZP, ZT, SZK} from './uklad.js';
import {gruntSkarpy} from './skarpa_uklad.js';
const {min, max, hypot} = Math, gl = t => (t = max(0, min(1, t)), t * t * (3 - 2 * t));
 
const OS = [[137, 216, -1.45], [128, 211, -2.05], [111.5, 198, ZL], [94, 207, ZL - .1], [46, 214, -2.75]], SZER = 8, STOK = 19;
const ROW = [53, 224.5, -.3, -.954];  
export const RAMKA = [22, 170, 172, 246];
 
function brama(u, v) {
  const s = gl((-3.2 - u) / 4.5), przod = u < -1.5 ? [mix(.45, -1.5, s), mix(2.7, 10.5, s)] : u < 11 ? [.7, 1.5] : [mix(.7, .1, gl((u - 11) / 3)), mix(3.4, 6.2, gl((u - 11) / 4))]; return gl((v - przod[0]) / przod[1]);
}
const mix = (a, b, t) => a + (b - a) * t;
export function gruntOgrodu(x, y, h) {
  if (x < RAMKA[0] || x > RAMKA[2] || y < RAMKA[1] || y > RAMKA[3]) return h; let d = 1e9, L = 0;
  for (let i = 0; i < OS.length - 1; i++) { const [ax, ay, az] = OS[i], [bx, by, bz] = OS[i + 1], dx = bx - ax, dy = by - ay, t = max(0, min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))), q = hypot(x - ax - dx * t, y - ay - dy * t); if (q < d) { d = q; L = az + (bz - az) * t; } }
  const [u, v] = zPlanu(x, y); { const e = hypot(max(0, -3 - u, u - 11.4), max(0, -4.4 - v, v - 1.2)); h += (ZP - h) * (1 - gl(e / 1.8)); if (u > .4 && u < 10.6 && v > .5 && v < 8.2) h = min(h, ZT - .2); }  
  const k = (1 - gl((d - SZER) / STOK)) * brama(u, v); if (k > 0 && L < h) h += (L - h) * k; h = gruntSkarpy(x, y, h);
   
  { const a = x - ROW[0], b = y - ROW[1], w = Math.abs(a * ROW[2] + b * ROW[3]), dl = Math.abs(-a * ROW[3] + b * ROW[2]); if (w < 2 && dl < 8) h -= .38 * (1 - gl((w - .3) / 1.6)) * (1 - gl((dl - 3.5) / 4)); }
   
  const e = hypot(max(0, Math.abs((x - SZK.x) * SZK.c + (y - SZK.y) * SZK.s) - SZK.dl / 2 - .4), max(0, Math.abs(-(x - SZK.x) * SZK.s + (y - SZK.y) * SZK.c) - SZK.szer / 2 - .4)); return h + (SZK.z - .06 - h) * (1 - gl(e / 1.7));
}
