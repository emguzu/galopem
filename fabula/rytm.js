 
 
import {el, guzik, kopia} from './dymki.js';
import {rzecz} from './rysunki2.js';
import {rozpisz, ocen} from './rytm_takt.js';
export const SKORKI = {klucz: {przycisk: 'klucz', sztuka: 'klucz', napis: 'Przekręć!'}, dmuchaj: {przycisk: 'podmuch', sztuka: 'iskra', napis: 'Dmuchaj!'}, machaj: {przycisk: 'reka', sztuka: 'reka', napis: 'Machaj!'}, mlot: {przycisk: 'mlot', sztuka: 'podkowa', napis: 'Stuk!'}, wiadra: {przycisk: 'wiadro', sztuka: 'wiadro', napis: 'Podaj!'}, polana: {przycisk: 'polano', sztuka: 'polano', napis: 'Hop!'}, pompa: {przycisk: 'wiadro', sztuka: 'wiadro', napis: 'Pompuj!'}};
export class Rytm {
  constructor(dom, def, {uderzenie = () => {}, takt = () => {}, koniec = () => {}, pauza = () => false} = {}) {
    Object.assign(this, {dom, def, uderzenie, takt, koniec, pauza}); const S = this.S = SKORKI[def.skorka] || SKORKI.mlot, {b, W, koniec: k} = rozpisz(def); Object.assign(this, {b, W, k, t: 0, nr: -1, okno: def.okno || .24});
    this.kropki = Array.from({length: def.wTakcie}, (_, i) => el('i', def.stuk.includes(i) ? 'stuk' : '')); this.sztuki = Array.from({length: def.takty}, () => el('span', '', kopia(rzecz(S.sztuka, 96)))); this.slowo = el('b', 'ry-slowo'); this.slowo.setAttribute('aria-live', 'off');
    this.g = guzik('ry-guz', S.napis, () => {}, kopia(rzecz(S.przycisk, 128)), el('span', '', S.napis)); this.e = el('div', 'rytm', el('div', 'ry-srodek', el('div', 'ry-sztuki', ...this.sztuki), this.slowo, el('div', 'ry-kropki', ...this.kropki)), this.g); this.e.setAttribute('role', 'application'); this.e.setAttribute('aria-label', 'Stukaj w rytm');
    this.e.addEventListener('pointerdown', e => { e.preventDefault(); this.stuk(); }); this._kl = e => { if ([' ', 'Enter'].includes(e.key) && !e.repeat) { e.preventDefault(); e.stopImmediatePropagation(); this.stuk(); } }; addEventListener('keydown', this._kl, true); dom.r.append(this.e);
    let p = performance.now(); const kl = n => { if (!this.e) return; const dt = Math.min(.1, (n - p) / 1000); p = n; if (!this.recznie && !this.pauza()) this.krok(Math.max(0, dt)); if (this.e) this.raf = requestAnimationFrame(kl); }; this.raf = requestAnimationFrame(kl);
  }
  stuk() {
    if (!this.e) return null; const u = ocen(this.W, this.t, this.okno); this.g.classList.remove('hop'); void this.g.offsetWidth; this.g.classList.add('hop'); if (u) { this.sztuki[u.takt].classList.add('mam'); this.uderzenie({nr: this.W.indexOf(u), takt: u.takt, trafione: true, ocena: u.ok, skorka: this.def.skorka}); } return u;
  }
  krok(dt) {
    if (!this.e) return; const d = this.def; this.t += dt; const n = Math.floor(this.t / this.b + 1e-6);
    if (n !== this.nr) { this.nr = n; const i = n % d.wTakcie, t = Math.floor(n / d.wTakcie) - 1; this.kropki.forEach((k, j) => k.classList.toggle('on', j === i)); this.slowo.textContent = d.slowa?.[i] || ''; this.slowo.classList.remove('hop'); void this.slowo.offsetWidth; this.slowo.classList.add('hop'); this.g.classList.toggle('teraz', t >= 0 && d.stuk.includes(i)); this.sztuki.forEach((s, j) => s.classList.toggle('on', j === t)); if (i === 0 && t >= 0) this.takt(t); }
    for (const u of this.W) if (u.ok === null && this.t > u.t + this.okno) { u.ok = 'obok'; this.uderzenie({nr: this.W.indexOf(u), takt: u.takt, trafione: false, ocena: 'obok', skorka: d.skorka}); }
    if (this.t >= this.k) { const w = this.wynik(); this.zamknij(); this.koniec(w); }
  }
  wynik() { return {trafione: this.W.filter(u => u.ok && u.ok !== 'obok').length, rowno: this.W.filter(u => u.ok === 'rowno').length, wszystkie: this.W.length}; }
  zamknij() { cancelAnimationFrame(this.raf); removeEventListener('keydown', this._kl, true); this.e?.remove(); this.e = null; }
}
