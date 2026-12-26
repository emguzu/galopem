 
import {M as MAPA, rzutNaLinie, wWielokacie, odlegloscWielokata} from '../mapa.js';
import {losy} from './atlas.js';
import {GAT} from './gatunki.js';
const {PI, sin, cos, max, min, abs, hypot, floor, round} = Math;
export const hasz = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 99991; return h; };

 
export class Uklad {
  constructor(r) {
    const c = r.obrys.reduce((s, p) => [s[0] + p[0] / r.obrys.length, s[1] + p[1] / r.obrys.length], [0, 0]), [dx, dy] = r.przesun || [0, 0], a = (r.obrot || 0) * PI / 180, C = cos(a), S = sin(a);
    this.rusz = ([x, y]) => [c[0] + dx + (x - c[0]) * C - (y - c[1]) * S, c[1] + dy + (x - c[0]) * S + (y - c[1]) * C]; this.O = r.obrys.map(this.rusz); this.c = [c[0] + dx, c[1] + dy]; this.kolo = !r.przod; const n = this.O.length; let F = [];
    if (this.kolo) F = [...this.O, this.O[0]]; else { let i = r.przod[0]; F.push(this.O[i]); while (i !== r.przod[1]) { i = (i + 1) % n; F.push(this.O[i]); } }
    this.F = F; this.s = [0]; for (let i = 1; i < F.length; i++) this.s.push(this.s[i - 1] + hypot(F[i][0] - F[i - 1][0], F[i][1] - F[i - 1][1])); this.L = this.s.at(-1);
    this.zn = 1; const [p, q] = [F[0], F[1]], l = hypot(q[0] - p[0], q[1] - p[1]) || 1, m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], N = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; if (!wWielokacie(m[0] + N[0] * .08, m[1] + N[1] * .08, this.O)) this.zn = -1;
  }
   
  przod(t) {
    t = max(0, min(this.L, t)); let i = 0; while (i < this.s.length - 2 && this.s[i + 1] < t) i++; const [a, b] = [this.F[i], this.F[i + 1]], l = this.s[i + 1] - this.s[i] || 1, u = (t - this.s[i]) / l, p = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    if (this.kolo) { const n = [this.c[0] - p[0], this.c[1] - p[1]], w = hypot(...n) || 1; return {p, n: [n[0] / w, n[1] / w], w}; }
    const nr = j => { const a = this.F[j], b = this.F[j + 1], l = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l * this.zn, (b[0] - a[0]) / l * this.zn]; }, n0 = nr(i), k = u < .5 ? max(0, i - 1) : min(this.F.length - 2, i + 1), n1 = nr(k), q = abs(u - .5), n = [n0[0] + (n1[0] - n0[0]) * q, n0[1] + (n1[1] - n0[1]) * q], z = hypot(...n) || 1; n[0] /= z; n[1] /= z;
    let w = 99; const O = this.O; for (let j = 0; j < O.length; j++) { const A = O[j], B = O[(j + 1) % O.length], ex = B[0] - A[0], ey = B[1] - A[1], de = n[0] * ey - n[1] * ex; if (abs(de) < 1e-6) continue; const ax = A[0] - p[0], ay = A[1] - p[1], s = (ax * ey - ay * ex) / de, v = (ax * n[1] - ay * n[0]) / de; if (s > .12 && v >= -1e-3 && v <= 1.001) w = min(w, s); }
    return {p, n, w: w === 99 ? .3 : w};
  }
}

 
export function rozwin(dane, mapa = MAPA) {
  if (!dane.rabaty.some(r => r.brzeg)) return dane;
  return {...dane, rabaty: dane.rabaty.map(r => {
    if (!r.brzeg) return r; const w = mapa.wody.find(w => w.id === r.brzeg.woda); if (!w) return {...r, wlaczone: false}; const W = w.obrys, n = W.length, c = W.reduce((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0]);
    const br = kat => { const a = kat * PI / 180, d = [cos(a), sin(a)]; let naj = 0, N = d; for (let i = 0; i < n; i++) { const A = W[i], B = W[(i + 1) % n], ex = B[0] - A[0], ey = B[1] - A[1], de = d[0] * ey - d[1] * ex; if (abs(de) < 1e-9) continue; const ax = A[0] - c[0], ay = A[1] - c[1], s = (ax * ey - ay * ex) / de, v = (ax * d[1] - ay * d[0]) / de; if (s > naj && v >= 0 && v <= 1) { naj = s; const l = hypot(ex, ey) || 1, q = [ey / l, -ex / l], z = q[0] * d[0] + q[1] * d[1] < 0 ? -1 : 1; N = [q[0] * z + d[0] * .7, q[1] * z + d[1] * .7]; } } const l = hypot(...N) || 1; return {p: [c[0] + d[0] * naj, c[1] + d[1] * naj], n: [N[0] / l, N[1] / l]}; };
    const {od, do: ko, pas: [g0, g1]} = r.brzeg, m = 9, I = [], O = []; for (let i = 0; i <= m; i++) { const q = br(od + (ko - od) * i / m), g = g0 + (g1 - g0) * (.62 + .38 * sin(PI * i / m)); I.push([q.p[0] + q.n[0] * g0, q.p[1] + q.n[1] * g0]); O.unshift([q.p[0] + q.n[0] * g, q.p[1] + q.n[1] * g]); }
    return {...r, obrys: [...I, ...O], przod: [0, m], punkty: (r.punkty || []).map(p => { if (p.kat == null) return p; const q = br(p.kat); return {...p, x: q.p[0] + q.n[0] * p.od, y: q.p[1] + q.n[1] * p.od}; })};
  })};
}

 
const WNETRZA = new Set(['b45', 'b1', 'b2', 'b3', 'b6', 'dom', 'dwor', 'b10', 'silosy', 'suszarnia']);
function zajete(M, x, y, r, sc = .1) {  
  for (const b of M.budynki) if (WNETRZA.has(b.id) && x > b.ramka[0] - 1 && x < b.ramka[2] + 1 && y > b.ramka[1] - 1 && y < b.ramka[3] + 1 && odlegloscWielokata(x, y, b.obrys) < sc) return 'sciana ' + b.id;
  for (const [L, z] of [[M.drogi, .1], [M.trasy, .3], [M.pomosty, .2], [M.cieki || [], .25]]) for (const o of L) { const q = o.szer / 2 + r * .6 + z, k = o.splajn.ramka; if (x > k[0] - q && x < k[2] + q && y > k[1] - q && y < k[3] + q && rzutNaLinie(x, y, o.splajn.p).d < q) return (L === M.trasy ? 'trasa ' : L === M.cieki ? 'strumien ' : 'droga ') + o.id; }
  for (const w of M.wody) if (x > w.ramka[0] && x < w.ramka[2] && y > w.ramka[1] && y < w.ramka[3] && wWielokacie(x, y, w.obrys)) return 'woda ' + w.id; return null;
}

 
const rozbierz = s => { const [a, w] = s.split('*'), [g, odm] = a.split(':'); if (!GAT[g]) throw new Error('rabaty.json: nie ma gatunku ' + g); return {g, odm, w: +(w || 1)}; };
 
export function rozsadz({mapa = MAPA, dane, pomin = []} = {}) {
  const E = [], ODRZ = {}, UK = new Map(), WAR = [];
  for (const r of dane.rabaty) {
    if (pomin.includes(r.id) || r.wlaczone === false) continue; const u = new Uklad(r), los = losy(hasz(r.id)), ST = []; UK.set(r.id, u);
    const postaw = (g, odm, x, y, s, a, k = 1, sy = s, zw = 0) => {
      const R = GAT[g].R * s, powod = r.typ_podloza === 'koryto' ? null : zajete(mapa, x, y, zw ? 0 : R, r.sciana); if (powod) { ODRZ[r.id + ': ' + powod] = (ODRZ[r.id + ': ' + powod] || 0) + 1; return 0; }
      if (!zw && r.omin?.some(o => { const c = u.rusz(o); return hypot(c[0] - x, c[1] - y) < o[2] + R * .5; })) return 0; if (k) for (const q of ST) if (q.k && hypot(q.x - x, q.y - y) < (q.R + R) * k) return 0;
      ST.push({x, y, R, k}); E.push({g, odm, x, y, s, sy, a, r: r.id}); return 1;
    };
    for (const p of r.punkty || []) { const {g, odm} = rozbierz(p.g), [x, y] = u.rusz([p.x, p.y]); postaw(g, odm, x, y, p.s || 1, p.a != null ? p.a * PI / 180 : los() * 6.28, p.luz ?? .8, p.sy || p.s || 1, 1); }
    (r.warstwy || []).forEach((w, nr) => {
      const przed = E.length, L = w.g.map(rozbierz), suma = L.reduce((a, q) => a + q.w, 0), [d0, d1] = w.d || [0, 1], [ta, tb] = w.t || [0, 0], t0 = ta < 0 ? max(0, u.L + ta) : ta, t1 = tb <= 0 ? u.L + tb : min(tb, u.L), [s0, s1] = w.s || [.88, 1.12], sr = u.przod(u.L / 2), Wm = u.kolo ? sr.w : max(sr.w, u.przod(u.L * .25).w, u.przod(u.L * .75).w), od = w.odst, rz = max(1, round((d1 - d0) * Wm / (od * .87)));
       
      const G = []; { let t = t0 - los() * (w.plama || 0), i = floor(los() * L.length); while (t < t1 + 9) { const dl = (w.plama || 1e4) * (.7 + los() * .6) * L[i].w * L.length / suma; G.push([t, t + dl, L[i], los() * 6]); t += dl; i = (i + 1) % L.length; } }
      for (let j = 0; j < rz; j++) { const d = rz === 1 ? (d0 + d1) / 2 : d0 + (d1 - d0) * j / (rz - 1), krok = u.kolo ? od / max(.12, 1 - d) : od;
        for (let t = t0 + krok * (.5 + (j % 2) * .5); t < t1 - krok * .25 && (!u.kolo || t < u.L); t += krok) {
          if (w.szansa && los() > w.szansa) continue; if (w.okna && !w.okna.some(o => t >= o[0] && t <= o[1])) continue; const q = u.przod(t + (los() - .5) * krok * (w.rowno ? .12 : .42)), Wl = q.w, dm = max(r.wciecie ?? .16, min(Wl - .1, d * Wl)) + (los() - .5) * od * (w.rowno ? .06 : .3); if (Wl < .25) continue;
          const x = q.p[0] + q.n[0] * dm, y = q.p[1] + q.n[1] * dm; if (!wWielokacie(x, y, u.O)) continue;
          const tp = t + sin(d * 5 + nr) * (w.plama || 0) * .22, P = w.plama ? G.find(g => tp >= g[0] && tp < g[1]) || G[0] : null, {g, odm} = P ? P[2] : L[floor(los() * L.length)];
          postaw(g, odm, x, y, s0 + los() * (s1 - s0), w.przodem ? Math.atan2(-q.n[0], q.n[1]) + (los() - .5) * (w.skret || 0) : los() * 6.28, w.luz ?? .62);
        } }
      WAR.push({id: r.id, nr, g: w.g.join(', '), n: E.length - przed});
    });
     
    for (const o of r.obrzeze || []) { if (!['otoczaki', 'gazony'].includes(o.typ)) continue; const f = new Uklad({...r, przod: o.gdzie === 'cale' ? undefined : r.przod}), kr = o.typ === 'gazony' ? .44 : o.odst || .27, n = round(f.L / kr);
      for (let rz = 0; rz < (o.rzedy || 1); rz++) for (let i = 0; i < n; i++) { const q = f.przod((i + .5 + rz * .5) / n * f.L), a = Math.atan2(-q.n[0], q.n[1]), od = o.typ === 'gazony' ? 0 : (los() - .5) * .1 + (o.od ?? .02) + rz * (o.krok || .3); if (o.typ === 'gazony') postaw('gazon', (i * 7) % 5 < 2 ? 'czerwony' : 'szary', q.p[0], q.p[1], 1, a, 0, 1, 1); else { const s = (o.s || 1) * (.7 + los() * .75) * (o.rowne || los() > .12 ? 1 : 1.6); postaw('otoczak', null, q.p[0] - q.n[0] * od, q.p[1] - q.n[1] * od, s, los() * 6.28, 0, s * (.8 + los() * .5), 1); } } }
  }
  return {E, ODRZ, UK, WAR};
}

