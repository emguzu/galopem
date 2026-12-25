

import {OX, OY} from '../kit.js';
import {lalka} from './lalka.js';
const {sin, cos, PI, min, max, hypot, random, abs} = Math, TAU = PI * 2, SK = '#a65f34', SC = '#5b2f22', KREM = '#f0cf9a';
const wiadro = i => z => {
  const c = [SK, '#94502c', '#b56d3c', SK, '#8a4a30', '#b0653a'][i], kr = .012 * (i % 3 - 1); z.tocz(0, 0, 0, [[0, .01], [.15, 0], [.19, .1], [.205, .22], [.235, .37], [.205, .375], [.185, .3]], 13, {c}); z.tocz(kr, 0, .29, [[.192, 0, '#4d9fb8'], [.1, .012, '#7fc6d2'], [0, .016, '#a5dfe2']], 12, {j: 0});
  for (const h of [.035, .325]) z.tocz(0, 0, h, [[.168 + h * .19, 0], [.182 + h * .19, .025], [.168 + h * .19, .05]], 13, {c: SC}); for (let q = 0; q < 6; q++) { const h = .1 + q * .036, r = .2 + h * .06, a = .5 + i; z.belka([cos(a - .06) * r, sin(a - .06) * r, h], [cos(a + .06) * r, sin(a + .06) * r, h + .016], .012, {c: KREM, bezk: 1}); }
  z.rura(Array.from({length: 9}, (_, q) => { const a = q / 8 * PI; return [sin(a) * (.03 + i % 2 * .05), cos(a) * .225, .37 + sin(a) * .26]; }), .021, 5, {c: SC}); for (const s of [-1, 1]) z.tocz(0, s * .225, .33, [[.03, 0], [.034, .03], [0, .06]], 7, {c: '#c9a15a'}); if (i === 4) z.tocz(.19, .03, .14, [[.028, 0], [.032, .02], [.028, .045]], 7, {c: '#2b1512'});
};
const CZAS = [.3, .36, .32, .34];
export class Wiadra {
  constructor({mapa, scena, sw, zdarz, wysokosc}) { Object.assign(this, {scena, H: wysokosc, S: sw, zdarz, tryb: 0, t: 0, W: Array.from({length: 6}, (_, i) => ({i, f: 0, t: 0, x: 0, y: 0, z: 0, wsz: 0})), kap: 0}); const p = mapa.pomosty?.find(q => q.id === 'mostek_zastawka'); this.p = p; if (!p?.splajn) return; this.h = p.h + (p.luk || 0) * .5; this.srodek = this.na(.5, 0); this.kon = [[.13, .1, .62], [.72, .55, .42], [.93, .1, .5]]; }
  na(u, bok) { const q = this.p.splajn.w(this.p.splajn.dl * u); return [q.x - sin(q.kat) * bok, q.y + cos(q.kat) * bok]; }
  stoisko(i) { return this.na(.2 + i * .072, -.62); }
  /** 'stoja' | 'rytm' | null */
  ustaw(tr) { if (tr === this.tr) return; this.tr = tr; if (tr) for (const w of this.W) { w.f = 0; w.t = 0; w.wsz = 0; [w.x, w.y] = this.stoisko(w.i); w.z = 0; } }
  podaj(i, dobrze) { const w = this.W[i]; if (w && !w.f) { w.f = 1; w.t = 0; w.dobrze = dobrze; } }
  kadr(u = 0) { if (!this.srodek) return null; const a = this.na(.42, 0), q = this.p.splajn.w(this.p.splajn.dl * .42), k = q.kat + PI / 2; const d = 5.6 - u * .4; return {o: [a[0] + cos(k) * d + cos(q.kat) * .9, a[1] + sin(k) * d + sin(q.kat) * .9], z: this.h + 2.35, na: a, nz: this.h + .75, f: 46}; }
  klatka(dt, k, g) {
    const wid = !!(this.tr && this.srodek && hypot(this.srodek[0] - OX - k.x, OY - this.srodek[1] - k.z) < 55); if (wid && !this.L) this.zbuduj(); if (!this.L) return; const m = this.L.g; m.visible = wid; if (!wid) return;
    const [sx, sy] = this.srodek, h = this.h; m.position.set(sx - OX, h, OY - sy); this.t += dt; const S = this.S;
    for (const w of this.W) { const b = this.L.K['w' + w.i]; let rz = 0, pr = 0; if (w.f) { w.t += dt; const K = w.kon ||= this.tor(w.i), c = CZAS, tt = w.t; let s = 0, a = 0; while (s < 4 && tt > a + c[s] + .07) { a += c[s] + .07; s++; }
        if (s < 4) { const u = min(1, (tt - a) / c[s]), A = K[s], B = K[s + 1]; w.x = A[0] + (B[0] - A[0]) * u; w.y = A[1] + (B[1] - A[1]) * u; w.z = A[2] + (B[2] - A[2]) * u + sin(u * PI) * (s === 3 ? .5 : .42); pr = sin(u * PI * 2) * .5; rz = sin(u * PI) * .35; if (s === 3) pr = -gl(u) * 1.9; if (s !== w.s) { w.s = s; const zl = !w.dobrze || w.i === 4; if (s) { this.chlup(w, zl && s === 2 ? 16 : 5, zl && s === 2 ? 1.3 : .6); this.zdarz({co: 'wiadro', nr: w.i, x: w.x, y: w.y, sila: zl ? .9 : .4}); } } }
        else { if (!w.wsz) { w.wsz = 1; this.chlup(w, 22, 1.2); this.zdarz({co: 'chlup', nr: w.i, x: w.x, y: w.y, sila: .8}); } w.z += (K[4][2] - .12 - w.z) * min(1, dt * 8); pr = -PI * .5 * max(0, 1 - (w.t - 1.7) * 2); } }
      else if (this.tr === 'rytm') { const q = max(0, sin(this.t * 4.4 + w.i * .5)); pr = q * .05; }
      b.position.set(w.x - sx, w.z, -(w.y - sy)); b.rotation.set(rz * .6, w.i * 1.3, pr); }
    if ((this.kap -= dt) < 0) { this.kap = .13; const w = this.W[4], a = w.i * 1.3; S.czastka(w.x - OX + cos(a) * .2, h + w.z + .17, OY - w.y - sin(a) * .2, cos(a) * .7, .1, -sin(a) * .7, .4, .035, '#8fd0dc', 2); }
  }
  tor(i) { return [[...this.stoisko(i), 0], ...this.kon.map(q => [...this.na(q[0], q[1]), q[2]]), [...this.meta(i), this.lad(i) + .12]]; }
  meta(i) { return this.na(1.05 + (i % 3) * .05, .75 + (i > 2 ? .5 : 0)); }
  lad(i) { const [x, y] = this.meta(i); return max(-.8, this.H(x, y) - this.h); }
  chlup(w, n, si) { const S = this.S; for (let i = 0; i < n; i++) { const a = random() * TAU, v = random() * 1.2 * si; S.czastka(w.x - OX, this.h + w.z + .4, OY - w.y, cos(a) * v, (.9 + random() * 1.7) * si, sin(a) * v, .5 + random() * .4, .04 + random() * .055, i % 3 ? '#d8f0f2' : '#7fc2d0', 2); } }
  zbuduj() { if (this.L || !this.srodek) return; this.L = lalka(Object.fromEntries(this.W.map(w => ['w' + w.i, {f: wiadro(w.i)}])), {jasno: 1.35, tusz: .01, R: 7, nazwa: 'wiadra'}); this.scena.add(this.L.g); }
  zwolnij() { this.L?.zniszcz(); this.L = null; for (const w of this.W) w.kon = null; }
}
const gl = t => (t = t < 0 ? 0 : t > 1 ? 1 : t, t * t * (3 - 2 * t));
