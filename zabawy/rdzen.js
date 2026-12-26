 
 
const {min, max, floor, sqrt, PI, cos, sin} = Math;
export const POZIOMY = ['latwo', 'srednio', 'trudno'];
export const KOL = {tusz: '#2b2036', pap: '#f4e7cc', ceg: '#c4472d', fiol: '#4b3a6b', zol: '#ffd23e', ziel: '#2f7f6f', pom: '#f08a24', nieb: '#3b79b8', stal: '#8d8a99', braz: '#8a5a3a'};
export const mulberry = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

export class Rdzen {
   
  constructor(o) {
    this.gra = o.gra; this.poz = POZIOMY.includes(o.poziom) ? o.poziom : 'srednio'; this.pi = POZIOMY.indexOf(this.poz); this.rnd = mulberry(o.ziarno ?? (Math.random() * 1e9 | 0)); this.na = o.na || (() => {});
    this.t = 0; this.T = this.gra.czas; this.pkt = 0; this.seria = 0; this.najSeria = 0; this.traf = 0; this.pudla = 0; this.pop = []; this.cz = []; this.tr = 0; this.zegar = 0;
    this.rozmiar(o.w, o.h, o.bezp);
  }
  rozmiar(w, h, b) { this.w = w; this.h = h; this.b = b || {l: 12, t: 12, r: w - 12, b: h - 12}; this.s = max(1, min(1.5, min(w, h) / 390)); this.pole = {x0: this.b.l, y0: this.b.t, x1: this.b.r, y1: this.b.b, w: this.b.r - this.b.l, h: this.b.b - this.b.t, cx: (this.b.l + this.b.r) / 2, cy: (this.b.t + this.b.b) / 2}; this.pion = h > w * 1.05; }
  get postep() { return min(1, this.t / this.T); }
  get mnoz() { return 1 + min(3, floor(this.seria / 4)); }
   
  los(a, b) { const r = this.rnd(); return a === undefined ? r : b === undefined ? r * a : a + r * (b - a); }
  zn() { return this.rnd() < .5 ? -1 : 1; }
  wybierz(L) { return L[floor(this.rnd() * L.length)]; }
   
  p(a, b, c) { return [a, b, c][this.pi]; }
   
  trafienie(baza, x, y, txt, kol = KOL.zol) { this.seria++; this.najSeria = max(this.najSeria, this.seria); this.traf++; const d = baza * this.mnoz; this.pkt += d; this.napis(x, y, txt ? txt : '+' + d, kol, d > 14 ? 1.2 : 1); this.na('traf', {x, y, d, seria: this.seria, mnoz: this.mnoz}); return d; }
   
  pudlo(x, y, txt, glosne = true) { this.seria = 0; this.pudla++; if (txt) this.napis(x, y, txt, KOL.ceg, 1); if (glosne) this.tr = .16; this.na('pud', {x, y, glosne}); }
  zerujSerie() { this.seria = 0; }
  napis(x, y, txt, kol = KOL.zol, sk = 1) { if (this.pop.length > 9) this.pop.shift(); this.pop.push({x, y, txt, kol, sk, t: 0}); }
   
  iskry(x, y, n = 10, kol = KOL.zol, sila = 1, typ = 'k') { for (let i = 0; i < n; i++) { if (this.cz.length > 90) this.cz.shift(); const a = this.los(PI * 2), v = this.los(.4, 1) * 150 * sila; this.cz.push({x, y, vx: cos(a) * v, vy: sin(a) * v - 30, t: 0, l: this.los(.35, .7), r: this.los(2.5, 5.5) * this.s, kol, typ}); } }
  snd(n, o) { this.na('snd', {n, o}); }
  wib(ms) { this.na('wib', {ms}); }
  gwiazdki() { const g = this.gra.prog[this.poz]; return this.pkt >= g[2] ? 3 : this.pkt >= g[1] ? 2 : this.pkt >= g[0] ? 1 : 0; }
   
  efekty(dt) {
    this.tr = max(0, this.tr - dt); for (const p of this.pop) p.t += dt; this.pop = this.pop.filter(p => p.t < 1.1);
    for (const c of this.cz) { c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 260 * dt; c.vx *= 1 - 1.5 * dt; } this.cz = this.cz.filter(c => c.t < c.l);
  }
  dystans(ax, ay, bx, by) { return sqrt((ax - bx) ** 2 + (ay - by) ** 2); }
}
