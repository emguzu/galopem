 
 
 
import * as T from '../lib/three.module.js';
import {OX, OY} from '../swiat/kit.js';
const {hypot, atan2, cos, sin, max, min, abs, PI} = Math;
 
export const OSOBY = {jerzy: 'jerzy', michal: 'michal', magdalena: 'magdalena', kowal: 'marian', straznik: 'wojtek', janek: 'janek', sylwia: 'sylwia', krystyna: 'krystyna', gienio: 'gienio', krolik: 'krolik', ula: 'ula'};
 
export const WZROST = {jerzy: 1.75, michal: 1.8, magdalena: 1.62, kowal: 1.75, straznik: 1.75, janek: 1.75, sylwia: 1.68, krystyna: 1.62, gienio: 1.7, krolik: 1.8, ula: 1.65};
const POZA = {stoi: 'stoi', macha: 'macha', wita: 'macha', siedzi: 'siedzi', kuje: 'naprawia', pokazuje: 'pokazuje', przymierza: 'cieszy'};
 
export const mamy = (z, kto) => { const o = z?.plan?.osoby?.[OSOBY[kto]]; return !!(o && z.wz?.W?.[o.cialo]); };
 
export function osobaZycia(op, kto) {
  const z = op.gra.zycie; if (!OSOBY[kto] || !mamy(z, kto)) return null;
  return {klucz: kto, zrob: () => {
    const G = new T.Group(), siedz = new T.Object3D(); G.add(siedz); let za = null, zdejm = null, nq = .9;
    const m = {grupa: G, zycie: true, osoba: OSOBY[kto], stale: false,
      start() { if (za) return; try { siedz.position.y = 1; G.updateMatrixWorld(true); zdejm = z.posadz(siedz, {osoba: OSOBY[kto], robi: 'stoi'}); const sc = z.sceny.at(-1); sc.r = 1e5; sc.wymus = true;     za = sc.stworzone[0]; nq = za.R.w.nq + .1; siedz.position.y = nq; } catch (e) { op.gra.bledy?.push('osoba ' + kto + ': ' + e.message); console.warn('osoba', kto, e); } },
       
      sync(a, mowi, mood, ukryty) {
        if (!za) this.start(); if (!za) return; za.x = G.position.x + OX; za.y = OY - G.position.z; za.z = G.position.y; za.kat = a.kat || 0;
        const robi = POZA[a.poza] || (mowi ? 'opowiada' : 'stoi'); za.zmien(robi, null); za.d.sie = robi === 'siedzi' ? .44 : 0; za.d.mowi = !!mowi; za.d.mina = mood === 'radosc' ? 2 : 0; za.d.wita = a.poza !== 'siedzi'; siedz.position.y = ukryty ? -80 : nq;
      },
      ruch() { return 0; },
      zniszcz() { try { zdejm?.(); } catch {   } za = null; zdejm = null; }};
    return {m, ruch: m.ruch};
  }};
}
 
export const wolneXY = sw => (x, y, d = .85) => sw.odSciany(x, y).d > d && sw.woda(x, y) < sw.grunt(x, y) - .12;
 
export function wolneMiejsce(sw, x, y, d = .85, inne = []) {
  const ok = (a, b) => wolneXY(sw)(a, b, d) && inne.every(q => hypot(q.x - a, q.y - b) > 1.1);
  if (ok(x, y)) return [x, y];
  for (const r of [1, 1.6, 2.3, 3.1, 4.2, 5.5]) for (let i = 0; i < 12; i++) { const k = i * PI / 6 + r, a = x + cos(k) * r, b = y + sin(k) * r; if (ok(a, b)) return [a, b]; }
  return [x, y];
}
 
export function odsunGracza(op, daleko = 2.9) {
  const g = op.gra, J = g.J, a = J.a; if (J.tryb === 'pieszo') return false; const L = [...op.akt.values()].filter(q => q.x != null && q.poza !== 'jedzie' && q.kto !== 'gogle' && q.kto !== 'naczynie');
  const bliski = L.filter(q => hypot(q.x - a.x, q.y - a.y) < daleko - .1).sort((p, q) => hypot(p.x - a.x, p.y - a.y) - hypot(q.x - a.x, q.y - a.y))[0]; if (!bliski) return false;
  const sw = g.sw, wolne = wolneXY(sw), k0 = atan2(a.y - bliski.y, a.x - bliski.x), ocena = (x, y) => Math.min(...L.map(q => hypot(q.x - x, q.y - y))) - hypot(x - a.x, y - a.y) * .15; let naj = null;
  for (const o of [0, .45, -.45, .9, -.9, 1.4, -1.4, 2, -2, 3]) for (const d of [daleko + .1, daleko + .9, daleko + 1.8]) { const x = bliski.x + cos(k0 + o) * d, y = bliski.y + sin(k0 + o) * d; if (!wolne(x, y, .75)) continue; const s = ocena(x, y) - abs(o) * .2; if (s > daleko - .2 && (!naj || s > naj.s)) naj = {s, x, y}; }
  if (!naj) return false; g.przenies(naj.x, naj.y, atan2(bliski.y - naj.y, bliski.x - naj.x), J.tryb === 'motor' ? 'motor' : 'kon'); return true;
}
