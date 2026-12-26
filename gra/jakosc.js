 
 
 
 
 
const {min, max, floor, round, abs, hypot} = Math, OKRESY = [6.944, 8.333, 11.111, 13.333, 16.667, 20], kwantyl = (L, q) => L[min(L.length - 1, floor(L.length * q))];
export const okres = ms => OKRESY.reduce((a, b) => abs(b - ms) < abs(a - ms) ? b : a);
 
export const OSTROSC = [1, .9, .8, .7], NAJMNIEJ = 1  , PRZY60 = 2;  

export class Rytm {
  constructor() { Object.assign(this, {okr: 16.667, co: 1, zbior: 0, dlug: 0, L: [], spozniona: false, stale: false, szybki: false}); }
   
  get norma() { return max(1, floor(16.9 / this.okr)) * this.co; }
  przerwa() { this.zbior = this.dlug = this.winien = 0; }
  tik(ms) {
    if (!(ms > 0)) return null; if (ms > 250) { this.przerwa(); this.spozniona = false; return ms; }
    this.L.push(ms); if (this.L.length >= 40) { const S = this.L.sort((a, b) => a - b), q = kwantyl(S, .12), sr = S.slice(0, 20).reduce((a, b) => a + b) / 20; this.L = []; if (q < this.okr * 1.3) this.szybki = true; this.stale = !this.szybki && q > this.okr * 1.7 && kwantyl(S, .9) < q * 1.2;   if (q < this.okr * .8 || q < 22 && q > this.okr * 1.15) { if (this.nowy && okres(sr) === this.nowy) { this.okr = this.nowy; this.nowy = 0; } else this.nowy = okres(sr); } else this.nowy = 0; }
    this.zbior += ms; const N = this.norma, m = this.zbior; if (m < (N - .5) * this.okr) return null; this.zbior = 0;
     
    this.winien = max(-this.okr, min(8 * this.okr, (this.winien || 0) + m)); const k = max(1, round(this.winien / this.okr)); this.spozniona = max(1, round(m / this.okr)) > N; if (m < this.okr * .7) { this.winien = max(0, this.winien - m); return m; }  
    this.winien -= k * this.okr; return k * this.okr;
  }
}

export class Automat {
  constructor(poz, {okno = 2000, najPoz = 3, reczny = false} = {}) { Object.assign(this, {poz, poz0: poz, powroty: 0, tPowrot: -1e9, spokoj: 0, st: 0, co: 1, okno, najPoz, reczny, t: 0, w: 0, n: 0, pozne: 0, P: [], jazda: false, spadki: 0, tSt: -1e9, proby: 0, tProby: -1e9, zle: OSTROSC.map(() => 0), jT: 0, jN: 0, jP: 0, czekaj: 2500, gdzie: null, stan: null}); }
   
  przerwa(ms = 1500) { this.w = this.n = this.pozne = 0; this.P = []; this.czekaj = max(this.czekaj, ms); }
  zmien(o) { Object.assign(this, o); this.przerwa(500); return {poz: this.poz, st: this.st, co: this.co}; }
   
  wMenu() {
    const dlugo = this.jT > 15000, zle = this.jN ? this.jP / this.jN : 0; this.jT = this.jN = this.jP = this.spadki = 0; if (!dlugo) return null; const naj = OSTROSC.length - 1; if (this.t - this.tSt > 3e5) this.zle.fill(0);
    if (this.poz > this.poz0 && zle < .05 && (this.powroty < 2 || this.t - this.tPowrot > 6e5)) { this.powroty++; this.tPowrot = this.t; return this.zmien({poz: this.poz0, st: 1}); }  
    if (this.co > 1) {
      if (zle > .15 && this.st === naj && !this.reczny && this.poz < this.najPoz) return this.zmien({poz: this.poz + 1, st: 0});  
      if (this.proby < 2 || this.t - this.tProby > 3e5) { this.proby++; this.tProby = this.t; return this.zmien({co: 1, st: this.reczny ? 0 : min(PRZY60, this.st + 1)}); }  
      if (zle < .05 && this.st > 0) return this.zmien({st: this.st - 1}); return null;  
    }
    if (zle < .02 && this.st > 0 && this.zle[this.st - 1] < 2) return this.zmien({st: this.st - 1}); return null;
  }
  

  klatka(ms, spozniona, o = {}) {
    const {jazda = true, x = 0, y = 0} = o; if (this.zast === undefined) { this.zast = {poz: this.poz, st: this.st, co: this.co}; this.vSr = 0; this.px = x; this.py = y; this.czeka = false; this.zw = null; }
    if (ms > 0 && ms < 250) this.vSr += (min(60, hypot(x - this.px, y - this.py) / (ms / 1000)) - this.vSr) * min(1, ms / 300); this.px = x; this.py = y; const stoi = !jazda || this.vSr < .5;
    let z = this.klatka0(ms, spozniona, o), A = this.zast;
    if (!stoi) {
      if (this.czeka) { this.poz = this.zw.poz; this.st = this.zw.st; }  
      if (z && (z.poz !== A.poz || z.st !== A.st)) { if (!this.czeka) { this.czeka = true; this.zw = {poz: z.poz, st: z.st}; } z = z.co !== A.co ? {poz: A.poz, st: A.st, co: z.co} : null; }
    } else if (!z && this.czeka) z = {poz: this.zw.poz, st: this.zw.st, co: this.co};
    if (z) { this.zast = {poz: z.poz, st: z.st, co: z.co}; if (stoi) this.czeka = false; } return z;
  }
  klatka0(ms, spozniona, {jazda = true, praca = null, stale = false, x = 0, y = 0} = {}) {
    this.t += ms; if (jazda !== this.jazda) { this.jazda = jazda; this.przerwa(jazda ? 1500 : 0); if (!jazda) return this.wMenu(); } if (!jazda) return null;
    if (this.czekaj > 0) { this.czekaj -= ms; return null; } if (ms > 250) { this.przerwa(1000); return null; }  
    this.w += ms; this.n++; this.jT += ms; this.jN++; if (spozniona) { this.pozne++; this.jP++; } if (praca != null) this.P.push(praca); if (this.w < this.okno || this.n < 12) return null;
    const p = this.pozne / this.n, pr = this.P.length > 8 ? kwantyl(this.P.sort((a, b) => a - b), .6) : 0; this.stan = {pozno: +p.toFixed(2), praca: +pr.toFixed(1), st: this.st, co: this.co}; this.spokoj = p < .01 ? this.spokoj + this.okno : 0; this.w = this.n = this.pozne = 0; this.P = []; const naj = OSTROSC.length - 1;
    if (this.spokoj > 9e4 && this.co > 1 && this.st > 0 && !stale && (this.zle[this.st - 1] < 2 || this.t - this.tSt > 3e5)) { this.spokoj = 0; return this.zmien({st: this.st - 1}); }
    if (p > (this.co > 1 ? .15 : .1)) {
      if (this.co === 1) { if (stale || this.reczny || pr > 12 || this.st >= PRZY60 || this.spadki) { this.gdzie = [x, y, this.t]; return this.zmien({co: 2}); } this.spadki++; this.zle[this.st]++; this.tSt = this.t; return this.zmien({st: this.st + 1}); }
      if (!this.reczny && !stale && this.st < naj && pr < 24 && this.t - this.tSt > 1e4) { this.tSt = this.t; return this.zmien({st: this.st + 1}); } return null;
    }
     
    if (this.co > 1 && p < .02 && !stale && this.proby < 2 && this.gdzie && this.t - this.gdzie[2] > 9e4 && hypot(x - this.gdzie[0], y - this.gdzie[1]) > 70) { this.proby++; this.tProby = this.t; return this.zmien({co: 1}); }
    return null;
  }
}



const STOPNIE = [1, .8, .6, .42];
export class Tlok {
  constructor({tr = 150e3, wyw = 100} = {}) { Object.assign(this, {tr, wyw, i: 0, ciezko: 0, lekko: 0, odst: 0}); }
  get f() { return STOPNIE[this.i]; } get dane() { return this.f; }
  odNowa() { this.i = this.ciezko = this.lekko = this.odst = 0; }
  klatka(tr, wyw, dt = 1 / 60) {
    const o = max(tr / this.tr, wyw / this.wyw); this.odst -= dt;
    if (o > 1) { this.lekko = 0; this.ciezko += dt; if (this.ciezko > (o > 1.04 && this.i < 2 ? .3 : 1.5) &&   this.odst <= 0 && this.i < STOPNIE.length - 1) { this.i++; this.ciezko = 0; this.odst = o > 1.04 ? .6 : 4; return true; } }
    else { this.ciezko = max(0, this.ciezko - dt * 2); if (o < (this.i > 2 ? .89 : .82) && this.i) { this.lekko += dt; if (this.lekko > 6 && this.odst <= 0) { this.i--; this.lekko = 0; this.odst = 4; return true; } } else this.lekko = max(0, this.lekko - dt); }
    return false;
  }
}
