 
 
import * as T from '../../../lib/three.module.js';
import * as S3 from '../../styl.js';
import {OX, OY} from '../../kit.js';
import {materialy} from '../../miejsca/baza.js';
import {ZASLONY as DOMY} from '../../zaslony.js';
import {houseboat as bryla} from '../../nad_jeziorem/houseboat.js';
import {tekstura} from '../stajnia/bryly.js';
import {zbuduj, geo, lampaG, ryba, kalosz, patyk, splawik} from './budowa.js';
import {buja, NA_BRZEGU} from './wejscia.js';
import {doSwiata, zSwiata, zPlanu, naPlan, katX, obrotY, KAT, P, H, KV, K1, ZD, SC, LAMPA, PIEC, STOI, podloga, pokojW} from './plan.js';
const {sin, cos, min, max, abs, exp, PI, hypot, tan, atan} = Math, R = PI / 180, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), kl = (v, a, b) => v < a ? a : v > b ? b : v, W3 = (u, v, z) => V(u, z, -v);

 
const Z0 = S3.PALETY.motocross_zachod;
export const ZMIERZCH = {...Z0, slonce: {az: 262, wys: 7, kolor: '#ff9a62', moc: 1.0}, polcien: {kolor: '#a0688c', moc: .82}, cien: {...Z0.cien, gora: '#6e548e', dol: '#574a86'}, obrys: {kolor: '#ffb888', moc: 1.4}, niebo: {...Z0.niebo, gora: '#5a4c94', srodek: '#d8708a', dol: '#ffb784', poswiata: '#ffb070', moc: .8, chmury: '#f08a80', chmuryCien: '#8a5a94', gwiazdy: .35, tarcza: 1.1, promien: 9}, mgla: {...Z0.mgla, kolor: '#b87894', start: 70, gestosc: .0028}, okna: {kolor: '#ffbf6a', moc: 1.15}, woda: {plytka: '#b08098', gleboka: '#4a4680', blask: 1.3}, ton: {...Z0.ton, ciemny: '#2a2450', sredni: '#74506c', jasny: '#fcbf90', jasnosc: 1.12, kreski: .4}};

export const ZNALEZISKA = [
  {id: 'dziennik', nazwa: 'Dziennik pokładowy', opis: 'Ryb złapanych: 214. Zjedzonych: 0.', p: [SC + .8, .62, P], r: .85, dzwiek: 'karta'},
  {id: 'czajnik', nazwa: 'Czajnik', opis: 'Gwiżdże szanty. Zna tylko jedną.', p: [-.42, -1.05, P], r: .7, dzwiek: 'brzek'},
  {id: 'skarpety', nazwa: 'Skarpety kapitana', opis: 'Każda z innej wyprawy.', p: [-4.1, .1, P], r: .9, dzwiek: 'klik'},
  {id: 'kolo', nazwa: 'Koło ratunkowe', opis: 'Pływa od urodzenia. Bez lekcji.', p: [-2.75, -1.4, P], r: .55, dzwiek: 'skrzyp'},
  {id: 'mysz', nazwa: 'Mysi hamak', opis: 'Dwa orzechy i bilet na rejs.', p: [-1.95, -1.3, P], r: .5, dzwiek: 'klik'},
  {id: 'lezak', nazwa: 'Leżak', opis: 'Zajęty przez ręcznik. Od wtorku.', p: [-.2, .1, ZD], r: 1.2, dzwiek: 'krok'}];
 
export const RYBY = [
  {n: 'Płotka', k: ['#7f9aa8', '#d6e2e2', '#e0603c'], t: '„Dziękuję za windę. Już wracam.”'}, {n: 'Okoń', k: ['#6f8a4a', '#c3cf7c', '#e8623a'], w: 'paski', t: '„Paski, bo biegam w zawodach.”'}, {n: 'Leszcz', k: ['#a8895a', '#e6cd94', '#8a6a4a'], s: [1.05, 1.55], t: '„Jestem płaski, bo śpię pod kamieniem.”'},
  {n: 'Szczupak', k: ['#5f7f4a', '#a8bf70', '#c98a3c'], w: 'zeby', s: [1.6, .8], t: '„Nie gryzę. Dziś mam wolne.”'}, {n: 'Kalosz', t: 'Lewy. Prawy łowi po drugiej stronie.'}, {n: 'Karaś', k: ['#c98f3a', '#f2cd78', '#d8702e'], s: [.9, 1.35], t: '„Wpadam tylko powiedzieć: blub.”'},
  {n: 'Sum', k: ['#4f5668', '#a7a6ac', '#5f6478'], w: 'wasy', s: [1.75, 1.05], t: '„Wąsy są moje. Nie doklejane.”'}, {n: 'Lin', k: ['#5a7440', '#c2b45a', '#4a5f3a'], s: [1.05, 1.15], t: '„Zielony, bo jem glony. Polecam.”'}, {n: 'Złota rybka', k: ['#f0a020', '#ffd860', '#ff7a3c'], t: '„Życzenia? Jestem na urlopie.”'}];

export function stworzHouseboat({gra, znalezione = []}) {
  const t0 = performance.now(), gr = new T.Group(), baza = new T.Matrix4(), K = new T.Matrix4(), {b, ZAS} = zbuduj(), tex = tekstura(), U = {map: {value: tex}, uPedzel: S3.U.uPedzel, uDzien: {value: new T.Color(1, 1, 1)}, uLampa: {value: new T.Color(0, 0, 0)}};
  gr.name = 'houseboat_wnetrze'; gr.userData.styl = false; baza.compose(doSwiata(0, 0), new T.Quaternion().setFromAxisAngle(V(0, 1, 0), KAT * R), V(1, 1, 1)); gr.matrixAutoUpdate = false; gr.matrix.copy(baza); gr.updateMatrixWorld(true);
   
  const mat = new T.ShaderMaterial({name: 'houseboat_miekkie', uniforms: U, side: T.DoubleSide, vertexShader: 'attribute vec3 color; attribute float lampa; varying vec2 vU; varying vec3 vK,vP; varying float vL; void main(){ vU=uv; vK=color; vL=lampa; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D map,uPedzel; uniform vec3 uDzien,uLampa; varying vec2 vU; varying vec3 vK,vP; varying float vL; void main(){ vec3 a=texture2D(map,vU).rgb*vK; float n=texture2D(uPedzel,vec2(vP.x+vP.z*.6,vP.y+vP.z*.35)*.21).g-.5; vec3 s=uDzien*(1.+n*.16)+uLampa*vL*(1.+n*.4); gl_FragColor=vec4(a*s,1.);\n#include <colorspace_fragment>\n}'});
  const dodaj = (g, m, nazwa, rodzic = gr) => { const q = new T.Mesh(g, m); q.name = nazwa; q.castShadow = q.receiveShadow = false; q.userData.styl = false; rodzic.add(q); return q; };
  dodaj(geo(b), mat, 'houseboat_srodek').frustumCulled = false;

   
  const odwr = baza.clone().invert(), Mt = materialy(), [zb, szyby] = bryla({srodek: false}), cialo = [];
  for (const [n, L] of [['bryla', ['baza', 'blisko']], ['tkanina', ['tkanina']], ['zar', ['zar']]]) {
    const Q = L.map(k => zb.K[k]).filter(q => q?.i.length); if (!Q.length) continue; const g = new T.BufferGeometry(), I = []; let o = 0; for (const q of Q) { for (const i of q.i) I.push(i + o); o += q.p.length / 3; }
    const zl = (nazwa, k, r) => { const w = []; for (const q of Q) for (const x of q[k]) w.push(x); g.setAttribute(nazwa, new T.Float32BufferAttribute(w, r)); }; zl('position', 'p', 3); zl('normal', 'n', 3); zl('uv', 'u', 2); zl('color', 'c', 3); if (n === 'tkanina') zl('falowanie', 'w', 1); g.setIndex(I); g.applyMatrix4(odwr); const m = dodaj(g, Mt[n], 'houseboat_' + n); m.receiveShadow = true; m.frustumCulled = false; cialo.push(m);
  }
  szyby.geometry.applyMatrix4(odwr); szyby.userData.styl = false; szyby.frustumCulled = false; gr.add(szyby); cialo.push(szyby);
   
  const cienG = new T.BufferGeometry(); { const p = [], i = [], box = (a, c, d, e, f, g) => { const o = p.length / 3; for (const [x, y, z] of [[a, d, f], [c, d, f], [c, e, f], [a, e, f], [a, d, g], [c, d, g], [c, e, g], [a, e, g]]) p.push(x, z, -y); for (const [q, w, s, t] of [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7], [3, 2, 1, 0]]) i.push(o + q, o + w, o + s, o + q, o + s, o + t); }; box(-5.9, 4.3, -2.35, 2.35, P + H, P + H + .3); for (const s of [-1, 1]) box(-3.07, 0, s * 2 - .04, s * 2 + .04, P, P + H); box(-5.15, -5.05, -2, 2, P, P + H); cienG.setAttribute('position', new T.Float32BufferAttribute(p, 3)); cienG.setIndex(i); }
  const cien = dodaj(cienG, new T.MeshBasicMaterial({colorWrite: false, depthWrite: false}), 'houseboat_cien'); cien.castShadow = true; cien.visible = false; cien.userData.tylkoCien = true;

   
  const lam = new T.Group(); lam.position.set(LAMPA[0], P + H - .03, -LAMPA[1]); gr.add(lam); dodaj(geo(lampaG(), .9), mat, 'houseboat_lampa', lam);
  const swieci = new T.MeshBasicMaterial({name: 'houseboat_klosz', color: '#fff0cc'}), zar = new T.MeshBasicMaterial({name: 'houseboat_zar', color: '#ff8a34'}), yL = LAMPA[2] - (P + H - .03);
  dodaj(new T.SphereGeometry(.075, 12, 8), swieci, 'houseboat_zarowka', lam).position.y = yL - .02; dodaj(new T.CylinderGeometry(.06, .13, .2, 12, 1, true), swieci, 'houseboat_lampka').position.copy(W3(-1.95, .55, P + .74)); dodaj(new T.PlaneGeometry(.24, .26), zar, 'houseboat_ogien').position.copy(W3(PIEC[0], PIEC[1] - .218, P + .56));
  const uM = {value: 0}, uK = {value: new T.Color('#ffb25c')}, blask = dodaj(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({name: 'houseboat_blask', uniforms: {uM, uK}, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec2 vU; void main(){ vU=uv*2.-1.; vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.); q.xy+=position.xy*1.7; gl_Position=projectionMatrix*q; }', fragmentShader: 'uniform float uM; uniform vec3 uK; varying vec2 vU; void main(){ float d=max(0.,1.-length(vU)); gl_FragColor=vec4(uK*d*d*uM,1.);\n#include <colorspace_fragment>\n}'}), 'houseboat_blask', lam); blask.position.y = yL; blask.renderOrder = 15; blask.frustumCulled = false;

   
  const wed = {jest: false, naWodzie: 1, cel: null, S: W3(9.4, .2, .02), reka: W3(5.78, .49, P + .92), sz: V(), ugiecie: 0, fala: 9,
    kij: [dodaj(geo(patyk(.016, .011, '#a9744a'), .6), mat, 'wedka_1'), dodaj(geo(patyk(.011, .004, '#e8dcc0'), .6), mat, 'wedka_2')], zyl: [0, 1].map(i => dodaj(geo(patyk(.0035, .0035, '#fffaf0'), .9), mat, 'zylka_' + i)), spl: dodaj(geo(splawik(), .4), mat, 'splawik'), kol: dodaj(new T.RingGeometry(.86, 1, 28).rotateX(-PI / 2), new T.MeshBasicMaterial({name: 'houseboat_krag', color: '#f4fbf4', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide}), 'krag_na_wodzie')};
  wed.spl.scale.setScalar(2.3); for (const q of [...wed.kij, ...wed.zyl, wed.spl, wed.kol]) { q.visible = false; q.frustumCulled = false; }
  const os = V(0, 1, 0), dd = V(), sr = V(), s2 = V(), laczy = (m, A, B) => { dd.copy(B).sub(A); const l = dd.length() || 1; m.position.copy(A); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(os, dd.multiplyScalar(1 / l)); };
   
  const zdob = new Map(); let teraz = null; const dajRybe = i => { if (teraz) teraz.visible = false; if (i == null) return teraz = null; let m = zdob.get(i); if (!m) { const q = RYBY[i]; m = dodaj(geo(q.k ? ryba(q.k, q.w, q.s) : kalosz(), .7), mat, 'zdobycz_' + i); m.frustumCulled = false; zdob.set(i, m); } m.visible = true; return teraz = m; };

   
  let pan = null; const OGIEN = {x: -278.6, y: 154.2};
  async function wezPana() { if (pan) return pan; const [{MODELE}, {naSiatke}] = await Promise.all([import('../../../postacie/gry.js'), import('../../miejsca/kuznia.js')]), m = MODELE.jezdziec({stroj: 'straznik'}), br = naSiatke(z => { const B = '#fffbee'; z.rura([[0, 0, -.05], [.02, 0, -.12], [.03, 0, -.22]], [.095, .07, .01], 9, {c: B}); for (const s of [-1, 1]) z.rura([[.05, 0, .012], [.045, s * .05, 0], [.015, s * .1, -.02]], [.024, .024, .006], 6, {c: B}); }); br.position.set(0, -.095, 0); m.kotwice.oczy.add(br); m.grupa.visible = false; gra.scena.add(m.grupa); return pan = m; }

   
  const KOL = b.kol, stan = {odl: 0, ciasno: 0, ukryj: false}, Z = ZNALEZISKA.map(q => ({...q, znalezione: znalezione.includes(q.id)}));
  const pchaj = (q, z, r) => { for (let n = 0; n < 4; n++) { let zm = false; for (const [x0, y0, x1, y1, z0, z1] of KOL) { if (z + .3 >= z1 || z + 1.2 <= z0) continue; const cx = kl(q[0], x0, x1), cy = kl(q[1], y0, y1), dx = q[0] - cx, dy = q[1] - cy, d = hypot(dx, dy); if (d >= r) continue; zm = true; if (d > 1e-5) { q[0] = cx + dx / d * r; q[1] = cy + dy / d * r; } else { const w = [[q[0] - x0, 0, x0 - r], [x1 - q[0], 0, x1 + r], [q[1] - y0, 1, y0 - r], [y1 - q[1], 1, y1 + r]].sort((a, c) => a[0] - c[0])[0]; q[w[1]] = w[2]; } } if (!zm) break; } return q; };
   
  function rusz(p, dx, dy, r = .2) { r = min(r, .21); const n = max(1, Math.ceil(hypot(dx, dy) / (r * .4))); for (let i = 0; i < n; i++) { let ok = false; for (const [a, c] of [[1, 1], [1, 0], [0, 1]]) { const q = pchaj([p[0] + dx / n * a, p[1] + dy / n * c], p[2], r), h = podloga(q[0], q[1], p[2], .3); if (h === null) continue; p[0] = q[0]; p[1] = q[1]; p[2] = h; ok = true; break; } if (!ok) break; } return p; }
  const wolne = (a, e) => { let t = 1; const d = [e[0] - a[0], e[1] - a[1], e[2] - a[2]], zap = .13; for (const k of ZAS) { let lo = 0, hi = t, bl = 0; for (let i = 0; i < 3; i++) bl = max(bl, k[i < 2 ? i : 4] - a[i], a[i] - k[i < 2 ? i + 2 : 5]); if (bl <= 0) continue; const s = min(zap, bl * .92); for (let i = 0; i < 3 && lo <= hi; i++) { const m = k[i < 2 ? i : 4] - s, M = k[i < 2 ? i + 2 : 5] + s; if (abs(d[i]) < 1e-9) { if (a[i] < m || a[i] > M) lo = 9; continue; } const p = (m - a[i]) / d[i], q = (M - a[i]) / d[i]; lo = max(lo, min(p, q)); hi = min(hi, max(p, q)); } if (lo <= hi) t = min(t, lo); } return t; };
  let wyb = 0; const KAND = [[0, 0, 0], [0, .3, .02], [.42, .1, .2], [-.42, .1, .2], [.85, .1, .45], [-.85, .1, .45], [1.3, .1, .75], [-1.3, .1, .75], [0, .9, .2], [1.9, .1, 1.05], [-1.9, .1, 1.05]];  
  function kamera(cel, oko, patrz = null) {
    const a = zSwiata(cel), e = zSwiata(oko); let naj = null; const dx = e[0] - a[0], dy = e[1] - a[1]; KAND.forEach(([o, w, kara], i) => { const c = cos(o), s = sin(o), q = [a[0] + dx * c - dy * s, a[1] + dx * s + dy * c, e[2] + w], t = wolne(a, q), l = t * hypot(q[0] - a[0], q[1] - a[1], q[2] - a[2]), oc = min(l, 2.3) - kara * 1.5 + (i === wyb ? .3 : 0); if (!naj || oc > naj.oc) naj = {oc, i, q: a.map((x, j) => x + (q[j] - x) * t), l}; }); wyb = naj.i; const q = naj.q, c = kl((1.0 - naj.l) / .8, 0, 1); if (c > 0) { const u = [q[0], q[1], q[2] + .45 * c]; q[2] += (u[2] - q[2]) * wolne(q, u); } oko.copy(doSwiata(...q)); const h = hypot(dx, dy) || 1; if (patrz) patrz.copy(doSwiata(a[0] - dx / h * 1.8 * c, a[1] - dy / h * 1.8 * c, a[2] - .1 - .2 * c)); Object.assign(stan, {odl: naj.l, ciasno: c, ukryj: naj.l < .45}); return oko;
  }
   
  function ujecie(rodzaj, asp) { const pion = asp < 1, [p, c, sz] = {ryby: pion ? [[3.3, .1, 2.25], [7.2, .5, 1.15], 2.6] : [[3.0, .2, 2.2], [6.7, .45, 1.4], 4.4], dziennik: [[SC + .95, .62, P + 1.5], [SC + .2, .62, P + .92], pion ? .75 : 1.5]}[rodzaj], d = hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]); return {p: doSwiata(...p), cel: doSwiata(...c), fov: kl(2 * atan(sz / 2 / d / asp) / R, 40, 72)}; }

   
  const przed = S3.paletaTeraz?.() ?? null, nocJuz = /noc|zachod/.test(String(przed)); let k = nocJuz ? 1 : 0, zmierzch = nocJuz, lic = 0, zyje = true, zm = 0, sila = buja(gra) ? 1 : 0, bliz = [], lampy0 = [], ruchome0 = null; const D0 = new T.Color('#fffaf0'), D1 = new T.Color('#a8789c'), Z1 = new T.Color('#ff9a3c'), L0 = new T.Color('#ffc27a'), qk = new T.Quaternion(), qB = new T.Quaternion().setFromAxisAngle(V(0, 1, 0), KAT * R), qBo = qB.clone().invert(), eu = new T.Euler(), m1 = new T.Matrix4(), srod = doSwiata(0, 0);
  function ustawZmierzch(b, odRazu) { zmierzch = b; if (nocJuz) return; const p = b ? ZMIERZCH : przed; if (!p) return; odRazu ? S3.ustawPalete(p) : S3.przejdzDo(p, 5); }
  function aktualizuj(dt, kam = null, gracz = null) {
    if (!zyje) return; zm += dt; lic++; k += kl((zmierzch ? 1 : 0) - k, -dt / 5, dt / 5); const t = zm, e = k * k * (3 - 2 * k), mig = .97 + .03 * sin(t * 7.3) * sin(t * 4.1);
    U.uDzien.value.copy(D0).lerp(D1, e).multiplyScalar(1.2 - .7 * e); U.uLampa.value.copy(L0).multiplyScalar(e * 1.02 * mig); swieci.color.set('#efe4cc').lerp(uK.value, .15 * e).multiplyScalar(1 + e * .25); uM.value = e * .34 * mig; zar.color.set('#6a4640').lerp(Z1, .25 + .75 * e * (.9 + .1 * sin(t * 9)));
     
    sila += ((buja(gra) && !api.luneta ? 1 : 0) - sila) * (1 - exp(-dt * 1.5)); const przech = sila * (.0085 * sin(t * .83) + .004 * sin(t * 1.37 + 1)), wzdl = sila * .0042 * sin(t * .61 + 2); eu.set(przech, 0, wzdl); qk.setFromEuler(eu).premultiply(qB).multiply(qBo);
    K.makeTranslation(srod.x, srod.y + sila * .018 * sin(t * .72), srod.z).multiply(m1.makeRotationFromQuaternion(qk)).multiply(m1.makeTranslation(-srod.x, -srod.y, -srod.z)); gr.matrix.multiplyMatrices(K, baza); gr.updateMatrixWorld(true); lam.rotation.set(-przech * 7, 0, -wzdl * 8);
    if (kam && !api.luneta && sila > .002) { kam.position.applyMatrix4(K); kam.quaternion.premultiply(qk); kam.updateMatrixWorld(); const j = gra.G.jezdziec.grupa; j.position.applyMatrix4(K); j.quaternion.premultiply(qk); }
     
    for (const q of wed.kij) q.visible = wed.jest; for (const q of wed.zyl) q.visible = wed.jest; wed.spl.visible = wed.jest && !!wed.naWodzie; wed.fala += dt; wed.kol.visible = wed.jest && wed.fala < 1.3;
    if (wed.jest) { const u = wed.ugiecie, A = wed.reka; sr.set(A.x + .95, A.y + .62 - u * .1, A.z + .02); wed.sz.set(A.x + 1.75 - u * .1, A.y + 1.0 - u * .55, A.z + .05); laczy(wed.kij[0], A, sr); laczy(wed.kij[1], sr, wed.sz); const E = wed.cel || wed.spl.position; s2.copy(wed.sz).add(E).multiplyScalar(.5); s2.y -= .28 * (1 - u); laczy(wed.zyl[0], wed.sz, s2); laczy(wed.zyl[1], s2, E); wed.kol.position.set(wed.S.x, .03, wed.S.z); wed.kol.scale.setScalar(.12 + wed.fala * .75); wed.kol.material.opacity = max(0, .6 * (1 - wed.fala / 1.3)); }
     
    if (kam) { const c = kam.position; DOMY.kamera(c.x + OX, OY - c.z, c.y); gra.rosliny?.aktualizuj(kam); if (lic % 2) gra.rabaty?.update(dt * 2, kam); gra.miejsca?.aktualizuj(dt, kam, api.luneta ? c : gracz || c); try { gra.zywy?.update(dt, gra.gracz, kam); } catch {   } if (gra.cienie) { gra.cienie.widok = kam; if (!ruchome0) { ruchome0 = gra.cienie.ruchome; gra.cienie.ruchome = () => [...ruchome0(), cien]; }   } } gra.cz?.aktualizuj(dt); if (lic < 4) S3.odswiezCien?.();
    if (pan?.grupa.visible) pan.ustaw({t: zm, v: 0, skret: 0, przechyl: 0, przysiad: 0}, dt, api.panPoza);
  }
   
  function odstawKonia() { const o = gra.J.obok; if (!o) return false; const [u, v] = zPlanu(o.x, o.y); if (abs(u) > 7 || abs(v) > 3.6) return false; const [x, y, kat] = NA_BRZEGU, g = gra.G[o.kto].grupa; o.ustaw(x, y, kat); g.position.set(x - OX, gra.sw.grunt(x, y), OY - y); g.rotation.set(0, kat, 0); g.updateMatrixWorld(true); return true; }
   
  function wejdz() { lic = 0; const wd = gra.miejsca?.widok; for (const q of wd?.kaw || []) if (q.nazwa === 'houseboat') { bliz.push([q, q.zasieg]); q.zasieg = -1; } if (wd) wd.nowe = true; const s = gra.miejsca?.grupa.getObjectByName('szyby_houseboat'); if (s) { bliz.push([s, s.zasieg]); s.zasieg = -999; s.visible = false; } for (const l of gra.miejsca?.lampy || []) { const [u, v] = zSwiata(l.p); if (abs(u) < 6.2 && abs(v) < 2.6) { lampy0.push([l, l.moc]); l.moc *= .22; } }   }
  const api = {grupa: gr, swiatZostaje: true, dzwiekMiejsca: 'jezioro', wodaDal: 2, powitanie: 'Dom, który pływa. Zajrzyj wszędzie!', kolizje: KOL, znaleziska: Z, drzwi: {}, stanKamery: stan, doSwiata, zSwiata, naPlan, katX, obrotY, podloga, rusz, kamera, ujecie, aktualizuj, wejdz, odstawKonia, STOI, wed, dajRybe, ustawZmierzch, wezPana, OGIEN, W3, K, luneta: false, panPoza: 'macha', naZnalezisko: null, nocJuz,
    get zdobycz() { return teraz; }, get zmierzch() { return zmierzch; }, get k() { return k; }, get buja() { return sila; }, krag() { wed.fala = 0; },
    otworz() {}, ruszSwiat(p, dx, dz, r) { const a = zSwiata(p), c = zSwiata(V(p.x + dx, p.y, p.z + dz)); rusz(a, c[0] - a[0], c[1] - a[1], r); return p.copy(doSwiata(...a)); },
    pokoj(p) { const [id, nazwa] = pokojW(...zSwiata(p)); return {id: 'houseboat_' + id, nazwa}; }, swiatlo: () => ({kolor: [1, 1, 1], slonce: 0}),
    przyDrzwiach(p) { const [u, v, z] = zSwiata(p); return z < 1.5 && v < -2.2 && u > -2.6 && u < -.6 ? 'houseboat_poklad' : null; },
    obok(p) { const [u, v, z] = zSwiata(p); let n = null, m = 9; for (const q of Z) { const d = hypot(q.p[0] - u, q.p[1] - v); if (d < q.r && d < m && abs(q.p[2] - z) < 1 && (q.p[2] > 2 || abs(v) < KV && u < K1) && u > SC === q.p[0] > SC) { m = d; n = q; } } return n; },
    znajdz(id) { const q = Z.find(z => z.id === id); if (q) { const nowe = !q.znalezione; q.znalezione = true; const [x, y] = naPlan(q.p[0], q.p[1]); gra.cz?.iskry(x, y, srod.y + q.p[2] + .9, 12, ['#ffd23e', '#fff6e2'], .8); api.naZnalezisko?.(q, nowe); } return q; },
    async przygotujObraz(r, kam, scena) { if (!r) return; r.initTexture?.(tex); if (r.compileAsync && kam) { for (const q of [...wed.kij, ...wed.zyl, wed.spl, wed.kol]) q.visible = true; const f = r.compileAsync(gr, kam, scena); for (const q of [...wed.kij, ...wed.zyl, wed.spl, wed.kol]) q.visible = false; await Promise.race([f, new Promise(f => setTimeout(f, 2500))]); } },
    licz() { let n = 0, w = 0; gr.traverse(o => { if (!o.isMesh || !o.visible) return; w++; n += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3; }); return {trojkaty: Math.round(n), wywolania: w, budowaMs: Math.round(api.czas)}; },
    zwolnij() { if (!zyje) return; zyje = false; for (const [q, m] of lampy0) q.moc = m; for (const [q, z] of bliz) q.zasieg = z; if (gra.miejsca?.widok) gra.miejsca.widok.nowe = true; if (!nocJuz && przed && (zmierzch || k > 0)) S3.ustawPalete(przed); if (pan) { pan.grupa.removeFromParent(); pan.zniszcz?.(); pan = null; } gr.removeFromParent(); gr.traverse(o => { o.geometry?.dispose(); if (o.material && !cialo.includes(o)) o.material.dispose(); }); tex.dispose(); gra.nowyCien?.(); }};
  api.czas = performance.now() - t0; return api;
}
