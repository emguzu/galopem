 
 
 
 
const {cos, sin, hypot, PI, max, min} = Math, ul = (a, b, t) => a + (b - a) * t;
export function poziom({X, Y, kat, zakres, pow, kol, zDom, krok = .32, promien = 45, sufit = null, dach = null}) {
  const c = cos(kat * PI / 180), s = sin(kat * PI / 180), naPlan = (u, v) => [X + u * c - v * s, Y + u * s + v * c], lok = (x, y) => { const a = x - X, b = y - Y; return [a * c + b * s, -a * s + b * c]; };
  const na = (x, y, zapas = 0) => { const dx = x - X, dy = y - Y; if (dx * dx + dy * dy > promien * promien) return false; const [u, v] = lok(x, y); return u > zakres[0] - zapas && u < zakres[2] + zapas && v > zakres[1] - zapas && v < zakres[3] + zapas; };
   
  const grunt = (x, y, z = 99) => { if (!na(x, y)) return null; const [u, v] = lok(x, y), zz = z > 50 ? zDom + .1 : z; let h = null; for (const {r: [a, b, e, d], z0, z1} of pow) if (u >= a && u <= e && v >= b && v <= d) { const q = ul(z0, z1, (v - b) / (d - b)); if (q <= zz + krok && (h === null || q > h)) h = q; } return h; };
   
  const odPrzeszkody = (x, y, z, w = 1.4) => {
    if (!na(x, y, 2)) return null; const [u, v] = lok(x, y); let n = null;
    for (const {id, r: [a, b, e, d], z0, z1} of kol) {
      if (z + krok >= z1 || z + w <= z0 || u < a - 1 || u > e + 1 || v < b - 1 || v > d + 1) continue;
      const dx = u < a ? u - a : u > e ? u - e : 0, dy = v < b ? v - b : v > d ? v - d : 0; let q, nx, ny;
      if (dx || dy) { q = hypot(dx, dy); nx = dx / q; ny = dy / q; } else { const m = [u - a, e - u, v - b, d - v], i = m.indexOf(min(...m)); q = -m[i]; nx = [-1, 1, 0, 0][i]; ny = [0, 0, -1, 1][i]; }
      if (!n || q < n.d) n = {d: q, nx: c * nx - s * ny, ny: s * nx + c * ny, co: id};
    } return n;
  };
  return {X, Y, naPlan, lok, na, grunt, odPrzeszkody, zakres, krok, sufit: (x, y, z) => { if (!sufit || !na(x, y, 1)) return Infinity; const [u, v] = lok(x, y); return sufit(u, v, z); }, dach: (x, y, z = zDom) => { if (!dach || !na(x, y, 3)) return 0; const [u, v] = lok(x, y); return dach(u, v, z); }};
}
