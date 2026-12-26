 
 
const A = -35.3 * Math.PI / 180, C = Math.cos(A), S = Math.sin(A), D = -2.5;  
export const us10 = (x, y) => { const a = x - 216, b = y - 81.2; return [a * C + b * S, -a * S + b * C]; };  
export const xy10 = (u, s) => [216 + C * u - S * s, 81.2 + S * u + C * s];
export function gruntDomu10(x, y, h) {
  const [u, s] = us10(x, y), du = Math.max(0, 6 - u, u - 39.3), ds = Math.max(0, .5 - s, s - 11), d = Math.hypot(du, ds); if (d > 14) return h;
  return Math.max(h, D - .52 - .13 * Math.min(d, 2.5) - .3 * Math.max(0, d - 2.5));
}
