 
import {bufor, bialy, filtr, normuj, SR, TAU, los} from '../../dzwiek/synteza.js';
const {sin, exp, min, max, PI, tanh} = Math, ob = (s, dl, a = .02, z = .06) => min(1, s / a) * min(1, max(0, dl - s) / z);
 
const trabka = (F, T, chryp) => (d, n) => { for (let i = 0; i < n; i++) { const s = i / SR; let v = 0, o = 0; for (const [a, b] of T) if (s >= a && s < a + b) o = ob(s - a, b); if (o) for (const f of F) for (let k = 1; k < 7; k++) v += sin(TAU * f * k * (1 + .002 * sin(TAU * 5.5 * s)) * s) / k ** 1.25; d[i] = tanh(v * chryp) * o; } normuj(d); };
const B = {  
  klakson_niski: [.95, trabka([196, 247], [[0, .24], [.34, .55]], .8)], klakson_wysoki: [.62, trabka([392, 494], [[0, .13], [.2, .3]], .6)],
   
  pila_luparka: [.75, (d, n) => { const w = bialy(n), h = filtr(w.slice(), 'bp', 3400, .9), l = filtr(w.slice(), 'bp', 900, 2.2), m = filtr(w, 'lp', 260, .8); for (let i = 0; i < n; i++) { const s = i / SR, u = s - .17; d[i] = h[i] * .28 * ob(s, .17, .05, .03) + (u > 0 ? l[i] * 2.4 * exp(-u * 26) + m[i] * 2.2 * exp(-u * 11) + (u > .045 ? l[i] * 1.3 * exp(-(u - .045) * 38) : 0) : 0) + sin(TAU * 62 * s) * .16 * ob(s, .75, .05, .3); } normuj(d); }],
  pila_luparka_stop: [1.3, (d, n) => { const w = filtr(bialy(n), 'bp', 1200, 1.2); let p = 0; for (let i = 0; i < n; i++) { const s = i / SR, f = 210 * exp(-s * 1.9) + 28; p += f / SR; d[i] = (sin(TAU * p) + .5 * sin(TAU * 2 * p) + .25 * sin(TAU * 5 * p) + w[i] * .5) * ob(s, 1.3, .03, .5) * exp(-s * .8); } normuj(d); }],
   
  pies: [.62, (d, n) => { const w = bialy(n), src = new Float32Array(n); let p = 0; for (let i = 0; i < n; i++) { const s = i / SR; let e = 0, f = 300; for (const [a, b] of [[0, .17], [.31, .2]]) if (s >= a && s < a + b) { const u = (s - a) / b; e = sin(PI * u ** .55) ** 1.4; f = 330 + 190 * sin(PI * min(1, u * 1.25)) - 90 * u; } p = (p + f / SR) % 1; src[i] = ((1 - 2 * p) * .8 + w[i] * .35) * e; } const a = filtr(src.slice(), 'bp', 780, 2.4), b = filtr(src.slice(), 'bp', 1750, 3), c = filtr(src, 'lp', 520, .7); for (let i = 0; i < n; i++) d[i] = tanh((a[i] * 1.3 + b[i] * .7 + c[i] * .8) * 1.8); normuj(d); }],
};
const GL = {klakson_niski: .5, klakson_wysoki: .42, pila_luparka: .5, pila_luparka_stop: .4, pies: .5}, OST = new Map();
 
export function zagraj(dz, co, x, y, o = {}) {
  if (!dz.ctx || (!dz.offline && dz.ctx.state !== 'running') || !dz.gotowy) return false; const t = o.t ?? dz.t(), z = dz.zOdleglosci(x, y, o.zasieg || (/klakson|pies/.test(co) ? 26 : 15)), g = z.g * (o.sila ?? 1); if (g < .03 || t - (OST.get(co) ?? -9) < .12) return false; OST.set(co, t);
  const q = {t, pan: z.pan, lp: z.lp, szyna: 'efekty', echo: .12}, stuk = (n, k, gl, r) => dz.puscBufor(dz.probki.daj(n), {...q, t: t + k, g: g * gl, r});
  if (B[co]) return !!dz.puscBufor(bufor(dz.ctx, 'maszyny_' + co, ...B[co]), {...q, g: g * GL[co], r: /klakson/.test(co) ? 1 : los(.94, 1.06)});
  if (co === 'szczapa_spada') return !!stuk('drag2', 0, .32, los(1.05, 1.5)); if (co === 'szczapy_sypie') { for (let i = 0; i < 9; i++) stuk(i % 3 ? 'drag2' : 'drag', i * .055 + los(0, .04), .4 * (1 - i * .07), los(.75, 1.45)); return true; }
  if (co === 'klody_na_stol') { for (const [k, r] of [[0, .55], [.13, .48], [.3, .6]]) { stuk('drag2', k, .6, r); stuk('lad_trawa', k, .4, .7); } return true; } return false;
}
export const NAZWY = [...Object.keys(B), 'szczapa_spada', 'szczapy_sypie', 'klody_na_stol'];
