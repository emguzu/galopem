
import * as T from '../../../lib/three.module.js';
import {Rytm} from '../../../fabula/rytm.js';
import {reka} from '../stajnia/pielegnacja.js';
import {naPlan, zPlanu, zSwiata, katX, KAT, STOI} from './plan.js';
import {zapisK, doAlbumu} from './wejscia.js';
const {min, max, abs, hypot, exp, sin, cos, atan2} = Math, rozn = (a, b) => atan2(sin(a - b), cos(a - b)), kl = (v, a, b) => v < a ? a : v > b ? b : v, czekaj = ms => new Promise(f => setTimeout(f, ms)), STOP = Symbol('stop');
const DMUCH = {skorka: 'dmuchaj', takty: 4, wTakcie: 2, stuk: [0], bpm: 84, slowa: ['dmuch', 'wdech'], okno: .3}, KUJ = {skorka: 'mlot', takty: 6, wTakcie: 2, stuk: [0], bpm: 92, slowa: ['ty', 'kowal'], okno: .28};
const POCHWALY = ['Równa jak stół. Wieszamy!', 'Taka to i konia ucieszy.', 'Dzwoni czysto. Dobra robota.', 'Jeszcze ciepła, a już ładna.', 'Belka się cieszy. Ja też.'];
let witany = false;

export class ObslugaKuzni {
  constructor(gra, w, {hud, graj}) {
    Object.assign(this, {gra, w, hud, graj, dom: null, A: [], zajety: false, bieg: 0, trasa: null, uj: null, ruch: false, rytm: null, co: null, mach: 1, dlon: 0, p: new T.Vector3(), c: new T.Vector3(), cel: new T.Vector3(), s: zapisK.czytaj()});
    if (!document.getElementById('kuzniaCSS')) { const s = document.createElement('style'); s.id = 'kuzniaCSS'; s.textContent = 'body.wKuzni .skok{display:none}'; document.head.append(s); } document.body.classList.add('wKuzni');
    w.naDzwiek = graj; w.naZnalezisko = (q, nowe) => { this.D?.gora.replaceChildren(); if (q.id === 'wzory') { this.uj = {rodzaj: 'wzory', a: 0, t: 3.4}; this.ruch = false; } if (!nowe) return; if (!this.s.zn.includes(q.id)) { this.s.zn.push(q.id); zapisK.zapisz(this.s); } if (q.id === 'wzory' && doAlbumu(gra.op?.F)) setTimeout(() => { if (this.w) { graj('karta'); hud.podpowiedz('Nowa strona w albumie: Skrytka pod kuźnią.', 4); } }, 5200); };
    if (w.kowal && !witany) { witany = true; setTimeout(() => { if (this.w && !this.zajety) this.mow(gra.zero?.stan === 0 ? 'Ta druga data na murze? Zgubiła jedną cyfrę. Dawno temu.' : 'Wejdź śmiało. Iskry gryzą tylko żelazo.'); }, 4200); }
  }
  get D() { return this.gra.zero?.d; }
  mow(tekst, mina = 'radosc') { const D = this.D; if (!D || !this.w?.kowal) return; this.hud.podpowiedz(null); D.gora.replaceChildren(); D.okrzyk({kto: 'kowal', nazwa: 'Kowal', tekst, mina, strona: 'lewa'}); }


  akcje(gdzie) {
    if (this.zajety || this.w.przyDrzwiach(gdzie)) return this.A = []; const [u, v, z] = zSwiata(gdzie); if (abs(z) > .4) return this.A = []; const kuj = ['kuKuj', 'Wykuj podkowę', 'E', true];
    if (hypot(u - STOI.miech[0], v - STOI.miech[1]) < .8) return this.A = [['kuMiech', 'Dmuchnij miechem', 'E', true], ['kuKuj', 'Wykuj podkowę', 'Q', false]]; if (hypot(u - 2.95, v - 2.5) < 1.35) return this.A = [kuj]; return this.A = [];
  }
  /** true = przycisk nalezal do kuzni; klawisze E, Q i Enter trafiaja tu jako 'wsiadz', 'prowadz', 'ok' */
  akcja(a) {
    if (this.zajety) return !['pauza', 'wznow', 'ust', 'ok', 'lista', 'dotyk'].includes(a); if (a === 'ok' && this.hud.ek) return false; const k = {wsiadz: 'E', ok: 'E', prowadz: 'Q'}[a]; if (k) a = this.A.find(q => q[2] === k)?.[0] || ''; if (!a.startsWith('ku')) return false;
    if (a === 'kuMiech') { this.w.dmuchnij(1); this.co = 'miech'; this.t0 = .7; } else this.kuj().catch(e => { if (e !== STOP) this.gra.bledy?.push('kuznia: ' + e.message); }); this.hud.ustawAkcje([]); return true;
  }


  rytmem(def, uderzenie, takt = () => {}) { const g = this.gra; return new Promise(f => { this.rytm = new Rytm(this.D, def, {pauza: () => g.stan !== 'jazda', uderzenie, takt, koniec: w => { this.rytm = null; f(w); }}); }); }
  async kuj() {
    const {w, hud, graj} = this, nr = ++this.bieg, ok = () => { if (nr !== this.bieg || !this.w) throw STOP; }, cz = async ms => { await czekaj(ms); ok(); }; this.zajety = true; document.body.classList.add('wZerze'); hud.podpowiedz(null);
    try {

      w.ustawKowala('stoi'); w.forma(0); w.zel.cieplo = .12; w.dajZelazo('ogien'); this.kadr('miech'); await this.idz([[3.45, 3.95], STOI.miech], STOI.miech[2]); ok(); this.co = 'miech'; this.t0 = 99; await cz(250);
      await this.rytmem(DMUCH, u => { if (u.trafione) w.dmuchnij(1); }); ok(); w.zel.cieplo = max(w.zel.cieplo, .9); this.co = null; hud.wielki('Gorące!', 900); graj('punkt'); await cz(500);

      this.kadr('kuj'); w.dajZelazo('kowadlo'); await this.idz([[3.5, 3.95], [2.35, 3.3], [2.3, 2.1], STOI.kuj], STOI.kuj[2]); ok(); this.co = 'mlot'; await cz(300);
      const b = 60000 / KUJ.bpm, def = w.kowal ? KUJ : {...KUJ, slowa: ['stuk', 'i raz']}, wynik = await this.rytmem(def, u => { if (u.trafione) { this.mach = 0; w.uderz(1); } }, t => { w.forma(1 + (t >> 1) > 3 ? 3 : (t + 1) >> 1); if (w.kowal) { w.ustawKowala('rytm'); setTimeout(() => { if (nr === this.bieg && this.rytm) w.mlot(); }, b - 130); } }); ok(); w.forma(3); w.ustawKowala('stoi'); this.co = null; await cz(350);

      await w.dajZelazo('beczka'); ok(); graj('chlup', {sila: .8}); graj('parsk', {sila: .9}); w.sypnij(3.62, 1.62, .62, 26, 2, 1.4); await cz(1000); const n = this.s.podkowy; this.kadr('belka'); await w.dajZelazo('belka', n % 12); ok(); this.s.podkowy = n + 1; zapisK.zapisz(this.s); w.ustawPodkowy(this.s.podkowy); w.dajZelazo(null); graj('sukces', {sila: .6}); graj('brzek', {sila: .6}); w.sypnij(1.5 + n % 12 * .178, 4.85, 1.3, 14, 3, 1.1);
      hud.wielki(n ? n + 1 + '. podkowa!' : 'Pierwsza podkowa!', 1500); await cz(1300); this.mow(wynik.rowno * 2 >= wynik.wszystkie ? 'Uderzasz równo jak zegar. Wieszamy!' : POCHWALY[n % POCHWALY.length]); await cz(1100);
    } finally { if (nr === this.bieg) this.koniec(); }
  }
  koniec() { this.zajety = false; this.co = null; this.uj = null; this.trasa = null; document.body.classList.remove('wZerze'); if (this.w) { this.w.ustawKowala('kuje'); if (this.dom) { this.dom.kat = this.gra.J.pieszy.kat; this.dom.zimna = true; } if (this.w.zel.gdzie) this.w.dajZelazo(null); } }


  kadr(rodzaj) { this.uj = {rodzaj, a: this.uj ? 1 : 0}; }
  
  idz(P, k) { return new Promise(ok => { this.trasa = {P, k, t: 0, n: 0, ok}; }); }
  steruj(dt, a, we) {
    we.skok = we.skokNac = false; this.ruch = hypot(we.kx, we.ky) > .15; if (this.t0 > 0 && !this.zajety && (this.t0 -= dt) <= 0) this.co = null; if (!this.zajety) return; we.kx = we.ky = 0; const s = this.trasa; if (!s) { a.vx = a.vy = 0; return; } s.t += dt; const [u, v] = zPlanu(a.x, a.y), c = s.P[s.n];
    if (c) { const du = c[0] - u, dv = c[1] - v, d = hypot(du, dv), ost = s.n === s.P.length - 1; if (d < (ost ? .08 : .2)) { s.n++; s.t = 0; } else if (s.t > 4.5) { [a.x, a.y] = naPlan(...s.P.at(-1)); a.z = .15; s.n = s.P.length; } else { const f = atan2(dv, du) + KAT * Math.PI / 180, m = ost ? kl(d * 1.6, .18, .82) : .82; we.kx = cos(f) * m; we.ky = sin(f) * m; } }
    else { const k = katX(s.k), r = rozn(k, a.kat); a.vx = a.vy = 0; a.kat += r * (1 - exp(-dt * 9)); if (abs(r) < .08) { a.kat = k; this.trasa = null; s.ok(true); } }
  }
  
  poza(dt, a, j) {
    const J = j.jezdziec, w = this.w, chce = this.co ? 1 : 0; this.dlon += (chce - this.dlon) * (1 - exp(-dt * 9)); this.mach = min(1, this.mach + dt / .3); const m = w.mlotek; if (m.parent !== J?.kotwice?.dlonP && J) J.kotwice.dlonP.add(m); m.visible = this.co === 'mlot' && this.dlon > .3; if (!J || this.dlon < .02) return;
    if (this.co) this.ost = this.co; if (this.ost === 'miech') this.cel.copy(w.raczka()); else { const f = this.mach, h = f < .3 ? 1.02 + .1 * (f / .3) : 1.12 + .42 * sin((f - .3) / .7 * Math.PI / 2); this.cel.copy(w.nadKowadlem(h, h - 1.02)); } reka(J, this.cel, this.dlon, .9);
  }
  kamera(cam, dt) { const u = this.uj; if (!u) return false; if (u.t && (this.ruch || (u.t -= dt) <= 0)) { this.uj = null; return false; } const k = this.w.ujecie(u.rodzaj, innerWidth / innerHeight), f = u.a ? 1 - exp(-dt * 3.4) : 1; u.a = 1; this.p.lerp(k.p, f); this.c.lerp(k.cel, f); this.fov = f === 1 ? k.fov : this.fov + (k.fov - this.fov) * f; cam.position.copy(this.p); cam.up.set(0, 1, 0); cam.lookAt(this.c); if (abs(cam.fov - this.fov) > .01) { cam.fov = this.fov; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); if (u.t) this.gra.G.jezdziec.grupa.visible = false;  return !u.t; }
  zwolnij() { this.bieg++; this.rytm?.zamknij(); this.rytm = null; this.zajety = false; this.D?.gora.replaceChildren(); this.w.mlotek.removeFromParent(); this.w.mlotek.geometry.dispose(); document.body.classList.remove('wKuzni', 'wZerze'); this.w = null; }
}
