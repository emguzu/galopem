 
import {KOL} from '../rdzen.js';
import {kolo, podkowa, gwiazda, krzyz, tekst, poswiata, palec, lerp, kl, odl, TUSZ} from '../rys.js';
const {PI, sin, cos, min, max, floor, abs} = Math, N = 7;
const ramka = E => { let rs = 30, r = 100; for (let i = 0; i < 3; i++) { r = min(E.pole.w * .3, (E.pole.h - 2.4 * rs) / 1.37); rs = max(28, r * .2); } r = max(80, r); return {r, cx: E.pole.cx, cy: E.pole.y0 + r + rs * 1.2 + max(0, (E.pole.h - (1.37 * r + 2.4 * rs)) / 2), rs}; };
const miejsce = (R, i) => { const f = PI * (-.12 + 1.24 * i / (N - 1)), a = PI + f; return {x: R.cx + cos(a) * R.r, y: R.cy + sin(a) * R.r}; };
export default {
  id: 'kowal', nazwa: 'Kowal', czas: 32,
  zasada: 'Uderz w miejsce na podkowie, gdy świeci na pomarańczowo i leci z niego iskra.',
  prog: {latwo: [235, 590, 885], srednio: [365, 915, 1375], trudno: [435, 1095, 1640]},
  nowy(E) { const R = ramka(E); return {R, sp: Array.from({length: N}, (_, i) => ({...miejsce(R, i), i, ak: null})), nast: 1.0, ost: -1}; },
   
  par(E) { return {warm: E.p(.85, .68, .52), okno: E.p(1.2, .9, .65), gap: E.p(1.25, 1.0, .85)}; },
  krok(g, E, dt) {
    const P = this.par(E), faza = E.postep < .33 ? 0 : E.postep < .66 ? 1 : 2;
    for (const s of g.sp) if (s.ak) { const a = s.ak; a.t += dt; if (a.t > a.warm + a.okno + .55) { if (!a.zrobiony && a.typ === 0) { E.zerujSerie(); E.napis(s.x, s.y - 30, 'Przegapione', KOL.pap, .8); } s.ak = null; } else if (!a.zrobiony && a.typ === 0 && a.t > a.warm + a.okno + .12) { a.zrobiony = true; E.zerujSerie(); E.napis(s.x, s.y - 30, 'Przegapione', KOL.pap, .8); } }
    g.nast -= dt; if (g.nast > 0) return; g.nast = P.gap * (faza ? 1.25 : 1) * E.los(.9, 1.1);
    const wolne = g.sp.filter(s => !s.ak && abs(s.i - g.ost) > 0); const dod = (typ) => { const L = g.sp.filter(s => !s.ak); if (!L.length) return; const s = E.wybierz(L); g.ost = s.i; s.ak = {t: 0, warm: P.warm * E.los(.92, 1.08), okno: P.okno, typ, zrobiony: false}; };
    if (!wolne.length) return; dod(0); if (faza >= 1 && E.los() < .75) dod(faza === 2 && E.los() < .5 ? 1 : 0); else if (faza === 2 && E.los() < .4) dod(1);
  },
  wej(g, E, typ, x, y) {
    if (typ !== 'down') return; let s = null, d = 1e9; for (const q of g.sp) { const dd = odl(x, y, q.x, q.y); if (q.ak && !q.ak.zrobiony && dd < d) { d = dd; s = q; } } if (!s || d > g.R.rs * 1.55) return; const a = s.ak;
    if (a.typ === 1) { a.zrobiony = true; E.pudlo(s.x, s.y - 30, 'Zimne!'); E.snd('blad'); return; }
    if (a.t < a.warm - .04) { a.zrobiony = true; E.pudlo(s.x, s.y - 30, 'Za wcześnie!'); E.snd('blad'); return; }
    if (a.t > a.warm + a.okno + .12) { a.zrobiony = true; E.pudlo(s.x, s.y - 30, 'Za późno!'); return; }
    const sr = abs(a.t - a.warm - a.okno * .4) < a.okno * .3; a.zrobiony = true; a.bije = 0; E.trafienie(sr ? 15 : 10, s.x, s.y - 30, sr ? 'Idealnie!' : null, sr ? KOL.zol : '#fff6e2'); E.iskry(s.x, s.y, sr ? 16 : 9, KOL.pom, 1.2); E.iskry(s.x, s.y, 5, KOL.zol, .8); E.snd('kowadlo', {sila: sr ? 1 : .7}); E.wib(sr ? 16 : 9); g.ostBicie = E.t;
  },
  rysuj(g, E, c) {
    const R = g.R; c.save(); c.lineCap = 'round'; c.beginPath(); c.arc(R.cx, R.cy, R.r, PI * .88, PI * 2.12); c.lineWidth = R.rs * 2.25 + 7; c.strokeStyle = TUSZ; c.stroke(); c.lineWidth = R.rs * 2.25; c.strokeStyle = '#6f6c7e'; c.stroke(); c.lineWidth = R.rs * 1.1; c.strokeStyle = '#8d8a99'; c.beginPath(); c.arc(R.cx, R.cy - R.rs * .35, R.r, PI * 1.02, PI * 1.98); c.stroke(); c.restore();
    for (const s of g.sp) { const a = s.ak; let kol = '#59566a', ob = TUSZ; kolo(c, s.x, s.y, R.rs * .95, kol, 3, s.i + 1);
      if (!a) { kolo(c, s.x, s.y, R.rs * .32, '#3d3a4c', 0); continue; }
      const t = a.t, w = a.warm, o = a.okno;
      if (a.typ === 1) { const al = kl(min(t / w, 1), 0, 1); kolo(c, s.x, s.y, R.rs * .95, '#cfe6f3', 3, s.i + 1); krzyz(c, s.x, s.y, R.rs * .42, KOL.nieb, 6); if (t > w + o) c.globalAlpha = 1; continue; }
      if (t < w) { const q = t / w; kolo(c, s.x, s.y, R.rs * (.45 + .45 * q), lerp2('#59566a', '#ffd23e', q), 3, s.i + 1); c.setLineDash([5, 6]); c.beginPath(); c.arc(s.x, s.y, R.rs * 1.1, 0, PI * 2); c.lineWidth = 3; c.strokeStyle = TUSZ; c.stroke(); c.setLineDash([]); }
      else if (t < w + o + .12) { poswiata(c, s.x, s.y, R.rs * 2.3, '#f08a24', .85); kolo(c, s.x, s.y, R.rs * .95, a.zrobiony ? '#fff0c0' : KOL.pom, 4, s.i + 1); gwiazda(c, s.x, s.y, R.rs * (.62 + .1 * sin(E.t * 18)), 8, .45, '#fff0b0', 2.5, E.t * 3); c.strokeStyle = KOL.zol; c.lineWidth = 3; c.beginPath(); c.arc(s.x, s.y, R.rs * 1.2 * (1 + .06 * sin(E.t * 14)), 0, PI * 2); c.stroke(); }
      else { const q = kl((t - w - o) / .55, 0, 1); kolo(c, s.x, s.y, R.rs * .95, lerp2('#d9482f', '#59566a', q), 3, s.i + 1); }
    }
     
    const b = E.t - (g.ostBicie ?? -9), y = R.cy + R.r * .62 + (R.r < 120 ? 6 : 0); if (E.pole.h > 300 || E.pion) { const q = kl(b / .18, 0, 1), rot = -.9 + .9 * Math.sin(q * PI * .5); c.save(); c.translate(R.cx + R.r * .9, R.cy + R.r * .55); c.rotate(b < .18 ? rot : -.35 + .35 * kl(1 - (b - .18) / .4, 0, 1)); c.fillStyle = '#8a5a3a'; c.lineWidth = 3; c.strokeStyle = TUSZ; c.fillRect(-4, -R.r * .55, 8, R.r * .6); c.strokeRect(-4, -R.r * .55, 8, R.r * .6); c.fillStyle = '#6f6c7e'; c.fillRect(-18, -R.r * .62, 36, 18); c.strokeRect(-18, -R.r * .62, 36, 18); c.restore(); }
  },
  demo(c, t, w, h) {
    const q = t % 3.2, x = w * .5, y = h * .5, r = min(w, h) * .26; kolo(c, x, y, r, '#59566a', 3, 3); const p = q / 1.4;
    if (q < 1.4) { kolo(c, x, y, r * (.45 + .45 * p), lerp2('#59566a', '#ffd23e', p), 3, 3); } else if (q < 2.5) { poswiata(c, x, y, r * 2.4, '#f08a24', .9); kolo(c, x, y, r, KOL.pom, 4, 3); gwiazda(c, x, y, r * .62, 8, .45, '#fff0b0', 2.5, t * 3); if (q > 1.8) palec(c, x, y, kl((q - 1.8) / .4, 0, 1)); } else kolo(c, x, y, r, lerp2('#d9482f', '#59566a', (q - 2.5) / .7), 3, 3);
    tekst(c, q < 1.4 ? 'czekaj…' : q < 2.5 ? 'TERAZ!' : '', x, h * .88, 22, q < 1.4 ? '#fff6e2' : KOL.zol);
  },
};
function lerp2(a, b, q) { const f = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = f(a), B = f(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * kl(q, 0, 1)).toString(16).padStart(2, '0')).join(''); }
