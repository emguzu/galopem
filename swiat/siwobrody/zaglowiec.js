 
 
import {LIST_KALOSZE, AKCJE} from './teksty.js';
const {hypot} = Math, ZASIEG = 38, gl = t => (t = t < 0 ? 0 : t > 1 ? 1 : t, t * t * (3 - 2 * t));
export async function wepnij(gra, S) {
  const {J, kam} = gra; let Z = null, gw = [], anim = null, szuk = 0;
  const znajdz = async () => { try { const m = await import('../nad_jeziorem/index.js'); Z = m.ZAGLOWKA?.() || null; } catch { Z = null; } return Z; };
  await znajdz(); const stan = () => S.get('kalosze') | 0;
  const poz = () => Z ? {x: Z.x, y: Z.y} : {x: 226, y: 2}, odl = () => { const a = J.a, p = poz(); return hypot(a.x - p.x, a.y - p.y); };
  const gwiazdki = () => { if (gw.length || !Z || stan() >= 2) return; const p = S.w3(Z.x, Z.y, 0), w = -6.8; gw.push(S.gw.dodaj(p.x, w + 2.6, p.z, {ile: 2}), S.gw.dodaj(p.x + .6, w + 8.8, p.z, {ile: 2})); };
  const przywroc = () => { if (stan() >= 2 && Z?.kal) Z.kal.sk = 1; };
  gwiazdki(); przywroc(); const op = gra.op;
  if (op?.klatka && !op.sbStatek) { op.sbStatek = true; const k0 = op.klatka; op.klatka = function (...a) { const w = k0.apply(this, a); if (anim) gra.obcaKamera = true; return w; }; }
  const oddaj = () => { if (anim || stan() !== 1 || !Z) return; const a = J.a, p = poz(), dx = a.x - p.x, dy = a.y - p.y, d = hypot(dx, dy) || 1; anim = {t: 0, ux: dx / d, uy: dy / d}; S.scena = 'statek'; gra.st?.puscWszystko?.(); S.d('swist', {sila: .25}); kamera(); };
  function kamera() {
    const p = poz(), t = anim.t, W = -6.8, k = (Z.kat ?? 200) * Math.PI / 180, bx = p.x - 2.45 * Math.cos(k), by = p.y - 2.45 * Math.sin(k), dist = 5.8 - gl(t / 3.2) * 2.0, cel = S.w3(bx + anim.ux * dist, by + anim.uy * dist, W + 2.7 - gl(t / 3.2) * .8);  
    S.kadr(cel, S.w3(bx, by, W + .95), {fov: innerHeight > innerWidth ? 52 : 38});  
  }
  function koniec() { S.kadrKoniec(); anim = null; S.scena = null; }
  S.dodaj({
    id: 'zaglowiec', dev: {statek: () => Z, anim: () => anim, oddaj, gw: () => gw.length},
    akcje() { return !anim && stan() === 1 && Z && odl() < ZASIEG && Math.abs(J.a.v || 0) < 6.5 ? [['sb_oddaj', AKCJE.oddaj, 'Enter', true]] : null; },
    akcja(id) { if (id !== 'sb_oddaj') return false; oddaj(); return true; },
    tik(dt) {
      if (!Z && (szuk += dt) > 2) { szuk = 0; znajdz().then(() => { gwiazdki(); przywroc(); }); }
      if (!anim) return; anim.t += dt; kamera();
      if (anim.t > 1.8 && !anim.k) { anim.k = 1; Z.kal.sk = 1; S.ustaw('kalosze', 2); for (const q of gw) q.wyl(); gw = []; S.d('brzek', {sila: .5}); S.d('czysto'); }
      if (anim.t > 5 && !anim.l) { anim.l = 1; S.zdarz('kalosze_oddane'); koniec(); S.lista(LIST_KALOSZE, {}); }
    }});
}
