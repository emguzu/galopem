 
 
 
import {Group, Mesh, Vector3} from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {Zbior} from '../miejsca/baza.js';
import {naSiatke} from '../miejsca/kuznia.js';
import {Karty} from './karty.js';
import {SZK, BECZKA, naSzk, zSzk} from './uklad.js';
import {zapis, doAlbumu, KL} from '../wnetrza/kurnik/wejscia.js';
const {sin, cos, min, max, abs, hypot, exp, PI} = Math, RAD = PI / 180, gl = t => (t = max(0, min(1, t)), t * t * (3 - 2 * t)), DA = SZK.dl / SZK.pol, NACH = (SZK.kal - SZK.okap) / (SZK.szer / 2), ZIEL = ['#6f9f45', '#82ad4e', '#5d8c40', '#94b85c'];
 
export const KRZAKI = [[-1.2, -1, 0], [-.62, 1, 1], [.54, -1, 0], [1.12, 1, 1]], OKNO = {a: .3 + DA / 2, b: -.08, d: .72};
const SUCHO = ['Sucho! Woda jest w niebieskiej beczce.', 'Pomidor mdleje. Artysta.'], DZIEKI = ['Chlup! Pomidor od razu się prostuje.', 'Papryka mówi: „Jeszcze łyczek”.', 'Listki do góry! Jak na gimnastyce.', 'Ostatni łyk. Wszyscy napojeni!'];
const kulka = (z, x, y, h, r, c) => z.tocz(x, y, h, [[0, -r], [r * .9, -r * .35], [r * .88, r * .4], [0, r * .85]], 7, {c, j: .1});

function krzak([, e, pap], nr) {  
  const wys = pap ? .66 : 1.2, K = new Karty('ogrod_krzak' + nr, 9), z = new Zbior('krzak' + nr); z.w(OX, OY, 0, 0, () => { const n = pap ? 10 : 14; for (let q = 0; q < n; q++) { const t = (q + .4) / n, az = q * 2.4 + z.los(-.4, .4), ku = -e * sin(az) > .25 ? .62 : 1; K.lisc(z, pap ? 'galaz_h' : 'galaz_ro', 0, 0, .1 + t * wys, az, z.los(.1, .5), z.los(-.9, -.3), (pap ? .3 : .5 - .2 * t) * ku, pap ? .26 : .46 - .16 * t, z.z(...ZIEL), {dol: .8, w: .05}); } });
  const owoce = dojrz => naSiatke(o => { o.rura([[0, 0, -.02], [.02, 0, wys * .5], [-.02, -e * .02, wys]], .012, 5, {c: pap ? '#6d9248' : '#8aa85a', bezk: 1}); for (let q = 0; q < (pap ? 5 : 8); q++) { const t = .1 + (q >> 1) * .2, k = (q >> 1) * 1.7 + q % 2 * .5, r = (pap ? .038 : .05) * (dojrz ? 1.12 : .8), x = cos(k) * .13, y = -e * (.11 + .09 * abs(sin(k))), h = .14 + t * wys; kulka(o, x, y, h, r, dojrz ? pap ? ['#d23a24', '#f0a92c', '#e2602a'][q % 3] : ['#e0382a', '#e8482c', '#d92f26'][q % 3] : '#a9c46a'); if (pap) kulka(o, x * .98, y, h - r * .9, r * .72, dojrz ? ['#d23a24', '#f0a92c', '#e2602a'][q % 3] : '#a9c46a'); o.tocz(x, y, h + r * .7, [[r * .5, 0], [.004, r * .5]], 5, {c: '#5d8c40'}); } });
  const g = new Group(), l = K.siatka(), s = owoce(false), d = owoce(true); l.matrixAutoUpdate = true; g.add(l, s, d); return {g, s, d, x: 0, v: 0, cel: 0, lisc: l};
}
const konewka = () => naSiatke(o => { const B = {c: '#3f8a7c'}; o.tocz(0, 0, -.3, [[.09, 0], [.1, .02], [.095, .19], [.06, .22], [.055, .2]], 10, B); o.rura([[.08, 0, -.26], [.2, 0, -.16], [.27, 0, -.07]], [.024, .018, .014], 6, B); o.rura([[.26, 0, -.085], [.3, 0, -.045]], [.016, .045], 8, {c: '#e8b84a'}); o.rura(Array.from({length: 7}, (_, i) => { const a = i / 6 * PI; return [-cos(a) * .085, 0, -.09 + sin(a) * .1]; }), .011, 5, {c: '#e8b84a', bezk: 1}); });
const okno = () => naSiatke(o => { const A = {c: [.84, .9, .92], t: 'gladkie', j: .05}, h = DA / 2, p = (x, t, w = .03) => [x, -t, -NACH * t + w]; for (const x of [-h, h]) o.belka(p(x, 0), p(x, OKNO.d), .034, A); for (const t of [0, OKNO.d]) o.belka(p(-h, t), p(h, t), .034, A); o.belka(p(0, OKNO.d - .05), p(0, OKNO.d + .05, .0), .03, {c: '#e8b84a'}); o.quad(p(-h, OKNO.d), p(h, OKNO.d), p(h, 0), p(-h, 0), {c: '#cfe3e0', dwa: 1, ton: 1}); });
const pszczola = () => naSiatke(o => { const E = (x, r, c) => o.tocz(x, 0, 0, [[0, -r], [r * .8, -r * .6], [r, 0], [r * .8, r * .6], [0, r]], 8, {c, j: 0}); E(0, .036, '#f2b52c'); E(-.024, .034, '#3a2a2e'); E(-.044, .03, '#f2b52c'); E(-.06, .021, '#3a2a2e'); E(.036, .026, '#4a3430'); for (const s of [-1, 1]) { o.tocz(.052, s * .014, .008, [[0, -.009], [.009, 0], [0, .009]], 6, {c: '#fffaf0', j: 0}); o.rura([[.05, s * .008, .022], [.07, s * .016, .042]], .0035, 3, {c: '#3a2a2e', bezk: 1}); } });
const skrzydla = () => naSiatke(o => { for (const s of [-1, 1]) for (const [dx, l] of [[.012, .075], [-.02, .055]]) o.quad([dx + .018, s * .012, .03], [dx - .014, s * .012, .03], [dx - .03, s * l, .05], [dx + .012, s * l, .05], {c: '#f2f6f4', dwa: 1, ton: 1}); });

export class Szklarnia {
  constructor(pobyt) { Object.assign(this, {P: pobyt, g: null, nosi: false, woda: 0, okn: 0, oknCel: 0, lot: 0, leje: null, film: 0, t: 0, tb: 0, wsp: 0, v: new Vector3(), s: zapis(KL.szklarnia)}); }
   
  get przyBeczce() { const a = this.gra.J.a, [p, q] = zSzk(a.x, a.y); return !!this.g && hypot(p - 2.55, q - .98) < 2.3 && q > 1.2; }
  get gra() { return this.P.gra; }
  get napojone() { return this.g ? this.K.filter(k => k.cel).length : 0; }
  graj(n, sila = .5, a = this.gra.J.a) { this.P.graj(n, {x: a.x, y: a.y, sila}); }
  mow(t, s = 3) { this.P.hud?.podpowiedz?.(t, s); }
  zbuduj() {
    const g = this.g = new Group(); g.name = 'szklarnia_zabawa'; g.position.set(SZK.x - OX, SZK.z, OY - SZK.y); g.rotation.y = SZK.kat * RAD; this.K = KRZAKI.map((k, i) => { const m = krzak(k, i); m.g.position.set(k[0], .24, -k[1] * (SZK.szer / 2 - .29)); m.e = k[1]; g.add(m.g); return m; });
    this.kon = konewka(); this.kon.scale.setScalar(1.25); this.okno = okno(); this.okno.position.set(OKNO.a, SZK.kal + NACH * OKNO.b, -OKNO.b); this.b = pszczola(); this.sk = skrzydla(); this.b.add(this.sk); g.add(this.okno, this.b); this.gra.scena.add(g, this.kon); for (const q of [g, this.kon]) q.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = false; m.userData.styl = false; } }); this.poloz();
  }
   
  poloz() { const [x, y] = naSzk(2.2, 1.55); this.kon.position.set(x - OX, this.gra.sw.grunt(x, y) + .3, OY - y); this.kon.rotation.set(0, SZK.kat * RAD + 2.4, 0); }

   
  akcje(p) {
    if (!this.g) return []; if (this.leje) return [['ogrod_sz_nic', 'Chlup, chlup', '']]; if (!this.okn && abs(p - OKNO.a) < .75 && (this.napojone === 4 || !this.blisko(p, .5))) return [['ogrod_sz_okno', 'Otwórz okno', 'Enter', true]]; const k = this.blisko(p, .7);
    return k >= 0 ? [['ogrod_sz_lej', 'Podlej', 'Enter', true], ['ogrod_pomidor', 'Zerwij', '']] : [['ogrod_pomidor', 'Zerwij', 'Enter', true]];
  }
   
  blisko(p, r) { let n = -1; KRZAKI.forEach(([a], i) => { if (!this.K[i].cel && abs(a - p) < r) { r = abs(a - p); n = i; } }); return n; }
  beczka(p, q) { return this.g && hypot(p - 2.55, q - .98) < 1.7 && this.woda < 4 && this.napojone < 4 ? [['ogrod_sz_woda', this.nosi ? 'Nabierz wody' : 'Weź konewkę', 'Enter', true]] : []; }
  akcja(a) {
    const p = this.gra.J.pieszy, [u] = zSzk(p.x, p.y);
    if (a === 'ogrod_sz_woda') { this.nosi = true; this.woda = 4; p.kat = Math.atan2(BECZKA[1] - p.y, BECZKA[0] - p.x); this.graj('chlup', .7); this.P.cz?.bryzg?.(...BECZKA, SZK.z + .95, .35); this.mow('Pełna! Teraz biegiem do pomidorów.', 3.5); }
    else if (a === 'ogrod_sz_lej') { const i = this.blisko(u, .8); if (i < 0) return; if (!this.nosi || !this.woda) { this.graj('klik'); this.mow(SUCHO[this.nr = (this.nr ?? -1) + 1 & 1], 3.5); return; } this.leje = {i, t: 0}; }
    else if (a === 'ogrod_sz_okno') { this.oknCel = 1; this.okn = .01; this.film = 3.4; this.graj('skrzyp', .6); }
  }

   
  klatka(dt) {
    const g = this.gra, J = g.J, a = J.pieszy, d = hypot(J.a.x - SZK.x, J.a.y - SZK.y), wl = d < 24 && !g.dom?.wl; if (!this.g) { if (!wl || !g.calosc) return; this.zbuduj(); } this.g.visible = wl; const pieszo = J.tryb === 'pieszo'; this.kon.visible = wl && !(this.nosi && !pieszo); if (!wl) return; if (d > 20 && this.nosi) { this.nosi = false; this.woda = 0; this.poloz(); } this.t += dt; const t = this.t;
    for (const [i, k] of this.K.entries()) { k.v += ((k.cel - k.x) * 60 - k.v * 7) * dt; k.x += k.v * dt; const x = max(-.1, min(1.25, k.x)), f = gl((k.x - .25) / .6), m = k.g; m.scale.set(1 + (1 - x) * .06, .66 + .34 * x, 1 + (1 - x) * .06); m.rotation.x = k.e * (.42 * (1 - x) + sin(t * .9 + i) * .012); m.rotation.z = (1 - x) * .16 * (i % 2 ? 1 : -1); k.s.visible = f < .6; k.d.visible = !k.s.visible; }
     
    const jz = g.G.jezdziec, L = this.leje; if (this.nosi && pieszo) { jz.kotwice?.dlonP?.getWorldPosition(this.v); this.kon.position.copy(this.v); this.kon.rotation.set(0, a.kat, 0); }
    if (L) {
      if (!pieszo) { this.leje = null; return; } L.t += dt; a.vx = a.vy = a.v = 0; const [ka, e] = KRZAKI[L.i], [x, y] = naSzk(ka, e * .84), f = Math.atan2(y - a.y, x - a.x); a.kat += Math.atan2(sin(f - a.kat), cos(f - a.kat)) * (1 - exp(-dt * 12)); const u = gl(L.t / .3) * gl((1.5 - L.t) / .25); this.kon.position.y += .34 * u; this.kon.position.x += cos(a.kat) * .16 * u; this.kon.position.z -= sin(a.kat) * .16 * u; this.kon.rotation.set(0, a.kat, -.85 * u, 'YXZ');
      if (L.t > .3 && L.t < 1.25) { this.wsp += dt * 60; const sx = a.x + cos(a.kat) * .5, sy = a.y + sin(a.kat) * .5, z = this.kon.position.y - .1; while (this.wsp > 1) { this.wsp--; g.cz?.daj?.(sx + (Math.random() - .5) * .1, sy + (Math.random() - .5) * .1, z, cos(a.kat) * .5, sin(a.kat) * .5, .1, {r: .026, dr: -.01, t: .42, k: Math.random() < .4 ? '#e8f6f2' : '#7fc4d6', g: 7, op: 1.2}); } if (!L.s) { L.s = 1; this.graj('chlup', .45); } }
      if (L.t > .75 && !this.K[L.i].cel) { this.K[L.i].cel = 1; this.K[L.i].v = 2.4; this.woda--; } if (L.t > 1.5) { this.leje = null; const n = this.napojone; this.P.graj('punkt', {seria: n}); this.P.hud?.wielki?.(n + ' / 4', 700); this.mow(DZIEKI[n - 1], 3); if (n === 4) { this.nosi = false; this.kon.position.set(0, 0, 0); const [x2, y2] = naSzk(-1.95, -.42); this.kon.position.set(x2 - OX, SZK.z + .3, OY - y2); this.kon.rotation.set(0, SZK.kat * RAD + .6, 0); if (!this.okn) this.pukanie = 3; } }
    }
    if (this.pukanie > 0 && (this.pukanie -= dt) <= 0 && d < 5) this.mow('Puk, puk! Pszczoła puka w okno dachowe.', 4);
     
    if (this.okn && this.okn < 1) { this.okn = min(1, this.okn + dt * 1.1); if (this.okn === 1) this.wypusc(); } this.okno.rotation.x = -.62 * gl(this.okn) + (this.okn ? 0 : this.stuk || 0); const b = this.b; b.visible = this.lot < 1; this.film = max(0, this.film - dt); if (!b.visible) return;
    let x, y, z; const w = t * 1.25 % 1, bum = this.okn ? 0 : max(0, 1 - abs(w - .5) * 9); this.stuk = -bum * .025; x = OKNO.a + sin(t * .7) * .13; y = -.64 + cos(t * 1.1) * .04; z = SZK.kal - NACH * abs(y) - .24 + .125 * (1 - abs(w - .5) * 2) ** 3 + sin(t * 13) * .006; if (this.okn === 1) { this.lot = min(1, this.lot + dt / 2.3); const u = gl(this.lot); x += u * .9 + sin(this.lot * 11) * .14; y -= u * 2.6; z += sin(min(1, this.lot * 2.2) * PI / 2) * .42 + u * u * 2.4; }
    b.position.set(x, z, -y); b.rotation.set(0, this.okn === 1 ? -PI / 2 : sin(t * 1.3) * .7 - PI / 2, .35); b.scale.setScalar(2.1); this.sk.scale.set(1, .55 + .6 * abs(sin(t * 47)), 1);
    if (d < 6 && (this.tb -= dt) < 0) { this.tb = 2.3; const [px, py] = naSzk(x, y); this.P.graj('pszczola', {x: px, y: py, zasieg: 7, sila: .35}); }
  }
  wypusc() {
    this.graj('sukces', .6); this.mow('Pszczoła mówi „bzz”. To znaczy: dzięki.', 4); if (this.s.pszczola) return; this.s = zapis(KL.szklarnia, {pszczola: 1}); if (doAlbumu(this.gra.op?.F, true)) setTimeout(() => { this.graj('karta'); this.mow('Nowa strona w albumie: Okno dla pszczoły.', 4); }, 4200);
  }
   
  kadr(cel, na) {
    if (this.przyBeczce) { const a = this.gra.J.a, [p, q] = zSzk(a.x, a.y), [x, y] = naSzk(p - 2.7, max(q, 1.5) + 1.3), [x2, y2] = naSzk(p + .9, q - (innerHeight > innerWidth ? .7 : .25)); cel.set(x - OX, SZK.z + 1.65, OY - y); na.set(x2 - OX, SZK.z + .9, OY - y2); return; } if (this.film <= 0) return; if (this.gra.J.pieszy.v > .8) { this.film = 0; return; } const pion = innerHeight > innerWidth, [x, y] = naSzk(OKNO.a - (pion ? 2.3 : 1.9), -.1), [x2, y2] = naSzk(OKNO.a + .2, -.62); cel.set(x - OX, SZK.z + 1.35, OY - y); na.set(x2 - OX, SZK.z + 2.0, OY - y2); }
}
