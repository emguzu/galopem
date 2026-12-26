 
 
import {PUSTE_WE, PUSTE as pusty, kl, roznica} from './wierzchowiec.js';
import {Kon} from './kon.js';
import {Motor} from './motor.js';
import {Pieszy} from './pieszy.js';
export {roznica, lot, grawitacja, PUSTE_WE} from './wierzchowiec.js';
export {Kon, Motor, Pieszy};
const {sin, cos, abs, min, max, hypot, atan2, PI} = Math;

 
export class Jazda {
  constructor(sw, S, {poziom = 'latwo'} = {}) { this.sw = sw; this.dt = S.krok || 1 / 120; this.vBaza = 0; this.S = S; this.t = 0; this.zd = []; this.bazaV = null; this.ustawPoziom(poziom); this.kon = new Kon(this); this.motor = new Motor(this); this.pieszy = new Pieszy(this); this.tryb = this.ostatni = 'kon'; this.jakWolny = 'stoi'; this.slad = []; this.przej = null; this.zawody = false; }
  get a() { return this.tryb === 'pieszo' ? this.pieszy : this.tryb === 'motor' ? this.motor : this.kon; }
   
  get obok() { return this.ostatni === 'motor' ? this.motor : this.kon; }
   
  ustawBaze(v = 0) { this.vBaza = v; }
  ustawPoziom(p) { this.poziom = p; this.pom = this.S.pomoc[p]; }
  zabierz() { const z = this.zd; this.zd = []; return z; }
  stoja() { return this.tryb === 'pieszo' && !this.przej && this.jakWolny !== 'prowadzony' ? [this.obok] : []; }
   
  ustaw(x, y, kat, tryb = this.tryb) { this.tryb = tryb; this.przej = null; if (tryb !== 'pieszo') this.ostatni = tryb; const a = this.a; a.ustaw(x, y, kat); a.tor = null; a.vCel = null; a.vMax = null; this.jakWolny = 'stoi'; if (tryb === 'pieszo') this.obok.ustaw(x + cos(kat) * 2.5, y + sin(kat) * 2.5, kat + 1.2); this.zd.push({typ: 'teleport', x, y}); }
  odObok() { return this.tryb === 'pieszo' ? hypot(this.obok.x - this.pieszy.x, this.obok.y - this.pieszy.y) : 0; }
  mozeWsiasc() { return this.tryb === 'pieszo' && !this.przej && !this.pieszy.wPow && this.odObok() < this.S.pieszo.zasiegWsiadania; }
  mozeZsiasc() { return this.tryb !== 'pieszo' && !this.przej && !this.a.wPow && !this.a.plywa && this.a.v < 3.2; }
  zsiadz() {
    if (!this.mozeZsiasc()) return false; const k = this.a, sw = this.sw, C = cos(k.kat), Z = sin(k.kat); let m = null;
    for (const [b, w] of [[1, 0], [-1, 0], [1, -.8], [-1, -.8], [0, 1.9], [0, -1.9]]) { const x = k.x - Z * b * 1.05 + C * w, y = k.y + C * b * 1.05 + Z * w; if (sw.odSciany(x, y).d > .32 && abs(sw.grunt(x, y, k.z + .4) - k.z) < .9) { m = {x, y}; break; } } if (!m) return false;
    k.v = 0; k.vx = k.vy = 0; k.tempo = 0; k.vCel = 0; k.vMax = null; k.tor = null; this.przej = {co: 'zsiada', t: 0, T: this.S.pieszo.zsiadanie, k, m}; this.pieszy.ustaw(m.x, m.y, k.kat); this.zd.push({typ: 'zsiada', kto: k.kto, x: k.x, y: k.y, z: k.z}); return true;
  }
  wsiadz() { if (!this.mozeWsiasc()) return false; const k = this.obok; k.v = 0; k.vx = k.vy = 0; k.vCel = 0; k.tempo = 0; this.jakWolny = 'stoi'; this.przej = {co: 'wsiada', t: 0, T: this.S.pieszo.wsiadanie, k, m: {x: this.pieszy.x, y: this.pieszy.y}}; this.zd.push({typ: 'wsiada', kto: k.kto, x: k.x, y: k.y, z: k.z}); return true; }
  prowadz(tak = this.jakWolny !== 'prowadzony') { if (this.tryb !== 'pieszo' || this.obok.kto !== 'kon') return false; this.jakWolny = tak ? 'prowadzony' : 'stoi'; this.slad = []; this.zd.push({typ: 'prowadzi', tak}); return true; }
  wolnaDroga(x0, y0, x1, y1) { const sw = this.sw, L = hypot(x1 - x0, y1 - y0), n = Math.ceil(L / .6); for (let i = 0; i <= n; i++) { const t = i / (n || 1), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; if (sw.odSciany(x, y).d < .75 && L * (1 - t) > 1) return false; if (sw.woda(x, y) > sw.grunt(x, y) + .5) return false; } return true; }
   
  postawObok(k, R) { const p = this.pieszy; for (const r of [R, R * .7, R * .45, 5, 3, 2.3]) for (let i = 0; i < 24; i++) { const a = p.kat + PI + (i % 2 ? 1 : -1) * (i + 1 >> 1) * .26, x = p.x + cos(a) * r, y = p.y + sin(a) * r; if (this.sw.odSciany(x, y).d > .9 && abs(this.sw.grunt(x, y) - p.z) < 4 && this.wolnaDroga(x, y, p.x, p.y)) { k.ustaw(x, y, atan2(p.y - y, p.x - x)); return true; } } return false; }
   
  zawolaj() {
    if (this.tryb !== 'pieszo') return false; const k = this.obok, p = this.pieszy, mot = k.kto === 'motor';
    if (mot || this.odObok() > 55 || !this.wolnaDroga(k.x, k.y, p.x, p.y)) this.postawObok(k, mot ? 2.6 : 20);
    if (!mot) { this.jakWolny = 'idzie'; this.slad = []; this.tWola = 0; } this.zd.push({typ: 'wola', kto: k.kto}); return true;
  }
  krok(dt, we = pusty) {
    this.t += dt; this.dt = dt; if (!this.zawody) for (const o of this.sw.przeszkody) if (o.lezy && this.t - o.lezyT > 14 && hypot(o.x - this.a.x, o.y - this.a.y) > 12) { o.lezy = false; this.zd.push({typ: 'odstaw', o}); }
    const q = this.przej; if (q) { q.t += dt; q.k.krok(dt, pusty); if (q.t < q.T) return; this.przej = null; if (q.co === 'zsiada') { this.ostatni = q.k.kto; this.tryb = 'pieszo'; this.jakWolny = 'stoi'; } else { this.tryb = q.k.kto; q.k.vCel = null; q.k.tempo = 0; } this.zd.push({typ: q.co === 'zsiada' ? 'zsiadl' : 'wsiadl', kto: q.k.kto, x: q.k.x, y: q.k.y, z: q.k.z}); return; }
    if (this.tryb !== 'pieszo') { this.a.krok(dt, we); this.straz(this.a); return; }
    const sw = this.sw; sw.pieszyKrok = true; try { this.pieszy.krok(dt, we); } finally { sw.pieszyKrok = false; } const k = this.obok; if (k.kto === 'motor') { k.vCel = 0; k.krok(dt, pusty); } else this.wolnyKon(dt, k);
  }
   
  straz(a) {
    if (!Number.isFinite(a.x + a.y + a.z + a.v) || abs(a.z) > 300 || abs(a.x) > 1e5 || abs(a.y) > 1e5) { const o = this.ostK; if (o && o.sw === this.sw) { a.ustaw(o.x, o.y, o.kat); a.z = o.z; } else a.ustaw(0, 0, 0); this.zd.push({typ: 'uratowany', kto: a.kto}); return; }
    if (!a.wPow && !a.plywa && a.gleb < .06 && (this.t - (this.tOstK || 0)) > .3) { this.tOstK = this.t; this.ostK = {x: a.x, y: a.y, z: a.z, kat: a.kat, sw: this.sw}; }
  }
  wolnyKon(dt, k) {
    const p = this.pieszy, d = hypot(p.x - k.x, p.y - k.y), w = {...pusty}, jak = this.jakWolny; k.tor = null; k.vCel = 0;
    if (jak !== 'stoi') {  
      const S = this.slad, o = S[S.length - 1]; if (!o || hypot(o[0] - p.x, o[1] - p.y) > .5) S.push([p.x, p.y]); while (S.length > 1 && (hypot(S[0][0] - k.x, S[0][1] - k.y) < 1.5 || S.length > 160)) S.shift();
      const c = d < 4 || S.length < 2 || jak === 'idzie' ? [p.x, p.y] : S[0], e = roznica(atan2(c[1] - k.y, c[0] - k.x), k.kat), stop = jak === 'prowadzony' ? 1.75 : 2.3; w.skret = kl(-e * 2.2, -1, 1); k.vCel = d < stop ? 0 : kl((d - stop) * 1.9 + (d < 5 ? p.v * .8 : 1.5), 0, jak === 'idzie' ? 7.5 : 5.4) * (abs(e) > 1.2 && d < 6 ? .5 : 1);
      if (d < stop && abs(e) > .5 && jak === 'prowadzony') k.kat += kl(e, -1, 1) * dt * .8; if (jak === 'idzie' && (this.tWola += dt) > 6) { this.tWola = 0; this.postawObok(k, 9); } if (jak === 'idzie' && d < 2.6) { this.jakWolny = 'stoi'; k.zd('przyszedl'); } if (d > 45 && jak === 'prowadzony') this.zawolaj();
    }
    k.krok(dt, w);
    if (jak !== 'stoi') {  
      const c = cos(k.kat), s = sin(k.kat), u = kl((p.x - k.x) * c + (p.y - k.y) * s, -.75, 1), ex = p.x - k.x - c * u, ey = p.y - k.y - s * u, e = hypot(ex, ey), R = .62; if (e < R) { const f = (R - e) * min(1, dt * 14), n = e > .02 ? [ex / e, ey / e] : [c, s]; k.x -= n[0] * f; k.y -= n[1] * f; k.v *= 1 - min(1, dt * 6); }
    }
  }
}
