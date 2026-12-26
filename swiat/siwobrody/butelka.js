 
import {LIST_BUTELKA, AKCJE} from './teksty.js';
const {hypot, sin, cos, PI, min} = Math, BAZA = [240.2, 39.4], SK = 1.8, gl = t => (t = t < 0 ? 0 : t > 1 ? 1 : t, t * t * (3 - 2 * t));
export function wepnij(gra, S) {
  if (S.ma('butelka')) return; const {sw, J} = gra, woda = (x, y) => (sw.woda?.(x, y) ?? -99) >= sw.grunt(x, y) - .05;
  let [x, y] = BAZA; if (woda(x, y)) { for (let r = .5; r < 8; r += .5) { let ok = false; for (let a = 0; a < 12 && !ok; a++) { const X = BAZA[0] + cos(a * .52) * r, Y = BAZA[1] + sin(a * .52) * r; if (!woda(X, Y) && !woda(X + .8, Y) && !woda(X - .8, Y)) { x = X; y = Y; ok = true; } } if (ok) break; } }
  const R = S.rek(), p = S.w3(x, y, S.teren(x, y)), ry = -.5; R.ustaw('butelka', p.x, p.y + .002, p.z, ry, SK, 0, .06); S.rekMiejsca.push({x: p.x, z: p.z}); const gw = S.gw.dodaj(p.x, p.y + .35, p.z, {ile: 2});
  let anim = null, wzieta = false; const a0 = {x: p.x, y: p.y, z: p.z};
  const blisko = () => { const a = J.a, d = hypot(a.x - x, a.y - y); return d < (J.tryb === 'pieszo' ? 2.6 : 3.4) && Math.abs(a.v || 0) < 5.5; };
  const podnies = () => { if (wzieta || anim) return; anim = {t: 0}; S.scena = 'butelka'; S.d('swist', {sila: .3}); gra.st?.puscWszystko?.(); };
  S.dodaj({
    id: 'butelka', dev: {poz: () => ({x, y}), anim: () => anim},
    akcje() { return !wzieta && !anim && blisko() ? [['sb_podnies', AKCJE.podnies, 'Enter', true]] : null; },
    akcja(id) { if (id !== 'sb_podnies') return false; podnies(); return true; },
    tik(dt) {
      if (!anim) return; anim.t += dt; const t = anim.t, u = gl(t / .9);
      R.ustaw('butelka', a0.x, a0.y + .002 + u * .7 + (t > .9 ? sin((t - .9) * 6) * .01 : 0), a0.z, ry + u * 3, SK * (1 - gl((t - .75) / .3) * .999), 0, .06 * (1 - u) + u * .5);
      if (t > .55 && !anim.l) { anim.l = 1; S.d('karta'); } if (t > 1.05) { wzieta = true; R.schowaj('butelka'); gw.wyl(); anim = null; S.scena = null; S.zdarz('butelka'); S.daj('butelka'); S.lista(LIST_BUTELKA, {}); }
    }});
}
