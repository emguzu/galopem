 
import {SR, TAU, kl, los, bufor, normuj, filtr, bialy, szumRozowy, zwirek, parsk, oddech, gluchy, brzdek, ziarno} from './synteza.js';
 
export const PODLOZA = {bruk: 'bruk', beton: 'bruk', asfalt: 'bruk', kamien: 'bruk', zwir: 'zwir', zwir_grabiony: 'zwir', grunt: 'ziemia', sciezka: 'ziemia', ubita_ziemia: 'ziemia', ziemia: 'ziemia', piasek: 'piasek', piasek_plaza: 'piasek', laka: 'trawa', trawa: 'trawa', trawnik: 'trawa', rabata: 'trawa', mech: 'trawa', liscie: 'liscie', drewno: 'drewno', pomost: 'drewno', mostek: 'drewno', kladka: 'drewno', grobla: 'ziemia', woda: 'woda', bloto: 'bloto'};
 
const KOPYTO = {
  bruk: [['kopyto', 1.5, 1.02, 9000], ['kamien', .35, 1.3, 7000], ['GLUCHY', .2, 1.2, 900]], zwir: [['kopyto', .22, .72, 1500], ['zwir', .75, .9, 9000]], ziemia: [['kopyto', .5, .78, 2300], ['GLUCHY', .5, 1, 1200], ['zwir', .1, .8, 3000], ['bloto', .06, 1.2, 3000]],
  piasek: [['GLUCHY', .45, .9, 1100], ['trawa', .85, .75, 3200], ['kopyto', .14, .7, 1500]], trawa: [['GLUCHY', .5, 1, 1200], ['trawa', 1.1, .9, 6000], ['kopyto', .34, .85, 2300]], liscie: [['GLUCHY', .45, 1, 1200], ['liscie', .5, .95, 9000], ['kopyto', .2, .82, 2000]],
  drewno: [['deska', .9, .95, 6000], ['kopyto', .75, .85, 3600], ['GLUCHY', .3, 1.5, 1200]], woda: [['kaluza', .8, .85, 9000], ['GLUCHY', .25, 1, 500]], bloto: [['bloto', .7, .85, 5000], ['GLUCHY', .35, .9, 1000], ['kopyto', .12, .75, 1600]]};
 
const POZ = {bruk: 1.8, zwir: 1.45, ziemia: 1.6, piasek: 1.05, trawa: 1.1, liscie: 1, drewno: 1.9, woda: .88, bloto: 1};
for (const p in KOPYTO) for (const w of KOPYTO[p]) w[1] *= POZ[p];
const BUT = {bruk: [['kamien', .5, 1, 9000]], zwir: [['zwir', .5, 1.1, 9000]], ziemia: [['zwir', .16, .9, 3500], ['GLUCHY', .22, 1.3, 700]], piasek: [['trawa', .4, .8, 2600]], trawa: [['trawa', .5, 1.1, 8000]], liscie: [['liscie', .5, 1.1, 9000]], drewno: [['deska', .7, 1.05, 7000]], woda: [['kaluza', .55, 1.1, 9000]], bloto: [['bloto', .5, 1.05, 6000]]};
 
const CHOD = {step: [v => .45 + .3 * v, [[0, .8], [.25, .62], [.5, .75], [.75, .6]]], klus: [v => .95 + .13 * v, [[0, .95], [.012, .5], [.5, .9], [.513, .5]]], galop: [v => 1.15 + .075 * v, [[0, .8], [.21, 1], [.235, .6], [.44, .92]]], cwal: [v => 1.3 + .075 * v, [[0, .8], [.1, .75], [.27, 1], [.385, .95]]]};
export const chodZPredkosci = v => v < .25 ? 'stoj' : v < 2.4 ? 'step' : v < 5 ? 'klus' : v < 9 ? 'galop' : 'cwal';
export class Ruch {
  constructor(d) { this.d = d; this.faza = 0; this.nast = 0; this.oddechT = 0; this.wys = 0; this.wPow = false; this.skrzyp = 0; }
  uderz(t, tab, sila, pan = 0, skala = 1) { const d = this.d; for (const [n, g, r, lp] of tab) { const b = n === 'GLUCHY' ? gluchy(d.ctx, 74) : d.probki.daj(n); d.puscBufor(b, {t, g: g * sila * los(.82, 1.08) * skala, r: r * los(.94, 1.06), lp: lp * (.55 + .45 * sila), pan, szyna: 'efekty', echo: .05}); } }
   
  kopyto(sila = .8, podloze = 'trawa', noga = 0, t = this.d.t()) { this.uderz(t, KOPYTO[PODLOZA[podloze] || 'trawa'], sila, noga % 2 ? .1 : -.1); }
  krok(sila = .6, podloze = 'trawa', t = this.d.t()) { this.uderz(t, BUT[PODLOZA[podloze] || 'trawa'], sila); }
  klatka(dt, s, t) {
    const v = Math.abs(s.predkosc || 0), pod = s.podloze || 'trawa', kon = s.tryb === 'kon', pow = !!s.powietrze;
    if (this.wPow && !pow && (kon || s.tryb === 'motor') && s.autoLadowanie !== false) this.ladowanie(kl(this.czasPow / .7, .25, 1), pod, s.tryb); this.czasPow = pow ? (this.wPow ? this.czasPow + dt : 0) : this.czasPow; this.wPow = pow;
    const chod = s.chod || chodZPredkosci(v);
    if (kon && !pow && chod !== 'stoj' && CHOD[chod] && s.kopyta !== 'reczne') { const [f, U] = CHOD[chod], hz = f(v), p0 = this.faza; this.faza += dt * hz; for (let c = Math.floor(p0); c <= this.faza; c++) for (const [i, [u, sila]] of U.entries()) { const x = c + u; if (x >= p0 && x < this.faza) this.kopyto(sila * (chod === 'step' ? .7 : chod === 'klus' ? .72 : .85), pod, i, t + .02 + (x - p0) / hz + los(.006)); }
      if (Math.floor(this.faza) !== Math.floor(p0)) { this.cykl = (this.cykl || 0) + 1; if (Math.random() < .5) this.d.puscBufor(this.d.probki.daj('skora'), {t: t + los(.1), g: .1 + .05 * los(), r: los(.7, .95), lp: 3200, szyna: 'efekty'}); if (chod !== 'step' && Math.random() < .55) this.d.puscBufor(brzdek(this.d.ctx), {t: t + .03, g: .014, r: los(.9, 1.15), szyna: 'efekty'});
        if (chod === 'galop' || chod === 'cwal') this.d.puscBufor(oddech(this.d.ctx, this.cykl % 2), {t: t + .55 / hz, g: (chod === 'cwal' ? .2 : .11) * (.7 + .5 * this.wys), r: 1.1, szyna: 'efekty'}); } }
    if (s.tryb === 'pieszo' && !pow && v > .25 && s.kopyta !== 'reczne') { const hz = v > 2.6 ? 2.2 + v * .14 : 1.15 + v * .45, p0 = this.faza; this.faza += dt * hz; if (Math.floor(this.faza) !== Math.floor(p0)) this.krok(v > 2.6 ? .75 : .5, pod, t + .02); }
    this.wys += ((kon ? kl((v - 4) / 7) : 0) - this.wys) * Math.min(1, dt / 9);  
    if (kon) { this.oddechT -= dt; if (this.oddechT <= 0 && (chod === 'stoj' || chod === 'step' || chod === 'klus')) { const w = this.wys; this.oddechT = 3.6 - 2.7 * w; this.d.puscBufor(oddech(this.d.ctx, 1), {t, g: .035 + .15 * w, r: .8 + .25 * w, szyna: 'efekty'}); if (Math.random() < .07) this.parsk(.5, t + .6); } }
    this.powietrze(v, t, kon ? .75 : 1, pow);
  }
  parsk(g = .6, t = this.d.t()) { this.d.puscBufor(parsk(this.d.ctx, Math.random() * 3 | 0), {t, g: g * .5, r: los(.92, 1.08), szyna: 'efekty', echo: .08}); }
  rzenie(g = .8, t = this.d.t(), o = {}) { this.d.puscBufor(this.d.probki.daj('rzenie'), {t, g: g * .5, r: los(.93, 1.04), szyna: 'efekty', echo: .2, ...o}); this.d.przycisz(3, 1.2); }
  skok(tryb = 'kon', t = this.d.t(), pod = 'trawa') { if (tryb === 'motor') return; this.uderz(t, (tryb === 'pieszo' ? BUT : KOPYTO)[PODLOZA[pod] || 'trawa'], 1); if (tryb === 'pieszo') return; this.d.puscBufor(oddech(this.d.ctx, 0), {t: t + .03, g: .3, r: .85, szyna: 'efekty'}); this.d.puscBufor(this.d.probki.daj('skora'), {t: t + .02, g: .3, r: .75, szyna: 'efekty'}); this.d.swist(t, .5, .16, 420, 1500); }
  ladowanie(sila = .8, pod = 'trawa', tryb = 'kon', t = this.d.t()) { const p = PODLOZA[pod] || 'trawa'; if (tryb === 'kon') { this.uderz(t, KOPYTO[p], .75 + .35 * sila); this.uderz(t + .075, KOPYTO[p], .6 + .4 * sila); this.uderz(t + .22, KOPYTO[p], .7 * sila); this.d.puscBufor(this.d.probki.daj('skora'), {t: t + .03, g: .22 * sila, r: .8, szyna: 'efekty'}); this.d.puscBufor(oddech(this.d.ctx, 1), {t: t + .06, g: .3 * sila, r: .75, szyna: 'efekty'}); }
    else { this.d.puscBufor(gluchy(this.d.ctx, 58), {t, g: .55 * sila + .2, szyna: 'efekty'}); this.d.puscBufor(this.d.probki.daj('zwir'), {t: t + .01, g: .45 * sila, r: .75, szyna: 'efekty'}); this.d.puscBufor(brzdek(this.d.ctx), {t: t + .015, g: .06 * sila, r: .42, szyna: 'efekty'}); this.d.puscBufor(this.d.probki.daj('skora'), {t: t + .03, g: .25 * sila, r: .55, szyna: 'efekty'}); }
    if (p === 'woda') this.d.puscBufor(this.d.probki.daj('plusk'), {t, g: .8, r: .8, szyna: 'efekty', echo: .1}); }
  drag(stracony = false, t = this.d.t()) {  
    const p = (dt, g, r) => { this.d.puscBufor(this.d.probki.daj('drag'), {t: t + dt, g, r: r * los(.95, 1.05), szyna: 'efekty', echo: .1}); this.d.puscBufor(this.d.probki.daj('drag2'), {t: t + dt, g: g * .5, r: r * .8, lp: 4200, szyna: 'efekty'}); }; p(0, .8, .95); if (stracony) { p(.34, .9, .72); p(.47, .55, .8); p(.57, .4, .75); p(.64, .25, .84); p(.69, .15, .8); this.d.puscBufor(gluchy(this.d.ctx, 74), {t: t + .34, g: .4, szyna: 'efekty'}); } }
  powietrze(v, t, k, pow) { const c = this.d.ctx; if (!this.wiatr) { if (v < 5) return; const s = this.d.petla(szumRozowy(c)), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.Q.value = .6; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(this.d.szyny.efekty); this.wiatr = {s, wy: g, cisza: 0, f: this.d.par(f.frequency, .2), g: this.d.par(g.gain, .25)}; } const x = kl((v - 4) / 12); if (x || pow) this.wiatr.cisza = 0; else if ((this.wiatr.cisza ||= t) < t - 5) { this.wiatr.s.stop(); this.wiatr.wy.disconnect(); this.wiatr = null; return; } this.wiatr.g(k * (.16 * x * x + (pow ? .05 : 0)), t); this.wiatr.f(350 + 900 * x + (pow ? 250 : 0), t); }
}
 
const OBR = [2100, 3900, 6600, 9600];
export function petlaSilnika(ctx, i, gaz) { const rpm = OBR[i], hz = rpm / 120, N = Math.round(Math.max(24, hz * 1.1)), sek = N / hz; return bufor(ctx, `sil${i}${gaz}`, sek, (d, n) => {
  const r = ziarno(31 + i * 7 + gaz), okres = n / N, L = Math.min(n, SR * .11 | 0), rez = gaz ? [[78, .2, 26], [142, .5, 34], [295, .9, 52], [610, .8, 85], [1240, .55, 130], [2500, .3, 210]] : [[74, .25, 24], [131, .6, 40], [262, .55, 60], [540, .3, 100]];
  const im = new Float32Array(L); for (const [f, a, t] of rez) { const fz = r() * .6; for (let k = 0; k < L; k++) im[k] += a * Math.sin(TAU * f * k / SR + fz) * Math.exp(-k / SR * t); }
  for (let c = 0; c < N; c++) { const p = Math.round(c * okres + (r() - .5) * okres * .025), A = 1 + (r() - .5) * (gaz ? .22 : .5), sz = gaz ? .75 : .28, tr = !gaz && r() < .1 ? 1.5 : 0; let lp = 0; for (let k = 0; k < L; k++) { lp += ((r() * 2 - 1) - lp) * (gaz ? .5 : .22); const e = Math.exp(-k / SR * (gaz ? 95 : 130)); d[(p + k + n) % n] += A * (im[k] + lp * e * sz * 2 + lp * tr * Math.exp(-k / SR * 60)); }
    for (let k = 0, q = (p + okres * .5 | 0); k < 260; k++) d[(q + k + n) % n] += .1 * Math.sin(TAU * 3300 * k / SR) * Math.exp(-k / 45) * (.6 + .8 * r()); }  
  normuj(d, gaz ? 2.6 : 1.5); for (let k = 0; k < n; k++) d[k] = Math.tanh(d[k]); let sr = 0; for (let k = 0; k < n; k++) sr += d[k]; sr /= n; for (let k = 0; k < n; k++) d[k] -= sr; normuj(d, .8); }); }
const MOC = 1.02;  
const BIEGI = [0, 4.2, 7.2, 10.4, 14, 99];
export class Silnik {
  constructor(d) { this.d = d; this.rpm = 0; this.obc = 0; this.bieg = 1; this.zmiana = 0; this.wl = false; this.wyboj = 0; this.wybojT = 0; this.fala = 0; this.falaC = 0; this.falaT = 0; this.ulga = 0; this.rowno = 0; this.cisza = 0; }
  zbuduj() { const c = this.d.ctx, w = this.wyj = c.createGain(), f = this.fl = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3000; f.Q.value = .8; w.gain.value = 0; const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 95; hp.Q.value = .6; f.connect(hp); hp.connect(w); w.connect(this.d.szyny.efekty); this.zr = []; this.G = this.d.par(w.gain, .06); this.F = this.d.par(f.frequency, .06);
    this.p = OBR.flatMap((_, i) => [0, 1].map(gaz => { const s = this.d.petla(petlaSilnika(c, i, gaz)), g = c.createGain(); this.zr.push(s); g.gain.value = 0; s.connect(g); g.connect(f); return {i, gaz, r: this.d.par(s.playbackRate, .03), g: this.d.par(g.gain, .04)}; }));
    const z = this.d.petla(zwirek(c)), zf = c.createBiquadFilter(), zg = this.zg = c.createGain(); this.zr.push(z); zf.type = 'bandpass'; zf.Q.value = .7; zg.gain.value = 0; z.connect(zf); zf.connect(zg); zg.connect(this.d.szyny.efekty); this.zF = this.d.par(zf.frequency, .1); this.zG = this.d.par(zg.gain, .07); }
  scisz(t) { if (this.p) { this.G(0, t); this.zG(0, t); } }
  rozbierz() { for (const z of this.zr) z.stop(); this.wyj.disconnect(); this.zg.disconnect(); this.p = null; }  
  zapal(t = this.d.t()) { const c = this.d.ctx; for (let i = 0; i < 4; i++) this.d.puscBufor(petlaSilnika(c, 0, 0), {t: t + i * .11, g: .3, r: .42, dl: .085, szyna: 'efekty'}); this.start = t + .45; this.rpm = 3600; }
  klatka(dt, s, t) {
    const jest = s.tryb === 'motor' && s.silnik !== false; if (!jest) { if (this.wl) { this.wl = false; this.scisz(t); this.cisza = t + 1; } else if (this.p && t > this.cisza) this.rozbierz(); return; }
     
    if (!this.p) { if (!this.mozna && !this.d.offline) return; this.zbuduj(); }
    if (!this.wl) { this.wl = true; this.zapal(t); }
    const v = Math.abs(s.predkosc || 0), gaz = kl(s.gaz ?? (v > .5 ? .6 : 0)), pow = !!s.powietrze; let cel;
    if (s.obroty) cel = s.obroty; else { if (this.zmiana > 0) this.zmiana -= dt; else if (!pow) { if (v > BIEGI[this.bieg] * .97 && this.bieg < 5) { this.bieg++; this.zmiana = .13; } else if (this.bieg > 1 && v < BIEGI[this.bieg - 1] * .72) { this.bieg--; this.zmiana = .09; } }
      const g0 = this.bieg === 5 ? 18 : BIEGI[this.bieg]; cel = v < .6 ? 1850 + gaz * 5200 : Math.max(2300 + gaz * 900, 9300 * v / g0); if (pow) cel = Math.max(cel, 4200) * (gaz > .2 ? 1.22 : .72); }  
    cel = Math.min(cel, 10800); this.rpm += (cel - this.rpm) * Math.min(1, dt / (cel > this.rpm ? .09 : .16)); const p = PODLOZA[s.podloze] || 'trawa', jazda = pow ? 0 : kl(v / 10);
     
    if (t > this.wybojT) { this.wybojT = t + los(.12, .5); this.wyboj = los(-1, 1) * ({bruk: .1, drewno: .12, zwir: .2, trawa: .24}[p] ?? .22) * jazda; }
    if (t > this.falaT) { this.falaT = t + los(1.2, 3.6); this.falaC = Math.random() ** 1.4 * jazda; } this.fala += (this.falaC - this.fala) * Math.min(1, dt / .45);  
    this.rowno = Math.abs(gaz - (this.gazS ?? gaz)) > .12 || this.zmiana > 0 || pow ? 0 : this.rowno + dt; if (!this.rowno) this.gazS = gaz; this.ulga = this.ulga + ((this.rowno > 2 ? 1 : 0) - this.ulga) * Math.min(1, dt / (this.rowno > 2 ? 1.8 : .12));
    const oc = this.zmiana > 0 ? 0 : pow ? gaz * .45 : gaz * (1 - .3 * Math.max(0, this.wyboj)) + Math.min(0, this.wyboj) * .4 * gaz - .32 * this.fala * gaz; this.obc += (oc - this.obc) * Math.min(1, dt / .05);
    const r = this.rpm * (1 + .012 * Math.sin(t * 31) * (1 - this.obc) + .008 * Math.sin(t * 1.9) + .006 * Math.sin(t * 5.3 + 1) + .03 * this.wyboj - .03 * this.fala), o = this.obc; let j = 0; while (j < OBR.length - 2 && r > OBR[j + 1]) j++; const u = kl(Math.log(r / OBR[j]) / Math.log(OBR[j + 1] / OBR[j]));
    for (const q of this.p) { const w = q.i === j ? Math.cos(u * Math.PI / 2) : q.i === j + 1 ? Math.sin(u * Math.PI / 2) : 0; q.r(kl(r / OBR[q.i], .3, 2.6), t); q.g(w * (q.gaz ? Math.sin(o * Math.PI / 2) : .75 * Math.cos(o * Math.PI / 2)), t); }
    this.F(900 + 2600 * o + r * .28, t); this.G(t < this.start ? 0 : (.14 + .12 * o + .05 * r / 9000) * MOC * (1 - .16 * this.ulga) * (1 - .26 * this.fala + .5 * this.wyboj) * (s.glosnoscSilnika ?? 1), t);
    const sypie = {bruk: .15, drewno: .2, zwir: 1, piasek: .55, ziemia: .6, trawa: .4, liscie: .5, woda: .5, bloto: .5}[p] ?? .4, sl = pow ? 0 : kl(s.poslizg || 0); this.zF(700 + v * 90 + sl * 1100 + (p === 'zwir' ? 700 : 0), t); this.zG(pow ? 0 : sypie * kl(v / 14) * .22 + sl * (.25 + .35 * sypie), t);
    if (sl > .6 && p === 'bruk' && !(this.pisk > t)) { this.pisk = t + .5; this.d.pisk(t, .1 * sl); }
    if (this.obc < .15 && this.poprz > .6 && r > 5000) for (let k = 0; k < 3; k++) if (Math.random() < .6) this.d.puscBufor(gluchy(this.d.ctx, 120), {t: t + los(.05, .5), g: los(.12, .3), r: los(1, 1.7), szyna: 'efekty', echo: .1}); this.poprz = this.obc < .15 ? 0 : Math.max(this.poprz || 0, o);  
  }
}
