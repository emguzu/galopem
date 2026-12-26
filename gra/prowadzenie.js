 
 
 
import {roznica} from './wierzchowiec.js';
const {abs, atan2, sqrt, min, max} = Math;
 
export function zeSplajnu(sp, o = 2.5) { return {dl: sp.dl, petla: sp.petla, w: s => { const p = sp.w(s), a = sp.w(s - o), b = sp.w(s + o); return {...p, kr: roznica(b.kat, a.kat) / (2 * o)}; }, blisko: (x, y, okolo = null) => sp.rzut(x, y, okolo)}; }
 
export function kierunek(a, T, m, pol, sztywno = false, bokCel = 0) { const p = T.w(m.s + 2.6 + a.v * .42), k = T.w(m.s + a.v * .12), x = p.x - Math.sin(p.kat) * bokCel, y = p.y + Math.cos(p.kat) * bokCel; return {kat: atan2(y - a.y, x - a.x), katTrasy: k.kat, kr: k.kr, bok: m.bok, pol, sztywno, poza: abs(m.bok) > pol + 1.6}; }
 
export function bezpieczna(a, T, s, pom) { if (!pom.zakret) return null; const ab = a.P.przyspBoczne * (a.kto === 'motor' ? 1.22 : 1), ham = a.P.hamowanie * .45; let v = 99; for (let d = 0; d < 26; d += 2) { const kr = abs(T.w(s + d).kr); if (kr >= .015) v = min(v, sqrt(ab / kr * .82 * pom.zakret + 2 * ham * max(0, d - 2))); } return v < 40 ? v : null; }
 
export function pomocPoBledzie(J, L, s) { const Z = J.S.powrotPomoc, p = J.S.pomoc[J.poziom], l = J.S.pomoc.latwo; L.ile = abs(s - L.gdzie) < Z.blisko ? L.ile + 1 : 1; L.gdzie = s; const dalej = L.ile > 2; if (L.ile > 1) J.pom = dalej ? {...p, prowadzenie: l.prowadzenie, brzeg: l.brzeg, luk: l.luk, zakret: p.zakret || l.zakret} : {...p, prowadzenie: min(1, p.prowadzenie + Z.wiecej), brzeg: min(1, p.brzeg + Z.wiecej)}; return {s: s + (dalej ? Z.dalej : -6), pomocDo: L.ile > 1 ? s + (dalej ? Z.dalej : -6) + Z.metry : 0}; }
