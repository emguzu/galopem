 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {M, rzutNaLinie} from '../mapa.js';
import {KRAWEDZIE} from '../../gra/hubertus_trasy.js';
import {U} from '../styl.js';
import {stworzKrasnala, stworzRekwizyty, CZAPKI} from './figura.js';
import {celPozy, nalozPoze, stworzIskry, dogon} from './ruch.js';
import {KLUCZ} from './teksty.js';
import {stworzScenke} from './scenka.js';
const {hypot, atan2, sin, cos, min, max, abs, PI, random: los, sqrt, exp} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v, gl = t => (t = kl(t, 0, 1), t * t * (3 - 2 * t)), rnd = (a, b) => a + los() * (b - a);
const MIEJSCA = new Set(['park_klonowy', 'polana', 'kolekcja', 'ogrod_stawy', 'ogrod_dom']), KOLORY = Object.values(CZAPKI);
export const PARAM = {zasieg: 34, odlMin: 5.5, odlMax: 30, zlap: 1.3, tupot: 12, katPola: 75 * PI / 180, patrzSek: 1.7, naraz: 4, pelnych: 1};

 
export function wybierzKryjowki(sw, ile = 14) {
  const droga = (x, y) => { let d = 99; for (const q of M.drogi) { const r = rzutNaLinie(x, y, q.splajn.p).d - q.szer / 2; if (r < d) d = r; } return d; }, H = KRAWEDZIE.flatMap(e => e.L), hub = (x, y) => { let d = 999; for (const [a, b] of H) { const r = hypot(a - x, b - y); if (r < d) d = r; } return d; };
  const woda = (x, y) => (sw.woda?.(x, y) ?? -99) >= sw.grunt(x, y) - .05, sucho = (x, y, m = 0) => !woda(x, y) && (!m || (sw.odSciany?.(x, y).d ?? 9) > m);  
  const wszystkie = M.drzewa.filter(t => MIEJSCA.has(t.m) && (t.wys || 0) >= 4 && sucho(t.x, t.y) && hub(t.x, t.y) >= 4).map((t, i) => ({x: t.x, y: t.y, r: kl(.2 + (t.wys || 8) * .02, .26, .75), gat: t.gatunek, m: t.m, wys: t.wys, drogaOd: droga(t.x, t.y), i}));
  const wybor = [[2.6, 8.5], [2.2, 11], [1.5, 16]].map(([a, b]) => wszystkie.filter(q => q.drogaOd >= a && q.drogaOd <= b)).find(L => L.length >= ile) || wszystkie, W = [];
  const los0 = i => ((i * 2654435761) >>> 0) / 4294967296, L = wybor.slice().sort((a, b) => los0(a.i) - los0(b.i)); if (L.length) W.push(L.shift());
  while (W.length < ile && L.length) { let b = -1, bd = -1; L.forEach((q, i) => { const d = min(...W.map(w => hypot(w.x - q.x, w.y - q.y))); if (d > bd) { bd = d; b = i; } }); if (bd < 7) break; W.push(L.splice(b, 1)[0]); }
  for (const h of W) { h.z = sw.grunt(h.x, h.y); h.t = rnd(3, 10); h.chlod = 0; h.bok = los() < .5 ? -1 : 1; }
  return {kryjowki: W, drzewa: wszystkie, sucho};
}

export function krasnale(gra, {dz = () => gra.dzwiek, lekko = false} = {}) {
  const {J, sw, kam, scena} = gra; let zap = {z: 0}; try { zap = {z: 0, ...JSON.parse(localStorage.getItem(KLUCZ) || '{}')}; } catch {   }
  const zapisz = () => { try { localStorage.setItem(KLUCZ, JSON.stringify(zap)); } catch {   } };
  const {kryjowki, drzewa, sucho} = wybierzKryjowki(sw), K1 = stworzKrasnala({kontur: !lekko}), RP = stworzRekwizyty({kontur: !lekko}), iskry = stworzIskry(scena, lekko ? 48 : 80), v3 = new T.Vector3(), cur = {}, KB = K1.K;
  for (const m of [K1.M, RP.M]) { m.siatka.frustumCulled = false; if (m.kontur) m.kontur.frustumCulled = false; } scena.add(K1.grupa, RP.grupa); RP.grupa.visible = false; K1.grupa.visible = false;
  let P = null, C = null, zajete = [], acc = 0, spoznienie = 0, ostLot = 0, tupot = 0, ukryty = true, kol = 0, odw = 0;
  const gracz = () => { const a = J.a; return {x: a.x, y: a.y, v: abs(a.v || 0), pieszo: J.tryb === 'pieszo'}; }, w3 = (x, y, z) => v3.set(x - OX, z, OY - y);
  const u = () => gra.dzien?.wl ? gra.dzien.u : .4, wagaPory = () => { const r = 1 - kl(u() / .22, 0, 1), w = kl((u() - .72) / .2, 0, 1); return .85 + .15 * max(r, w); }, zmierzch = () => max(kl((u() - .74) / .16, 0, 1), (1 - kl(u() / .12, 0, 1)) * .7, (U.uNGora ? (.21 * U.uNGora.value.r + .72 * U.uNGora.value.g + .07 * U.uNGora.value.b < .09 ? 1 : 0) : 0));
   
  const moze = () => gra.stan === 'jazda' && !gra.Z && !gra.zajeta && !gra.dom?.wl && !gra.op?.zajeta && !gra.op?.film && !gra.op?.rytmem && !gra.op?.F?.rytm && !gra.zero?.zajeta && !gra.kreator?.wl && !J.przej && !gra.syrena?.siedzi && !gra.zywy?.siedzi && !gra.zabawy?.trwa && !gra.zajecia?.trwa && !gra.hub?.trwa;
   
  const latwy = () => !!gra.siwobrody && !gra.siwobrody.ma('krasnal'), chwyt = p => latwy() ? (p.pieszo ? 2 : 3.4) : PARAM.zlap;
  const szybko = p => latwy() ? p.v > 8.5 : p.pieszo ? p.v > 3.6 : p.v > 5.2, plosz = p => p.pieszo ? (p.v > 2.4 ? 2.8 : 1.65) : (p.v > 5.2 ? 7 : 3.6);
  const geom = (h, px, py) => { const ux = px - h.x, uy = py - h.y, l = hypot(ux, uy) || 1, nx = ux / l, ny = uy / l, bx = -ny * h.bok, by = nx * h.bok; return {pek: [h.x + bx * (h.r + .13) - nx * .04, h.y + by * (h.r + .13) - ny * .04], kryj: [h.x - nx * (h.r + .24), h.y - ny * (h.r + .24)], czub: [h.x + bx * (h.r + .035), h.y + by * (h.r + .035)], nx, ny}; };
  const teren = (x, y) => sw.grunt(x, y), przejdz = (x, y, h) => sucho(x, y, .5) && (!h || hypot(x - h.x, y - h.y) < 20);
  const cichy = (n = 1) => { const d = dz(); if (d?.graj) { d.graj('krok', {sila: .1, podloze: 'trawa'}); if (n > 1) setTimeout(() => dz()?.graj('krok', {sila: .08, podloze: 'trawa'}), 140); } };
  const dolacz = (h, p) => { const g = geom(h, p.x, p.y); return g; };

   
  function pokaz(h, p, jak) {
    const g = geom(h, p.x, p.y);
    if (jak === 'czubek') { C = {h, t: 0, zycie: rnd(1.4, 2.6), od: 0, kol: KOLORY[(los() * 3) | 0]}; RP.przemaluj(C.kol); return; }
    const k = KOLORY[(los() * 3) | 0]; K1.przemaluj(k); P = {st: 'wyglada', h, x: g.kryj[0], y: g.kryj[1], z: teren(...g.kryj), kat: atan2(p.y - h.y, p.x - h.x), od: 0, t: 0, zycie: latwy() ? rnd(14, 20) : rnd(2.4, 4.6), patrz: 0, n: 0, maxZ: latwy() ? 1 : los() < .55 ? 2 : 3, poza: 'wyglada', faza: 0, tryb: 'pien', rate: 2.6, butP: true, butL: true, lean: 0, tPoza: 0, dyz: 0};
    for (const q in cur) delete cur[q]; h.t = rnd(10, 20);
  }
  const sasiad = (P0, p) => { let b = null, bd = 99; for (const q of drzewa) { if (q === P0.h) continue; const d = hypot(q.x - P0.x, q.y - P0.y); if (d > 3.5 && d < 13 && d < bd && hypot(q.x - p.x, q.y - p.y) > 4.5) { bd = d; b = q; } } return b; };
  const sciezka = (o, p) => {  
    const a0 = atan2(o.y - p.y, o.x - p.x); let naj = null, ns = -1e9; for (let i = -5; i <= 5; i++) { const a = a0 + i * .34, L = 3.1 + los() * 1.1, x = o.x + cos(a) * L, y = o.y + sin(a) * L; if (!przejdz(x, y, o.h) || !przejdz(o.x + cos(a) * L * .5, o.y + sin(a) * L * .5)) continue; const s = hypot(x - p.x, y - p.y) - abs(i) * .25 + los() * .6; if (s > ns) { ns = s; naj = [x, y]; } } return naj; };
  const poof = (o, ile = 22) => { const q = w3(o.x, o.y, o.z + .22); iskry.burst(q.x, q.y, q.z, ile, {v: 1.3, zycie: .9}); };
  const zlap = o => { if (S || gra.zajeta) return; S = stworzScenke(ctx, o); };
  const przejdzW = (o, st, extra = {}) => { Object.assign(o, {st, t: 0, tPoza: 0}, extra); };

   
  function krok(dt, p) {
    const o = P, dx = p.x - o.x, dy = p.y - o.y, d = hypot(dx, dy); o.d = d; o.t += dt; o.tPoza += dt; const R = plosz(p), kt = atan2(dy, dx);
    const patrzy = () => { kam.getWorldDirection(v3); const px = o.x - J.a.x, py = o.y - J.a.y, l = hypot(px, py) || 1; return (v3.x * px + -v3.z * py) / l / (hypot(v3.x, v3.z) || 1) > .975 && d > 2.8; };
    const celKat = (a, k = 9) => { let r = a - o.kat; r = atan2(sin(r), cos(r)); o.kat += r * (1 - exp(-k * dt)); };
    switch (o.st) {
      case 'wyglada': case 'czeka': {
        const g = geom(o.h, p.x, p.y); celKat(kt, 8); o.od = min(1, o.od + dt * 2.8); o.poza = 'wyglada'; o.faza = 0; const ex = g.kryj[0] + (g.pek[0] - g.kryj[0]) * gl(o.od), ey = g.kryj[1] + (g.pek[1] - g.kryj[1]) * gl(o.od); o.x = dogon(o.x, ex, 9, dt); o.y = dogon(o.y, ey, 9, dt); o.z = teren(o.x, o.y); o.lean = (o.h.x - o.x) * sin(o.kat) - (o.h.y - o.y) * cos(o.kat) > 0 ? -1 : 1;
        o.patrz = !latwy() && patrzy() ? o.patrz + dt : max(0, o.patrz - dt * .5); if (o.dPrev !== undefined && d < o.dPrev - dt * .4) o.zycie += dt; if (latwy() && d < 26) o.zycie = o.t + 3;   o.dPrev = d;  
        if (d < chwyt(p) && o.od > .5) return zlap(o);
        if (d < R && o.od > .55) return przejdzW(o, 'ucieka', {faza2: 'ruszaj', n: 0, od: 1});
        if (szybko(p) && d < 32 || o.patrz > PARAM.patrzSek && d > 6.5 || o.t > o.zycie && d > 3.8) { const sas = o.t > o.zycie && los() < .4 && sasiad(o, p); if (sas && !szybko(p)) return przejdzW(o, 'biegnie', {cel: sas, tryb: 'pien', zycie: rnd(1.2, 2.2)}); return przejdzW(o, 'chowa', {rate: szybko(p) ? 5.5 : o.patrz > PARAM.patrzSek ? 3.6 : 2.3, tryb: 'pien'}); }
        break; }
      case 'biegnie': {
        const g = geom(o.cel, p.x, p.y), tx = g.pek[0], ty = g.pek[1], l = hypot(tx - o.x, ty - o.y); o.poza = 'bieg'; o.faza += dt * 12; const s = min(l, 3.3 * dt); if (l > .05) { o.x += (tx - o.x) / l * s; o.y += (ty - o.y) / l * s; celKat(atan2(ty - o.y, tx - o.x), 12); } o.z = teren(o.x, o.y);
        if (d < chwyt(p)) return zlap(o); if (d < R) return przejdzW(o, 'ucieka', {faza2: 'ruszaj', n: 0}); if (l < .12) { o.h = o.cel; o.cel = null; return przejdzW(o, 'wyglada', {zycie: rnd(1.2, 2.2), od: 1, patrz: 0}); } break; }
      case 'chowa': {
        o.poza = o.tryb === 'ziemia' ? 'stoi' : 'wyglada'; celKat(kt, 6); if (o.tryb === 'pien') { const g = geom(o.h, p.x, p.y); o.od = max(0, o.od - dt * o.rate); const ex = g.kryj[0] + (g.pek[0] - g.kryj[0]) * gl(o.od), ey = g.kryj[1] + (g.pek[1] - g.kryj[1]) * gl(o.od); o.x = dogon(o.x, ex, 10, dt); o.y = dogon(o.y, ey, 10, dt); } else { o.od = max(0, o.od - dt * 2.4); if (o.t < dt * 1.5) poof(o, 16); }
        o.z = teren(o.x, o.y); if (o.od <= .02) { o.h.chlod = latwy() ? rnd(3, 6) : rnd(20, 50); P = null; K1.grupa.visible = false; } break; }
      case 'ucieka': {
        if (o.faza2 === 'ruszaj') { const c = sciezka(o, p); if (!c) return przejdzW(o, 'chowa', {tryb: 'ziemia', od: 1}); o.c = c; o.faza2 = 'zryw'; o.tPoza = 0; if (d < 12) cichy(2); }
        if (o.faza2 === 'zryw') { o.poza = 'bieg'; o.faza += dt * 15; const l = hypot(o.c[0] - o.x, o.c[1] - o.y), s = min(l, 4.9 * dt); celKat(atan2(o.c[1] - o.y, o.c[0] - o.x), 16); if (l > .02) { o.x += (o.c[0] - o.x) / l * s; o.y += (o.c[1] - o.y) / l * s; } o.z = teren(o.x, o.y); if (d < chwyt(p)) return zlap(o);
          if (l < .08) { o.n++; if (o.n >= o.maxZ) return przejdzW(o, 'zmeczony', {zycie: latwy() ? 25 : 10, odl: 0}); o.faza2 = 'pauza'; o.tPoza = 0; } }
        else if (o.faza2 === 'pauza') { o.poza = 'zaskoczony'; celKat(kt, 12); if (d < chwyt(p)) return zlap(o); if (o.tPoza > .38 && d < R + .4) { o.faza2 = 'ruszaj'; } else if (o.tPoza > 4) return przejdzW(o, 'chowa', {tryb: 'ziemia', od: 1}); }
        break; }
      case 'zmeczony': {
        o.poza = 'zmeczony'; celKat(kt, 5); o.od = 1; o.z = teren(o.x, o.y); if (d < chwyt(p)) return zlap(o); o.odl = d > 9 ? o.odl + dt : 0; if (o.t > o.zycie || o.odl > 2.5 || szybko(p) && d > 8) return przejdzW(o, 'chowa', {tryb: 'ziemia', od: 1}); break; }
      case 'reakcja': break;
    }
  }

   
  function krokCzub(dt, p) {
    const c = C; c.t += dt; const g = geom(c.h, p.x, p.y), d = hypot(p.x - c.h.x, p.y - c.h.y), kon = c.t > c.zycie || d < 3.8 || szybko(p) || d > PARAM.odlMax + 6; c.od = kon ? max(0, c.od - dt * 3.4) : min(1, c.od + dt * 2.6);
    c.x = g.czub[0]; c.y = g.czub[1]; if (kon && c.od <= .01) { c.h.t = rnd(10, 26); C = null; }
  }

   
  function planuj(dt, p) {
    acc += dt; const d = h => hypot(h.x - p.x, h.y - p.y); for (const h of kryjowki) if (h.chlod > 0) h.chlod -= dt;
    if (acc > .5) { acc = 0; const N = lekko && !latwy() ? 1 : PARAM.naraz; zajete = kryjowki.filter(h => d(h) < PARAM.zasieg && h.chlod <= 0).sort((a, b) => d(a) - d(b)).slice(0, N); }
    if (spoznienie > 0) spoznienie -= dt; const w = latwy() ? 3 : wagaPory(), pelnyWolny = !P && !S, czubWolny = !C;
    for (const h of zajete) { const dh = d(h); if (h === P?.h || h === C?.h) continue; h.t -= dt * w * (dh > PARAM.odlMin && dh < PARAM.odlMax ? 1 : 0);
      if (dh < PARAM.tupot && !P && !S && tupot <= 0 && los() < dt * .3) { tupot = rnd(6, 12); cichy(2); if (los() < .3 && pelnyWolny && dh > 2.2) { pokaz(h, p, 'caly'); break; } }
      if (h.t > 0 || spoznienie > 0) continue; kam.getWorldDirection(v3); const kx = h.x - p.x, ky = h.y - p.y, l = hypot(kx, ky) || 1, k = (v3.x * kx + -v3.z * ky) / l / (hypot(v3.x, v3.z) || 1); if (k < Math.cos(PARAM.katPola)) { h.t = 1.2; continue; }
      if (pelnyWolny && (latwy() || los() < .6)) { pokaz(h, p, 'caly'); spoznienie = 3; break; } if (czubWolny && !latwy()) { pokaz(h, p, 'czubek'); h.t = rnd(7, 14); break; } h.t = 3; }
    tupot -= dt;
  }

   
  function rysuj(dt) {
    const o = P; let wid = !!o && o.od > .02 && !(S && S.ukryjKr);
    if (o) { K1.grupa.visible = wid; if (wid) { const wy = o.st === 'chowa' && o.tryb === 'ziemia' ? -(1 - gl(o.od)) * .5 : o.st === 'wyglada' || o.st === 'czeka' ? -(1 - gl(o.od)) * .22 : 0; const q = w3(o.x, o.y, o.z + wy + (o.ofsY || 0)); K1.grupa.position.copy(q); K1.grupa.rotation.y = atan2(sin(o.kat), cos(o.kat)); if (!o.reczny) { if (o.st === 'ucieka' && o.faza2 === 'pauza') o.poza = 'zaskoczony'; } const kat = o.kat, rel = atan2(sin(atan2(J.a.y - o.y, J.a.x - o.x) - kat), cos(atan2(J.a.y - o.y, J.a.x - o.x) - kat)); const poza = celPozy(o.poza || 'stoi', o.tPoza, o.faza, o.lean); const cel = {...poza}; nalozPoze(KB, cur, cel, dt); KB.glowa.rotation.y = dogon(KB.glowa.rotation.y, kl(o.glowaY ?? rel, -1.05, 1.05), 9, dt); const s = o.st === 'zmeczony' ? 1 + .05 * sin(o.t * 10) : 1 + .012 * sin(o.t * 2.4); KB.tulow.scale.y = s; KB.bL.scale.setScalar(o.butL === false ? .0001 : 1); KB.bP.scale.setScalar(o.butP === false ? .0001 : 1); K1.oko.opacity = kl(zmierzch(), 0, 1) * .6 * gl(o.od); } }
    else K1.grupa.visible = false;
    if (o && wid && o.od > .8 && (o.st === 'wyglada' || o.st === 'czeka') && (o.isk = (o.isk ?? rnd(.8, 1.8)) - dt) < 0) { const lt = latwy(); o.isk = lt ? rnd(.7, 1.1) : rnd(2.6, 4.2); const q = w3(o.x, o.y, o.z + (lt ? .6 : .44)); iskry.burst(q.x, q.y, q.z, lt ? 10 : 5, {v: .45, zycie: .7}); }
    if (C && C.od > .7 && (C.isk = (C.isk ?? .6) - dt) < 0) { C.isk = rnd(2.4, 3.6); const q = w3(C.x, C.y, teren(C.x, C.y) + .32); iskry.burst(q.x, q.y, q.z, 4, {v: .4, zycie: .6}); }
    const c = C, g = ctx.guzik; let rek = ctx.rek; ctx.rek = false;
    if (c && c.od > .01) { const h = c.h, y = teren(c.x, c.y) + .2 + .1 * gl(c.od) + .01 * sin(c.t * 7); RP.K.czubek.position.copy(w3(c.x, c.y, y)); RP.K.czubek.scale.setScalar(.0001 + gl(c.od)); RP.K.czubek.rotation.y = atan2(J.a.y - c.y, J.a.x - c.x); RP.K.czubek.rotation.z = .12 * sin(c.t * 5); if (c.kol !== kol) { kol = c.kol; RP.przemaluj(c.kol); } rek = true; } else RP.K.czubek.scale.setScalar(.0001);
    if (g) { g.t += dt; const q = g.t < .5 ? 4 * g.t * (1 - g.t * 2) * .12 : 0; RP.K.guzik.position.copy(w3(g.x, g.y, g.z + .012 + q)); RP.K.guzik.rotation.set(PI / 2 * 0 + (g.t < .5 ? g.t * 12 : 0), 0, 0); RP.K.guzik.scale.setScalar(g.zycie - g.t < 1.2 ? max(.0001, (g.zycie - g.t) / 1.2) : 1); rek = true; if (g.t > g.zycie || hypot(g.x - J.a.x, g.y - J.a.y) > 70) { ctx.guzik = null; RP.K.guzik.scale.setScalar(.0001); } } else if (!S) RP.K.guzik.scale.setScalar(.0001);
    RP.grupa.visible = rek;
  }

  const ctxPusty = 0; const ctx = {guzik: null, rek: false, gra, J, sw, kam, scena, K1, RP, KB, iskry, cur, dz, w3, teren, poof, zapis: () => zap, zapisz, rnd, lekko, CZAPKI, kryjowki, drzewa, przejdz, sucho, geom, dogon, celPozy, nalozPoze, rysuj, zmierzch,
    koniecScenki: (ok, o) => { S = null; if (o && P === o) { P = null; K1.grupa.visible = false; } if (o?.h) o.h.chlod = 90; spoznienie = 25; }, get P() { return P; }};
  let S = null;

  const K = {
    kryjowki, drzewa, dev: {P: () => P, C: () => C, S: () => S, zajete: () => zajete, zap: () => zap, K1, RP, iskry, wymus(i, jak = 'caly') { const h = kryjowki[i]; if (!h || P || S) return false; pokaz(h, gracz(), jak); if (P) P.zycie = 8; return true; }, zlap() { if (P) zlap(P); }, zakoncz() { S?.przerwij(); }, reset() { P = null; C = null; spoznienie = 0; tupot = 0; for (const h of kryjowki) { h.chlod = 0; h.t = rnd(3, 10); } K1.grupa.visible = false; }, zapomnij() { zap = {z: 0}; try { localStorage.removeItem(KLUCZ); } catch {   } }, PARAM},
    get zlapane() { return zap.z | 0; }, get scenka() { return !!S; }, get blokuje() { return !!S?.blok; },
    tik(dt) {
      if (gra.stan === 'pauza') return; dt = min(dt, .25); const p = gracz(); if (S) { S.krok(dt, p); iskry.krok(dt); return; }
      const ok = moze(); if (!ok) { if (P && P.st !== 'chowa') przejdzW(P, 'chowa', {rate: 6, tryb: P.tryb === 'ziemia' ? 'ziemia' : 'pien'}); if (C) C.zycie = 0; if (!P && !C) { iskry.krok(dt); return; } }
      else if (!P && !C) { const bl = min(...kryjowki.map(h => hypot(h.x - p.x, h.y - p.y))); if (bl > 72) { iskry.krok(dt); return; }   }
      if (ok) planuj(dt, p); if (P) krok(dt, p); if (C) krokCzub(dt, p); rysuj(dt); iskry.krok(dt);
    },
    async przygotuj(r, kam2) {  
      const L = [K1.grupa, RP.grupa, iskry.pts], st = L.map(q => q.visible), vp = r.getViewport(new T.Vector4()), pk = () => { for (const q of L) q.visible = true; RP.poka('czubek', 1); }; try { pk(); if (r.compileAsync) await r.compileAsync(scena, kam2); pk(); r.setViewport(0, 0, 2, 2); r.render(scena, kam2); } finally { r.setViewport(vp); L.forEach((q, i) => { q.visible = st[i]; }); RP.poka('czubek', 0); }
    },
    zwolnij() { K1.grupa.removeFromParent(); RP.grupa.removeFromParent(); iskry.zniszcz(); K1.zniszcz(); RP.zniszcz(); }};
  K.ctx = ctx; return K;
}
