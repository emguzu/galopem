 
import {KOL} from '../rdzen.js';
import {kolo, elipsa, gwiazda, prost, linia, tekst, poswiata, palec, kl, lerp, TUSZ} from '../rys.js';
const {PI, sin, cos, min, max, floor, abs} = Math;
const uklad = E => { const gh = E.pole.h * .86, gy = E.pole.y1 - gh - E.pole.h * .02, gx = E.pion ? E.pole.x0 + E.pole.w * .24 : E.pole.x0 + E.pole.w * .25; return {gh, gy, gx, gw: 52 * E.s, ex: E.pion ? E.pole.x0 + E.pole.w * .64 : E.pole.x0 + E.pole.w * .6, ey: E.pole.cy}; };
const kol3 = h => { const A = [[0, [70, 36, 36]], [.3, [150, 40, 30]], [.55, [240, 110, 30]], [.8, [255, 190, 60]], [1, [255, 245, 190]]]; let i = 1; while (i < A.length - 1 && h > A[i][0]) i++; const [a, ca] = A[i - 1], [b, cb] = A[i], q = kl((h - a) / (b - a), 0, 1); return `rgb(${ca.map((v, k) => Math.round(lerp(v, cb[k], q))).join(',')})`; };
export default {
  id: 'zar', nazwa: 'Żar', czas: 32,
  zasada: 'Przytrzymaj, żeby dmuchać w żar. Puść, żeby stygł. Trzymaj go w zielonym polu!',
  prog: {latwo: [120, 415, 695], srednio: [60, 210, 350], trudno: [40, 130, 220]},
  nowy(E) { return {L: uklad(E), h: .3, v: 0, c: .55, c0: .55, cDo: .55, tr: false, wiatr: E.p(5, 4, 3), ostrz: 0, kier: 1, tik: 0, wZ: false, wZt: 0, bez: 0}; },
  par(E) { return {hw: E.p(.17, .125, .09), A: E.p(1.9, 2.3, 2.6), B: E.p(1.4, 1.7, 2.0), d: E.p(2.6, 2.6, 2.5), skok: E.p(.15, .2, .24)}; },
  krok(g, E, dt) {
    const P = this.par(E); g.v += ((g.tr ? P.A : -P.B)) * dt; g.v -= g.v * P.d * dt; g.h += g.v * dt; if (g.h < 0) { g.h = 0; g.v = max(0, g.v); } if (g.h > 1) { g.h = 1; g.v = min(0, g.v); }
    g.wiatr -= dt; if (g.ostrz > 0) { g.ostrz -= dt; if (g.ostrz <= 0) { const o = g.c + g.kier * (P.skok + E.los(0, .1)); g.cDo = kl(o, .22, .84); if (abs(g.cDo - g.c) < .1) g.cDo = kl(g.c - g.kier * (P.skok + .06), .22, .84); E.snd('swist'); E.iskry(g.L.ex, g.L.ey, 8, '#ffffff', 1.2, 'k'); } } else if (g.wiatr <= 0 && E.t > 3) { g.ostrz = .8; g.kier = g.c > .6 ? -1 : g.c < .4 ? 1 : E.zn(); g.wiatr = E.p(5.5, 4.5, 3.5) * E.los(.8, 1.2); }
    g.c += (g.cDo - g.c) * min(1, dt * 5);
    const w = abs(g.h - g.c) <= P.hw; if (w) { g.wZt += dt; g.tik += dt; if (g.tik >= .5) { g.tik -= .5; E.trafienie(4, g.L.ex, g.L.ey - 70 * E.s, '+' + 4 * E.mnoz, KOL.zol); E.snd('punkt', {seria: E.seria}); E.iskry(g.L.ex, g.L.ey, 3, KOL.zol, .6); } } else { g.tik = 0; if (g.wZ && g.wZt > .2) { E.zerujSerie(); E.napis(g.L.ex, g.L.ey - 70 * E.s, g.h < g.c ? 'Stygnie!' : 'Za gorąco!', KOL.pap, .9); E.wib(6); } g.wZt = 0; } g.wZ = w;
  },
  wej(g, E, typ, x, y, id) { g.pt ||= new Set(); if (typ === 'down') g.pt.add(id); else if (typ === 'up') g.pt.delete(id); g.tr = g.pt.size > 0; },
  rysuj(g, E, c) {
    const {gx, gy, gw, gh, ex, ey} = g.L, P = this.par(E), s = E.s, yH = h => gy + gh * (1 - h);
    prost(c, gx - gw / 2, gy, gw, gh, 12, '#e9d9b4', 4); const z0 = yH(g.c + P.hw), z1 = yH(g.c - P.hw), w = abs(g.h - g.c) <= P.hw; prost(c, gx - gw / 2 + 5, z0, gw - 10, z1 - z0, 8, w ? '#46b08f' : KOL.ziel, 3); for (let y = z0 + 8; y < z1 - 4; y += 14) linia(c, gx - gw / 2 + 12, y, gx + gw / 2 - 12, y, '#ffffff88', 2.5); tekst(c, 'OK', gx, (z0 + z1) / 2, 15 * s, '#fff6e2', 'center', 4);
    const my = yH(g.h); c.fillStyle = TUSZ; c.beginPath(); c.moveTo(gx - gw / 2 - 4, my); c.lineTo(gx - gw / 2 - 24 * s, my - 14 * s); c.lineTo(gx - gw / 2 - 24 * s, my + 14 * s); c.fill(); c.beginPath(); c.moveTo(gx + gw / 2 + 4, my); c.lineTo(gx + gw / 2 + 24 * s, my - 14 * s); c.lineTo(gx + gw / 2 + 24 * s, my + 14 * s); c.fill(); linia(c, gx - gw / 2, my, gx + gw / 2, my, kol3(g.h), 7); linia(c, gx - gw / 2, my, gx + gw / 2, my, TUSZ, 2);
     
    const r = (E.pion ? 62 : 74) * s * (E.pion && E.w < 400 ? .85 : 1), hk = kol3(g.h); poswiata(c, ex, ey, r * (1.6 + g.h * 1.6), '#f08a24', .25 + g.h * .55);
    for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .3; kolo(c, ex + cos(a) * r * 1.12, ey + r * .35 + sin(a) * r * .55, r * .3, '#8d8a99', 3, 20 + i); } elipsa(c, ex, ey + r * .3, r * .95, r * .55, 0, '#3a2f2b', 3);
    kolo(c, ex, ey + r * .1, r * .62, hk, 4, 40); kolo(c, ex - r * .2, ey, r * .22, '#ffffff33', 0); const f = r * (.3 + g.h * 1.0); if (g.h > .35) for (const [dx, k] of [[-.28, .7], [0, 1], [.3, .75]]) { c.beginPath(); const fx = ex + dx * r, fy = ey - r * .3; c.moveTo(fx - r * .2, fy); c.quadraticCurveTo(fx - r * .15 + sin(E.t * 9 + dx * 9) * 5, fy - f * k * .6, fx + sin(E.t * 7 + dx) * 5, fy - f * k); c.quadraticCurveTo(fx + r * .15, fy - f * k * .5, fx + r * .2, fy); c.closePath(); c.fillStyle = g.h > .75 ? '#ffe28a' : KOL.pom; c.fill(); c.lineWidth = 3; c.strokeStyle = TUSZ; c.stroke(); }
    if (g.ostrz > 0) { c.globalAlpha = .6 + .4 * sin(E.t * 22); for (let i = 0; i < 3; i++) { const yy = ey - 70 * s + i * 30 * s, xx = E.pole.x1 - 60 * s - (E.t * 160 + i * 40) % 100 * 1; linia(c, xx, yy, xx + 60 * s, yy, '#ffffff', 5); linia(c, xx, yy, xx + 60 * s, yy, TUSZ, 1.5); } c.globalAlpha = 1; tekst(c, 'Wiatr!', ex, ey - r * 1.55, 24 * s, '#fff6e2'); const dd = g.kier; c.fillStyle = TUSZ; const ax = gx + gw / 2 + 52 * s, ay = yH(g.c); c.beginPath(); c.moveTo(ax, ay - dd * 24 * s); c.lineTo(ax - 12 * s, ay); c.lineTo(ax + 12 * s, ay); c.fill(); }
    if (g.tr) { c.strokeStyle = '#ffffffcc'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { const xx = ex - r * 1.55 + ((E.t * 140 + i * 30) % 70); linia(c, xx, ey + r * .1 + (i - 1) * 16 * s, xx + 26 * s, ey + r * .1 + (i - 1) * 16 * s, '#fff6e2', 4); } }
    tekst(c, g.tr ? 'dmucham…' : 'przytrzymaj', ex, E.pole.y1 - 14 * s, 20 * s, g.tr ? KOL.zol : '#fff6e2');
  },
  demo(c, t, w, h) {
    const q = t % 3.2, gx = w * .25, gy = h * .1, gh = h * .8, hh = q < 1.6 ? .25 + q / 1.6 * .35 : .6 - (q - 1.6) / 1.6 * .05; prost(c, gx - 14, gy, 28, gh, 8, '#e9d9b4', 3); prost(c, gx - 10, gy + gh * .3, 20, gh * .22, 6, KOL.ziel, 3); linia(c, gx - 16, gy + gh * (1 - hh), gx + 16, gy + gh * (1 - hh), TUSZ, 5);
    const ex = w * .62, ey = h * .5; poswiata(c, ex, ey, 70, '#f08a24', .3 + hh * .5); kolo(c, ex, ey, 34, kol3(hh), 3, 40); if (q < 1.6) { palec(c, ex + 60, ey + 40, 1); linia(c, ex - 80, ey, ex - 52, ey, '#fff6e2', 4); } tekst(c, q < 1.6 ? 'dmuchaj' : 'puść', ex, h * .9, 17);
  },
};
