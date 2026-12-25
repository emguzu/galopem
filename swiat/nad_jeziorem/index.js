


import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
import {RAD, max, min, hypot, sin, cos, atan2} from '../miejsca/baza.js';
import {Ruch} from '../maszyny/ruch.js';
import {M} from '../mapa.js';
import {trawnik, SIEDZISKA, RZECZY, OGN} from './brzeg.js';
import {pomost, cumy, osPomostu, naPomoscie} from './pomost.js';
import {lodz, PUNKTY} from './lodz.js';
import {rowerWodny, zaglowka} from './lodzie.js';
import {kladka, houseboat, tasma, odbicieDomu, DOM, KLADKA, naPokladzie} from './houseboat.js';
import {ogniskoWkopane, paraBalii, SIEDZISKA_WK, WK} from './ognisko_houseboat.js';
import {odbicie} from './odbicie.js';
import {trzciny} from './trzciny.js';
import {Szklo} from './szklo.js';
import {ognie} from './ognie.js';
export {SIEDZISKA, SIEDZISKA_WK, RZECZY, PUNKTY, DOM, KLADKA, WK, OGN, naPokladzie, naPomoscie};
/** ciagle dzwieki tego miejsca, juz na nazwach istniejacych w gra/dzwiek (petle: fale, trzciny, strumien; probki: kaluza, skora, plusk). kiedy: 'dzien' | brak = zawsze */
export const DZWIEKI = [{id: 'nj_burta', co: 'kaluza', x: 248.6, y: 25, zasieg: 9, g: .34, co_ile: 2.6, r: 2}, {id: 'nj_lina', co: 'skora', x: 249, y: 27, zasieg: 7, g: .3, co_ile: 6.5}, {id: 'nj_hustawka', co: 'skora', x: 208.5, y: 64, zasieg: 8, g: .3, co_ile: 3.4}, {id: 'nj_trzciny', co: 'trzciny', x: 247.5, y: 41, zasieg: 10, g: .5},
  {id: 'hb_trzciny', co: 'trzciny', x: 26, y: 179.5, zasieg: 10, g: .5}, {id: 'hb_woda', co: 'kaluza', x: 6, y: 178, zasieg: 10, g: .32, co_ile: 3, r: 4}, {id: 'hb_lina', co: 'skora', x: 7.5, y: 181, zasieg: 7, g: .26, co_ile: 8}, {id: 'hb_ryba', co: 'plusk', x: 14, y: 172, zasieg: 14, g: .22, co_ile: 24, r: 6}, {id: 'hb_balia', co: 'strumien', x: WK.balia[0], y: WK.balia[1], zasieg: 4, g: .4}];

let DZ = null, zrodla = null; export const podlaczDzwiek = f => { DZ = f; zrodla = null; };
function glosy(l) { const d = DZ?.(); if (!d?.zrodlo) return; if (zrodla?.d !== d) { zrodla = {d}; for (const {id, ...q} of DZWIEKI) zrodla[id] = d.zrodlo(id, {...q}); } const b = zrodla.nj_burta; if (b) { b.x = l.x; b.y = l.y; } }
/** ustawOgien('houseboat' | 'ognisko', moc 0-1.4 | null): plomien, zar, dym i swiatlo razem; null = znow samo (swobodna jazda: plonie, w opowiesci: jak kaze opowiesc.js). Oddaje false, gdy takiego ognia nie ma. */
export const ustawOgien = (id, moc) => ST?.ogn.ustaw(id, moc) || false, mocOgnia = id => ST?.ogn.moc(id) ?? null;

export function postoj() { const O = osPomostu(), c = cos(O.kat * RAD), s = sin(O.kat * RAD), w = [s, -c]; return {x: O.b[0] + c * 1.72 + w[0] * 2.05, y: O.b[1] + s * 1.72 + w[1] * 2.05, kat: atan2(w[1], w[0]) / RAD}; }
let ST = null, SKALA = 1; export const LODZ = () => ST?.lodka || null, hustaj = (s = 1.6) => { if (ST?.gniazdo) ST.gniazdo.sila = s; }, ustawJakosc = k => { SKALA = k; };

export default function (H) {
  const R = new Ruch(), SZ = new Szklo('siatka_trampoliny'), W = trawnik(H, R, SZ), wk = M.miejsca.some(m => m.id === 'ognisko_houseboat'), P = pomost(H), c = postoj(), lodka = lodz(R).ustaw(c.x, c.y, c.kat), inne = [rowerWodny(R), zaglowka(R)]; cumy(P[0], lodka); for (const u of [-2.4, -.8, .8, 2.3]) { const q = lodka.punkt(u, 0, 0); P[0].kolizje.push({x: q[0], y: q[1], r: 1.2, co: 'lodka'}); }
  const hb = houseboat(), ow = wk ? ogniskoWkopane(H) : null, og = W.find(z => z.nazwa === 'ognisko_nad_jeziorem'), ogn = ognie([{id: 'ognisko', x: OGN.x, y: OGN.y, z: H(OGN.x, OGN.y) + .1, sk: 1.15, r: .5, sr: 12.5}, ...(wk ? [{id: 'houseboat', x: WK.x, y: WK.y, z: H(WK.x, WK.y) + .15, sk: 1.25, r: .6, sr: 16}] : [])], wk ? paraBalii(H) : []); (og || W[0]).lampy.push(...ogn.lampy);
  const TL = [SZ.mesh(130), lodka.szklo, W.mirabelka?.mesh(190), ow?.klon?.mesh(170), hb[1]].filter(Boolean), tr = trzciny(H); TL.push(...tr.filter(q => q.isMesh)); const srT = TL.map(q => q === lodka.szklo ? null : q.geometry.boundingSphere);
  const [m, cie] = R.zbuduj(), ta = tasma(), od = odbicieDomu(), ol = odbicie({...c, pudlo: [-3.6, 2.95, 1.08, 1.0], zapas: 4.5, moc: .8, nazwa: 'odbicie_lodki', rysuj(g, w, h, sw) { if (sw) return; g.fillStyle = '#84182c'; g.fillRect(0, h * .12, w, h * .88); g.fillStyle = '#f1efe8'; g.fillRect(0, 0, w, h * .16); g.beginPath(); g.moveTo(w * .27, h); g.lineTo(w * .36, h * .7); g.lineTo(w * .8, h * .55); g.lineTo(w, h * .3); g.lineTo(w, h); g.fill(); }});
  ST = {R, lodka, inne, ogn, gniazdo: W.gniazdo, S: [m, cie, ta, od.m, ol.m]}; const kam = new T.Vector3(), fr = new T.Frustum(), pm = new T.Matrix4(); let zal = 0, licz = 28;
  const aktualizuj = (dt, kamera) => {
    kamera.getWorldPosition(kam); const x = kam.x + OX, y = OY - kam.z, dj = hypot(x - 238, y - 34), dh = hypot(x - 6, y - 180), noc = S.U.uOkna.value, n = min(1, max(noc.r, noc.g, noc.b) * 1.1); ta.visible = dh < 200; od.m.visible = dh < 120; ol.m.visible = hypot(x - lodka.x, y - lodka.y) < 90 * SKALA; ta.noc(n); od.noc(n); zal += min(dt, .1); ogn.aktualizuj(dt, x, y); if ((licz = (licz + 1) % 30) === 0) glosy(lodka);
    TL.forEach((q, i) => { const s = srT[i], d = s ? kam.distanceTo(s.center) - s.radius : hypot(x - lodka.x, y - lodka.y); q.visible = d < q.zasieg * (.4 + .6 * SKALA); });
    if (dj > 330) { m.visible = cie.visible = false; return; } cie.visible = dj < 120; if (dj > 130 && zal < .1) return;
    if (!lodka.kierowana) lodka.update(zal); ol.ustaw(lodka.x, lodka.y, lodka.kat); for (const q of inne) q.update(zal); W.gniazdo.sila += (.5 - W.gniazdo.sila) * min(1, zal * .15); W.gniazdo.update(zal); fr.setFromProjectionMatrix(pm.multiplyMatrices(kamera.projectionMatrix, pm.copy(kamera.matrixWorld).invert())); R.aktualizuj(kam, fr, SKALA); zal = 0;
  };
  return {siatki: [...W, ...P, kladka(H), hb[0], ...tr.filter(q => !q.isMesh), ...(ow ? [ow] : []), ...ogn.siatki, ...TL, ...ST.S], aktualizuj, scena: ST};
}
