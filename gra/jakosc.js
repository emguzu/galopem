


const {min, max, floor} = Math, OKRESY = [6.94, 8.33, 11.11, 16.67, 20, 25, 33.33], kwantyl = (L, q) => L[min(L.length - 1, floor(L.length * q))];
export const okres = ms => OKRESY.reduce((a, b) => Math.abs(b - ms) < Math.abs(a - ms) ? b : a);
export class Automat {
  constructor(n, poz, {okno = 1500, cel = 16.67, probaMs = 3000, blokadaMs = 60000, doGoryMs = 9000} = {}) { Object.assign(this, {n, poz, okno, cel, probaMs, blokadaMs, doGoryMs, D: [], P: [], t: 0, od: 0, cap: 0, capDo: 0, blok: Array(n).fill(0), ileBlok: Array(n).fill(0), proba: null, dobrze: 0, czekaj: 2000, okr: cel}); }
  
  przerwa(ms = 1500) { this.D = []; this.P = []; this.od = this.t; this.czekaj = max(this.czekaj, ms); this.dobrze = 0; }
  zmien(p) { this.poz = p; this.przerwa(900); return p; }
  klatka(dt, praca = null) {
    this.t += dt; if (this.czekaj > 0) { this.czekaj -= dt; this.od = this.t; return null; } if (dt > 400) { this.przerwa(1000); return null; }
    this.D.push(dt); if (praca != null) this.P.push(praca); if (this.t - this.od < this.okno || this.D.length < 12) return null;
    const D = this.D.sort((a, b) => a - b), P = this.P.sort((a, b) => a - b), med = kwantyl(D, .5), sr = D.reduce((a, b) => a + b) / D.length, pr = P.length > 8 ? kwantyl(P, .7) : null; this.okr = okres(kwantyl(D, .1)); this.D = []; this.P = []; this.od = this.t;
    if (this.cap && this.t > this.capDo) this.cap = 0; const c = max(this.cel, this.cap), pozno = D.filter(d => d > c * 1.45).length / D.length; this.stan = {med, sr, pozno, praca: pr, okr: this.okr, cap: this.cap};
    if (this.proba) {
      const q = this.proba; if (this.t - q.t < this.probaMs) return null; this.proba = null;
      if (q.kier > 0 && sr > q.sr * .93 && pozno > .1) {
        if (this.poz < this.n - 1) { this.proba = {t: this.t, z: q.z, kier: 1, sr: q.sr}; return this.zmien(this.n - 1); }
        if (kwantyl(D, .9) - kwantyl(D, .1) < med * .35) { this.cap = okres(med); this.capDo = this.t + this.blokadaMs * 5; return this.zmien(q.z); } return null;
      }
      if (q.kier < 0 && pozno > .1) { this.ileBlok[this.poz]++; this.blok[this.poz] = this.t + this.blokadaMs * this.ileBlok[this.poz]; return this.zmien(q.z); }
    }
    if (pozno > .1) { this.dobrze = 0; if (this.poz >= this.n - 1) return null; if (pr != null && pr < c * .62 && med > c * 1.45 && D[floor(D.length * .9)] - D[floor(D.length * .1)] < med * .3) { this.cap = okres(med); this.capDo = this.t + this.blokadaMs * 5; return null; } this.proba = {t: this.t, z: this.poz, kier: 1, sr}; return this.zmien(this.poz + 1); }
    if (pozno < .03 && this.poz > 0 && (pr == null || pr < c * .7) && this.t > this.blok[this.poz - 1]) { this.dobrze += this.okno; if (this.dobrze >= this.doGoryMs) { this.proba = {t: this.t, z: this.poz, kier: -1, sr}; return this.zmien(this.poz - 1); } } else this.dobrze = 0;
    return null;
  }
}



export class Tlok {
  constructor({tr = 150e3, wyw = 100, min = .36} = {}) { Object.assign(this, {tr, wyw, min, f: 1, dane: 1, ciezko: 0, lekko: 0, L: []}); }
  klatka(tr, wyw) {
    this.L.push(Math.max(tr / this.tr, wyw / this.wyw)); if (this.L.length > 4) this.L.shift(); const o = Math.max(...this.L);
    if (o > .985) { this.lekko = 0; if (++this.ciezko > 1) this.f = Math.max(this.min, this.f - (o > 1.12 ? .09 : .035)); } else { this.ciezko = 0; if (o < .86 && ++this.lekko > 45) this.f = Math.min(1, this.f + .006); }
    if (Math.abs(this.f - this.dane) < .03 && !(this.f === 1 && this.dane !== 1) && !(this.f === this.min && this.dane !== this.min)) return false; this.dane = this.f; return true;
  }
}
