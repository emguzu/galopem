 
import {KOL} from '../rdzen.js';
import {kolo, elipsa, gwiazda, prost, linia, tekst, palec, kl, rozn, TUSZ} from '../rys.js';
const {PI, sin, cos, min, max, floor, abs} = Math, TAU = PI * 2, norm = a => ((a % TAU) + TAU) % TAU;
export default {
  id: 'klucz', nazwa: 'Klucz', czas: 30,
  zasada: 'Stuknij, gdy klucz jest w złotym polu. Pole maleje i skacze!',
  prog: {latwo: [235, 590, 885], srednio: [325, 815, 1220], trudno: [415, 1040, 1560]},
  nowy(E) { const R = min(E.pole.w * .42, E.pole.h * .41); const g = {R, cx: E.pole.cx, cy: E.pole.cy, a: -PI / 2, dir: 1, om: E.p(1.8, 2.15, 2.5), wd: E.p(1.3, 1.1, .95), w0: E.p(1.3, 1.1, .95), a0: 0, trafione: 0, otw: 0, flash: 0, zamkow: 0, nowe: 0}; g.a0 = g.a + 1.6; return g; },
  par(E) { return {wmin: E.p(.62, .5, .42), ommax: E.p(3.3, 4, 4.8)}; },
  krok(g, E, dt) { g.a = norm(g.a + g.dir * g.om * dt); g.flash = max(0, g.flash - dt); g.otw = max(0, g.otw - dt); g.nowe += dt; },
  wej(g, E, typ, x, y) {
    if (typ !== 'down') return; const P = this.par(E), srodek = norm(g.a0 + g.wd / 2), d = abs(rozn(g.a, srodek)), x0 = g.cx + cos(g.a) * g.R * .8, y0 = g.cy + sin(g.a) * g.R * .8;
    if (d > g.wd / 2 + .07) { E.pudlo(x0, y0, 'Mimo!'); E.snd('blad'); g.flash = .25; g.zle = true; return; }
    const sr = d < g.wd * .18; g.trafione++; E.trafienie(sr ? 15 : 10, x0, y0, sr ? 'Idealnie!' : null, sr ? KOL.zol : '#fff6e2'); E.iskry(x0, y0, 10, KOL.zol, 1); E.snd('klik'); E.snd('punkt', {seria: E.seria}); E.wib(8); g.zle = false;
    if (g.trafione % 8 === 0) { E.trafienie(20, g.cx, g.cy, 'Zamek otwarty!', KOL.zol); E.iskry(g.cx, g.cy, 22, KOL.zol, 1.6, 'g'); E.snd('brzek'); g.otw = .9; g.zamkow++; g.wd = max(P.wmin, g.w0 * .9 ** 0); g.om = max(g.om * .82, E.p(1.8, 2.15, 2.5)); }
    else { g.wd = max(P.wmin, g.wd * .93); g.om = min(P.ommax, g.om + E.p(.1, .13, .16)); }
    if (g.trafione > 2 && E.los() < .45) g.dir = -g.dir; let n; do { n = E.los(TAU); } while (abs(rozn(n + g.wd / 2, g.a)) < 1.0); g.a0 = n; g.nowe = 0;
  },
  rysuj(g, E, c) {
    const {R, cx, cy} = g, rin = R * .62, gr = R * .34; c.lineCap = 'butt';
     
    kolo(c, cx, cy, R * 1.04, '#b9a77f', 4, 5); kolo(c, cx, cy, rin, '#f1e2bd', 3, 6); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; linia(c, cx + cos(a) * R * .96, cy + sin(a) * R * .96, cx + cos(a) * R * 1.0, cy + sin(a) * R * 1.0, TUSZ, 3); }
     
    c.beginPath(); c.arc(cx, cy, (R + rin) / 2, g.a0, g.a0 + g.wd); c.lineWidth = R - rin - 6; c.strokeStyle = TUSZ; c.stroke(); c.lineWidth = R - rin - 14; c.strokeStyle = g.nowe < .25 ? '#fff0a0' : KOL.zol; c.stroke();
    const zab = max(3, Math.round(g.wd / .22)); for (let i = 0; i <= zab; i++) { const a = g.a0 + g.wd * i / zab; linia(c, cx + cos(a) * (rin + 6), cy + sin(a) * (rin + 6), cx + cos(a) * (R - 6), cy + sin(a) * (R - 6), '#8a5a1a', 3); }
     
    const o = g.otw / .9; elipsa(c, cx, cy - rin * .08, rin * .2, rin * .2, 0, '#2b2036', 0); c.fillStyle = TUSZ; c.beginPath(); c.moveTo(cx - rin * .08, cy); c.lineTo(cx - rin * .16, cy + rin * .5); c.lineTo(cx + rin * .16, cy + rin * .5); c.lineTo(cx + rin * .08, cy); c.fill();
    if (o > 0) gwiazda(c, cx, cy - rin * .1, rin * (.3 + (1 - o) * .6), 8, .5, KOL.zol, 3, E.t * 2);
     
    const kx = cx + cos(g.a) * R * .8, ky = cy + sin(g.a) * R * .8; c.save(); c.translate(cx, cy); c.rotate(g.a); c.lineCap = 'round'; c.lineWidth = 13; c.strokeStyle = TUSZ; c.beginPath(); c.moveTo(rin * .3, 0); c.lineTo(R * .86, 0); c.stroke(); c.lineWidth = 7; c.strokeStyle = g.zle && g.flash > 0 ? KOL.ceg : '#d6d2e2'; c.stroke(); c.restore();
    kolo(c, kx, ky, 22 * E.s, g.zle && g.flash > 0 ? '#f3a090' : '#e8e4f2', 4, 8); kolo(c, kx, ky, 8 * E.s, '#2b2036', 0); const sd = g.dir; for (const k of [1, 2]) { const a = g.a - sd * (.28 + k * .17); c.save(); c.translate(cx + cos(a) * R * 1.12, cy + sin(a) * R * 1.12); c.rotate(a + (sd > 0 ? PI / 2 : -PI / 2)); c.fillStyle = '#2b203688'; c.beginPath(); c.moveTo(-6, 5); c.lineTo(0, -6); c.lineTo(6, 5); c.fill(); c.restore(); }
  },
  demo(c, t, w, h) {
    const R = min(w, h) * .4, cx = w / 2, cy = h / 2, a = (t * 2.2) % TAU, a0 = 2.2; kolo(c, cx, cy, R, '#b9a77f', 3, 5); kolo(c, cx, cy, R * .62, '#f1e2bd', 3, 6); c.beginPath(); c.arc(cx, cy, R * .81, a0, a0 + 1.1); c.lineWidth = R * .3; c.strokeStyle = KOL.zol; c.stroke(); c.lineWidth = 8; c.strokeStyle = '#2b2036'; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + cos(a) * R * .85, cy + sin(a) * R * .85); c.stroke(); kolo(c, cx + cos(a) * R * .85, cy + sin(a) * R * .85, 11, '#e8e4f2', 3, 8);
    const w2 = abs(rozn(a, a0 + .55)) < .6; if (w2) palec(c, cx + R * .9, cy + R * .6, 1); else palec(c, cx + R * .9, cy + R * .6, 0); if (w2) tekst(c, 'TERAZ!', cx, cy, 20, KOL.zol);
  },
};
