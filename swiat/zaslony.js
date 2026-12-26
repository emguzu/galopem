 
 
import {M} from './mapa.js';
import {OX, OY} from './kit.js';
const OKAP = {dom: 7.2, b6: 4.8, dwor: 7, b45: 6.3, b1: 4.8, b2: 4.5, b3: 3, b11: 4.5}, {hypot, min, max} = Math, W = .7, ZASL_MS = +(new URLSearchParams(globalThis.location?.search).get('hist') ?? 900), ZASL_OCZ = ZASL_MS / 2;  
export const ZASLONY = {
  wl: true, skok: 1, x: 0, y: 0, z: 0, L: [], K: null, licz: 0, schowane: 0,
  przygotuj() { this.K = M.budynki.filter(b => OKAP[b.id] && b.obrys.length === 4).map(b => { const P = b.obrys, n = 4, kr = (p, q) => { const l = hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l * W, (q[1] - p[1]) / l * W]; }, Q = P.map((p, i) => { const a = kr(p, P[(i + 1) % n]), c = kr(p, P[(i + 3) % n]); return [p[0] + a[0] + c[0], p[1] + a[1] + c[1]]; }); let pole = 0; for (let i = 0; i < n; i++) { const a = Q[i], c = Q[(i + 1) % n]; pole += a[0] * c[1] - c[0] * a[1]; } if (pole < 0) Q.reverse(); return {id: b.id, Q, top: OKAP[b.id] - .35, x: (Q[0][0] + Q[2][0]) / 2, y: (Q[0][1] + Q[2][1]) / 2}; }); },
  kamera(x, y, z) { if (!this.K) this.przygotuj(); if (hypot(x - this.x, y - this.y) > 6) this.skok++;   this.x = x; this.y = y; this.z = z; this.schowane = 0; this.L = this.wl ? this.K.filter(k => hypot(k.x - x, k.y - y) < 95 && !this.w(k, x, y)).sort((a, b) => hypot(a.x - x, a.y - y) - hypot(b.x - x, b.y - y)) : []; },
  w(k, x, y) { const Q = k.Q; for (let i = 0; i < 4; i++) { const a = Q[i], b = Q[(i + 1) % 4]; if ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) < 0) return false; } return true; },
  punkt(k, px, py, pz) { const Q = k.Q, dx = px - this.x, dy = py - this.y; let t0 = 0, t1 = 1; for (let i = 0; i < 4; i++) { const a = Q[i], b = Q[(i + 1) % 4], nx = -(b[1] - a[1]), ny = b[0] - a[0], c = nx * (this.x - a[0]) + ny * (this.y - a[1]), d = nx * dx + ny * dy; if (Math.abs(d) < 1e-9) { if (c < 0) return false; continue; } const t = -c / d; if (d > 0) t0 = max(t0, t); else t1 = min(t1, t); if (t0 >= t1) return false; } const dz = pz - this.z; return min(this.z + dz * t0, this.z + dz * t1) < k.top; },
  zakryte(x0, y0, x1, y1, zg) { for (const k of this.L) if (this.punkt(k, x0, y0, zg) && this.punkt(k, x1, y0, zg) && this.punkt(k, x1, y1, zg) && this.punkt(k, x0, y1, zg)) { this.schowane++; return true; } return false; },
   
  punkty(P) { return this.L.length > 0 && P.every(p => this.L.some(k => this.punkt(k, p[0], p[1], p[2]))); },
   
  trzymaj(o, zaslonieta, t = performance.now()) { if (o.sk !== this.skok) { o.sk = this.skok; o.z = !!zaslonieta && this.wl; o.t = 0; o.l = t; o.tc = -1e9; return o.z; } if (!zaslonieta || !this.wl) { if (o.z) o.tc = t; o.z = false; o.t = 0; o.l = t; return false; } if (o.z) { o.l = t; return true; } if (!o.t || t - o.l > 500) o.t = t; o.l = t; if (t - o.t >= ZASL_OCZ && t - o.tc >= ZASL_MS) o.z = true; return o.z; },
  pudlo(b) { return this.L.length > 0 && b.max.x > b.min.x && this.zakryte(b.min.x + OX, OY - b.max.z, b.max.x + OX, OY - b.min.z, b.max.y); }
};
