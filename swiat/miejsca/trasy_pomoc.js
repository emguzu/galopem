
import {M} from '../mapa.js';
const {min, max, ceil, floor, hypot, sqrt} = Math, C = 12; let S = null;
const siatka = () => { S = new Map(); for (const [L, d] of [[M.trasy, 0], [M.drogi, 1]]) for (const o of L) { const P = o.splajn.p; for (let i = 0; i < P.length - 1; i++) { const k = floor(P[i][0] / C) * 9973 + floor(P[i][1] / C); if (!S.has(k)) S.set(k, []); S.get(k).push([P[i][0], P[i][1], P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1], o.szer / 2, d]); } } };

export function luz(x, y, {drogi = true} = {}) { if (!S) siatka(); let n = 10; const i = floor(x / C), j = floor(y / C); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const q of S.get((i + a) * 9973 + j + b) || []) { if (q[5] && !drogi) continue; const u = x - q[0], v = y - q[1], t = max(0, min(1, (u * q[2] + v * q[3]) / (q[2] * q[2] + q[3] * q[3] || 1))), e = hypot(u - q[2] * t, v - q[3] * t) - q[4]; if (e < n) n = e; } return n; }

export function luzOdcinka(a, b, o) { const n = max(1, ceil(hypot(b[0] - a[0], b[1] - a[1]) / .3)); let m = 99; for (let i = 0; i <= n; i++) m = min(m, luz(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, o)); return m; }
/** Koleiny: dwa ciemniejsze pasy wzdluz krzywej, miejscami przerwane. Rysuje je kosz 'plama' (widac do ok. 34 m). */
export function koleiny(z, H, sp, od, ko, {roz = .5, szer = .34, moc = .34, krok = 1.4, OX, OY} = {}) {
  z.do_('plama', () => { const b = z.K.plama; for (const s of [-1, 1]) { let pop = null; for (let q = od; q <= ko + .01; q += krok) { const p = sp.w(q), f = roz * s + Math.sin(q * .37 + s) * .12, m = moc * max(0, min(1, .72 + .55 * Math.sin(q * .21 + s * 2) + .3 * Math.sin(q * .083 + 1))), i0 = b.p.length / 3; for (const e of [-1, 1]) { const c = f + e * szer, x = p.x - Math.sin(p.kat) * c, y = p.y + Math.cos(p.kat) * c; b.p.push(x - OX, H(x, y) + .022, OY - y); b.n.push(0, 1, 0); b.u.push(e, 0); b.c.push(m, .3, 0); } if (pop != null) b.i.push(pop, i0, i0 + 1, pop, i0 + 1, pop + 1); pop = i0; } } });
}
