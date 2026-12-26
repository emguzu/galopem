 
 
import {M, rzutNaLinie} from '../mapa.js';
import {poziom} from './poziomy.js';
const RAD = Math.PI / 180, {cos, sin, atan2} = Math;
export function herbaciany(wysokosc) {
  const o = M.obiekty.find(q => q.typ === 'pawilon_herbaciany'); if (!o) return null;
  let w = null; for (const q of M.wody) { const r = rzutNaLinie(o.x, o.y, q.obrys, true); if (!w || r.d < w.d) w = r; }
  const kw = atan2(w.y - o.y, w.x - o.x) / RAD, f = o.kat + (cos((kw - o.kat + 90) * RAD) < 0 ? 180 : 0), L = o.dl, W = o.szer, g = wysokosc(o.x, o.y), zp = g + .67, c = cos(f * RAD), s = sin(f * RAD);
  const X0 = -L / 2 + .15, X3 = L / 2 - .15, Y1 = W / 2 - .15, hw = L / 2 + .25, hs = W / 2 + .25, zg = (u, v) => wysokosc(o.x + u * c - v * s, o.y + u * s + v * c), vf = -hs - 1.55;
  const pow = [{id: 'podest', r: [-hw, -hs, hw, hs], z0: zp, z1: zp}, {id: 'schodki', r: [-.55, vf, 1.0, -hs + .12], z0: zg(.22, vf) + .03, z1: zp}], kol = [], k = (id, a, b, e, d, z0, z1) => kol.push({id: 'herbaciany_' + id, r: [a, b, e, d], z0, z1});
  k('pod_podestem', -hw, -hs, hw, hs, -99, zp - .03); k('shoji_tyl', X0, Y1 - .07, X3, Y1 + .07, zp, zp + 2.3); for (const x of [X0, X3]) k('shoji_bok', x - .07, .13, x + .07, Y1 + .07, zp, zp + 2.3);
  for (const x of [X0, -L / 6, L / 6, X3]) for (const y of [-W / 2 + .55, Y1]) k('slup', x - .1, y - .1, x + .1, y + .1, zp, zp + 2.5); k('stol', -.32, -.07, .92, .77, zp, zp + .4);
  const dach = (u, v, z) => z < zp - .3 ? 0 : Math.max(0, Math.min(1, 1 - Math.max(0, Math.abs(u) - hw - .3, Math.abs(v + .3) - hs - .3) / 1.2));  
  const P = poziom({X: o.x, Y: o.y, kat: f, zakres: [-hw - 1, vf - 1, hw + 1, hs + 1], pow, kol, zDom: zp, promien: 12, dach}); P.dolny = (x, y) => 0; P.zPodestu = zp; return P;
}
