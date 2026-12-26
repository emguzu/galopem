 
 
import {M} from '../mapa.js';
import {ID, KLUCZ, MAPA, AKCJE} from './teksty.js';
import {pokazMape, pokazList, jestOkno} from './karta.js';
import {Dymki} from '../../fabula/dymki.js';
export {ID};
 
export const SZCZYT = {x: -252.6, y: 129.4};
const PUSTY = () => ({k: {butelka: 0, krasnal: 0, syrena: 0, crossowcy: 0}, skarb: 0, kalosze: 0, kop: 0, kapelusz: 0, ognisko: 0, kto: 0});

export function siwobrody(gra, {dz = () => gra.dzwiek, lekko = false} = {}) {
  let zap = PUSTY(); try { const q = JSON.parse(localStorage.getItem(KLUCZ) || 'null'); if (q && typeof q === 'object') zap = {...PUSTY(), ...q, k: {...PUSTY().k, ...(q.k || {})}}; } catch {   }
  const zapisz = () => { try { localStorage.setItem(KLUCZ, JSON.stringify(zap)); } catch {   } };
  const zalegle = [], moduly = [], zdarzenia = {}; let okno = null, bez = 0, dymki = null;
  const maTab = () => ID.map(i => zap.k[i] ? 1 : 0), ile = () => maTab().reduce((a, b) => a + b, 0);
  const d = (n, o) => { try { dz()?.graj?.(n, o); } catch {   } };
  const fab = () => gra.op?.wl ? gra.op.F : null;
   
  const wolne = () => gra.stan === 'jazda' && !gra.Z && !gra.zajeta && !gra.dom?.wl && !gra.op?.zajeta && !gra.op?.film && !gra.op?.rytmem && !gra.op?.F?.rytm && !gra.zero?.zajeta && !gra.kreator?.wl && !gra.J.przej && !gra.syrena?.siedzi && !gra.zywy?.siedzi && !gra.zabawy?.trwa && !gra.zajecia?.trwa && !gra.hub?.trwa && !gra.krasnale?.scenka && !document.body.classList.contains('wWyborze'), moze = () => wolne() && !S.scena && !okno && !jestOkno();
   
  const mow = (tekst, kto = 'narrator', mina = 'spokoj') => { const F = fab()?.dymki, k = {kto, tekst, mina, strona: 'brak'}; if (F) { if (F.gora.childElementCount || F.kolejka?.length || F.dlg || F.film) return false; F.okrzyk(k); return true; } dymki ||= new Dymki(document.body, {}); dymki.gora.replaceChildren(); dymki.okrzyk(k); return true; };
  const mapa = (o = {}) => { const ma = maTab(), n = ma.filter(Boolean).length; if (!n) return null; gra.st?.puscWszystko?.(); okno = pokazMape(gra, M, ma, {nowy: -1, krzyz: n === 4 ? SZCZYT : null, ...o, dalej: () => { okno = null; o.dalej?.(); }}); return okno; };
  const lista = (linie, o = {}) => { gra.st?.puscWszystko?.(); okno = pokazList(linie, {...o, dalej: () => { okno = null; o.dalej?.(); }}); return okno; };
  const pokazNowy = i => { const ma = maTab(), n = ma.filter(Boolean).length; d('karta'); okno = pokazMape(gra, M, ma, {nowy: i, krzyz: n === 4 ? SZCZYT : null, nad: n === 4 ? MAPA.pelna : MAPA.nad, dalej: () => { okno = null; if (n === 4) d('sukces', {sila: .6}); S.zdarz('po_karcie', ID[i]); }}); setTimeout(() => d('czysto'), 800); };
  const S = {
    ID, M, mow, lista, mapa, moze, d, fab, scena: null, dym: () => fab()?.dymki || (dymki ||= new Dymki(document.body, {})),
    ma: id => !!zap.k[id], ile, calosc: () => ile() === 4, get skarb() { return !!zap.skarb; }, get zap() { return zap; },
     
    daj(id, {} = {}) { const i = ID.indexOf(id); if (i < 0 || zap.k[id]) return false; zap.k[id] = 1; zapisz(); S.zdarz('daj', id); zalegle.push(i); return true; },
    pokazZalegle() { if (!zalegle.length || okno || jestOkno()) return false; const i = zalegle.pop(); zalegle.length = 0; pokazNowy(i); return true; },  
    ustaw(klucz, wart) { zap[klucz] = wart; zapisz(); },
    get(klucz) { return zap[klucz]; },
    na(zd, f) { (zdarzenia[zd] ||= []).push(f); }, zdarz(zd, ...a) { for (const f of zdarzenia[zd] || []) try { f(...a); } catch (e) { console.warn('siwobrody', zd, e); gra.bledy?.push('siwobrody: ' + e.message); } },
    dodaj(m) { moduly.push(m); return m; },
     
    akcje(tryb) { if (!moze()) return []; const L = []; for (const m of moduly) { const a = m.akcje?.(tryb); if (a) L.push(...a); } return L; },
    akcja(id) { if (!/^sb_/.test(id)) return false; for (const m of moduly) if (m.akcja?.(id)) return true; return true; },
    tik(dt) {
      if (gra.stan === 'pauza') return; dt = Math.min(dt, .25); if (zalegle.length && wolne() && !okno && !jestOkno() && !S.scena) { if ((bez += dt) > 1.2) { bez = 0; S.pokazZalegle(); } } else bez = 0;
      for (const m of moduly) m.tik?.(dt);
    },
     
    dev: {zapomnij() { zap = PUSTY(); zapisz(); }, pusty: PUSTY, zapis: () => zap, mapa, lista, zalegle: () => zalegle.slice(), okno: () => okno, moduly: () => moduly},
    async przygotuj(r, kam) { for (const m of moduly) await m.przygotuj?.(r, kam); },
    zwolnij() { for (const m of moduly) m.zwolnij?.(); }};
  return S;
}
export {AKCJE};
