 
 
 
import {PRZEJEZDNE, sciany, plyta, niskiDach, dachLodzi} from './wiaty.js';
import {gruntTarasu, odPrzeszkody, naTarasie, OBRYSY} from '../swiat/budynki/taras_grunt.js';  
import {PAWILON} from '../swiat/budynki/pawilon_grunt.js';  
import {herbaciany} from '../swiat/budynki/herbaciany_grunt.js';  
import {gruntWejsc} from '../swiat/budynki/wejscia_grunt.js';
import {M, poklad, podloze, odlegloscWielokata, wWielokacie, SKOKI} from '../swiat/mapa.js';
const KOM = 8, SZER_PRZESZKODY = {klody: 3.7, dyszel: 3.3}, TWARDE = new Set(['klody', 'mur']);

export function stworzSwiat({wysokosc, jezioro = M.jezioro, pnie = [], granice = [-362, -68, 388, 426]}) {
  const S = {M, jezioro, granice, wysokosc}, siatka = new Map(), kl = (i, j) => i * 100003 + j;
  const wpisz = (o, r) => { for (let i = Math.floor(r[0] / KOM); i <= Math.floor(r[2] / KOM); i++) for (let j = Math.floor(r[1] / KOM); j <= Math.floor(r[3] / KOM); j++) { const k = kl(i, j); if (!siatka.has(k)) siatka.set(k, []); siatka.get(k).push(o); } };
  const POZ = [PAWILON, herbaciany(wysokosc)].filter(Boolean);  
  const Z = 1;  
   
  const zag = M.obiekty.find(o => o.typ === 'zagroda'); let brama = null;
  if (zag) { const [a, b, c, d] = zag.obrys, q = zag.obrys, BR = 3.6, f = (p, r, t) => [p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t], L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = (L - BR) / 2 / L, pl = (p, r) => { const l = Math.hypot(r[0] - p[0], r[1] - p[1]), nx = -(r[1] - p[1]) / l * .09, ny = (r[0] - p[0]) / l * .09, W = [[p[0] - nx, p[1] - ny], [r[0] - nx, r[1] - ny], [r[0] + nx, r[1] + ny], [p[0] + nx, p[1] + ny]]; dodaj({id: 'plot_zagrody', obrys: W, niski: 1.2}); };
    pl(a, f(a, b, e)); pl(f(a, b, 1 - e), b); pl(b, c); pl(c, d); pl(d, a); const s = f(a, b, .5), m = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4], l = Math.hypot(s[0] - m[0], s[1] - m[1]); brama = {x: s[0], y: s[1], nx: (s[0] - m[0]) / l, ny: (s[1] - m[1]) / l, szer: BR, srodek: m, obrys: q}; }
  function dodaj(o) { const xs = o.obrys.map(p => p[0]), ys = o.obrys.map(p => p[1]), r = [Math.min(...xs) - Z, Math.min(...ys) - Z, Math.max(...xs) + Z, Math.max(...ys) + Z]; wpisz({id: o.id, W: o.obrys, r, niski: o.niski || 0}, r); }
  S.brama = brama; S.zagroda = zag;
  const NISKIE = /^(murek|ruina_glazy)/; for (const o of M.kolizje) if (o !== zag && !NISKIE.test(o.id) && !PRZEJEZDNE.has(o.id)) dodaj(o); for (const o of OBRYSY) dodaj(o);  
  S.dodajPien = (x, y, r = .35, id = 'drzewo') => wpisz({id, x, y, R: r, r: [x - r - Z, y - r - Z, x + r + Z, y + r + Z], niski: 0}, [x - r - Z, y - r - Z, x + r + Z, y + r + Z]);
  for (const d of M.drzewa) S.dodajPien(d.x, d.y, Math.min(.7, .12 + (d.wys || 6) * .022)); for (const p of pnie) S.dodajPien(...p);
   
  S.schowaj = test => { for (const L of siatka.values()) for (const o of L) o.nie = !!test && test(o.W ? (o.r[0] + o.r[2]) / 2 : o.x, o.W ? (o.r[1] + o.r[3]) / 2 : o.y, o.id); };
  for (const q of sciany()) q.obrys ? dodaj(q) : S.dodajPien(q.x, q.y, q.r, 'slup');  
  S.niskiDach = niskiDach; S.dachLodzi = dachLodzi; S.usunPnie = id => { for (const [k, L] of siatka) { const n = L.filter(o => o.id !== id); if (n.length !== L.length) siatka.set(k, n); } };
  const PUSTA = [], blisko = (x, y) => siatka.get(kl(Math.floor(x / KOM), Math.floor(y / KOM))) || PUSTA;

   
  const pom = new Map(); for (const p of M.pomosty) { const r = p.splajn.ramka; for (let i = Math.floor((r[0] - 3) / KOM); i <= Math.floor((r[2] + 3) / KOM); i++) for (let j = Math.floor((r[1] - 3) / KOM); j <= Math.floor((r[3] + 3) / KOM); j++) pom.set(kl(i, j), 1); }
  S.poklad = (x, y) => pom.has(kl(Math.floor(x / KOM), Math.floor(y / KOM))) ? poklad(x, y) : null;
  S.pieszyKrok = false; S.grunt = (x, y, z = 99) => { const t = gruntTarasu(x, y, z); if (t !== null) return t; for (const P of POZ) { const pw = P.grunt(x, y, z); if (pw !== null) return pw; } if (S.pieszyKrok) { const w = gruntWejsc(x, y, z); if (w !== null) return w; }   const h = S.podloga?.(x, y) ?? plyta(x, y, wysokosc(x, y)), p = S.poklad(x, y); return p && p.h > h - .25 && z > p.h - .75 ? p.h : h; };
  S.podloga = null; S.basen = null;   S.woda = (x, y) => { const b = S.basen?.(x, y); if (b > -90) return b; for (const w of M.wody) { const r = w.ramka; if (x > r[0] && x < r[2] && y > r[1] && y < r[3] && wWielokacie(x, y, w.obrys)) return w.lustro; } return wysokosc(x, y) < jezioro ? jezioro : -99; };
  S.naDeskach = (x, y, z) => { const p = S.poklad(x, y); return !!p && Math.abs(z - p.h) < .6; };
  S.podloze = (x, y, z) => { if (z !== undefined && POZ.some(P => P.grunt(x, y, z + .3) !== null)) return 'drewno'; if (z !== undefined && naTarasie(x, y)) { const t = gruntTarasu(x, y, z + .3); if (t !== null) return t < .5 && t < wysokosc(x, y) - .1 ? 'zwir' : 'drewno'; } if (S.naDeskach(x, y, z) || S.podloga?.(x, y) != null && !(S.basen?.(x, y) > -90)) return 'drewno'; const w = S.woda(x, y); if (w > z - .05 && w > wysokosc(x, y) + .04) return 'woda'; return podloze(x, y) || 'trawa'; };

   
  const nWiel = (x, y, W) => { let d = 1e9, px = 0, py = 0; for (let i = 0; i < W.length; i++) { const a = W[i], b = W[(i + 1) % W.length], ux = b[0] - a[0], uy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy || 1))), qx = a[0] + ux * t, qy = a[1] + uy * t, q = (x - qx) ** 2 + (y - qy) ** 2; if (q < d) { d = q; px = qx; py = qy; } } d = Math.sqrt(d); const w = wWielokacie(x, y, W); let nx = x - px, ny = y - py; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; return w ? {d: -d, nx: -nx, ny: -ny} : {d, nx, ny}; };
   
  S.ruchome = []; S.odSciany = (x, y, wys0) => { const wys = wys0 ?? 0; let n = {d: 9}; if (wys0 !== undefined) for (const o of S.ruchome) { const dx = x - o.x, dy = y - o.y, l = Math.hypot(dx, dy) || 1e-6, d = l - o.R; if (d < n.d && d < 1.2) n = {d, nx: dx / l, ny: dy / l, co: o.id}; } for (const o of blisko(x, y)) { if (o.nie || wys >= 1.3 && S.pieszyNaTarasie && NAT.test(o.id)   || o.niski && wys > o.niski) continue; const r = o.r; if (x < r[0] || x > r[2] || y < r[1] || y > r[3]) continue; if (o.W) { const q = nWiel(x, y, o.W); if (q.d < n.d) n = {...q, co: o.id}; } else { const dx = x - o.x, dy = y - o.y, l = Math.hypot(dx, dy) || 1e-6, d = l - o.R; if (d < n.d) n = {d, nx: dx / l, ny: dy / l, co: o.id, R: o.R}; } } return n; };
   
  S.gestoDrzew = (x, y) => { let n = 0; const s = new Set(); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const o of blisko(x + i * KOM, y + j * KOM)) if ((o.id === 'drzewo' || o.id === 'pien') && o.R >= .3 && !s.has(o)) { s.add(o); const d = Math.hypot(o.x - x, o.y - y); if (d < 7) n += 1 - d / 7; } return Math.min(1, n * 1.3); };
  S.pieszyNaTarasie = false; const NAT = /^(taras_dworu|pawilon_blok|pawilon$)/; S.gruntKam = (x, y, zg) => POZ.some(P => P.na(x, y, 1)) ? S.grunt(x, y, zg + .3) : S.grunt(x, y); S.sufit = (x, y, z) => Math.min(...POZ.map(P => P.sufit(x, y, z))); { const n0 = S.niskiDach, d0 = S.dachLodzi; S.niskiDach = (x, y, z) => Math.max(n0(x, y), ...POZ.map(P => P.dach(x, y, z))); S.dachLodzi = (x, y, z) => Math.max(d0(x, y), ...POZ.map(P => P.dach(x, y, z))); }  
   
  const odPieszego = (x, y, wys, z) => { let n = odPrzeszkody(x, y, z) || {d: 9}; { for (const P of POZ) { const p = P.odPrzeszkody(x, y, z); if (p && p.d < n.d) n = p; } for (const o of S.ruchome) { const dx = x - o.x, dy = y - o.y, l = Math.hypot(dx, dy) || 1e-6, d = l - o.R; if (d < n.d && d < 1.2) n = {d, nx: dx / l, ny: dy / l, co: o.id}; } } if (!naTarasie(x, y)) for (const o of blisko(x, y)) if (!o.nie && !(o.niski && wys > o.niski) && !NAT.test(o.id)) { const q = o.W ? nWiel(x, y, o.W) : (() => { const dx = x - o.x, dy = y - o.y, l = Math.hypot(dx, dy) || 1e-6; return {d: l - o.R, nx: dx / l, ny: dy / l}; })(); if (q.d < n.d) n = {...q, co: o.id}; } return n; };
  S.wypchnij = (x, y, R, wys = 0, z) => { let w = null; const T = z !== undefined && (naTarasie(x, y, 1) || POZ.some(P => P.na(x, y, 1))); if (z !== undefined) S.pieszyNaTarasie = T; for (let k = 0; k < 3; k++) { const q = T ? odPieszego(x, y, wys, z) : S.odSciany(x, y, wys); if (q.d >= R) break; const e = R - q.d + .001; x += q.nx * e; y += q.ny * e; w = {x, y, nx: q.nx, ny: q.ny, co: q.co}; } return w; };

   
  S.przeszkody = []; const PS = new Map();
  for (const t of M.trasy) t.przeszkody.forEach((p, nr) => { if (!SKOKI.includes(p.typ)) return; const a = t.splajn.w(p.s), o = {trasa: t.id, nr, s: p.s, typ: p.typ, wys: p.wys, dl: p.typ === 'klody' ? .55 : p.dl || (p.typ === 'mur' ? .34 : .12), x: a.x, y: a.y, kat: a.kat, c: Math.cos(a.kat), k: Math.sin(a.kat), pol: (SZER_PRZESZKODY[p.typ] || 3.1) / 2, twarda: TWARDE.has(p.typ), g: S.grunt(a.x, a.y), lezy: false}; o.i = S.przeszkody.push(o) - 1; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const k = kl(Math.floor(a.x / 12) + i, Math.floor(a.y / 12) + j); if (!PS.has(k)) PS.set(k, []); PS.get(k).push(o); } });
  S.przyPrzeszkodach = (x, y) => PS.get(kl(Math.floor(x / 12), Math.floor(y / 12))) || PUSTA;
   
  const naWprost13 = (x, y, kat, zasieg) => { const c = Math.cos(kat), k = Math.sin(kat); let n = null; for (const o of S.przyPrzeszkodach(x + c * 4, y + k * 4)) { if (o.lezy && !o.twarda) continue; const f = c * o.c + k * o.k; if (Math.abs(f) < .5) continue; const d = ((o.x - x) * o.c + (o.y - y) * o.k) / f, px = x + c * d, py = y + k * d, w = -(px - o.x) * o.k + (py - o.y) * o.c; if (d > 0 && d < zasieg && Math.abs(w) < o.pol + .25 && (!n || d < n.d)) n = {o, d, w}; } return n; };
   
  S.naWprost = (x, y, kat, zasieg = 12) => { if (zasieg <= 13) return naWprost13(x, y, kat, zasieg); const n = naWprost13(x, y, kat, 13); if (n) return n; const q = 11, m = naWprost13(x + Math.cos(kat) * q, y + Math.sin(kat) * q, kat, zasieg - q); return m ? {...m, d: m.d + q} : null; };
  S.odstawPrzeszkody = trasa => { for (const o of S.przeszkody) if (!trasa || o.trasa === trasa) o.lezy = false; };
  S.odObrysu = odlegloscWielokata;
  return S;
}
