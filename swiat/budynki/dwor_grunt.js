 
 
const PX = 147.708, PY = 158.892, Z0 = 1, R = Math.SQRT1_2, XW = -13.34, XE = 13.60, YF = 6.47, YS = -8.19;
const og = (a, b, v) => Math.max(a, Math.min(b, v)), gl = u => { u = og(0, 1, u); return u * u * (3 - 2 * u); };
export const odDworu = (x, y) => Math.hypot(Math.max(XW - x, 0, x - XE), Math.max(y - YF, 0, YS - y));  
export function zPrzyDworze(x, y) {  
  const cx = og(XW, XE, x), u = gl((og(YS, YF, y) - YS) / (YF - YS)), a = -.4 * gl((cx - 7) / 6) * u - .27 * (1 - u), s = 4.5 - 1.5 * u, k = gl((odDworu(x, y) - s) / (10 - s));
  return a + (-.82 - a) * k;
}
 
export function gruntPrzyDworze(X, Y, h) { const a = X - PX, b = Y - PY, x = R * (a - b), y = R * (a + b), d = odDworu(x, y); return d >= 19 ? h : h + (zPrzyDworze(x, y) + Z0 - h) * gl((19 - d) / 9); }
