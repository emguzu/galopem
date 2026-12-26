 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
const {hypot, atan2, sin, cos, PI} = Math, gl = t => (t = t < 0 ? 0 : t > 1 ? 1 : t, t * t * (3 - 2 * t));
 
export const GOSCIE = ['jerzy', 'michal', 'magdalena', 'janek', 'sylwia', 'krystyna', 'gienio', 'krolik', 'ula', 'wujek', 'ciocia', 'babcia', 'gutek', 'dziewczynka', 'maluch', 'mala'];
export function wepnij(gra, S) {
  const {J} = gra; let sc = null, nad = 0; const STYL = '.sb-zas{position:fixed;inset:0;z-index:2147480001;background:#07050d;opacity:0;transition:opacity .75s;touch-action:manipulation}.sb-zas.on{opacity:1}';
  if (!document.getElementById('sb-zas')) document.head.append(Object.assign(document.createElement('style'), {id: 'sb-zas', textContent: STYL}));
  const ogien = () => (S.M.miejsca || []).find(q => q.id === 'ognisko')?.srodekPo || [224, 54];
   
  function osoba(id) {
    const z = gra.zycie, o = z?.plan?.osoby?.[id]; if (!o || !z.wz?.W?.[o.cialo]) return null; const G = new T.Group(), siedz = new T.Object3D(); G.add(siedz); let za = null, zdejm = null, nq = .9;
    const m = {id, grupa: G, start() { if (za) return; try { siedz.position.y = 1; G.updateMatrixWorld(true); zdejm = z.posadz(siedz, {osoba: id, robi: 'stoi'}); const s = z.sceny.at(-1); s.r = 1e5; s.wymus = true; za = s.stworzone[0]; nq = za.R.w.nq + .1; siedz.position.y = nq; } catch (e) { gra.bledy?.push('siwobrody osoba ' + id + ': ' + e.message); za = null; } },
      sync(kat, poza, mowi) { if (!za) this.start(); if (!za) return; za.x = G.position.x + OX; za.y = OY - G.position.z; za.z = G.position.y; za.kat = kat; za.zmien(poza, null); za.d.sie = poza === 'siedzi' ? .44 : 0; za.d.mowi = !!mowi; za.d.mina = 2; za.d.wita = poza !== 'siedzi'; siedz.position.y = nq; },
      zniszcz() { try { zdejm?.(); } catch {   } za = null; zdejm = null; }};
    return m;
  }
  function start() {
    if (sc) return false; const [fx, fy] = ogien(), a = J.a, zas = document.createElement('div'); zas.className = 'sb-zas'; document.body.append(zas);
    sc = {t: 0, faza: 0, zas, fx, fy, wroc: {x: a.x, y: a.y, kat: a.kat ?? 0, tryb: J.tryb}, ludzie: [], u0: gra.dzien?.u, pom: false}; S.scena = 'ognisko'; gra.st?.puscWszystko?.(); requestAnimationFrame(() => requestAnimationFrame(() => zas.classList.add('on')));
    zas.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (sc && sc.faza === 1 && sc.t > 3) sc.t = Math.max(sc.t, 8.2); }); return true;
  }
  async function ustaw() {
    const {fx, fy} = sc, G0 = S.teren(fx, fy), N = GOSCIE.length; let n = 0;
    try { const m = await import('../nad_jeziorem/index.js'); m.ustawOgien?.('ognisko', 1.15); sc.ogien = m; } catch {   }
    if (gra.dzien?.wl) { gra.dzien.u = .95; gra.dzien.t = -1; gra.dzien.stop = -1; }  
    for (const id of GOSCIE) { const o = osoba(id); if (o) sc.ludzie.push(o); } const L = sc.ludzie.length, R = 2.9;
    sc.ludzie.forEach((o, i) => { const q = 2 * PI * (i + .5) / (L + 1) + .6, x = fx + cos(q) * R, y = fy + sin(q) * R; o.x = x; o.y = y; o.kat = atan2(fy - y, fx - x); o.grupa.position.copy(S.w3(x, y, S.teren(x, y))); gra.scena.add(o.grupa); });
    const q = 2 * PI * (L + .5) / (L + 1) + .6, px = fx + cos(q) * (R + .2), py = fy + sin(q) * (R + .2); J.ustaw(px, py, atan2(fy - py, fx - px), 'pieszo'); gra.kamera?.skocz?.(J.a); sc.gl = G0;
  }
  function koniec() {
    for (const o of sc.ludzie) { o.zniszcz(); o.grupa.removeFromParent(); } try { sc.ogien?.ustawOgien?.('ognisko', null); } catch {   }
    if (gra.dzien?.wl && sc.u0 !== undefined) { gra.dzien.u = sc.u0; gra.dzien.t = -1; gra.dzien.stop = -1; }
    const w = sc.wroc; J.ustaw(w.x, w.y, w.kat, w.tryb); S.kadrKoniec(); gra.kamera?.skocz?.(J.a); gra.nowyCien?.(); S.zdarz('ognisko_koniec');
  }
  S.na('po_liscie', () => { if (!S.get('ognisko')) nad = 1.4; });
  S.dev.ognisko = () => start();
  S.dodaj({
    id: 'ognisko', dev: {sc: () => sc, GOSCIE},
    tik(dt) {
      if (nad > 0 && !sc) { if (S.moze() && (nad -= dt) <= 0) { S.ustaw('ognisko', 1); start(); nad = 0; } return; } if (!sc) return;
      sc.t += dt; const t = sc.t;
      if (sc.faza === 0 && t > .85) { sc.faza = .5; sc.t = .85; ustaw().catch(e => { gra.bledy?.push('siwobrody ognisko: ' + e.message); console.warn('siwobrody ognisko', e); }).finally(() => { sc && (sc.pom = true); }); return; }
      if (sc.faza === .5) { sc.t = .85; if (sc.pom) { sc.faza = 1; sc.t = .9; sc.zas.classList.remove('on'); S.d('czysto'); } return; }
      if (sc.faza === 1) {
        const th = .4 + (t - .9) * .13, R = 7.4 - gl((t - .9) / 7) * 1.2, h = 2.4 - gl((t - .9) / 7) * .5, [fx, fy] = [sc.fx, sc.fy], gy = S.teren(fx, fy), pion = innerHeight > innerWidth;
        S.kadr(S.w3(fx + cos(th) * R * (pion ? 1.35 : 1), fy + sin(th) * R * (pion ? 1.35 : 1), gy + h), S.w3(fx, fy, gy + .85), {fov: pion ? 62 : 46, tau: 6});
        for (const o of sc.ludzie) o.sync(o.kat, 'siedzi', false);
        if (t > 8.6) { sc.faza = 2; sc.t = 8.6; sc.zas.classList.add('on'); }
      } else if (sc.faza === 2 && t > 9.5) { sc.faza = 3; koniec(); sc.zas.classList.remove('on'); sc.t = 9.6; }
      else if (sc.faza === 3 && t > 10.5) { sc.zas.remove(); sc = null; S.scena = null; }
    }});
}
