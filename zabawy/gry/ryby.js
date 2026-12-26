 
import {KOL} from '../rdzen.js';
import {kolo, elipsa, prost, linia, tekst, gwiazda, ryba, palec, kl, lerp, TUSZ} from '../rys.js';
const {PI, sin, cos, min, max, floor, abs} = Math;
const RYBY = [{n: 'Płotka', dl: .6, p: 10, sila: .55, kol: '#9ab7c9', wz: 0, tempo: .8}, {n: 'Okoń', dl: .85, p: 20, sila: .75, kol: '#6f9a5a', wz: 1, tempo: .68}, {n: 'Szczupak', dl: 1.1, p: 40, sila: 1, kol: '#d9a441', wz: 2, tempo: .55}];
export default {
  id: 'ryby', nazwa: 'Ryby', czas: 36,
  zasada: 'Gdy spławik zatonie, stuknij. Potem przytrzymaj, żeby zwijać żyłkę, ale nie za mocno!',
  prog: {latwo: [35, 90, 155], srednio: [35, 90, 155], trudno: [35, 90, 150]},
  nowy(E) { const P = E.pole; return {faza: 'czekaj', tf: E.los(.9, 1.6), sk: 0, skN: 0, pf: {x: P.cx + (E.pion ? -P.w * .05 : -P.w * .1), y: P.cy + P.h * .08}, okno: 0, ryb: null, T: .3, tr: false, pt: 0, prog: 0, pl: 0, slabo: 0, ciag: 0, msg: 0, lot: null, koniecF: 0, fala: [], dost: 0}; },
  par(E) { return {okno: E.p(1.2, .9, .7), przel: E.p(.9, 1.05, 1.2), zakres: E.p([.3, .78], [.33, .74], [.36, .7])}; },
  krok(g, E, dt) {
    const P = this.par(E); g.msg = max(0, g.msg - dt); g.pl += dt; for (const f of g.fala) f.t += dt; g.fala = g.fala.filter(f => f.t < 1.2); if (g.lot) { g.lot.t += dt; if (g.lot.t > 1.3) g.lot = null; }
    if (g.faza === 'czekaj') { g.tf -= dt; if (g.sk > 0) { g.sk -= dt; } if (g.skN > 0 && g.tf < g.skN) { g.sk = .45; g.skN = g.tf > 1.3 ? E.los(.3, g.tf - .9) : 0; g.fala.push({t: 0}); E.snd('chlup', {sila: .2}); } if (g.tf <= 0) { g.faza = 'branie'; g.okno = P.okno; const r = E.los(); g.ryb = r < .12 ? 'but' : E.postep < .2 ? RYBY[r < .6 ? 0 : 1] : RYBY[r < .4 ? 0 : r < .75 ? 1 : 2]; g.fala.push({t: 0}); E.snd('chlup', {sila: .6}); } }
    else if (g.faza === 'branie') { g.okno -= dt; if (g.okno <= 0) { E.zerujSerie(); E.napis(g.pf.x, g.pf.y - 44, 'Uciekła!', KOL.pap, .9); this.nowa(g, E); } }
    else if (g.faza === 'walka') {
      const R = g.ryb, [lo, hi] = P.zakres; g.ciag += dt; const f = (sin(g.ciag * 2.1 + R.dl * 5) + .7 * sin(g.ciag * 3.7 + 1) + .5 * sin(g.ciag * 6.1)) * .42 * R.sila * P.przel;
      g.T = kl(g.T + ((g.tr ? .62 : -.55) + f * .5) * dt, 0, 1); const wp = g.T >= lo && g.T <= hi;
      if (g.tr && g.T < hi + .08) g.prog += R.tempo * dt * (wp ? 1 : .5); else if (!g.tr) g.prog = max(0, g.prog - .06 * dt);
      if (g.T >= .985) { g.zr = (g.zr || 0) + dt; if (g.zr > .22) { E.pudlo(g.pf.x, g.pf.y - 44, 'Żyłka pękła!'); E.snd('blad'); this.nowa(g, E); return; } } else g.zr = 0;
      if (g.T <= .04) { g.slabo += dt; if (g.slabo > 1.1) { E.pudlo(g.pf.x, g.pf.y - 44, 'Zeszła z haczyka!', false); E.snd('blad'); this.nowa(g, E); return; } } else g.slabo = 0;
      if (g.prog >= 1) { const pk = R.p; E.trafienie(pk, g.pf.x, g.pf.y - 50, R.n + '! +' + pk * E.mnoz, KOL.zol); E.iskry(g.pf.x, g.pf.y, 18, '#a8d8ee', 1.4); E.snd('sukces'); E.snd('chlup', {sila: .9}); E.wib(24); g.lot = {t: 0, R, x: g.pf.x, y: g.pf.y}; this.nowa(g, E); }
    }
  },
  nowa(g, E) { g.faza = 'czekaj'; g.tf = E.los(1.1, 2.0); g.skN = E.los() < .75 ? g.tf - E.los(.4, .8) : 0; g.sk = 0; g.T = .3; g.prog = 0; g.tr = false; g.pt = 0; g.slabo = 0; g.zr = 0; g.pf.x = kl(g.pf.x + E.los(-30, 30) * E.s, E.pole.x0 + 120 * E.s, E.pole.x1 - 120 * E.s); },
  wej(g, E, typ, x, y, id) {
    g.pt = g.pt || 0; g.ids ||= new Set(); if (typ === 'down') g.ids.add(id); else if (typ === 'up') g.ids.delete(id); g.tr = g.ids.size > 0;
    if (typ !== 'down') return;
    if (g.faza === 'czekaj') { if (g.sk > 0 || g.tf < 1.2) {   } E.pudlo(g.pf.x, g.pf.y - 44, 'Za wcześnie!', false); E.snd('klik'); g.tf += .8; g.skN = 0; g.tr = false; return; }
    if (g.faza === 'branie') { if (g.ryb === 'but') { E.napis(g.pf.x, g.pf.y - 50, 'But!', KOL.zol, 1.3); E.iskry(g.pf.x, g.pf.y, 12, '#8a5a3a', 1); E.snd('chlup'); E.snd('skrzyp'); g.lot = {t: 0, but: true, x: g.pf.x, y: g.pf.y}; this.nowa(g, E); return; } E.snd('klik'); g.faza = 'walka'; g.T = .45; g.prog = 0; g.ciag = E.los(10); g.slabo = 0; g.zr = 0; E.iskry(g.pf.x, g.pf.y, 8, '#a8d8ee', 1); E.wib(10); }
  },
  rysuj(g, E, c) {
    const P = E.pole, s = E.s, f = g.pf, par = this.par(E);  
    c.save(); c.fillStyle = '#4b9fcf55'; c.fillRect(0, P.y0 + P.h * .1, E.w, E.h); c.strokeStyle = '#ffffff99'; c.lineWidth = 3; for (let i = 0; i < 5; i++) for (let x = ((E.t * 10 * (i % 2 ? 1 : -1)) % 90 + 90) % 90 - 90; x < E.w + 90; x += 90) { const y = P.y0 + P.h * (.28 + i * .15); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 22, y - 7, x + 45, y); c.stroke(); } c.restore();
     
    const bl = g.faza === 'branie' || (g.faza === 'czekaj' && g.tf < 1.4) ? 1 : 0; const rr = (g.faza === 'walka' ? g.ryb : null) || RYBY[1]; for (let i = 0; i < 3; i++) { const a = E.t * .5 + i * 2.1, rx = f.x + cos(a) * (bl ? 60 : 130) * s, ry = f.y + 40 * s + sin(a * 1.3) * 26 * s; c.globalAlpha = .3; ryba(c, rx, ry, 42 * s, -sin(a) * .2, RYBY[i].kol, RYBY[i].wz, cos(a + PI / 2) > 0 ? -1 : 1); c.globalAlpha = 1; }
    const dip = g.faza === 'branie' ? 22 * s + sin(E.t * 30) * 2 : g.faza === 'walka' ? 8 * s + sin(g.ciag * 8) * 6 * s * g.T : g.sk > 0 ? sin(g.sk / .45 * PI) * 7 * s : 0, fx = f.x + (g.faza === 'walka' ? sin(g.ciag * 4) * 14 * s * g.T : 0), fy = f.y + dip;
     
    const rx = P.x1 - 40 * s, ry = P.y0 - 4 * s; linia(c, P.x1 + 30, P.y0 - 40 * s, rx - 20 * s, ry + 10 * s, '#8a5a3a', 7); c.beginPath(); c.moveTo(rx - 20 * s, ry + 10 * s); c.quadraticCurveTo(fx + (rx - fx) * .4, ry + 60 * s - (g.tr ? 30 : 0) * s, fx, fy - 14 * s); c.lineWidth = 2.5; c.strokeStyle = g.faza === 'walka' && g.T > .85 ? KOL.ceg : TUSZ; c.stroke();
    for (const q of g.fala) { c.globalAlpha = 1 - q.t / 1.2; c.strokeStyle = '#fff6e2'; c.lineWidth = 3; c.beginPath(); c.ellipse(f.x, f.y + 6, (12 + q.t * 70) * s, (5 + q.t * 24) * s, 0, 0, PI * 2); c.stroke(); } c.globalAlpha = 1;
    kolo(c, fx, fy, 15 * s, KOL.pap, 3, 4); c.beginPath(); c.arc(fx, fy, 15 * s, PI, 0); c.fillStyle = KOL.ceg; c.fill(); c.lineWidth = 3; c.strokeStyle = TUSZ; c.stroke(); linia(c, fx, fy - 15 * s, fx, fy - 26 * s, TUSZ, 3);
    if (g.faza === 'branie') { const k = 1 + .15 * sin(E.t * 24); tekst(c, '!', fx, fy - 64 * s, 54 * s * k, KOL.zol, 'center', 8); tekst(c, 'TERAZ!', fx, fy + 50 * s, 24 * s, '#fff6e2'); const u = g.okno / par.okno; prost(c, fx - 40 * s, fy + 74 * s, 80 * s, 8 * s, 4, '#00000040', 2); prost(c, fx - 40 * s, fy + 74 * s, 80 * s * u, 8 * s, 4, KOL.ceg, 0); }
    if (g.faza === 'czekaj') tekst(c, g.tf < 1.3 ? 'uwaga…' : 'czekaj…', fx, fy + 44 * s, 20 * s, '#fff6e2');
    if (g.faza === 'walka') { const mx = P.x0 + 44 * s, my = P.y0 + 14 * s, mh = P.h - 40 * s, [lo, hi] = par.zakres, yy = v => my + mh * (1 - v);
      prost(c, mx - 20 * s, my, 40 * s, mh, 12, '#e9d9b4', 4); prost(c, mx - 15 * s, yy(hi), 30 * s, yy(lo) - yy(hi), 8, g.T >= lo && g.T <= hi ? '#46b08f' : KOL.ziel, 3); tekst(c, 'OK', mx, (yy(hi) + yy(lo)) / 2, 14 * s, '#fff6e2', 'center', 4); const ty = yy(g.T); c.fillStyle = TUSZ; c.beginPath(); c.moveTo(mx + 20 * s, ty); c.lineTo(mx + 42 * s, ty - 13 * s); c.lineTo(mx + 42 * s, ty + 13 * s); c.fill(); linia(c, mx - 20 * s, ty, mx + 20 * s, ty, g.T > hi ? KOL.ceg : g.T < lo ? KOL.nieb : '#46b08f', 7); tekst(c, 'żyłka', mx, my - 2 * s, 14 * s, '#fff6e2', 'center', 4);
      tekst(c, g.T > hi ? 'luzuj!' : g.T < lo ? 'zwijaj!' : 'dobrze!', P.cx, P.y1 - 56 * s, 22 * s, g.T > hi ? '#ffd9d0' : '#fff6e2'); const bw = min(P.w * .45, 240 * s), bx = P.cx - bw / 2, by = P.y1 - 30 * s; prost(c, bx, by, bw, 16 * s, 8, '#00000040', 3); prost(c, bx, by, max(8, bw * g.prog), 16 * s, 8, KOL.zol, 3); ryba(c, bx + bw * g.prog, by + 8 * s, 34 * s, 0, g.ryb.kol, g.ryb.wz); tekst(c, g.tr ? 'zwijam…' : 'przytrzymaj', P.cx, by - 36 * s, 15 * s, g.tr ? KOL.zol : '#fff6e2', 'center', 4); }
    if (g.lot) { const u = g.lot.t / 1.3, x = g.lot.x + u * 70 * s, y = g.lot.y - sin(u * PI) * 110 * s; if (g.lot.but) { c.save(); c.translate(x, y); c.rotate(u * 9); prost(c, -12 * s, -22 * s, 24 * s, 34 * s, 5, '#8a5a3a', 3); prost(c, -12 * s, 6 * s, 36 * s, 14 * s, 5, '#8a5a3a', 3); c.restore(); } else ryba(c, x, y, 70 * s * g.lot.R.dl, -u * 2.2 + 1.1, g.lot.R.kol, g.lot.R.wz); if (!g.lot.but && g.lot.t < .9) tekst(c, g.lot.R.n + ' wraca do wody', E.pole.cx, E.pole.cy - 40 * s, 20 * s, '#fff6e2'); }
  },
  demo(c, t, w, h) {
    const q = t % 4, fx = w * .4, fy = h * .5 + (q > 1.2 && q < 2 ? 14 : 0); c.fillStyle = '#4b9fcf55'; c.fillRect(0, h * .25, w, h); kolo(c, fx, fy, 13, KOL.pap, 3, 4); c.beginPath(); c.arc(fx, fy, 13, PI, 0); c.fillStyle = KOL.ceg; c.fill(); c.lineWidth = 3; c.strokeStyle = TUSZ; c.stroke(); linia(c, fx, fy - 13, w * .85, h * .05, TUSZ, 2);
    if (q > 1.2 && q < 2) { tekst(c, '!', fx, fy - 46, 40, KOL.zol, 'center', 7); if (q > 1.6) palec(c, fx + 40, fy + 20, kl((q - 1.6) / .3, 0, 1)); } else if (q >= 2) { const my = h * .1, mh = h * .8; prost(c, w * .12, my, 26, mh, 8, '#e9d9b4', 3); prost(c, w * .12 + 3, my + mh * .3, 20, mh * .38, 6, KOL.ziel, 2); const T = .5 + .12 * sin(t * 5); linia(c, w * .12 - 2, my + mh * (1 - T), w * .12 + 28, my + mh * (1 - T), TUSZ, 5); palec(c, fx + 40, fy + 20, 1); tekst(c, 'trzymaj w zielonym', w * .62, h * .85, 15); } else tekst(c, 'czekaj…', fx, fy + 36, 17);
  },
};
