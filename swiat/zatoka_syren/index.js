 
 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {stworzNixe} from './nixe.js';
import {stworzRekwizyty} from './rekwizyty.js';
import {Tafla, odbicie} from './tafla.js';
import {Glos, SLOWA} from './glos.js';
import {POLA} from './znaki.js';
import {pozuj} from './dziecko.js';
import {T0, AKCJE} from './teksty.js';
import {ID, KARTA} from './album.js';
const {sin, cos, min, max, hypot, atan2, PI, exp, random} = Math, gl = t => (t = max(0, min(1, t)), t * t * (3 - 2 * t)), mix = (a, b, t) => a + (b - a) * t, KLUCZ = 'mania3d.nixe';
const czytaj = () => { try { return JSON.parse(localStorage.getItem(KLUCZ)) || {}; } catch { return {}; } }, pisz = s => { try { localStorage.setItem(KLUCZ, JSON.stringify(s)); } catch {   } };
 
export const srodekLata = d => d.getMonth() === 5 && d.getDate() === 24;
 
const KADR = {lodka: 'siedz', cicho: 'siedz', po: 'siedz', wynurza: 'blisko', spiew: 'blisko', echo: 'blisko', zguby: 'zguby', dar: 'dar', papa: 'papa'};
const KADRY = {
  poziom: {siedz: [-1.75, 1.05, 1.62, -.4, 0, .36, 50], blisko: [.85, .85, 1.2, 0, .14, .8, 43], wola: [.75, 3.1, 1.35, -1.75, .1, .6, 46], zguby: [-1.2, 1.1, 1.75, -.5, .15, .28, 50], dar: [.35, .8, 1.25, 0, -.12, .62, 42], papa: [.1, .85, 1.35, 0, .3, .55, 48]},
  pion: {siedz: [-2.4, .62, 1.95, -.4, 0, .2, 58], blisko: [.1, .62, 1.35, 0, .2, .98, 60], wola: [-2.4, .95, 2, -.9, -.12, .4, 58], zguby: [-1.9, .95, 2.05, -.5, .29, .6, 58], dar: [.1, .6, 1.35, 0, .16, .6, 58], papa: [-.1, .6, 1.5, 0, .2, .5, 58]}};
 
export const PROMIEN = {slychac: 34, budzi: 60, lodka: 2.6, cicho: 4};
const ZGUBY = [['kalosz', .88, .02, .3, 2.6], ['czajnik', .5, .24, .1, 2.2], ['wioslo', .12, .36, .4, .06]], ZN = Object.fromEntries(POLA.map((n, i) => [n, i])), OGON = 4.4, DALEKO = 15, WIDAC = 56;  



export function zatokaSyren({scena, srodek, poziomWody = 0, kat = 0, miejsca = {}, pora = 'dzien', data = () => new Date(), dzwiek = null, tekst = () => {}, album = () => {}, spokojnie = () => matchMedia('(prefers-reduced-motion: reduce)').matches, jakosc = 'wysoka', pamiec = true, siwobrody = null} = {}) {  
  const SB = () => typeof siwobrody === 'function' ? siwobrody() : siwobrody;
  const Y = poziomWody, C = cos(kat), S = -sin(kat), pkt = (a, b, y = Y) => ({x: srodek.x + C * a - S * b, y, z: srodek.z + S * a + C * b});  
  const D = {nixe: pkt(.75, .25), lodka: {...pkt(-2.6, 0, Y + .12), kat}, kamien: pkt(-.6, 2.7, Y + .22), trzciny: pkt(4.9, -1.5), zapros: pkt(1.5, 1), ...miejsca}, L = D.lodka;
  const spok = () => typeof spokojnie === 'function' ? !!spokojnie() : !!spokojnie, dzis = () => srodekLata(typeof data === 'function' ? data() : data);
  const grupa = new T.Group(), N = stworzNixe(), R = stworzRekwizyty(), W = new Tafla(Y), O = odbicie(N, Y, N.twarz.tex), G = new Glos(dzwiek); grupa.name = 'zatoka_syren_scena'; grupa.add(N.grupa, R.siatka, W.siatka); scena.add(grupa); N.siatka.visible = false;

   
  let zap = pamiec ? czytaj() : {}, zwolniona = false, jak = jakosc, t = 0, etap = 'slady', tE = 0, siedzi = false, zajete = false, plan = [], lato = false;  
  let wyn = 0, celW = 0, nurek = null, ogonT = null, poza = 'spoczynek', mina = 'spokoj', mowi = 0, wolno = false, patrz = null, poz = {x: D.nixe.x, z: D.nixe.z, kat: 0};
  let gladz = 0, celG = 0, ciepl = 0, cichoT = 0, proba = 0, hopow = 0, umiemNr = 0, tZ = 1.2, duzy = 1, slychacGo = true, tK = 3, tO = 1.4, tC = 0, tN = 0, tB = 0;
  let trafy = [0, 0, 0], kolA = 0, celK = 0, znak = null, pszcz = null, klap = null, stul = 0, bok = 0, wola = 0, pD = ['szsz', 0], ucieka = 0, kC = null, lisc = 0;  
  let gr = {x: 1e6, z: 1e6, v: 0, tryb: 'kon'}, odl = 1e6, sluch = 1, bezruch = 0, bylGalop = false; const powiedziane = new Set(), lot = [], v3 = new T.Vector3(); G.umie = !!zap.umie;
  const sprzataj = () => { trafy = [0, 0, 0]; celK = stul = bok = wola = 0; znak = pszcz = klap = null; };
  const zapisz = z => { zap = {...zap, ...z}; if (pamiec) pisz(zap); }, za = (s, f) => plan.push({t: s, f}), czysc = () => { plan = []; mowi = 0; zajete = false; wolno = false; };
  const doLodki = p => atan2(-(L.z - p.z), L.x - p.x), naPlanie = (x, z) => ({x: x + OX, y: OY - z});  
  function mow([kto, tx, mi], s) {
    const cz = s ?? 1.7 + tx.length / 17; slychacGo = true; try { if (tekst({kto, tekst: tx, mina: mi, s: cz}) === false) slychacGo = false; } catch (e) { console.warn('zatoka_syren tekst:', e.message); }  
    if (kto === 'syrena') { mina = mi || 'spokoj'; mowi = 1; za(min(cz, .55 + tx.length / 22), () => { mowi = 0; }); } return cz;
  }
   
  const chmurka = (n, s = 3) => { znak = {nr: ZN[n], t: 0, s}; }, klapnij = () => { if (klap === null && bok) klap = 0; };
  const raz = k => { if (powiedziane.has(k)) return false; powiedziane.add(k); mow(T0[k]); if (!slychacGo) powiedziane.delete(k); return slychacGo; };  
  const plusk = (x, z, ile, sila) => { W.plusk(x, z, spok() ? ile >> 1 : ile, sila); G.efekt('chlup', {...naPlanie(x, z), zasieg: 14, sila: .5 * sila}); };
  const iskry = (ile, x, y, z, r, k) => { for (let i = 0; i < ile; i++) W.iskra(x + (random() - .5) * r, y + random() * r * .7, z + (random() - .5) * r, .05 + random() * .06, 1.4 + random() * .8, k); };

   
  const gdzieZguba = i => { const [, a, b, h, k] = ZGUBY[i], c = cos(L.kat), s = -sin(L.kat); return D.zguby?.[i] || {x: L.x + c * a - s * b, y: (L.y ?? Y) + h, z: L.z + s * a + c * b, kat: L.kat + k}; };
  const naKamieniu = () => { const a = ucieka % 2 ? .34 : 0; return [D.kamien.x + S * a - C * a * .3, D.kamien.y - (a ? .02 : 0), D.kamien.z - C * a - S * a * .3, kat - PI / 2 + .3 + a * 2.4]; };
   
  function dotknij() { if (zap.dar || lot.some(q => q.n === 'grzebien')) return; const [ax, ay, az] = naKamieniu(); ucieka++; const [x, y, z, k] = naKamieniu(); plusk(ax, az, 7, .7); lot.push({n: 'grzebien', a: {x: ax, y: ay, z: az}, b: {x, y, z, kat: k}, t: 0, s: .8, luk: .4, obr: 1, sk: 1.7}); mow(T0.kamien); if (ogonT === null) tO = min(tO, .9); }
  function polozSlady() {
    const c = cos(L.kat), s = -sin(L.kat), kb = Math.sign((D.nixe.x - L.x) * -s + (D.nixe.z - L.z) * c) || 1;  
    D.kos = {x: D.kosmyk?.x ?? L.x + c * .75 - s * kb * .6, y: D.kosmyk?.y ?? (L.y ?? Y) + .5, z: D.kosmyk?.z ?? L.z + s * .75 + c * kb * .6, kat: atan2(-(c * kb), -s * kb)}; R.ustaw('kosmyk', D.kos.x, D.kos.y, D.kos.z, D.kos.kat, 1.25);
    if (zap.umie && !SB()) ZGUBY.forEach(([n], i) => { const p = gdzieZguba(i); R.ustaw(n, p.x, p.y, p.z, p.kat); }); if (zap.dar) R.schowaj('grzebien'); else R.ustaw('grzebien', ...naKamieniu(), 1.7);
  }
  function slad(dt) {
    if ((tK -= dt) < 0) { tK = 5 + random() * 6; const a = random() * 6.283, r = 1 + random() * 1.6; for (const op of [0, .5, 1]) W.krag(D.nixe.x + cos(a) * r, D.nixe.z + sin(a) * r, 1.3, 3.2, .5, op); }
     
    if (odl > DALEKO && odl < WIDAC && wyn === 0) { if ((tZ -= dt) < 0) { tZ = spok() ? 1.6 : .16; W.iskra(D.zapros.x + (random() - .5) * 2.4, Y + 1 + random() * 3.6, D.zapros.z + (random() - .5) * 2.4, .8 + random() * .7, 1.5, random() < .7 ? [1, .62, .06] : [1, .95, .7], .7); }
      if (ogonT === null && (tO -= dt * 1.6) < 0) { ogonT = 0; duzy = min(3.2, 1.3 + odl / 22); const p = D.zapros; poz = {x: p.x, z: p.z, kat: atan2(-(gr.z - p.z), gr.x - p.x)}; plusk(poz.x, poz.z, 14, 2); W.krag(poz.x, poz.z, 3.4, 3, .7); if (odl < 40) raz('blysk'); } }
    else if (ogonT === null && (tO -= dt) < 0 && odl < 32 && sluch > .3 && wyn === 0) { ogonT = 0; duzy = 1; const p = D.trzciny; poz = {x: p.x, z: p.z, kat: atan2(-(gr.z - p.z), gr.x - p.x)}; plusk(poz.x, poz.z, 7, .9); }  
    if (ogonT !== null) { ogonT += dt / OGON; if (ogonT > 1) { ogonT = null; tO = duzy > 1 ? 4 + random() * 3 : 11 + random() * 8; plusk(poz.x, poz.z, 9, .9 * duzy); duzy = 1; if (odl < 18) raz('ogon'); } }
    if (!spok() && sluch > .5 && odl < 24 && (tN -= dt) < 0) { tN = 1.6 + random(); W.nuta(D.nixe.x + (random() - .5) * 1.5, Y + .25, D.nixe.z + (random() - .5) * 1.5, [.93, .98, .86]); }
    if (!spok() && odl < 24 && (tB -= dt) < 0) { tB = 1.1 + random() * .9; const g = !zap.dar && random() < .5, p = g ? D.kamien : D.kos; W.iskra(p.x + (random() - .5) * .16, p.y + (g ? .16 : -.05 - random() * .3), p.z + (random() - .5) * .16, .15, .9, [1, .97, .78], .04); }  
    if (gr.tryb !== 'pieszo' && gr.v > 1) return; const pieszo = gr.tryb === 'pieszo';
    if (odl < 15 && sluch > .6 && t > 2 && raz('nuci')) return; if (pieszo && !zap.dar && hypot(gr.x - D.kamien.x, gr.z - D.kamien.z) < 2.6 && raz('grzebien')) return; if (pieszo && przyLodce()) raz('kosmyk') || (tC += dt) > 6 && raz('lodka');
  }
  const przyKamieniu = () => !zap.dar && hypot(gr.x - D.kamien.x, gr.z - D.kamien.z) < 2.8;
  const przyLodce = () => hypot(gr.x - L.x, gr.z - L.z) < (L.r ?? PROMIEN.lodka);

   
  function wsiadz() {
    czysc(); sprzataj(); siedzi = true; etap = 'lodka'; tE = bezruch = cichoT = proba = umiemNr = 0; lato = dzis(); G.efekt('skrzyp', {sila: .5}); W.krag(L.x + C * 1.6, L.z + S * 1.6, 1.8, 2.6, .5); ogonT = nurek = null; duzy = 1;
    if (lato) { mow(T0.lato); celG = 1; za(1.6, wynurz); } else { const s = mow(T0.wsiada, 2.6); za(s + .3, () => mow(T0.podpowiedz)); }
  }
  function cicho() { if (etap !== 'lodka') return; czysc(); etap = 'cicho'; cichoT = 0; mow(T0.cicho, 3); }
  function wynurz() {
    czysc(); etap = 'wynurza'; tE = 0; celG = 1; ogonT = nurek = null; sprzataj(); poz = {x: D.nixe.x, z: D.nixe.z, kat: doLodki(D.nixe) + .12}; R.schowaj('grzebien'); poza = 'spoczynek'; mina = 'spokoj'; patrz = [0, 0]; wyn = 0; celW = .43; W.krag(poz.x, poz.z, 1.2, 2.4, .6); W.krag(poz.x, poz.z, 1.2, 2.4, .5, .6);  
    const q = lato ? .4 : .55, polud = lato && (typeof data === 'function' ? data() : data).getHours() === 12; if (polud) za(.3, () => G.slowo('poludnie'));  
    za(.9 * q, () => mow(T0.podglada, 2)); za(2.9 * q, () => { celW = 1; mina = 'radosc'; plusk(poz.x, poz.z, 9, .8); }); za(3.9 * q, () => mow(T0.jest, 1.8)); za(3.5 * q, () => { bok = 1; }); za(5.1 * q, klapnij);
    let s = 5.9 * q;
    za(s, () => { etap = 'spiew'; poza = 'czesze'; patrz = null; mina = 'spokoj'; }); za(s + 2.2, () => { poza = 'spiewa'; mowi = .75; wolno = true; mow(zap.umie && !SB() ? T0.poKoncu : T0.spiewa, 2.6); }); za(s + 4.8, witaj);
  }
  function witaj() {
    czysc(); etap = 'echo'; tE = tC = 0; poza = 'spoczynek'; patrz = [0, 0]; zajete = true; bok = 1; let s = 0; if (lato) { s = mow(T0.latoSyrena, 3.2) + .2; poza = 'macha'; }
    if (SB()) {  
      if (SB().ma('syrena')) { za(s, () => { mow(T0.znowu2, 3); poza = 'macha'; klapnij(); }); za(s + 3.2, () => zap.dar ? pozegnanie() : wreczenie()); }
      else { za(s, () => { poza = 'spoczynek'; mow(T0.dzien2, 3.4); }); za(s + 3.5, () => { poza = 'slucha'; mow(T0.zanies, 2.8); }); za(s + 6.4, () => { poza = 'daje'; mow(T0.dam, 2.8); }); za(s + 8.9, kalosze); }
      return;
    }
    if (zap.umie) { trafy = [1, 1, 1]; celK = 1; za(s, () => { mow(T0.znowu, 3); poza = 'macha'; klapnij(); }); za(s + 3, () => { poza = 'spoczynek'; zajete = false; chmurka('wolaj', 4); }); } else { za(s, () => { poza = 'spoczynek'; mow(T0.dzien, 3.2); celK = 1; }); za(s + 3.2, () => { poza = 'slucha'; mow(T0.echo, 3.2); chmurka('wolaj', 5); zajete = false; }); }
  }
   
  function kalosze() {
    czysc(); zajete = true; etap = 'zguby'; tE = 0; zapisz({umie: 1}); G.umie = true; poza = 'cieszy'; mow(T0.kalosze, 3.2); G.efekt('sukces', {sila: .6}); plusk(poz.x, poz.z, 14, 1.1); for (let i = 0; i < (spok() ? 3 : 8); i++) za(i * .16, () => iskry(2, poz.x, Y + .3, poz.z, 1.6)); za(.9, klapnij);
    oddaj(0); za(2.7, () => { R.schowaj('kalosz'); iskry(10, L.x, Y + .6, L.z, .7); try { const h = SB(); h.kalosze?.(); h.daj('syrena'); } catch (e) { console.warn('zatoka_syren siwobrody:', e.message); } });
    za(4.4, () => zap.dar ? pozegnanie() : wreczenie());
  }
   
  function fala() { const dx = D.nixe.x - L.x, dz = D.nixe.z - L.z, d = hypot(dx, dz) || 1, k = (r, ...a) => W.krag(L.x + dx / d * r, L.z + dz / d * r, ...a); for (let i = 0; i < 5; i++) k(1.4 + i * 1.15, .75 + i * .16, 1.3, .6, i * .15); for (let i = 0; i < 4; i++) k(6 - i * 1.15, 1.2 - i * .16, 1.3, .42, 1.1 + i * .17); }
  function wolaj() {
    if (etap !== 'echo' || zajete) return; czysc(); zajete = true; tC = 0; poza = 'slucha'; mina = 'spokoj'; znak = null; wola = 2.7; if (pszcz) pszcz.odlot = true; const co = 'przepraszam'; fala(); mow(T0.wola, 1.2); G.slowo(co, 'gracz'); za(1.3, () => mow(T0.wolaEcho, 2.3)); for (let i = 0; i < 3; i++) G.slowo(co, 'echo', 1.25 + i * .62, i);
    if (zap.umie) { za(3.5, () => { poza = 'cieszy'; mow(T0.umiem[umiemNr++ % T0.umiem.length], 3.2); G.slowo(co); }); za(4.3, klapnij); za(6.7, () => !zap.dar ? wreczenie() : umiemNr >= 2 ? pozegnanie() : (() => { poza = 'spoczynek'; zajete = false; stul = 0; chmurka('wolaj', 4); })()); return; }  
    za(3.4, udalo);  
  }
   
  function powiedz(n) { const L = SLOWA[n === 3 ? 'prawie' : 'zle' + n]; G.slowo(n === 3 ? 'prawie' : 'zle' + n); trafy = [0, 0, 0]; let s = .05; L.forEach(([, dl], i) => { za(s, () => { trafy[i] = i < n ? 1 : -1; }); s += dl; }); if (n < 3) za(s + 1.3, () => { trafy = trafy.map(q => max(0, q)); }); }
  function udalo() {
    czysc(); etap = 'zguby'; tE = 0; zapisz({umie: 1}); G.umie = true; poza = 'cieszy'; trafy = [1, 1, 1]; mow(T0.po3, 3.4); G.slowo('przepraszam'); G.efekt('sukces', {sila: .6}); plusk(poz.x, poz.z, 14, 1.1); for (let i = 0; i < (spok() ? 3 : 8); i++) za(i * .16, () => iskry(2, poz.x, Y + .3, poz.z, 1.6)); za(.9, klapnij); za(1.9, klapnij);
    za(3.6, wreczenie);
  }
   
  function wreczenie() { czysc(); zajete = true; etap = 'dar'; tE = 0; celK = 0; znak = null; poza = 'spoczynek'; za(.3, () => { poza = 'daje'; }); za(1, () => { mow(T0.dar, 3.4); podaruj(); }); za(2.4, () => { poza = 'spoczynek'; }); za(5.6, pozegnanie); }
  function oddaj(i) { N.dlon(v3); plusk(v3.x, v3.z, 8, .8); lot.push({n: ZGUBY[i][0], a: {x: v3.x, y: Y - .1, z: v3.z}, b: gdzieZguba(i), t: 0, s: 1.9, luk: .55, obr: i === 2 ? 1 : 2}); }
  function podaruj() {
    N.dlon(v3); plusk(v3.x, v3.z, 6, .6); const a = {x: v3.x, y: v3.y, z: v3.z}, h = kC ? {x: mix(kC.x, kC.nx, .42) + kC.lx * .27, y: mix(kC.y, kC.ny, .42) - (kC.pion ? .3 : .12), z: mix(kC.z, kC.nz, .42) + kC.lz * .27} : {x: mix(L.x, a.x, .6), y: Y + 1, z: mix(L.z, a.z, .6)};  
    lot.push({n: 'grzebien', a, h, hk: kC ? atan2(kC.x - h.x, kC.z - h.z) : kat, b: {x: D.kos.x - cos(D.kos.kat) * .1, y: D.kos.y + .06, z: D.kos.z + sin(D.kos.kat) * .1, kat: L.kat - PI / 2 + .35}, t: 0, s: 4.2, po: maszGrzebien});
  }
  function maszGrzebien() { iskry(8, D.kos.x, D.kos.y, D.kos.z, .5); const nowa = !zap.dar; zapisz({dar: 1}); G.efekt('karta'); if (nowa) try { album(ID, KARTA); } catch (e) { console.warn('zatoka_syren album:', e.message); } }
  function pozegnanie() {
    czysc(); zajete = true; etap = 'papa'; tE = 0; poza = 'macha'; mow(T0.koniec, 2.6); const n0 = 2.6; bok = 1; za(1.2, klapnij); za(n0, () => { nurek = 0; bok = 0; mina = 'radosc'; }); za(n0 + .42, () => plusk(poz.x, poz.z, 8, .9)); za(n0 + 1.2, () => plusk(poz.x, poz.z, 16, 1.2)); za(n0 + 3.1, () => plusk(poz.x, poz.z, 20, 1.5));
    za(n0 + N.NURKUJE + .1, () => { nurek = null; wyn = celW = 0; celG = .35; etap = 'po'; tE = 0; zajete = false; mow(SB() ? T0.poKonca : T0.poKoncu, 3.4); });
  }
   
  function wyjdz(cichutko = false) {
    if (!siedzi) return; czysc(); sprzataj(); siedzi = false; etap = 'slady'; celG = celW = 0; if (nurek !== null) { nurek = null; wyn = 0; } poza = wyn > .1 ? 'macha' : 'spoczynek'; mina = 'radosc'; patrz = [0, 0]; tO = 9; tC = 0; W.krag(L.x, L.z, 2, 2.4, .4);
    for (const q of lot.splice(0)) { R.ustaw(q.n, q.b.x, q.b.y, q.b.z, q.b.kat, q.sk ?? 1); q.po?.(); } polozSlady(); if (cichutko) return; G.efekt('skrzyp', {sila: .4}); mow(T0.wyjscie, 2.4);
  }

   
  function halas(dt) {  
    const glosno = (gr.tryb === 'motor' ? gr.v > 1 : gr.v > 4.2) && odl < PROMIEN.slychac;
    if (glosno) { if (sluch > .5 && odl < 26 && t > 1) { powiedziane.delete('cisza'); bylGalop = raz('cisza'); } sluch = 0; if (odl < DALEKO) tO = max(tO, 6); bezruch = 0; return; }
    if ((bezruch += dt) < 4.5) return; if (sluch < .1 && bylGalop && odl < 22) { bylGalop = false; powiedziane.delete('wraca'); raz('wraca'); } sluch = min(1, sluch + dt * .6);
  }
  function czekanie(dt) {
    const bylo = cichoT; cichoT += dt; if (gr.wierci && cichoT > .6) { cichoT = 0; mow(T0.wierci, 2.6); G.efekt('skrzyp', {sila: .5}); W.krag(L.x + C * 1.4, L.z + S * 1.4, 1.5, 2, .5); }
     
    const u = cichoT / PROMIEN.cicho, a = D.trzciny, c = atan2(D.nixe.z - L.z, D.nixe.x - L.x), b = {x: L.x + cos(c) * 2.5 - sin(c) * .35, z: L.z + sin(c) * 2.5 + cos(c) * .35}, w = i => ({x: mix(a.x, b.x, i / 6) + sin(i * 2.1) * .2, z: mix(a.z, b.z, i / 6) + cos(i * 1.7) * .2}), kt = min(6, u * 7 | 0);
    for (let i = 0; i < 7; i++) { const p = w(i), zost = gl((i + 1 - u * 7) * 2), pul = spok() ? 0 : .05 * sin(t * 3 - i * .7); if (zost > .02) W.obrecz(p.x, p.z, (.4 + pul) * (1.25 - .25 * zost), zost, i === kt ? [1, .74, .2] : [1, 1, .94], .16); if (bylo < (i + 1) * PROMIEN.cicho / 7 && cichoT >= (i + 1) * PROMIEN.cicho / 7) W.krag(p.x, p.z, .9, 1.4, .8); }
    if ((tB -= dt) < 0) { tB = .13; const p = w(min(6, u * 7)); W.dodaj({typ: 2, x: p.x + (random() - .5) * .22, y: Y + .03, z: p.z + (random() - .5) * .22, vx: 0, vz: 0, vy: .55 + random() * .4, g: 2.4, r: .05 + random() * .06, s: .7, a: .95, k: [.86, .97, 1]}); }
    celG = .35 + .65 * gl(cichoT / PROMIEN.cicho); if (cichoT > 2 && bylo <= 2) mow(T0.gladko, 2.6); if (cichoT > PROMIEN.cicho) wynurz();
  }
  function oprawaLata(dt) {  
    const s = lato && (siedzi || odl < 40), polud = s && (typeof data === 'function' ? data() : data).getHours() === 12; ciepl += ((s ? polud ? 1.35 : 1 : 0) - ciepl) * (1 - exp(-dt * 1.2)); W.u.uCiepl.value = ciepl + (pora === 'noc' ? .25 : 0);
    if (ciepl > .02) for (let i = 0; i < 3; i++) { const a = atan2(D.nixe.z - L.z, D.nixe.x - L.x) + [-1.25, .55, 1.5][i] + sin(t * .16 + i * 2) * .22, r = 1.35 + i * .3; R.ustaw('wianek' + i, D.nixe.x + cos(a) * r, Y + .012 + sin(t * 1.1 + i) * .008, D.nixe.z + sin(a) * r, t * .1 + i, 1.15 * ciepl); } else if (R.widac('wianek0')) for (let i = 0; i < 3; i++) R.schowaj('wianek' + i);
    if (spok() || odl > 26 && !siedzi) return; if (s && random() < dt * 3.2) iskry(1, D.nixe.x, Y + .2, D.nixe.z, 6, [1, .9, .5]); if (pora === 'noc' && random() < dt * 1.4) iskry(1, D.nixe.x, Y + .3, D.nixe.z, 6, [.86, 1, .5]);
  }
  function loty(dt) {
    for (let i = lot.length - 1; i >= 0; i--) { const q = lot[i]; q.t += dt / q.s; const u = min(1, q.t), e = gl(u);
      if (q.h) {  
        const p = gl(u / .24), k2 = gl((u - .72) / .28), w = [0, 1, 2].map(j => { const o = 'xyz'[j]; return mix(mix(q.a[o], q.h[o], p), q.b[o], k2); }), wis = sin(t * 2) * .02 * p * (1 - k2); R.ustaw('grzebien', w[0], w[1] + wis + .25 * sin(PI * k2), w[2], mix(q.hk + (spok() ? 0 : sin(t * 1.7) * .3 + (1 - p) * 5), q.b.kat, k2), mix(mix(.7, 1.5, p), 1.2, k2), mix(.62 * p, 0, k2)); if (u > .15 && u < .8 && random() < dt * (spok() ? 2 : 13)) iskry(1, w[0], w[1] - .1, w[2], .55); if (u < 1) continue; lot.splice(i, 1); q.po?.(); G.efekt('uderzenie', {...naPlanie(q.b.x, q.b.z), sila: .3}); continue; }
      R.ustaw(q.n, mix(q.a.x, q.b.x, e), mix(q.a.y, q.b.y, e) + 4 * q.luk * u * (1 - u), mix(q.a.z, q.b.z, e), q.b.kat + (spok() ? 0 : (1 - e) * PI * 2 * q.obr), min(1, .4 + u * 3) * (q.sk ?? 1), 0, sin(u * PI) * .5); if (u < 1) continue; lot.splice(i, 1); if (q.po) q.po(); else { G.efekt('uderzenie', {...naPlanie(q.b.x, q.b.z), sila: .3}); } }
    const k = D.kos; R.K.kosmyk.rotation.set(0, k.kat, sin(t * 1.1 + 1) * .05 * (spok() ? .3 : 1), 'YXZ');
  }
  const gdzieChmurka = () => { const b = kC?.pion ? .22 : .82; return {x: poz.x + sin(poz.kat) * b, y: Y + (kC?.pion ? kolA > .1 ? 1.63 : 1.42 : .98), z: poz.z + cos(poz.kat) * b}; };  
  function syrena(dt) {
    wyn += (celW - wyn) * (1 - exp(-dt * (celW > wyn ? 2.4 : 2.1))); if (celW === 0 && wyn < .012) wyn = 0; if (nurek !== null && etap === 'papa') nurek = min(1, nurek + dt / N.NURKUJE);
    if (klap !== null) { const b = klap; klap += dt / .62; if (b < .42 && klap >= .42) { N.pletwa(v3); W.plusk(v3.x, v3.z, spok() ? 4 : 10, .8); G.efekt('chlup', {...naPlanie(v3.x, v3.z), zasieg: 14, sila: .35}); } if (klap > 1) klap = null; }
    const widac = wyn > .003 || nurek !== null || ogonT !== null, noc = pora === 'noc', stoi = nurek === null ? gl((wyn - .55) / .4) : 0; N.siatka.visible = widac; O.siatka.visible = widac && jak !== 'niska' && gladz > .3 && wyn > .45 && nurek === null; lisc += (stoi - lisc) * (1 - exp(-dt * 5)); lisc > .02 ? R.ustaw('liscie', poz.x, Y + .045, poz.z, poz.kat + sin(t * .5) * .06, lisc * 1.15) : R.schowaj('liscie'); if (!widac) return;
    if (stoi > .02) W.obrecz(poz.x, poz.z, .62 + (spok() ? 0 : .02 * sin(t * 1.6)), .75 * stoi, [.93, 1, .97], .1); if (noc) W.blask(poz.x, poz.z, 2.3, .62 * max(stoi, ogonT !== null ? sin(PI * ogonT) : nurek !== null ? 1 - nurek : wyn), [.10, .62, .60]);
    O.u.uMoc.value = gl((gladz - .3) / .4) * gl((wyn - .5) / .4); O.u.uFala.value = (1.4 + 3 * (1 - gladz) + 5 * (1 - gl((wyn - .5) / .45))) * (spok() ? .4 : 1); O.u.uOdl.value = hypot(L.x - poz.x, L.z - poz.z) + 2.2; N.grupa.position.set(poz.x, Y, poz.z); N.grupa.rotation.y = poz.kat; N.grupa.scale.setScalar(ogonT !== null ? duzy : 1);
    N.update(dt, {wyn, nurek, ogon: ogonT, bok, stul, klap, poza, mina, mowi, wolno, patrz: pszcz && !pszcz.odlot ? [0, .9] : patrz, wianek: lato, grzebien: poza === 'czesze', spok: spok(), noc: noc ? 1 : 0, oczyZamk: poza === 'spiewa' ? .72 : mina === 'nixe_ulga' || poza === 'myje' ? .78 : 0});
    if (poza === 'spiewa' && !spok() && (tN -= dt) < 0) { tN = .6; W.nuta(poz.x + (random() - .5) * .5, Y + 1.1, poz.z + (random() - .5) * .5, [.98, .97, .8]); } obrazki(dt);
  }
   
  function obrazki(dt) {
    kolA += (celK * (nurek === null ? 1 : 0) - kolA) * (1 - exp(-dt * 5)); const bz = sin(poz.kat), bx = cos(poz.kat);  
    if (kolA > .02) for (let i = 0; i < 3; i++) { const f = trafy[i], sk = f > 0 && !spok() ? 1 + .08 * sin(t * 5 - i) : 1, d = (1 - i) * .27; W.kolko(poz.x + bz * d + (f < 0 && !spok() ? sin(t * 40) * .012 : 0), Y + 1.2 + (i === 1 ? .05 : 0), poz.z + bx * d, .125 * sk, f, kolA); }
    if (znak) { znak.t += dt; const u = znak.t, a = min(1, u * 5) * min(1, (znak.s - u) * 5); if (u > znak.s) znak = null; else { const c = gdzieChmurka(); W.znak(c.x, c.y + (spok() ? 0 : sin(t * 1.6) * .015), c.z, (kC?.pion ? .29 : .34) * (.7 + .3 * min(1, u * 6)), znak.nr, a); } }
    if (pszcz) { const p = pszcz; p.t += dt; if (p.odlot) { p.y += dt * 1.1; p.x += bz * dt * 1.3; p.z += bx * dt * 1.3; if (p.y > Y + 2.4) { pszcz = null; return; } } else { N.nos(v3); const k = 1 - exp(-dt * (p.t < .9 ? 2.4 : 14)); p.x += (v3.x - p.x) * k; p.y += (v3.y + .035 - p.y) * k; p.z += (v3.z - p.z) * k; if (p.t > 5) p.odlot = true; } const leci = p.odlot || p.t < 1.1; W.znak(p.x, p.y + (leci ? sin(t * 13) * .02 : 0), p.z, .085, ZN.pszczola_lot, 1, leci ? sin(t * 21) * .16 : 0); }
  }
  function tik(dt, g) {
    if (zwolniona) return; dt = min(max(dt, 0), .1); t += dt; tE += dt; if (g) gr = g; odl = hypot(gr.x - srodek.x, gr.z - srodek.z); if (siedzi && gr.tryb !== 'pieszo') wyjdz(true);  
    grupa.visible = siedzi || odl < PROMIEN.budzi; if (!grupa.visible) { if (sluch) { sluch = 0; G.klatka(dt, 0, D.nixe.x, D.nixe.z); } return; }
    halas(dt); for (const p of plan) p.t -= dt; for (let k = 0; k < 8; k++) { const i = plan.findIndex(p => p.t <= 0); if (i < 0) break; plan.splice(i, 1)[0].f(); }
    if (etap === 'slady') { lato = dzis(); slad(dt); } else if (etap === 'cicho') czekanie(dt); else if (etap === 'lodka' && tE > 16) { tE = 4; mow(T0.podpowiedz); } else if (etap === 'echo' && !zajete && (tC += dt) > 11) { tC = 0; mow(T0.czeka[0], 3); }
    gladz += (celG - gladz) * (1 - exp(-dt * (celG > gladz ? .8 : 1.4))); Object.assign(W.lustro, {x: mix(D.nixe.x, L.x, .22), z: mix(D.nixe.z, L.z, .22), r: D.lustroR ?? 6.2, a: gladz}); oprawaLata(dt); loty(dt); syrena(dt); W.tik(dt, spok());
    wola = max(0, wola - dt); { const co = wola > 0 ? 'wola' : etap === 'cicho' ? 'szsz' : null; if (co && (co === pD[0] || pD[1] < .05)) { pD[0] = co; pD[1] += (1 - pD[1]) * (1 - exp(-dt * 9)); } else pD[1] *= exp(-dt * 7); }
    G.klatka(dt, {slady: .85 * sluch, lodka: .6 * sluch, cicho: .6 * sluch, spiew: 1, po: .6}[etap] ?? 0, D.nixe.x, D.nixe.z); if (etap === 'spiew' && G.zyje) G.dz.przycisz?.(9, 1.2);
  }
  polozSlady(); W.tik(0, true);

  return {
    grupa, tik, dotknij, nixe: N, rekwizyty: R, tafla: W, glos: G, miejsca: D, wyjdz,
    get stan() { return {etap, siedzi, wyn, gladz, proba, lato, umie: !!zap.umie, dar: !!zap.dar, slychac: sluch, zajete, ogon: ogonT !== null, bok: N.stan.bok, trafy: [...trafy], znak: znak ? POLA[znak.nr] : null, pszczola: !!pszcz}; },
    get siedzi() { return siedzi; },
     
    akcje() {
      if (!siedzi) return gr.tryb === 'pieszo' && przyLodce() ? [['nixe_wsiadz', AKCJE.wsiadz, 'Enter', true]] : gr.tryb === 'pieszo' && przyKamieniu() ? [['nixe_kamien', AKCJE.kamien, '']] : []; const w = ['nixe_wyjdz', AKCJE.wyjdz, 'Esc'];
      if (etap === 'lodka' && !lato) return [['nixe_cicho', AKCJE.cicho, 'Enter', true], w]; if (etap === 'echo' && !zajete && !SB()) return [['nixe_przepraszam', AKCJE.przepraszam, 'Enter', true], w]; return [w];
    },
     
    akcja(id) { if (!/^nixe_/.test(id)) return false; if (id === 'nixe_wsiadz') { if (!siedzi && przyLodce()) wsiadz(); } else if (id === 'nixe_kamien') { if (!siedzi && przyKamieniu()) dotknij(); } else if (id === 'nixe_wyjdz') wyjdz(); else if (id === 'nixe_cicho') cicho(); else if (siedzi) wolaj(id === 'nixe_hop' ? 'hop' : 'przepraszam'); return true; },
     
    siedzenie: () => ({x: L.x, y: (L.y ?? Y) + (L.lawka ?? .36), z: L.z, kat: atan2(-(D.nixe.z - L.z), D.nixe.x - L.x)}),
     
    pozuj: J => { if (siedzi) pozuj(J, pD[0], pD[1]); },
     
    kadr(cel, na, pion = false) {
      if (!siedzi) { kC = null; return false; } const dx = D.nixe.x - L.x, dz = D.nixe.z - L.z, d = hypot(dx, dz) || 1, ux = dx / d, uz = dz / d;
      const [a, b, h, na0, nb, nh, fov] = KADRY[pion ? 'pion' : 'poziom'][wola > .3 ? 'wola' : etap === 'dar' && lot.some(q => q.h && q.t > .6) ? 'zguby' : KADR[etap] || 'blisko'], w = d - 3.3;  
      cel.set(L.x + ux * (a + (a > .5 ? w : 0)) - uz * b, Y + h, L.z + uz * (a + (a > .5 ? w : 0)) + ux * b); na.set(D.nixe.x + ux * na0 - uz * nb, Y + nh, D.nixe.z + uz * na0 + ux * nb); kC = {x: cel.x, y: cel.y, z: cel.z, nx: na.x, ny: na.y, nz: na.z, lx: uz * (pion ? .45 : 1), lz: -ux * (pion ? .45 : 1), pion}; return fov;
    },
    ustawJakosc(j) { jak = j; if (N.kontur) N.kontur.visible = j !== 'niska'; }, ustawPore(p) { pora = p; },
     
    async przygotuj(r, kam) {
      const S4 = [grupa, N.siatka, W.siatka, O.siatka], st = S4.map(q => q.visible), vp = r.getViewport(new T.Vector4()), pokaz = () => { for (const q of S4) q.visible = true; W.g.instanceCount = 1; };
      try { pokaz(); if (r.compileAsync) await r.compileAsync(scena, kam); pokaz(); r.setViewport(0, 0, 2, 2); r.render(scena, kam); } finally { r.setViewport(vp); S4.forEach((q, i) => { q.visible = st[i]; }); W.g.instanceCount = 0; }
    },
     
    zapomnij() { zap = {}; if (pamiec) pisz(zap); G.umie = false; powiedziane.clear(); for (const [n] of ZGUBY) R.schowaj(n); polozSlady(); },
    zwolnij() { if (zwolniona) return; zwolniona = true; czysc(); G.zniszcz(); grupa.removeFromParent(); O.zniszcz(); N.zniszcz(); R.zniszcz(); W.zniszcz(); }
  };
}
export {ID, KARTA};
