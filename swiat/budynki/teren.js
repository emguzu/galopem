 
 
 
 
 
 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
import {M, profilHopki, rzezba, rzutNaLinie, odlegloscWielokata, kolizja, staw, miejscaW, wolneOdDrzew} from '../mapa.js';
import {gruntPrzyDomu, gruntPrzyDomuPo} from './dom_grunt.js';
import {gruntPrzyDworze, odDworu} from './dwor_grunt.js';
import {lok, nadWykopem, wytnijWykop} from './taras_grunt.js';
import {gruntDomu10} from './poludnie_grunt.js';
import {gruntOgrodu, RAMKA as R_OGROD} from '../ogrod_domu/grunt.js';
import {POLE, RW, RH, G_DAL, G_PLAN, nawierzchnie, rysunekGruntu, zPlanow, materialGruntu, tekstura} from '../drogi.js';
import {MODULY} from '../swiat.js';

const D = await (await fetch(new URL('../teren.json', import.meta.url))).json();
const pole = n => (x, y) => { const a = Math.max(0, Math.min(D.nx - 1.001, (x - D.x0) / D.d)), b = Math.max(0, Math.min(D.ny - 1.001, (y - D.y0) / D.d)), i = a | 0, j = b | 0, u = a - i, v = b - j, k = j * D.nx + i, q = D[n]; return (q[k] * (1 - u) + q[k + 1] * u) * (1 - v) + (q[k + D.nx] * (1 - u) + q[k + D.nx + 1] * u) * v; };
export const JEZIORO = D.jezioro, odBrzegu = pole('lad'), laka = pole('laka'), gosp = pole('gosp');
const gl = t => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t)), odc = (a, b, t) => gl((t - a) / (b - a)), losy = s => () => (s = Math.imul(s, 48271) % 2147483647, (s & 0x7fffffff) / 2147483647);
const NODE = typeof process !== 'undefined' && !!process.versions?.node;
 
const oddech = NODE ? async () => {} : (() => { let t = performance.now(); return async () => { if (performance.now() - t < 12) return; await new Promise(f => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); f(); }; c.port2.postMessage(0); }); t = performance.now(); }; })();

 
const NX = POLE.sz + 1, NY = POLE.wy + 1, KW = 128, G = KW + 1, PROGI = [.035, .14, .5]; let H = new Float32Array(NX * NY); const wH = (i, j) => H[(j < 0 ? 0 : j >= NY ? NY - 1 : j) * NX + (i < 0 ? 0 : i >= NX ? NX - 1 : i)];
const wRamce = (r, z, f) => { for (let j = Math.max(0, Math.floor(r[1] - z - POLE.y)); j <= Math.min(NY - 1, Math.ceil(r[3] + z - POLE.y)); j++) for (let i = Math.max(0, Math.floor(r[0] - z - POLE.x)); i <= Math.min(NX - 1, Math.ceil(r[2] + z - POLE.x)); i++) f(POLE.x + i, POLE.y + j, j * NX + i); };
const ramka = P => [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))];
const DX = 147.708, DY = 158.892, DR = [DX - 40, DY - 40, DX + 40, DY + 40], daleko = (X, Y) => odDworu(Math.SQRT1_2 * (X - DX - Y + DY), Math.SQRT1_2 * (X - DX + Y - DY));
const FOSY = M.rzezba.filter(o => o.id === 'fosa'), kepy = (x, y) => gl(.5 + .75 * Math.sin(x * .31 + 1.7 * Math.sin(y * .23)) * Math.cos(y * .37 + x * .11));  
async function liczH() {
  {  
    const waga = t => [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6];
    const os = (n, p0, o, ile) => Array.from({length: n}, (_, i) => { const a = (p0 + i - o) / D.d, k = Math.floor(a); return [waga(a - k), [-1, 0, 1, 2].map(q => Math.max(0, Math.min(ile - 1, k + q)))]; });
    const X = os(NX, POLE.x, D.x0, D.nx), Y = os(NY, POLE.y, D.y0, D.ny), P = new Float32Array(NX * D.ny);
    for (let j = 0; j < D.ny; j++) for (let i = 0; i < NX; i++) { const [w, k] = X[i], r = j * D.nx; P[j * NX + i] = w[0] * D.h[r + k[0]] + w[1] * D.h[r + k[1]] + w[2] * D.h[r + k[2]] + w[3] * D.h[r + k[3]]; }
    for (let j = 0; j < NY; j++) { const [w, k] = Y[j], [a, b, c, d] = k.map(q => q * NX); for (let i = 0; i < NX; i++) H[j * NX + i] = w[0] * P[a + i] + w[1] * P[b + i] + w[2] * P[c + i] + w[3] * P[d + i]; }
  }
  await oddech();
   
  {
    const a = 32 * Math.PI / 180, C = Math.cos(a), Z = Math.sin(a);
    wRamce([220, 170, 330, 290], 0, (x, y, k) => { const dx = x - 254, dy = y - 214, u = dx * C + dy * Z, v = -dx * Z + dy * C; H[k] -= 2 * odc(9.5, 2.5, v) * odc(-34, -14, v) * odc(-16, -4, u) * odc(72, 52, u); });
  }
  wRamce([85, 140, 200, 250], 0, (x, y, k) => { H[k] = gruntPrzyDomu(x, y, H[k]); });
   
  wRamce(DR, 0, (x, y, k) => { H[k] = gruntPrzyDworze(x, y, H[k]); });
  wRamce([85, 140, 200, 250], 0, (x, y, k) => { H[k] = gruntPrzyDomuPo(x, y, H[k]); }); await oddech();  
  wRamce([190, 30, 280, 115], 0, (x, y, k) => { H[k] = gruntDomu10(x, y, H[k]); });
  wRamce(R_OGROD, 0, (x, y, k) => { H[k] = gruntOgrodu(x, y, H[k]); });  
   
  {
    const Z = new Uint8Array(H.length); for (const o of M.rzezba) wRamce(o.ramka, 1, (x, y, k) => { Z[k] = 1; });
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; if (Z[k]) H[k] = rzezba(POLE.x + i, POLE.y + j, H[k], false); }
  }
   
  await oddech(); for (const o of FOSY) wRamce(ramka(o.punkty), o.szer / 2 + o.skarpa, (x, y, k) => { const h = H[k], r = rzutNaLinie(x, y, o.punkty); if (h > JEZIORO + 1.3 || r.d > o.szer / 2 + 1.5) return; H[k] -= gl((JEZIORO + 1.2 - h) / .55) * (1 - gl((r.d - o.szer / 2 + 1.2) / 2.6)) * (.86 - .4 * kepy(x, y)); });
   
  for (const p of M.pomosty) {
    const P = p.splajn.p;
    if (p.typ === 'grobla') wRamce(ramka(P), 7, (x, y, k) => { const r = rzutNaLinie(x, y, P), t = 1 - odc(p.szer / 2 + .3, p.szer / 2 + 4.5, r.d); if (H[k] < p.h) H[k] += (p.h - .03 - H[k]) * t; });
    else if (p.typ === 'mostek') for (const [q, r] of [[P[0], P[1]], [P.at(-1), P.at(-2)]]) {
      const L = Math.hypot(q[0] - r[0], q[1] - r[1]), ux = (q[0] - r[0]) / L, uy = (q[1] - r[1]) / L;
      wRamce([q[0], q[1], q[0], q[1]], 7, (x, y, k) => { const a = x - q[0], b = y - q[1], s = a * ux + b * uy, w = Math.abs(-a * uy + b * ux) - p.szer / 2, t = (1 - odc(0, 2.5, w)) * (1 - odc(1.2, 5.5, s)) * odc(-1.6, -.3, s); H[k] += (p.h - .04 - H[k]) * t; });
    }
  }
   
  for (const t of M.trasy) if (t.przeszkody.some(p => ['hopka', 'stolik', 'mulda', 'banda'].includes(p.typ))) {
    const sp = t.splajn, B = t.przeszkody.filter(p => p.typ === 'banda').map(p => { const a = sp.w(p.s - 6).kat, b = sp.w(p.s + 6).kat; return {...p, zew: Math.sin(b - a) > 0 ? -1 : 1}; });
    wRamce(sp.ramka, 7, (x, y, k) => {
      const r = sp.rzut(x, y); if (r.d > t.szer / 2 + 5) return; let h = 0; const b = 1 - gl((Math.abs(r.bok) - t.szer / 2) / 2.2), w = t.szer / 2;
      for (const p of t.hopki) { if (p.objazd && r.bok < 1.9 - w) continue; let ds = r.s - p.s; if (t.petla) ds = ds > sp.dl / 2 ? ds - sp.dl : ds < -sp.dl / 2 ? ds + sp.dl : ds; h = Math.max(h, b * profilHopki(p, ds)); }
      for (const p of B) { let ds = Math.abs(r.s - p.s); if (t.petla) ds = Math.min(ds, sp.dl - ds); const e = r.bok * p.zew; h = Math.max(h, p.wys * gl((p.dl / 2 + 2 - ds) / 6) * (e < w + .4 ? gl((e - .3) / (w + .1)) : 1 - gl((e - w - .4) / 2.4))); }
      H[k] += h;
    });
  }
}
const poza = pole('h');
 
const trzcinyJ = pole('trzciny'), STRZ = M.nasadzenia.filter(o => o.pietro === 'trzciny' || o.pietro === 'bez_trzcin');   export const trzciny = (x, y) => { let t = trzcinyJ(x, y); for (const o of STRZ) if (x > o.ramka[0] && x < o.ramka[2] && y > o.ramka[1] && y < o.ramka[3] && odlegloscWielokata(x, y, o.obrys) < 0) t = o.pietro === 'trzciny' ? Math.max(t, .95) : 0; for (const o of FOSY) if (x > o.ramka[0] && x < o.ramka[2] && y > o.ramka[1] && y < o.ramka[3]) { const d = rzutNaLinie(x, y, o.punkty).d; if (d < o.szer / 2 + .5) t = Math.max(t, .9 * gl(1.35 * kepy(x + 3, y) + .22 * d - .75)); } return t; };
 
export function wysokosc(x, y) { const a = x - POLE.x, b = y - POLE.y; if (!(a >= 0 && b >= 0 && a < NX - 1 && b < NY - 1)) { const p = Math.max(0, Math.min(NX - 1.001, a)), q = Math.max(0, Math.min(NY - 1.001, b)), t = gl(Math.hypot(a - p, b - q) / 30), h = wysokosc(POLE.x + p, POLE.y + q); return h + (poza(x, y) - h) * t; }  
  const i = a | 0, j = b | 0, u = a - i, v = b - j, k = j * NX + i; return (H[k] * (1 - u) + H[k + 1] * u) * (1 - v) + (H[k + NX] * (1 - u) + H[k + NX + 1] * u) * v; }
 
export function normalna(x, y, cel = new T.Vector3()) { return cel.set(wysokosc(x - .5, y) - wysokosc(x + .5, y), 1, wysokosc(x, y + .5) - wysokosc(x, y - .5)).normalize(); }
 
const SL = 8, LX = POLE.sz / SL + 1, LY = POLE.wy / SL + 1; let lasT = new Float32Array(LX * LY);
async function liczLas() {  
  const Z = new Uint8Array(NX * NY), kolo = (px, py, r) => wRamce([px, py, px, py], r, (x, y, k) => { if ((x - px) ** 2 + (y - py) ** 2 < r * r) Z[k] = 1; });
  for (const L of [M.drogi, TRASY, M.cieki, M.pomosty]) { for (const o of L) for (const [px, py] of o.splajn.p) kolo(px, py, o.szer / 2 + 2); await oddech(); }
  for (const o of M.rzezba) if (o.m === 'osada' && (o.typ === 'row' || o.typ === 'wal')) for (let i = 0; i < o.punkty.length - (o.petla ? 0 : 1); i++) { const a = o.punkty[i], b = o.punkty[(i + 1) % o.punkty.length], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2); for (let q = 0; q <= n; q++) kolo(a[0] + (b[0] - a[0]) * q / n, a[1] + (b[1] - a[1]) * q / n, o.szer / 2 + (o.skarpa || 0) + 2); }
  const wolne = (x, y) => !Z[(Math.round(y) - POLE.y) * NX + Math.round(x) - POLE.x] && !kolizja(x, y, 3) && !staw(x, y) && !miejscaW(x, y).some(m => m.bezDrzew), t = new Float32Array(LX * LY); await oddech();
  for (let j = 0; j < LY; j++) for (let i = 0; i < LX; i++) { const x = POLE.x + i * SL, y = POLE.y + j * SL; if (odBrzegu(x, y) > 2 && laka(x, y) < .4 && gosp(x, y) < .4 && wolne(x, y)) t[j * LX + i] = 1; }
  const q = t.slice(); for (let j = 1; j < LY - 1; j++) for (let i = 1; i < LX - 1; i++) { const k = j * LX + i; q[k] = (t[k] * 4 + (t[k - 1] + t[k + 1] + t[k - LX] + t[k + LX]) * 2 + t[k - LX - 1] + t[k - LX + 1] + t[k + LX - 1] + t[k + LX + 1]) / 16; } return Uint8Array.from(q, v => Math.round(v * 255));
}
 
export const las = (x, y) => { const a = Math.max(0, Math.min(LX - 1.001, (x - POLE.x) / SL)), b = Math.max(0, Math.min(LY - 1.001, (y - POLE.y) / SL)), i = a | 0, j = b | 0, u = a - i, v = b - j, k = j * LX + i; return (lasT[k] * (1 - u) + lasT[k + 1] * u) * (1 - v) + (lasT[k + LX] * (1 - u) + lasT[k + LX + 1] * u) * v; };

 
const ODL = [0, 165, 300], ILE = KW * KW * 2 - 2;
 
const TR = new Uint16Array(ILE * 4), KX = POLE.sz / KW, KY = POLE.wy / KW; let gotTR = false;
function podzialy() { if (gotTR) return; gotTR = true; for (let i = 0; i < ILE; i++) {
  let id = i + 2, ax = 0, ay = 0, bx = 0, by = 0, cx = 0, cy = 0; if (id & 1) bx = by = cx = KW; else ax = ay = cy = KW;
  while ((id >>= 1) > 1) { const mx = (ax + bx) >> 1, my = (ay + by) >> 1; if (id & 1) { bx = ax; by = ay; ax = cx; ay = cy; } else { ax = bx; ay = by; bx = cx; by = cy; } cx = mx; cy = my; }
  TR.set([ax, ay, bx, by], i * 4);
} }
let MAT, HV;  
 
function poziomy(ci, cj, W, od) {
  const h = (x, y) => HV[(cj * KW + y) * NX + ci * KW + x], E = new Float32Array(G * G), rodz = ILE - KW * KW;
  for (let i = ILE - 1; i >= 0; i--) {
    const ax = TR[i * 4], ay = TR[i * 4 + 1], bx = TR[i * 4 + 2], by = TR[i * 4 + 3], mx = (ax + bx) >> 1, my = (ay + by) >> 1, cx = mx + my - ay, cy = my + ax - mx, m = my * G + mx, z = h(mx, my), w = Math.abs(z - JEZIORO);
    let e = Math.abs((h(ax, ay) + h(bx, by)) / 2 - z); if (w < .5) e *= 4; else if (z < JEZIORO) e *= .3;  
    E[m] = Math.max(E[m], e); if (i < rodz) E[m] = Math.max(E[m], E[((ay + cy) >> 1) * G + ((ax + cx) >> 1)], E[((by + cy) >> 1) * G + ((bx + cx) >> 1)]);
  }
  for (let i = 0; i < G * G; i++) W[od + i] = PROGI.reduce((n, p) => n + (E[i] > p), 0);
}
function kawalek(ci, cj, W) {
  const h = (x, y) => HV[(cj * KW + y) * NX + ci * KW + x], od = (cj * KX + ci) * G * G; let hm = -99;
  for (let y = 0; y < G; y += 2) for (let x = 0; x < G; x += 2) hm = Math.max(hm, h(x, y)); if (hm < JEZIORO - 1.9) return null;  
  const lod = new T.LOD(); lod.name = 'ziemia_' + ci + cj;
  for (let p = 0; p < 3; p++) {
    const nr = new Int32Array(G * G), P = [], I = [], wierz = (x, y) => { const k = y * G + x; if (!nr[k]) { P.push(x, h(x, y), y); nr[k] = P.length / 3; } return nr[k] - 1; };
    const dziel = (ax, ay, bx, by, cx, cy) => {
      const mx = (ax + bx) >> 1, my = (ay + by) >> 1;
      if (Math.abs(ax - cx) + Math.abs(ay - cy) > 1 && W[od + my * G + mx] > p) { dziel(cx, cy, ax, ay, mx, my); dziel(bx, by, cx, cy, mx, my); return; }
      if (Math.max(h(ax, ay), h(bx, by), h(cx, cy)) < JEZIORO - 2) return;
      const a = wierz(ax, ay), b = wierz(bx, by), c = wierz(cx, cy); (bx - ax) * (cy - ay) - (by - ay) * (cx - ax) > 0 ? I.push(a, b, c) : I.push(a, c, b);  
    };
    dziel(0, 0, KW, KW, KW, 0); dziel(KW, KW, 0, 0, 0, KW);
     
    { const X = POLE.x + ci * KW, Y = POLE.y + cj * KW; if (DX > X - 30 && DX < X + KW + 30 && DY > Y - 30 && DY < Y + KW + 30) { const J = wytnijWykop(I, k => lok(X + P[k * 3], Y + P[k * 3 + 2]), (a, b, t) => { for (let q = 0; q < 3; q++) P.push(P[a * 3 + q] + (P[b * 3 + q] - P[a * 3 + q]) * t); return P.length / 3 - 1; }); I.length = 0; for (const v of J) I.push(v); } }
     
    const n0 = P.length / 3;
    for (const [os, wart] of [[0, 0], [0, KW], [2, 0], [2, KW]]) {
      const L = []; for (let i = 0; i < n0; i++) if (P[i * 3 + os] === wart) L.push(i); L.sort((a, b) => P[a * 3 + 2 - os] - P[b * 3 + 2 - os]);
      L.forEach((i, q) => { P.push(P[i * 3], P[i * 3 + 1] - .8, P[i * 3 + 2]); const k = P.length / 3 - 1; if (q) { const a = L[q - 1]; if (nadWykopem(...lok(POLE.x + ci * KW + (P[i * 3] + P[a * 3]) / 2, POLE.y + cj * KW + (P[i * 3 + 2] + P[a * 3 + 2]) / 2))) return; I.push(a, k, i, a, k - 1, k, a, i, k, a, k, k - 1); } });
    }
    const n = P.length / 3, poz = new Float32Array(n * 3), nor = new Int8Array(n * 4);
    for (let i = 0; i < n; i++) { const x = Math.round(ci * KW + P[i * 3]), y = Math.round(cj * KW + P[i * 3 + 2]); poz[i * 3] = P[i * 3] - KW / 2; poz[i * 3 + 1] = P[i * 3 + 1]; poz[i * 3 + 2] = KW / 2 - P[i * 3 + 2]; const a = wH(x - 1, y) - wH(x + 1, y), b = wH(x, y + 1) - wH(x, y - 1), l = 127 / Math.hypot(a, 2, b); nor.set([a * l, 2 * l, b * l], i * 4); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(poz, 3)); g.setAttribute('normal', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(nor, 4), 3, 0, true)); g.setIndex(I); g.computeBoundingSphere();
    const m = new T.Mesh(g, MAT); m.receiveShadow = true; m.name = 'ziemia'; m.userData.styl = false; lod.addLevel(m, ODL[p], .04);
  }
  lod.position.set(POLE.x + (ci + .5) * KW - OX, 0, -(POLE.y + (cj + .5) * KW - OY)); return lod;
}
 
const TRASY = M.trasy.filter(t => t.id !== 'slalom' && t.id !== 'parkur');
const KW2 = 256, WY2 = 171;  
async function policz() {  
  const W = {}; W.hv = new Uint8Array(NX * NY); for (const b of M.budynki) wRamce(b.ramka, 0, (x, y, k) => { if (odlegloscWielokata(x, y, b.obrys) < -.9) W.hv[k] = 70; });  
  wRamce(DR, 0, (x, y, k) => { const d = daleko(x, y); if (d < 11) W.hv[k] += Math.round(20 * gl((11 - d) / 3)); }); await oddech();
  W.las = await liczLas(); lasT = Float32Array.from(W.las, v => v / 255); await oddech(); const n = await nawierzchnie(odBrzegu, oddech); W.plany = n.plany; W.runo = new Uint8Array(NX * NY); W.mech = new Uint8Array(NX * NY);
  for (let j = 0; j < NY; j++) { for (let i = 0; i < NX; i++) { const k = j * NX + i, x = POLE.x + i, y = POLE.y + j, la = laka(x, y); W.runo[k] = 127.5 + (la > .02 ? -127 * la : 127 * las(x, y)); W.mech[k] = 127.5 + Math.max(-1, Math.min(1, n.mech(x, y) / 4)) * 127.5; } if (j % 48 === 0) await oddech(); }
  const q = W.brzegi = new Uint8Array(KW2 * WY2), los = losy(9);
  for (let j = 1; j < WY2 - 1; j++) for (let i = 1; i < KW2 - 1; i++) {
    const x = POLE.x + i / (KW2 - 1) * POLE.sz, y = POLE.y + j / (WY2 - 1) * POLE.wy, l = las(x, y), g = wysokosc(x, y) - JEZIORO; let t = g + (l > .3 ? (11 + 7 * los()) * odc(.3, .6, l) : 0);
    if (trzciny(x, y) > .4) t = Math.max(t, 2.2); for (const b of M.budynki) if (x > b.ramka[0] && x < b.ramka[2] && y > b.ramka[1] && y < b.ramka[3] && odlegloscWielokata(x, y, b.obrys) < 1) t = Math.max(t, g + 7);
    q[j * KW2 + i] = Math.max(0, Math.min(255, t / 32 * 255));
  }
  await oddech(); podzialy(); narysowane(W); W.poziomy = new Uint8Array(KX * KY * G * G); for (let j = 0; j < KY; j++) for (let i = 0; i < KX; i++) { poziomy(i, j, W.poziomy, (j * KX + i) * G * G); await oddech(); } return W;
}
function narysowane(W) { HV = new Float32Array(NX * NY); for (let k = 0; k < HV.length; k++) HV[k] = H[k] - W.hv[k] * .005; }
 
function klucz() {
  let h = 2166136261; const dodaj = s => { for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); }, POLA = ['id', 'm', 'typ', 'rodzaj', 'szer', 'dl', 's', 'wys', 'ile', 'h', 'dno', 'brzeg', 'stok', 'skarpa', 'grzbiet', 'korona', 'petla', 'suchy', 'lustro', 'bezDrzew', 'x', 'y'];
  for (const L of [M.miejsca, M.powierzchnie, M.wody, M.cieki, M.drogi, M.pomosty, M.kolizje, M.rzezba, STRZ, TRASY, M.trasy.filter(t => t.id === 'parkur')]) for (const o of L) dodaj(JSON.stringify([POLA.map(p => o[p] ?? null), o.obrys, o.punkty, o.przerwy, o.przeszkody?.map(p => POLA.map(q => p[q] ?? null))], (_, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v));
  const F = []; for (let x = 90; x < 285; x += 9) for (let y = 35; y < 245; y += 9) F.push(gruntPrzyDomuPo(x, y, gruntPrzyDworze(x, y, gruntPrzyDomu(x, y, -3))) + gruntDomu10(x, y, -9)); for (let x = 60; x < 160; x += 7) for (let y = 180; y < 240; y += 7) F.push(gruntOgrodu(x, y, 0)); dodaj(F.map(v => Math.round(v * 100)).join());
  let s = 0; for (const n of ['h', 'lad', 'trzciny', 'laka', 'gosp']) for (let i = 0; i < D[n].length; i++) s = (s * 31 + Math.round(D[n][i] * 100)) | 0; dodaj(s + '|' + [POLE.x, POLE.y, NX, NY, RW, RH, PROGI] + liczH + liczLas + policz + poziomy + trzciny + kepy + nawierzchnie); return (h >>> 0).toString(36);
}
 
const DLUG = [['hv', NX * NY], ['las', LX * LY], ['runo', NX * NY], ['mech', NX * NY], ['brzegi', KW2 * WY2], ['poziomy', KX * KY * G * G], ...Array.from({length: 12}, (_, i) => ['p' + i, RW * RH])];
const przez = async (a, f) => new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(f)).arrayBuffer());
 
export async function wypal() {
  H.fill(0); await liczH(); const Q = Int32Array.from(H, v => Math.round(v * 500)), W = await policz(), n = NX * NY, a = new Uint8Array(2 * n + DLUG.reduce((s, d) => s + d[1], 0)); W.plany.forEach((p, i) => { W['p' + i] = p; });
  for (let j = 0, k = 0; j < NY; j++) for (let i = 0; i < NX; i++, k++) { const l = i ? Q[k - 1] : 0, d = j ? Q[k - NX] : 0, e = Q[k] - l - d + (i && j ? Q[k - NX - 1] : 0), zz = e < 0 ? -2 * e - 1 : 2 * e; a[k] = zz & 255; a[n + k] = zz >> 8; }
  let o = 2 * n; for (const [naz, dl] of DLUG) { const p = W[naz]; for (let i = dl - 1; i > 0; i--) a[o + i] = p[i] - p[i - 1]; a[o] = p[0]; o += dl; }
  const b = await przez(a, new CompressionStream('deflate-raw')); let t = ''; for (let i = 0; i < b.length; i += 32766) t += btoa(String.fromCharCode(...b.subarray(i, i + 32766))); return {klucz: klucz(), dane: t};
}
async function odpakuj(t) {
  const bin = atob(t), b = new Uint8Array(bin.length); for (let i = 0; i < b.length; i++) b[i] = bin.charCodeAt(i); await oddech(); const a = await przez(b, new DecompressionStream('deflate-raw')), n = NX * NY, W = {}, Q = new Int32Array(n);
  for (let j = 0, k = 0; j < NY; j++) for (let i = 0; i < NX; i++, k++) { const zz = a[k] | a[n + k] << 8; Q[k] = (zz & 1 ? -(zz + 1) / 2 : zz / 2) + (i ? Q[k - 1] : 0) + (j ? Q[k - NX] : 0) - (i && j ? Q[k - NX - 1] : 0); H[k] = Q[k] / 500; } await oddech(); if (NODE) return null;
  let o = 2 * n; for (const [naz, dl] of DLUG) { const p = W[naz] = a.slice(o, o + dl);   for (let i = 1; i < dl; i++) p[i] += p[i - 1]; o += dl; await oddech(); } W.plany = Array.from({length: 12}, (_, i) => W['p' + i]); return W;
}
let WYNIK = null, zWypalu = false;
{
  const w = D.wypal; try { if (w && !globalThis.LICZ_TEREN && w.klucz === klucz()) { WYNIK = await odpakuj(w.dane); zWypalu = true; } } catch { WYNIK = null; zWypalu = false; }
  if (!zWypalu) { H.fill(0); await liczH(); if (!NODE) WYNIK = await policz(); } D.wypal = null;
}
 
export const wypalony = zWypalu;

 
function woda({tH, tK}) {
  const P = [], A = [], I = [], pkt = (x, y, z, r, s = 0, b = 0) => { P.push(x - OX, z, -(y - OY)); A.push(r, s, b); return P.length / 3 - 1; };
  { const n = 8, L = 3200; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, v = j / n * 2 - 1; pkt(OX - 100 + u * Math.abs(u) * L, OY - 60 + v * Math.abs(v) * L, JEZIORO, 0); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + 1, a + n + 2, a, a + n + 2, a + n + 1); } }
  for (const w of M.wody) {
    const c = w.obrys.reduce((a, p) => [a[0] + p[0] / w.obrys.length, a[1] + p[1] / w.obrys.length], [0, 0]), k = P.length / 3, ob = w.obrys.map(([x, y]) => { const l = Math.hypot(x - c[0], y - c[1]); let e = 2; while (e > 0 && wysokosc(x + (x - c[0]) / l * e, y + (y - c[1]) / l * e) < w.lustro) e -= .5; return new T.Vector2(x + (x - c[0]) / l * e, y + (y - c[1]) / l * e); });  
    for (const p of ob) pkt(p.x, p.y, w.lustro, 1); for (const t of T.ShapeUtils.triangulateShape(ob, [])) I.push(k + t[0], k + t[1], k + t[2]);
  }
  for (const c of M.cieki) if (!c.suchy) {  
    const L = c.splajn.p, w = c.szer / 2 + 1.2, st = M.wody.find(q => odlegloscWielokata(...L[0], q.obrys) < .8 && wysokosc(...L[0]) > q.lustro - .75), s0 = st ? 0 : 1000; let z = st ? st.lustro - .012 : 99;
    const h = L.map(([x, y], i) => { const g = wysokosc(x, y) + .19, s = st ? gl(i * c.splajn.krok / 5) : 1, wS = M.wody.find(q => q !== st && odlegloscWielokata(x, y, q.obrys) < 0); return z = Math.min(z, Math.max(JEZIORO - .05, wS ? wS.lustro - .03 : -99, g * s + (st ? st.lustro * (1 - s) : 0))); });  
    L.forEach(([x, y], i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * w, ny = (b[0] - a[0]) / l * w, s = s0 + i * c.splajn.krok, k = pkt(x + nx, y + ny, h[i], 2, s, 1); pkt(x - nx, y - ny, h[i], 2, s, -1); if (i) I.push(k - 1, k + 1, k, k - 1, k, k - 2); });
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('nurt', new T.Float32BufferAttribute(A, 3)); g.setIndex(I);
  const uni = Object.entries(S.U).filter(([k]) => !['uLampP', 'uLampK', 'uPedzel'].includes(k)).map(([k, {value: v}]) => `uniform ${typeof v === 'number' ? 'float' : v.isColor || v.isVector3 ? 'vec3' : 'vec4'} ${k};`).join('\n');
  const niebo = S.malowanaWoda().fragmentShader.match(/vec3 nieboGrad[\s\S]*?(?=void main)/)[0];  
  const m = new T.ShaderMaterial({name: 'wodaTerenu', uniforms: {...S.U, tH: {value: tH}, tK: {value: tK}, uProsto: {value: 0}}, transparent: true, side: T.DoubleSide, vertexShader: 'attribute vec3 nurt; varying vec3 vSw,vNurt; void main(){ vec4 p=modelMatrix*vec4(position,1.); vSw=p.xyz; vNurt=nurt; gl_Position=projectionMatrix*viewMatrix*p; }', fragmentShader:  `
varying vec3 vSw,vNurt; ${uni}
uniform sampler2D uPedzel,tH,tK; uniform float uProsto; uniform vec4 uLampP[4]; uniform vec3 uLampK[4];
${niebo}
${G_PLAN}
${G_DAL}
void main(){
  vec3 d=vSw-cameraPosition; float od=length(d); vec3 V=-d/od; vec2 u=naMape(vSw), p=vSw.xz; bool stoi=vNurt.x>.5&&vNurt.x<1.5, plynie=vNurt.x>1.5; float sto=stoi?1.:plynie&&vNurt.y<900.?smoothstep(6.,1.5,vNurt.y):0.;
  vec2 gm=texture2D(tH,(u*vec2(${NX - 1}.,${NY - 1}.)+.5)/vec2(${NX}.,${NY}.)).rg; float glb=vSw.y-gm.r; if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))) glb=4.; if(glb<-.02) discard;
  float spok=(stoi||plynie)?0.:smoothstep(.4,.75,gm.g); if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))) spok=0.;
  float t=uCzas*.02; if(stoi) t*=.35; if(plynie) p=vec2(vNurt.z*2.2,vNurt.y-uCzas*1.1);
  vec4 a=texture2D(uPedzel,p*vec2(.045,.11)+vec2(t,t*.6))-.5, b=texture2D(uPedzel,p*vec2(.013,.03)-vec2(t*.4,t*.25))-.5, c=vec4(0.); { vec2 uc=p*.125+vec2(-t,t)*1.5, dx=dFdx(uc), dy=dFdy(uc); if(od<70.) c=textureGrad(uPedzel,uc,dx,dy)-.5; }
  float bli=smoothstep(16.,3.,od), fala=mix(mix(a.g,c.b*.5+c.a*.35,bli*.8),b.g,smoothstep(20.,160.,od)), zan=1.-smoothstep(90.,420.,od), sila=stoi?.35:mix(1.,.3,max(spok,sto));
  vec3 N=normalize(vec3(fala*.15*zan*sila,1.,b.b*.19*zan*sila)), r=reflect(-V,N); r.y=abs(r.y)+.004; r=normalize(r); vec3 ng=nieboGrad(r); float f=pow(1.-max(dot(N,V),0.),3.);

  float odb=0.; if(od<260.){ vec2 rp=vec2(r.x/${POLE.sz.toFixed(1)},-r.z/${POLE.wy.toFixed(1)}); float s=5., mn=uProsto>.5?2.9:2.15, zn=1.-smoothstep(200.,260.,od);
  for(int i=0;i<5;i++){ if(uProsto>.5&&i>2) break; vec2 q=u+rp*s; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; float z=vSw.y+6.8+r.y*s; if(z>34.) break; float w=textureLod(tK,q,0.).r*32.; odb=max(odb,smoothstep(-.6,1.2,w-z+(a.g*2.5+c.g)*(stoi?.5:1.))*(1.-smoothstep(150.,420.,s))*zn); s*=mn; } if(stoi) odb*=.9; }
  float az=atan(r.x,r.z), grzb=.028+.012*sin(az*7.)+.006*sin(az*23.+1.); if(!stoi&&!plynie) odb=max(odb,smoothstep(grzb+.012,grzb-.004,r.y+a.g*.02)*.75);
  vec3 cb=mix(uLisA,uLisC,.5+c.b)*mix(uCienG,uPolcien,.45)*mix(.62,.95,sto); cb=mix(cb,ng,.22);
  vec3 toP=mix(uWodaP,uWodaG,smoothstep(.15,2.6,glb)), k=mix(toP,uWodaG,smoothstep(-.25,.2,b.b+a.b*.5+f*.4)*.5); float mo=clamp(f*.8+.14,0.,mix(.88,.66,sto)); ng=mix(ng,uWodaG,.3*sto); k=mix(k,mix(ng,cb,odb),max(mo,odb*.55));
  float l=fala+b.a*.4; vec3 nb=mix(ng*1.08+.03,cb*1.25,odb*.8); float fl=max(.025,fwidth(l)*1.1); k=mix(k,nb,smoothstep(.22-fl,.22+fl,l)*.5*zan*zan*sila*(1.-bli*.6)); k=mix(k,k*.76,smoothstep(-.29+fl,-.29-fl,l)*.55*zan*zan*sila);
  if(od>110.&&!stoi&&!plynie){ float ps=textureLod(uPedzel,vec2(p.x*.0011+p.y*.0004,p.y*.0031-p.x*.0009)+uCzas*.0004,1.5).b-.5; k*=1.+ps*.26*smoothstep(110.,420.,od); }
  if(spok>0.) k=mix(k,mix(vec3(.030,.042,.022),vec3(.075,.095,.045),smoothstep(-.2,.3,b.b+c.r*.5))*(uPolcien+.4),spok*(1.-mo*.7)*.8);
  vec2 sd=normalize(uSlonce.xz+1e-4), vd=normalize(d.xz+1e-4); float sc=pow(max(dot(sd,vd),0.),24.)*smoothstep(.95,.0,uSlonce.y); k+=uSwiatlo*uBlask*sc*smoothstep(.08,.16+(1.-zan)*.2,fala+a.r*.5*zan)*.7*(1.-odb*.7);
  for(int i=0;i<4;i++){ if(float(i)>=uLampN) break; vec3 e=uLampP[i].xyz-vSw; float o=max(0.,1.-length(e)/(uLampP[i].w*2.2)); vec3 h=normalize(normalize(e)+V); k+=uLampK[i]*o*(pow(max(dot(normalize(vec3(h.x*.35,h.y,h.z*.35)),N),0.),30.)*smoothstep(-.05,.1,fala+a.r*.4)*.8+o*.05); }

  float al=max(mix(.3,1.,smoothstep(0.,1.35,glb+c.b*.18)),mo), pi=0.;
  if(!stoi&&!plynie){ float ru=glb-.05*(1.+sin(uCzas*.7+b.a*9.))-c.g*.05; pi=smoothstep(.055,.03,abs(ru-.02))*.9; float fz=glb*5.2-uCzas*.33+b.b*2.6+a.b*1.2, q=abs(fract(fz)-.5); pi=max(pi,smoothstep(.075,.03,q+max(0.,-c.g)*.16)*smoothstep(.75,.12,glb)*.6*step(-.12,c.r+a.a*.8)); pi*=(1.-smoothstep(60.,180.,od))*(1.-spok); }
  else if(plynie){ float g2=glb+c.g*.09+a.r*.05, wyp=sto; pi=smoothstep(.24,.36,a.r*.5+c.g*.7)*.4*(1.-wyp)+smoothstep(.05,.02,abs(g2-.05))*.25*(1.-wyp); al=smoothstep(.0,.07,g2)*mix(.5,.9,smoothstep(.06,.3,g2))*smoothstep(1.,.9,abs(vNurt.z)); al=mix(al,max(al,.62*smoothstep(.0,.05,g2)),wyp); k*=mix(mix(.72,1.,smoothstep(.02,.2,g2)),mix(.55,1.,smoothstep(.0,.5,g2)),wyp); }
  else { float g2=glb+c.g*.05; pi=smoothstep(.04,.0,abs(g2-.04))*.12; al=max(al,.62)*smoothstep(.0,.09,g2); k*=mix(.55,1.,smoothstep(.0,.5,g2)); }
  k=mix(k,uSwiatlo*.62+ng*.32,clamp(pi,0.,1.)*.85); al=max(al,pi*.9)*smoothstep(-.02,.05,glb+c.g*.02);
  gl_FragColor=vec4(zamglij(nasyc(k),blizej(vSw,220.,.2)),al);
  #include <colorspace_fragment>
}`});
  const q = new T.Mesh(g, m); q.name = 'jezioro'; q.frustumCulled = false; q.renderOrder = 2; q.userData.styl = false; q.onBeforeRender = () => { m.uniforms.uProsto.value = MAT?.defines.TANIO ? 1 : 0; }; return q;  
}

 
function dalej() {
  const W2 = D.dal.map(W => Float64Array.from(W.flat())), odl = (x, y, W) => { let q = 1e18, w = false; const n = W.length; for (let i = 0, a = W[n - 2], b = W[n - 1]; i < n; i += 2) { const c = W[i], d = W[i + 1], ux = c - a, uy = d - b, t = Math.max(0, Math.min(1, ((x - a) * ux + (y - b) * uy) / (ux * ux + uy * uy || 1))), p = x - a - ux * t, r = y - b - uy * t, e = p * p + r * r; if (e < q) q = e; if ((b > y) !== (d > y) && x < ux * (y - b) / uy + a) w = !w; a = c; b = d; } return Math.sqrt(q) * (w ? 1 : -1); };
  const lad = (x, y) => Math.max(odl(x, y, W2[0]), odl(x, y, W2[1])), pag = (x, y) => .5 + .5 * Math.sin(x * .0041 + 1.3 * Math.sin(y * .0033)) * Math.cos(y * .0037 + .6);
  const h = (x, y, d, r) => d < 0 ? JEZIORO + Math.max(-4, d * .12) : JEZIORO + .3 + 6.5 * odc(0, 60, d) + (1 - Math.exp(-Math.max(0, d - 20) / 260)) * (10 + 26 * pag(x, y)) * odc(0, 420, r);
  const x1 = POLE.x + POLE.sz, y1 = POLE.y + POLE.wy, cx = POLE.x + POLE.sz / 2, cy = POLE.y + POLE.wy / 2, naBrzegu = (x, y) => wysokosc(Math.max(POLE.x, Math.min(x1 - .01, x)), Math.max(POLE.y, Math.min(y1 - .01, y)));
  const OB = [], kr = 16; for (let i = 0; i < POLE.sz; i += kr) OB.push([POLE.x + i, POLE.y]); for (let i = 0; i < POLE.wy; i += kr) OB.push([x1, POLE.y + i]); for (let i = POLE.sz; i > 0; i -= kr) OB.push([POLE.x + i, y1]); for (let i = POLE.wy; i > 0; i -= kr) OB.push([POLE.x, POLE.y + i]);
  const RZ = [0, 22, 60, 130, 260, 480, 900, 1700], P = [], K = [], I = [], n = OB.length, m = RZ.length, zi = new T.Color('#66693c'), ci = new T.Color('#566b38'), pi = new T.Color('#b7a273'), q = new T.Color();
  for (const [x, y] of OB) { const L = Math.hypot(x - cx, y - cy); for (const r of RZ) { const a = cx + (x - cx) * (1 + r / L), b = cy + (y - cy) * (1 + r / L), d = lad(a, b), t = gl(r / 64); P.push(a - OX, h(a, b, d, r) * t + naBrzegu(a, b) * (1 - t) - .02, -(b - OY)); q.copy(zi).lerp(ci, odc(30, 200, r)); if (d < 4) q.copy(pi); K.push(q.r, q.g, q.b); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = (i + 1) % n * m + j; if (Math.max(P[a * 3 + 1], P[a * 3 + 4], P[b * 3 + 1], P[b * 3 + 4]) < JEZIORO - .5) continue; I.push(a, a + 1, b + 1, a, b + 1, b); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeVertexNormals();
  const dalMat = o => { const m = S.malowany(o), z = m.onBeforeCompile; m.defines.DALEKO = 1; m.onBeforeCompile = (s, r) => { z.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('float cienMapa(vec2 dr){', G_DAL + '\nfloat cienMapa(vec2 dr){').replace('k=zamglij(nasyc(k),vSw);', 'k=zamglij(nasyc(k),blizej(vSw,220.,.2));'); }; m.customProgramCacheKey = () => 'malowanyDaleko'; return m; };
  const gr = new T.Group(); gr.name = 'dalekie_brzegi'; const lm = new T.Mesh(g, dalMat({vertexColors: true, ziemia: true})); lm.userData.styl = false; lm.name = 'dal'; gr.add(lm);
   
  const los = losy(23), L = [], NA = 230; for (let i = 0; i < NA; i++) {
    const f = (i + los() * .6) / NA * 6.2832, ux = Math.sin(f), uy = Math.cos(f), R0 = Math.min(Math.abs(POLE.sz / 2 / (ux || 1e-6)), Math.abs(POLE.wy / 2 / (uy || 1e-6))); let r = R0 + 9, d0; while (r < 1900 && (d0 = lad(cx + ux * r, cy + uy * r)) < 5) r += Math.max(7, -d0 * .95); if (r >= 1900) continue;
    for (const [dr, wz] of r < R0 + 12 ? [[los() * 9, .92], [16 + los() * 16, 1.05], [46 + los() * 40, 1.25]] : [[los() * 14, 1], [35 + los() * 40, 1.25]]) { const q = r + dr, x = cx + ux * q, y = cy + uy * q, d = lad(x, y); if (d < 3) continue; const w = (15 + los() * 5) * wz * Math.max(1, q * .0011), t = gl((q - R0) / 40); L.push([x, y, h(x, y, d, q - R0) * t + naBrzegu(x, y) * (1 - t) - .8, Math.max(19, q * .034) * (.9 + los() * .35), w, Math.atan2(-ux, uy) + (los() - .5) * .5, i % 4]); }
  }
  const kg = new T.BufferGeometry(); kg.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); kg.setAttribute('normal', new T.Float32BufferAttribute([-.35, .5, .8, .35, .5, .8, .35, .75, .55, -.35, .75, .55], 3)); kg.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); kg.setIndex([0, 1, 2, 0, 2, 3]); kg.setAttribute('wyc', new T.InstancedBufferAttribute(Float32Array.from(L, q => q[6]), 1));
  const km = dalMat({map: teksturaLasu(), color: '#a7b98c', alphaTest: .5, liscie: true, side: T.DoubleSide, przeswit: .25}), z0 = km.onBeforeCompile; km.onBeforeCompile = (s, r) => { z0.call(km, s, r); s.vertexShader = s.vertexShader.replace('#include <common>', 'attribute float wyc;\n#include <common>').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv.x=(vMapUv.x*.98+.01+wyc)*.25;'); }; km.customProgramCacheKey = () => 'malowanyDalekiLas';
  const q3 = new T.InstancedMesh(kg, km, L.length), M4 = new T.Matrix4(), Q = new T.Quaternion(), w3 = new T.Vector3(), sk = new T.Vector3(); L.forEach(([x, y, z, sz, w, a], i) => q3.setMatrixAt(i, M4.compose(w3.set(x - OX, z, -(y - OY)), Q.setFromAxisAngle(T.Object3D.DEFAULT_UP, a), sk.set(sz, w, 1)))); q3.frustumCulled = false; q3.userData.styl = false; q3.name = 'dal_las'; gr.add(q3);
  return gr;
}
 
function teksturaLasu() {
  const N = 256, c = document.createElement('canvas'); c.width = 4 * N; c.height = N; const g = c.getContext('2d', {willReadFrequently: true}), los = losy(61);
  for (let k = 0; k < 4; k++) { g.save(); g.beginPath(); g.rect(k * N, 0, N, N); g.clip(); g.translate(k * N, 0);
    const plama = (x, y, L, W, a, j) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = `rgb(${j},${j},${j})`; g.beginPath(); g.ellipse(0, 0, L, W, 0, 0, 7); g.fill(); g.restore(); };
    for (let i = 0; i < 260; i++) { const x = 128 + (los() - .5) * 176, y = N - los() * (92 - Math.abs(x - 128) * .55); plama(x, y, 8 + los() * 9, 5 + los() * 5, los() * 6, 84 + los() * 26 | 0); }  
    const n = 4 + k % 2, K = Array.from({length: n}, (_, i) => { const r = 28 + los() * 17, iglak = los() < .22; return {x: 56 + i * (144 / (n - 1)) + (los() - .5) * 12, y: 58 + los() * 40 + Math.abs(i - (n - 1) / 2) * 20, r, iglak}; }).sort((a, b) => a.y - b.y);
    for (const q of K) for (let i = 0; i < 210; i++) {
      const v = Math.sqrt(los()), a = los() * 6.283, R = Math.sqrt(los()) * q.r, dol = !q.iglak && i % 3 === 0, dx = q.iglak ? (los() - .5) * q.r * 1.5 * v : Math.cos(a) * R * (dol ? .8 : 1), dy = q.iglak ? -q.r * 1.25 + v * (190 - q.y) : dol ? los() * (200 - q.y) : Math.sin(a) * R * 1.1;
      const sw = Math.max(0, Math.min(1, .55 - dy / (q.r * 3) - dx / (q.r * 4.5))); plama(q.x + dx, q.y + dy, 6 + los() * 6, 3 + los() * 4, a, 92 + sw * 140 + (los() - .5) * 36 | 0);
    }
    for (let i = 0; i < 70; i++) { const x = 128 + (los() - .5) * 214, y = N - 2 - los() * 26 * (1 - Math.abs(x - 128) / 130); plama(x, y, 6 + los() * 7, 4 + los() * 4, los() * 6, 120 + los() * 70 | 0); }  
    g.restore(); }
  const d = g.getImageData(0, 0, 4 * N, N).data, o = new Uint8Array(4 * N * N * 4), w = 4 * N * 4; for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 40) d[i] = d[i + 1] = d[i + 2] = 130; for (let y = 0; y < N; y++) o.set(d.subarray((N - 1 - y) * w, (N - y) * w), y * w); const t = tekstura(o, 4 * N, N); t.colorSpace = T.SRGBColorSpace; return t;
}

 
 
function cienGruntu() {
  const gr = new T.Group(), mat = new T.MeshBasicMaterial({colorWrite: false, depthWrite: false, side: T.DoubleSide}); gr.name = 'cien_gruntu';
  const zrob = (naz, r, k, jest) => { const P = [], I = [], nr = new Map(), w = (i, j) => { const q = i * 4096 + j; if (!nr.has(q)) { const x = r[0] + i * k, y = r[1] + j * k; nr.set(q, P.length / 3); P.push(x - OX, wysokosc(x, y) - .06, OY - y); } return nr.get(q); }; for (let j = 0; j < (r[3] - r[1]) / k; j++) for (let i = 0; i < (r[2] - r[0]) / k; i++) if (jest(r[0] + (i + .5) * k, r[1] + (j + .5) * k)) { const a = w(i, j), b = w(i + 1, j), c = w(i + 1, j + 1), d = w(i, j + 1); I.push(a, b, c, a, c, d); }
    if (!I.length) return; const g = new T.BufferGeometry(), n = I.length; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setDrawRange(0, 0); const m = new T.Mesh(g, mat); m.name = naz; m.castShadow = true; m.userData.styl = false; m.onBeforeShadow = () => { g.setDrawRange(0, n); }; m.onAfterShadow = () => { g.setDrawRange(0, 0); }; gr.add(m); };
  for (const o of M.rzezba) if (o.typ === 'wal') zrob('cien_wal', o.ramka, 3, (x, y) => rzutNaLinie(x, y, o.punkty, o.petla).d < o.szer / 2 + 1); else if (o.id === 'jar') zrob('cien_jar', o.ramka, 3, (x, y) => { const d = rzutNaLinie(x, y, o.punkty).d; return d > 1 && d < o.szer / 2 + 6; });
  for (const t of M.trasy) if (t.hopki.length) { const sp = t.splajn, B = t.przeszkody.filter(p => p.typ === 'banda' || t.hopki.includes(p)), rr = sp.ramka, G = B.map(p => ({...sp.w(p.s), r: (p.dl / 2 + t.szer) ** 2})); zrob('cien_toru', [rr[0] - 6, rr[1] - 6, rr[2] + 6, rr[3] + 6], 1.5, (x, y) => { if (!G.some(g => (g.x - x) ** 2 + (g.y - y) ** 2 < g.r)) return false; const r = sp.rzut(x, y); if (r.d > t.szer / 2 + 2.4) return false; return B.some(p => { let ds = Math.abs(r.s - p.s); if (t.petla) ds = Math.min(ds, sp.dl - ds); return ds < p.dl / 2 + 1.5 && (p.typ !== 'banda' || Math.abs(r.bok) > 1); }); }); }
  return gr;
}

 
let ZAST = null;
 
export function usunZastepcze() { ZAST?.removeFromParent(); ZAST = null; }
function teksturaTrzciny(los) {
  const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  for (let i = 0; i < 26; i++) { const x = 8 + los() * 112, k = (los() - .5) * 34, w = 3 + los() * 4, y = 6 + los() * 42, j = 150 + los() * 90 | 0; g.fillStyle = `rgb(${j},${j},${j * .92 | 0})`; g.beginPath(); g.moveTo(x - w / 2, 128); g.quadraticCurveTo(x - w / 2, 70, x + k, y); g.quadraticCurveTo(x + w / 2 + 1, 70, x + w / 2, 128); g.fill(); if (i % 3 === 0) { g.fillStyle = '#a07a5a'; g.beginPath(); g.ellipse(x + k * .93, y + 9, 3.4, 11, k * .012, 0, 7); g.fill(); } }
  const d = g.getImageData(0, 0, N, N).data; for (let i = 0; i < N * N; i++) if (d[i * 4 + 3] < 40) { d[i * 4] = d[i * 4 + 1] = 190; d[i * 4 + 2] = 170; }  
  const o = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) o.set(d.subarray((N - 1 - y) * N * 4, (N - y) * N * 4), y * N * 4); const t = tekstura(o, N, N); t.colorSpace = T.SRGBColorSpace; return t;
}
function zastepcze() {
  const wolne = (x, y) => wolneOdDrzew(x, y);
  const gr = new T.Group(); gr.name = 'rosliny_zastepcze'; const los = losy(11), KOM = new Map(), dod = (typ, x, y, z, a, s, sy) => { const n = typ + ((x - POLE.x) / 96 | 0) + '_' + ((y - POLE.y) / 96 | 0); if (!KOM.has(n)) KOM.set(n, [typ]); KOM.get(n).push([x, y, z, a, s, sy]); };
  const ST = [], blisko = (x, y, r) => ST.some(q => Math.abs(q[0] - x) < r && Math.hypot(q[0] - x, q[1] - y) < r); for (const d of M.drzewa) if (d.wys > 7) { ST.push([d.x, d.y]); dod('lisc', d.x, d.y, wysokosc(d.x, d.y), los() * 6, d.wys / 12.5, 1); }
  for (let n = 0; n < 9000 && ST.length < 760; n++) { const x = POLE.x + los() * POLE.sz, y = POLE.y + los() * POLE.wy; if (odBrzegu(x, y) < 5 || las(x, y) < .55 || laka(x, y) > .15 || gosp(x, y) > .1 || blisko(x, y, 7.5) || !wolne(x, y)) continue; ST.push([x, y]); dod(los() < .12 ? 'igla' : 'lisc', x, y, wysokosc(x, y) - .1, los() * 6, .95 + los() * .65, .9 + los() * .3); }
  let tr = 0; for (let n = 0; n < 60000 && tr < 2600; n++) { const x = POLE.x + los() * 700, y = POLE.y + los() * 430; if (trzciny(x, y) < .45) continue; const h = wysokosc(x, y); if (h > JEZIORO + .25 || h < JEZIORO - 2.6) continue; if (M.pomosty.some(p => Math.abs(x - p.splajn.ramka[0]) < 70 && rzutNaLinie(x, y, p.splajn.p).d < p.szer / 2 + .9)) continue; tr++; dod('trzcina', x, y, JEZIORO - .5, los() * 6, 1 + los() * .5, .85 + los() * .45); }
  const lisc = S.geoKorony([[0, 8.4, 0, 3.4], [1.7, 7, 1, 2.5], [-1.6, 7.3, -1, 2.6], [.1, 10.6, .2, 2.2]], 13, {ziarno: 2, rozmiar: 1.15}), pien = new T.CylinderGeometry(.12, .34, 7.6, 6, 3), igla = new T.ConeGeometry(2.3, 13, 9, 5), trz = new T.BufferGeometry();
  { const p = pien.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 3.6; p.setXYZ(i, p.getX(i) * (y < .6 ? 1.35 : 1) + Math.sin(y * .7) * .12, y, p.getZ(i)); } pien.computeVertexNormals(); }
  { const p = igla.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 + .22 * Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 4 + y * 2.2); p.setXYZ(i, p.getX(i) * k, y + 6.7 - (k - 1) * 1.4, p.getZ(i) * k); } igla.computeVertexNormals(); }
  { const p = [], u = [], n = [], I = []; for (let i = 0; i < 3; i++) { const a = i * 1.05, X = Math.cos(a) * 1.25, Z = Math.sin(a) * 1.25, k = p.length / 3; p.push(-X, 0, -Z, X, 0, Z, X, 2.7, Z, -X, 2.7, -Z); u.push(0, 0, 1, 0, 1, 1, 0, 1); for (let j = 0; j < 4; j++) n.push(0, 1, 0); I.push(k, k + 1, k + 2, k, k + 2, k + 3); } trz.setAttribute('position', new T.Float32BufferAttribute(p, 3)); trz.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); trz.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); trz.setIndex(I); }
  const ML = S.materialLisci(), mk = S.malowany({color: '#6b5140', rim: .3}), mi = S.malowany({color: '#4f6d42', rim: .3, wind: {sila: .1, od: 3, do: 14}}), mt = S.malowany({map: teksturaTrzciny(los), color: '#b9c47c', alphaTest: .4, side: T.DoubleSide, wind: {sila: .3, od: .4, do: 2.7}, przeswit: .4}), gm = S.glebia(ML);
  const M4 = new T.Matrix4(), Q = new T.Quaternion(), p = new T.Vector3(), s3 = new T.Vector3(), postaw = (geo, m, L, cien) => { const q = new T.InstancedMesh(geo, m, L.length); L.forEach(([x, y, z, a, s, sy], i) => q.setMatrixAt(i, M4.compose(p.set(x - OX, z, -(y - OY)), Q.setFromAxisAngle(T.Object3D.DEFAULT_UP, a), s3.set(s, s * sy, s)))); q.computeBoundingSphere(); q.castShadow = cien; q.receiveShadow = true; q.userData.styl = false; gr.add(q); return q; };
  for (const [typ, ...L] of KOM.values()) if (typ === 'trzcina') postaw(trz, mt, L, false).name = 'trzcina'; else if (typ === 'igla') postaw(igla, mi, L, true); else { postaw(lisc, ML, L, true).customDepthMaterial = gm; postaw(pien, mk, L, true); }
  return gr;
}

 
const GOTOWE = [];
if (!NODE) {
  const W = WYNIK; WYNIK = null; lasT = Float32Array.from(W.las, v => v / 255); podzialy(); narysowane(W); await oddech(); if (!S.paletaTeraz()) S.ustawPalete('podworze_poranek');  
  const n = new Uint8Array(NX * NY * 4), h = new Uint16Array(NX * NY * 2); for (let j = 0; j < NY; j++) { for (let i = 0; i < NX; i++) { const k = j * NX + i, a = wH(i - 1, j) - wH(i + 1, j), b = wH(i, j + 1) - wH(i, j - 1), l = 127 / Math.sqrt(a * a + b * b + 4); n[k * 4] = 128.5 + a * l; n[k * 4 + 1] = 128.5 + b * l; n[k * 4 + 2] = W.runo[k]; n[k * 4 + 3] = W.mech[k]; h[k * 2] = T.DataUtils.toHalfFloat(H[k]); h[k * 2 + 1] = T.DataUtils.toHalfFloat(Math.max(0, Math.min(1, odBrzegu(POLE.x + i, POLE.y + j) / 16))); } if (j % 48 === 0) await oddech(); }
  const tN3 = zPlanow(W.plany.slice(8)); await oddech(); const t1 = zPlanow(W.plany.slice(0, 4)); await oddech(); const t2 = zPlanow(W.plany.slice(4, 8)); await oddech();
  MAT = materialGruntu({t1, t2, t3: tN3, tNorm: tekstura(n, NX, NY), tRys: await rysunekGruntu(512, oddech)}); await oddech();
  for (let j = 0; j < KY; j++) for (let i = 0; i < KX; i++) { const k = kawalek(i, j, W.poziomy); if (k) GOTOWE.push(k); await oddech(); }
  GOTOWE.push(woda({tH: tekstura(h, NX, NY, T.RGFormat, T.HalfFloatType, false), tK: tekstura(W.brzegi, KW2, WY2, T.RedFormat, T.UnsignedByteType, false)})); await oddech(); GOTOWE.push(dalej()); await oddech(); GOTOWE.push(cienGruntu());
}
 
function zastepczeNaZadanie() { const g = ZAST = new T.Group(); g.name = 'rosliny_zastepcze'; g.updateMatrixWorld = function (f) { delete g.updateMatrixWorld; if (ZAST === g) for (const q of [...zastepcze().children]) g.add(q); g.updateMatrixWorld(f); }; return g; }
export default () => [...GOTOWE, ...(MODULY.some(n => /rosliny/.test(n)) ? [] : [zastepczeNaZadanie()])];
export const gotowy = true;  
