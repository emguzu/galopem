 
import {Wierzchowiec, kl, roznica} from './wierzchowiec.js';
const {sin, cos, abs, min, max, atan2, exp, floor} = Math;
export class Kon extends Wierzchowiec {
  constructor(J) { super(J, J.S.kon); this.kto = 'kon'; this.jablka = this.P.jablka; this.zryw = 0; this.poZrywie = 0; this.ostroznie = 0; this.debaKat = 0; this.puste = 0; this.brykT = 0; this.dojazd = null; this.odZrywu = 9; this.g = 0; this.sprint = this.zmeczony = false; this.odSprintu = 9; }
  ustaw(x, y, kat) { super.ustaw(x, y, kat); Object.assign(this, {zryw: 0, poZrywie: 0, ostroznie: 0, jablka: this.P.jablka, puste: 0, brykT: 0, dojazd: null, odZrywu: 9, g: 0, sprint: false, zmeczony: false, odSprintu: 9}); return this; }

   
  galopWe(we, dt) {
    const P = this.P, J = this.J; this.g = this.tempo >= 3 && this.vCel == null ? kl(we.gaz || 0, -1, 1) : 0; const chce = this.g > P.sprintOd - (this.sprint ? .07 : 0)  , bylo = this.sprint;
    if (!chce || this.jablka <= 0 && J.zawody) { if (chce && this.sprint) { this.zmeczony = true; this.zd('brakJablek'); } this.sprint = false; } else if (!this.zmeczony || this.jablka >= 1 || !J.zawody) { this.sprint = true; this.zmeczony = false; }
    if (this.sprint) { if (!bylo && this.odSprintu > 2 && this.v > 3) { this.odZrywu = 0; this.zd('zryw', {jablka: this.jablka}); } this.odSprintu = 0; if (J.zawody) this.jablka = max(0, this.jablka - dt / P.zrywCzas * kl((this.g - P.sprintOd) / (1 - P.sprintOd), .35, 1)); } else this.odSprintu += dt; this.zryw = this.sprint ? 1 : 0;
  }
   
  celG(g, sprint) { const P = this.P, b = this.baza() + (this.J.vBaza || 0) * (1 - .5 * abs(g)), s = P.sprintOd; return g < 0 ? this.wolniej(b, g, P.predkosci[1]) : max(b, b + (P.bezSil - b) * min(1, g / s)) + (sprint ? max(0, g - s) / (1 - s) * (P.predkosci[4] - P.bezSil) : 0); }
   
  tempoKrokow() { const v = this.v; return this.wPow ? 0 : [0, .45 + .3 * v, .95 + .13 * v, 1.15 + .075 * v, 1.3 + .075 * v][this.chod]; }
   
  dlugoscKroku(v = this.v) { return v / (v > this.P.progi[3] ? 1.3 + .075 * v : 1.15 + .075 * v); }

   
   
  przewidzV(s) { const P = this.P; let v = this.v, pr = this.premia, sil = this.sprint ? (this.J.zawody ? this.jablka * P.zrywCzas : 99) : 0; const Q = this.premie.map(q => [q.razy - 1, q.czas]), d = .08; for (let t = 0; s > 0 && t < 4; t += d) { let c = this.wiatr ? this.J.S.wiatr.razy : 1; for (const q of Q) if (q[1] > t) c += q[0]; pr += (min(c, this.J.S.premiaMax) - pr) * (1 - exp(-d / (c > pr ? .09 : .3))); const vt = this.celV(this.g, pr, (sil -= d) > 0) * (this.ostroznie > t ? P.ostroznieV : 1); v += kl(vt - v, -P.zwalnianie * d, (sil > 0 ? P.zrywPrzysp : P.przyspieszenie[3]) * d); s -= v * d; } return max(P.progi[1], v); }
   
  celV(g, premia, sprint) { const P = this.P; return min(sprint && this.wiatr ? P.vMaxWiatr : P.vMax, this.celG(g, sprint) * (1 + (premia - 1) * (1 - .4 * max(0, g)))); }
  dojazdDo(dt, n) {
    const D = this.dojazd; if (this.wPow) { if (D && this.cel) this.dojazd = null; return; }
    if (D && abs(this.g - D.g) > .18 && D.d - this.odlegloscOdbicia() > 9) D.nowy = true; if (D && n?.o === D.o && !D.nowy) { D.d = n.d; D.brak = 0; return; } if (D && !n && (D.brak += dt) < .35) return; this.dojazd = null;
    if (n && this.tempo >= 3 && this.vCel == null && this.v > 3 && (n.d - this.v * this.L.t) / this.v < this.P.dojazdS) { let v = this.v; for (let i = 0; i < 3; i++) v = this.przewidzV(max(0, n.d - v * this.L.t)); this.dojazd = {o: n.o, d: n.d, v, brak: 0, g: this.g}; }
  }
  odlegloscOdbicia(v = this.dojazd ? this.dojazd.v : this.v) { return v * this.L.t; }
   
  skokBezPrzeszkody() { if (this.brykT > 0) return; if (++this.puste > this.J.S.skok.pusteSkoki) { this.brykT = this.J.S.skok.brykCzas; this.odbij(null, null, .4); this.zd('bryk'); } else this.odbij(null); }

  krok(dt, we) {
    const P = this.P, sw = this.J.sw; this.galopWe(we, dt); this.krokPremii(dt); this.liczNacisniecia(dt, we); this.odZrywu += dt; this.brykT = max(0, this.brykT - dt); if (this.odNac > 2.2) this.puste = 0; this.okno = this.odZrywu < this.P.zrywWaskoS ? this.P.zrywWasko : 1;
    const n24 = this.n24 = this.v > 1.2 ? sw.naWprost(this.x, this.y, this.kat, 24) : null; this.dojazdDo(dt, n24);
    this.potk = max(0, this.potk - dt); this.deba = max(0, this.deba - dt); this.ostroznie = max(0, this.ostroznie - dt); if (!this.sprint) this.jablka = min(P.jablka, this.jablka + dt / (this.J.jablkoCo || P.jablkoCo));
     
    const u = this.deba > 0 ? 0 : this.skretWe(we, P.promien); this.skret += (u - this.skret) * (1 - exp(-dt / P.skretReakcja));
    const om = this.omega() * (this.wPow ? P.skretWPowietrzu : 1); this.kat -= this.skret * om * kl(abs(this.v) / 1.2, this.tempo || this.vCel ? .35 : 0, 1) * dt; if (this.deba > 0) this.kat += roznica(this.debaKat, this.kat) * min(1, dt * 2.6);
     
    const c = cos(this.kat), k = sin(this.kat), sp = (sw.grunt(this.x + c * .9, this.y + k * .9, this.z + .3) - sw.grunt(this.x - c * .9, this.y - k * .9, this.z + .3)) / 1.8, wod = this.woda(dt);
    this.bezRuchu = we.dotyk || we.skret || we.skok ? 0 : this.bezRuchu + dt; const baza = this.vCel ?? P.predkosci[this.tempo], galop = this.tempo >= 3 && this.vCel == null;
    let vt = galop ? this.celV(this.g, this.premia, this.sprint) * this.ostroznyBezPalca(P) : baza;
    vt *= wod * (1 - P.skretZwalnia * abs(this.skret)) * (this.ostroznie > 0 ? P.ostroznieV : 1) * (this.naTorze?.poza ? this.J.S.pozaTorem.kon : 1) * (1 - this.J.S.brzeg.zwalnia * this.naBrzegu);
    if (!this.wPow) vt *= sp > 0 ? max(.12, 1 - sp * P.podGore) : min(1.12, 1 - sp * P.zGory); if (sp > P.stromo && !this.wPow) vt = min(vt, .4); if (this.potk > 0) vt *= .6;
    this.zamiar = we.hamuj || this.deba > 0 ? 0 : galop ? this.celG(this.g, this.sprint) * this.ostroznyBezPalca(P) : baza;  
    vt = this.ogranicz(vt); if (this.deba > 0 || we.hamuj) vt = 0; if (this.skokZa) vt = max(vt, this.v); else if (this.dojazd && this.dojazd.d - this.odlegloscOdbicia() < 12 && galop && !we.hamuj && this.g > -.3 && (this.vMax == null || this.vMax > this.dojazd.v)) vt = kl(this.dojazd.v, vt * (1 - P.dopasujV), vt * (1 + P.dopasujV)); const cf = this.cofanie(dt, we); if (cf != null) vt = cf;
    if (!this.wPow) this.v += kl(vt - this.v, -((we.hamuj && this.v > 0) || this.deba > 0 ? P.hamowanie : this.zwalniaSam || (this.puszczony && !this.J.zawody) ? P.hamowanie * .6 : P.zwalnianie * (1 + max(0, -this.g))) * dt, (this.zryw > 0 ? P.zrywPrzysp : P.przyspieszenie[min(4, this.chodV ?? this.chod)]  ) * dt); this.gaz = kl((vt - this.v) / 2, 0, 1);
    this.skokWe(we, dt); this.x += c * this.v * dt; this.y += k * this.v * dt;
     
    const m = this.mury(P.promien, P.przod - .35, P.tyl - .3);
    if (m && m.d > .1) { const lewo = -m.nx * k + m.ny * c >= 0 ? 1 : -1; if (this.J.pom.potyka && m.d > .72 && this.v > P.debaV) { this.deba = P.debaCzas; this.v = 0; this.debaKat = this.kat + lewo * 1.25; this.blad(); this.zd('deba'); } else { this.v *= 1 - min(1, m.d * m.d * dt * 14); this.blok += dt; if (m.e > 0) this.kat += lewo * dt * 1.7 * m.d; } } else this.blok = max(0, this.blok - dt * 2);
    this.pion(dt, c, k); this.miekko *= exp(-dt * 11); this.sprawdzPrzeszkody(); this.wyglad(dt, sp, om);
  }
  pion(dt, c, k) {
    const sw = this.J.sw, g = sw.grunt(this.x, this.y, this.z + .25);
    if (this.wPow) { this.opad(dt); this.z += this.vz * dt; this.czasPow += dt; if (this.z <= g && this.vz <= 0) this.laduj(-this.vz, g); else if (this.z < g) this.z = g; return; }
    const d = g - this.z, vg = kl(d / dt, -9, 9);
    if (d < -this.P.trzymaniePodloza && !this.plywa) { this.wPow = true; this.vz = 0; this.czasPow = 0; this.odbicie = null; }
    else if (this.v > 5 && this.vzS > 1.1 && this.gleb < .2 && this.z + this.vzS * .14 - .125 > sw.grunt(this.x + c * this.v * .14, this.y + k * this.v * .14, this.z + .25) + .04) { this.wPow = true; this.vz = this.vzS * .9; this.czasPow = 0; this.odbicie = null; this.zd('hop'); }  
    else { if (abs(d) > .1) this.miekko -= d; if (!this.plywa || d > 0) this.z = g; this.vzS += (kl(vg, -6, 6) - this.vzS) * min(1, dt * 12); }
  }
  wyglad(dt, sp, om) {
    const P = this.P; this.pochyl += ((this.wPow ? atan2(this.vz, max(4, this.v)) * .62 : atan2(sp, 1) * .9) - this.pochyl) * min(1, dt * 9.5); this.przechyl += (kl(this.skret * om * this.v * P.przechyl, -P.przechylMax, P.przechylMax) - this.przechyl) * min(1, dt * 7); this.sprezynaPrzysiadu(dt);
     
    const B = P.zapasChodu, ktory = v => { let i = 0; while (i < 4 && v > P.progi[i] + (this.chod > i ? -B[i][1] : B[i][0])) i++; return i; }, c = this.chod, i = ktory(this.v), z = this.v < 0 ? i : ktory(this.zamiar ?? this.v), prog = c ? P.progi[c - 1] : 0; { let j = 0; const cv = this.chodV || 0; while (j < 4 && this.v > P.progi[j] + (cv > j ? -B[j][1] : B[j][0])) j++; this.tV = (this.tV ?? 9) + dt; if (j !== cv && (this.tV >= P.czasChodu || !j || !cv || abs(j - cv) > 1)) { this.tV = 0; this.chodV = j; } } this.tChodu = (this.tChodu ?? 9) + dt; this.tInny = i === c ? max(0, (this.tInny || 0) - dt * 2) : (this.tInny || 0) + dt;
    if (i !== c && (!i || !c || abs(i - c) > 1 && (i > c ? z > c : z < c) || this.tChodu >= P.czasChodu && (i > c ? z > c && (!this.zmuszony || this.tInny > .5) || this.tInny > 1.6 : z < c || this.v < prog * (c > 2 ? .4 : .55) || this.tInny > 1 && this.v < prog * .85))) { this.zmuszony = i < c && z >= c; this.tChodu = this.tInny = 0; this.zd('chod', {z: c, na: i}); this.chod = i; }
     
    let f = this.tempoKrokow(); if (f && this.chod >= 3) { const n = this.n24; if (n) { const zost = (n.d - this.odlegloscOdbicia()) / max(1, this.v) * f; if (zost > .15 && zost < 5) { const e = this.faza + zost, r = e - Math.round(e); f *= 1 - kl(r / zost, -P.dopasujKrok, P.dopasujKrok); } } }
    const b = floor(this.faza); this.faza += dt * f; if (floor(this.faza) !== b) this.zd('takt', {v: this.v});
  }
  laduj(sila, g = this.z) {
    const sam = this.cel?.jak === 'sam'; if (sam) { this.ostroznie = this.P.ostroznieCzas; } else if (this.cel?.jak === 'idealnie' && this.sprint) this.jablka = min(this.P.jablka, this.jablka + this.P.zrywZaIdealnie * .5); if (this.cel) this.puste = 0; this.z = this.plywa ? this.z : g; this.wPow = false; this.vz = 0; this.vzS = 0; this.przysiadV -= kl(sila * .62, 1, 6);
    this.zd('ladowanie', {sila: kl(sila / 9, .15, 1), czas: this.czasPow, cel: this.cel, jak: this.cel?.jak}); this.odbicie = null; this.pelny = false; if (sila > 13 && this.J.pom.potyka) this.potknij();
  }
}
