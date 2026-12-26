 
 
 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {M, trasa, rzutNaLinie} from '../mapa.js';
import {Model, ton} from '../../postacie/rdzen.js';
import {Pogon} from './pogon.js';
import {LIST_CROSS} from './teksty.js';
const {sin, cos, atan2, hypot, max, PI} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v;
export const NAPIS = {dogon: 'Dogoń załogę'};
export const ZASIEG = {przycisk: 6.5, daleko: 85};
const CZARNY = '#1d1a24', BIALY = '#f4efe2', DREWNO = '#8a6a48', BLACH = '#a3b2bf', ZLOTO = '#e8b83a';

 
export function miejsceFlagi(sw) {
  const t = trasa('motocross'), Sp = t.splajn, sil = M.budynki.find(b => b.id === 'silosy').obrys; let naj = {d: 1e9};
  for (let s = 0; s < Sp.dl; s += 1.5) { const w = Sp.w(s), r = rzutNaLinie(w.x, w.y, sil, true); if (r.d < naj.d) naj = {d: r.d, s, w, q: r}; }
  const {w, q, d} = naj, nx = (w.x - q.x) / d, ny = (w.y - q.y) / d, odSciany = 3.2, x = q.x + nx * odSciany, y = q.y + ny * odSciany;
  return {x, y, z: sw.grunt(x, y), nx, ny, yaw: atan2(ny, nx) + PI / 2, torS: naj.s, odTor: d - odSciany};
}

 
export function stworzModel() {
  const m = new Model(), K = m.K, FY = 2.78, FH = .88; m.kosc('korzen', null, [0, 0, 0]); m.kosc('drzewce', 'korzen', [0, 0, 0]); m.kosc('f1', 'drzewce', [.04, FY, 0]); m.kosc('f2', 'f1', [.44, FY, 0]); m.kosc('f3', 'f2', [.84, FY, 0]); m.kosc('puszka', 'korzen', [.75, 0, .25]); for (let i = 0; i < 3; i++) { m.kosc('ch' + i, 'korzen', [0, 0, 0]); m.kosc('gw' + i, 'korzen', [0, 0, 0]); }
   
  for (const [x, z, r, h, k] of [[0, 0, .3, .17, '#8d8780'], [.25, .12, .17, .12, '#a39d94'], [-.2, .2, .15, .1, '#79736d'], [.1, -.26, .15, .1, '#948e86']]) m.kula([x, h * .35, z], [r, h, r * .9], k, 'korzen', {nx: 8, ny: 5});
   
  m.rura([[0, .02, .06], [.5, .04, .052], [1.6, .036, .042], [2.6, .032, .036], [3.5, .028, .03], [3.56, .05, .05]].map(([y, a, b], i) => ({p: [0, y, 0], a, b, k: i > 4 ? '#e8b83a' : ton(DREWNO, 1 - y * .05), w: 'drzewce', os: [0, 1, 0]})), 7, {bok: [1, 0, 0]});
   
  const seg = (nm, x0, x1) => { const G = (x, y, z) => [x, y + FY, z]; m.plyta([[x0, 0], [x1, 0], [x1, FH], [x0, FH]], .028, CZARNY, nm, {gdzie: G, faza: .006}); for (const [y0, y1] of [[0, .07], [FH - .07, FH]]) m.plyta([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], .036, ZLOTO, nm, {gdzie: G, faza: .004}); if (nm === 'f3') m.plyta([[x1 - .06, 0], [x1, 0], [x1, FH], [x1 - .06, FH]], .036, ZLOTO, nm, {gdzie: G, faza: .004}); };
  seg('f1', .04, .44); seg('f2', .44, .84); seg('f3', .84, 1.24);
  for (const s of [-1, 1]) {
    const z = s * .022, cx = .64, cy = FY + FH / 2 + .02, a = .24, b = .3;
    for (const [P, Q] of [[[cx - a, cy - b], [cx + a, cy + b]], [[cx - a, cy + b], [cx + a, cy - b]]]) { m.rura([P, Q].map(([x, y]) => ({p: [x, y, z], a: .028, b: .028, k: BIALY, w: 'f2'})), 5, {bok: [0, 0, 1]}); for (const e of [P, Q]) m.kula([e[0], e[1], z], [.045, .045, .03], BIALY, 'f2', {nx: 6, ny: 4}); }
    m.kula([cx, cy + .03, z + s * .004], [.17, .18, .03], BIALY, 'f2', {nx: 12, ny: 8}); m.kula([cx, cy - .14, z + s * .004], [.095, .068, .028], BIALY, 'f2', {nx: 8, ny: 5});
    for (const o of [-1, 1]) m.kula([cx + o * .07, cy + .06, z + s * .03], [.044, .054, .016], '#14121a', 'f2', {nx: 8, ny: 6});
    m.kula([cx, cy - .02, z + s * .03], [.018, .03, .012], '#14121a', 'f2', {nx: 6, ny: 4}); for (let i = -1; i <= 1; i++) m.kula([cx + i * .04, cy - .175, z + s * .03], [.011, .032, .01], '#14121a', 'f2', {nx: 5, ny: 3});
  }
   
  { const w = 'puszka', X = .75, Z = .25; m.rura([[.0, .095, BLACH], [.01, .11, ton(BLACH, 1.1)], [.2, .11, BLACH], [.215, .118, ton(BLACH, 1.2)], [.225, .105, ton(BLACH, .9)]].map(([y, r, k]) => ({p: [X, y, Z], a: r, b: r, k, w, os: [0, 1, 0]})), 10, {bok: [1, 0, 0]});
    m.rura([[.2, .036, '#f3e6c4'], [.3, .04, '#fbf1d6'], [.4, .036, '#f3e6c8'], [.43, .02, '#e6d6ae']].map(([y, r, k]) => ({p: [X + (y - .2) * .22, y, Z], a: r, b: r, k, w, os: [0, 1, 0]})), 7, {bok: [1, 0, 0]});
    m.rura([[.31, .044, '#c9402e'], [.325, .046, '#c9402e'], [.34, .044, '#c9402e']].map(([y, r, k]) => ({p: [X + (y - .2) * .22, y, Z], a: r, b: r, k, w, os: [0, 1, 0]})), 7, {bok: [1, 0, 0]}); m.kula([X, .1, Z + .108], [.034, .055, .012], '#1d1a24', w, {nx: 6, ny: 4}); m.kula([X, .1, Z + .114], [.02, .028, .008], BIALY, w, {nx: 6, ny: 4}); }
   
  for (let i = 0; i < 3; i++) { const w = 'ch' + i;
    m.plyta([[-.34, -.16], [.34, -.16], [0, .42]], .026, CZARNY, w, {faza: .008}); m.plyta([[-.34, -.16], [.34, -.16], [.32, -.1], [-.32, -.1]], .034, ZLOTO, w, {faza: .004}); m.kula([0, -.02, 0], [.11, .07, .1], CZARNY, w, {nx: 6, ny: 4}); for (const [x, y] of [[-.17, -.04], [.17, -.04], [0, .17], [0, .06], [-.08, .1], [.08, .1]]) m.kula([x, y, .016], [.034, .034, .012], BIALY, w, {nx: 5, ny: 3});
     
    const g = 'gw' + i; m.plyta(Array.from({length: 10}, (_, j) => { const a = j * PI / 5 + PI / 2, r = j % 2 ? .11 : .27; return [cos(a) * r, sin(a) * r]; }), .05, '#ffd21f', g, {faza: .012}); m.plyta(Array.from({length: 10}, (_, j) => { const a = j * PI / 5 + PI / 2, r = j % 2 ? .05 : .13; return [cos(a) * r, sin(a) * r]; }), .062, '#fff3a8', g, {faza: .006}); }
  const siatka = m.gotowe({nazwa: 'siwobrody_crossowcy', kontur: .012, rim: .5, skala: 1.6, cien: true, daleko: 1100}); siatka.frustumCulled = false;
  return {siatka, K, trojkaty: m.trojkaty, zniszcz() { m.zniszcz(); }};
}

const WYGLAD = [
  [{barwy: {k: '#2a2730', d: '#e6dfcc', a: '#c9432b'}}, {stroj: 'cross', nakrycie: 'chustka', kask: '#17141d', pasek: '#ece4cf', bluza: '#a1332b', wstawka: '#ece4cf', wzor: 'paski', bluza2: '#ece4cf', spodnie: '#2a2c3a', buty: '#3b2a22', rekawice: '#2b2630', wzrost: 'nastolatka', fryzura: 'potargane', wlosy: '#5a3f2a', skora: '#e3ad86', piegi: false, rzesy: false, brwi: '#3a2a1e'}],
  [{barwy: {k: '#33303c', d: '#e0d4b8', a: '#e0a82a'}}, {stroj: 'cross', nakrycie: 'chustka', kask: '#17141d', pasek: '#ece4cf', bluza: '#2f4f86', wstawka: '#ece4cf', wzor: 'paski', bluza2: '#e9e2d0', spodnie: '#3a2f2a', buty: '#2f2420', rekawice: '#2b2630', wzrost: 'nastolatka', fryzura: 'rwana', wlosy: '#c8a25e', skora: '#f0c19a', piegi: false, rzesy: false, brwi: '#8a6a3a'}]];

export async function wepnij(gra, S, {lekko = false, dz} = {}) {
  const {scena, sw, J} = gra, F = miejsceFlagi(sw), v1 = new T.Vector3(), Y = new T.Vector3(0, 1, 0);
  const px = F.x - OX, pz = OY - F.y, py = F.z;  
  const G = new T.Group(); G.name = 'siwobrody_cross'; const R = stworzModel(); G.add(R.siatka); G.position.set(px, py, pz); G.rotation.y = F.yaw; scena.add(G); G.visible = false;
   
  const puszka = (() => { const a = F.yaw, x = .75, z = .25; return {x: F.x + x * cos(a) + z * sin(a), y: F.y + x * sin(a) - z * cos(a)}; })();
  let gwFlaga = null, gwPuszka = null, wiatr = 0, bad = 0, pog = null, ch = [], zaloga = null, koniecProsba = null;
  const d = (n, o) => { try { S.d(n, o); } catch {   } }, gdzieGracz = () => gra.J.a, odl = () => hypot(gdzieGracz().x - puszka.x, gdzieGracz().y - puszka.y);
  const widocznosc = () => { G.visible = odl() < ZASIEG.daleko || !!pog; };
   
  async function zbudujZaloge() {
    if (zaloga) return zaloga; const {MODELE} = await import('../../postacie/gry.js'), g = new T.Group(); g.name = 'siwobrody_zaloga'; scena.add(g); const L = [];
    for (let i = 0; i < 2; i++) { const [mo, ja] = WYGLAD[i], m = MODELE.motor(mo), j = MODELE.jezdziec(ja), n = {m, j, s: {t: i * 2.3}, i}; for (const q of [m, j]) { q.grupa.traverse(o => { if (o.isMesh && !o.userData.kontur && o.material.emissive) { o.material.emissive.set('#5a3a34'); o.material.emissiveIntensity = gra.STR?.obraz?.bohaterMin ?? .3; } }); g.add(q.grupa); } L.push(n); }
    zaloga = {g, L, zwolnij() { for (const n of L) for (const q of [n.m, n.j]) { q.grupa.removeFromParent(); try { q.zniszcz(); } catch {   } } g.removeFromParent(); }}; return zaloga;
  }
  function rysujZaloge(dt) {
    if (!zaloga || !pog) return; for (const n of zaloga.L) { const s = n.s, q = pog.zaloga[n.i], {m, j} = n; for (const k of ['x', 'y', 'z', 'kat', 'pochyl', 'przechyl', 'v', 'vz', 'skret', 'kolo', 'uP', 'uT', 'kierownica', 'gaz']) s[k] = q[k] ?? 0; s.t += dt; s.wPow = false; s.radosc = q.radosc; s.chod = q.v > .3 ? 1 : 0; s.faza = 0; s.przysiad = 0; s.miekko = 0; s.poslizg = 0; s.czasPow = 0; s.potk = s.deba = s.gleb = 0; s.patrz = 0; s.niecierpliwy = 0;
      m.grupa.position.set(s.x - OX, s.z, OY - s.y); m.grupa.rotation.set(s.przechyl, s.kat, s.pochyl, 'YZX'); m.ustaw(s, dt); m.grupa.updateMatrixWorld(true); const g = j.grupa; m.kotwice.siodlo.getWorldPosition(v1); g.position.set(0, -.6, 0).applyQuaternion(m.grupa.quaternion).add(v1); g.quaternion.copy(m.grupa.quaternion); j.ustaw(s, dt, 'motor', m.kotwice); }
  }
   
  const poz = i => R.K['ch' + i], gw = i => R.K['gw' + i], chowaj = i => { poz(i).scale.setScalar(.001); gw(i).scale.setScalar(.001); ch[i] = null; };
  for (let i = 0; i < 3; i++) chowaj(i);
  const kladz = (i, c) => { const k = poz(i); ch[i] = {c, t: 0, lot: 0}; k.rotation.order = 'YXZ'; k.scale.setScalar(1.6); gw(i).scale.setScalar(1.4); };
  function ruchChustek(dt) {
    const a = J.a;
    for (let i = 0; i < 3; i++) { const e = ch[i]; if (!e) continue; const k = poz(i), c = e.c; e.t += dt;
      if (c.stan === 'lezy') { const x = c.x - OX, z = OY - c.y, y = c.z + .05 + .015 * sin(e.t * 5 + i); k.position.set(x - px, y - py, z - pz).applyAxisAngle(Y, -F.yaw); k.rotation.set(-PI / 2 + .12 * sin(e.t * 3.1 + i), 0, c.kat); const q = gw(i); q.position.set(x - px, y - py + 1.15 + .12 * sin(e.t * 3 + i), z - pz).applyAxisAngle(Y, -F.yaw); q.rotation.set(0, e.t * 2.2 - F.yaw, 0); }
      else if (c.stan === 'zebrana') { e.lot += dt; const u = kl(e.lot / .5, 0, 1), x = c.x + (a.x - c.x) * u - OX, z = OY - (c.y + (a.y - c.y) * u), y = c.z + .1 + (a.z + 1.6 - c.z) * u * u + sin(u * PI) * .6; k.position.set(x - px, y - py, z - pz).applyAxisAngle(Y, -F.yaw); k.rotation.set(-PI / 2 + u * 3, 0, c.kat + u * 9); k.scale.setScalar(max(.001, 1.6 * (1 - u * .85))); gw(i).scale.setScalar(max(.001, 1.4 * (1 - u * 3))); if (u >= 1) chowaj(i); } }
  }
   
  async function start() {
    if (pog || !S.moze() ) return; try { await zbudujZaloge(); } catch (e) { console.warn('crossowcy: zaloga', e); gra.bledy?.push('crossowcy: ' + e.message); return; } if (!S.moze()) return;
    gra.zacznij('motocross', {kto: 'motor'}); if (!gra.Z || gra.stan !== 'zawody') return;
    pog = Pogon.przejmij(gra.Z, {chustka: (i, c) => { kladz(i, c); d('klik'); }, zebrana: (i, n) => { d(n === 3 ? 'sukces' : 'punkt', {sila: .6}); }, macha: () => { d('czysto'); }, koniec: ok => { koniecProsba = ok ? 'ok' : 'nie'; }});
    gra.hud?.podpowiedz?.('Dogoń załogę i zbierz trzy chustki.', 6); widocznosc(); zaloga.g.visible = true; G.visible = true;
  }
  function posprzataj() { for (let i = 0; i < 3; i++) chowaj(i); if (zaloga) zaloga.g.visible = false; pog = null; koniecProsba = null; ch = []; }
  function pokazListIStart() { zbudujZaloge().catch(() => {});   if (S.ma('crossowcy') || S.get('listCross')) return start(); S.ustaw('listCross', 1); S.lista(LIST_CROSS, {dalej: start}); }
  const modul = {
    akcje() { if (pog || odl() > ZASIEG.przycisk || gra.Z) return null; return [['sb_dogon', NAPIS.dogon, 'Enter', true]]; },
    akcja(id) { if (id !== 'sb_dogon') return false; if (odl() <= ZASIEG.przycisk + 1.5 && !pog) pokazListIStart(); return true; },
    tik(dt) {
      if (!R.siatka.parent) return; const blisko = odl() < ZASIEG.daleko || !!pog; if (G.visible !== blisko) G.visible = blisko; if (!blisko) return;
      try {
        wiatr += dt; R.K.f1.rotation.y = .16 * sin(wiatr * 2.3); R.K.f2.rotation.y = .22 * sin(wiatr * 2.3 - 1.1); R.K.f3.rotation.y = .3 * sin(wiatr * 2.3 - 2.2); R.K.f1.rotation.z = .03 * sin(wiatr * 1.7);
        if (!gwFlaga && S.gw) { gwFlaga = S.gw.dodaj(px, py + 3.85, pz, {rozmiar: 1.25, ile: 2}); gwPuszka = S.gw.dodaj(puszkaSw().x, py + .45, puszkaSw().z, {rozmiar: 1, ile: 1}); }
        if (pog) {
          if (gra.Z !== pog || gra.stan === 'jazda') { posprzataj(); return; }
          if (koniecProsba) { const ok = koniecProsba === 'ok'; koniecProsba = null; const Z = pog; pog = null; try { gra.zakoncz(); } catch (e) { console.warn('crossowcy zakoncz', e); } for (let i = 0; i < 3; i++) chowaj(i); zaloga.g.visible = false; if (ok) S.daj('crossowcy'); return; }
          rysujZaloge(dt); ruchChustek(dt);
        }
      } catch (e) { if (!bad++) { console.warn('crossowcy', e); gra.bledy?.push('crossowcy: ' + e.message); } }
    },
    async przygotuj(r, kam) {  
      const was = G.visible; G.visible = true; try { for (let i = 0; i < 3; i++) { poz(i).scale.setScalar(1); gw(i).scale.setScalar(1); } if (r.compileAsync) await r.compileAsync(scena, kam); } finally { for (let i = 0; i < 3; i++) chowaj(i); G.visible = was; }
    },
    zwolnij() { posprzataj(); zaloga?.zwolnij(); R.siatka.removeFromParent(); R.zniszcz(); G.removeFromParent(); },
    dev: {F, G, R, puszka, get pog() { return pog; }, get zaloga() { return zaloga; }, start, zbudujZaloge, rysujZaloge, start0: start, pokazListIStart, miejsce: () => ({x: F.x, y: F.y, puszka})}};
  function puszkaSw() { return {x: puszka.x - OX, z: OY - puszka.y}; }
  S.cross = modul; S.dodaj(modul);
  return modul;
}
