 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {TYP} from './swiatla.js';
const {sin, cos, PI, min, max, hypot, random} = Math, TAU = PI * 2, WYS = [[1.12, .27, .2], [.48, .22, .22], [.69, .24, .19]];  
export class Latarnie {
  constructor({mapa, wysokosc, sw, zdarz}) {
    this.S = sw; this.zdarz = zdarz; const b = mapa.pomosty?.find(p => p.id === 'mostek_ujscie')?.punkty?.[1] || [175, 14.5], P = mapa.obiekty.filter(o => o.typ === 'latarnia_kamienna'), L = []; let [x, y] = b;  
    while (P.length) { let n = 0; P.forEach((o, i) => { if (hypot(o.x - x, o.y - y) < hypot(P[n].x - x, P[n].y - y)) n = i; }); const [o] = P.splice(n, 1); [x, y] = [o.x, o.y]; L.push(o); }
    this.L = L.map(o => { const nr = +(o.id.match(/\d+/) || [0])[0], [h, w, r] = WYS[nr % 3], z = wysokosc(o.x, o.y); return {id: o.id, x: o.x, y: o.y, w, r, m: 0, cel: 0, bl: 0, p: new T.Vector3(o.x - OX, z + h, OY - o.y), lampa: {p: new T.Vector3(o.x - OX, z + h + .1, OY - o.y), kolor: '#ffab4e', r: 0, moc: 0, ogien: true}}; }); this.lampy = this.L.map(q => q.lampa); this.kol = 0; this.czek = 0; this.idzie = false;
  }
   
  zapal(ile = 99, odRazu = false) { this.ile = min(ile, this.L.length); if (odRazu) { this.L.slice(0, this.ile).forEach(q => { q.cel = q.m = 1; }); this.kol = this.ile; this.idzie = false; } else if (this.kol < this.ile) { this.idzie = true; this.czek = 0; this.stoi = 0; } }
  zgas() { for (const q of this.L) q.cel = q.m = q.bl = 0; this.kol = 0; this.idzie = false; }
  klatka(dt, k, g, noc) {
    this.t = (this.t || 0) + dt; const S = this.S; if (this.idzie && dt > 0) { this.czek -= dt; this.stoi += dt; const q = this.L[this.kol], d = g ? hypot(q.x - g.x, q.y - g.y) : 0; if (this.czek <= 0 && (d < 34 || this.stoi > 3.4)) { q.cel = 1; q.bl = 1; this.czek = .85; this.stoi = 0; this.zdarz({co: 'latarnia', nr: this.kol, x: q.x, y: q.y, sila: .8}); if (S.widac(q.p.x, q.p.y, q.p.z, 1)) for (let i = 0; i < 12; i++) { const a = random() * TAU; S.czastka(q.p.x, q.p.y, q.p.z, cos(a) * (.4 + random()), .6 + random() * 1.4, sin(a) * (.4 + random()), .9 + random() * .7, .04 + random() * .05, i % 2 ? '#ffc45a' : '#ff8a30', 0); } if (++this.kol >= this.ile) this.idzie = false; } }
    const jas = .55 + .45 * noc; for (const q of this.L) { q.m += (q.cel - q.m) * min(1, dt * 5); q.bl = max(0, q.bl - dt / 1.1); const la = q.lampa; la.r = q.m > .05 ? 7.5 + q.bl * 5 : 0; la.moc = q.m * (1 + q.bl * 1.6) * (.45 + .75 * noc); if (q.m < .02) continue; const d = hypot(q.p.x - k.x, q.p.z - k.z); if (d > 130 || !S.widac(q.p.x, q.p.y, q.p.z, 2)) continue; const mi = 1 + sin(q.x * 7 + this.t * 6.3) * .04, sz = (1.7 + q.bl * 3.4 + d * .05) * mi;
      S.dodaj(TYP.poswiata, q.p.x, q.p.y, q.p.z, sz, sz, 1, .88 - noc * .28, .5 - noc * .28, q.m * (1.25 + q.bl * .8), q.x); S.dodaj(TYP.poswiata, q.p.x, q.p.y, q.p.z, sz * .3 + .1, sz * .3 + .1, 1, .82, .42, q.m * 1.15 * (.6 + .4 * noc), q.y); { const f = max(q.w, d * .016) * (1 + q.bl * .9); S.dodaj(TYP.plomien, q.p.x, q.p.y - q.w * .5, q.p.z, f * .8, f * 1.25, 1, 1, 1, 1, q.y); } }
  }
}
