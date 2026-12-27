 
 
 
import {OGNISKO} from './teksty.js';
import {wlaczImpreze, OGIEN, BOISKO} from '../zycie/impreza.js';
const {hypot, atan2} = Math, gl = t => (t = t < 0 ? 0 : t > 1 ? 1 : t, t * t * (3 - 2 * t)), STAJE = {x: 227.4, y: 48.9}, KON = {x: 215.2, y: 48.6, kat: .6};
 
const UJECIA = [[225.2, 43.6, 2.9, 224.9, 45.6, 2.5, 223.8, 57, 1.1, 50, 68, 5], [200.6, 45.4, 2.1, 201.8, 44.2, 1.9, BOISKO.x + .6, BOISKO.y + .6, .7, 46, 62, 4.6], [218.6, 49.4, 1.9, 219.6, 48.4, 1.8, 224.4, 54, .8, 48, 64, 5]];
export function wepnij(gra, S) {
  const {J} = gra; let sc = null, nad = 0, imp = null, ogien = null; const STYL = '.sb-zas{position:fixed;inset:0;z-index:2147480001;background:#07050d;opacity:0;transition:opacity .75s;touch-action:manipulation}.sb-zas.on{opacity:1}';
  if (!document.getElementById('sb-zas')) document.head.append(Object.assign(document.createElement('style'), {id: 'sb-zas', textContent: STYL}));
  const R = S.rek(); S.rekMiejsca.push({...(({x, z}) => ({x, z}))(S.w3(BOISKO.x, BOISKO.y)), r: 90});
  const pilka = (x, y, z, o, k) => { const p = S.w3(x, y, z); R.ustaw('pilka', p.x, p.y, p.z, k, 1, 0, -o); }, kop = (x, y) => { if (hypot(J.a.x - x, J.a.y - y) < 22) S.d('stuk', {sila: .3}); };
  function zgas() { try { imp?.wylacz(); } catch (e) { console.warn('siwobrody impreza', e); } imp = null; R.schowaj('pilka'); try { ogien?.ustawOgien?.('ognisko', null); } catch {   } ogien = null; gra.nowyCien?.(); }
  function start() {
    if (sc) return false; const zas = document.createElement('div'); zas.className = 'sb-zas'; document.body.append(zas);
    sc = {t: 0, faza: 0, zas, nr: 0}; S.scena = 'ognisko'; gra.st?.puscWszystko?.(); requestAnimationFrame(() => requestAnimationFrame(() => zas.classList.add('on')));
    zas.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (sc?.faza === 1 && (sc.nr || sc.t > 2)) sc.dalej = true; }); return true;
  }
  async function ustaw() {
    try { ogien = await import('../nad_jeziorem/index.js'); ogien.ustawOgien?.('ognisko', 1.15); } catch {   }
    if (gra.dzien?.wl) { gra.dzien.u = .9; gra.dzien.t = -1; gra.dzien.stop = -1; }  
    J.ustaw(STAJE.x, STAJE.y, atan2(OGIEN.y - STAJE.y, OGIEN.x - STAJE.x), 'pieszo'); J.obok?.ustaw?.(KON.x, KON.y, KON.kat); J.slad = []; J.jakWolny = 'stoi'; gra.kamera?.skocz?.(J.a); if (gra.zycie && !imp) imp = wlaczImpreze(gra.zycie, {pilka, kop});
  }
   
  function kadr(n, q) { const [x, y, h, x2, y2, h2, cx, cy, ch, f, fp] = UJECIA[n], u = gl(q), X = x + (x2 - x) * u, Y = y + (y2 - y) * u, pion = innerHeight > innerWidth; if (sc.kadrNr !== n) { S.kadrKoniec(); sc.kadrNr = n; } S.kadr(S.w3(X, Y, S.teren(X, Y) + h + (h2 - h) * u), S.w3(cx, cy, S.teren(cx, cy) + ch), {fov: pion ? fp : f, tau: 6}); }
  function koniec() {
    S.kadrKoniec(); gra.kamera?.skocz?.(J.a); gra.nowyCien?.(); S.zdarz('ognisko_koniec');
  }
  S.na('po_liscie', () => { if (!S.get('ognisko')) nad = 1.4; });
  S.dev.ognisko = () => start();
  S.dodaj({
    id: 'ognisko', dev: {sc: () => sc, imp: () => imp, zgas, STAJE}, zwolnij: zgas,
    tik(dt) {
      if (imp && !sc && (hypot(J.a.x - OGIEN.x, J.a.y - OGIEN.y) > 115 || gra.op?.film || gra.Z)) zgas();  
      if (nad > 0 && !sc) { if (S.moze() && (nad -= dt) <= 0) { S.ustaw('ognisko', 1); start(); nad = 0; } return; } if (!sc) return;
      sc.t += dt; const t = sc.t;
      if (sc.faza === 0 && t > .85) { sc.faza = .4; ustaw().catch(e => { gra.bledy?.push('siwobrody ognisko: ' + e.message); console.warn('siwobrody ognisko', e); }).finally(() => { if (sc) { sc.faza = .5; sc.t = 0; } }); return; }
      if (sc.faza === .5) { kadr(Math.min(2, Math.floor(t / .5)), 0); if (t > 1.6) { sc.faza = 1; sc.t = 0; kadr(0, 0); gra.nowyCien?.(); sc.zas.classList.remove('on'); S.d('czysto'); } return; }  
      if (sc.faza === 1) {
        kadr(sc.nr, t / UJECIA[sc.nr][11]); if (t > UJECIA[sc.nr][11] || sc.dalej) { sc.dalej = false; if (sc.nr < UJECIA.length - 1) { sc.nr++; sc.t = 0; } else { sc.faza = 2; sc.t = 0; sc.zas.classList.add('on'); } }
      } else if (sc.faza === 2) { kadr(sc.nr, 1); if (t > .85) { sc.faza = 3; sc.t = 0; koniec(); sc.zas.classList.remove('on'); } }
      else if (sc.faza === 3 && t > .9) { sc.zas.remove(); sc = null; S.scena = null; S.mow(OGNISKO); }
    }});
}
