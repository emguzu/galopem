

import {naPlan} from './uklad.js';
const {max, min, hypot} = Math, K = 42.7 * Math.PI / 180, C = Math.cos(K), S = Math.sin(K), gl = t => (t = max(0, min(1, t)), t * t * (3 - 2 * t));
export const wDomu = (x, y) => { const a = x - 125.75, b = y - 173.28; return [a * C + b * S, -a * S + b * C]; };

export const KORONA = [[125.9, 193.8, -.85], [129.2, 196.1, -.9], [132.4, 198.5, -.9], [135.4, 201.2, -.9], [138.3, 203.9, -.9], [141.1, 206.8, -.9], [143.8, 209.8, -.88], [146.4, 212.8, -.85]];
export const STOPA = [[122.8, 197.1, -2], [126.1, 199.5, -2], [129.7, 201.4, -1.95], [132.9, 203.8, -1.9], [136.1, 206.3, -1.75], [139.3, 208.7, -1.55], [142.4, 211.3, -1.3], [145.4, 213.9, -1]];
export const GORNA = [[123.2, 189.6], [127.9, 193.1], [133, 197.8], [138.9, 203.3], [144.8, 208.7], [148.4, 212.2], [149.4, 216.4]], SZER_G = 1.2;

export const MUREK = {a: [12.2, -.3], b: [12.2, 6.05], h0: -.5, h1: -1.6, gr: .34};
const TAB = [KORONA, STOPA].map(L => L.map(([x, y, h]) => [...wDomu(x, y), h])), z = (T, s, k) => { if (s <= T[0][0]) return T[0][k]; for (let i = 1; i < T.length; i++) if (s <= T[i][0]) { const a = T[i - 1], b = T[i]; return a[k] + (b[k] - a[k]) * (s - a[0]) / (b[0] - a[0]); } return T.at(-1)[k]; };

export const przekroj = s => [z(TAB[0], s, 1), z(TAB[0], s, 2), z(TAB[1], s, 1), z(TAB[1], s, 2)];
export const punkt = (s, v) => [125.75 + s * C - v * S, 173.28 + s * S + v * C];

export function gruntSkarpy(x, y, h) {
  const [s, v] = wDomu(x, y); if (s < 12.4 || s > 46.5 || v < 9 || v > 30) return h; const [vk, hk, vs, hs] = przekroj(s), t = max(0, min(1, (v - vk) / (vs - vk))), q = v < vk ? hk : hk + (hs - hk) * (.8 * t + .2 * gl(t));
  return h + (q - h) * gl((s - 12.7) / 1.5) * (1 - gl((s - 42) / 4)) * (1 - gl((v - vs - 3.6) / 5.5)) * gl((v - 9) / 1.5);
}

export function pas(L, od, ko, s0, s1, krok = 2.2) {
  const D = [0]; for (let i = 1; i < L.length; i++) D.push(D[i - 1] + hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); s1 = min(s1, D.at(-1)); const w = s => { let i = 1; while (i < L.length - 1 && D[i] < s) i++; const t = (s - D[i - 1]) / (D[i] - D[i - 1]), a = L[i - 1], b = L[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const n = max(1, Math.round((s1 - s0) / krok)), P = q => Array.from({length: n + 1}, (_, i) => { const s = s0 + (s1 - s0) * i / n, p = w(s), a = w(max(0, s - 1)), b = w(min(D.at(-1), s + 1)), l = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / l * q, p[1] + (b[0] - a[0]) / l * q].map(e => Math.round(e * 100) / 100); });
  return {blizej: P(od), dalej: P(ko), n};
}
/** kolka zderzen: murek i wieksze glazy skarpy (kamera omija nazwe 'sprzet_') */
export function kolizjeSkarpy() { const L = [], {a, b} = MUREK, n = 22; for (let i = 0; i <= n; i++) { const [x, y] = naPlan(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); L.push({x, y, r: .19, co: 'sprzet_murek'}); } for (const [s, t, r] of GLAZY_S) { const [vk, , vs] = przekroj(s), [x, y] = punkt(s, vk + (vs - vk) * t); L.push({x, y, r: r * .8, co: 'sprzet_glaz'}); } return L; }

export const GLAZY_S = [[15.6, .28, .42], [17.3, .72, .36], [19.6, .4, .5], [22.4, .66, .4], [24.1, .25, .34], [27.2, .55, .52], [30.3, .3, .38], [32, .74, .44], [35.2, .42, .46], [38.4, .6, .36]];
