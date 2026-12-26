 
 
import {KOL} from '../rdzen.js';
import {kolo, elipsa, prost, linia, tekst, gwiazda, serce, romb, kaczka, palec, kl, odl, KACZKI, TUSZ} from '../rys.js';
const {PI, sin, cos, min, max, floor, abs} = Math;
const znak = (c, z, x, y, r) => z === 0 ? gwiazda(c, x, y, r * 1.15, 5, .45, '#fff6e2', 2.5) : z === 1 ? serce(c, x, y, r, '#fff6e2', 2.5) : romb(c, x, y, r * 1.1, '#fff6e2', 2.5);
const uklad = E => { const P = E.pole, bok = !E.pion, sw = bok ? min(150 * E.s, P.w * .22) : 0, sh = bok ? 0 : min(112 * E.s, P.h * .2), n = 3, x0 = P.x0 + sw, y0 = P.y0 + sh, hh = (P.y1 - y0) / n; return {bok, sw, sh, x0, y0, hh, x1: P.x1, tab: bok ? {x: P.x0 + sw / 2 - 2, y: P.cy, w: sw - 6, h: min(P.h * .8, 180 * E.s)} : {x: P.cx, y: P.y0 + sh / 2, w: min(P.w * .8, 250 * E.s), h: sh - 6}}; };
export default {
  id: 'kaczki', nazwa: 'Kaczki', czas: 32,
  zasada: 'Stukaj tylko kaczki z taką samą tabliczką: ten sam wzór i ten sam znak.',
  prog: {latwo: [60, 200, 325], srednio: [100, 360, 580], trudno: [155, 535, 865]},
  nowy(E) { const g = {U: uklad(E), K: [], nast: [0, .4, .8], cel: {k: 1, z: 0}, zmiana: E.p(8, 7, 6), flip: 0, ostrz: 0, kroki: 0, rzedy: [-1, 1, -1]}; g.cel = {k: E.wybierz([0, 1, 2]), z: E.wybierz([0, 1, 2])}; return g; },
  trafia(g, k) { return k.k === g.cel.k && k.z === g.cel.z; },
  krok(g, E, dt) {
    const U = g.U, r = 34 * E.s, v = E.p(70, 95, 125) * (1 + .45 * E.postep); g.zmiana -= dt; g.flip = max(0, g.flip - dt);
    if (g.zmiana < 1 && g.zmiana + dt >= 1) { g.ostrz = 1; E.snd('klik'); } if (g.ostrz > 0) g.ostrz -= dt;
    if (g.zmiana <= 0) { let n; do { n = {k: E.wybierz([0, 1, 2]), z: E.wybierz([0, 1, 2])}; } while (n.k === g.cel.k && n.z === g.cel.z); g.cel = n; g.flip = .5; g.zmiana = E.p(8, 7, 6) * E.los(.9, 1.1); g.kroki++; E.snd('wybierz'); }
    for (let i = 0; i < 3; i++) { g.nast[i] -= dt; if (g.nast[i] <= 0 && g.K.length < 11) { g.nast[i] = E.los(1.3, 2.3) * (r * 2.6 / v) * E.p(1.3, 1.1, 1); const dir = g.rzedy[i], mt = E.los() < .38, k = mt ? g.cel.k : E.wybierz([0, 1, 2]), z = mt ? g.cel.z : E.wybierz([0, 1, 2]); g.K.push({k, z, x: dir < 0 ? U.x1 + r : U.x0 - r, y: U.y0 + U.hh * (i + .5), dir, v: v * E.los(.85, 1.15), t: E.los(10), r, rz: i, w: 0}); } }
    for (const q of g.K) { q.t += dt; if (q.w >= 0) { q.x += q.dir * q.v * dt; } else { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 1200 * dt; q.u += dt; } if (q.w > 0) q.w -= dt; } for (const q of g.K) if (q.w >= 0 && !(q.x > U.x0 - q.r * 3 && q.x < U.x1 + q.r * 3) && this.trafia(g, q) && E.seria > 0) E.zerujSerie(); g.K = g.K.filter(q => q.x > U.x0 - q.r * 3 && q.x < U.x1 + q.r * 3 && (q.u ?? 0) < .8 && q.y < E.h + 50);
  },
  wej(g, E, typ, x, y) {
    if (typ !== 'down') return; let b = null, d = 1e9; for (const q of g.K) { if (q.w < 0) continue; const dd = odl(x, y, q.x, q.y); if (dd < d) { d = dd; b = q; } } if (!b || d > b.r * 1.5) return;
    if (this.trafia(g, b)) { E.trafienie(10, b.x, b.y - 30, null, '#fff6e2'); E.iskry(b.x, b.y, 9, KACZKI[b.k], 1.1); E.snd('pisk', {sila: 1}); E.wib(8); b.w = -1; b.vx = b.dir * -40; b.vy = -380; b.u = 0; }
    else { E.pudlo(b.x, b.y - 30, b.k === g.cel.k ? 'Zły znak!' : b.z === g.cel.z ? 'Zły wzór!' : 'To nie ta!'); E.snd('chlup', {sila: .5}); E.iskry(b.x, b.y + 10, 8, '#a8d8ee', 1, 'k'); b.w = .5; }
  },
  rysuj(g, E, c) {
    const U = g.U, s = E.s;  
    c.save(); c.beginPath(); c.rect(U.x0 - 4, U.y0, U.x1 - U.x0 + 8, E.pole.y1 - U.y0); c.fillStyle = '#3b8fc0aa'; c.fill(); c.lineWidth = 4; c.strokeStyle = TUSZ; c.stroke(); c.clip(); c.strokeStyle = '#ffffffaa'; c.lineWidth = 3; for (let i = 0; i < 3; i++) for (let x = U.x0 - 40 + ((E.t * 14 * (i % 2 ? 1 : -1)) % 80 + 80) % 80; x < U.x1 + 40; x += 80) { c.beginPath(); c.moveTo(x, U.y0 + U.hh * (i + .9)); c.quadraticCurveTo(x + 14, U.y0 + U.hh * (i + .9) - 8, x + 28, U.y0 + U.hh * (i + .9)); c.stroke(); }
    for (const q of g.K) { const bob = sin(q.t * 3) * 3 * s; if (q.w < 0) { c.save(); kaczka(c, q.x, q.y, q.r, q.k, q.z, q.dir, bob); c.restore(); } else { if (q.w > 0) { c.globalAlpha = .55; } kaczka(c, q.x, q.y, q.r, q.k, q.z, q.dir, bob); c.globalAlpha = 1; } } c.restore();
     
    const T = U.tab, kol = '#d8b27e', pw = T.w, ph = T.h, sw = g.flip > 0 ? 1 - g.flip / .5 * 0 : 1, wob = g.ostrz > 0 ? sin(E.t * 40) * 3 : 0; c.save(); c.translate(T.x + wob, T.y); const fk = g.flip > 0 ? abs(cos(g.flip / .5 * PI)) : 1; c.scale(fk * .0 + 1, 1);
    linia(c, -pw * .3, ph / 2, -pw * .3, ph / 2 + 12 * s, '#8a5a3a', 6); linia(c, pw * .3, ph / 2, pw * .3, ph / 2 + 12 * s, '#8a5a3a', 6); prost(c, -pw / 2, -ph / 2, pw, ph, 10, kol, 4); prost(c, -pw / 2 + 6, -ph / 2 + 6, pw - 12, ph - 12, 7, null, 2);
    const kr = min(ph, pw) * .27; if (U.bok) { kaczka(c, 0, -ph * .14, ph * .17 > 34 * s ? 34 * s : ph * .17, g.cel.k, g.cel.z, -1, 0, false); znak(c, g.cel.z, 0, ph * .24, 20 * s); tekst(c, 'Szukaj', 0, -ph / 2 + 18 * s, 16 * s, '#fff6e2', 'center', 4); } else { kaczka(c, -pw * .22, 0, ph * .26, g.cel.k, g.cel.z, -1, 0, false); znak(c, g.cel.z, pw * .2, 0, ph * .26); }
    if (g.ostrz > 0 || g.flip > 0) { c.globalAlpha = .8; c.lineWidth = 5; c.strokeStyle = KOL.ceg; c.strokeRect(-pw / 2 - 5, -ph / 2 - 5, pw + 10, ph + 10); c.globalAlpha = 1; } c.restore();
  },
  demo(c, t, w, h) {
    const q = t % 3, y = h * .55; prost(c, 0, y - 44, w, 90, 0, '#3b8fc0aa', 3); const x1 = w * .8 - q * w * .14, x2 = w * .5 - q * w * .14 + 80; kaczka(c, x1 + 20, y, 28, 2, 1, -1, sin(t * 3) * 3, true); kaczka(c, x2 - 60, y, 28, 0, 0, -1, sin(t * 3 + 1) * 3, true);
    prost(c, w * .06, h * .06, 100, 46, 8, '#d8b27e', 3); kaczka(c, w * .06 + 30, h * .06 + 23, 17, 0, 0, -1, 0, false); gwiazda(c, w * .06 + 72, h * .06 + 23, 15, 5, .45, '#fff6e2', 2);
    if (q > 1.2 && q < 2.2) palec(c, x2 - 60, y, kl((q - 1.2) / .4, 0, 1)); tekst(c, 'tylko takie same', w * .6, h * .92, 16);
  },
};
