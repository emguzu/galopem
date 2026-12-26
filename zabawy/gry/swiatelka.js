 
import {KOL} from '../rdzen.js';
import {kolo, elipsa, gwiazda, poswiata, prost, linia, tekst, palec, kl, odl, TUSZ} from '../rys.js';
const {PI, sin, cos, min, max, floor, sqrt} = Math;
export default {
  id: 'swiatelka', nazwa: 'Światełka', czas: 32,
  zasada: 'Łap złote światełka do lampy. Pasiastego bąka omijaj!',
  prog: {latwo: [335, 830, 1245], srednio: [420, 1045, 1570], trudno: [515, 1285, 1930]},
  nowy(E) { return {L: [], lec: [], nast: .5, lampa: {x: E.pole.cx, y: E.pole.y1 - 38 * E.s}, jasn: 0, mig: 0, bak: 0}; },
  krok(g, E, dt) {
    const r = 33 * E.s, ps = E.postep; g.mig = max(0, g.mig - dt);
    g.nast -= dt; if (g.nast <= 0 && g.L.length < (E.pion ? 6 : 5)) { g.nast = 1 / (E.p(1.05, 1.4, 1.8) * (1 + 1.0 * ps)) * E.los(.75, 1.25); let x, y, ok = false; for (let k = 0; k < 14 && !ok; k++) { x = E.los(E.pole.x0 + r, E.pole.x1 - r); y = E.los(E.pole.y0 + r, E.pole.y1 - 74 * E.s - r); ok = g.L.every(q => odl(x, y, q.x, q.y) > r * 2.3); } if (ok) { const bak = ps > .12 && E.los() < E.p(.2, .26, .32), duze = !bak && ps > .2 && E.los() < .11, zyje = E.los(1.2, 1.7) * (1 - .3 * ps) * E.p(1.25, 1, .85) * (duze ? .7 : 1); g.L.push({x, y, t: 0, l: zyje, typ: bak ? 'bak' : duze ? 'duze' : 'zl', f: E.los(PI * 2), vx: E.los(-14, 14), vy: E.los(-14, 14), r: r * (duze ? 1.1 : 1)}); } else g.nast = .12; }
    for (const q of g.L) { q.t += dt; q.x += (q.vx + sin(q.t * 2.3 + q.f) * (q.typ === 'bak' ? 40 : 10)) * dt; q.y += (q.vy + cos(q.t * 1.9 + q.f) * (q.typ === 'bak' ? 28 : 8)) * dt; q.x = kl(q.x, E.pole.x0 + q.r, E.pole.x1 - q.r); q.y = kl(q.y, E.pole.y0 + q.r, E.pole.y1 - 70 * E.s - q.r); } for (const q of g.L) if (q.t >= q.l && q.typ !== 'bak' && E.seria > 0) E.zerujSerie(); g.L = g.L.filter(q => q.t < q.l);
    for (const f of g.lec) f.t += dt; g.lec = g.lec.filter(f => f.t < .4);
  },
  wej(g, E, typ, x, y) {
    if (typ !== 'down') return; let b = null, d = 1e9; for (const q of g.L) { const dd = odl(x, y, q.x, q.y); if (dd < d) { d = dd; b = q; } } if (!b || d > b.r * 1.45) return; g.L.splice(g.L.indexOf(b), 1);
    if (b.typ === 'bak') { E.pudlo(b.x, b.y - 24, 'Bzzz!'); g.mig = .7; E.snd('blad'); E.iskry(b.x, b.y, 8, '#6b4a2a', .8); return; }
    g.lec.push({x: b.x, y: b.y, t: 0, duze: b.typ === 'duze'}); E.trafienie(b.typ === 'duze' ? 25 : 10, b.x, b.y - 20, null, b.typ === 'duze' ? KOL.zol : '#fff6e2'); E.iskry(b.x, b.y, b.typ === 'duze' ? 14 : 7, KOL.zol, 1); E.snd('punkt', {seria: E.seria}); E.wib(7);
  },
  rysuj(g, E, c) {
    const La = g.lampa, s = E.s;  
    const jas = kl(E.pkt / this.prog[E.poz][2] * .9 + .12, 0, 1) * (g.mig > 0 ? (floor(E.t * 20) % 2 ? .25 : .9) : 1);
    poswiata(c, La.x, La.y - 6 * s, 90 * s * (.6 + jas), '#ffd23e', .45 + .5 * jas);
    prost(c, La.x - 26 * s, La.y + 8 * s, 52 * s, 20 * s, 6, '#6b4a3a'); c.beginPath(); c.moveTo(La.x - 24 * s, La.y + 8 * s); c.lineTo(La.x - 30 * s, La.y - 24 * s); c.quadraticCurveTo(La.x, La.y - 46 * s, La.x + 30 * s, La.y - 24 * s); c.lineTo(La.x + 24 * s, La.y + 8 * s); c.closePath(); c.fillStyle = '#fff3c4'; c.globalAlpha = .55 + .4 * jas; c.fill(); c.globalAlpha = 1; c.lineWidth = 3; c.strokeStyle = TUSZ; c.stroke(); gwiazda(c, La.x, La.y - 10 * s, 11 * s * (.7 + jas * .6), 6, .45, '#ffd23e', 2);
    for (const q of g.L) { const k = kl(min(q.t / .25, (q.l - q.t) / .35, 1), 0, 1), r = q.r * (.5 + .5 * k), mig = (q.l - q.t) < .6 ? (floor(q.t * 14) % 2 ? .55 : 1) : 1; c.globalAlpha = mig;
      if (q.typ === 'bak') { const m = sin(q.t * 30) * .35; c.save(); c.translate(q.x, q.y); c.fillStyle = '#d9f0ff'; c.lineWidth = 2.5; c.strokeStyle = TUSZ; for (const sg of [-1, 1]) { c.save(); c.rotate(sg * (.7 + m)); elipsa(c, sg * r * .5, -r * .62, r * .62, r * .3, sg * .4, '#d9f0ffcc', 2.5); c.restore(); } elipsa(c, 0, 0, r * .95, r * .72, 0, '#4a3a2f'); c.save(); c.beginPath(); c.ellipse(0, 0, r * .95, r * .72, 0, 0, PI * 2); c.clip(); c.fillStyle = '#f2b61e'; for (const xx of [-.5, .05, .6]) c.fillRect(xx * r - r * .12, -r, r * .26, r * 2); c.restore(); elipsa(c, 0, 0, r * .95, r * .72, 0, null); c.fillStyle = '#fff6e2'; c.beginPath(); c.arc(-r * .6, -r * .12, r * .15, 0, PI * 2); c.fill(); c.fillStyle = TUSZ; c.beginPath(); c.arc(-r * .62, -r * .1, r * .07, 0, PI * 2); c.fill(); linia(c, r * .9, 0, r * 1.25, r * .1, TUSZ, 3); c.restore(); }
      else { poswiata(c, q.x, q.y, r * (2.6 + .4 * sin(q.t * 6 + q.f)), '#ffd23e', .8); gwiazda(c, q.x, q.y, r * (q.typ === 'duze' ? 1.0 : .78), q.typ === 'duze' ? 8 : 4, q.typ === 'duze' ? .5 : .42, q.typ === 'duze' ? '#fff0a0' : KOL.zol, 3, q.t * (q.typ === 'duze' ? 1.4 : .5) + q.f); }
      c.globalAlpha = 1; }
    for (const f of g.lec) { const u = f.t / .4, e = u * u * (3 - 2 * u), x = f.x + (La.x - f.x) * e, y = f.y + (La.y - 10 * s - f.y) * e - sin(u * PI) * 30; poswiata(c, x, y, 30 * (1 - u * .5) * s, '#ffd23e', 1); gwiazda(c, x, y, 13 * s * (1 - u * .4), 4, .4, '#fff0a0', 2); }
  },
  demo(c, t, w, h) {
    const q = t % 3, x1 = w * .3, y1 = h * .42, x2 = w * .7, y2 = h * .5; poswiata(c, x1, y1, 46, '#ffd23e', .8); gwiazda(c, x1, y1, 19, 4, .42, KOL.zol, 3, t * .5);
    if (q < 1.6) { elipsa(c, x2, y2, 20, 15, 0, '#4a3a2f'); c.fillStyle = '#f2b61e'; c.fillRect(x2 - 6, y2 - 15, 6, 30); c.fillRect(x2 + 6, y2 - 14, 6, 28); elipsa(c, x2 - 3, y2 - 20, 14, 7, .4, '#d9f0ffcc', 2); }
    if (q > 1 && q < 2.4) { palec(c, x1, y1, kl((q - 1) / .5, 0, 1)); } if (q > 1.5 && q < 2.4) { const u = (q - 1.5) / .9; gwiazda(c, x1 + (w * .5 - x1) * u, y1 + (h * .86 - y1) * u, 14, 4, .4, '#fff0a0', 2); }
    tekst(c, 'złote: tak', x1, y1 + 46, 17); tekst(c, 'bąk: nie', x2, y2 + 46, 17, KOL.ceg === '' ? '' : '#ffd9d0'); prost(c, w * .5 - 20, h * .86, 40, 14, 5, '#6b4a3a'); poswiata(c, w * .5, h * .84, 40, '#ffd23e', .5);
  },
};
