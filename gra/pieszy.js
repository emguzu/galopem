 
import {kl, gl, roznica, grawitacja} from './wierzchowiec.js';
const {sin, cos, abs, min, max, hypot, atan2, exp} = Math;
export class Pieszy {
  constructor(J) { Object.assign(this, {J, P: J.S.pieszo, kto: 'pieszo', x: 0, y: 0, z: 0, kat: 0, v: 0, vx: 0, vy: 0, vz: 0, wPow: false, czasPow: 0, gleb: 0, faza: 0, przysiad: 0, przysiadV: 0, przechyl: 0, pochyl: 0, skret: 0, miekko: 0, blok: 0, bufor: 0, kojot: 0, zapal: 0, chod: 0}); }
  zd(typ, d = {}) { this.J.zd.push({typ, kto: this.kto, x: this.x, y: this.y, z: this.z, ...d}); }
  ustaw(x, y, kat) { Object.assign(this, {x, y, kat, v: 0, vx: 0, vy: 0, vz: 0, wPow: false}); this.z = this.J.sw.grunt(x, y); return this; }
   
  topi(x, y, h0) { const sw = this.J.sw, g = sw.grunt(x, y, this.z + .3); return h0 - g > .4 && sw.woda(x, y) > g + .15; }
   
  brzeg(dt, h0) {
    const pusto = (vx, vy) => { const l = hypot(vx, vy) || 1; return this.topi(this.x + vx * dt + vx / l * .12, this.y + vy * dt + vy / l * .12, h0); }; if (!pusto(this.vx, this.vy)) return;
    for (const o of [.35, -.35, .7, -.7, 1.05, -1.05, 1.4, -1.4]) { const c = cos(o), s = sin(o), vx = (this.vx * c - this.vy * s) * c, vy = (this.vx * s + this.vy * c) * c; if (!pusto(vx, vy)) { this.vx = vx; this.vy = vy; return; } } this.vx = this.vy = 0;
  }
   
  bezpiecznik(dt, sw, h0) {
    const zle = !Number.isFinite(this.x + this.y + this.z + this.vz + this.vx + this.vy) || abs(this.z) > 300 || abs(this.x) > 1e5 || abs(this.y) > 1e5;
    if (zle) { const o = this.ost; this.vx = this.vy = this.vz = this.v = 0; this.wPow = false; this.gleb = 0; this.wisi = this.dlugi = 0; if (o && o.sw === sw) { this.x = o.x; this.y = o.y; this.z = o.z; } else { if (!Number.isFinite(this.x + this.y)) { this.x = this.px ?? 0; this.y = this.py ?? 0; if (!Number.isFinite(this.x + this.y)) this.x = this.y = 0; } this.z = sw.grunt(this.x, this.y); } this.zd('uratowany'); return; }
    const g = sw.grunt(this.x, this.y, this.z + .3), wysoko = this.z - g;
    if (!this.wPow && this.gleb < .06 && abs(wysoko) < .1) { this.tOst = (this.tOst || 0) + dt; if (this.tOst > .25 && sw.odSciany(this.x, this.y).d > this.P.promien) { this.tOst = 0; this.ost = {x: this.x, y: this.y, z: this.z, sw}; } } else this.tOst = 0;
    if (!this.wPow && this.gleb < .06 && wysoko > .15) { this.wisi = (this.wisi || 0) + dt; if (this.wisi > .5) { this.wisi = 0; this.wPow = true; this.vz = 0; this.czasPow = 0; this.zd('opada'); } } else this.wisi = 0;
    if (this.wPow && this.vz <= .01 && wysoko > .05 && this.gleb < .06) { this.dlugi = (this.dlugi || 0) + dt; if (this.dlugi > 4) { this.dlugi = 0; this.z = g; this.vz = 0; this.wPow = false; this.zd('uratowany'); } } else this.dlugi = 0;
  }
  krok(dt, we) {
    const P = this.P, sw = this.J.sw, G = this.J.S.grawitacja, m = min(1, hypot(we.kx, we.ky)), wod = 1 - P.wodaZwalnia * gl(this.gleb / P.zanurzenie), vt = m < .08 ? 0 : (m < .6 ? P.marsz * (.5 + m / 1.2) : P.marsz + (P.bieg - P.marsz) * (m - .6) / .4) * wod, tx = we.kx / (m || 1) * vt, ty = we.ky / (m || 1) * vt;
    const a = P.przyspieszenie * (this.wPow ? .35 : 1) * dt, dx = tx - this.vx, dy = ty - this.vy, q = hypot(dx, dy); if (q > a) { this.vx += dx / q * a; this.vy += dy / q * a; } else { this.vx = tx; this.vy = ty; }
    this.v = hypot(this.vx, this.vy); if (this.v > .15) { const d = roznica(atan2(this.vy, this.vx), this.kat); this.kat += d * (1 - exp(-P.obrot * dt)); this.skret = kl(-d, -1, 1); } else this.skret *= .9;
    const h0 = sw.grunt(this.x, this.y, this.z + .3), wd = sw.woda(this.x, this.y), kladka = !this.wPow && wd > -90 && wd < h0 - .1; if (kladka && this.v > .05) this.brzeg(dt, h0); const nx = this.x + this.vx * dt, ny = this.y + this.vy * dt, wys = sw.grunt(nx + this.vx * .06, ny + this.vy * .06, this.z + .3) - h0; if (!this.wPow && wys > .45 + this.v * .07 * P.stromo) this.vx = this.vy = 0; else { this.x = nx; this.y = ny; }
    const g4 = sw.granice; this.x = kl(this.x, g4[0], g4[2]); this.y = kl(this.y, g4[1], g4[3]); const w = sw.wypchnij(this.x, this.y, P.promien, this.wPow ? this.z - h0 : 0, this.z); if (w && !(kladka && w.co === 'zycie' && this.topi(w.x, w.y, h0))) { this.x = w.x; this.y = w.y; }
      this.przez = max(0, (this.przez || 0) - dt); if (this.utk > .5) this.przez = 1; if (!this.przez) for (const b of this.J.stoja()) { const c = cos(b.kat), s = sin(b.kat), u = kl((this.x - b.x) * c + (this.y - b.y) * s, -.75, .75), ex = this.x - b.x - c * u, ey = this.y - b.y - s * u, d = hypot(ex, ey), R = P.promien + .34; if (d < R && d > 1e-4) { this.x += ex / d * (R - d); this.y += ey / d * (R - d); } }
     
    this.tOk = (this.tOk || 0) + dt; if (vt <= .5 || this.wPow) { this.utk = this.tOk = 0; this.px = this.x; this.py = this.y; } else if (this.tOk >= .3) { this.utk = hypot(this.x - (this.px ?? 1e9), this.y - (this.py ?? 1e9)) < .1 ? (this.utk || 0) + this.tOk : 0; this.tOk = 0; this.px = this.x; this.py = this.y; }
    if (this.utk > 1.2 && [0, 1, 2, 3, 4, 5, 6, 7].filter(i => { const x = this.x + cos(i * Math.PI / 4) * .6, y = this.y + sin(i * Math.PI / 4) * .6; return sw.odSciany(x, y).d > P.promien && abs(sw.grunt(x, y, this.z + .3) - this.z) < .5; }).length > 2) this.utk = 0;  
    if (this.utk > 1.2) { this.utk = 0; szukaj: for (let r = .5; r < 5; r += .4) for (let i = 0; i < 12; i++) { const a2 = this.kat + Math.PI + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 6, x = this.x + cos(a2) * r, y = this.y + sin(a2) * r; if (sw.odSciany(x, y).d < P.promien + .35 || abs(sw.grunt(x, y, this.z + .3) - this.z) > .8) continue; this.x = this.px = x; this.y = this.py = y; this.z = sw.grunt(x, y, this.z + .3); this.zd('uwolniony'); break szukaj; } }
    if (we.skokNac) this.bufor = .15; else this.bufor -= dt; this.kojot = this.wPow ? this.kojot - dt : .12; if (this.bufor > 0 && this.kojot > 0) { this.bufor = this.kojot = 0; this.vz = P.skokVz; this.wPow = true; this.czasPow = 0; this.przysiadV += 2.5; this.zd('skok', {sila: .5}); }
    const g = sw.grunt(this.x, this.y, this.z + .3);
    if (this.wPow) { this.vz = max(-G.maxSpadek, this.vz - grawitacja(G, this.vz, we.skok || this.czasPow < .08) * dt); this.z += this.vz * dt; this.czasPow += dt; if (this.z <= g && this.vz <= 0) { this.wPow = false; this.przysiadV -= kl(-this.vz * .6, .5, 4); this.zd('ladowanie', {sila: kl(-this.vz / 9, .1, 1), czas: this.czasPow}); this.vz = 0; this.z = g; } }
    else if (g < this.z - .4 && this.gleb < .3) { this.wPow = true; this.vz = 0; this.czasPow = 0; } else { if (abs(g - this.z) > .08) this.miekko -= g - this.z; this.z = g; }
    this.miekko *= exp(-dt * 12); const l = sw.woda(this.x, this.y); this.gleb = l > -90 ? max(0, l - this.z) : 0; if (this.gleb > P.zanurzenie) { this.z = l - P.zanurzenie; this.gleb = P.zanurzenie; this.wPow = false; this.vz = 0; }
    if (this.gleb > .06) { this.bryzg = (this.bryzg || 0) - dt * (1 + this.v); if (this.bryzg < 0 && this.v > .4) { this.bryzg = .6; this.zd('chlup', {sila: .2, gleb: this.gleb}); } }
    this.bezpiecznik(dt, sw, h0);
    this.przysiadV += (-this.przysiad * 210 - this.przysiadV * 17) * dt; this.przysiad = kl(this.przysiad + this.przysiadV * dt, -.45, .35); this.chod = this.v < .12 ? 0 : this.v > 2.6 ? 2 : 1; this.faza += this.wPow ? 0 : dt * [0, (1.15 + this.v * .45) / 2, (2.2 + this.v * .14) / 2][this.chod];
  }
}
