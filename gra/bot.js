

import {roznica} from './fizyka.js'; import {bezpieczna} from './prowadzenie.js'; import {losy} from './owce.js'; const {atan2, abs, hypot, cos, sin, sqrt, log, min, PI} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v;

export const TYPY = {
  szesciolatek: {reakcja: .38, drzenie: .3, skokBlad: .2, pozno: .06, zapomina: .16, puszcza: .45, gaz: .3, tempo: 3, hopka: .18, lot: .4, lotBlad: .28, slizg: 0},
  osmiolatek: {reakcja: .28, drzenie: .18, skokBlad: .13, pozno: .02, zapomina: .06, puszcza: .2, gaz: .6, tempo: 3, hopka: .12, lot: .75, lotBlad: .18, slizg: .35},
  wprawny: {reakcja: .16, drzenie: .06, skokBlad: .055, pozno: 0, zapomina: .01, puszcza: .05, gaz: 1, tempo: 4, hopka: .05, lot: 1, lotBlad: .06, slizg: 1},
  wcale: {reakcja: 9, drzenie: 0, skokBlad: 0, zapomina: 1, tempo: 3, puszcza: 1},

  stuka: {glupi: true, co: .45}, doprzodu: {glupi: true, gaz: 1}, stukaDoprzodu: {glupi: true, co: .45, gaz: 1}, pelny: {glupi: true, skret: 1}, maluch: {glupi: true, co: .4, impulsy: true}};
export class Bot {
  constructor(Z, typ = 'osmiolatek', ziarno = 1) { this.Z = Z; this.c = TYPY[typ]; this.los = losy(ziarno * 104729 + 7); for (let i = 0; i < 5; i++) this.los(); this.t = 0; this.nast = 0; this.skret = 0; this.trzyma = 0; this.plan = new Map(); this.gaz = this.g = 0; }
  gauss() { return sqrt(-2 * log(this.los() + 1e-9)) * cos(2 * PI * this.los()); }
  puste() { return {skret: 0, gaz: 0, hamuj: false, skokNac: false, skokPusc: false, skok: false, pochyl: 0, dotyk: false, kx: 0, ky: 0}; }
  koniec(w, dt) { if (this.trzyma > 0) { this.trzyma -= dt; w.skok = true; } else if (this.bylSkok && !w.skokNac) w.skokPusc = true; if (w.skokNac) w.skok = true; this.bylSkok = w.skok; return w; }
  kciuk(w, dt, g) { if (!this.Z.J.a.wPow) this.g += kl(g - this.g, -dt * 6, dt * 6); w.gaz = this.g; }
  glupi(w, dt) { const c = this.c; w.dotyk = true; if (c.skret) w.skret = c.skret; if (c.impulsy) { if (this.t > this.nast) { this.cel = this.cel ? 0 : this.los() < .5 ? -1 : 1; this.nast = this.t + 1 + 1.5 * this.los(); } w.skret = this.cel || 0; } if (c.co && (this.nS = (this.nS ?? .3) - dt) < 0) { this.nS = c.co * (.8 + .4 * this.los()); w.skokNac = true; this.trzyma = .1; } this.kciuk(w, dt, c.gaz || 0); return this.koniec(w, dt); }
  we(dt) {
    const Z = this.Z, a = Z.J.a, c = this.c, w = this.puste(); this.t += dt; if (Z.stan !== 'jazda') return w; if (c.zapomina === 1) return w; if (c.glupi) return this.glupi(w, dt); w.dotyk = true;
    if (Z.id === 'zagon') return this.zagon(w, dt); if (Z.wlasnyBot) return Z.wlasnyBot(this, w, dt); const motor = Z.kto === 'motor', L = Z.trasa.petla ? Z.sp.dl : 0, kr = d => Z.T.w(Z.s + d).kr;
    if (this.t > this.nast) {
      this.nast = this.t + c.reakcja * (.6 + .8 * this.los()); const la = 3.6 + a.v * .5, p = Z.sp.w(Z.s + la), blisko = k => { let d = k.s - Z.s; if (d < -5) d += L; return k.okr !== Z.okrazenie && d > 1.5 && d < la + 2; }, daleko = k => { let d = k.s - Z.s; if (d < -5) d += L; return k.okr !== Z.okrazenie && d > .5 && d < 5 + a.v * 1.3; }, plot = Z.nast('prz'), doP = plot ? plot.s - Z.post : 99, q = Z.krop.find(k => k.zloto && daleko(k) && !(motor && doP > -1 && doP < 9 + a.v && k.s > Z.s + doP - 2)) || Z.krop.find(blisko) , bk = q && this.los() > c.zapomina ? q.bok : 0; p.x -= sin(p.kat) * bk; p.y += cos(p.kat) * bk; const e = roznica(atan2(p.y - a.y, p.x - a.x), a.kat); this.cel = this.los() < c.puszcza ? 0 : kl(-e * 2.3 / a.omega() + this.gauss() * c.drzenie, -1, 1);
      const vb = this.vb = Z.J.pom.zakret ? Z.bezpieczna(a) : min(Z.bezpieczna(a), bezpieczna(a, Z.T, Z.s, {zakret: 1.15}) ?? 99) /* na 'doroslym' gra nie zwalnia sama: zakrety widzi bot */, prosto = [5, 12, 20].every(d => abs(kr(d)) < .035), slaby = Z.J.pom.zakret === 0; this.gaz = this.los() < .15 && c.gaz < 1 ? 0 : prosto ? c.gaz * (.8 + .2 * this.los()) : c.gaz > .9 ? .35 : 0; if (!motor && c.gaz === 1 && a.zmeczony) this.gaz = .55; this.ham = slaby && a.v > vb * 1.12 && this.los() < .4 + c.gaz * .6; if (slaby && a.v > vb * .96) this.gaz = -.4;
      if (motor && c.slizg && Z.trasa.szer > 4 && abs(kr(3)) > .05 && abs(kr(10)) > .035 && this.los() < c.slizg) this.cel = -Math.sign(kr(3)) * (abs(Z.bok || 0) < Z.trasa.szer * .35 || Z.bok * kr(3) < 0 ? .85 : .5); }
    this.skret += (this.cel - this.skret || 0) * Math.min(1, dt * 11); w.skret = abs(this.skret) < .03 ? 0 : this.skret; this.kciuk(w, dt, this.gaz); w.hamuj = !!this.ham && a.v > this.vb;
    const n = Z.nast('prz'); if (n) { if (!this.plan.has(n)) this.plan.set(n, this.los() < c.zapomina ? null : c.pozno + this.gauss() * c.skokBlad); const b = this.plan.get(n), d = n.s - Z.post - a.odlegloscOdbicia(); if (b != null && !n.nac && d < -b * a.v) { n.nac = true; w.skokNac = true; this.trzyma = .12; } }
    if (motor) {
      const h = Z.trasa.hopki.find(h => h.typ !== 'mulda' && Z.s > h.kraw - 6 && Z.s < h.kraw + 2.5), k = h && h.kraw + '/' + Z.okrazenie; if (h && !this.plan.has(k)) this.plan.set(k, this.los() < c.zapomina ? {} : {n: h.kraw - 3.4 - this.los() * 1.6, p: c.pozno + this.gauss() * c.hopka}); const q = h && this.plan.get(k); if (q?.n != null) { if (!q.nac && Z.s > q.n) { q.nac = true; w.skokNac = true; this.trzyma = 9; } if (q.nac && !q.pusc && Z.s > h.kraw + q.p * a.v && this.trzyma > 1) { q.pusc = true; this.trzyma = 0; } } else if (this.trzyma > 1) this.trzyma = 0;
      if (a.wPow && a.lad) { if (!this.byl) { this.byl = true; this.pop = this.los() < c.lot; this.odch = this.gauss() * c.lotBlad; this.op = c.reakcja * .8; } if (this.pop && a.czasPow > this.op) { const r = a.odLad + this.odch * (a.lad.t > .15 ? 1 : .8); w.pochyl = abs(r) > .1 ? kl(-r * 3.2, -1, 1) : 0; } } else this.byl = false; }
    return this.koniec(w, dt);
  }
  zagon(w, dt) {
    const Z = this.Z, a = Z.J.a, st = Z.sr?.stado || Z.stada[0], b = Z.brama, R = st.o.filter(o => !o.wZagrodzie); if (!R.length) return w; if (this.t > this.nast) {
      this.nast = this.t + this.c.reakcja * (.6 + .8 * this.los()); let mx = 0, my = 0; for (const o of R) { mx += o.x / R.length; my += o.y / R.length; } let naj = R[0], q = -1; for (const o of R) { const d = hypot(o.x - mx, o.y - my); if (d > q) { q = d; naj = o; } } if (q > 6.5) { mx = naj.x; my = naj.y; }
      const dx = mx - b.x, dy = my - b.y, d = hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, r = 5.2; let cx = mx + ux * r, cy = my + uy * r; const rx = a.x - mx, ry = a.y - my, za = rx * ux + ry * uy, bok = -rx * uy + ry * ux, dg = hypot(rx, ry);
      if (za > 1.5 && abs(bok) < 3.2) { cx = mx; cy = my; this.v = dg < 4 ? 1 : 2; } else if (za < 2) { const s = bok >= 0 ? 1 : -1; cx = mx - uy * s * 9 + ux * 3.5; cy = my + ux * s * 9 + uy * 3.5; this.v = 3; } else this.v = 2;
      const e = roznica(atan2(cy - a.y, cx - a.x), a.kat); this.cel = kl(-e * 1.8 + this.gauss() * this.c.drzenie * .6, -1, 1); this.gaz = [-.9, -.6, 0, .8][this.v]; }
    this.skret += (this.cel - this.skret || 0) * Math.min(1, dt * 9); w.skret = this.skret; this.kciuk(w, dt, this.gaz); return w; }
}
