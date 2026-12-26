 
 
 
import * as T from '../../lib/three.module.js';
import * as S from '../styl.js';
import {OX, OY} from '../kit.js';
import {Zbior, max, min, hypot, gl} from '../miejsca/baza.js';
import {naPlan, zPlanu, podloga, woda as lustro, kolizje, BASEN, MISA, ZT, ZW, PIEC} from './uklad.js';
import taras from './taras.js';
import skarpa from './skarpa.js';
import {kolizjeSkarpy} from './skarpa_uklad.js';
import {sprzety} from './sprzety.js';
import {szklarnia, grzadki} from './szklarnia.js';
import {Karty, Lico} from './karty.js';
import {woda, szklo, powietrze, UO, ZRASZACZ} from './woda.js';
export {podloga, lustro as woda, naPlan, zPlanu};
export const NAZWA = 'Ogród z basenem', SRODEK = naPlan(5.5, 4.2);
const SL = new Set(), OGIEN = naPlan(MISA.u, MISA.v);
export const naZdarzenie = f => { SL.add(f); return () => SL.delete(f); };
export const zdarzenie = (co, dzwiek, x, y, sila = 1) => { for (const f of SL) f({co, dzwiek, x, y, sila}); };
 
export const ZRODLA = [
  {id: 'ogrod_basen', chce: 'woda_o_krawedz', co: 'fale', x: SRODEK[0], y: SRODEK[1], zasieg: 14, g: .22},
  {id: 'ogrod_zraszacz', chce: 'zraszacz', co: 'strumien', x: ZRASZACZ[0], y: ZRASZACZ[1], zasieg: 16, g: .2, pora: 'dzien'},
  {id: 'ogrod_pszczoly', chce: 'pszczoly', co: 'pszczola', x: 126, y: 199, zasieg: 11, g: .5, co_ile: 5, pora: 'dzien'},
  {id: 'ogrod_ogien', chce: 'ogien', co: 'ogien', x: OGIEN[0], y: OGIEN[1], zasieg: 12, g: .5}];
let nrF = 0, tP = 99, reczna = null;
 
export function fala(x, y, sila = 1) { const [u, v] = zPlanu(x, y); UO.uFaleO.value[nrF++ % 4].set(u, v, 0, sila); }
 
export function plusk(x, y, sila = 1, z = ZW) { if (z === ZW) fala(x, y, 1.2 * sila); UO.uPluskO.value.set(x - OX, z, OY - y); tP = 0; zdarzenie('plusk', 'chlup_basen', x, y, sila); }
 
export const ustawPore = p => { reczna = p; };

export default function ogrodDomu(H) {
  const X = {lico: new Lico(), dom: new Karty('ogrod_liscie_taras', 34), szk: new Karty('ogrod_liscie_szklarni', 46), war: new Karty('ogrod_liscie_warzyw', 32), tru: new Karty('ogrod_liscie_truskawek', 24), mal: new Karty('ogrod_liscie_malin', 34)}, Z = [taras(H, X), sprzety(H, X), szklarnia(H, X), grzadki(H, X), skarpa(H, X)], Sc = Z[1].sciezka, KA = [X.dom, X.szk, X.war, X.tru, X.mal], L = [X.lico.siatka(), ...KA.map(q => q.siatka())], W = woda(), G = szklo(), P = powietrze(H), kol = new Zbior('ogrod_kolizje'); kol.kolizje = [...kolizje(), ...kolizjeSkarpy()];
  Z[1].ogien(...OGIEN, ZT + .3, .62); Z[1].dym(PIEC.x - .2, PIEC.y + .3, 2.5, .28, {wys: 3.2, ile: 5, siny: .3});
  const k = new T.Vector3(), [sx, sy] = SRODEK; let t = 0, tf = 2, bylW = false, licz = 0;
  return {siatki: [...Z, ...Z[1].reszta, ...L, Sc, kol, W, G, P], aktualizuj(dt, kamera, gracz) {
    t += dt; kamera.getWorldPosition(k); const X = k.x + OX, Y = OY - k.z, d = hypot(X - sx, Y - sy), dz = hypot(X - 121, Y - 204); if (licz++ % 10 === 0) { W.visible = d < 130; G.visible = dz < 110; P.visible = dz < 62; L[0].visible = d < 170; for (const q of KA) q.widac(k); }
    if (dz > 130) return; const n = S.U.uOkna.value, sl = S.U.uSlonce.value, noc = reczna?.noc ?? gl(max(n.r, n.g, n.b) * 1.3), dzien = reczna?.dzien ?? gl((sl.y - .1) / .12) * (1 - noc), para = reczna?.para ?? (sl.x > .2 && sl.y < .48 ? 1 : .12) * (1 - noc * .4);
    tP += dt; UO.uOgrod.value.set(para, dzien, noc, min(tP, 9)); for (const f of UO.uFaleO.value) f.z += dt; if (d > 40) return;
    tf -= dt; if (tf < 0) { tf = 2.4 + (t * 7.3 % 1) * 3; fala(...naPlan(BASEN.u0 + 1 + (t * 3.7 % 1) * 5.5, BASEN.v0 + .6 + (t * 5.1 % 1) * 2), .22); }  
    if (gracz) { const x = gracz.x + OX, y = OY - gracz.z, w = lustro(x, y) > gracz.y + .05; if (w && !bylW) plusk(x, y, .6); else if (w && tf % .55 < dt) fala(x, y, .5); bylW = w; }
  }};
}
