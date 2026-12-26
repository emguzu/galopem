 
import {KOL} from '../rdzen.js';
import {kolo, elipsa, prost, linia, tekst, gwiazda, palec, kl, odl, TUSZ} from '../rys.js';
const {PI, sin, cos, min, max, floor, abs, hypot} = Math;
const rzedy = E => { const P = E.pole, n = E.pion ? 3 : 2, top = P.y0 + P.h * (E.pion ? .1 : .06), dy = (P.h * .64) / n; return Array.from({length: n}, (_, i) => ({y: top + dy * (i + .72), dir: i % 2 ? 1 : -1, v: 0, nast: 0})); };
export default {
  id: 'puszki', nazwa: 'Puszki', czas: 40,
  zasada: 'Stuknij w puszkę na płocie: szyszka poleci z procy. Puszki jadą, więc celuj trochę przed nią!',
  prog: {latwo: [360, 900, 1440], srednio: [625, 1565, 2500], trudno: [825, 2060, 3300]},
  nowy(E) { const g = {R: rzedy(E), L: [], szysz: [], spad: [], proca: {x: E.pole.cx, y: E.pole.y1 - 34 * E.s}, lad: 0, ost: -9, naciag: 0, cel: null}; for (const r of g.R) { r.v = E.p(60, 95, 130) * (E.los(.85, 1.15)); r.nast = E.los(0, .6); } return g; },
  par(E) { return {ft: E.p(.14, .2, .26), prze: E.p(.3, .26, .22), r: 32 * E.s}; },
  krok(g, E, dt) {
    const P = this.par(E), ps = E.postep, r = P.r;
    g.R.forEach((ro, i) => { ro.nast -= dt; const sp = ro.v * (1 + .55 * ps); if (ro.nast <= 0) { ro.nast = (r * 2 + E.los(60, 130) * E.s) / sp; const x = ro.dir < 0 ? E.pole.x1 + r : E.pole.x0 - r, kw = ps > .3 && E.los() < .14, zl = !kw && E.los() < .12; g.L.push({x, y: ro.y, dir: ro.dir, sp, typ: kw ? 'kw' : zl ? 'zl' : 'p', r, o: i, t: 0}); } });
    for (const q of g.L) { q.x += q.dir * q.sp * dt; q.t += dt; } g.L = g.L.filter(q => q.x > E.pole.x0 - r * 2 && q.x < E.pole.x1 + r * 2);
    for (const f of g.szysz) { f.t += dt; } for (const f of g.szysz) if (f.t >= f.T && !f.u) { f.u = true; this.ladowanie(g, E, f); } g.szysz = g.szysz.filter(f => f.t < f.T + .05);
    for (const s of g.spad) { s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 900 * dt; s.rot += s.w * dt; } g.spad = g.spad.filter(s => s.t < 1.1 && s.y < E.h + 80);
  },
  ladowanie(g, E, f) {
    const P = this.par(E); let b = null, d = 1e9; for (const q of g.L) { if (q.zbita) continue; const dd = odl(f.x, f.y, q.x, q.y - q.r * .15); if (dd < d) { d = dd; b = q; } }
    if (!b || d > P.r * 1.3) { E.pudlo(f.x, f.y - 20, 'Pudło'); E.snd('swist', {sila: .3}); E.iskry(f.x, f.y, 5, '#c9a67c', .7); return; }
    b.zbita = true; g.spad.push({x: b.x, y: b.y, vx: -b.dir * 80 + E.los(-60, 60), vy: -420, rot: 0, w: E.los(-12, 12), typ: b.typ, t: 0, r: b.r}); g.L.splice(g.L.indexOf(b), 1);
    if (b.typ === 'kw') { E.pudlo(b.x, b.y - 30, 'Kwiatek!'); E.snd('blad'); return; }
    E.trafienie(b.typ === 'zl' ? 30 : 10, b.x, b.y - 30, null, b.typ === 'zl' ? KOL.zol : '#fff6e2'); E.iskry(b.x, b.y, b.typ === 'zl' ? 16 : 8, b.typ === 'zl' ? KOL.zol : '#d6d2e2', 1.1); E.snd('brzek', {sila: .8}); E.wib(b.typ === 'zl' ? 18 : 10);
  },
  wej(g, E, typ, x, y) {
    if (typ === 'move') { g.cel = {x, y}; return; } if (typ !== 'down') return; g.cel = {x, y}; const P = this.par(E); if (E.t - g.ost < P.prze) return; g.ost = E.t; g.szysz.push({x, y, t: 0, T: P.ft}); E.snd('swist', {sila: .4}); g.naciag = 1;
  },
  rysuj(g, E, c) {
    const s = E.s, P = this.par(E);  
    for (const ro of g.R) { const y = ro.y + P.r * .85; prost(c, E.pole.x0 - 20, y, E.pole.w + 40, 10 * s, 3, '#a87a4f', 3); for (let x = E.pole.x0 - ((E.pole.x0 + 1000) % 64) ; x < E.pole.x1 + 40; x += 64 * s) { prost(c, x, y - 4, 10 * s, 52 * s, 2, '#8a5a3a', 2.5); } }
    for (const q of g.L) { const x = q.x, y = q.y; if (q.typ === 'kw') { c.beginPath(); c.moveTo(x - q.r * .62, y + q.r * .85); c.lineTo(x - q.r * .8, y - q.r * .1); c.lineTo(x + q.r * .8, y - q.r * .1); c.lineTo(x + q.r * .62, y + q.r * .85); c.closePath(); c.fillStyle = '#c96a3a'; c.fill(); c.lineWidth = 3; c.strokeStyle = TUSZ; c.stroke(); linia(c, x, y - q.r * .1, x, y - q.r * .75, '#2f7f6f', 4); for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; kolo(c, x + cos(a) * q.r * .3, y - q.r * .95 + sin(a) * q.r * .3, q.r * .22, '#f8b8d0', 2, i); } kolo(c, x, y - q.r * .95, q.r * .17, KOL.zol, 2, 9); }
      else { const k = q.typ === 'zl' ? '#f2c230' : '#b8b6c6'; c.beginPath(); c.moveTo(x - q.r * .7, y - q.r * .85); c.lineTo(x + q.r * .7, y - q.r * .85); c.lineTo(x + q.r * .62, y + q.r * .85); c.lineTo(x - q.r * .62, y + q.r * .85); c.closePath(); c.fillStyle = k; c.fill(); c.lineWidth = 3.5; c.strokeStyle = TUSZ; c.stroke(); prost(c, x - q.r * .66, y - q.r * .25, q.r * 1.32, q.r * .6, 0, q.typ === 'zl' ? '#c4472d' : KOL.nieb, 2.5); if (q.typ === 'zl') gwiazda(c, x, y + q.r * .05, q.r * .26, 5, .45, '#fff0a0', 2); elipsa(c, x, y - q.r * .85, q.r * .7, q.r * .18, 0, '#e8e4f2', 3); } }
    for (const q of g.spad) { c.save(); c.translate(q.x, q.y); c.rotate(q.rot); c.globalAlpha = kl(1.1 - q.t, 0, 1); const k = q.typ === 'zl' ? '#f2c230' : q.typ === 'kw' ? '#c96a3a' : '#b8b6c6'; prost(c, -q.r * .65, -q.r * .85, q.r * 1.3, q.r * 1.7, 4, k, 3); c.restore(); c.globalAlpha = 1; }
     
    const pr = g.proca, d = g.cel ? kl(hypot(g.cel.x - pr.x, g.cel.y - pr.y), 1, 1) : 1, a = g.cel ? Math.atan2(g.cel.y - pr.y, g.cel.x - pr.x) : -PI / 2, rl = E.t - g.ost < P.prze, nc = rl ? (1 - kl((E.t - g.ost) / P.prze, 0, 1)) * 16 * s : 0;
    c.lineCap = 'round'; linia(c, pr.x, pr.y + 30 * s, pr.x, pr.y, '#8a5a3a', 11 * s); linia(c, pr.x, pr.y, pr.x - 22 * s, pr.y - 30 * s, '#8a5a3a', 9 * s); linia(c, pr.x, pr.y, pr.x + 22 * s, pr.y - 30 * s, '#8a5a3a', 9 * s); const px = pr.x - cos(a) * nc * 0 + (rl ? 0 : 0), py = pr.y - 6 * s + nc; linia(c, pr.x - 22 * s, pr.y - 30 * s, pr.x, py + 4 * s, '#c4472d', 3); linia(c, pr.x + 22 * s, pr.y - 30 * s, pr.x, py + 4 * s, '#c4472d', 3); if (!rl || E.t - g.ost > P.prze * .5) this.szyszka(c, pr.x, py, 13 * s);
    for (const f of g.szysz) { const u = f.t / f.T, x = pr.x + (f.x - pr.x) * u, y = pr.y + (f.y - pr.y) * u - sin(u * PI) * 24 * s, k = 1 - .4 * u; this.szyszka(c, x, y, 13 * s * (1 + .3 * sin(u * PI)) * k); } if (g.cel && E.t - g.ost < .35) { const u = (E.t - g.ost) / .35; c.globalAlpha = 1 - u; c.strokeStyle = '#fff6e2'; c.lineWidth = 3; c.beginPath(); c.arc(g.cel.x, g.cel.y, 12 * s + u * 14, 0, PI * 2); c.stroke(); c.globalAlpha = 1; }
  },
  szyszka(c, x, y, r) { c.save(); c.translate(x, y); elipsa(c, 0, 0, r * .82, r, 0, '#8a5a3a', 2.5); c.strokeStyle = '#5c3a22'; c.lineWidth = 2; for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(0, i * r * .4, r * .7, .15 * PI, .85 * PI); c.stroke(); } c.restore(); },
  demo(c, t, w, h) {
    const q = t % 2.6, y = h * .34, x = w * (q < 1.6 ? .8 - q * .3 : .32); const cx = w * .8 - 1.1 * w * .3; prost(c, 0, y + 28, w, 8, 3, '#a87a4f', 3); const px = w * .8 - q * .3 * w; c.beginPath(); c.moveTo(px - 18, y - 24); c.lineTo(px + 18, y - 24); c.lineTo(px + 15, y + 26); c.lineTo(px - 15, y + 26); c.closePath(); c.fillStyle = '#b8b6c6'; c.fill(); c.lineWidth = 3; c.strokeStyle = TUSZ; c.stroke(); prost(c, px - 17, y - 6, 34, 16, 0, KOL.nieb, 2);
    const tx = w * .8 - (1.15) * .3 * w; if (q > .8 && q < 1.6) { const u = (q - .8) / .8; palec(c, tx, y, kl(u * 2, 0, 1)); c.strokeStyle = '#fff6e2aa'; c.setLineDash([4, 5]); linia(c, px, y, tx, y, '#fff6e2aa', 3); c.setLineDash([]); } tekst(c, q < .8 ? 'jedzie…' : 'celuj przed puszkę', w / 2, h * .8, 16);
  },
};
