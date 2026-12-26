 
import {nutaBufor} from './instrumenty.js';
import {mruczenie, kl, los, db, poglos, bufor, bialy, filtr, normuj, SR, TAU, szum} from './synteza.js';
import {Probki} from './probki.js';
import {Ruch, Silnik, PODLOZA} from './ruch.js';
import {Otoczenie, MIEJSCA, zestaw} from './otoczenie.js';
import {Muzyka, TEMATY} from './muzyka.js';
import {Liczydlo} from './liczydlo.js';
import {Glosy} from './glosy.js';
export {PODLOZA, MIEJSCA, TEMATY};
const POZIOM = {muzyka: .62, efekty: .82, otoczenie: .85, ui: .6}, KLUCZ = 'mania-dzwiek', GLOSY = 44, DOLEK = 5;
const pamiec = (v) => { try { if (v) localStorage.setItem(KLUCZ, JSON.stringify(v)); else return JSON.parse(localStorage.getItem(KLUCZ)) || {}; } catch { return {}; } };
export class Dzwiek {
   
  constructor(o = {}) {
    this.o = o; this.offline = !!o.ctx; this.u = {muzyka: .8, efekty: .9, otoczenie: .8, ui: .8, wyciszony: false, ...(this.offline ? {} : pamiec()), ...(o.glosnosc || {})}; this.zestaw = 'podworze'; this.tematMiejsca = 'podworze'; this.konce = []; this.gotowy = false; this.pauzaWl = false; this.przyc = {}; this.ost = {tryb: 'menu'}; this.bledy = [];
    this.probki = new Probki(null, o.baza); this.pob = this.probki.pobierz(); this.glosy = this.offline ? null : new Glosy(this);   if (o.ctx) this.zbuduj(o.ctx); else this.odblokuj();
  }
  t() { return this._t ?? this.ctx?.currentTime ?? 0; }
   
  odblokuj() {
    const f = () => { if (!this.ctx) { const K = window.AudioContext || window.webkitAudioContext; if (!K) return; try { if (navigator.audioSession) navigator.audioSession.type = this.o.ignorujPrzelacznik ? 'playback' : 'ambient'; } catch {} const c = new K({latencyHint: 'interactive'}), s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); this.zbuduj(c); } if (this.ctx.state !== 'running' && !document.hidden) this.ctx.resume().catch(() => {}); };
    this.zdejmij = []; const na = (w, z, g) => { w.addEventListener(z, g, {passive: true, capture: true}); this.zdejmij.push(() => w.removeEventListener(z, g, {capture: true})); };
    for (const z of ['pointerup', 'touchend', 'click', 'keydown']) na(window, z, f); na(document, 'visibilitychange', () => { if (!this.ctx) return; (document.hidden ? this.ctx.suspend() : this.ctx.resume()).catch(() => {}); }); na(window, 'pagehide', () => this.ctx?.suspend().catch(() => {}));
    const z = setInterval(() => { if (this.ctx?.state === 'running' && performance.now() - (this.ostKl || 0) > 180) { const t = this.t(); this.muzyka.klatka(.15, {...this.ost, predkosc: 0}, t); if (performance.now() - (this.ostKl || 0) > 600) { this.silnik.scisz(t); this.ruch.wiatr?.g(0, t); } } }, 150); this.zdejmij.push(() => clearInterval(z));  
  }
  zbuduj(c) {
    this.ctx = c; const G = (cel, v = 1) => { const g = c.createGain(); g.gain.value = v; g.connect(cel); return g; }, komp = c.createDynamicsCompressor(); komp.threshold.value = -12; komp.knee.value = 10; komp.ratio.value = 9; komp.attack.value = .004; komp.release.value = .18; komp.connect(G(c.destination, .72));
    this.glowny = G(komp, this.u.wyciszony ? 0 : 1); this.szyny = {}; this.scisz = {}; for (const n of Object.keys(POZIOM)) { this.scisz[n] = G(this.glowny); this.szyny[n] = G(this.scisz[n]); }
    const dol = c.createBiquadFilter(); dol.type = 'peaking'; dol.frequency.value = 850; dol.Q.value = .55; dol.gain.value = 0; this.scisz.muzyka.disconnect(); this.scisz.muzyka.connect(dol); dol.connect(this.glowny); this.miejsceNaKopyta = this.par(dol.gain, .8);  
    if (this.o.jakosc !== 'niska') { const k = c.createConvolver(); k.normalize = true; k.buffer = poglos(c); const w = this.echoPoz = G(this.glowny, .9), hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 180; k.connect(hp); hp.connect(w); this.echa = {}; for (const n of Object.keys(POZIOM)) { this.scisz['e_' + n] = G(k); this.echa[n] = G(this.scisz['e_' + n]); } this.echoMuz = this.echa.muzyka; }
    this.ustaw(); this.probki.ctx = c; this.liczydlo = new Liczydlo(this); this.ruch = new Ruch(this); this.silnik = new Silnik(this); this.otoczenie = new Otoczenie(this); this.muzyka = new Muzyka(this); if (this.o.mapa) this.otoczenie.zMapy(this.o.mapa); for (const f of this.czeka || []) f(); this.czeka = null;
    const wst = this.offline ? 0 : this.liczydlo.policz([['gluchy', 74], ['gluchy', 58], ['gluchy', 120], ['oddech', 0], ['oddech', 1], ['brzdek'], ['parsk', 0], ['parsk', 1], ['parsk', 2], ['szum'], ['szumRozowy']]); if (wst) wst.then(() => { this.muzyka.klatka(0, {...this.ost}, this.t()); this.liczydlo.policz([['zwirek'], ...[0, 1, 2, 3].flatMap(i => [['silnik', i, 0], ['silnik', i, 1]])]).then(() => { this.silnik.mozna = true; }); this.muzyka.zamowStale(); this.liczydlo.policz([['klekot']]); });
    this.gotowosc = Promise.all([this.pob.then(() => this.probki.rozpakuj()), wst]).then(() => { this.gotowy = true; this.bledy.push(...this.probki.bledy); return this; });
  }
  poBudowie(f) { if (this.ctx) f(); else (this.czeka ??= []).push(f); }
  ustaw() { const t = this.t(); for (const n of Object.keys(POZIOM)) for (const s of [this.szyny, this.echa]) s?.[n].gain.setTargetAtTime(POZIOM[n] * this.u[n] ** 1.6, t, .04); this.glowny.gain.setTargetAtTime(this.u.wyciszony ? 0 : 1, t, .03); }
  naSzyne(n, f) { for (const s of [this.scisz[n], this.scisz['e_' + n]]) if (s) f(s.gain); }  
   
  glosnosc(n, v) { if (v === undefined) return this.u[n]; this.u[n] = kl(v); pamiec(this.u); if (this.ctx) this.ustaw(); }
  wycisz(v = !this.u.wyciszony) { this.u.wyciszony = v; this.glosy?.wycisz(v); pamiec(this.u); if (this.ctx) this.ustaw(); return v; }
  pauza(v = true) { this.pauzaWl = v; this.glosy?.pauza(v); this.poBudowie(() => this.poziomy(.08)); }
   
  przycisz(dB = 8, sek = 1.5, tlo = false) { if (!this.ctx) return; const t = this.t(); for (const n of tlo ? ['muzyka', 'otoczenie'] : ['muzyka']) { const p = this.przyc[n], trwa = p && t < p.do; this.przyc[n] = {dB: trwa ? Math.max(p.dB, dB) : dB, do: Math.max(trwa ? p.do : 0, t + sek)}; } this.poziomy(.06, tlo ? ['muzyka', 'otoczenie'] : ['muzyka']); }
  poz(n) { return this.scenkaWl ? {muzyka: .55, otoczenie: .7}[n] || 1 : 1; }
  scenka(v = true) { this.scenkaWl = v; this.poBudowie(() => this.poziomy(.3, ['muzyka', 'otoczenie'])); }
   
  poziomy(tau, L = ['efekty', 'otoczenie', 'muzyka']) { const t = this.t(); for (const n of L) { const q = this.przyc[n], trwa = !this.pauzaWl && q && t < q.do, cel = this.pauzaWl ? (n === 'muzyka' ? .4 : 0) : this.poz(n); this.naSzyne(n, p => { p.cancelScheduledValues(t); p.setTargetAtTime(trwa ? cel * db(-q.dB) : cel, t, tau); if (trwa) p.setTargetAtTime(cel, q.do, .35); }); } }
   
  miejsce(id) { this.zestaw = zestaw(id); this.tematMiejsca = MIEJSCA[this.zestaw].temat; if (this.ctx && this.zestaw !== this.zestE) { this.zestE = this.zestaw; this.echoPoz?.gain.setTargetAtTime({wnetrze: 1.7, osada: 1.4, park: 1.1, wawoz: 1.3, ogrod: 1.1}[this.zestaw] || .8, this.t(), .8); } }
  temat(n = null) { this.poBudowie(() => { this.muzyka.wybor = n; }); }
  zrodlo(id, o) { let z; this.poBudowie(() => z = this.otoczenie.zrodlo(id, o)); return z; }
  mapa(m) { this.poBudowie(() => this.otoczenie.zMapy(m)); }
  klatka(dt, s) { this.ost = s; if (!this.ctx || this.pauzaWl || (!this.offline && this.ctx.state !== 'running')) return; if (!this.offline) this.ostKl = performance.now(); dt = Math.min(dt, .1); const t = this.t(); if (s.miejsce && s.miejsce !== this.idM) { this.idM = s.miejsce; this.miejsce(s.miejsce); } this.muzyka.klatka(dt, s, t); this.miejsceNaKopyta(s.tryb === 'kon' && !s.powietrze ? -DOLEK * kl(Math.abs(s.predkosc || 0) / 1.5) : 0, t); if (!this.gotowy) return; this.ruch.klatka(dt, s, t); this.silnik.klatka(dt, s, t); this.otoczenie.klatka(dt, s, t); }
  zOdleglosci(x, y, zas, s = this.ost) { if (s.x === undefined) return {g: 0, pan: 0, lp: 9000}; const dx = x - s.x, dy = y - s.y, d = Math.hypot(dx, dy), k = (s.kat ?? 90) * Math.PI / 180; return {g: 1 / (1 + (d / zas) ** 2), pan: .85 * (dx * Math.sin(k) - dy * Math.cos(k)) / Math.max(d, 4), lp: 12000 / (1 + d / 45)}; }
   
  graj(n, o = {}) {
    if (!this.ctx || (!this.offline && this.ctx.state !== 'running')) return; const t = o.t ?? this.t(), R = this.ruch, g = o.sila ?? .8;
    if (UI[n]) return UI[n](this, t, o); if (!this.gotowy) return;
    let q = {t, g: g * .5}; if (o.x !== undefined) { const z = this.zOdleglosci(o.x, o.y, o.zasieg || 18); if (z.g < .02) return; q = {t, g: g * .7 * z.g, pan: z.pan, lp: z.lp}; }
    switch (n) {
      case 'parsk': return R.parsk(g, t); case 'rzenie': return o.x === undefined ? R.rzenie(g, t) : R.rzenie(2 * q.g, t, {pan: q.pan, lp: q.lp}); case 'skok': return R.skok(o.tryb || this.ost.tryb, t, o.podloze || this.ost.podloze); case 'ladowanie': return R.ladowanie(g, o.podloze || this.ost.podloze, o.tryb || this.ost.tryb, t);
      case 'drag': return R.drag(!!o.stracony, t); case 'kopyto': return R.kopyto(g, o.podloze || this.ost.podloze, o.noga || 0, t); case 'krok': return R.krok(g, o.podloze || this.ost.podloze, t); case 'silnikStart': return this.silnik.p && this.silnik.zapal(t);
      case 'chlup': this.puscBufor(this.probki.daj('plusk'), {...q, szyna: 'efekty', echo: .1}); return this.puscBufor(this.probki.daj('kaluza'), {...q, t: t + .03, szyna: 'efekty', r: .8});
      case 'uderzenie': this.puscBufor(this.probki.daj('lad_trawa'), {...q, szyna: 'efekty'}); this.puscBufor(this.probki.daj('drag2'), {...q, g: q.g * .6, r: .7, lp: 2500, szyna: 'efekty'}); return this.swist(t, .25, .1, 900, 300);
      case 'swist': return this.swist(t, .35, .25 * g, 500, 2100); case 'pisk': return this.pisk(t, .15 * g); case 'grzmot': return this.puscBufor(this.probki.daj('grzmot'), {...q, r: los(.85, 1.05), szyna: 'otoczenie', echo: .3});
       
      case 'zegar': for (let i = 0; i < 6; i++) this.puscBufor(this.probki.daj('drag2'), {...q, t: t + i * .5, g: q.g * 1.1, r: i % 2 ? 1.75 : 2.05, hp: 500, szyna: 'efekty', echo: .3}); return;
      case 'mruczenie': return this.zWorkera([['mruczenie']], () => this.puscBufor(mruczenie(this.ctx), {...q, t: Math.max(t, this.t()), g: q.g * 1.3, szyna: 'efekty'}));
      case 'skrzyp': this.puscBufor(this.probki.daj('skora'), {...q, g: q.g * .9, r: .42, szyna: 'efekty', echo: .2}); return this.puscBufor(this.probki.daj('skora'), {...q, t: t + .55, g: q.g * .7, r: .5, szyna: 'efekty', echo: .2});
      case 'fortepian': { const F = [[0, 0], [1, .24], [3, .48], [5, .96], [2, 1.5]], N = n => [0, 2, 4, 7, 9][n % 5] + 12 * (n / 5 | 0) + (TEMATY[this.muzyka.G?.n]?.ton ?? 67); this.przycisz(6, 3); return this.zWorkera(F.map(([s]) => ['nuta', 'fortepian', N(s)]), () => { const t1 = Math.max(t, this.t()) + .02; for (const [s, k] of F) { const [b, r] = nutaBufor(this.ctx, 'fortepian', N(s)); this.puscBufor(b, {...q, t: t1 + k, g: q.g * .8, r, szyna: 'efekty', echo: .3}); } }); }
       
      case 'kowadlo': this.dzwon(o.mur ? 'mur' : 'kowadlo', o.mur ? [980, 1610, 2570, 3900] : [1320, 2090, 3480, 4720, 6100], o.mur ? .16 : .42, {...q, r: los(.97, 1.03)}); return this.puscBufor(this.probki.daj('drag2'), {...q, g: q.g * .5, r: 1.3, lp: 1800, szyna: 'efekty'});
      case 'brzek': this.dzwon('brzek', [2310, 3570, 5230, 7010], .8, {...q, echo: .4}); return this.dzwon('brzek', [2310, 3570, 5230, 7010], .8, {...q, t: t + .19, g: q.g * .5, r: 1.06, echo: .4});
      case 'pompa': this.puscBufor(this.probki.daj('skora'), {...q, g: q.g * .8, r: .62, szyna: 'efekty'}); return this.puscBufor(this.probki.daj('drag2'), {...q, t: t + .24, g: q.g * .5, r: .6, lp: 900, szyna: 'efekty'});
      case 'brama': case 'skrzydla': return this.puscBufor(this.probki.daj(n), {...q, r: los(.9, 1.05), szyna: 'efekty', echo: .2});
      default: return this.otoczenie.glos(n, {...q, pan: q.pan});
    }
  }
   
  zWorkera(L, f) { if (this.offline) f(); else this.liczydlo.policz(L).then(f); }
  par(p, tau) { let o = NaN, k = -9; return (v, t) => { if (Math.abs(v - o) < Math.max(.002, Math.abs(o) * .006) && (v || !o) || t - k < .035 && v) return false; p.setTargetAtTime(v, t, tau); o = v; k = t; return true; }; }
  petla(b, losowo = false) { const s = this.ctx.createBufferSource(); s.buffer = b; s.loop = true; s.start(this._t ?? 0, losowo ? los(b.duration * .9) : 0); return s; }
  panner() { const c = this.ctx; if (c.createStereoPanner) { const p = c.createStereoPanner(); return {we: p, wy: p, pan: p.pan}; } const g = c.createGain(); return {we: g, wy: g, pan: {value: 0, setTargetAtTime() {}}}; }
  glos({t, g = 1, pan = 0, lp, hp, szyna = 'efekty', echo = 0, dl = 1}) {
    this.konce = this.konce.filter(k => k > t); if (this.konce.length >= GLOSY || g < .003) return null; this.konce.push(t + dl); const c = this.ctx, w = c.createGain(); w.gain.value = g; let o = w;
    for (const [typ, f] of [['lowpass', lp], ['highpass', hp]]) if (f && f < 14000) { const b = c.createBiquadFilter(); b.type = typ; b.frequency.value = f; o.connect(b); o = b; } if (pan) { const p = this.panner(); p.pan.value = kl(pan, -1, 1); o.connect(p.we); o = p.wy; } o.connect(this.szyny[szyna]); if (echo && this.echa) { const e = c.createGain(); e.gain.value = echo; o.connect(e); e.connect(this.echa[szyna]); } return {we: w};
  }
  puscBufor(b, o) { if (!b) return; const r = o.r || 1, dl = Math.min(o.dl || 99, b.duration / r), t = Math.max(o.t ?? this.t(), 0), w = this.glos({...o, t, dl}); if (!w) return; const s = this.ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = r; s.connect(w.we); s.start(t); if (o.dl) { w.we.gain.setValueAtTime(o.g ?? 1, t + dl * .7); w.we.gain.linearRampToValueAtTime(0, t + dl); s.stop(t + dl + .01); } s.onended = () => w.we.disconnect(); return s; }
  swist(t, dl, g, f1, f2) { const w = this.glos({t, g, dl}); if (!w) return; const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), e = c.createGain(); s.buffer = szum(c); s.loop = true; f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + dl); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1, t + dl * .45); e.gain.linearRampToValueAtTime(0, t + dl); s.connect(f); f.connect(e); e.connect(w.we); s.start(t, los(2)); s.stop(t + dl + .02); }
  dzwon(n, F, tau, o) { const b = bufor(this.ctx, 'dzwon_' + n, Math.min(1.6, tau * 4), (d, N) => { for (let i = 0; i < N; i++) { const s = i / SR; let v = 0; for (let k = 0; k < F.length; k++) v += Math.sin(TAU * F[k] * s) * Math.exp(-s / (tau / (1 + k * .55))) / (1 + k * .6); d[i] = v * Math.min(1, s / .0015); } normuj(d); }); return this.puscBufor(b, {...o, g: (o.g || .4) * .5, szyna: 'efekty'}); }
  pisk(t, g) { const b = bufor(this.ctx, 'pisk', .4, (d, n) => { const s = filtr(bialy(n), 'bp', 1900, 5); let p = 0; for (let i = 0; i < n; i++) { const u = i / n; p += (1250 - 220 * u + s[i] * 260) / SR; d[i] = (Math.sin(TAU * p) + .5 * Math.sin(TAU * p * 2.02) + s[i]) * Math.sin(Math.PI * u ** .5) ** 1.2; } normuj(d); }); this.puscBufor(b, {t, g, r: los(.9, 1.1), szyna: 'efekty'}); }
   
  nutka(i, st, t, g = .5, dl = .5, okt = 0) { const n = this.muzyka.G?.n, mol = n === 'osada' || n === 'motocross', P = mol ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9], ton = n ? TEMATY[n].ton : 67, m = ton + 12 * (Math.floor(st / 5) + okt) + P[((st % 5) + 5) % 5], k = this.ctx.createGain(); k.gain.value = g; k.connect(this.szyny.ui); if (this.echa) { const e = this.ctx.createGain(); e.gain.value = .22; k.connect(e); e.connect(this.echa.ui); } this.muzyka.nuta(k, i, m, t, 1, dl, .2).addEventListener('ended', () => k.disconnect()); }
  zniszcz() { this.liczydlo?.zniszcz(); this.zdejmij?.forEach(f => f()); if (!this.offline) this.ctx?.close().catch(() => {}); }
}
const stuk = (d, t, g, r, n = 'drag') => d.puscBufor(d.probki.daj(n), {t, g, r, szyna: 'ui'});
 
const UI = {
  bruk: (d, t, o) => d.nutka('kalimba', 3 + (o.seria || 0) % 6, t, .13, .3), silos: (d, t, o) => { d.nutka('gitara', o.nr || 0, t, .6, 2, -1); d.nutka('dum', 0, t, .3); },
  klik: (d, t) => { stuk(d, t, .9, 1.6); }, wybierz: (d, t) => { stuk(d, t, .3, 1.35); d.nutka('kalimba', 2, t + .01, .35); d.nutka('kalimba', 5, t + .07, .4); }, wstecz: (d, t) => { stuk(d, t, .3, 1.15); d.nutka('kalimba', 2, t + .01, .3); d.nutka('kalimba', 0, t + .08, .3); }, suwak: (d, t) => stuk(d, t, .16, 2.2),
  blad: (d, t) => { stuk(d, t, .4, .8); stuk(d, t + .13, .35, .68); }, karta: (d, t) => d.puscBufor(d.probki.daj('kartka'), {t, g: .5, r: los(.95, 1.1), szyna: 'ui'}), zdjecie: (d, t) => d.puscBufor(d.probki.daj('migawka'), {t, g: .5, szyna: 'ui'}),
  punkt: (d, t, o) => d.nutka('kalimba', 5 + (o.seria || 0) % 8, t, .5),  
  czysto: (d, t, o) => { const s = (o.seria || 0) % 5; d.nutka('kalimba', 3 + s, t, .42); d.nutka('harfa', 5 + s, t + .06, .4); }, zrzutka: (d, t) => { d.nutka('kalimba', 1, t, .4); d.nutka('kalimba', 0, t + .12, .4, .5, -1); d.przycisz(5, .5); },
  odliczanie: (d, t) => { stuk(d, t, .5, .9); d.nutka('gitara', 0, t, .5, .35); }, start: (d, t) => { stuk(d, t, .6, 1.2); for (const [i, s] of [0, 3, 5, 8].entries()) d.nutka('gitara', s, t + i * .012, .5, 1.4); d.puscBufor(d.probki.daj('drag2'), {t, g: .3, szyna: 'ui'}); },
   
  sukces: (d, t) => { d.przycisz(7, 1.6); [[0, 0], [1, .11], [3, .22], [5, .44], [7, .55]].forEach(([s, k]) => { d.nutka('kalimba', s, t + k, .5, 1); d.nutka('gitara', s, t + k, .35, 1.2, -1); }); },
  kolor: (d, t) => { d.przycisz(9, 3.2, true); [0, 1, 3, 5, 6, 8, 10].forEach((s, i) => d.nutka('harfa', s, t + i * .13, .42, 2)); d.nutka('smyczki', 0, t + .1, .16, 2.4); d.nutka('smyczki', 3, t + .1, .14, 2.4); d.nutka('dzwonek', 5, t + .95, .2, 2.5); d.swist(t, 1.2, .07, 600, 5200); },
  meta: (d, t) => { d.przycisz(9, 3, true); [[0, 0], [1, .15], [3, .3], [5, .6], [4, .9], [3, 1.05], [5, 1.35]].forEach(([s, k]) => { d.nutka('flet', s, t + k, .34, k > 1.3 ? 1.6 : .2, 0); d.nutka('gitara', s, t + k, .45, 1.2, -1); d.nutka('kalimba', s, t + k, .35, 1); }); for (const k of [0, .6, 1.35]) d.nutka('dum', 0, t + k, .5); for (const s of [0, 3, 5, 7]) d.nutka('gitara', s, t + 1.36 + s * .006, .32, 2); },
  porazka: (d, t) => { d.przycisz(7, 1.8); [[3, 0], [2, .22], [1, .44], [0, .72]].forEach(([s, k]) => d.nutka('gitara', s, t + k, .45, .9, -1)); },
};
