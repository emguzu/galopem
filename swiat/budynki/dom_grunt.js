 
 
 
 
 
const KAT = 42.7 * Math.PI / 180, C = Math.cos(KAT), S = Math.sin(KAT), X0 = 125.75, Y0 = 173.28;
const gl = t => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t)), mie = (a, b, t) => a + (b - a) * t;
export const PODWORZE = -.04, PLAC = -.55;
 
const OGROD = [[-8, -.7], [13, -.65], [16, -.8], [20, -1.05], [26, -1], [36, -1], [45, -.65], [51, -.4], [56, -.2]];
export const ogrod = s => { const P = OGROD; if (s <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (s <= P[i][0]) { const [a, p] = P[i - 1], [b, q] = P[i]; return p + (q - p) * (s - a) / (b - a); } return P.at(-1)[1]; };
export const domSM = (x, y) => { const a = x - X0, b = y - Y0; return [a * C + b * S, -a * S + b * C]; };  
 
function cel(s, v) {
  if (v > 4.7) return mie(PLAC, ogrod(s) - .02, Math.max(gl((v - 10) / 4), gl(s / 3)));
  if (s > 1.2 && v > -.3) return PODWORZE;
  const k = gl((-s - 1) / 3.4), v0 = mie(2.2, -.2, k), v1 = mie(-1.1, -6.2, k); return mie(PLAC, PODWORZE, Math.max(gl((v0 - v) / (v0 - v1)), gl((s - .1) / .9)));
}
export function gruntPrzyDomu(x, y, h) {
  const [s, v] = domSM(x, y); if (s < -16 || s > 60 || v < -17 || v > 27) return h;
  return h + (cel(s, v) - h) * gl((s + 16) / 7) * gl((60 - s) / 5) * (v < 5 ? gl((v + 17) / 9) : gl((27 - v) / 11));
}
 
export function gruntPrzyDomuPo(x, y, h) {
  const [s, v] = domSM(x, y); if (s < -16 || s > 34 || v < -9 || v > 17) return h;
  const w = mie(1.2, 3, gl(-s / 4)); return h + (cel(s, v) - h) * gl((s + 16) / 6) * gl((34 - s) / 8) * gl((v + w + 5) / 5) * gl((17 - v) / 5);
}
