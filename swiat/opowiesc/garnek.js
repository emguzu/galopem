 
import {OX, OY} from '../kit.js';
import * as T from '../../lib/three.module.js';
import {lalka, kula} from './lalka.js';
import {TYP} from './swiatla.js';
const {sin, cos, PI, min, max, random, exp, floor} = Math, TAU = PI * 2, GL = '#70504c', GLC = '#46302f', KREM = '#ffe2b0';
const DZ = [[-2.62, .3], [2.62, .3], [PI, .34]].map(([a, h]) => [cos(a) * .272, sin(a) * .272, h]);
const CZ = {
  gar: {f: z => { z.tocz(0, 0, .02, [[.12, 0, GLC], [.2, .03, GLC], [.268, .14, GL], [.285, .24, GL], [.265, .34, GL], [.2, .42, GL], [.19, .46, GLC], [.235, .52, GL], [.225, .55, KREM], [.18, .53, GLC], [.165, .44, '#3a1c18'], [.17, .4, '#2b1616']], 14, {t: 'glina', c: GL});
    const w = Array.from({length: 25}, (_, i) => { const a = i / 24 * TAU, r = .284; return [cos(a) * r, sin(a) * r, .235 + (i % 2 ? .03 : -.03)]; }); z.rura(w, .014, 4, {c: KREM, bezk: 1}); for (const [x, y, h] of DZ) { const l = Math.hypot(x, y); kula(z, x * 1.0, y * 1.0, h, .035, .035, .042, {c: '#2b1210'}, 7, 4); z.rura(Array.from({length: 8}, (_, i) => { const a = i / 7 * TAU, q = cos(a) * .046; return [x * 1.02 - y / l * q, y * 1.02 + x / l * q, h + sin(a) * .052]; }), .011, 4, {c: GLC, bezk: 1}); }
    for (const s of [-1, 1]) z.rura(Array.from({length: 7}, (_, i) => { const a = -.9 + i / 6 * 1.8; return [0, s * (.2 + cos(a) * .15), .36 + sin(a) * .13]; }), .03, 6, {c: GLC, t: 'glina'}); }},
  kosz: {f: z => { for (let i = 0; i < 4; i++) { const r = .24 + i * .022, L = Array.from({length: 13}, (_, q) => { const a = q / 12 * TAU; return [cos(a) * r, sin(a) * r, -.03 + i * .05 + (q % 2 ? .012 : -.012)]; }); z.rura(L, .032, 5, {c: i % 2 ? '#c79a5a' : '#a87a42', bezk: 1}); } for (const s of [-1, 1]) z.rura([[.0, s * .3, .12], [.03, s * .4, -.1], [.08, s * .46, -.36]], [.024, .024, .02], 5, {c: '#5b3222'}); z.box(.05, 0, -.09, .5, .56, .05, {c: '#8f2f3a', zw: [.96, .96]}); }},
  pokr: {p: [.02, -.2, .57], f: z => { z.tocz(0, .14, 0, [[0, -.01], [.17, .0], [.215, .02], [.2, .055], [.1, .1], [.045, .12], [.04, .14], [.065, .17], [.045, .21], [0, .22]], 12, {t: 'glina', c: GL}); z.tocz(0, .14, .045, [[.206, 0], [.18, .03]], 12, {c: KREM}); }}};
const q1 = new T.Quaternion(), v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3();
export class Garnek {
  constructor({scena, sw, zdarz}) { Object.assign(this, {scena, S: sw, zdarz, wl: false, v: .6, w: .6, isk: 0, t: 0, py: 0, vy: 0, by: null, pok: .5, dmucha: 0}); this.lampa = {p: new T.Vector3(0, -999, 0), kolor: '#ff7a2c', r: 0, moc: 0, ogien: true}; }
  ustaw(v) { if (v > this.v + .03 && this.wl) this.wybuch = .5; this.v = v; }
   
  klatka(dt, k, g, noc) {
    const s = g?.siodlo, wid = this.wl && !!s; if (wid && !this.L) this.zbuduj(); if (!this.L) return; const m = this.L.g; m.visible = wid; if (!wid) { this.lampa.r = 0; this.lampa.moc = 0; return; }
    this.t += dt; this.w += (this.v - this.w) * (1 - exp(-dt * 2.5)); s.getWorldPosition(m.position); (g.grupa || s).getWorldQuaternion(q1); m.position.add(v1.set(g.mysz === false ? -.42 : -.62, .02, 0).applyQuaternion(q1)); m.quaternion.copy(q1); const v = this.w, S = this.S, K = this.L.K, y = m.position.y;
    if (this.by !== null) { const a = (y - this.by) / max(dt, .004); this.vy += (-(this.py) * 160 - this.vy * 9 - (a - (this.pa || 0)) * 1.6) * min(dt, .03); this.pa = a; this.py += this.vy * min(dt, .03); this.py = max(-.16, min(.16, this.py)); } this.by = y; K.gar.rotation.set(0, 0, 0); K.gar.rotation.z = this.py * .6; K.gar.rotation.x = sin(this.t * 3.1) * .03 * min(1, (g.v || 0) * .2);
    if (this.wybuch > 0) this.wybuch -= dt; const o = -(1.02 + max(0, this.py) * 1.6 + (this.wybuch > 0 ? sin(this.wybuch * 25) * .25 : 0) + sin(this.t * 9) * .03 * v); K.pokr.rotation.x = -o;  
    const [cx, cy, cz] = [m.position.x, m.position.y, m.position.z], sk = m.scale.x; v2.set(0, .5 * sk, 0).applyQuaternion(m.quaternion); const zx = cx + v2.x, zy = cy + v2.y, zz = cz + v2.z, pul = .9 + .1 * sin(this.t * 11) * sin(this.t * 4.3);
    S.dodaj(TYP.zar, zx, zy, zz, .345 * sk, .345 * sk, 1, 1, 1, v, 2.3); const n = .62 + .38 * noc; S.dodaj(TYP.poswiata, zx, zy + .06, zz, (.6 + v * 1.5) * pul, (.6 + v * 1.5) * pul, 1, .42, .1, (.25 + v * .95) * n, .3);
    if (v > .38) for (let i = 0; i < 3; i++) { const h = max(0, v - .25) * (.56 + .14 * sin(this.t * (6 + i) + i * 2)); S.dodaj(TYP.plomien, zx + sin(i * 2.1) * .07, zy - .015, zz + cos(i * 2.1) * .07, h * .55, h * (i ? .62 : .9), 1, 1, 1, .95, i * 1.7 + 1); }
    for (const [a, b, h] of DZ) { v3.set(a * sk * 1.1, h * sk + .012, -b * sk * 1.1).applyQuaternion(m.quaternion); S.dodaj(TYP.poswiata, cx + v3.x, cy + v3.y, cz + v3.z, .1 + v * .07, .12 + v * .08, 1, .5, .12, (.75 + v * .6), h * 9); }
    this.isk -= dt * (v * v * 9 + (g.v || 0) * v * .5 + (this.wybuch > 0 ? 60 : 0)); while (this.isk < 0) { this.isk += 1; const a = random() * TAU, q = random() * .07; S.czastka(zx + cos(a) * q, zy, zz + sin(a) * q, cos(a) * .3, .9 + random() * 1.1, sin(a) * .3, .7 + random() * .8, .022 + random() * .03, random() < .4 ? '#fff0a0' : random() < .6 ? '#ffb03a' : '#ff6a22', 0); }
    if (v < .32 && (this.dy = (this.dy || 0) - dt) < 0) { this.dy = .28; S.czastka(zx, zy + .05, zz, (random() - .5) * .2, .7, (random() - .5) * .2, 1.5, .16, '#b9b2b6', 3); }
    this.lampa.p.set(zx, zy + .35, zz); this.lampa.r = 2.6 + v * 3.4; this.lampa.moc = (.25 + v * .75) * pul * (.7 + .3 * noc);
  }
  zbuduj() { if (this.L) return; this.L = lalka(CZ, {jasno: 1.3, tusz: .01, R: .9, nazwa: 'garnek_z_zarem'}); this.L.g.scale.setScalar(.64); this.scena.add(this.L.g); }
  zwolnij() { this.L?.zniszcz(); this.L = null; this.by = null; this.lampa.r = 0; this.lampa.moc = 0; }
}
