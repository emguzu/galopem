 
 
 
 
import {Zawody} from '../../gra/konkurencje.js';
const {min, max, abs, sqrt, hypot, sin, cos, PI} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v;
export const P = {
  start: 24,             
  odstep: 14,            
  zatrzymaj: [32, 46],   
  vMax: 9, vUcieka: 13, vMin: 2.2, a_boczne: 5.2, przysp: 4, hamuje: 6.5,
  chustki: [125, 285, 440],          
  zbierz: 3.3, magnes: 9, magnesPo: 3, zgubiona: 35,  
   
  macha: 7, zakonczPo: 10,         
  tylJezdzca: 3.6, bok: [.85, -1.05]};

export class Pogon extends Zawody {
   
  static przejmij(Z, cb = {}) { if (Z instanceof Pogon) return Z; Object.setPrototypeOf(Z, Pogon.prototype); Z.startPogon(cb); return Z; }
  constructor(J, o = {}) { super(J, 'motocross', {kto: 'motor', ...o}); this.startPogon(o.cb || {}); }
  startPogon(cb) {
    const Sp = this.sp, p0 = this.post ?? this.start; this.pogon = true; this.cb = cb; this.faza = 'jazda'; this.odl = min(this.odl ?? 1, .6); this.n = 0; this.tFaza = 0; this.vg = 0; this.tKoniec = 0; this.tPoza = 0;
    this.S0 = p0 + P.start; this.zaloga = [0, 1].map(i => ({i, S: this.S0 - i * P.tylJezdzca, v: 0, vz: 0, x: 0, y: 0, z: 0, kat: 0, pochyl: 0, przechyl: 0, kolo: 0, uP: .08, uT: .08, skret: 0, wPow: false, radosc: false, gaz: 0}));
    this.chustki = P.chustki.map((d, i) => ({i, S: this.S0 + d, stan: 'czeka', x: 0, y: 0, z: 0, kat: i * 1.9, t: 0})); this.napis = '0 / 3'; this.ustawZaloge(0);
    this.dlugosc = 1e9; this.okr = 99; this.lider = this.zaloga[0];
  }
   
  miejsce(q, bok) { const Sp = this.sp, w = Sp.w(q.S); q.x = w.x - sin(w.kat) * bok; q.y = w.y + cos(w.kat) * bok; q.z = this.J.sw.grunt(q.x, q.y); q.kat = w.kat; return w; }
  ustawZaloge(dt) {
    const sw = this.J.sw, Sp = this.sp;
    for (const q of this.zaloga) {
      const bok = P.bok[q.i] + .35 * sin(q.S * .045 + q.i * 2), w = this.miejsce(q, bok), L = .72, c = cos(q.kat), s = sin(q.kat), hP = sw.grunt(q.x + c * L, q.y + s * L), hT = sw.grunt(q.x - c * L, q.y - s * L), kr = (Sp.w(q.S + 2.5).kat - Sp.w(q.S - 2.5).kat), kk = ((kr + PI * 3) % (2 * PI) - PI) / 5;
      const poch = Math.atan2(hP - hT, 2 * L), vz = (hP + hT) / 2 - (q._z ?? q.z); q.pochyl += (poch - q.pochyl) * min(1, dt * 14 || 1); q.przechyl += (-kl(kk * q.v * .6, -.5, .5) - q.przechyl) * min(1, dt * 7 || 1);
      q.vz = dt ? vz / dt : 0; q._z = (hP + hT) / 2; q.z = (hP + hT) / 2; q.kierownica = -kl(kk * 1.6, -.4, .4); q.kolo += q.v * dt / .33; q.skret = -kl(kk * 5, -1, 1); q.gaz = q.v > 1 ? .5 : 0;
      q.wPow = false; q.radosc = this.faza !== 'jazda' && this.faza !== 'start';
    }
  }
   
  vZakret(S) { let v = P.vMax; for (let d = 0; d <= 18; d += 3) v = min(v, sqrt(P.a_boczne * max(2, this.sp.promien(S + d, 3.5))) + d * .05); return v; }
  krok(dt, we) {
    const a = this.J.a;
    super.krok(dt, we); if (this.stan !== 'jazda' || this.faza === 'koniec') return;
    this.tFaza += dt; this.vg += (a.v - this.vg) * min(1, dt * .9); const p = this.post, L0 = this.zaloga[0], dl = this.sp.dl;
     
    const gap = L0.S - p; let vT;
    if (this.faza === 'macha') vT = 0; else { const vz = this.vZakret(L0.S); vT = gap < 7 ? min(P.vUcieka, vz * 1.3)   : kl(this.vg + .32 * (P.odstep - gap), P.vMin, vz); if (gap > P.zatrzymaj[0]) vT *= max(0, 1 - (gap - P.zatrzymaj[0]) / (P.zatrzymaj[1] - P.zatrzymaj[0])); if (this.tFaza < 1.4) vT = min(vT, 3); }
    for (const q of this.zaloga) { const d = vT - q.v; q.v += kl(d, -P.hamuje * dt, (gap < 7 ? 9 : P.przysp) * dt); if (q.v < .02 && vT === 0) q.v = 0; }
    L0.S += L0.v * dt; this.zaloga[1].S = L0.S - P.tylJezdzca + (this.zaloga[1].v - L0.v) * 0; this.zaloga[1].v = L0.v; this.ustawZaloge(dt);
     
    for (const c of this.chustki) {
      if (c.stan === 'czeka' && L0.S >= c.S) { c.stan = 'lezy'; const w = this.sp.w(c.S); c.x = w.x; c.y = w.y; c.z = this.J.sw.grunt(c.x, c.y); this.cb.chustka?.(c.i, c); }
      if (c.stan !== 'lezy') continue; c.t += dt; const d = hypot(c.x - a.x, c.y - a.y), minal = p > c.S + P.magnesPo;
      if (d < P.zbierz || (minal && d < P.magnes) || p > c.S + P.zgubiona) { c.zdaleka = d >= P.magnes; c.stan = 'zebrana'; this.n++; this.napis = this.n + ' / 3'; this.cb.zebrana?.(c.i, this.n, c); if (this.n === 3) { this.faza = 'macha'; this.tFaza = 0; this.cb.macha?.(); } }
    }
     
    if (this.faza === 'macha') { const dd = min(...this.zaloga.map(q => hypot(q.x - a.x, q.y - a.y))); if (this.tFaza > 1.5 && (dd < P.macha || this.tFaza > P.zakonczPo)) { this.faza = 'koniec'; this.cb.koniec?.(true); } }
  }
   
  koniec() { if (this.faza !== 'koniec') { this.faza = 'koniec'; this.cb.koniec?.(false); } }
  punkt() {} kara(s, co) { this.bledy++; }
  cele() { return [{t: 'Chustki', ma: this.n, z: 3, ok: this.n >= 3}, {t: '', ma: 0, z: 1, ok: false}, {t: '', ma: 0, z: 1, ok: false}]; }
}
