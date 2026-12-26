 
import * as T from '../../../lib/three.module.js';
import {reka} from '../stajnia/pielegnacja.js';
import {zPlanu, zSwiata, katX, KAT, NISKO, KASK, JAJKA} from './plan.js';
import {zapis, doAlbumu, KL} from './wejscia.js';
const {min, hypot, exp, sin, cos, atan2, abs} = Math, rozn = (a, b) => atan2(sin(a - b), cos(a - b)), kl = (v, a, b) => v < a ? a : v > b ? b : v, czekaj = ms => new Promise(f => setTimeout(f, ms)), STOP = Symbol('stop');
const PROSBY = ['Kura udaje, że śpi. Jednym okiem patrzy.', 'Kura mówi: „Ko”. To znaczy: nie.'], PO = ['Kura prosi o ciszę. I o poduszkę.', 'Kura zejdzie. W przyszły wtorek. Może.', 'Kask wynajęty. Do odwołania.'];
export class ObslugaKurnika {
  constructor(gra, w, {hud, graj}) {
    Object.assign(this, {gra, w, hud, graj, dom: null, A: [], zajety: true, bieg: 0, trasa: null, uj: null, sch: 0, siega: 0, proby: 0, cel: new T.Vector3(), p: new T.Vector3(), c: new T.Vector3(), d: new T.Vector3(), s: zapis(KL.kurnik)});
    if (!document.getElementById('kurnikCSS')) { const s = document.createElement('style'); s.id = 'kurnikCSS'; s.textContent = 'body.wKurniku .skok{display:none}'; document.head.append(s); } document.body.classList.add('wKurniku');
    w.naDzwiek = (n, o) => n === 'kura' ? this.gdak(o) : graj(n, o); w.naKosz = nr => graj('punkt', {seria: nr}); w.zajety = () => this.zajety; this.rob('wejscie');
  }
  rob(f) { this[f](this.start()).catch(e => { if (e !== STOP) { this.gra.bledy?.push('kurnik: ' + e.message); if (this.w) this.koniec(); } }); }
   
  start() { const nr = ++this.bieg, ok = () => { if (nr !== this.bieg || !this.w) throw STOP; }; return {ok, cz: async ms => { for (; ms > 0; ms -= 100) { await czekaj(min(100, ms)); ok(); while (this.gra.stan !== 'jazda') { await czekaj(120); ok(); } } }}; }
  gdak({sila = .8} = {}) { const d = this.gra.dzwiek; try { for (const [i, r] of [[0, 1.75], [.13, 1.9], [.27, 1.7], [.42, 2.2]]) d.puscBufor(d.probki.daj('kaczka'), {t: d.t() + i, g: .34 * sila, r, szyna: 'efekty'}); } catch {   } }
  async wejscie({ok, cz}) {
    this.sch = 1; await cz(20); this.kadr(this.gra.dom?.skad?.d.id === 'kurnik_klapka' ? 'klapka' : 'wejscie'); while (!this.dom?.wl || this.dom.trwa) await cz(40); const [u] = zSwiata(this.dom.gdzie); if (u < 6) { this.wolno = .3; await this.idz([[4.3, 2.0], [4.75, 2.6]], 50, 6); ok(); this.wolno = 0; await cz(500); } else { this.wolno = .45; await this.idz([[7.35, 4.5]], -125, 5); ok(); this.wolno = 0; } this.koniec(); if (this.w.ile < 1) this.hud.podpowiedz('Sześć jajek się schowało. Szukaj w słomie.', 5); this.w.gdak(0, .6);
  }
  koniec() { this.zajety = this.pelza = this.niski = false; this.co = 0; this.uj = this.trasa = null; if (this.dom) { this.dom.kat = this.gra.J.pieszy.kat; this.dom.zimna = true; } }
   
  akcje(gdzie) {
    if (this.zajety || !this.w) return this.A = []; const [u, v] = zSwiata(gdzie), q = this.w.jajkoPrzy(u, v); if (q) return this.A = [['kkJajko', 'Weź jajko', 'E', true]];
    if (hypot(u - KASK[0], v - KASK[1] + .5) < 1.05) return this.A = [['kkKask', 'Poproś o kask', 'E', this.proby < 3]]; if (hypot(u - 8.05, v - 6.7) < 1.15) return this.A = [['kkKlapka', 'Wyjdź klapką', 'E', true]]; return this.A = [];
  }
  akcja(a) {
    if (this.zajety) return !['pauza', 'wznow', 'ust', 'ok', 'lista', 'dotyk'].includes(a); if (a === 'ok' && this.hud.ek) return false; if (a === 'wsiadz' || a === 'ok') a = this.A[0]?.[0] || ''; const f = {kkJajko: 'jajko', kkKask: 'kask', kkKlapka: 'klapka'}[a]; if (!f) return false; this.rob(f); this.hud.ustawAkcje([]); return true;
  }
  async jajko({cz}) {
    const {w, hud} = this, a = this.gra.J.pieszy, [u, v] = zPlanu(a.x, a.y), q = w.jajkoPrzy(u, v); if (!q) return; this.zajety = true; w.grupa.localToWorld(this.cel.copy(q.p)); this.obroc = katX(atan2(-q.p.z - v, q.p.x - u) * 180 / Math.PI); this.co = 1; this.niski = q.p.y < .4; await cz(300); const n = w.zabierz(q); if (q.i < 3) w.gdak(5 + n % 2, .5); await cz(260); this.zajety = this.niski = false; this.co = 0;
    if (n < JAJKA.length) { hud.wielki(n + ' / ' + JAJKA.length, 800); return; } hud.wielki('Koszyk pełny!', 1300); this.graj('sukces', {sila: .6}); this.s = zapis(KL.kurnik, {jajka: (this.s.jajka | 0) + n}); await cz(900); hud.podpowiedz(this.s.kask ? 'Na wybieg prowadzi klapka. Jest malutka.' : 'A co robi ta kura na kasku?', 5);
  }
  async kask({ok, cz}) {
    const {w, hud} = this; this.zajety = true; this.kadr('kask'); hud.podpowiedz(null); this.graj('klik'); await this.idz([[6.45, 6.0]], 145, 1.6); ok(); w.trzesKask(); w.gdak(0, 1); w.sypnij(KASK[0], KASK[1] - .1, KASK[2] + .5, 7, 1, .9); const n = this.proby++;
    if (n < 2) { hud.podpowiedz(PROSBY[n], 3); await cz(1700); } else if (n === 2) {
      hud.podpowiedz('Dobrze, dobrze. Kura wstaje. Na chwilę.', 2.4); await cz(900); w.wstan(true); await cz(500); w.sypnij(KASK[0], KASK[1] - .2, KASK[2] + .12, 14, 2, 1); this.graj('sukces', {sila: .6}); hud.wielki('Siódme jajko!', 1300); await cz(1400); hud.podpowiedz('Kask jest zajęty. Brat pojedzie w garnku.', 4); await cz(2300); w.wstan(false); w.gdak(0, .7);
      if (!this.s.kask) { this.s = zapis(KL.kurnik, {kask: 1}); if (doAlbumu(this.gra.op?.F, true)) { await cz(700); this.graj('karta'); hud.podpowiedz('Nowa strona w albumie: Kask zajęty.', 4); } }
    } else { hud.podpowiedz(PO[n % PO.length], 3); await cz(1500); } this.koniec();
  }
  async klapka({ok, cz}) { this.zajety = this.pelza = true; this.kadr('klapka'); this.hud.podpowiedz('Brzuch wciągnąć. Uszy też.', 2.4); await this.idz([[8.0, 6.2], [8.06, 6.62]], 90, 3); ok(); this.graj('skrzyp', {sila: .4}); this.w.gdak(8, .5); await cz(350); this.dom.wyjdz('kurnik_klapka'); }
   
  kadr(rodzaj) { this.uj = {rodzaj, a: 0}; }
   
  idz(P, k, maks = 4.5) { return new Promise(ok => { this.trasa = {P, k, t: 0, n: 0, ok, maks}; }); }
  steruj(dt, a, we) {
    we.skok = we.skokNac = false; const [u, v] = zPlanu(a.x, a.y), nisko = this.pelza ? 1.25 : v < NISKO.v + .3 ? 1 : this.niski ? .8 : 0; this.sch += (nisko - this.sch) * (1 - exp(-dt * 7)); if (this.sch > .5) { we.kx *= .7; we.ky *= .7; } if (!this.zajety) return; we.kx = we.ky = 0; const s = this.trasa;
    if (!s) { a.vx = a.vy = 0; if (this.co) a.kat += rozn(this.obroc, a.kat) * (1 - exp(-dt * 12)); return; } s.t += dt; const c = s.P[s.n];
    if (c && s.t < s.maks) { const du = c[0] - u, dv = c[1] - v, d = hypot(du, dv); if (d < (s.n === s.P.length - 1 ? .1 : .2)) s.n++; else { const f = atan2(dv, du) + KAT * Math.PI / 180, m = this.wolno || kl(d * 1.8, .3, .75); we.kx = cos(f) * m; we.ky = sin(f) * m; } }
    else { const k = katX(s.k), r = rozn(k, a.kat); a.vx = a.vy = 0; a.kat += r * (1 - exp(-dt * 10)); if (abs(r) < .1) { this.trasa = null; s.ok(true); } }
  }
   
  poza(dt, a, j) {
    const J = j.jezdziec, K = J?.model?.K, h = this.sch; if (!K) return; if (h > .02) { K.tulow.rotation.z -= .62 * h; K.piers.rotation.z -= .4 * h; K.glowa.rotation.z += .78 * h; K.biodra.position.x -= .05 * h; }
    this.siega += ((this.co ? 1 : 0) - this.siega) * (1 - exp(-dt * 12)); if (this.siega > .02) reka(J, this.cel, this.siega, .6); J.kotwice.dlonL.getWorldPosition(this.d); this.w.niesKosz(this.d, a.kat, sin(a.t * 7) * .06 * min(1, a.v));
  }
  kamera(cam, dt) { const u = this.uj; if (!u) return false; const k = this.w.ujecie(u.rodzaj, innerWidth / innerHeight), f = u.a ? 1 - exp(-dt * 3.4) : 1; u.a = 1; this.p.lerp(k.p, f); this.c.lerp(k.cel, f); cam.position.copy(this.p); cam.up.set(0, 1, 0); cam.lookAt(this.c); if (abs(cam.fov - k.fov) > .01) { cam.fov = k.fov; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); return true; }
  zwolnij() { this.bieg++; this.zajety = false; document.body.classList.remove('wKurniku'); this.w = null; }
}
