






import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
import {gdzie} from '../../fabula/mapa_pomoc.js';
import {Swiatla} from './swiatla.js';
import {zwolnijMaterial} from './lalka.js';
import {Bobry} from './bobry.js';
import {Garnek} from './garnek.js';
import {Latarnie} from './latarnie.js';
import {Ogniska} from './ogniska.js';
import {Wiadra} from './wiadra.js';
import {Paw} from './paw.js';
export {Zapach} from './zapach.js';
const {cos, sin, PI, max, min, hypot} = Math;

export function brzegBobrow(mapa, wysokosc, odBrzegu) {
  const o = mapa.obiekty.find(o => o.typ === 'klody_bobrow'); if (o) return {x: o.x, y: o.y, kat: (o.kat || 0) * PI / 180}; const p = gdzie(mapa, {droga: 'sciezka_brzegiem', u: .944}); if (!p) return null; const J = mapa.jezioro ?? -6.8, f = odBrzegu || ((x, y) => wysokosc(x, y) - J); let k = 0, n = 1e9; for (let i = 0; i < 24; i++) { const a = i * PI / 12, v = f(p.x + cos(a) * 4, p.y + sin(a) * 4); if (v < n) { n = v; k = a; } } return {x: p.x + cos(k) * 2.9, y: p.y + sin(k) * 2.9, kat: k};
}
const PUSTY = () => ({etap: null, krok: 0, kolory: [], nagrody: [], zar: .6, film: false, ogien: {cypel: 1, drugi: 0}, latarnie: 0, garnek: false, wiadra: null, paw: null});
export function createOpowiescSwiat({mapa, wysokosc, scena, odBrzegu, piec} = {}) {
  const O = {bledy: [], naZdarzenie: null, kolizje: [], lampy: [], stan: PUSTY(), wl: false, zasieg: 1, skala: 1}, zdarz = e => { try { O.naZdarzenie?.(e); } catch (e) { blad('zdarzenie', e); } }, blad = (co, e) => { if (O.bledy.length < 12) O.bledy.push(`opowiesc/${co}: ${e.message}`); console.warn('opowiesc/' + co, e); };
  const sw = new Swiatla(scena), W = {mapa, wysokosc, scena, sw, zdarz, jezioro: mapa.jezioro ?? -6.8}, C = O.czesci = {}, gracz = {x: 0, y: 0, z: 0, v: 0, siodlo: null, grupa: null, mysz: true}, k = new T.Vector3(); let zniszczony = false;
  const zrob = (n, f) => { try { C[n] = f(); } catch (e) { blad(n, e); } }, kazda = (n, f) => { const c = C[n]; if (!c) return; try { f(c); } catch (e) { blad(n, e); C[n] = null; try { c.zwolnij?.(); } catch {  } } };
  zrob('bobry', () => { const p = brzegBobrow(mapa, wysokosc, odBrzegu); return p ? new Bobry({...W, p}) : null; }); zrob('garnek', () => new Garnek(W)); zrob('latarnie', () => new Latarnie(W)); zrob('ognie', () => new Ogniska(W)); zrob('wiadra', () => new Wiadra(W)); zrob('paw', () => new Paw(W));
  if (C.bobry) O.kolizje.push(...C.bobry.kolizje); if (C.latarnie) O.lampy.push(...C.latarnie.lampy); if (C.garnek) O.lampy.push(C.garnek.lampa);
  
  const miejscePawia = n => { if (n.co === 'paw_na_kuzni') return {x: n.x ?? 146, y: n.y ?? 199, z: 7.68, kat: 2.2 + PI, sk: 1.35}; const p = typeof piec === 'function' ? piec() : piec; if (p?.p) { const a = p.kat * PI / 180; return {x: p.p[0] + cos(a) * 1.8 + sin(a) * .28, y: p.p[1] + sin(a) * 1.8 - cos(a) * .28, z: p.paszcza[2] + 1.82, kat: a + PI + .45, sufit: .98, sk: .8, czuwa: true}; } return n.x == null ? null : {x: n.x, y: n.y, z: wysokosc(n.x, n.y) + 2.92, kat: 2.2, sk: 1}; };
  const paw = (n, leci) => kazda('paw', c => c.ustaw(n && miejscePawia(n), leci));
  /** Czesciowy stan: {etap, krok, kolory, nagrody: [{co, x, y}] | ['co'], zar 0-1, ogien: {cypel, drugi} 0-1, latarnie: ile, garnek, wiadra: 'stoja' | 'rytm' | null, film, odRazu}. Pola pominiete zostaja, jak byly. */
  O.ustaw = (s = {}) => {
    const Q = O.stan, L = s.nagrody?.map(n => typeof n === 'string' ? {co: n} : n), ma = n => Q.nagrody.some(q => q.co === n); for (const n in s) if (n in Q && n !== 'nagrody' && n !== 'ogien') Q[n] = s[n]; if (s.ogien) Object.assign(Q.ogien, s.ogien); O.wl = true;
    if (L) { const byly = Q.nagrody; Q.nagrody = L; const p = L.filter(n => n.co.startsWith('paw')).pop(), b = byly.filter(n => n.co.startsWith('paw')).pop(); if (p?.co !== b?.co) paw(p, !s.odRazu); if (ma('latarnie')) kazda('latarnie', c => c.zapal(99, !!s.odRazu)); else if (s.odRazu) kazda('latarnie', c => c.zgas()); Q.garnek = ma('garnek_na_siodle') && !ma('piec_plonie') && !ma('ognisko_plonie'); if (ma('gwizdek')) Q.ogien.drugi = 1; }
    if (s.latarnie) kazda('latarnie', c => c.zapal(s.latarnie)); kazda('garnek', c => { c.wl = Q.garnek; if (s.zar != null) c.ustaw(Q.zar); }); kazda('ognie', c => { for (const n in Q.ogien) c.ustaw(n, Q.ogien[n], s.odRazu); }); if ('wiadra' in s) kazda('wiadra', c => c.ustaw(Q.wiadra));
    kazda('bobry', c => { c.trzyma = Q.etap === 'drewno' && !Q.kolory.includes('drewno'); });
  };
  O.pusto = () => { const drugi = O.stan.ogien.drugi; Object.assign(O.stan, PUSTY()); sw.gasCzastki(); O.ustaw({nagrody: [], ogien: {cypel: 1, drugi}, wiadra: null, odRazu: true}); };
  
  O.zdarzenie = (typ, d = {}) => {
    const Q = O.stan; if (typ === 'stan') O.ustaw({etap: d.etap ?? null, krok: d.krok ?? 0, kolory: d.kolory || [], nagrody: d.nagrody || [], ogien: ogniki(d), wiadra: null, odRazu: true});
    else if (typ === 'etap') O.ustaw({etap: d.id, krok: 0, wiadra: d.id === 'wiadra' ? 'stoja' : null}); else if (typ === 'kolor') { if (!Q.kolory.includes(d.id)) O.ustaw({kolory: [...Q.kolory, d.id]}); if (d.id === 'drewno') kazda('bobry', c => c.nur()); if (d.id === 'woda') O.ustaw({wiadra: null}); }
    else if (typ === 'nagroda') { if (!Q.nagrody.some(n => n.co === d.co)) O.ustaw({nagrody: [...Q.nagrody, d]}); } else if (typ === 'zar') O.ustaw({zar: d.v}); else if (typ === 'zarDowieziony') kazda('garnek', c => { c.wybuch = .8; }); else if (typ === 'latarnie') O.ustaw({latarnie: d.ile || 99});
    else if (typ === 'ogien') { if (d.daleki) O.ustaw({ogien: {[d.co === 'drugi' ? 'drugi' : 'cypel']: d.moc}}); } else if (typ === 'scenka') { O.ustaw({film: true}); if (d.id === 'final') { const n = Q.nagrody.find(n => n.co === 'paw_na_piecu'); if (n) paw(n, true); } } else if (typ === 'scenka_koniec') O.ustaw({film: false, ogien: O.nr === 3 ? ogniki(d) : {cypel: 1}});
    else if (typ === 'rytm') { if (d.def?.skorka === 'wiadra' || Q.wiadra) O.ustaw({wiadra: d.stan === 'start' && d.def?.skorka === 'wiadra' ? 'rytm' : d.zaliczone ? 'rytm' : 'stoja'}); } else if (typ === 'uderzenie') { if (d.skorka === 'wiadra') kazda('wiadra', c => c.podaj(d.takt, d.trafione)); }
    else if (typ === 'kwestia') { if (d.co === 'klepie') kazda('bobry', c => c.klep(2)); }
  };
  
  const ogniki = d => { if (O.nr !== 3) return {cypel: 1, drugi: 0}; const L = d.swiat?.ogien || []; return {cypel: L.find(o => o.m === 'osada')?.moc ?? 1, drugi: L.find(o => o.y > 350)?.moc ?? 0}; };
  O.podlacz = F => { O.nr = F.opowiesc; for (const n of ['stan', 'etap', 'kolor', 'nagroda', 'zar', 'zarDowieziony', 'latarnie', 'ogien', 'scenka', 'scenka_koniec', 'rytm', 'uderzenie', 'kwestia']) F.na(n, d => { try { O.zdarzenie(n, d); } catch (e) { blad(n, e); } }); if ('swiatla' in F) F.swiatla = false; return O; };
  O.kadr = (co, u) => { let q = null; if (co === 'wiadra') kazda('wiadra', c => { q = c.kadr(u); }); else kazda('bobry', c => { q = c.kadr(co, u); }); return q; };
  
  O.ustawJakosc = v => { O.skala = v; if (C.bobry) C.bobry.zasieg = max(.55, v); };
  
  O.cienie = L => { for (const n in C) { const m = C[n]?.L?.g; if (m?.visible) L.push(m); } if (C.bobry?.k?.visible) L.push(C.bobry.k); return L; };
  O.update = (dt, g, kam) => {
    if (zniszczony || !kam) return; kam.getWorldPosition(k); const w = S.U.uOkna.value, noc = min(1, max(w.r, w.g, w.b)); let q = null; if (g) { Object.assign(gracz, g); q = gracz; } sw.od(kam);
    kazda('ognie', c => c.klatka(dt, k, noc)); kazda('latarnie', c => c.klatka(dt, k, q, noc)); kazda('bobry', c => c.klatka(dt, k, q, noc)); kazda('wiadra', c => c.klatka(dt, k, q, noc)); kazda('paw', c => c.klatka(dt, k, q, noc)); kazda('garnek', c => c.klatka(dt, k, O.stan.film ? null : q, noc)); sw.ruch(dt); sw.koniec();
  };
  
  O.przygotuj = async (r, kam) => {
    const oddech = () => new Promise(f => setTimeout(f, 30)); for (const n of ['bobry', 'garnek', 'wiadra', 'paw']) { await oddech(); if (zniszczony) return; kazda(n, c => { c.zbuduj(); const m = c.L?.g; if (m) m.visible = false; if (c.k) c.k.visible = false; }); }
    try { if (!r?.compileAsync) return; const m = C.bobry?.L || C.paw?.L; for (const q of [m?.g, sw.m]) if (q && !zniszczony) { const v = q.visible; q.visible = true; const p = r.compileAsync(q, kam, scena); q.visible = v; await Promise.race([p, new Promise(f => setTimeout(f, 4000))]); } } catch (e) { blad('shadery', e); }
  };
  O.zniszcz = () => { if (zniszczony) return; zniszczony = true; for (const n in C) try { C[n]?.zwolnij?.(); } catch (e) { blad(n, e); } for (const l of O.lampy) { l.r = 0; l.moc = 0; } sw.zniszcz(); zwolnijMaterial(); };
  return O;
}
export default createOpowiescSwiat;
