 
 
import {Zbior, min, max, mix, gl, sqrt} from '../miejsca/baza.js';

export class Bajka extends Zbior {
  _ile() { return ['baza', 'zdala'].map(k => (this.K[k]?.p.length || 0)); }
   
  _puch(od, ile) { ['baza', 'zdala'].forEach((k, q) => { const b = this.K[k]; if (!b || b.p.length <= od[q]) return; const a = [1e9, 1e9, 1e9], c = [-1e9, -1e9, -1e9]; for (let i = od[q]; i < b.p.length; i++) { const e = i % 3; a[e] = min(a[e], b.p[i]); c[e] = max(c[e], b.p[i]); } for (let i = od[q]; i < b.p.length; i += 3) { let s = 0; const n = [0, 0, 0]; for (let e = 0; e < 3; e++) { const h = max(.08, (c[e] - a[e]) / 2); n[e] = b.n[i + e] + ile * (b.p[i + e] - (a[e] + c[e]) / 2) / h; s += n[e] * n[e]; } s = 1 / (sqrt(s) || 1); for (let e = 0; e < 3; e++) b.n[i + e] = n[e] * s; } }); }
  _w(f, ile = .42) { if (this.gl || this.gruby || this.k !== 'baza') return f(); const od = this._ile(); this._kr = 1; f(); this._kr = 0; this._puch(od, ile); return this; }
  quad(a, b, c, d, o = {}) { return super.quad(a, b, c, d, this._kr && o.t === 'gladkie' && o.ton ? {...o, ton: o.ton * 1.3} : o); }  
  wiel(L, o = {}) { return super.wiel(L, this._kr && o.t === 'gladkie' && o.ton ? {...o, ton: o.ton * 1.3} : o); }
  fbox(x, y, z, dx, dy, dz, f, o = {}) { return this._w(() => super.fbox(x, y, z, dx, dy, dz, min(.2, max(f, .17 * min(dx, dy, dz))), o)); }
  profil(L, y0, y1, o = {}) { return this._w(() => super.profil(L, y0, y1, o.sciecie ? {...o, sciecie: min(.24, o.sciecie * 1.3)} : o)); }
  box(x, y, z, dx, dy, dz, o = {}) { const [p, q, r] = [dx, dy, dz].sort((a, b) => b - a); return this.gruby || this.gl || this.k !== 'baza' || o.pom || o.zw || p < .7 || q < .4 || r < .16 ? super.box(x, y, z, dx, dy, dz, o) : this.fbox(x, y, z, dx, dy, dz, .05, {...o, t: o.t || 'glina'}); }
}
 
export const krzywo = (L, ile = 1) => (x, y, z) => { const g = gl((z - .75) / 1.1), k = gl((z - 1.5) / 1.5), u = min(1.15, Math.abs(x) * 2 / L); return [x + .1 * k * ile, y * (1 + .13 * k * ile), z + g * ile * (min(.24, .036 * L) * u * u + .1 * k)]; };
 
const PYL = [.33, .22, .13]; export const farba = (c, i, z) => { const d = .42 * (1 - gl(z / .85)), g = 1 + .1 * gl((z - 1.2) / 1.6); for (let e = 0; e < 3; e++) c[i + e] = mix(c[i + e], PYL[e], d) * g; };
