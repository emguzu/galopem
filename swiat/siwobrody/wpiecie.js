 
 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {siwobrody} from './index.js';
import {stworzGwiazdki} from './gwiazdki.js';
import {AKCJE} from './teksty.js';
import {stworzRek} from './rek.js';

export async function wepnijSiwobrodego(gra, {dz = () => gra.dzwiek, lekko = false, stopien = 0} = {}) {
  if (stopien > 1 || gra.siwobrody) return gra.siwobrody || null;  
  const S = siwobrody(gra, {dz, lekko}); gra.siwobrody = S; let bad = 0;
  S.gw = stworzGwiazdki(gra.scena, 14);
  S.dodaj({tik(dt) { const a = gra.J.a; S.gw.krok(dt, a.x - OX, OY - a.y) && S.gw.mig(dt); }, przygotuj: (r, kam) => S.gw.rozgrzej(r, kam, gra.scena), zwolnij() { S.gw.zniszcz(); }});
   
  let Rk = null, rkT = 9; const rkG = new T.Group(); rkG.name = 'siwobrody_rekwizyty'; S.rekMiejsca = [];
  S.rek = () => { if (!Rk) { Rk = stworzRek({kontur: !lekko}); rkG.add(Rk.siatka); Rk.siatka.visible = false; gra.scena.add(rkG); } return Rk; };
  S.w3 = (x, y, z = 0) => new T.Vector3(x - OX, z, OY - y);
  S.teren = (x, y) => gra.sw.grunt(x, y);
  S.dodaj({tik(dt) { if (!Rk) return; rkT += dt; if (rkT < .4) return; rkT = 0; const a = gra.J.a, px = a.x - OX, pz = OY - a.y; Rk.siatka.visible = S.rekMiejsca.some(q => Math.hypot(q.x - px, q.z - pz) < (q.r || 130)); }, zwolnij() { rkG.removeFromParent(); Rk?.zniszcz(); }, przygotuj: async (r, kam) => { if (!Rk) return; const N = ['butelka', 'kopczyk', 'skrzynia', 'kapelusz'], v = Rk.siatka.visible, vp = r.getViewport(new T.Vector4()), sk = N.map(n => Rk.K[n].scale.x); try { Rk.siatka.visible = true; for (const n of N) Rk.K[n].scale.setScalar(1); if (r.compileAsync) await r.compileAsync(gra.scena, kam); r.setViewport(0, 0, 2, 2); r.render(gra.scena, kam); } finally { r.setViewport(vp); Rk.siatka.visible = v; N.forEach((n, i) => Rk.K[n].scale.setScalar(sk[i])); } }});
   
  let K = null; const kam = gra.kam, op = gra.op;
  S.kadr = (oko, cel, {fov = 0, tau = 3} = {}) => { if (!K) { K = {p: oko.clone(), l: cel.clone(), fov0: kam.fov, ciecie: true}; gra.obcaKamera = true; gra.bezKonia = true; document.body.classList.add('sbScena'); gra.nowyCien?.(); } K.oko = oko; K.cel = cel; K.fov = fov || K.fov0; K.tau = tau; };
  S.kadrKoniec = () => { if (!K) return; kam.fov = K.fov0; kam.updateProjectionMatrix(); K = null; gra.obcaKamera = false; gra.bezKonia = false; document.body.classList.remove('sbScena'); gra.kamera?.skocz?.(gra.J.a); gra.nowyCien?.(); };
  S.maKadr = () => !!K;
  if (op?.klatka && !op.siwobrody) { op.siwobrody = true; const k0 = op.klatka; op.klatka = function (...a) { const w = k0.apply(this, a); if (K) gra.obcaKamera = true; return w; }; }  
  S.dodaj({tik(dt) { if (!K || !K.oko) return; const k = K.ciecie ? 1 : 1 - Math.exp(-dt * K.tau); K.ciecie = false; K.p.lerp(K.oko, k); K.l.lerp(K.cel, Math.min(1, k * 1.5)); kam.position.copy(K.p); kam.up.set(0, 1, 0); kam.lookAt(K.l); if (Math.abs(kam.fov - K.fov) > .04) { kam.fov += (K.fov - kam.fov) * (K.ciecie ? 1 : 1 - Math.exp(-dt * 3)); kam.updateProjectionMatrix(); } kam.updateMatrixWorld(); gra.obcaKamera = true; }});
   
  const gwK = stworzGwiazdki(gra.scena, 2, {przezLiscie: true}); let gk = null; S.dodaj({przygotuj: (r, kam) => gwK.rozgrzej(r, kam, gra.scena), zwolnij() { gwK.zniszcz(); }, tik(dt) { const a = gra.J.a; gwK.krok(dt, a.x - OX, OY - a.y) && gwK.mig(dt); const K = gra.krasnale, o = K && !S.ma('krasnal') && !K.scenka ? K.dev.P() : null; if (!o && !gk?.jest) return; gk ||= gwK.dodaj(0, -500, 0, {ile: 2}); if (o && o.od > .5) { const q = S.w3(o.x, o.y, o.z + .95); gk.przesun([q.x, q.y, q.z]); } else if (gk.jest) gk.przesun(null); }});
   
  S.zaladowane = (async () => { for (const n of ['butelka', 'zaglowiec', 'crossowcy', 'skarb', 'ognisko', 'pauza']) { try { const m = await import(`./${n}.js`); await m.wepnij?.(gra, S, {lekko, dz}); } catch (e) { if (!/Failed to fetch|Cannot find|404|Failed to resolve/i.test(e.message)) { console.warn('siwobrody ' + n, e); gra.bledy?.push('siwobrody ' + n + ': ' + e.message); } } } await S.przygotuj(gra.r, gra.kam); return true; })();
  const stary = gra.zywy || {akcje: () => [], akcja: () => false, update() {}, siedzi: null};
  gra.zywy = Object.create(stary, {
    akcje: {value: (tryb, zajete = 0) => { let L = []; try { L = S.akcje(tryb); } catch (e) { if (!bad++) console.warn('siwobrody', e); } return [...L, ...stary.akcje(tryb, zajete + L.length)]; }, configurable: true},
    akcja: {value: (a, ok) => { try { if (ok) { const w = S.akcje(gra.J.tryb).find(q => q[3]); if (w) return S.akcja(w[0]) || true; } if (typeof a === 'string' && /^sb_/.test(a)) return S.akcja(a); } catch (e) { if (!bad++) console.warn('siwobrody', e); } return stary.akcja(a, ok); }, configurable: true},
    update: {value: (dt, ...r) => { stary.update?.(dt, ...r); try { S.tik(dt); } catch (e) { if (!bad++) { console.warn('siwobrody', e); gra.bledy?.push('siwobrody: ' + e.message); } } }, configurable: true}});
  return S;
}
export {AKCJE};
