 
 
 
import * as T from '../lib/three.module.js';
import {OX, OY} from '../swiat/kit.js';
import {M} from '../swiat/mapa.js';
import {naSiatke} from '../swiat/miejsca/kuznia.js';
import {plomienie} from '../swiat/miejsca/ogien.js';
import {createRider} from '../postacie/index.js';
import {createFoxTail} from '../postacie/kita.js';
import {rzecz} from './rekwizyty.js';
const {abs, sin, cos, PI, hypot, exp, atan2, max, min} = Math, TAU = 2 * PI, W3 = (x, y, z) => new T.Vector3(x - OX, z, OY - y), OG = {x: 43.6, y: 187}, LODKA = [19, 194], DRUGI = [-262, 424];
const kula = (z, x, y, h, a, b, c, o, n = 10) => z.tocz(x, y, h, Array.from({length: 7}, (_, i) => { const t = -PI / 2 + i / 6 * PI; return [max(0, cos(t)) * a, sin(t) * c]; }), n, {...o, sp: [1, b / a]});
const broda = (z, B, W, dl) => { kula(z, -.02, 0, -.045, .085, .115, .06, {c: B}, 12); z.rura([[.0, 0, -.05], [.02, 0, -.12 * dl], [.03, 0, -.2 * dl]], [.095, .07, .01], 9, {c: B}); for (const s of [-1, 1]) { z.rura([[.05, 0, .012], [.045, s * .05, .0], [.015, s * .1, -.02]], [.024, .024, .006], 6, {c: W}); z.rura([[-.03, s * .118, .07], [-.02, s * .115, 0], [.0, s * .085, -.07]], [.015, .03, .02], 6, {c: B}); } };
const MODELE = {
  kura: z => { const B = '#d8894a', J = '#f0c890', R = '#d0382c'; kula(z, 0, 0, .19, .21, .16, .16, {c: B}, 12); kula(z, .07, 0, .16, .15, .13, .12, {c: J}, 10); z.rura([[.1, 0, .26], [.16, 0, .38], [.17, 0, .44]], [.09, .07, .06], 8, {c: B}); kula(z, .175, 0, .46, .075, .07, .075, {c: B}, 10); z.rura([[.24, 0, .455], [.32, 0, .44]], [.028, .004], 5, {c: '#f2b134'}); for (let i = 0; i < 3; i++) kula(z, .13 + i * .045, 0, .535 + (i === 1 ? .02 : 0), .026, .014, .034, {c: R}, 6); kula(z, .245, 0, .41, .018, .02, .032, {c: R}, 6);
    for (const s of [-1, 1]) { kula(z, .215, s * .055, .475, .018, .014, .02, {c: '#fff6e2'}, 7); kula(z, .228, s * .062, .475, .01, .008, .012, {c: '#1f1820'}, 6); kula(z, -.02, s * .14, .21, .13, .04, .09, {c: '#b86a34'}, 8); } for (let i = 0; i < 5; i++) z.rura([[-.14, 0, .24], [-.24, (i - 2) * .02, .36], [-.27 - (i % 2) * .03, (i - 2) * .045, .46 - Math.abs(i - 2) * .03]], [.05, .035, .008], 5, {c: i % 2 ? '#7a3f2a' : '#4a5a4a'}); },
  klucz: z => { const K = '#d9a43c'; z.rura(Array.from({length: 13}, (_, i) => [cos(i / 12 * TAU) * .1, 0, .46 + sin(i / 12 * TAU) * .1]), .026, 6, {c: K}); z.rura([[0, 0, .37], [0, 0, 0]], .026, 7, {c: K}); for (const h of [.03, .12]) z.box(.06, 0, h, .11, .035, .055, {c: K}); },
  latarnia: z => { const C = '#4a3a34'; z.tocz(0, 0, -.42, [[.09, 0], [.09, .03], [0, .032]], 8, {c: C}); z.tocz(0, 0, -.39, [[.065, 0], [.075, .1], [.06, .2]], 8, {c: '#ffd070'}); z.tocz(0, 0, -.19, [[.095, 0], [.04, .07], [0, .08]], 8, {c: C}); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .4; z.rura([[cos(a) * .08, sin(a) * .08, -.4], [cos(a) * .08, sin(a) * .08, -.18]], .008, 4, {c: C}); } z.rura([[-.05, 0, -.13], [0, 0, 0], [.05, 0, -.13]], .008, 4, {c: C}); },
  skrzydlo: z => { for (let i = 0; i < 6; i++) z.box(.2 + i * .345, 0, .06, .31, .07, 1.12 + (i % 2) * .1, {c: i % 2 ? '#8a5f3e' : '#7a5236', t: 'kora'}); for (const h of [.28, .88]) z.box(1.07, .06, h, 2.1, .06, .13, {c: '#5e4030'}); },  
  broda: z => broda(z, '#f0ece0', '#ffffff', 1), broda_kowala: z => broda(z, '#8d867e', '#b5afa6', .8),
  plaszcz: z => z.tocz(0, 0, .1, [[.33, 0], [.3, .2], [.22, .6], [.17, .78]], 16, {c: '#5b6b78', dwa: 1}),
  stos: z => { for (let i = 0; i < 11; i++) { const a = i / 11 * TAU; kula(z, cos(a) * .95, sin(a) * .95, .08, .17, .15, .13, {c: i % 2 ? '#a39a92' : '#8d8782'}, 8); } for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .3; z.rura([[cos(a) * .62, sin(a) * .62, .05], [cos(a + .5) * .1, sin(a + .5) * .1, .62]], [.09, .065], 7, {c: i % 2 ? '#7d583f' : '#6b4a36', t: 'kora', kon: '#e8b878'}); } }};
const jasna = (n, j = 1.35) => { const m = naSiatke(MODELE[n]), k = m.geometry.attributes.color.array; for (let i = 0; i < k.length; i++) k[i] *= j; m.name = 'op3_' + n; m.geometry.computeBoundingSphere(); return m; };
const DOROSLY = {sk: 1.24, nog: -.12, glowa: .92, dlon: 1.3, but: 1.25, tl: .98, bk: .98, rc: .85, ng: .78, szyja: .02, gw: .86, nos: 1.7, oko: 50, roz: 104, tecz: .8, wu: 70, brg: 1.3};
const poza = s => ({mood: s.mood, talk: s.talk, speed: 0, mode: s.mode === 'macha' ? 'wave' : s.mode === 'pokazuje' ? 'point' : s.mode === 'siedzi' ? 'sit' : undefined, seat: .47});
export class Opowiesc3 {
  constructor(op) { Object.assign(this, {op, t: 0, R: {}, dm: 0, v: new T.Vector3(), w: new T.Vector3(), q: new T.Quaternion(), q2: new T.Quaternion(), os: new T.Vector3(0, 1, 0)}); this.poprz = null; }
  daj(n, f) { let m = this.R[n]; if (!m) { m = this.R[n] = f ? f() : jasna(n); this.op.gra.scena.add(m); } return m; }
   
  daleko(d) { const p = this.op.gra.kuznia?.KOWAL?.p; return !p || (d.x != null ? hypot(d.x - p[0], d.y - p[1]) > 13 : this.op.akt.get('kowal')?.klucz === 'kowal_tu'); }
  model(d) {
    if (d.kto === 'kowal' && this.daleko(d)) return {klucz: 'kowal_tu', zrob: () => { const m = createRider({stroj: 'kowal'}), b = jasna('broda_kowala', 1.5); b.position.set(.0, -.095, 0); m.kotwice.oczy.add(b); return {m, ruch: (dt, s) => m.update(dt, poza(s))}; }};
    if (d.kto !== 'straznik') return null;
    return {klucz: 'straznik', zrob: () => { const m = createRider({stroj: 'straznik'}), b = jasna('broda', 1.7), l = this.latarnia = jasna('latarnia', 1.6); b.position.set(.0, -.095, 0); l.scale.setScalar(.62); m.kotwice.oczy.add(b); m.kotwice.dlonP.add(l); l.position.set(0, -.02, 0); return {m, ruch: (dt, s) => m.update(dt, poza(s))}; }};
  }
   
  get mokro() { return !!this.op.F && !this.od('ognisko', this.krokZ('ognisko', k => k.scenka === 'ognisko') + 1); }
   
  od(etap, krok = 0) { const F = this.op.F, E = F.dane.historia.etapy, i = q => E.findIndex(e => e.id === q), a = i(F.stan.etap), b = i(etap); return a > b || a === b && F.stan.krok >= krok; }
  krokZ(etap, f) { return this.op.F.dane.historia.etapy.find(e => e.id === etap)?.kroki.findIndex(f) ?? 99; }
  klatka(dt) {
    const op = this.op, g = op.gra, F = op.F, S = F.stan, film = op.film, J = g.J, a = J.a, kam = g.kam.position, kto = J.tryb === 'motor' ? 'motor' : 'kon', Jz = kto === 'motor' ? g.G.cross || g.G.jezdziec : g.G.jezdziec, blisko = (x, y, r) => hypot(x - OX - kam.x, OY - y - kam.z) < r; this.t += dt; const t = this.t;
     
    const s = this.daj('stos'); if (!s.userData.jest) { s.userData.jest = 1; s.position.copy(W3(OG.x, OG.y, g.sw.grunt(OG.x, OG.y))); s.userData.ukryj = M.miejsca.some(m => m.id === 'ognisko_houseboat'); } s.visible = !s.userData.ukryj && blisko(OG.x, OG.y, 90);
    const o = (op.O || []).find(o => hypot(o.x - OG.x, o.y - OG.y) < 3.5), cel = o ? o.moc : this.dm; this.moc = (this.moc || 0) + (cel - (this.moc || 0)) * (1 - exp(-dt * (cel > (this.moc || 0) ? 5 : 12))); this.ogien(this.moc);
    this.brama(dt, blisko);
     
    const Kk = g.G.kon.kotwice, kon = J.tryb === 'kon' && !film && !g.dom.wl && !op.kadr?.bezKonia, pi = this.daj('pioro', () => rzecz('pioro_pawia')); pi.visible = false;   if (pi.visible) { Kk.pyskP.getWorldPosition(this.v); Kk.pyskL.getWorldPosition(this.w); this.v.add(this.w).multiplyScalar(.5); (Kk.kark || Kk.pyskP).getWorldPosition(this.w); pi.position.lerpVectors(this.w, this.v, .52); pi.position.x -= sin(a.kat) * .16; pi.position.z -= cos(a.kat) * .16; pi.position.y += .1; const kd = this.v.sub(this.w).normalize(); kd.y += .42 + sin(t * 3.1) * .06; kd.normalize(); pi.quaternion.setFromUnitVectors(this.os, kd).multiply(this.q2.setFromAxisAngle(this.os, a.kat + PI / 2)); pi.scale.setScalar(.9); }
     
    const ku = this.daj('kura'), G = op.akt.get('gutek'), wM = S.etap === 'motor'; ku.visible = false; if (false) {   let p = null, kat = a.kat; if (wM && g.motorStoi && J.tryb !== 'motor') { const m = g.motorStoi; p = W3(m.x, m.y, g.sw.grunt(m.x, m.y) + .98); kat = m.kat; } else if (wM && J.tryb === 'motor' && Jz?.kotwice?.glowa) { p = Jz.kotwice.glowa.getWorldPosition(this.v).clone(); p.y -= .1; } else if (this.od('hubertus') && G?.x != null && G.m.kotwice?.glowa) { p = G.m.kotwice.glowa.getWorldPosition(this.v).clone(); kat = G.kat; } if (p && hypot(p.x - kam.x, p.z - kam.z) < 60 && !(op.kadr?.zasl?.has('gutek') && !wM)) { ku.visible = true; ku.position.copy(p); ku.position.y += max(0, sin(t * 7)) * .015 - .03; ku.rotation.set(0, op.kadr?.na === 'kura' ? atan2(-(g.kam.position.z - p.z), g.kam.position.x - p.x) - .45 + sin(t * 2) * .12 : kat + sin(t * .9) * .35, 0);   } }
     
    const my = op.akt.get('mysz'), kl = this.R.klucz ||= jasna('klucz', 1.5); if (my?.m?.grupa) { if (kl.parent !== my.m.grupa) { my.m.grupa.add(kl); kl.position.set(-.17, .12, 0); kl.rotation.set(.35, PI / 2, 0); kl.scale.setScalar(.95); } kl.visible = !this.od('ognisko', this.krokZ('ognisko', k => k.scenka === 'przy_ognisku')); }
     
    const ma = false && S.kolory.includes('garnek') && !this.od('ognisko', 3) && !g.Z && !film && J.tryb !== 'pieszo' && !g.dom.wl && !op.kadr?.bezKonia; if (ma && !this.kita) try { this.kita = createFoxTail(); this.kita.grupa.userData.styl = false; g.scena.add(this.kita.grupa); } catch (e) { console.warn('kita', e); this.kita = {krok() {}, skocz() {}, grupa: new T.Group()}; }
    if (this.kita) { this.kita.grupa.visible = ma; if (ma && Jz?.kotwice?.oczy) { Jz.kotwice.oczy.getWorldPosition(this.v); this.v.y -= .3; this.v.x += -sin(a.kat) * .17 - cos(a.kat) * .12; this.v.z += -cos(a.kat) * .17 + sin(a.kat) * .12; this.w.set(cos(a.kat) * (a.v || 0), 0, -sin(a.kat) * (a.v || 0)); this.kita.krok(dt, this.v, this.w, 0, a.kat); } }
    this.swiatla(dt, film, a, G); this.kichniecie(dt, a, Kk);
  }
   
  brama(dt, blisko) {
    const B = this.br ||= (() => { const o = M.obiekty.find(o => o.typ === 'brama_grodu'), p = M.obiekty.find(o => o.typ === 'palenisko' && o.m === 'osada'); if (!o || !p) return {}; let kat = o.kat * PI / 180, d = 3; for (const t of [...M.trasy, ...M.drogi]) { const r = t.splajn.rzut(o.x, o.y); if (r.d < d) { d = r.d; kat = t.splajn.w(r.s).kat; } } if (cos(kat) * (p.x - o.x) + sin(kat) * (p.y - o.y) < 0) kat += PI; return {o, kat, u: this.otwarta() ? 1 : 0}; })(); if (!B.o) return;
    B.u += max(-dt, min(dt / 1.6, (this.otwarta() ? 1 : 0) - B.u)); const g = this.op.gra, z = g.sw.grunt(B.o.x, B.o.y), w = (B.o.otwor || 4.4) / 2 - .05, u = B.u * B.u * (3 - 2 * B.u), wid = blisko(B.o.x, B.o.y, 90); for (const s of [-1, 1]) { const m = this.daj('skrzydlo' + s, () => jasna('skrzydlo', 1.1)); m.visible = wid; if (!wid) continue; m.position.copy(W3(B.o.x - sin(B.kat) * w * s, B.o.y + cos(B.kat) * w * s, z)); m.rotation.y = B.kat - s * (PI / 2) * (1 - u); }
  }
  otwarta() { return this.od('na_cypel', this.krokZ('na_cypel', k => k.scenka === 'brama')); }
   
  ogien(m) {
    const g = this.op.gra, z = g.sw.grunt(OG.x, OG.y) + .22; if (this.R.stos?.userData.ukryj || m < .03 && !this.R.og) return;   const q = this.R.og ||= (() => { const q = plomienie([{p: W3(OG.x, OG.y, z), sk: 1.9}]); q.userData.w0 = q.geometry.attributes.wym.array.slice(); g.scena.add(q); g.miejsca?.lampy.push(this.lampa = {p: W3(OG.x, OG.y, z + 1.6), kolor: '#ff9a44', r: 17, moc: 0}); return q; })();
    q.visible = m > .03; if (this.lampa) this.lampa.moc = min(2.2, m * 1.5) * (.92 + .08 * sin(this.t * 9)); if (!q.visible || Math.abs((q.userData.m || 0) - m) < .004) return; q.userData.m = m; const w = q.geometry.attributes.wym, w0 = q.userData.w0, k = m * 1.15; for (let i = 0; i < w.count; i++) { const isk = w0[i * 3 + 2] > .5; w.array[i * 3] = w0[i * 3] * (isk ? (m > .5 ? 1 : 0) : min(1.4, k)); w.array[i * 3 + 1] = w0[i * 3 + 1] * (isk ? m : k); } w.needsUpdate = true;
  }
   
  swiatelko(n, px) { return this.R[n] ||= (() => { if (!this.plamka) { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), r = q.createRadialGradient(32, 32, 1, 32, 32, 31); r.addColorStop(0, '#fff6d8'); r.addColorStop(.16, '#ffd070'); r.addColorStop(.42, '#ff8a3066'); r.addColorStop(1, '#ff8a3000'); q.fillStyle = r; q.fillRect(0, 0, 64, 64); this.plamka = new T.CanvasTexture(c); } const b = new T.BufferGeometry(); b.setAttribute('position', new T.BufferAttribute(new Float32Array(3), 3)); const m = new T.Points(b, new T.PointsMaterial({map: this.plamka, size: px * this.op.gra.r.getPixelRatio(), sizeAttenuation: false, transparent: true, depthTest: false, depthWrite: false, fog: false, blending: T.AdditiveBlending})); m.frustumCulled = false; m.userData.styl = false; m.renderOrder = 17; m.visible = false; this.op.gra.scena.add(m); return m; })(); }
   
  swiatla(dt, film, a, G) {
    const op = this.op, g = op.gra, N = op.nag; if (!N) return; const P = this.R.pkt ||= N.punkty(4, 1.25, '#ffc860'), at = P.geometry.attributes.position, daj = (i, v) => v ? at.setXYZ(i, v.x, v.y, v.z) : at.setXYZ(i, 0, -999, 0); P.visible = true; P.material.uniforms.t.value = this.t; P.material.uniforms.h.value = innerHeight * g.r.getPixelRatio() / 2;
    const st = op.akt.get('straznik'); if (st && this.latarnia?.parent && st.m.grupa.visible) { st.m.grupa.updateWorldMatrix(true, false); this.latarnia.parent.getWorldQuaternion(this.q); this.latarnia.quaternion.copy(this.q.invert()).multiply(this.q2.setFromAxisAngle(this.os, (st.kat || 0) + PI / 2));   this.latarnia.getWorldPosition(this.v); this.v.y -= .22; daj(0, this.v); } else daj(0, null); daj(1, null);
    const K = this.krokZ('ognisko', k => k.scenka === 'ognisko'), e = op.F.stan, l = e.etap === 'ognisko' && e.krok > K && !st && !film;
    const lam = e.kolory.includes('lampa') && !film; if (lam && g.J.tryb === 'motor') { const q = g.G.motor.kotwice; q.dlonL.getWorldPosition(this.v); q.dlonP.getWorldPosition(this.w); this.v.add(this.w).multiplyScalar(.5); this.v.x += cos(a.kat) * .35; this.v.z -= sin(a.kat) * .35; this.v.y -= .15; daj(2, this.v); } else daj(2, null); daj(3, lam && e.etap === 'wyscig' && G?.x != null ? W3(G.x + cos(G.kat) * .6, G.y + sin(G.kat) * .6, G.z + .75) : null); at.needsUpdate = true;
    const d = (op.O || []).find(o => hypot(o.x - DRUGI[0], o.y - DRUGI[1]) < 5), D = this.swiatelko('drugi', 44), Q = this.swiatelko('lodka', 40); D.visible = !!d && !op.sopo && !film && this.patrzyNaDrugi === true; if (D.visible) { D.position.copy(W3(...DRUGI, max(g.sw.grunt(...DRUGI), M.jezioro ?? -6.8) + 2)); D.material.opacity = d.moc * (.8 + .2 * sin(this.t * 5)); } Q.visible = l; if (l) Q.position.copy(W3(LODKA[0] + sin(this.t * 1.9) * 1.6, LODKA[1], g.sw.woda(...LODKA) + 1.3));
  }
   
  gest(co) { if (co !== 'kicha') return false; this.kich = {t: 0}; return true; }
  kichniecie(dt, a, Kk) { const k = this.kich, g = this.op.gra; if (!k) return; k.t += dt; if (k.t < .9) { if (!k.w) { k.w = 1; this.op.graj('parsk', {sila: .35}); } g.pije = .3; } else if (!k.b) { k.b = 1; g.pije = 0; this.op.graj('parsk', {sila: 1}); this.op.graj('swist', {sila: .8}); Kk.pyskP.getWorldPosition(this.v); const x = this.v.x + OX + cos(a.kat) * .3, y = OY - this.v.z + sin(a.kat) * .3; for (let i = 0; i < 3; i++) g.cz?.pyl(x + cos(a.kat) * i * .4, y + sin(a.kat) * i * .4, this.v.y - .1, 7, 1, i % 2 ? '#e0923a' : '#fff2d6', a.kat + PI, 14); } if (k.t > 2) this.kich = null; }
   
  uderzenie(d) { const g = this.op.gra, graj = this.op.graj; if (d.skorka === 'dmuchaj') { this.dm = min(.32, .08 * (d.takt + 1)); graj('swist', {sila: .5}); const z = g.sw.grunt(OG.x, OG.y); g.cz?.iskry(OG.x, OG.y, z + .5, 5 + d.takt * 5, ['#ffb04a', '#ff7a2c'], .8); return true; } if (d.skorka === 'klucz') { graj('skrzyp', {sila: 1}); graj('brzek', {sila: .7}); return true; } if (d.skorka === 'machaj') { graj('swist', {sila: .3}); return true; } return false; }
  kadr() {
    const op = this.op, g = op.gra, r = op.rytmem; this.patrzyNaDrugi = false; if (r !== 'dmuchaj' && r !== 'machaj') return false; const z = g.sw.grunt(OG.x, OG.y), P = (k, d, h) => W3(OG.x + cos(k) * d, OG.y + sin(k) * d, z + h), pion = innerHeight > innerWidth; op.na = null; if (op.kadr?.na !== 'op3') op.kadr = null; let o, na, f = 46;
    if (r === 'dmuchaj') { o = P(-2.5, 5.2, 1.7); na = P(0, 0, .55); } else { const da = (op.O || []).some(o => o.y > 350), c = da ? DRUGI : LODKA, k = this.widok(c, da); o = P(k[0], k[1], da ? 2.6 : 2.1); na = da ? W3(c[0], c[1], -2) : W3(c[0], c[1], -5); f = da ? 34 : 46; this.patrzyNaDrugi = da; }
    { const d = na.clone().sub(o), L = hypot(d.x, d.z), s = (pion ? .1 : .27) * Math.tan(f * PI / 360) / Math.tan(23 * PI / 180) * (pion ? 1 : 1.25); na.x -= d.z * s; na.z += d.x * s; if (pion) na.y -= L * .14; }   op.ustawKam(o, na, pion ? f * .95 : f, true); op.kadr.na = 'op3'; return true;
  }
   
  widok(c, da) { const K = da ? 'w2' : 'w1'; if (this[K]) return this[K]; const sw = this.op.gra.sw, k0 = atan2(c[1] - OG.y, c[0] - OG.x); let naj = null; for (const d of [6, 8, 4.5, 10, 13]) for (let i = 0; i < 9; i++) { const b = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .2, x = OG.x + cos(k0 + b) * d, y = OG.y + sin(k0 + b) * d, L = hypot(c[0] - x, c[1] - y), n = min(L - 1, 40); let m = 9; for (let s = 0; s < n; s += .7) m = min(m, sw.odSciany(x + (c[0] - x) * s / L, y + (c[1] - y) * s / L).d); const w = min(m, 2.2) - abs(b) * .5 - d * .02; if (!naj || w > naj[2]) naj = [k0 + b, d, w]; } return this[K] = naj; }
   
  kadrNa(na, u) {
    const op = this.op, g = op.gra, J = g.J, m = na === 'kura' ? this.R.kura : na === 'klucz' ? this.R.klucz : null; if (!m || na === 'kura' && !m.visible || na === 'klucz' && !op.akt.has('mysz')) return false; m.getWorldPosition(this.v); const c = this.v.clone(), k = na === 'klucz' ? J.a.kat + PI - .75 : (J.tryb === 'motor' ? J.a.kat : g.motorStoi?.kat || 0) + .7, d = (na === 'klucz' ? 2.1 : J.tryb === 'motor' ? 2.3 : 3.2) - u * .3; c.y += na === 'klucz' ? .2 : .1; let q = k; for (const b of [0, .5, -.5, 1.1, -1.1, 2, -2, 3]) if (g.sw.odSciany(c.x + OX + cos(k + b) * d, OY - c.z + sin(k + b) * d).d > .5) { q = k + b; break; }
    return op.ustawKam(new T.Vector3(c.x + cos(q) * d, c.y + .35, c.z - sin(q) * d), new T.Vector3(c.x, c.y - (na === 'klucz' ? .15 : .35), c.z), 40);
  }
   
  motor() { const g = this.op.gra; if (g.J.tryb === 'motor') return; for (let i = 0; i < 160; i++) { const a = i * 2.4, d = i * .09, x = 231 + cos(a) * d, y = 287 + sin(a) * d; if (g.sw.odSciany(x, y).d > 1.05 && g.sw.woda(x, y) < g.sw.grunt(x, y)) { g.motorStoi = {x, y, kat: 2.4}; return; } } }
  sprzataj() { for (const n in this.R) { const m = this.R[n]; m.removeFromParent(); m.geometry?.dispose(); } this.R = {}; this.kita?.grupa.removeFromParent(); this.kita = null; this.plamka?.dispose(); this.plamka = null; if (this.lampa) { const L = this.op.gra.miejsca?.lampy, i = L ? L.indexOf(this.lampa) : -1; if (i >= 0) L.splice(i, 1); this.lampa = null; } }
}
