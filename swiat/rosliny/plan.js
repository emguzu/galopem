 
 
 
 
import {przyGrobie} from '../miejsca/groby_dane.js';
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {wWielokacie, odlegloscWielokata, rzutNaLinie, ramka} from '../mapa.js';
import {GATUNKI, ZAMIENNIKI, WARIANTY} from './gatunki.js'; import {Zielen, geometria} from './zielen.js'; import {losy} from './atlas.js';
const {max, min, sqrt, hypot, floor, sin, cos, abs, PI} = Math;
export const PORY_MIEJSC = {park_klonowy: 'jesien', kolekcja: 'jesien', ogrod_stawy: 'wiosna', wawoz: 'wiosna', sad: 'wiosna', ogrod_dom: 'wiosna'};
const PROP = {lipa_wielka: .5, klon_zwyczajny: .72, jesion: .6, lipa: .62};  
const CZERWONE = new Set(['klon_czerwony', 'klon_ginnala', 'klon_palmowy', 'ambrowiec', 'parocja', 'dab_czerwony', 'sumak', 'swidosliwa', 'jarzab', 'czeresnia', 'deren_kousa']);
const szum = (x, y) => (sin(x * .11 + sin(y * .07) * 2) + sin(y * .13 + sin(x * .05) * 2.3) + sin((x + y) * .06)) / 3;  
 
const barwa = (los, s = .14) => { const j = 1 + (los() - .5) * s * 1.6, c = (los() - .5) * s; return [j + c, j, j - c]; };
const KWIATY = {rozanecznik: [[1, 1, 1], [1.05, .72, .85], [.72, .85, 1.35], [1.18, 1.6, 1.25]], azalia: [[1, 1, 1], [1.02, 1.9, 2.1], [1.06, 3.2, 1.2], [.9, 1.1, 3.0]], tulipan: [[1, 1, 1]], hosta: [[1, 1, 1], [1, .95, .6]], ciemiernik: [[1, 1, 1], [1.3, 1.4, 1.1]], tawulka: [[1, 1, 1], [1.12, 1.9, 1.7], [.75, .7, 1.2]], naparstnica: [[1, 1, 1], [1.3, 1.6, 1.25]], kosaciec: [[1, 1, 1], [1.5, 1.5, 1.1]]};

 
export function przejmijRabaty(scena, Z, pora = 'lato') {
  let n = 0; scena.traverse(q => { const L = q.userData.rosliny; if (!Array.isArray(L) || !L.length) return; for (const o of L) { const g = ZAMIENNIKI[o.gatunek] || o.gatunek, G = GATUNKI[g]; if (!G) { console.warn('rosliny: rabata, brak gatunku ' + o.gatunek); continue; } Z.dodaj(g, o.x - OX, o.z, -(o.y - OY), {s: o.h ? o.h / G.wys : 1, a: o.obrot || 0, pora}); n++; } q.visible = false; }); return n;
}

export function rozmiesc(...a) { const g = plan(...a); for (;;) { const q = g.next(); if (q.done) return q.value; } }
 
export async function rozmiescPowoli(M, wysokosc, pora, opcje, postep, ms = 12) { const g = plan(M, wysokosc, pora, opcje); let t = performance.now(); for (;;) { const q = g.next(); if (q.done) { postep?.(1); return q.value; } if (performance.now() - t > ms) { postep?.(q.value); await new Promise(f => setTimeout(f)); t = performance.now(); } } }
 
const KOTWICE = {strefy: [-177025657, 832131465, -1769874871], wiosna: [-140592439, 583236489, 208569191], lato: [-1003412823, 526312775, -1892400215], jesien: [897511369, 1660562409, 1115047881]};
export function* plan(M, wysokosc, pora = 'strefy', {las, laka, gosp, trzciny, odBrzegu, gestosc = 1, trawa = 1, jakosc = 1, atlasRozm, opad, zielen, czasy} = {}) {
  const Z = zielen || new Zielen({jakosc, opad, atlasRozm}), LS = {z: 4711}, los = () => (LS.z = Math.imul(LS.z, 48271) % 2147483647, (LS.z & 0x7fffffff) / 2147483647), kotwica = i => { const k = KOTWICE[pora]?.[i]; if (k) LS.z = k; }, JEZ = M.jezioro, brak = new Set(), licz = {}, wh = (x, y) => wysokosc(x, y);
  const wR = (x, y, r, z = 0) => x >= r[0] - z && x <= r[2] + z && y >= r[1] - z && y <= r[3] + z, miejscaW = (x, y) => M.miejsca.filter(m => wR(x, y, m.ramka) && wWielokacie(x, y, m.obrys)), staw = (x, y, z = 0) => M.wody.find(w => wR(x, y, w.ramka, z) && odlegloscWielokata(x, y, w.obrys) < z), kolizja = (x, y, z) => M.kolizje.some(o => wR(x, y, o.ramka, z) && odlegloscWielokata(x, y, o.obrys) < z);
   
  const X0 = -372, Y0 = -76, KR = .5, NX = 1536, NY = 1024, OD = new Uint8Array(NX * NY).fill(255), SCIEZKI = M.drogi.filter(d => ['sciezka', 'kamien'].includes(d.typ));
  const pas = (P, szer, zasieg, tab) => { for (const [px, py] of P) { const r = szer / 2 + zasieg, i0 = max(0, floor((px - r - X0) / KR)), i1 = min(NX - 1, floor((px + r - X0) / KR)), j0 = max(0, floor((py - r - Y0) / KR)), j1 = min(NY - 1, floor((py + r - Y0) / KR)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const u = X0 + (i + .5) * KR - px, v = Y0 + (j + .5) * KR - py, d = max(0, sqrt(u * u + v * v) - szer / 2) * 20, k = j * NX + i; if (d < tab[k]) tab[k] = d; } } };
  for (const L of [M.drogi, M.trasy, M.pomosty, M.cieki]) for (const o of L) { const sz = o.szer + (L === M.cieki && !o.suchy ? 2.4 : 0); pas(o.splajn.p, sz, 2.4, OD); pas(o.splajn.p.filter((_, i) => i % 3 === 0), sz, 12, OD); yield .05; }
  const odDrogi = (x, y) => { const i = floor((x - X0) / KR), j = floor((y - Y0) / KR); return i < 0 || j < 0 || i >= NX || j >= NY ? 13 : OD[j * NX + i] / 20; };
  const PAM = new Map(), poraW = (x, y) => { if (pora !== 'strefy') return pora; const k = floor(x / 3) * 4096 + floor(y / 3); let p = PAM.get(k); if (!p) PAM.set(k, p = poraL((floor(x / 3) + .5) * 3, (floor(y / 3) + .5) * 3)); return p; };
   
  const zOBR = (x, y, id) => { const m = M.miejsca.find(q => q.id === id); return m && wR(x, y, m.ramka, 45) ? odlegloscWielokata(x, y, m.obrys) : 99; };
  const poraL = (x, y) => { let p = 'lato', d0 = 1e9; for (const m of M.miejsca) { const q = PORY_MIEJSC[m.id]; if (!q || !wR(x, y, m.ramka, 45)) continue; const d = odlegloscWielokata(x, y, m.obrys); if (d < d0) { d0 = d; p = q; } } const sz = (szum(x * 1.7 + 40, y * 1.7) + 1) / 2;
    if (p === 'jesien') { const g = zOBR(x, y, 'ogrod_stawy'), b = odBrzegu ? odBrzegu(x, y) : 99; if (d0 > 0 && (g < 16 || b < 22) || g < 5) return 'lato'; if (d0 <= 0) return g < 5 + sz * 7 || b < 14 + sz * 14 ? 'wczesna' : 'jesien'; return d0 < 14 + sz * 26 ? 'wczesna' : 'lato'; }
    return d0 < 4 || d0 < 24 && sz > d0 / 24 ? p : 'lato'; };
  const wJesieni = (x, y) => M.miejsca.some(m => PORY_MIEJSC[m.id] === 'jesien' && wR(x, y, m.ramka) && wWielokacie(x, y, m.obrys));
  const NORM = (x, y) => new T.Vector3(wh(x - .5, y) - wh(x + .5, y), 1, wh(x, y + .5) - wh(x, y - .5)).normalize();
  const poraR = (p, G) => p === 'wczesna' && G.typ !== 'drzewo' ? 'lato' : p;
  const PLAZA = M.nasadzenia.find(n => n.pietro === 'bez_trzcin');
  const gat = g => { g = ZAMIENNIKI[g] || g; if (GATUNKI[g]) return g; brak.add(g); return null; };
  const sadz = (g, x, y, o = {}) => { g = gat(g); if (!g) return; const s = (o.s ?? 1) * (o.stale ? 1 : .8 + los() * .42), G = GATUNKI[g], kw = KWIATY[g]; (G.wys < 1.6 && hypot(x - 153, y - 108.6) < 2.6 || G.typ !== 'drzewo' && G.typ !== 'dywan' && przyGrobie(x, y) || !o.zatoka && PLAZA && wR(x, y, PLAZA.ramka) && wWielokacie(x, y, PLAZA.obrys) ? {dodaj() {}} : Z)  .dodaj(g, x - OX, (o.z ?? wh(x, y)) - (G.typ === 'drzewo' ? .08 : 0), -(y - OY), {s, sy: s * (.92 + los() * .16) * (o.sy || 1), a: o.a ?? los() * 2 * PI, pora: poraR(o.pora || poraW(x, y), G), w: o.w, kol: o.kol || barwa(los, G.typ === 'drzewo' ? .1 : .16), kw: o.kw || (kw ? kw[floor((szum(x * 2.1, y * 2.1 + 9) + 1) / 2 * 3.999) % kw.length] : [1, 1, 1]), norm: G.typ === 'dywan' || g === 'mech' || g === 'trawa' ? NORM(x, y) : null}); licz[g] = (licz[g] || 0) + 1; };
  const KOLP = new Map(), kol = (x, y, z) => { const k = floor(x / 8) * 4096 + floor(y / 8); let L = KOLP.get(k); if (!L) { const a = floor(x / 8) * 8, b = floor(y / 8) * 8; KOLP.set(k, L = M.kolizje.filter(o => o.ramka[0] < a + 9 && o.ramka[2] > a - 1 && o.ramka[1] < b + 9 && o.ramka[3] > b - 1)); } return L.some(o => odlegloscWielokata(x, y, o.obrys) < z); };
  const wolne = (x, y, z = .4, w = .3) => odDrogi(x, y) > z && !kol(x, y, .5) && !staw(x, y, w) && !(odBrzegu && odBrzegu(x, y) < .5);
  const kamien = (x, y, s) => { const v = los(), g = v < .5 ? 'glaz' : v < .85 ? 'glaz_plaski' : 'glaz_stojacy'; sadz(g, x, y, {s, stale: 1, z: wh(x, y) - .12 * s, pora: 'lato', kol: barwa(los, .1)}); };
   
  let POST = .15; const siatka = function* (r, od, f) { for (let y = r[1], w = 0; y < r[3]; y += od, w++) { if (w % 4 === 0) yield POST; for (let x = r[0], n = 0; x < r[2]; x += od) f(x + (los() - .5) * od * .9 + (n++ % 2 ? .25 * od : 0), y + (los() - .5) * od * .9); } };
  const PNIE = [], blisko = (x, y, r) => PNIE.some(q => abs(q[0] - x) < r && hypot(q[0] - x, q[1] - y) < r);

  czasy?.push(['1. drzewa z mapy', performance.now()]);
   
  const dywan = (g, x, y, R, p) => { const rys = p === 'jesien' && GATUNKI[g].typ === 'drzewo' && !/sosna|swierk/.test(g) ? (CZERWONE.has(g) ? 'dywan_klon' : 'dywan_zloty') : p === 'wiosna' && /wisnia|magnolia|swidosliwa|mirabelka|jablon|czeresnia|sliwa/.test(g) ? 'platki_wisni' : null; if (!rys) return; const n = Math.round(R * R * 1.05); for (let i = 0; i < n; i++) { const a = i * 2.4 + los(), r = R * 1.25 * sqrt((i + .5) / n) * (.9 + los() * .2), X = x + cos(a) * r, Y = y + sin(a) * r; if (kolizja(X, Y, .4) || staw(X, Y, .3) || (odBrzegu && odBrzegu(X, Y) < .6)) continue; if (odDrogi(X, Y) < .1 && los() < .45) continue; if (pora === 'strefy' && p === 'jesien' && !wJesieni(X, Y)) continue; sadz(rys, X, Y, {s: .95, pora: 'jesien'}); } };
   
  const ZW = new Map(), dH = (x, y) => { const d = odDrogi(x, y) + .7; if (d > 7) return 0; let m = 0; for (let i = 0; i < 12; i++) { const X = x + cos(i * PI / 6) * d, Y = y + sin(i * PI / 6) * d; if (odDrogi(X, Y) < .3) m = max(m, wh(X, Y) - wh(x, y)); } return m; }, zwis = (g, p, w, s, up = 0) => { const kl = g + p + w; let L = ZW.get(kl); if (!L) { const q = geometria(g, p, 0, w).attributes, P = q.position.array, X = q.cecha.array; L = new Float32Array(64); for (let i = 0; i < P.length / 3; i++) if (X[i * 2 + 1] > .5) { const h = min(63, max(0, floor(P[i * 3 + 1] * 4))); L[h] = max(L[h], hypot(P[i * 3], P[i * 3 + 2])); } ZW.set(kl, L); } let r = 0; for (let h = 0; h < 64 && h / 4 * s < 3.6 + up; h++) r = max(r, L[h]); return r * s; };
  let przes = 0, zmn = 0; const drzewo = (g0, x, y, wys, p = poraW(x, y), dyw = 1, stale = 0, dk = 0) => {
    let g = gat(g0); if (!g) return; let s = (wys || GATUNKI[g].wys) / GATUNKI[g].wys; const w = floor(los() * (WARIANTY[g] || 1)); if (GATUNKI[g].pergola) { PNIE.push([x, y]); sadz(g, x, y, {s, stale: 1, pora: p, w}); return; }
     
    const up = dH(x, y); let R = zwis(g, p, w, s, up) + 1; if (!dk && R > 0 && odDrogi(x, y) < R) {  
      let nX = x, nY = y, ok = 0; for (let d = .4; d < (stale ? 5 : 4) && !ok; d += .4) for (let i = 0; i < 16; i++) { const a = i * PI / 8, X = x + cos(a) * d, Y = y + sin(a) * d; if (odDrogi(X, Y) >= R && !staw(X, Y, .5) && !kolizja(X, Y, 1.2) && !blisko(X, Y, 1.6) && !(odBrzegu && odBrzegu(X, Y) < 1)) { nX = X; nY = Y; ok = 1; break; } }
      if (ok) { x = nX; y = nY; przes++; } else { zmn++; for (let i = 0; i < 6 && odDrogi(x, y) < R; i++) { s *= .88; R = zwis(g, p, w, s, up) + 1; } if (odDrogi(x, y) < R - .3) return; } }
    const Rk = GATUNKI[g].wys * s * .3; PNIE.push([x, y]); sadz(g, x, y, {s: dk ? s * dk : s, sy: dk ? 1 / dk : 1, stale: 1, pora: p, w}); if (dyw) dywan(g, x, y, Rk, p); };
  { for (const d of M.drzewa) { const og = d.gatunek === 'klon_palmowy' && d.m === 'ogrod_stawy' && d.barwa === 'zielen'; drzewo(og ? 'klon_palmowy_zielony' : d.gatunek, d.x, d.y, d.wys, d.gatunek === 'lipa_wielka' && d.y > 130 && d.x > 160 ? 'lato' : undefined, 1, 1, d.korona ? max(.5, min(1.35, d.korona / d.wys / PROP[d.gatunek])) : 0); yield .12; } }  

  czasy?.push(['2. strefy', performance.now()]);
   
  for (const n of M.nasadzenia) {
    if (['trzciny', 'bez_trzcin', 'jezioro'].includes(n.pietro)) continue;  
    const G = n.gatunki.map(gat).filter(Boolean); if (!G.length) continue; const r = ramka(n.obrys), g0 = n.gestosc / 10 * gestosc, L = losy(r[0] * 31 + r[1] * 17 + 99999 | 0);
    if (n.pietro === 'woda') { yield* siatka(r, 1.25, (x, y) => { const w = staw(x, y, -.7); if (!w || !wWielokacie(x, y, n.obrys) || !wR(x, y, w.ramka) || szum(x * 3.1, y * 3.1) < .02 || M.pomosty.some(p => wR(x, y, p.splajn.ramka, 2) && rzutNaLinie(x, y, p.splajn.p).d < p.szer / 2 + .6)) return; const g = G[floor((szum(x * 1.3 + 7, y * 1.3) + 1) / 2 * G.length * .999)]; sadz(g, x, y, {z: w.lustro + .01}); }); continue; }
    const niskie = G.filter(g => (GATUNKI[g].pietro ?? 1) === 0), sred = G.filter(g => GATUNKI[g].pietro === 1), wys = G.filter(g => GATUNKI[g].pietro === 2), drz = G.filter(g => GATUNKI[g].typ === 'drzewo');
     
    const PL = 3.1, plama = (x, y, S) => { const i = floor(x / PL), j = floor(y / PL); let b = 0, q = 1e9; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const h = Math.imul((i + u) * 73856093 ^ (j + v) * 19349663, 2654435761) >>> 0, d = (x - (i + u + (h & 255) / 255) * PL) ** 2 + (y - (j + v + (h >> 8 & 255) / 255) * PL) ** 2; if (d < q) { q = d; b = h >>> 16; } } return S[b % S.length]; };
    if (n.pietro === 'drzewa') { yield* siatka(r, 9, (x, y) => { if (wWielokacie(x, y, n.obrys) && wolne(x, y, 2, 2) && !blisko(x, y, 6.5) && !kolizja(x, y, 4) && !miejscaW(x, y).some(m => m.bezDrzew) && los() < g0 * 28 * (.55 + szum(x * 1.9, y * 1.9))) { const g = G[floor(((szum(x, y) + 1) / 2 * .6 + los() * .4) * G.length * .999)]; drzewo(g, x, y, GATUNKI[g].wys * (.75 + los() * .4)); } }); continue; }
    const nadStawem = n.pietro === 'brzeg' && wh((r[0] + r[2]) / 2, (r[1] + r[3]) / 2) > JEZ + 1.6;  
    if (n.pietro === 'brzeg' && !nadStawem) { yield* siatka(r, 1.05, (x, y) => { if (!wWielokacie(x, y, n.obrys) || odDrogi(x, y) < .5 || kol(x, y, .5)) return; const h = wh(x, y) - JEZ; if (h < -.15 || h > 2.2 || los() > (h < 1 ? .8 : .28) * g0 * 1.5) return; const S = (h < .5 ? G.filter(g => GATUNKI[g].typ !== 'drzewo') : [...sred, ...wys].filter(g => !drz.includes(g))); if (S.length) sadz(plama(x, y, S), x, y, {pora: pora === 'strefy' ? 'lato' : pora}); }); if (n.id === 'brzeg') kotwica(0); for (const g of drz) yield* siatka(r, 11, (x, y) => { if (wWielokacie(x, y, n.obrys) && wh(x, y) > JEZ + .1 && wh(x, y) < JEZ + 1.6 && odDrogi(x, y) > 2.4 && !blisko(x, y, 9) && los() < .5) drzewo(g, x, y, 9 + los() * 5, pora === 'strefy' ? 'lato' : pora, 0); }); continue; }
    const krz = G.some(g => GATUNKI[g].typ === 'krzew' && GATUNKI[g].pietro > 0); yield* siatka(r, .82, (x, y) => {
      if (!wWielokacie(x, y, n.obrys) || !wolne(x, y, .22) || blisko(x, y, .7)) return; const d = odDrogi(x, y), gz = min(1, g0) * (d < 7 ? 1 : max(.1, 1 - (d - 7) / 6)); if (szum(x * 4, y * 4) < -.55 || L() > gz) return;
      const S = (d < 1.1 || (n.nisko && wWielokacie(x, y, n.nisko))) && niskie.length ? niskie : d < 2.6 ? [...niskie, ...sred] : [...sred, ...wys, ...niskie]; if (!S.length) return; const g = plama(x, y, S), P = GATUNKI[g], od = P.typ === 'krzew' && P.pietro ? .26 : P.pietro === 2 ? .5 : P.pietro === 1 ? .72 : 1; if (L() > od) return; if (P.typ === 'krzew' && P.pietro === 2 && d < 1.5) return; sadz(g, x, y, g === 'mech' ? {s: .72} : {});
    });
    if (krz) yield* siatka(r, 6.5, (x, y) => { if (wWielokacie(x, y, n.obrys) && wolne(x, y, .9, .1) && odDrogi(x, y) < 9 && los() < .5) kamien(x, y, .7 + los() * .6); });
  }

  POST = 0.45; yield POST; czasy?.push(['3. brzegi', performance.now()]);
   
  for (const w of M.wody) { const n = w.obrys.length; let s = 0; for (let i = 0; i < n; i++) { const [a, b] = w.obrys[i], [c, d] = w.obrys[(i + 1) % n], l = hypot(c - a, d - b), nx = (d - b) / l, ny = -(c - a) / l, z = odlegloscWielokata((a + c) / 2 + nx * .5, (b + d) / 2 + ny * .5, w.obrys) > 0 ? 1 : -1; for (; s < l; s += .85) { const o = (.25 + los() * .9) * z, x = a + (c - a) * s / l + nx * o, y = b + (d - b) * s / l + ny * o; if (odDrogi(x, y) < .4 || kolizja(x, y, .4) || szum(x * 2.7 + 3, y * 2.7) < .12) continue;   const q = szum(x * 5, y * 5) + (los() - .5) * .9; if (q > .55) { kamien(x, y, .55 + los() * .55); continue; } sadz(q > .22 ? 'kosaciec' : q > 0 ? 'hakonechloa' : q > -.2 ? 'hosta' : q > -.42 ? 'kaczeniec' : 'turzyca', x, y); } s -= l; } }

  POST = 0.5; yield POST; czasy?.push(['4. las', performance.now()]);
   
  if (las) {
    const GAJE = {jesien: [['klon_zwyczajny', 5], ['klon_czerwony', 5], ['ambrowiec', 3], ['klon_ginnala', 3], ['buk', 2], ['brzoza', 2], ['swierk', 1]], wiosna: [['buk', 5], ['klon_zwyczajny', 3], ['brzoza', 3], ['lipa', 2], ['czeresnia', 1], ['swierk', 1]], lato: [['buk', 4], ['lipa', 3], ['brzoza', 3], ['jesion', 2], ['sosna', 3], ['klon_zwyczajny', 3], ['swierk', 2]]};
    GAJE.wczesna = GAJE.lato; GAJE.oslona = [['swierk', 4], ['sosna', 4], ['buk', 3], ['lipa', 2]];
    const wyb = (L, v) => { const s = L.reduce((a, q) => a + q[1], 0); let t = v * s; for (const [g, w] of L) if ((t -= w) < 0) return g; return L[0][0]; }; let n = 0;
    yield* siatka([X0 + 4, Y0 + 4, X0 + 760, Y0 + 500], 7.4, (x, y) => { if (odBrzegu && odBrzegu(x, y) < 3.5 || las(x, y) < .5 || laka?.(x, y) > .15 || gosp?.(x, y) > .1 || odDrogi(x, y) < 2.2 || blisko(x, y, 5.4) || kolizja(x, y, 4) || staw(x, y, 2) || miejscaW(x, y).some(m => m.bezDrzew) || n > 1100) return; n++; const p = poraW(x, y), b = odBrzegu ? odBrzegu(x, y) : 99, g = b < 9 ? (los() < .6 ? 'olsza' : 'brzoza') : wyb(GAJE[zOBR(x, y, 'ogrod_stawy') < 30 ? 'oslona' : p], ((szum(x, y) + 1) / 2 * .72 + los() * .42) % 1), G = GATUNKI[g]; drzewo(g, x, y, G.wys * (.78 + los() * .38), p, odDrogi(x, y) < 11 ? 1 : 0); });
     
    for (const d of SCIEZKI) for (let s = 0; s < d.splajn.dl; s += .8) { if ((s / .8 | 0) % 40 === 0) yield .55; const p = d.splajn.w(s), b = (los() < .5 ? -1 : 1) * (d.szer / 2 + .3 + los() ** 1.4 * 7), x = p.x - sin(p.kat) * b, y = p.y + cos(p.kat) * b; if (las(x, y) < .35 || !wolne(x, y, .3) || M.nasadzenia.some(n => wR(x, y, n.ramka) && wWielokacie(x, y, n.obrys))) continue; const q = szum(x * 2.6 + 30, y * 2.6) + (los() - .5) * .5; if (q > .5) { kamien(x, y, .5 + los() * .6); continue; } sadz(q > .1 ? 'paproc' : q > -.15 ? 'zawilec' : q > -.4 ? 'trawa_wysoka' : 'mech', x, y); }
  }

  POST = 0.6; yield POST; czasy?.push(['5. trzciny', performance.now()]);
  kotwica(1);
   
  if (trzciny) { let n = 0; yield* siatka([X0, Y0, X0 + 700, Y0 + 440], 2.1, (x, y) => { if (trzciny(x, y) < .42 || n > 5200) return; const h = wh(x, y); if (h > JEZ + .3 || h < JEZ - 2.6 || M.pomosty.some(p => wR(x, y, p.splajn.ramka, 4) && rzutNaLinie(x, y, p.splajn.p).d < p.szer / 2 + 1.9)) return; n++; const b = odBrzegu ? odBrzegu(x, y) : -5; sadz(b > -3.5 && los() < .24 ? (los() < .5 ? 'palka' : 'kosaciec_zolty') : 'trzcina', x, y, {z: JEZ - .06, s: .95 + los() * .25, pora: 'lato'}); }); }
  for (const p of M.pomosty) if (p.typ === 'pomost') for (let s = 3; s < p.splajn.dl; s += .9) { const q = p.splajn.w(s), b = (los() < .5 ? -1 : 1) * (p.szer / 2 + .7 + los() * 3.6), x = q.x - sin(q.kat) * b, y = q.y + cos(q.kat) * b; if (wh(x, y) < JEZ - .15 && szum(x * 3, y * 3) > -.25) sadz('grzybien', x, y, {z: JEZ + .015, pora: 'lato'}); }

  POST = 0.75; yield POST; czasy?.push(['6. trawa', performance.now()]);
  kotwica(2);
   
  if (trawa) {
    const G = new Uint8Array(NX * NY).fill(255); for (const L of [M.drogi, M.trasy]) for (const o of L) pas(o.splajn.p.filter((_, i) => i % 3 === 0), o.szer, 11, G); yield .78; const lk = M.powierzchnie.filter(p => p.rodzaj === 'laka' || p.rodzaj === 'trawnik'), nie = M.powierzchnie.filter(p => !['laka', 'trawnik', 'mech', 'ubita_ziemia'].includes(p.rodzaj)); let n = 0, m = 0, w = 0; const od = 1.12 / sqrt(trawa), pob = M.drogi.filter(d => d.id === 'wjazd'), OGR = M.miejsca.find(q => q.id === 'ogrod_stawy');
    for (let y = Y0; y < Y0 + 500; y += od) { if (w++ % 6 === 0) yield .78 + .2 * (y - Y0) / 500; for (let x = X0; x < X0 + 760; x += od) {
      const i = floor((x - X0) / KR), j = floor((y - Y0) / KR), d = G[j * NX + i] / 20; if (d > 10.5 || d < .1) continue; const a = x + (los() - .5) * od, b = y + (los() - .5) * od, pl = szum(a * 4.6, b * 4.6) + .45 * szum(a * 11 + 5, b * 11); if (pl < -.12 - (d < 1.2 ? .25 : 0)) continue;  
      if (los() > .1 && OGR && wR(a, b, OGR.ramka) && wWielokacie(a, b, OGR.obrys)) continue;   if (odDrogi(a, b) < .08 || odBrzegu && odBrzegu(a, b) < 1 || kol(a, b, .3) || staw(a, b, .2) || nie.some(p => wR(a, b, p.ramka) && wWielokacie(a, b, p.obrys))) continue; const wlk = lk.find(p => wR(a, b, p.ramka) && wWielokacie(a, b, p.obrys)), pobocze = pob.some(q => wR(a, b, q.splajn.ramka, 8) && (q => q.d > 2.7 && q.d < 7)(rzutNaLinie(a, b, q.splajn.p))); if (gosp?.(a, b) > .3 && !wlk && !pobocze) continue;
      if ((wlk?.rodzaj === 'laka' && los() < .4 || pobocze && los() < .3) && m < 6000) { m++; sadz(los() < .16 ? (szum(a * 2, b * 2) > 0 ? 'krwawnik' : 'rumianek') : 'trawa_wysoka', a, b, {}); } else if (n++ < 34000) sadz('trawa', a, b, {s: .8 + (pl + .4) * .3});
    } }
  }
   
  for (const n of M.nasadzenia) if (n.pietro === 'jezioro') yield* siatka(n.ramka, 10 / sqrt(n.gestosc * 10), (x, y) => { if (wWielokacie(x, y, n.obrys) && wh(x, y) < JEZ - .12 && szum(x * 2.3, y * 2.3) > -.45) sadz('grzybien', x, y, {z: JEZ + .015, s: .8 + los() * .3, pora: 'lato', zatoka: 1}); });
  if (czasy) czasy.push(['trawa', performance.now()]); if (brak.size) console.warn('rosliny: brak gatunkow: ' + [...brak].join(', ')); Z.licznik = licz; Z.stan.odsuniete = przes; Z.stan.zmniejszone = zmn; return Z;
}
