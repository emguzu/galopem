 
import {KOL} from '../rdzen.js';
import {kolo, elipsa, podkowa, prost, linia, tekst, gwiazda, palec, kl, odl, TUSZ} from '../rys.js';
const {PI, sin, cos, min, max, floor, abs, hypot} = Math;
export default {
  id: 'podkowy', nazwa: 'Podkowy', czas: 34,
  zasada: 'Przeciągnij palcem w dół i puść: podkowa poleci do palika. Uwzględnij wiatr!',
  prog: {latwo: [140, 380, 590], srednio: [140, 380, 590], trudno: [145, 380, 590]},
  nowy(E) { const P = E.pole, g = {o: {x: P.cx, y: P.y1 - 46 * E.s}, d: P.h * .46, dMax: P.h * .8, pal: {x: P.cx, y: 0}, lot: [], lez: [], drag: null, wiatr: 0, wCel: 0, wt: 2, ost: -9, ringow: 0, gain: 1.45}; this.palik(g, E, true); return g; },
  par(E) { return {r: E.p(32, 26, 21) * E.s, w: E.p(24, 50, 85) * E.s}; },
  palik(g, E, pierwszy) { const P = E.pole, mx = min(P.w * .3, 150 * E.s); g.pal = {x: pierwszy ? P.cx + E.los(-mx, mx) * .5 : kl(g.pal.x + E.los(-1, 1) * mx * 1.2, P.x0 + 60 * E.s, P.x1 - 60 * E.s), y: g.o.y - g.d}; },
  krok(g, E, dt) {
    const P = this.par(E); g.wt -= dt; if (g.wt <= 0) { g.wCel = E.los(-1, 1) * P.w; if (abs(g.wCel) < P.w * .3) g.wCel = P.w * .3 * (g.wCel < 0 ? -1 : 1); g.wt = E.los(5, 8); } g.wiatr += (g.wCel - g.wiatr) * min(1, dt * .8);
    for (const f of g.lot) { f.t += dt; if (f.t >= f.T && !f.u) { f.u = true; const d = odl(f.lx, f.ly, g.pal.x, g.pal.y); if (d <= P.r) { g.ringow++; E.trafienie(20, g.pal.x, g.pal.y - 34, 'Na palik!', KOL.zol); E.iskry(g.pal.x, g.pal.y, 16, KOL.zol, 1.4); E.snd('brzek'); E.snd('kowadlo', {sila: .5}); E.wib(18); f.stan = 'nalozona'; g.d = min(g.dMax, g.d + g.dMax * .07); this.palik(g, E); f.px = g.pal.x; f.py = g.pal.y; } else if (d <= P.r * 2.3) { E.trafienie(5, f.lx, f.ly - 24, 'Blisko!', '#fff6e2'); E.snd('uderzenie', {sila: .4}); E.iskry(f.lx, f.ly, 6, '#c9a67c', .7); f.stan = 'lezy'; } else { E.pudlo(f.lx, f.ly - 24, 'Pudło'); E.snd('uderzenie', {sila: .3}); E.iskry(f.lx, f.ly, 5, '#c9a67c', .6); f.stan = 'lezy'; } } if (f.t > f.T + 1.6) f.k = 1; } g.lot = g.lot.filter(f => !f.k);
  },
   
  cel(g, E, vx, vy) { const m = hypot(vx, vy); return {x: g.o.x + vx * g.gain, y: g.o.y + vy * g.gain, m}; },
  rzut(g, E, vx, vy, bl = 0) { const P = this.par(E), c = this.cel(g, E, vx, vy), dl = hypot(c.x - g.o.x, c.y - g.o.y), w = g.wiatr * min(1.3, dl / (E.pole.h * .55)); const lx = c.x + w + bl, ly = c.y; g.lot.push({sx: g.o.x, sy: g.o.y, lx, ly, t: 0, T: .55 + dl / (E.pole.h) * .5, wys: 70 * E.s + dl * .35, rot: E.los(PI * 2), u: false}); g.ost = E.t; E.snd('swist'); E.wib(8); },
  wej(g, E, typ, x, y, id) {
    if (typ === 'down') { if (g.drag) return; g.drag = {id, x0: x, y0: y, x, y}; } else if (g.drag && g.drag.id === id) { if (typ === 'move') { g.drag.x = x; g.drag.y = y; } else if (typ === 'up') { const d = g.drag; g.drag = null; const vx = d.x0 - x, vy = d.y0 - y, m = hypot(vx, vy); if (m > 26 && vy < -10) { if (E.t - g.ost > .3) this.rzut(g, E, vx, vy); } else if (m > 26) { E.napis(g.o.x, g.o.y - 60, 'Przeciągnij w dół', KOL.pap, .8); } } }
  },
  rysuj(g, E, c) {
    const s = E.s, P = this.par(E), o = g.o, pal = g.pal;
     
    elipsa(c, pal.x, pal.y + 4, 24 * s, 9 * s, 0, '#00000030', 0); c.fillStyle = '#8a5a3a'; c.lineWidth = 3; c.strokeStyle = TUSZ; c.beginPath(); c.moveTo(pal.x - 6 * s, pal.y + 2); c.lineTo(pal.x - 4 * s, pal.y - 56 * s); c.lineTo(pal.x + 4 * s, pal.y - 56 * s); c.lineTo(pal.x + 6 * s, pal.y + 2); c.closePath(); c.fill(); c.stroke(); kolo(c, pal.x, pal.y - 58 * s, 7 * s, '#c4472d', 3, 3);
    c.setLineDash([4, 6]); c.beginPath(); c.arc(pal.x, pal.y, P.r, 0, PI * 2); c.lineWidth = 3; c.strokeStyle = '#2b203677'; c.stroke(); c.setLineDash([]);
    for (const f of g.lot) if (f.stan === 'lezy') podkowa(c, f.lx, f.ly, 18 * s, '#8d8a99', f.rot, 3); else if (f.stan === 'nalozona') podkowa(c, f.px, f.py - 20 * s, 18 * s, '#8d8a99', 0, 3);
    for (const f of g.lot) if (!f.u) { const u = f.t / f.T, x = f.sx + (f.lx - f.sx) * u, y = f.sy + (f.ly - f.sy) * u, h = sin(u * PI) * f.wys; elipsa(c, x, y, 17 * s, 7 * s, 0, '#00000030', 0); podkowa(c, x, y - h, 18 * s * (1 + sin(u * PI) * .5), '#a8a5b4', f.rot + u * 9, 3); }
     
    if (g.drag && E.t - g.ost > 0) { const vx = g.drag.x0 - g.drag.x, vy = g.drag.y0 - g.drag.y, m = hypot(vx, vy); if (m > 12) { const ce = this.cel(g, E, vx, vy), ok = vy < 0; c.globalAlpha = ok ? 1 : .35; for (let i = 1; i <= 12; i++) { const u = i / 12, x = o.x + (ce.x - o.x) * u, y = o.y + (ce.y - o.y) * u - sin(u * PI) * (60 * s + hypot(ce.x - o.x, ce.y - o.y) * .3); kolo(c, x, y, 3.5 * s, '#fff6e2', 2, i); } c.strokeStyle = '#fff6e2'; c.lineWidth = 3; c.beginPath(); c.arc(ce.x, ce.y, 13 * s, 0, PI * 2); c.moveTo(ce.x - 20 * s, ce.y); c.lineTo(ce.x + 20 * s, ce.y); c.moveTo(ce.x, ce.y - 20 * s); c.lineTo(ce.x, ce.y + 20 * s); c.stroke(); c.globalAlpha = 1; linia(c, g.drag.x0, g.drag.y0, g.drag.x, g.drag.y, '#fff6e2aa', 4); } }
    podkowa(c, o.x, o.y, 22 * s, '#a8a5b4', -.2, 3.5);
     
    const wx = E.pole.x1 - 48 * s, wy = E.pole.y0 + 34 * s, ws = g.wiatr / P.w; linia(c, wx, wy + 30 * s, wx, wy - 22 * s, TUSZ, 4); const dl = (14 + abs(ws) * 40) * s * (g.wiatr < 0 ? -1 : 1); c.beginPath(); c.moveTo(wx, wy - 22 * s); c.lineTo(wx + dl, wy - 18 * s + sin(E.t * 6) * 2); c.lineTo(wx, wy - 8 * s); c.closePath(); c.fillStyle = KOL.ceg; c.fill(); c.lineWidth = 2.5; c.strokeStyle = TUSZ; c.stroke(); tekst(c, 'wiatr ' + (g.wiatr < 0 ? '◀' : '▶').repeat(1 + (abs(ws) > .6) + (abs(ws) > .3)), wx - 18 * s, wy + 46 * s, 15 * s, '#fff6e2', 'center', 4);
  },
  demo(c, t, w, h) {
    const q = t % 3, o = {x: w / 2, y: h * .86}, p = {x: w * .66, y: h * .2}; linia(c, p.x, p.y, p.x, p.y - 38, '#8a5a3a', 6); kolo(c, p.x, p.y - 40, 6, KOL.ceg, 2, 2); c.setLineDash([4, 6]); c.beginPath(); c.arc(p.x, p.y, 22, 0, PI * 2); c.strokeStyle = '#2b203677'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
    if (q < 1.4) { const u = kl(q / 1.2, 0, 1), fx = o.x, fy = o.y + u * 60; palec(c, fx, fy, 1); linia(c, o.x, o.y, fx, fy, '#fff6e2', 4); for (let i = 1; i < 7; i++) { const k = i / 7; kolo(c, o.x + (p.x - o.x) * k, o.y + (p.y - o.y) * k - sin(k * PI) * 30, 3, '#fff6e2', 1.5, i); } podkowa(c, o.x, o.y, 15, '#a8a5b4', 0); } else if (q < 2.1) { const u = (q - 1.4) / .7; podkowa(c, o.x + (p.x - o.x) * u, o.y + (p.y - o.y) * u - sin(u * PI) * 50, 14 + sin(u * PI) * 8, '#a8a5b4', u * 8); } else { podkowa(c, p.x, p.y - 18, 14, '#a8a5b4', 0); tekst(c, 'Na palik!', w / 2, h * .5, 20, KOL.zol); }
  },
};
