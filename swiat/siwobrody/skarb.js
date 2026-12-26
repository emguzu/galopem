 
 
import {LIST_SKARB, AKCJE, KAPELUSZ} from './teksty.js';
import {SZCZYT} from './index.js';
import {stworzCzastki} from './czastki.js';
import {obrazKapelusz} from './kapelusz.js';
const SKR = 1.45, {hypot, sin, cos, PI, min, max, atan2} = Math, gl = t => (t = t < 0 ? 0 : t > 1 ? 1 : t, t * t * (3 - 2 * t)), E = [.5, 1.3, 2.1, 2.9, 3.7];  
export function wepnij(gra, S, {lekko}) {
  const {J, sw, kam} = gra, woda = (x, y) => (sw.woda?.(x, y) ?? -99) >= sw.grunt(x, y) - .05;
   
  let naj = null, hMax = -1e9; for (let dx = -1; dx <= 1; dx += .5) for (let dy = -1; dy <= 1; dy += .5) { const x = SZCZYT.x + dx, y = SZCZYT.y + dy; if (!woda(x, y)) hMax = Math.max(hMax, sw.grunt(x, y)); }
  for (let dx = -1; dx <= 1; dx += .5) for (let dy = -1; dy <= 1; dy += .5) { const x = SZCZYT.x + dx, y = SZCZYT.y + dy; if (woda(x, y)) continue; const h = sw.grunt(x, y), os = sw.odSciany?.(x, y).d ?? 9; if (h < hMax - .08 || os < 1.2) continue; const q = min(os, 4) - hypot(dx, dy) * .12; if (!naj || q > naj.q) naj = {x, y, h, q}; }
  if (naj) { SZCZYT.x = naj.x; SZCZYT.y = naj.y; }
  const R = S.rek(), cz = stworzCzastki(gra.scena, lekko ? 32 : 56), x = SZCZYT.x, y = SZCZYT.y, g0 = S.teren(x, y), p = S.w3(x, y, g0), ry = .6;
  S.cz = cz; S.rekMiejsca.push({x: p.x, z: p.z, r: 160});
  const otwarte = () => { R.ustaw('dol', p.x, p.y + .005, p.z, ry, SKR); R.schowaj('kopczyk'); R.ustaw('skrzynia', p.x, p.y - .02, p.z, ry, 1.25); R.K.wieko.rotation.x = -1.9; R.schowaj('list'); R.schowaj('kapelusz'); };
  let gw = null, kop = null, kapelusz = !!S.get('kapelusz');
  if (!S.get('skarb')) { R.ustaw('kopczyk', p.x, p.y, p.z, ry, SKR); gw = S.gw.dodaj(p.x, p.y + 1.3, p.z, {ile: 3}); } else otwarte();
  const odl = () => hypot(J.a.x - x, J.a.y - y), blisko = () => J.tryb === 'pieszo' && odl() < 4;
  let zejdz = 0;  
   
  function odstawWierzchowca() { const w = J.obok; if (!w?.ustaw) return; const cx = x + cos(kierunek) * 4, cy = y + sin(kierunek) * 4; let b = null; for (let r = 4.2; r <= 6.8; r += 1.2) for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, X = x + cos(a) * r, Y = y + sin(a) * r; if (woda(X, Y) || (sw.odSciany?.(X, Y).d ?? 9) < 1.1 || Math.abs(sw.grunt(X, Y) - g0) > 1.3) continue; const d = hypot(X - cx, Y - cy); if (!b || d > b.d) b = {X, Y, d, a}; } if (b) { J.jakWolny = 'stoi'; J.slad = []; w.ustaw(b.X, b.Y, b.a + PI); } }
   
  const start = (znowu = false) => { if (kop || S.get('skarb') && !znowu) return; const a = J.a, dx = a.x - x, dy = a.y - y, d = hypot(dx, dy) || 1; kop = {t: 0, ux: dx / d, uy: dy / d, n: 0}; kierunek = null; if (znowu) { kop.t = 4.4; kop.n = E.length; S.ustaw('ognisko', 0); R.K.wieko.rotation.x = 0; } S.scena = 'kop'; gra.st?.puscWszystko?.(); kadr(); odstawWierzchowca(); };
  let kierunek = null;  
  function wybierzKierunek(ux, uy, R2) { let b = null; for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, cx = x + cos(a) * R2, cy = y + sin(a) * R2, os = sw.odSciany?.(cx, cy).d ?? 9, wo = woda(cx, cy), h = sw.grunt(cx, cy); let zas = 0; for (let j = 1; j < 10; j++) if ((sw.odSciany?.(x + cos(a) * R2 * j / 10, y + sin(a) * R2 * j / 10).d ?? 9) < .45) zas++; const sc = -zas * 3 + (os > 1 ? 1 : -2) + (wo ? -3 : 0) - Math.abs(h - g0) * .6 - Math.abs(cos(a - atan2(uy, ux)) - .25) * .8 + (os > 2.5 ? .4 : 0); if (!b || sc > b.sc) b = {a, sc}; } return b.a; }
  function kadr() { const k = kop, pion = innerHeight > innerWidth, R2 = pion ? 4.6 : 3.9; kierunek ??= wybierzKierunek(k.ux, k.uy, R2); S.kadr(S.w3(x + cos(kierunek) * R2, y + sin(kierunek) * R2, Math.max(g0, sw.grunt(x + cos(kierunek) * R2, y + sin(kierunek) * R2)) + 3.2), S.w3(x, y, g0 + .3), {fov: pion ? 60 : 46, tau: 4}); }  
  const w3 = (dx = 0, dz = 0, dy = 0) => [p.x + dx, p.y + dy, p.z + dz];
  S.dodaj({
    id: 'skarb', przygotuj: async (r, kam) => { const v = cz.pts.visible; try { cz.pts.visible = true; if (r.compileAsync) await r.compileAsync(gra.scena, kam); } finally { cz.pts.visible = v; } }, dev: {poz: () => ({x, y, z: g0}), kop: () => kop, start, otwarte},
    akcje() { if (kop || zejdz > 0) return null; const s = S.get('skarb'); if (s) return blisko() ? [['sb_otworz', AKCJE.otworz, 'Enter', true]] : null; return blisko() ? [['sb_kop', AKCJE.kop, 'Enter', true]] : J.tryb !== 'pieszo' && !J.a.wPow && odl() < 6 ? [['sb_zkop', AKCJE.zsiadzKop, 'Enter', true]] : null; },
    akcja(id) { if (id === 'sb_otworz') { start(true); return true; } if (id === 'sb_zkop') { J.a.v = 0; if (J.zsiadz()) zejdz = 4; return true; } if (id !== 'sb_kop') return false; start(); return true; },
    tik(dt) {
      cz.krok(dt); if (zejdz > 0) { zejdz -= dt; if (J.tryb === 'pieszo' && !J.przej) { zejdz = 0; if (odl() < 10) start(); } } if (!kop) return; const k = kop; k.t += dt; const t = k.t; kadr();
      while (k.n < E.length && t >= E[k.n]) { const i = k.n++; S.d('uderzenie', {sila: .55}); cz.burst(...w3(0, 0, .25), 14, {v: 2.4, zycie: 1}); const s = 1 - (i + 1) * .16; R.K.kopczyk.scale.set(SKR * (1 + (i + 1) * .03), SKR * max(.05, s), SKR * (1 + (i + 1) * .03)); R.ustaw('dol', p.x, p.y + .004, p.z, ry, SKR * (.4 + (i + 1) * .12)); }
      if (t > 4.5 && !k.c) { k.c = 1; R.schowaj('kopczyk'); gw?.wyl(); gw = null; R.ustaw('dol', p.x, p.y + .004, p.z, ry, SKR); R.ustaw('skrzynia', p.x, p.y - .5, p.z, ry, 1.25); S.d('stuk'); cz.burst(...w3(0, 0, .2), 22, {v: 3, zycie: 1.1}); }
      if (t > 4.5 && t < 5.7) { const u = gl((t - 4.5) / 1.1); R.ustaw('skrzynia', p.x, p.y - .5 + u * .5, p.z, ry, 1.25); }
      if (t > 6.0 && !k.o) { k.o = 1; S.d('brzek', {sila: .6}); S.d('czysto'); }
      if (t > 6.0 && t < 7.0) R.K.wieko.rotation.x = -1.9 * gl((t - 6) / .9);
      if (t > 6.5 && !k.b) { k.b = 1; cz.burst(...w3(0, 0, .5), 26, {v: 2.2, w: 1.2, zycie: 1.4, k: 'zloto', r: .3}); S.d('sukces', {sila: .5}); }
      if (t > 7.0 && t < 8.7) { const u = gl((t - 7) / 1), z = sin((t - 7) * 3) * .02; R.ustaw('list', p.x + .08, p.y + .6 + u * .65 + z, p.z + .06, ry + t * 1.4, 1.3 * min(1, u * 1.4)); R.ustaw('kapelusz', p.x - .12, p.y + .6 + u * .72 - z, p.z - .05, ry + t * .9, 1.3 * min(1, u * 1.4)); }
      if (t > 8.7 && !k.l) { k.l = 1; R.schowaj('list'); R.schowaj('kapelusz'); S.ustaw('skarb', 1); kapelusz = true; S.ustaw('kapelusz', 1); S.kadrKoniec(); kop = null; S.scena = null; S.zdarz('skarb');
        S.lista(LIST_SKARB, {dalej: () => { setTimeout(() => { try { S.dym().odznaka({obraz: obrazKapelusz(), nad: 'Nowa rzecz', tytul: KAPELUSZ.nazwa, opis: KAPELUSZ.opis}); S.d('karta'); } catch (e) { console.warn('siwobrody odznaka', e); } S.zdarz('po_liscie'); }, 500); }}); }
    }});
}
