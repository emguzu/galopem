 
import {OX, OY} from '../kit.js';
import {TYP} from './swiatla.js';
const {min, max, hypot, exp, sin} = Math, gl = (a, b, v) => { v = max(0, min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
export class Ogniska {
  constructor({mapa, wysokosc, sw}) {
    this.S = sw; this.J = mapa.jezioro ?? -6.8; const c = mapa.obiekty.find(o => o.typ === 'palenisko' && o.m === 'osada') || {x: -278.6, y: 154.2}, d = mapa.obiekty.find(o => o.typ === 'ogien_za_jeziorem') || {x: -262, y: 424}, H = (o, m) => max(wysokosc(o.x, o.y), this.J + m);  
    this.O = {cypel: {x: c.x - OX, z: OY - c.y, y: H(c, .5) + .4, m: 0, cel: 0, blisko: 1, brzeg: 24, f: 1.3}, drugi: {x: d.x - OX, z: OY - d.y, y: H(d, 1.2) + .3, m: 0, cel: 0, blisko: 0, brzeg: 7, f: 4.1}}; for (const o of Object.values(this.O)) Object.assign(o, this.brzeg(o, wysokosc)); this.t = 0;
  }
   
  brzeg(o, H) { return {B: Array.from({length: 16}, (_, i) => { const a = i / 16 * Math.PI * 2; for (let r = 2; r < 90; r += 2) if (H(o.x + OX + Math.cos(a) * r, OY - o.z - Math.sin(a) * r) < this.J - .05) return r; return 90; })}; }
  ustaw(kto, moc, odRazu) { const o = this.O[kto]; if (!o) return; o.cel = moc; if (odRazu) o.m = moc; }
  klatka(dt, k, noc) {
    this.t += dt; const S = this.S; for (const n in this.O) { const o = this.O[n]; o.m += (o.cel - o.m) * (1 - exp(-dt * 9)); if (o.m < .02) continue; const d = hypot(o.x - k.x, o.z - k.z), bl = o.blisko ? gl(38, 70, d) : 1, a = o.m * bl * (.5 + .5 * noc) * (.93 + .07 * sin(this.t * 8 + o.f) * sin(this.t * 5.1)); if (a < .02 || !S.widac(o.x, o.y, o.z, 6)) continue;
      const w = max(3.2, d * .03) * (.6 + .4 * o.m), g = max(9, d * .15) * (.55 + .45 * o.m); S.dodaj(TYP.poswiata, o.x, o.y + w * .4, o.z, g, g, 1, .46, .12, a * 1.25, o.f); S.dodaj(TYP.poswiata, o.x, o.y + w * .4, o.z, g * .34, g * .34, 1, .7, .3, a * 1.35, o.f + 1); S.dodaj(TYP.plomien, o.x, o.y - .2, o.z, w * .72, w, 1, 1, 1, min(1, a * 1.3), o.f);
      const q = ((Math.atan2(k.z - o.z, k.x - o.x) / (Math.PI * 2) + 1) % 1) * 16, br = max(o.B[Math.floor(q) % 16], o.B[Math.ceil(q) % 16]); if (br < 80 && d > br + 12 && k.y > this.J + .5) S.dodaj(TYP.odbicie, o.x, this.J + .05, o.z, max(2, o.y + w * .5 - this.J), br + .5, 1, .5, .14, a * 1.5, o.f); }
  }
}
