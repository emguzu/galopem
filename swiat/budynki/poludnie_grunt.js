 
 
const A = -35.3 * Math.PI / 180, C = Math.cos(A), S = Math.sin(A), D = -2.5;  
export const us10 = (x, y) => { const a = x - 216, b = y - 81.2; return [a * C + b * S, -a * S + b * C]; };  
export const xy10 = (u, s) => [216 + C * u - S * s, 81.2 + S * u + C * s];
 
export const DECK = -2.5378199242480477;
 
export const WYKOP = {ZF: DECK - 2.25, pit: [34.3, 1.6, 37.8, 4.1], row: [34.6, 37.5], nach: .25, skarpa: 1.15};
export const dnoWykopu = s => WYKOP.ZF + WYKOP.nach * Math.max(0, WYKOP.pit[1] - s);
function wykop(x, y, h) {
  const [u, s] = us10(x, y); if (u < 30 || u > 42 || s < -8 || s > 8) return h; const {pit: [a, b, c, e], row: [r0, r1], nach, skarpa} = WYKOP;
  const dd = Math.min(Math.hypot(Math.max(0, a - u, u - c), Math.max(0, b - s, s - e)), Math.hypot(Math.max(0, r0 - u, u - r1), Math.max(0, s - b)));
  return Math.min(h, dnoWykopu(s) + skarpa * dd);
}
export function gruntDomu10(x, y, h) {
  const [u, s] = us10(x, y), du = Math.max(0, 6 - u, u - 39.3), ds = Math.max(0, .5 - s, s - 11), d = Math.hypot(du, ds); if (d > 14) return wykop(x, y, h);
  return wykop(x, y, Math.max(h, D - .52 - .13 * Math.min(d, 2.5) - .3 * Math.max(0, d - 2.5)));
}
