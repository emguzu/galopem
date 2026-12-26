 
export const ZAR = {start: .6, dno: .15, slabo: .3, cierpliwosc: 4, stygnie: .035, dodaje: {skok: .12, ladowanie: .12, linia: .07, oslona: .05, jazda: .05}, tempo: 4.5, coIle: 3.5, gwiazdki: [.4, .7]};
export class Zar {
  constructor(o = {}, v) { this.o = {...ZAR, ...o, dodaje: {...ZAR.dodaje, ...o.dodaje}}; this.v = v ?? this.o.start; this.bez = this.jazda = 0; this.zGry = false; this.bylSlaby = false; }
  get slaby() { return this.v < this.o.slabo; }
  get gwiazdki() { const [a, b] = this.o.gwiazdki; return this.v >= b ? 3 : this.v >= a ? 2 : 1; }
   
  akcja(typ) { this.zGry = true; this._dodaj(typ); }
  _dodaj(typ) { this.v = Math.min(1, this.v + (this.o.dodaje[typ] ?? .06)); this.bez = 0; }
   
  krok(dt, predkosc = 0) {
    const o = this.o; if (!this.zGry) { this.jazda = predkosc >= o.tempo ? this.jazda + dt : 0; if (this.jazda >= o.coIle) { this.jazda = 0; this._dodaj('jazda'); } }
    this.bez += dt; if (this.bez > o.cierpliwosc) this.v = Math.max(o.dno, this.v - o.stygnie * dt); if (this.v >= o.slabo + .08) this.bylSlaby = false; if (this.slaby && !this.bylSlaby) return this.bylSlaby = true; return false;
  }
}
