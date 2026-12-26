 
 
import {wWielokacie, rzutNaLinie} from '../swiat/mapa.js';
const {sin, cos, hypot, atan2, max, min, sqrt, abs, PI} = Math, KROK = 1 / 30, kl = (v, a, b) => v < a ? a : v > b ? b : v;
export const losy = s => () => (s = Math.imul(s, 48271) % 2147483647, (s & 0x7fffffff) / 2147483647);
export class Stado {
  constructor(sw, P, {x, y, r, ile, ziarno = 5, granica = null, cel = null, boczne = .9}) {
    Object.assign(this, {sw, P, x, y, r, granica, cel, boczne, t: 0, zbior: 0, zd: [], pomoc: 0}); const los = this.los = losy(ziarno * 7919 + 13); this.o = [];
    for (let i = 0; i < ile; i++) { const a = i * 2.4 + los(), q = r * .85 * sqrt((i + .5) / ile), X = x + cos(a) * q, Y = y + sin(a) * q; this.o.push({x: X, y: Y, dx: X, dy: Y, z: sw.grunt(X, Y), kat: los() * 6.28, v: 0, vx: 0, vy: 0, skok: 0, vs: 0, strach: 0, faza: los(), je: los() * 5, wx: X, wy: Y, chl: 0, wariant: los() < .12 ? 1 : 0, sk: .88 + los() * .26, wZagrodzie: false}); }
  }
  ileWZagrodzie() { return this.o.reduce((n, o) => n + o.wZagrodzie, 0); }
  krok(dt, G) { this.zbior += dt; while (this.zbior >= KROK) { this.zbior -= KROK; this.jeden(KROK, G); } }
  jeden(dt, G) {
    const P = this.P, O = this.o, sw = this.sw, los = this.los; this.t += dt; let sx = 0, sy = 0; for (const o of O) { sx += o.x; sy += o.y; } if (this.cel) { this.wSr = this.ileWZagrodzie() / O.length; const R = O.filter(o => !o.wZagrodzie); if (R.length) { sx = sy = 0; for (const o of R) { sx += o.x; sy += o.y; } sx *= O.length / R.length; sy *= O.length / R.length; } } this.sx = sx /= O.length; this.sy = sy /= O.length;
    for (const o of O) {
      let ax = 0, ay = 0, st = 0; o.chl = max(0, o.chl - dt);
      for (const g of G) {  
        const dx = o.x - g.x, dy = o.y - g.y, d = hypot(dx, dy) || 1e-3, R = P.ucieczka + P.ucieczkaV * abs(g.v); if (d > R || o.wZagrodzie && !wWielokacie(g.x, g.y, this.cel.obrys)) continue; const c = cos(g.kat), s = sin(g.kat), wzdl = dx * c + dy * s, bok = -dx * s + dy * c, w = (1 - d / R), sb = (bok >= 0 ? 1 : -1) * this.boczne * (wzdl > -.5 && g.v > 1 ? min(1, g.v / 5) : 0); ax += (dx / d - s * sb) * w * P.strach * 1.6; ay += (dy / d + c * sb) * w * P.strach * 1.6; st = max(st, w * (.5 + min(1, abs(g.v) / 6)));
      }
      o.strach += (st > o.strach ? (st - o.strach) * min(1, dt * 9) : -o.strach * dt * .55); let mx = 0, my = 0, vx = 0, vy = 0, n = 0;
      for (const q of O) { if (q === o) continue; const dx = o.x - q.x, dy = o.y - q.y, d2 = dx * dx + dy * dy; if (d2 > P.sasiad * P.sasiad) continue; const d = sqrt(d2) || 1e-3; if (d < P.odstep) { const f = (P.odstep - d) / d * P.rozdzielanie * 3; ax += dx * f; ay += dy * f; } mx += q.x; my += q.y; vx += q.vx; vy += q.vy; n++; if (q.strach > o.strach + .25) o.strach += dt * .9; }
      const s = min(1, o.strach * 1.5); if (n && !o.wZagrodzie) { ax += (mx / n - o.x) * P.spojnosc * (.25 + s); ay += (my / n - o.y) * P.spojnosc * (.25 + s); ax += (vx / n - o.vx) * P.zgodnosc * s * 2; ay += (vy / n - o.vy) * P.zgodnosc * s * 2; if (this.cel && s > .1) { ax += (sx - o.x) * .3; ay += (sy - o.y) * .3; } }
       
      o.je -= dt; if (o.je < 0) { o.je = 2 + los() * 6; const a = los() * 6.28, q = this.r * sqrt(los()); if (o.wZagrodzie) { const m = this.cel.srodek; o.wx = m[0] + cos(a) * 2.6; o.wy = m[1] + sin(a) * 1.6; } else { o.wx = (this.cel ? sx : this.x) + cos(a) * q; o.wy = (this.cel ? sy : this.y) + sin(a) * q; } }
      if (this.cel && this.pomoc > 0 && !o.wZagrodzie) { const m = this.cel; o.wx = m.x - m.nx * 2.2; o.wy = m.y - m.ny * 2.2; o.je = 1; if (s < .2 && hypot(o.wx - o.x, o.wy - o.y) > .5) { const d0 = hypot(o.wx - o.x, o.wy - o.y), c0 = .4 + 1.5 * this.pomoc; ax += ((o.wx - o.x) / d0 * c0 - o.vx) * 2.5; ay += ((o.wy - o.y) / d0 * c0 - o.vy) * 2.5; } }  
      const dw = hypot(o.wx - o.x, o.wy - o.y); if (this.pomoc > 0 && !o.wZagrodzie) {   } else if (s < .2 && dw > .5 && (o.je < 2.2 || o.wZagrodzie || dw > this.r)) { const cel = dw > this.r ? 1.4 : P.marsz; ax += ((o.wx - o.x) / dw * cel - o.vx) * 2.5; ay += ((o.wy - o.y) / dw * cel - o.vy) * 2.5; } else if (s < .2) { ax -= o.vx * 4; ay -= o.vy * 4; }
      const cel = this.cel; if (cel && !o.wZagrodzie) { const bx = cel.x - o.x, by = cel.y - o.y, d = hypot(bx, by), poza = (o.x - cel.x) * cel.nx + (o.y - cel.y) * cel.ny; if (d < P.brama * 1.7 && (s > .05 || this.pomoc > 0)) { const w = (1 - d / (P.brama * 1.7)) * 16 + 3; if (poza > .4) { ax += bx / (d || 1) * w; ay += by / (d || 1) * w; } else { ax -= cel.nx * 12; ay -= cel.ny * 12; } } const lat = -(o.x - cel.x) * cel.ny + (o.y - cel.y) * cel.nx, tx = -cel.ny, ty = cel.nx, b = abs(lat) - cel.szer / 2; if (poza < 1.6 && b > -.35) { const f = 9 * min(1.5, 1.6 - poza), k = -(lat > 0 ? 1 : -1) * (3 + 5 * s); ax += cel.nx * f + tx * k; ay += cel.ny * f + ty * k; } else if (this.wSr > .3 && d < 16) { ax += bx / (d || 1) * 1.6 * (1 + this.wSr); ay += by / (d || 1) * 1.6 * (1 + this.wSr); }   if (poza < -1.1 && wWielokacie(o.x, o.y, cel.obrys)) { o.wZagrodzie = true; o.je = 0; o.strach *= .4; this.zd.push({typ: 'wZagrodzie', x: o.x, y: o.y}); } }
      if (this.granica && !o.wZagrodzie) { const q = rzutNaLinie(o.x, o.y, this.granica, true), w = wWielokacie(o.x, o.y, this.granica); if (!w || q.d < 3) { const f = (w ? 3 - q.d : 4 + q.d) * 5 / (q.d || 1); ax += (q.x - o.x) * (w ? -f : f); ay += (q.y - o.y) * (w ? -f : f); } }
      const a = hypot(ax, ay), am = P.przyspieszenie; if (a > am) { ax *= am / a; ay *= am / a; } o.vx += ax * dt; o.vy += ay * dt; const vm = s > .2 ? P.bieg * (.4 + .6 * s) : 1.5, v = hypot(o.vx, o.vy); if (v > vm) { const f = 1 - min(1, dt * 6) * (1 - vm / v); o.vx *= f; o.vy *= f; } o.vx *= 1 - dt * .5; o.vy *= 1 - dt * .5;
      o.x += o.vx * dt; o.y += o.vy * dt; const m = sw.wypchnij(o.x, o.y, P.promien * .8); if (m) { o.x = m.x; o.y = m.y; const vn = o.vx * m.nx + o.vy * m.ny; if (vn < 0) { o.vx -= vn * m.nx; o.vy -= vn * m.ny; } }
      if (sw.woda(o.x, o.y) > -90) { o.vx = (this.x - o.x) * .5; o.vy = (this.y - o.y) * .5; }
      o.v = hypot(o.vx, o.vy); if (o.v > .15) { let d = (atan2(o.vy, o.vx) - o.kat) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; o.kat += d * min(1, dt * 7); } o.z = sw.grunt(o.x, o.y); o.faza += dt * (o.v < .1 ? 0 : o.v < 1.6 ? .7 + o.v * .7 : 1.6 + o.v * .22);
      o.vs -= 17 * dt; o.skok = max(0, o.skok + o.vs * dt); if (o.skok === 0) { o.vs = 0; if (s > .45 && los() < dt * 1.3) o.vs = 2.6 + los() * 1.6; }
    }
  }
   
  dotkniete(a) {
    if (a.wPow && a.z - this.sw.grunt(a.x, a.y, a.z) > .75) return 0; const c = cos(a.kat), s = sin(a.kat); let n = 0;
    for (const o of this.o) { const dx = o.x - a.x, dy = o.y - a.y; if (abs(dx) > 2.4 || abs(dy) > 2.4 || o.skok > .55) continue; const u = kl(dx * c + dy * s, -.8, .95), ex = dx - c * u, ey = dy - s * u, d = hypot(ex, ey), R = this.P.promien + .3; if (d > R) continue; const nx = ex / (d || 1), ny = ey / (d || 1); o.x += nx * (R - d); o.y += ny * (R - d); if (o.chl <= 0 && a.v > 1.2) { n++; o.chl = 2.5; o.vx = nx * 4.5 + c * a.v * .25; o.vy = ny * 4.5 + s * a.v * .25; o.vs = 3.6; o.skok = .05; o.strach = 1; this.zd.push({typ: 'owca', x: o.x, y: o.y, z: o.z}); } } return n;
  }
}
