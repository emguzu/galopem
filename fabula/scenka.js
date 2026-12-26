 
import {gdzie, podKamera} from './mapa_pomoc.js';
const X0 = 205, Y0 = 195, gl = t => t * t * (3 - 2 * t);
 
export function krzywa(K, u) {
  const n = K.length; if (n === 1) return K[0].slice(1); let i = 0; while (i < n - 2 && u > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0] || 1, t = Math.max(0, Math.min(1, (u - a[0]) / h)), W = [];
  for (let k = 1; k < a.length; k++) { const s = (p, q) => (q[k] - p[k]) / (q[0] - p[0] || 1), S = s(a, b), st = j => { if (j === 0 || j === n - 1) return n === 2 ? S : j ? s(K[n - 2], K[n - 1]) : s(K[0], K[1]); const l = s(K[j - 1], K[j]), r = s(K[j], K[j + 1]); return l * r <= 0 ? 0 : 2 * l * r / (l + r); }, m0 = st(i), m1 = st(i + 1), t2 = t * t, t3 = t2 * t; W.push((2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * h * m0 + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * h * m1); }
  return W;
}
export class Scenka {
   
  constructor({mapa, kamera, wysokosc = () => 0, zdarzenie = () => {}, dom, tekst = t => t, spokojnie = false}) { Object.assign(this, {mapa, kamera, wysokosc: podKamera(mapa, wysokosc), zdarzenie, dom, tekst, spokojnie}); this.gra = null; }
  get dziala() { return !!this.gra; }
  odtworz(id, def, {powtorka = false} = {}) {
    if (this.gra) this.przerwij(); const k = this.kamera, U = def.ujecia.map(u => { const q = gdzie(this.mapa, u.kotwica), baza = q && {x: q.x, y: q.y}; if (!baza) return null; const g = (x, y) => this.wysokosc(baza.x + x, baza.y + y);
      return {...u, baza, K: u.kam.map(([t, x, y, h, a, b, c, f]) => [t, baza.x + x, baza.y + y, g(x, y) + h, baza.x + a, baza.y + b, g(a, b) + c, f || 48]), zd: [...(u.zdarzenia || [])].sort((a, b) => a[0] - b[0])}; }).filter(Boolean);
    return new Promise(ok => { this.gra = {id, def, U, i: 0, t: 0, zd: 0, ok, powtorka, przed: k && {p: k.position.clone(), q: k.quaternion.clone(), f: k.fov}}; this.dom?.pasy(true, () => this.pomin()); if (def.paleta) this.zdarzenie('paleta', {id: def.paleta, czas: .1, scenka: id}); if (!U.length) this._koniec(); else this._klatka(); });
  }
  krok(dt) { const s = this.gra; if (!s) return false; if (s.wejscie == null) s.wejscie = 0; const d = s.dt = Math.min(dt, .1), tm = this._tempo(s);   s.tm = s.tm == null ? tm : s.tm + (tm - s.tm) * (1 - Math.exp(-d * 9)); s.t += d * s.tm; while (this.gra && s.t >= s.U[s.i].dl) { this._zd(s, Infinity); s.t -= s.U[s.i].dl; s.i++; s.zd = 0; s.gl = null;   if (s.i >= s.U.length) { this._koniec(); return false; } this.dom?.ciecie(); } this._klatka(); return true; }
   
  _tempo(s) { const v = this.dom?.film?.v; if (!v?.trwa) return 1; const u = s.U[s.i], n = (u.napisy || []).find(q => s.t >= q[0] && s.t < q[1]); return n ? Math.max(0, Math.min(1, (Math.min(n[1], u.dl) - s.t - .04) / (v.zostalo + .25))) : 1; }
  _zd(s, t, pominiete) { const u = s.U[s.i]; while (s.zd < u.zd.length && u.zd[s.zd][0] <= t) { const [, typ, d = {}] = u.zd[s.zd++], w = {...d, scenka: s.id, powtorka: s.powtorka}; if (d.dx != null) { w.x = u.baza.x + d.dx; w.y = u.baza.y + d.dy; w.kat = d.kat != null ? d.kat * Math.PI / 180 : Math.atan2(u.K[0][2] - w.y, u.K[0][1] - w.x); } else if (typ === 'rozkwit') { w.x = u.baza.x; w.y = u.baza.y; } if (d.gdzie) { const q = gdzie(this.mapa, d.gdzie); delete w.gdzie; if (q) { w.x = q.x; w.y = q.y; w.m = d.gdzie.m; } } if (pominiete) w.pominiete = true; this.zdarzenie(typ, w); } }
  _klatka() {
    const s = this.gra, u = s.U[s.i]; this._zd(s, s.t); if (!this.gra) return; const [x, y, h, a, b, c, f] = krzywa(u.K, this.spokojnie ? 1 : .15 * (s.t / u.dl) + .85 * gl(s.t / u.dl)), k = this.kamera;
    if (k) { let g = this.wysokosc(x, y);   if (s.gl != null && s.dt) g = s.gl + Math.max(-4 * s.dt, Math.min(4 * s.dt, g - s.gl)); s.gl = g; k.position.set(x - X0, Math.max(h, g + .35), -(y - Y0)); k.lookAt(a - X0, c, -(b - Y0)); const pion = k.aspect < 1 ? Math.min(74, f * (1 + (1 - k.aspect) * .75)) : f; if (Math.abs(k.fov - pion) > .01) { k.fov = pion; k.updateProjectionMatrix(); } }
    const n = (u.napisy || []).find(q => s.t >= q[0] && s.t < q[1]); this.dom?.napis(n ? this.tekst(n[2]) : '', n?.[2]);
  }
  pomin() { const s = this.gra; if (!s) return; for (; s.i < s.U.length; s.i++, s.zd = 0) this._zd(s, Infinity, true); this._koniec(true); }
  _koniec(pominieta = false) { const s = this.gra; this.gra = null; this.dom?.pasy(false); this.dom?.napis(''); this._oddaj(s); this.zdarzenie('scenka_koniec', {id: s.id, pominieta, powtorka: s.powtorka}); s.ok({pominieta}); }
  _oddaj(s) { const k = this.kamera; if (k && s.przed) { k.position.copy(s.przed.p); k.quaternion.copy(s.przed.q); k.fov = s.przed.f; k.updateProjectionMatrix(); } }
  przerwij() { const s = this.gra; if (!s) return; this.gra = null; this._oddaj(s); this.dom?.pasy(false); this.dom?.napis(''); }
}
