

import {Zbior, abs, min, max} from './baza.js';

const G = 1.32;
/** powtarzalna "przypadkowa" liczba -1..1 */
export const krz = i => { const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
export class Kreska extends Zbior {
  nr = 0;
  _od() { return ['baza', 'zdala', 'blisko'].map(k => this.K[k]?.p.length || 0); }
  _po(od, f) { ['baza', 'zdala', 'blisko'].forEach((k, q) => { const b = this.K[k]; if (b) for (let i = od[q]; i < b.p.length; i += 3) f(b, i); }); }
  
  _farba(b, i) { const n = b.n[i + 1], j = n > 0 ? 1 + .2 * n : 1 + .34 * n; b.c[i] *= j; b.c[i + 1] *= j; b.c[i + 2] *= n > 0 ? 1 + .1 * n : j * 1.04; }
  
  _utnij(p, i) { const b = this.K.zdala; if (!b) return; const n = p / 3; b.p.length = p; b.n.length = p; b.c.length = p; b.u.length = n * 2; b.i.length = i; }
  _zd() { const b = this.K.zdala; return [b?.p.length || 0, b?.i.length || 0]; }
  belka(a, b, g, o = {}, g2 = g) {
    if (this.gruby || this._w) return super.belka(a, b, g, o, g2); const s = max(g, g2) < .2 && !o.cienka ? G : 1, od = this._od(), zd = this._zd(), w = max(g, g2); this._w = 1; super.belka(a, b, g * s, o, g2 * s); this._w = 0; if (w <= .04 || w * Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) <= .055) this._utnij(...zd); else if (w < .1 && w * s >= .1 && this._zd()[1] > zd[1]) { this._utnij(...zd); this._prosto(() => this.rura([a, b], w * .7, 3, {...o, t: o.t || 'belka', bezk: 1})); }
    const A = this.punkt(...a), B = this.punkt(...b), t = B.clone().sub(A), L = t.length() || 1, e = o.bezk || g > .24 ? 0 : krz(++this.nr) * .17; t.divideScalar(L);
    this._po(od, (q, i) => { const x = q.p[i] - A.x, y = q.p[i + 1] - A.y, z = q.p[i + 2] - A.z, u = x * t.x + y * t.y + z * t.z, k = 1 + e * (u / L * 2 - 1); q.p[i] = A.x + t.x * u + (x - t.x * u) * k; q.p[i + 1] = A.y + t.y * u + (y - t.y * u) * k; q.p[i + 2] = A.z + t.z * u + (z - t.z * u) * k; this._farba(q, i); }); return this;
  }
  rura(L, r, n, o) { if (this.gruby || this._w) return super.rura(L, r, n, o); const od = this._od(), zd = this._zd(); this._w = 1; super.rura(L, r, n, o); this._w = 0; if (o?.r0 && (o.r0 < .028 || o.r0 * Math.hypot(...L[0].map((v, i) => v - L[L.length - 1][i])) < .03)) this._utnij(...zd); else if (L.length === 2 && typeof r !== 'function' && this._zd()[1] > zd[1]) { const R = Array.isArray(r) ? r : [r, r], m = max(...R); if (m > .06 && m < .13) { this._utnij(...zd); this._prosto(() => super.rura(L, R, 3, {...o, bezk: 1})); } } this._po(od, (q, i) => this._farba(q, i)); return this; }
  quad(a, b, c, d, o = {}) { return super.quad(a, b, c, d, this._f && o.t === 'gladkie' && o.ton ? {...o, ton: o.ton * 1.22} : o); }
  fbox(x, y, z, dx, dy, dz, f, o = {}) {
    if (this.gruby || this._f) return super.fbox(x, y, z, dx, dy, dz, f, o); const od = this._od(); this._f = 1; super.fbox(x, y, z, dx, dy, dz, max(f, min(.09, .16 * min(dx, dy, dz))), o); this._f = 0; this._po(od, (q, i) => this._farba(q, i)); return this;
  }
}
