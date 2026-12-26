 
 
 
import {Vector3} from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {SCENA} from '../miejsca/zatoka.js';
import {Dymki} from '../../fabula/dymki.js';
import {zatokaSyren} from './index.js';
import {obrazGrzebien, portretSyreny, doAlbumu, KARTA, ID} from './album.js';
import {T0} from './teksty.js';
import {ozdob} from './znaki.js';
import {U} from '../styl.js';
const {hypot, min, abs, PI, sin, cos, exp} = Math, RAD = PI / 180, nic = document.createElement('canvas');
const STYL = `.hud .akcja.nixe-wyjdz{position:fixed;top:calc(12px + env(safe-area-inset-top));right:calc(12px + env(safe-area-inset-right));min-height:0;width:52px;height:52px;padding:0;display:flex;align-items:center;justify-content:center}
@media (max-width:480px){.hud .akcja[data-nixe]:not(.nixe-wyjdz){padding:8px 9px 9px;font-size:16px}.hud .akcja[data-nixe] small{display:none}.hud .akcja[data-nixe]:not(.nixe-wyjdz) canvas{margin:-6px 5px -5px -3px!important}}
.wSyrenie .hud .skok,.wSyrenie .hud .galka,.wSyrenie .hud .pk,.wSyrenie .hud .dlon,.wSyrenie .hud .lotS,.wSyrenie .hud .podp,.wSyrenie .hud .miejsce,.wSyrenie .hud .rog>:nth-child(2),.wSyrenie .fab .cel,.wSyrenie .fab .skroty,.wSyrenie .fab .kieszen{visibility:hidden!important;pointer-events:none!important}
.wSyrenie .hud .akcje{left:0;right:0;justify-content:center!important;padding:0 14px!important;bottom:calc(18px + var(--sd))!important}
body.wSyrenie .fab .gora{top:calc(12px + env(safe-area-inset-top))!important}@media (orientation:portrait){body.wSyrenie .fab .gora{top:calc(76px + env(safe-area-inset-top))!important}}`;  

 
export function uklad(M, wys, S = SCENA, {odLodki = 3.5, trzciny = [151, -13.8], zapros = [152.6, -9.5]} = {}) {
  const Y = M.jezioro, p = (x, y, z = Y) => ({x: x - OX, y: z, z: OY - y}), [lx, ly] = S.lodka, [kx, ky] = S.kamien, kat = S.lodkaKat * RAD, cel = [lx + cos(kat) * 9, ly + sin(kat) * 9], ux = cos(kat), uy = sin(kat), podl = Math.max(Y + S.podloga, wys(lx, ly) + .19), L = (a, b, h, k = 0) => ({...p(lx + ux * a + uy * b, ly + uy * a - ux * b, podl + h), kat: kat + k});  
  return {srodek: p(...S.srodek), poziomWody: Y, kat, miejsca: {nixe: p(lx + ux * odLodki, ly + uy * odLodki), lodka: {...p(lx, ly, podl), kat, lawka: .3, r: 3.2}, zguby: [L(.72, -.2, .02, 2.6), L(1.05, .16, .02, 2.2), L(.62, .32, .36, .06)], kosmyk: L(.95, -.63, .47), kamien: p(kx, ky, wys(kx, ky) + .76), trzciny: p(...trzciny), zapros: p(...zapros)}};
}

export async function wepnijZatoke(gra, {hud = null, st = null, dz = () => gra.dzwiek, M, lekko = false, stopien = 0} = {}) {
  if (stopien > 1 || gra.syrena) return gra.syrena || null;  
  const {J, sw, kam} = gra, wys = (x, y) => sw.wysokosc?.(x, y) ?? sw.grunt(x, y), {srodek, poziomWody, kat, miejsca} = uklad(M, wys), W = await import('../../gra/wyglad.js').catch(() => null); let dymki = null;
  const D = () => dymki ||= new Dymki(document.body, {portrety: {syrena: portretSyreny, echo: nic, gracz: m => { try { return W?.portrety(gra.wyglad)?.gracz?.(m); } catch { return null; } }}}), fab = () => gra.op?.wl ? gra.op.F : null;
  const tekst = ({kto, tekst: t, mina}) => { const F = fab()?.dymki, k = {kto, tekst: t, mina, strona: kto === 'narrator' || kto === 'echo' ? 'brak' : 'lewa'};
    if (!Z.siedzi) { if (!wolno() || hud?.podp && !hud.podp.classList.contains('nie')) return false; if (F) { if (F.gora.childElementCount || F.kolejka?.length || F.dlg || F.film) return false; F.okrzyk(k); return; } D().gora.replaceChildren(); D().okrzyk(k); return; }  
    if (F) F.gora.replaceChildren(); D().gora.replaceChildren(); D().okrzyk(k); };
   
  const dopiszAlbum = () => { const F = fab(); if (!F?.stan?.osada || F.stan.osada[ID] || !doAlbumu(F)) return false; F.zapis?.teraz?.(); return true; };
  const album = () => { dopiszAlbum(); setTimeout(() => D().odznaka({obraz: obrazGrzebien(), nad: 'Nowa strona w albumie', tytul: KARTA.tytul, opis: KARTA.dziecko}), 3600); };
  const Z = zatokaSyren({scena: gra.scena, srodek, poziomWody, kat, miejsca, dzwiek: null, tekst, album, jakosc: lekko ? 'niska' : 'wysoka', spokojnie: () => gra.zap?.ust?.kolysz === false || matchMedia('(prefers-reduced-motion: reduce)').matches, siwobrody: () => { const S = gra.siwobrody; return S ? {ma: id => S.ma(id), daj: id => S.daj(id), kalosze: () => { if (!S.get('kalosze')) S.ustaw('kalosze', 1); }} : null; }  });
  hud ??= gra.hud || gra.zero?.hud; st ??= gra.st; if (!document.getElementById('nixe-styl')) document.head.append(Object.assign(document.createElement('style'), {id: 'nixe-styl', textContent: STYL}));
  const cel = new Vector3(), na = new Vector3(), pat = new Vector3(), oko = new Vector3(), LP = {x: miejsca.lodka.x + OX, y: OY - miejsca.lodka.z}; let moja = false, skad = null, ruch = 0, bylo = false, bad = 0, fov = 50, ciem = 0;
   
  const spokoj = () => (gra.stan === 'jazda' || gra.stan === 'pauza') && !gra.Z && !gra.dom?.wl && !gra.op?.zajeta && !gra.op?.film && !gra.op?.rytmem && !fab()?.rytm && !gra.zero?.zajeta && !gra.zajeta && !gra.kreator?.wl && !J.przej, wolno = () => gra.stan === 'jazda' && spokoj();
   
  const zaprasza = () => wolno() && !fab()?.celTeraz?.zar;
  const przyciski = () => Z.siedzi ? wolno() ? Z.akcje() : [] : zaprasza() ? Z.akcje() : [];
  const f0 = hud?.ustawAkcje; if (f0 && !hud.syrena) { hud.syrena = true; hud.ustawAkcje = L => { if (Z.siedzi) L = przyciski();   const w = f0.call(hud, L), B = hud.akcje?.children; if (B?.length === L.length) L.forEach((q, i) => { if (/^nixe_/.test(q[0])) ozdob(B[i], q[0]); }); return w; }; }
  if (st?.na && !st.syrena) { st.syrena = true; const n0 = st.na; st.na = a => { if (Z.siedzi && wolno() && !hud?.ek) { if (a === 'ok') { const w = Z.akcje().find(q => q[3]); if (w) Z.akcja(w[0]); return; } if (['wsiadz', 'prowadz', 'kamera', 'restart'].includes(a)) return; } return n0(a); }; }  
  const op = gra.op; if (op?.klatka && !op.syrena) { op.syrena = true; const k0 = op.klatka, z0 = op.zapiszPoz;  
    op.klatka = function (...a) { if (!moja) return k0.apply(this, a); gra.obcaKamera = false; const w = k0.apply(this, a); if (!gra.obcaKamera) gra.obcaKamera = true; else moja = false; return w; };
    if (z0) op.zapiszPoz = function (...a) { if (!Z.siedzi) return z0.apply(this, a); }; }  
  function kamera(dt) {  
    const pion = innerHeight > innerWidth, f0 = spokoj() && Z.kadr(cel, na, pion), pw = f0 && !pion ? 2 / RAD * Math.atan(Math.tan(f0 * RAD / 2) * min(1.3, Math.max(1, 1.75 * innerHeight / innerWidth))) : f0;   if (!pw) { if (moja) { moja = false; gra.obcaKamera = false; gra.kamera?.skocz?.(J.a); gra.nowyCien?.(); } return; } if (gra.obcaKamera && !moja) return;
    const nowa = !moja, t = nowa ? 1 : 1 - exp(-dt * 3.2); if (nowa) { moja = gra.obcaKamera = true; pat.copy(na); oko.copy(cel); fov = pw; gra.nowyCien?.(); } oko.lerp(cel, t); pat.lerp(na, min(1, t * 1.5)); fov += (pw - fov) * t; kam.position.copy(oko); kam.up.set(0, 1, 0); kam.lookAt(pat); if (abs(kam.fov - fov) > .05) { kam.fov = fov; kam.updateProjectionMatrix(); } kam.updateMatrixWorld(); if (nowa) gra.rosliny?.aktualizuj?.(kam, true);
  }
  const postac = () => J.obok?.kto === 'motor' ? gra.G?.cross : gra.G?.jezdziec;  
   
  function pilnujPozy() { const j = postac()?.jezdziec; if (!j?.update || j.nixe) return; const f = j.update; j.nixe = true; j.update = function (...a) { const w = f.apply(this, a); try { Z.pozuj(j); } catch (e) { if (!bad++) console.warn('zatoka_syren poza', e); } return w; }; }
  const ciemno = () => { const k = U.uNGora.value; return .21 * k.r + .72 * k.g + .07 * k.b < .09; };  
   
  function odstawWierzchowca() { const k = J.obok, [x, y, a] = SCENA.kon || []; if (!k || x == null) return; J.jakWolny = 'stoi'; J.slad = []; for (let i = 0; i < 40; i++) { const q = i * 2.4, r = i * .22, X = x + cos(q) * r, Y = y + sin(q) * r; if (sw.odSciany(X, Y).d > 1 && sw.woda(X, Y) < sw.grunt(X, Y)) { k.ustaw(X, Y, a * RAD); return; } } }
   
  function zMania(s, dt) { const g = postac(), d = g?.duzy, m = g?.maly; if (!d?.grupa || !m?.grupa) return; const w = J.pieszy; d.grupa.visible = true; d.grupa.position.set(-.04, 0, -.27); d.grupa.quaternion.identity(); m.grupa.position.set(.06, .02, .3); d.ustaw({...w, v: 0, chod: 0, t: ciem, wPow: false, siedzi: SIE}, dt, 'pieszo'); }
  function wsiadl() { const p = J.pieszy; skad = [p.x, p.y]; ruch = 0; st?.puscWszystko?.(); document.body.classList.add('wSyrenie'); odstawWierzchowca();
    p.krok = function (dt, we) { if (!Z.siedzi || J.tryb !== 'pieszo') { delete p.krok; return p.krok(dt, we); } p.palec = hypot(we.kx || 0, we.ky || 0); p.v = p.vx = p.vy = p.vz = p.gleb = 0; p.wPow = false; p.chod = 0; p.przysiad = p.przysiadV = p.miekko = 0; }; }  
  function wysiadl() { const p = J.pieszy; delete p.krok; p.palec = 0; document.body.classList.remove('wSyrenie'); st?.puscWszystko?.(); if (skad && J.tryb === 'pieszo') { [p.x, p.y] = skad; p.v = p.vx = p.vy = 0; p.z = sw.grunt(...skad); } skad = null; }
  gra.na?.('teleport', () => { if (Z.siedzi) { skad = null; Z.wyjdz(true); } });  
  function klatka(dt) {
    ciem += dt; pilnujPozy(); Z.ustawPore(ciemno() ? 'noc' : 'dzien'); if (Z.stan.dar) dopiszAlbum(); const d = dz?.(); if (d && Z.glos.dz !== d) Z.glos.dz = d; const a = J.a, p = J.pieszy; let wierci = false;
    if (Z.siedzi) { if (!bylo) wsiadl();  
      if (J.tryb === 'pieszo') { wierci = p.palec > .3; ruch = wierci ? ruch + dt : 0; if (ruch > 3 || !spokoj()) Z.wyjdz(true); else { const s = Z.siedzenie(); p.x = LP.x; p.y = LP.y; p.z = s.y - SIE; p.kat = s.kat; const m = postac()?.grupa; m?.position.set(s.x, s.y - SIE, s.z); m?.rotation.set(0, s.kat, 0); zMania(s, dt); } } }
    if (bylo && !Z.siedzi) wysiadl(); bylo = Z.siedzi;
    Z.tik(dt, {x: a.x - OX, z: OY - a.y, v: a.v || 0, tryb: J.tryb, wierci}); if (bylo && !Z.siedzi) { wysiadl(); bylo = false; } kamera(dt);
  }
  const stary = gra.zywy || {akcje: () => [], akcja: () => false, update() {}, siedzi: null};  
  gra.zywy = Object.create(stary, {
    akcje: {value: (tryb, zajete = 0) => { const L = przyciski(); return Z.siedzi ? L : [...L, ...stary.akcje(tryb, zajete + L.length)]; }, configurable: true},
    akcja: {value: (a, ok) => { if (ok) { const w = przyciski().find(q => q[3]); if (w) return Z.akcja(w[0]); } return typeof a === 'string' && /^nixe_/.test(a) ? (Z.siedzi || zaprasza()) && Z.akcja(a) || true : stary.akcja(a, ok); }, configurable: true},
    siedzi: {get: () => Z.siedzi ? SIE : stary.siedzi, configurable: true},
    update: {value: (dt, ...r) => { stary.update?.(dt, ...r); try { klatka(dt); } catch (e) { if (!bad++) { console.warn('zatoka_syren', e); gra.bledy?.push('zatoka_syren: ' + e.message); } try { if (Z.siedzi) Z.wyjdz(true); if (bylo) { bylo = false; wysiadl(); } if (moja) { moja = false; gra.obcaKamera = false; gra.kamera?.skocz?.(J.a); } } catch {   } } }, configurable: true}});
  gra.syrena = Z; await Z.przygotuj(gra.r, kam); return Z;
}
 
const SIE = .33;
export {T0};
