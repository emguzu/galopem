



import {Vector3} from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {naPlan, naSzk, zPlanu, zSzk, DACH, podloga, woda, BASEN as B, KAT, KAT_LEZ, LEZANKI, FOTELE, STOL, PRYSZNIC, TRUSKAWKI, ZT, ZP, ZW, SZK} from './uklad.js';
import {plusk, fala, zdarzenie} from './index.js';
import {Plywak} from './plywak.js';
import {Szklarnia} from './szklarnia_zabawa.js';
const {hypot, max, min, sin, cos, abs, PI} = Math, RAD = PI / 180, ogr = (v, a, b) => max(a, min(b, v));
const SMAK = ['Słodki jak słońce.', 'Ciepły od szyby. Pycha!', 'Jeszcze jeden. Nikt nie liczy.', 'Ten był żółty. Też dobry.'], JAGODA = ['Prosto z krzaczka!', 'Najlepsza była ta ostatnia.', 'Palce czerwone. To dowód.'];

export class Pobyt {
  constructor(gra, o = {}) { Object.assign(this, {gra, graj: () => 0, ...o, siad: null, plywa: false, t: 0, tP: 0, nr: 0, lot: null, ruch: 0, kadr: null, plyw: new Plywak()}); this.szkl = new Szklarnia(this); const h = this.hud, f = h?.ustawAkcje; if (f && !h.ogrod) { h.ogrod = true; h.ustawAkcje = L => f.call(h, L.some(q => /^ogrod_/.test(q[0])) ? L.filter(q => !/^(prowadz|zmien)$/.test(q[0])) : L); }
    const sw = this.gra.sw, d0 = sw?.niskiDach; if (sw && !sw.ogrodDach) { sw.ogrodDach = true; sw.niskiDach = (x, y) => { const q = d0?.(x, y) || 0; if (abs(x - 115.3) > 9 || abs(y - 194.8) > 9) return q; const [u, v] = zPlanu(x, y); return max(q, ogr(1 - hypot(max(0, -u, u - 11), max(0, .3 - v, v - 8.5)) / 1.4, 0, 1)); }; } }
  get siedzi() { return this.siad ? this.siad.sie : null; }
  get wolno() { const g = this.gra; return g.stan === 'jazda' && !g.Z && !g.dom?.wl && !g.op?.zajeta && !g.zero?.zajeta && !g.zajeta && !g.J.przej; }
  get blisko() { const a = this.gra.J.a; return abs(a.x - 122) < 30 && abs(a.y - 202) < 28; }
  
  siedziska(x, y) {
    const [u, v] = zPlanu(x, y), L = [], d = (id, nazwa, su, sv, kat, sie, z, r = 1.15) => { const e = hypot(u - su, v - sv); if (e < r) L.push({id, nazwa, u: su, v: sv, kat: kat * RAD, sie, z, e}); };
    const bu = ogr(u, B.u0 + 1.9, B.u1 - .5); d('brzeg', 'Usiądź', bu, B.v0 - .17, KAT + 90, .5, ZT - .5, .75); d('brzeg2', 'Usiądź', bu, B.v1 + .17, KAT - 90, .5, ZT - .5, .7);
    LEZANKI.forEach(([a, b], i) => { d('lezanka' + i, 'Połóż się', a, b, KAT_LEZ, .37, ZT, 1.25); }); FOTELE.forEach(([a, b, k], i) => d('fotel' + i, 'Usiądź', a + cos(k * RAD) * .12, b + sin(k * RAD) * .12, KAT + k, .42, ZT, 1.05));
    for (const f of [-1, 1]) d('lawa' + f, 'Usiądź', ogr(u, STOL.u - 1, STOL.u + 1), STOL.v + f * .8, KAT - f * 90, .47, ZP, .85); return L.sort((a, b) => a.e - b.e);
  }
  akcje(tr) {
    if (!this.blisko || !this.wolno || tr !== 'pieszo') return []; const a = this.gra.J.a, L = [], [u, v] = zPlanu(a.x, a.y); if (this.lot) return []; if (this.siad) return [['ogrod_wstan', 'Wstań', 'Enter', true], ...(this.siad.id.startsWith('brzeg') ? [['ogrod_skok', 'Chlup!', '']] : [])];
    if (this.plywa) return [['ogrod_wyjdz', 'Wyjdź', 'Enter', true]]; const s = this.siedziska(a.x, a.y)[0]; if (s) L.push(['ogrod_siad', s.nazwa, 'Enter', true]);
    if (u > B.u0 - 1 && u < B.u1 + 1 && v > B.v0 - 1 && v < B.v1 + 1) L.push(['ogrod_skok', 'Chlup!', '', !s]); if (hypot(u - PRYSZNIC.u, v - PRYSZNIC.v) < .9) L.push(['ogrod_prysznic', 'Prysznic', 'Enter', true]);
    const [p, q] = zSzk(a.x, a.y); if (abs(p) < SZK.dl / 2 && abs(q) < SZK.szer / 2) L.push(...this.szkl.akcje(p, q)); else L.push(...this.szkl.beczka(p, q)); { const t = TRUSKAWKI, c = cos(t.kat * RAD), k = sin(t.kat * RAD), e = (a.x - t.x) * c + (a.y - t.y) * k, f = -(a.x - t.x) * k + (a.y - t.y) * c; if (abs(e) < t.dl / 2 + .4 && abs(f) < t.szer / 2 + .4) L.push(['ogrod_truskawka', 'Zerwij', 'Enter', true]); }
    return L;
  }
  akcja(a, ok = false) {
    if (ok) a = this.akcje(this.gra.J.tryb)[0]?.[0]; if (!a?.startsWith?.('ogrod_') || !this.blisko) return false; const p = this.gra.J.pieszy, zd = (co, dz, sila = 1) => zdarzenie(co, dz, p.x, p.y, sila);
    if (a.startsWith('ogrod_sz_')) this.szkl.akcja(a); else if (a === 'ogrod_wstan') this.wstan(); else if (a === 'ogrod_siad') { const s = this.siedziska(p.x, p.y)[0]; if (s) { this.siad = s; this.skad = [p.x, p.y]; [p.x, p.y] = naPlan(s.u, s.v); this.ruch = 0; zd('siada', 'skrzyp', .3); if (s.id.startsWith('brzeg')) fala(...naPlan(s.u, s.v < B.v0 ? B.v0 + .3 : B.v1 - .3), .8); } }
    else if (a === 'ogrod_skok') { this.siad = null; const [u, v] = zPlanu(p.x, p.y), c = naPlan(ogr(u + (u < B.u0 ? 2.6 : u > B.u1 ? -1.6 : 0), B.u0 + 1.9, B.u1 - .7), ogr(v + (v < B.v0 ? 1.7 : v > B.v1 ? -1.6 : 0), B.v0 + .7, B.v1 - .7)); this.lot = {t: 0, T: .62, a: [p.x, p.y, ZT], b: [...c, ZW - .95], w: 1.05, plum: 1}; p.kat = Math.atan2(c[1] - p.y, c[0] - p.x); zd('skok', 'skok', .6); }
    else if (a === 'ogrod_wyjdz') { const [u, v] = zPlanu(p.x, p.y), gora = v > (B.v0 + B.v1) / 2 && v > B.v1 - 1.1, c = naPlan(ogr(u, B.u0 + .5, B.u1 - .4), gora ? B.v1 + .38 : B.v0 - .5); this.lot = {t: 0, T: .5, a: [p.x, p.y, p.z], b: [...c, ZT], w: .35}; p.kat = Math.atan2(c[1] - p.y, c[0] - p.x); zd('wychodzi', 'chlup_basen', .4); }
    else if (a === 'ogrod_prysznic') { this.prysznic = 2.6; [p.x, p.y] = naPlan(PRYSZNIC.u - .1, PRYSZNIC.v); p.kat = (KAT + 200) * RAD; zd('prysznic', 'chlup_basen', .5); this.powiedz('Brr! A potem ciepło.'); } else if (a === 'ogrod_pomidor') { zd('pomidor', 'punkt', .6); this.powiedz(SMAK[this.nr++ % SMAK.length]); } else if (a === 'ogrod_truskawka') { zd('truskawka', 'punkt', .6); this.powiedz(JAGODA[this.nr++ % JAGODA.length]); } else return false;
    return true;
  }
  powiedz(t) { this.hud?.podpowiedz?.(t, 2.2); }
  wstan() { const p = this.gra.J.pieszy, s = this.siad; if (!s) return; this.siad = null; const [x, y] = this.skad; p.x = x; p.y = y; p.v = p.vx = p.vy = 0; p.z = this.gra.sw.grunt(x, y, ZT + .3); this.kamera(0); }
  przerwij() { this.siad = this.lot = null; this.prysznic = 0; this.kamera(0); }
  get wSzklarni() { const a = this.gra.J.a, [p, q] = zSzk(a.x, a.y), z = this.kadr === 'szk' ? .55 : 0; return p > -SZK.dl / 2 - z && p < SZK.dl / 2 && abs(q) < SZK.szer / 2; }
  /** 'siad': zza plecow, woda i sufit z tanczacym swiatlem; 'woda': nisko nad lustrem, zawsze nad tarasem, nigdy za slupem; 'szk': wzdluz sciezki szklarni, wiec zaden krzak nie wchodzi przed gracza */
  kamera(dt) {
    const g = this.gra, s = this.siad, c = g.kam, a = g.J.a, co = s ? 'siad' : (this.plywa || this.lot) && this.blisko ? 'woda' : g.J.tryb === 'pieszo' && this.blisko && this.wolno && (this.wSzklarni || this.szkl.przyBeczce) ? 'szk' : null;
    if (!co) { if (this.moja) { this.moja = false; this.kadr = null; g.obcaKamera = false; g.kamera?.skocz?.(g.J.a); g.nowyCien?.(); } return; } if (g.obcaKamera && !this.moja) return; const pion = innerHeight > innerWidth, cel = this.cel ||= new Vector3(), na = this.na ||= new Vector3(), pat = this.pat ||= new Vector3(); let f, tn = 3;
    if (co === 'siad') { const ogn = s.id.startsWith('fot'), lez = ogn || s.id.startsWith('lez'), [x, y] = naPlan(s.u, s.v), k = s.kat + (lez ? .62 : 0) + sin(this.t * .13) * .16, dx = cos(k), dy = sin(k), d = lez ? 2.6 : pion ? 3 : 2.5, b = pion ? .35 : lez ? .5 : 1.05, z = max(s.z + s.sie, ZP) + (pion ? 1.45 : lez ? 1.3 : 1.15); cel.set(x - dx * d - dy * b - OX, z + sin(this.t * .5) * .03, OY - (y - dy * d + dx * b)); na.set(x + dx * (lez ? 1 : 3) - OX, z - (ogn ? .8 : lez ? 1 : .55), OY - (y + dy * (lez ? 1 : 3))); f = pion ? 66 : 56; }
    else if (co === 'woda') { if (this.kadr !== 'woda') this.kp = g.kamera?.kat ?? a.kat; let r = Math.atan2(sin(a.kat - this.kp), cos(a.kat - this.kp)); if (abs(r) > 2.2) r *= .25; this.kp += r * (1 - Math.exp(-dt * .9 * min(1, a.v))); const [u, v] = zPlanu(a.x, a.y), kl = this.kp - KAT * RAD, d = pion ? 3.7 : 3.4; let cu = ogr(u - cos(kl) * d, .5, 10.5), cv = ogr(v - sin(kl) * d, .7, 7.75); for (const q of [3.7, 7.3]) if (abs(cu - q) < .45 && abs(cv - DACH.vA) < .5) cu = q + (cu < q ? -.45 : .45);
      const [x, y] = naPlan(cu, cv); cel.set(x - OX, ZT + 1.55, OY - y); na.set(a.x + cos(this.kp) * .7 - OX, ZW + .12, OY - a.y - sin(this.kp) * .7); f = pion ? 62 : 54; if (g.kamera) g.kamera.kat = this.kp; }
    else { const [p] = zSzk(a.x, a.y), kp = SZK.kat * RAD, d = pion ? 2.9 : 2.7, [x, y] = naSzk(p - d, pion ? 0 : .1), [x2, y2] = naSzk(p + 1.5, 0); cel.set(x - OX, SZK.z + 1.55, OY - y); na.set(x2 - OX, SZK.z + (pion ? 1.05 : 1.15), OY - y2); f = pion ? 62 : 52; tn = 4; if (g.kamera) g.kamera.kat = kp; this.szkl.kadr(cel, na); }
    const t = this.moja ? 1 - Math.exp(-dt * tn) : 1; if (!this.moja) { this.moja = true; g.obcaKamera = true; g.nowyCien?.(); pat.copy(na); } this.kadr = co; c.position.lerp(cel, t); pat.lerp(na, min(1, t * 1.6)); c.up.set(0, 1, 0); c.lookAt(pat); if (abs(c.fov - f) > .1) { c.fov += (f - c.fov) * t; c.updateProjectionMatrix(); }
  }
  klatka(dt) {
    this.szkl.klatka(dt); const g = this.gra, J = g.J, p = J.pieszy; if (J.tryb !== 'pieszo' || !this.blisko) { this.plywa = false; if (this.siad || this.lot || this.moja) this.przerwij(); if (this.plyw.wl) this.plyw.schowaj(); return; } this.t += dt; const [gu, gv] = zPlanu(p.x, p.y), stroj = (co, o) => { try { this.plyw.klatka(dt, g.G.jezdziec, {co, ...o}); return true; } catch (e) { if (!this.zlyStroj) console.warn('ogrod: stroj', e); this.zlyStroj = true; this.plyw.schowaj(); return false; } }; const m = g.G.jezdziec.grupa, ustaw = (x, y, z, kat) => { m.position.set(x - OX, z, OY - y); m.rotation.set(0, kat, 0); };
    { const o = J.obok; if (o && podloga(o.x, o.y) != null) { const [x, y] = naPlan(-1.2, -3.4); o.x = x; o.y = y; o.z = g.sw.grunt(x, y); o.v = 0; } if (o && this.wSzklarni) { const [e, f] = zSzk(o.x, o.y); if (e > -8 && e < -1.8 && abs(f) < 2.3) { o.ustaw(...naSzk(-3.7, -3.5), (SZK.kat + 30) * RAD); J.jakWolny = 'stoi'; } } }
    if (this.lot) { this.kamera(dt); const l = this.lot; l.t += dt; const q = min(1, l.t / l.T); p.x = l.a[0] + (l.b[0] - l.a[0]) * q; p.y = l.a[1] + (l.b[1] - l.a[1]) * q; p.v = p.vx = p.vy = p.vz = 0; p.wPow = false; p.z = l.a[2] + (l.b[2] - l.a[2]) * q + sin(q * PI) * l.w; ustaw(p.x, p.y, p.z, p.kat); this.mokry = 1.2; stroj('stoi', {v: 0}); if (q === 1) { this.lot = null; if (l.plum) plusk(p.x, p.y, 1); } return; }
    if (this.siad) {
      const s = this.siad, [x, y] = naPlan(s.u, s.v); if (hypot(p.x - x, p.y - y) > 1.6) { this.siad = null; return; } this.ruch = p.v > .5 ? this.ruch + dt : 0; if (this.ruch > .18 || !this.wolno) { this.wstan(); return; } p.x = x; p.y = y; p.kat = s.kat; p.vx *= .5; p.vy *= .5; ustaw(x, y, s.z, s.kat); if (s.id.startsWith('lez')) { const k = s.kat; m.position.x -= cos(k) * .2; m.position.z += sin(k) * .2; stroj('lezy', {sie: s.sie}); } else if (s.id.startsWith('brzeg')) stroj('brzeg', {sie: s.sie}); else if (this.plyw.wl) this.plyw.schowaj(); this.kamera(dt); if (s.id.startsWith('brzeg') && (this.tP -= dt) < 0) { this.tP = 1.1; fala(...naPlan(s.u + sin(this.t * 3) * .14, s.v < B.v0 ? B.v0 + .28 : B.v1 - .28), .55); } return; }
    if (this.prysznic > 0) { this.prysznic -= dt; p.vx = p.vy = p.v = 0; if ((this.tP -= dt) < 0) { this.tP = .55; plusk(p.x, p.y, .35, ZT + 2.1); } }
    const l = woda(p.x, p.y); this.plywa = l > -90 && l - p.z > .75; if (this.plywa) { const v = min(1, p.v / 1.2); this.mokry = 6; m.rotation.set(0, p.kat, 0); m.position.y = ZW; if (!stroj('plynie', {v: p.v})) { m.position.y = ZW - 1.05 + v * .62; m.rotation.set(0, p.kat, -v * 1.12, 'YXZ'); } if ((this.tP -= dt * (1 + v)) < 0) { this.tP = .75; fala(p.x + cos(p.kat) * v * .5, p.y + sin(p.kat) * v * .5, .35 + v * .5); if (v > .5) zdarzenie('plynie', 'chlup_basen', p.x, p.y, .25); } } else { m.rotation.order = 'XYZ'; this.mokry = max(0, (this.mokry || 0) - dt); if ((this.mokry > 0 || this.prysznic > 0) && gu > -.3 && gu < 11.3 && gv > -.3 && gv < 8.6) stroj('stoi', {v: p.v}); else if (this.plyw.wl) this.plyw.schowaj(); }
    this.kamera(dt);
  }
}
export {podloga, woda};
