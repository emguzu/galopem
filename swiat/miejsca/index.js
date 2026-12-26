 
 
 
 
 
 
import * as T from '../../lib/three.module.js';
import * as S from '../styl.js';
import {wysokosc} from '../budynki/teren.js';
import {Zbior, materialy, Widok, ustawGrunt, spakuj} from './baza.js';
import {plomienie, kleby} from './ogien.js';

export const CZESCI = ['parkur', 'ogrod', 'mosty', '../nad_jeziorem/index', 'motocross', 'owce', 'osada', 'kolekcja', '../budynki/kurnik', '../budynki/ruina_park', 'kuznia', 'studnia', 'przed_dworem', 'diana', 'groby', 'zatoka', 'lasek'];
 
export async function postawMiejsca(scena, {czesci = CZESCI, bledy = [], surowe = false} = {}) {
  ustawGrunt(wysokosc); const G = new T.Group(); G.name = 'miejsca'; const W = {grupa: G, przeszkody: {}, dragi: null, zbiory: [], kolizje: [], lampy: [], czasy: {}, strac: (i, v, g) => W.dragi?.strac(i, v, g), odstaw: t => W.dragi?.odstaw(t ? W.przeszkody[t].flatMap(p => p.dragi) : undefined)}, A = [];
  for (const c of czesci) { const t0 = performance.now(); try { const r = (await import(`./${c}.js`)).default(wysokosc), siatki = Array.isArray(r) ? r : r.siatki; for (const q of siatki) if (q instanceof Zbior) { W.zbiory.push(q); W.kolizje.push(...q.kolizje); } else G.add(q); if (r.dragi) { W.dragi = r.dragi; W.przeszkody = r.przeszkody; } if (r.aktualizuj) A.push(r.aktualizuj); if (r.naczynia) W.naczynia = r.naczynia; if (!surowe) for (const q of siatki) if (q instanceof Zbior) spakuj(q); await new Promise(f => setTimeout(f));   } catch (e) { bledy.push(`miejsca/${c}: ${e.message}`); console.error('miejsca/' + c, e); if (/nad_jeziorem/.test(c)) try { G.add(...[(await import('./ognisko.js')).default(wysokosc)].flat().flatMap(r => r.siatki || r).filter(q => q instanceof Zbior ? (W.zbiory.push(q), W.kolizje.push(...q.kolizje), false) : q?.isObject3D)); } catch {   } } W.czasy[c] = Math.round(performance.now() - t0); }
  const t1 = performance.now(), ognie = [], dymy = []; W.trojkaty = Object.fromEntries(W.zbiory.map(z => [z.nazwa, Object.fromEntries(Object.entries(z.K).map(([k, b]) => [k, b.i.length / 3]))])); for (const z of W.zbiory) { ognie.push(...z.ognie); dymy.push(...z.dymy); W.lampy.push(...z.lampy); } if (surowe) return W;
  const V = W.widok = new Widok(W.zbiory); G.add(V.g); W.zbiory = null; W.wszystko = () => V.wszystko(); W.ustawJakosc = k => { V.skala = k; V.nowe = true; }; W.czasy.laczenie = Math.round(performance.now() - t1);
  if (ognie.length) G.add(W.plomienie = plomienie(ognie)); if (dymy.length) G.add(W.dym = kleby(dymy)); for (const o of ognie) W.lampy.push({p: o.p.clone().setY(o.p.y + .7 * (o.sk || 1)), kolor: '#ff8a34', r: 11 * (o.sk || 1), moc: 1.5, ogien: true});
  const k = new T.Vector3(), zar = materialy().zar; let licz = 0;
   
  W.aktualizuj = (dt, kamera, gracz, {lampy = 3} = {}) => {
    V.aktualizuj(kamera); kamera.getWorldPosition(k); if (licz++ % 6 === 0) {
      if (W.dragi) W.dragi.m.visible = W.dragi.m.geometry.boundingSphere.distanceToPoint(k) < 90 * Math.min(1, .35 + .7 * V.skala);
      const noc = S.U.uOkna.value, m = Math.max(noc.r, noc.g, noc.b); zar.emissiveIntensity = .28 + Math.min(1.1, m * .8); W._noc = m;
      if (lampy) { const c = gracz || k; W._bl = W.lampy.map(l => [l, l.p.distanceTo(c)]).filter(q => q[1] < q[0].r + 26 && (m > .05 || q[0].ogien)).sort((a, b) => a[1] / a[0].r - b[1] / b[0].r).slice(0, lampy); }
    }
    if (lampy) for (let i = 0; i < lampy; i++) { const l = W._bl?.[i]?.[0], t = S.U.uCzas.value; if (l) S.lampa(3 - i, l.p, l.kolor, l.r, l.moc * (l.ogien ? .85 + .16 * Math.sin(t * 9.1) * Math.sin(t * 5.3 + 1) : 1) * Math.max(l.ogien ? .45 : 0, Math.min(1, W._noc * 1.2))); else S.lampa(3 - i); }
    W.dragi?.aktualizuj(dt); for (const f of A) f(dt, kamera, gracz);
  };
  scena?.add(G); return W;
}
export default postawMiejsca;
