 
 
import {krasnale} from './index.js';
import {ID, KARTA} from './teksty.js';

export async function wepnijKrasnale(gra, {dz = () => gra.dzwiek, lekko = false, stopien = 0} = {}) {
  if (stopien > 1 || gra.krasnale) return gra.krasnale || null;  
  const K = krasnale(gra, {dz, lekko}); gra.krasnale = K; let bad = 0, ost = 0;
   
  const album = (od = false) => { const F = gra.op?.F; if (!K.zlapane || !F?.stan?.osada || !F.dane?.osada?.karty) return false; const L = F.dane.osada.karty; if (!L.some(k => k.id === ID)) L.push({dzial: 'skarby', ...KARTA}); if (!F.stan.osada[ID]) { F.stan.osada[ID] = 1; F.zapis?.zapisz?.(); } return true; };
  K.ctx.naZlapanie = () => { album(true); };
  const op = gra.op; if (op?.klatka && !op.krasnale) { op.krasnale = true; const k0 = op.klatka; op.klatka = function (...a) { const w = k0.apply(this, a); if (K.scenka && K.blokuje) gra.obcaKamera = true; return w; }; }  
  const stary = gra.zywy || {akcje: () => [], akcja: () => false, update() {}, siedzi: null};
  gra.zywy = Object.create(stary, {update: {value: (dt, ...r) => { stary.update?.(dt, ...r); try { K.tik(dt); if ((ost -= dt) < 0) { ost = 1.5; album(); } } catch (e) { if (!bad++) { console.warn('krasnale', e); gra.bledy?.push('krasnale: ' + e.message); } try { if (K.scenka) K.dev.zakoncz?.(); } catch {   } } }, configurable: true}});
  await K.przygotuj(gra.r, gra.kam); return K;
}
