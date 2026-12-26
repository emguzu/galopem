 
 
 
 
import * as T from '../lib/three.module.js';
import {OX, OY} from '../swiat/kit.js';
import {Dymki, el, guzik, kopia, kartka} from '../fabula/dymki.js';
import {PORTRETY, obrazek2} from '../fabula/rysunki2.js';
import {Rytm} from '../fabula/rytm.js';
import {imiona} from './wyglad.js';
const {hypot, min, max, sin, cos, PI, atan2} = Math, KL = 'mania3d.zero', czekaj = ms => new Promise(f => setTimeout(f, ms)), P3 = (x, y, z) => new T.Vector3(x - OX, z, OY - y);
const PRZERWANE = Symbol('przerwane');
const RYTM = {skorka: 'pompa', takty: 5, wTakcie: 2, stuk: [0], bpm: 88, slowa: ['w dół', 'w górę']};
export class Zero {
  constructor(gra, o) { Object.assign(this, {gra, ...o, stan: 0, zajeta: false, film: false, t: 0, nad: false, kow: 0, mowil: 0, pyt: 0}); try { this.stan = +localStorage.getItem(KL) || 0; } catch {   } }
   
  podlacz(K, W) { Object.assign(this, {K, W}); K.ustawZero(this.stan === 2); import('../swiat/wnetrza/kuznia/wejscia.js').then(m => { this.Ku = m; K.naDworze(() => { m.doAlbumu(this.gra.op?.F); return m.kowalNaDworze(this.gra); }); }).catch(() => {}); K.naUderzenie(e => { const a = this.gra.gracz, d = hypot(e.x - a.x, e.y - a.y); if (d > 32) return; if (e.gdzie === 'srodek') { if (!this.gra.dom?.wl && !this.gra.zajeta) this.graj('kowadlo', {x: e.x, y: e.y, zasieg: 6, sila: .2}); return; } this.cz.iskry(e.x, e.y, e.z, d < 14 ? 7 : 3, ['#ffd27a', '#ff8a3c'], .7); this.graj('kowadlo', {x: e.x, y: e.y, zasieg: 9, sila: this.film || this.gra.op?.F?.rytm ? .9 : .35, mur: e.gdzie === 'mur'}); }); this.wez = K.zeroSiatka(.8); this.wez.visible = false; this.gra.scena.add(this.wez); }
  zapisz(n) { this.stan = n; try { localStorage.setItem(KL, n); } catch {   } }
  get d() { if (!this._d) { this._d = new Dymki(document.body, {portrety: PORTRETY}); if (!document.querySelector('link[data-chleb]')) { const l = el('link'); l.rel = 'stylesheet'; l.href = new URL('../fabula/chleb.css', import.meta.url); l.dataset.chleb = 1; document.head.append(l); } } return this._d; }
  get ja() { return imiona(this.gra.wyglad)?.gracz || 'Mania'; }
  mow(kto, tekst, mina = 'spokoj') { const D = this.gra.op?.F?.dymki || this.d; D.gora.replaceChildren(); D.okrzyk({kto, tekst, mina, strona: kto === 'narrator' ? 'brak' : 'lewa'}); }
  rozmowa(L) { return this.d.rozmowa(L.map(([kto, tekst, mina]) => ({kto, tekst, mina, nazwa: {kowal: 'Kowal', gracz: this.ja}[kto] || '', strona: {kowal: 'prawa', gracz: 'lewa'}[kto] || 'brak'}))); }
  odl(p) { const a = this.gra.J.a; return hypot(a.x - p[0], a.y - p[1]); }
  get wolno() { const g = this.gra; return this.K && g.stan === 'jazda' && !g.Z && !g.dom.wl && !g.op?.zajeta && !this.zajeta && !g.J.przej; }
   
  akcje(tr) { if (!this.wolno) return []; const L = []; if (tr !== 'motor' && this.odl(this.W.POMPA.p) < (tr === 'kon' ? 3.4 : 2.5)) L.push(['pompa', this.brzek ? 'Zajrzyj do wiadra' : 'Pompuj', 'Enter', true]); if (this.stan === 1 && this.odl(this.K.KOWAL.kowadlo) < 5.5) L.push(['zeroKowal', 'Pokaż zero', 'Enter', true]); return L; }
  akcja(a, ok = false) { if (ok) a = this.akcje(this.gra.J.tryb)[0]?.[0]; if (!this.wolno) return false; if (a === 'pompa') { this.brzek ? this.wyjmij() : this.pompowanie(); return true; } if (a === 'zeroKowal') { this.przybij(); return true; } return false; }
   
  start() { const n = this.bieg = (this.bieg || 0) + 1; this.zajeta = true; const cz = async ms => { await czekaj(ms); if (n !== this.bieg) throw PRZERWANE; }; cz.nr = n; return cz; }
   
  przerwij() { if (!this.zajeta) return; this.bieg++; const g = this.gra; this.rytm?.zamknij(); this.rytm = null; this._d?.zamknijRozmowe(); document.querySelectorAll('.zero-tlo,.zero-wielki').forEach(e => e.remove()); this.czysto(); this.zajeta = this.film = false; this.kadr = null; this.uMur = false; this.W?.pokazZero(0); this.W?.ustawBlask(this.brzek ? .9 : 0); this.K?.ustawZero(this.stan === 2); this.K?.ustawKowala('kuje'); g.zajeta = false; if (this.byl) { this.byl = false; this._k = null; g.obcaKamera = false; g.kamera.skocz(g.J.a); } }
  async naNogi() { const g = this.gra, J = g.J; if (J.tryb === 'pieszo') return; J.a.v = 0; J.zsiadz(); const n = this.bieg; for (let i = 0; i < 40 && (J.przej || J.tryb !== 'pieszo'); i++) { await czekaj(100); if (n !== this.bieg) throw PRZERWANE; } }
  async pompowanie() {
    const g = this.gra, {POMPA, pompuj, ustawBlask} = this.W; const cz = this.start(); try {
      await this.naNogi(); const a = g.J.pieszy; if (g.J.tryb !== 'pieszo') return; a.v = a.vx = a.vy = 0; [a.x, a.y] = POMPA.stoi; a.kat = POMPA.katStoi; this.czysto(); this.kadr = 'pompa'; this.film = true; if (g.J.obok.kto === 'kon' && hypot(g.J.obok.x - POMPA.p[0], g.J.obok.y - POMPA.p[1]) < 4) { const [kx, ky] = POMPA.kon; if (g.sw.odSciany(kx, ky).d > .6) { g.J.kon.x = kx; g.J.kon.y = ky; g.J.kon.kat = POMPA.katKon; g.J.jakWolny = 'stoi'; } } await cz(350);
      const w = await new Promise(f => { this.rytm = new Rytm(this.d, {...RYTM, wTakcie: 2}, {pauza: () => g.stan !== 'jazda', uderzenie: u => { if (!u.trafione) return; pompuj(); this.machnij = .5; this.graj('pompa', {x: a.x, y: a.y}); setTimeout(() => this.graj('chlup', {x: a.x, y: a.y, sila: .5}), 260); if (this.stan === 0 && u.takt === RYTM.takty - 1) this.udalo = true; }, koniec: f}); }); this.rytm = null;
      const dobrze = w.trafione * 2 >= w.wszystkie; this.proby = (this.proby || 0) + !dobrze;
      if (this.stan === 0 && (dobrze || this.proby > 1)) { pompuj(); await cz(420); this.graj('brzek', {x: a.x, y: a.y, sila: 1}); this.brzek = true; ustawBlask(.9); await cz(900); this.mow('narrator', 'Brzdęk. Coś leży na dnie wiadra.'); }
      else if (!dobrze) this.mow('narrator', 'Pompa tylko sapnęła. Równo: w dół, w górę.'); else this.mow('gracz', 'Woda leci! Pachnie jak stary klucz.', 'radosc');
      await cz(500);
    } catch (e) { if (e !== PRZERWANE) throw e; return; } finally { if (cz.nr !== this.bieg) return; this.zajeta = this.film = false; this.kadr = null; this.rytm = null; }
  }
  async wyjmij() {
    const g = this.gra, {POMPA, ustawBlask, pokazZero} = this.W; const cz = this.start(); try {
      await this.naNogi(); const a = g.J.pieszy; [a.x, a.y] = POMPA.stoi; a.v = 0; a.kat = POMPA.katStoi; this.czysto(); this.kadr = 'pompa'; this.film = true; this.graj('chlup', {sila: .4}); this.graj('sukces', {sila: .7}); ustawBlask(1); for (let u = .02; u <= 1; u += .04) { pokazZero(u); await cz(32); } const [x, y, z] = POMPA.wiadro; this.cz.iskry(x, y, z + 1.2, 24, ['#ffd27a', '#fff6e2'], 1.4);
      await this.rozmowa([['gracz', 'Zero! Prawdziwe, z żelaza. Kute.', 'zdziwienie'], ['gracz', 'Kto gubi zera w studni?', 'zdziwienie']]); this.zapisz(1); this.brzek = false; pokazZero(0); ustawBlask(0);
    } catch (e) { if (e !== PRZERWANE) throw e; return; } finally { if (cz.nr !== this.bieg) return; this.zajeta = this.film = false; this.kadr = null; }
  }
  async przybij() {
    const g = this.gra, K = this.K; const cz = this.start(); try {
      this.czysto(); const a = g.J.a; a.v = 0; if (a.tempo != null) a.tempo = 0; this.ustawKonia(); this.kadr = 'kowal'; this.film = true; K.ustawKowala('stoi'); await cz(400);
      await this.rozmowa([['kowal', 'Pokaż no. Toż to moje zero!', 'zdziwienie'], ['kowal', 'Tyle lat na murze była dziura.', 'smutek'], ['kowal', 'Zaczekaj. Idę po drabinę.', 'radosc']]);
      this.czysto(); K.ustawKowala('drabina'); this.kadr = 'mur'; await cz(900); this.wez.visible = false; K.ustawZero(true); this.uMur = true;
      for (let i = 0; i < 4; i++) { K.mlot(); await cz(i === 2 ? 640 : 430); } await cz(500); this.zapisz(2); const [x, y, z] = K.MUR.zero; this.cz.iskry(x, y, z, 40, ['#ffd27a', '#fff6e2', '#ff8a3c'], 2); { const e = el('div', 'zero-wielki', '1902!'); this.d.r.append(e); setTimeout(() => e.remove(), 2300); } this.graj('meta'); { const k = K.KOWAL.kat, q = [x + cos(k) * 1.2, y + sin(k) * 1.2]; this.cz.konfetti(...q, z - 1.9); setTimeout(() => this.cz.konfetti(...q, z - 1.9), 450); } this.cz.konfetti(g.J.a.x, g.J.a.y, g.J.a.z + 2.6); this.radosc = 4; setTimeout(() => this.graj('rzenie'), 700); setTimeout(() => { this.graj('ges', {x: g.J.a.x + 4, y: g.J.a.y}); this.graj('owca', {x: g.J.a.x - 4, y: g.J.a.y}); }, 1300);
      await cz(2600); this.kadr = 'kowal2'; K.ustawKowala('stoi'); await this.rozmowa([['kowal', 'I data jest cała. Kolację stawiam ja.', 'radosc'], ['gracz', 'Hurra! Tysiąc dziewięćset dwa!', 'radosc']]); await this.karta();
    } catch (e) { if (e !== PRZERWANE) throw e; return; } finally { if (cz.nr !== this.bieg) return; K.ustawKowala('kuje'); this.zajeta = this.film = false; this.kadr = null; }
  }
  karta() {
    const F = this.gra.op?.F; this.wAlbumie(F); this.graj('karta'); return new Promise(ok => { const k = kartka('zero-karta', 6, 13), zam = () => { e.remove(); ok(); }, e = el('div', 'zero-tlo'); k.append(kopia(obrazek2('zero')), el('div', 'zero-txt', el('h2', '', 'Zero ze studni'), el('p', 'zdanie', 'To zero naprawdę znalazło się w ziemi.'), el('p', '', 'W wykopie przy starej studni, między domem a dworem, leżało kute zero. Pasuje do daty 19_2. Na którym murze była ta data, jeszcze nie wiemy.'), el('div', 'stemple', el('span', 'pewnosc p-wiemy', 'To wiemy')), guzik('zero-ok', '', zam, 'Dalej'))); e.append(k); e.addEventListener('click', zam); this.d.r.append(e); });
  }
   
  wAlbumie(F) { if (F?.opowiesc >= 2 && this.stan === 2 && !F.stan.osada.s_zero) { F.stan.osada.s_zero = 1; F.zapis.zapisz(); } }
   
  ustawKonia() { const g = this.gra, K = this.K, J = g.J; if (!K || J.tryb === 'pieszo' || J.przej || this.odl(K.KOWAL.kowadlo) > 11) return; const [x, y] = K.naPlan(42.7, -7.2), kat = K.KOWAL.kat - PI / 2 - .25; if (hypot(J.a.x - x, J.a.y - y) > .6) g.przenies(x, y, kat, J.tryb); }
  czysto() { this.gra.op?.F?.dymki.gora.replaceChildren(); this.d.gora.replaceChildren(); }
  kamera() {
    const g = this.gra, K = this.K, c = g.kam, pion = innerHeight > innerWidth; let o, na, f = pion ? 56 : 40; if (this.kadr === 'pompa') { const [x, y, z] = this.W.POMPA.wiadro, k = this.W.POMPA.kat; if (pion) { const [sx, sy] = this.W.POMPA.stoi, mx = (x + sx) / 2, my = (y + sy) / 2; o = P3(mx + cos(k + .75) * 4.7, my + sin(k + .75) * 4.7, z + 1.5); na = P3(mx, my, z + .35); } else { o = P3(x + cos(k + .95) * 3.3, y + sin(k + .95) * 3.3, z + 1.35); na = P3(x - .35 * cos(k), y - .35 * sin(k), z + .55); } } else { const [x, y] = K.KOWAL.p, k = K.KOWAL.kat; if (this.kadr === 'mur') { const [mx, my, mz] = K.MUR.zero; o = P3(mx + cos(k - .62) * 4.6, my + sin(k - .62) * 4.6, mz - .1); na = P3(mx, my, mz - .42); f = pion ? 64 : 46; } else { o = P3(x + cos(k - .3) * 4.1, y + sin(k - .3) * 4.1, 1.85); na = P3(x, y, pion ? 1.1 : .98); } }
    const nowy = this._k !== this.kadr; this._k = this.kadr; if (nowy) g.nowyCien?.(); c.position.copy(o); c.position.y += sin(this.t * .7) * .02; c.up.set(0, 1, 0); c.lookAt(na); if (Math.abs(c.fov - f) > .01) { c.fov = f; c.updateProjectionMatrix(); } if (nowy) { c.updateMatrixWorld(); g.rosliny?.aktualizuj(c, true); }
  }
  klatka(dt) {
    const g = this.gra; if (!this.K) return; this.t += dt; if (this.stan === 2 && g.op?.F !== this._F) { this._F = g.op?.F; this.wAlbumie(this._F); }
    if (this.zajeta !== this.kl) document.body.classList.toggle('wZerze', this.kl = this.zajeta); if (this.zajeta) g.zajeta = true; if (this.film && this.kadr) { g.obcaKamera = true; this.kamera(); this.byl = true; } else if (this.byl) { this.byl = false; this._k = null; if (!g.op?.wl) { g.zajeta = false; g.obcaKamera = false; } g.kamera.skocz(g.J.a); g.nowyCien?.(); } else if (this.zaj0 && !this.zajeta && !g.op?.wl) g.zajeta = false; this.zaj0 = this.zajeta;
    this.radosc = max(0, (this.radosc || 0) - dt); this.machnij = max(0, (this.machnij || 0) - dt);
     
    const w = this.wez; w.visible = this.stan === 1 && !this.uMur && !g.dom.wl && !g.op?.film && g.kamera.widok !== 'oczy'; if (w.visible) { const j = (g.J.tryb === 'motor' ? g.G.cross : g.G.jezdziec).grupa; w.position.set(-.02, .95, .3).applyQuaternion(j.quaternion).add(j.position); w.quaternion.copy(j.quaternion); w.scale.setScalar(.62); }
     
    const dp = this.odl(this.W.POMPA.p), kon = g.J.tryb === 'kon'; if (this.wolno && kon && g.J.a.v < .7 && dp < 3.6 && !this.nad) { this.nad = true; g.pije = 1.7; this.graj('parsk', {sila: .7}); setTimeout(() => { if (!this.zajeta && !g.op?.zajeta) { this.graj('parsk'); g.J.kon.potk = 0; this.mow('narrator', this.stan ? 'Koń dalej nie chce tej wody. Zdania nie zmienił.' : 'Koń wącha wodę i odwraca łeb. Pachnie żelazem.'); } }, 1700); } if (dp > 9) this.nad = false;
     
    if (this.wolno && !this.mowil && this.stan === 0 && !this.K.wSrodku() && g.J.a.v < .5 && this.odl(this.K.KOWAL.kowadlo) < 6 && (!g.op?.wl || !/kowadlo|kuzni/.test(JSON.stringify(g.op.F?.celTeraz?.gdzie || '')))) { if ((this.kow += dt) > 2.5) { this.mowil = 1; this.mow('kowal', 'Ta druga data? Zgubiła jedną cyfrę. Dawno temu.', 'spokoj'); } } else this.kow = 0;
  }
}
