 
 
 
 
 
 
 
 
import * as T from '../lib/three.module.js';
import * as S from './styl.js';
import {OX, OY} from './kit.js';
import {M} from './mapa.js';
import {Zbior, Widok, ustawGrunt} from './miejsca/baza.js';
import {ZASLONY} from './zaslony.js';
import {plomienie, kleby} from './miejsca/ogien.js';
import {dolozKolizje} from '../gra/poprawki.js';

const {max, min, hypot} = Math, V3 = () => new T.Vector3();

 
export const MODULY = [
  {id: 'maszyny', plik: './maszyny/index.js', srodek: [224, 157], zasieg: 150, mapa: /^pm_/, trasy: ['slalom']},
  {id: 'ogrod', plik: './ogrod_domu/index.js', srodek: [115.5, 194.7], zasieg: 125, zDomu: g => g.y < 192 && g.x > 118  },
  {id: 'zycie', plik: './zycie/index.js', wszedzie: true}];
 
export const WLACZONE = null;
if (WLACZONE) MODULY.splice(0, MODULY.length, ...MODULY.filter(m => WLACZONE.includes(m.id)));
 
export const CZESCI_ZYWE = MODULY.filter(m => !m.wszedzie).map(m => '.' + m.plik.replace('.js', ''));
 
const NARAZ = [2, 2, 2, 1, 1], LUDZIE = [1, .8, .65, .5, .4], MASZYNY = [1, .6, .5, .4, .35];

 
export function bezZywych(sw) { for (const m of MODULY) sprzatnij(sw, m); return null; }
function sprzatnij(sw, m, ids = []) { if (m.mapa) for (const o of M.obiekty) if (m.mapa.test(o.id || '')) ids.push(o.id); for (const id of new Set(ids)) sw.usunPnie(id); }

export function zywySwiat(gra, o) {
  const {sw, scena, kam, r, bledy} = gra, Z = {stan: {}, czasy: {}, bledy: []}, B = new Map(), gdzie = V3(), kp = V3(), fr = new T.Frustum(), pm = new T.Matrix4(), ku = new T.Sphere();
  let poz = gra.poz ?? 1, f = 1, licz = 0, pilne = false, spokoj = 0, czeka = 0, noweJak = true, miejsce = null; ustawGrunt(o.wysokosc);

   
   
  const wolne = () => pilne || !gra.calosc || gra.stan !== 'zawody' && !gra.J.a.wPow && !gra.op?.film && (gra.stan !== 'jazda' || spokoj > .5 || czeka > 20), oddech = async () => { await new Promise(q => setTimeout(q, 30)); while (!wolne()) await new Promise(q => setTimeout(q, 150)); czeka = 0; };
  const mierz = (m, krok, g) => { const t = performance.now(), w = g(); (Z.czasy[m.id] ||= {})[krok] = Math.round(performance.now() - t); return w; };
  const doSceny = async (m, g) => { g.visible = false; S.przemaluj(g); scena.add(g); g.updateMatrixWorld(true); await oddech(); if (r.compileAsync) { g.visible = true; const c = r.compileAsync(g, kam, scena); g.visible = false; await Promise.race([c, new Promise(q => setTimeout(q, 4000))]); } };
  const lampy = L => { if (!L.length) return; const W = gra.miejsca?.lampy; W?.push(...L); if (W) o.klim?.ognie(W.filter(q => q.ogien).map(q => ({x: q.p.x + OX, y: OY - q.p.z, z: q.p.y - .4, moc: .5}))); };
  const kolizje = (b, L) => { b.ids.push(...new Set(L.map(k => k.co || 'sprzet'))); dolozKolizje(sw, L); };

  async function bryly(m, b) {
    const X = await import(m.plik); await oddech(); const w = mierz(m, 'bryly', () => X.default(o.wysokosc)), g = b.g = new T.Group(); g.name = 'zywy_' + m.id; b.X = X; b.aktualizuj = w.aktualizuj; await oddech();
    const zb = w.siatki.filter(q => q instanceof Zbior), ognie = zb.flatMap(q => q.ognie), dymy = zb.flatMap(q => q.dymy), swiatla = zb.flatMap(q => q.lampy); kolizje(b, zb.flatMap(q => q.kolizje));
    b.V = mierz(m, 'laczenie', () => new Widok(zb)); const c = b.V.S.cien?.m; if (c) c.name = 'zywy_cien_' + m.id; b.cienie = [c, ...w.siatki.filter(q => q.isObject3D && /_cien$/.test(q.name))].filter(Boolean); for (const q of b.cienie) { q.userData.tylkoCien = true; q.userData.cienStoi = !/_ruch/.test(q.name); q.visible = false; }
    const luz = b.luz = new T.Group(); luz.add(...w.siatki.filter(q => q.isObject3D)); if (ognie.length) luz.add(plomienie(ognie)); if (dymy.length) luz.add(kleby(dymy)); g.add(b.V.g, luz); b.swiatla = swiatla; for (const q of ognie) swiatla.push({p: q.p.clone().setY(q.p.y + .7 * (q.sk || 1)), kolor: '#ff8a34', r: 11 * (q.sk || 1), moc: 1.5, ogien: true});
  }
  const PO = {
    maszyny(b) { sw.ruchome = b.X.ruchome; b.X.podlaczDzwiek(o.dz); gra.maszyny = b.X; },
    async ogrod(b) { const {Pobyt} = await import('./ogrod_domu/pobyt.js'); sw.podloga = b.X.podloga; sw.basen = b.X.woda; gra.ogrod = new Pobyt(gra, {hud: o.hud, graj: o.graj, cz: o.cz}); const DZ = {chlup_basen: ['chlup', .7], punkt: ['punkt', 1], skok: ['skok', .5], skrzyp: ['skrzyp', .4]}; b.X.naZdarzenie(e => { const d = DZ[e.dzwiek]; if (d) o.graj(d[0], {x: e.x, y: e.y, sila: d[1] * e.sila}); }); for (const {id, chce, pora, ...q} of b.X.ZRODLA) o.dz()?.zrodlo?.(id, q); },
  };
  async function ludzie(m, b) {
    const [X, {poklad}] = await Promise.all([import(m.plik), import('./mapa.js')]); await oddech(); const t = performance.now(), z = b.z = await X.stworzZycie({wysokosc: o.wysokosc, opcje: {maszyny: !!B.get('maszyny')?.gotowy, zbiory: [...Object.keys(gra.miejsca?.trojkaty || {}), ...[...B.values()].flatMap(q => q.nazwy || [])], poklad: (x, y) => poklad(x, y)?.h}}); Z.czasy.zycie = {razem: Math.round(performance.now() - t)};
    b.g = z.grupa; b.cienie = []; await doSceny(m, z.grupa); kolizje(b, z.kolizje()); z.wepnij(sw); lampy(z.lampy); z.naZdarzenie(e => { const d = X.DZWIEKI[e.dzwiek]; if (d) o.dz()?.graj(d[0], {x: e.x, y: e.y, zasieg: 34, sila: d[1] * e.sila}); }); import('./zycie/dzwieki.js').then(q => q.dolozDzwieki(o.dz())).catch(() => 0); gra.zycie = z; plakietkiIWnetrze(z, b); const mb = B.get('maszyny'); if (mb?.gotowy) try { mb.X.posadzLudzi?.(z); } catch (e) { console.warn('zywy/maszyny: kierowcy', e); }  
  }
   
  const KL = ['wZawodach', 'wPauzie', 'wFilmie', 'wWyborze', 'wZerze'];
  function plakietkiIWnetrze(z, b) {
    z.opcje.wolno = () => { const F = gra.op?.F, D = F?.dymki, bc = document.body.classList, hc = document.querySelector('.hud')?.classList; return gra.stan !== 'pauza' && gra.stan !== 'zawody' && !gra.zajeta && !gra.Z && !gra.op?.film && !F?.zajeta && !F?.rytm && !(D && (D.zajete || D.dlg || D.film || D.gora?.childElementCount)) && !gra.wigilia?.m && !gra.zero?.zajeta && !KL.some(k => bc.contains(k) || hc?.contains(k)); };
    const d = gra.dom; if (!d || d.zZyciem) return; d.zZyciem = true; const swiat0 = d.swiat.bind(d); d.swiat = w => { const s = swiat0(w), wyp = s.wypchnij; s.wypchnij = (x, y, ...r) => {   let m = wyp(x, y, ...r); const px = m ? m.x : x, py = m ? m.y : y; for (const o of b.z?.zywe || []) { const dx = px - o.x, dy = py - o.y, l = Math.hypot(dx, dy) || 1e-6, R = o.r + .3; if (l < R) { const q = {x: o.x + dx / l * R, y: o.y + dy / l * R, nx: dx / l, ny: dy / l, co: 'zycie'}; return wyp(q.x, q.y, ...r) || q; } } return m; }; return s; }; const klatka = d.klatka.bind(d), wDworze = () => d.wl && !d.staj && !d.kuz && !!d.w; let blad = false;
    d.klatka = dt => { if (b.z && !blad && wDworze()) try { if (!b.z.wnetrzeOn) { b.z.wnetrze(true); b.g.visible = true; } if (dt > 0) b.z.aktualizuj(dt, gra.kam, gra.gracz); } catch (e) { console.warn('zywy/zycie w dworze', e); blad = true; b.z.wnetrze(true); b.g.visible = false; } return klatka(dt); };
  }
  const padl = (m, b, e) => { b.gotowy = false; b.zly = true; Z.stan[m.id] = 'blad'; const t = `zywy/${m.id}: ${e.message}`; Z.bledy.push(t); bledy?.push(t); console.warn(t, String(e.stack || '').split('\n')[1] || ''); b.g?.removeFromParent(); sprzatnij(sw, m, b.ids); if (m.id === 'maszyny') { sw.ruchome = []; gra.maszyny = null; } if (m.id === 'ogrod') { sw.podloga = sw.basen = null; gra.ogrod = null; } if (m.id === 'zycie') gra.zycie = null; if (miejsce === m) miejsce = null; };
  const krok = async (m, f) => { const b = B.get(m.id); if (b.zly) return; try { await f(m, b); } catch (e) { padl(m, b, e); } }; for (const m of MODULY) { B.set(m.id, {m, ids: [], blad: 0, gotowy: false}); Z.stan[m.id] = 'budowa'; }
  Z.bryly = (async () => { for (const m of MODULY) if (!m.wszedzie) await krok(m, bryly); })();
  Z.calosc = (async () => { await Z.bryly; for (const m of MODULY) await krok(m, async () => { const b = B.get(m.id); await oddech(); if (m.wszedzie) await ludzie(m, b); else { lampy(b.swiatla); await doSceny(m, b.g); await PO[m.id]?.(b); } b.gotowy = true; Z.stan[m.id] = 'gotowy'; noweJak = true; licz = 0; }); })();

   
  const jakosc = () => { noweJak = false; const p = gra.STR?.jakosc?.poziomy?.[poz]?.miejsca ?? .5, s = .45 + .55 * f; for (const b of B.values()) { if (!b.gotowy) continue; if (b.V) { b.V.skala = p * s; b.V.nowe = true; } if (b.m.id === 'maszyny') b.X.ustawJakosc(MASZYNY[poz] * s); if (b.z) b.z.ustawJakosc(LUDZIE[poz]); } import('./nad_jeziorem/index.js').then(q => q.ustawJakosc?.(max(.4, MASZYNY[poz] * s))).catch(() => 0); };
  const wybierz = kamera => {
    kamera.getWorldPosition(kp); const x = kp.x + OX, y = OY - kp.z; fr.setFromProjectionMatrix(pm.multiplyMatrices(kamera.projectionMatrix, pm.copy(kamera.matrixWorld).invert())); let naj = null, dn = 1e9;
    for (const b of B.values()) { if (!b.gotowy || !b.V) continue; const [sx, sy] = b.m.srodek, d = hypot(x - sx, y - sy); b.d = d; if (d > b.m.zasieg + (miejsce === b.m ? 12 : 0)) continue; ku.center.set(sx - OX, kp.y, OY - sy); ku.radius = 32; const w = d * (d < 45 || fr.intersectsSphere(ku) ? 1 : 1.7) - (miejsce === b.m ? 10 : 0); if (w < dn) { dn = w; naj = b; } }
    miejsce = naj?.m || null; for (const b of B.values()) if (b.gotowy) { const bylo = b.czynny; b.czynny = b.V ? b === naj : true; b.z?.ustawZasieg?.(NARAZ[poz] > 1 || !naj || naj.d > 60 ? 1e4 : 30);   if (b.czynny !== bylo) { b.g.visible = b.czynny; if (b.V) b.V.nowe = true; o.cien?.(); } } Z.miejsce = miejsce?.id || null;
  };
   
  const zaDomem = (b, ciasno) => {
    if (!b.zas) { const U = new T.Box3(), L = b.luz.children.map(m => { const g = m.geometry; let p = null; if (g?.attributes?.position && !g.isInstancedBufferGeometry && !m.isInstancedMesh) { g.boundingBox || g.computeBoundingBox(); m.updateMatrixWorld(); p = g.boundingBox.clone().applyMatrix4(m.matrixWorld); if (!(p.max.x - p.min.x < 60 && p.max.x > p.min.x)) p = null; else U.union(p); } return [m, p]; });
      const siatka = p => { const P = [], n = Math.ceil((p.max.x - p.min.x) / 4), k = Math.ceil((p.max.z - p.min.z) / 4); for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) P.push([p.min.x + (p.max.x - p.min.x) * i / (n || 1) + OX, OY - p.min.z - (p.max.z - p.min.z) * j / (k || 1), p.max.y + .3]); return P; }; b.zas = L.filter(q => q[0].isObject3D).map(([m, p]) => ({m, P: siatka(p || (U.isEmpty() ? new T.Box3(new T.Vector3(-105, 0, -20), new T.Vector3(-70, 4, 20)) : U)), org: m.visible})); }
    for (const q of b.zas) { const z = ciasno && /^(dym|plomienie|ogrod_powietrze)$/.test(q.m.name) || ZASLONY.trzymaj(q, ZASLONY.punkty(q.P)); q.m.layers[z ? 'disableAll' : 'enable'](0); }
  };
  Z.update = (dt, gracz, kamera) => {
    spokoj = gracz.v > 1.2 ? 0 : spokoj + dt; czeka += dt; if (gra.Z && !pilne) for (const m of MODULY) if (m.trasy?.includes(gra.Z.id) && !B.get(m.id)?.gotowy && !B.get(m.id)?.zly) pilne = true;  
    if (noweJak) jakosc(); if (licz++ % 10 === 0) wybierz(kamera); gdzie.set(gracz.x - OX, gracz.z, OY - gracz.y);
    for (const b of B.values()) if (b.gotowy && b.czynny) try {
      if (b.V) { b.V.aktualizuj(kamera); const ciasno = f < .6 || b.d > 27 && !!b.m.zDomu?.(gracz);   if (ciasno) for (const n in b.V.S) { const s = b.V.S[n]; if (n !== 'cien') s.m.visible = s.ile > 600; } else if (b.bylCiasno) b.V.nowe = true; b.bylCiasno = ciasno;   if (b.m.zDomu) { if (licz % 6 === 0) zaDomem(b, ciasno); b.luz.visible = !(f < .8 && b.d > 20 && b.m.zDomu(gracz)) && Object.values(b.V.S).some(s => s.n !== 'cien' && s.ile); } b.aktualizuj?.(dt, kamera, gdzie); } else if (dt > 0) { if (b.z.wnetrzeOn) { b.z.wnetrze(false); b.g.visible = b.czynny !== false; } b.z.cisza(!!gra.Z || !!gra.op?.film); if (licz % 10 === 0) b.z.opowiesc(gra.op, gra.wyglad); b.z.aktualizuj(dt, kamera, gracz); } b.blad = 0;
    } catch (e) { if (++b.blad > 5) padl(b.m, b, e); }
    { const mb = B.get('maszyny'); if (mb?.gotowy && !mb.czynny) try { mb.X.sadz?.(false); } catch {   } }
    try { gra.ogrod?.klatka(dt); } catch (e) { padl(B.get('ogrod').m, B.get('ogrod'), e); }
  };
  Z.cienie = () => { const L = []; for (const b of B.values()) if (b.gotowy && b.czynny) L.push(...(b.z ? b.z.cienie() : b.cienie)); return L; };
  Z.ustawJakosc = i => { poz = i; noweJak = true; licz = 0; }; Z.scisnij = q => { f = q; noweJak = true; };
  Z.info = () => ({stan: {...Z.stan}, miejsce: Z.miejsce, czasy: Z.czasy, bledy: Z.bledy, zycie: B.get('zycie')?.z?.info()});
  Z.wszystko = async () => { pilne = true; await Z.calosc; pilne = false; for (const b of B.values()) if (b.gotowy) { b.g.visible = true; b.V?.wszystko(); } };

   
  const doTrabienia = () => { const a = gra.J.a; return gra.stan === 'jazda' && !gra.Z && !gra.zajeta && miejsce?.id === 'maszyny' && a.v < 3.2 && !o.starty?.blisko(a.x, a.y) && gra.maszyny?.maszynyPrzy(a.x, a.y) || null; };
  Z.akcje = (tryb, zajete = 0) => { const L = gra.ogrod ? [...gra.ogrod.akcje(tryb)] : [], q = !L.length && !zajete && doTrabienia(); if (q) L.push(['trab', q.podpowiedz, 'Enter', true]); return L; };
  Z.akcja = (a, ok) => { if (gra.ogrod?.akcja(a, ok)) return true; if (a !== 'trab' && !ok) return false; const q = doTrabienia(); return !!(q && gra.maszyny.uzyj(q.id)) || a === 'trab'; };
  Object.defineProperty(Z, 'siedzi', {get: () => gra.ogrod?.siedzi ?? null}); return Z;
}
export default zywySwiat;
