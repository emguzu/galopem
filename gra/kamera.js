


import {roznica} from './wierzchowiec.js';
const {sin, cos, exp, min, max, abs, hypot, PI} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v, gl = t => (t = kl(t, 0, 1), t * t * (3 - 2 * t)), mix = (a, b, t) => a + (b - a) * t;
const ZW = (r, dt) => 1 - exp(-dt * r);
export const WIDOKI = ['za', 'oczy', 'daleko'];

const NISKIE = /drzewo|pien|slup|klomb|glaz|latarnia|palenisko|naczynia|sprzet|koryto|pompa|porecz|plot|lawk|tasma|bariera|studnia|kowadlo|drogowskaz|przeszkody_|slalom_|moto_(banda|start)|beczka|skrzynia|tablica|zycie|pm_(plug|grubber|talerzowka|klody|rama|siewnik|glazy)/;
const PRZOD = [0, .15, .3, .45, .65, .85];
const WJAZD = 3.2, ODJAZD = 1.8, ZWLOKA = .5;
export class Kamera {
  constructor(cam, S, sw, {ox = 0, oy = 0} = {}) { Object.assign(this, {cam, K: S.kamera, sw, ox, oy, widok: 'za', kat: 0, z: 0, zGr: 0, sciana: 1, fov: 52, kop: 0, film: null, przej: 1, zimny: true, p: [0, 0, 0], c: [0, 0, 0], p0: [0, 0, 0], c0: [0, 0, 0], f0: 52, lot: 0, zak: 0, W: 844, H: 390, pamiec: {}}); }
  ekran(W, H) { this.W = W; this.H = H; }
  nastepny() { this.widok = WIDOKI[(WIDOKI.indexOf(this.widok) + 1) % WIDOKI.length]; return this.widok; }
  skocz(a) { this.kat = a.kat; this.z = this.zGr = a.z; this.zimny = true; this.lot = this.zak = 0; this.kop = 0; this.celOst = null; this.vS = 0; this.wolnoOd = 9; }
  
  opcje(w, kto) { const pion = this.H > this.W, k = w + kto + pion; if (!this.pamiec[k]) { const q = this.K[w]; this.pamiec[k] = {...q, ...(q[kto] || {}), ...(pion ? q.wPionie || {} : {})}; } return this.pamiec[k]; }
  
  kopnij(ile = 1) { this.kop = max(this.kop, ile); }
  aktualizuj(dt, a, o = {}) {
    const pi = o.tryb === 'pieszo', w = pi ? 'pieszo' : this.widok, kto = o.kto || 'kon', K = this.opcje(w, kto), zim = this.zimny; this.zimny = false; this.ostA = a; if (this.film || w === 'oczy') this.celOst = null; if (this.film) return this.kadrFilmu(dt, a, zim); if (w === 'oczy') return this.zOczu(dt, a, o, K, zim);

    this.zak += ((K.zakret || 0) * PI / 180 * (o.skret || 0) - this.zak) * (zim ? 1 : ZW(7, dt)); const cel = a.kat - this.zak;

    const R = K.obrot * (pi ? kl(a.v / 3, 0, 1) * (o.rozglada ? 0 : 1) : .35 + .65 * kl(a.v / 4, 0, 1)), c0 = this.celOst ?? cel, dc = roznica(cel, c0), Rt = R * dt; if (zim || abs(dc) > .6) this.kat += roznica(cel, this.kat) * (zim ? 1 : ZW(R, dt)); else this.kat += roznica(c0, this.kat) * (1 - exp(-Rt)) + dc * (Rt > 1e-4 ? 1 - (1 - exp(-Rt)) / Rt : 0); this.celOst = cel; if (pi) this.kat -= o.obrot || 0;

    const gr = a.wPow ? min(a.z, max(this.sw.grunt(a.x, a.y, a.z + .3), this.zGr - 1.2)) : a.z; this.zGr += (gr - this.zGr) * (zim ? 1 : ZW(a.wPow ? 2.4 : K.pion || 4.5, dt)); this.lot += ((a.wPow ? 1 : 0) - this.lot) * ZW(a.wPow ? 5 : 3.2, dt);
    this.z = this.zGr + (a.wPow || this.lot > .05 ? max(0, a.z - this.zGr) * (K.wLocie ?? .35) : 0);

    const L = o.lot, chce = L && K.lotBok ? gl(L.t / .22) * gl((L.zost - .12) / .24) * K.lotBok * PI / 180 * L.bok : 0; this.wych = zim ? 0 : (this.wych || 0) + (chce - (this.wych || 0)) * ZW(16, dt); const obs = abs(this.wych) / ((K.lotBok || 20) * PI / 180);
    const roz = kl((a.v - 7.4) / 4, 0, 1), las = max(this.wLesie(a, dt, zim), this.sw.niskiDach?.(a.x, a.y) || 0), prow = this.prow = (this.prow || 0) + ((pi && o.prowadzi ? 1 : 0) - (this.prow || 0)) * ZW(2, dt), dl = K.dal * (1 + .5 * prow) * mix(1, min(1, 5.6 / K.dal), las) * (1 + (K.lotDalej || 0) * this.lot + .05 * roz), wy = mix(K.wys, min(K.wys, 2.3 - .5 * (this.sw.niskiDach?.(a.x, a.y) || 0)), las) + (K.lotDalej ? .35 * this.lot : 0) - .75 * obs, k0 = this.kat + this.wych + this.bokMuru(a, dl, zim, pi, dt) + this.prow * .62, ck = cos(k0), sk = sin(k0); let x = a.x - ck * dl, y = a.y - sk * dl;
    this.dojazd(dt, a, k0, dl, R, zim, pi); x = mix(a.x, x, this.sciana); y = mix(a.y, y, this.sciana);
    const z = max(this.z + mix(wy + 2.6 * (1 - (this.sw.dachLodzi?.(a.x, a.y) || 0)), wy, this.sciana), this.sw.grunt(x, y) + 1.1, this.sw.woda(x, y) + .6), P = K.przed * (1 - .75 * obs) * (pi ? 1 : mix(.3, 1, kl((this.sciana - .42) / .58, 0, 1))); 
    this.ustaw([x, y, z], [a.x + ck * P, a.y + sk * P, mix(this.z, a.z, .3) + K.cel - (K.lotDalej ? .35 * this.lot : 0)], zim, dt, w); this.kop = max(0, this.kop - dt / this.K.uderzenie.wraca);
    const fg = K.fovGalop ?? K.fovV * .5, f = K.fov + fg * kl((a.v - 3) / 4, 0, 1) + ((K.fovCwal ?? K.fovV) - fg) * roz; this.fov += (f - this.fov) * (zim ? 1 : ZW(2.6, dt)); this.zastosuj(this.fov + this.K.uderzenie.fov * gl(this.kop));
  }
  
  zOczu(dt, a, o, K, zim) {
    this.z += (a.z - this.z) * (zim ? 1 : ZW(a.wPow ? 2.2 : 4, dt)); this.zGr = this.z; this.kat += roznica(a.kat, this.kat) * (zim ? 1 : ZW(K.obrot, dt)); const c = cos(a.kat), k = sin(a.kat), L = this.lok ||= {x: 0, y: 0, z: 0}, f = r => zim || this.przej < .02 ? 1 : ZW(r, dt); let g = [a.x + c * .3, a.y + k * .3, a.z + 2.4]; if (o.glowa) { o.glowa.updateWorldMatrix(true, false); const e = o.glowa.matrixWorld.elements; g = [e[12] + this.ox, this.oy - e[14], e[13]]; }
    const dx = g[0] - a.x, dy = g[1] - a.y; L.x += (dx * c + dy * k - L.x) * f(6); L.z += (dx * k - dy * c - L.z) * f(18); L.y += (g[2] - a.z - L.y) * f(5); const pr = L.x + K.przod, bo = (L.z + sin(a.przechyl) * K.gora) * K.bok, p = [a.x + c * pr + k * bo, a.y + k * pr - c * bo, mix(this.z, a.z, .75) + L.y + K.gora * cos(a.przechyl)], d = 9, pat = a.kat - (o.skret || 0) * .16;
    this.ustaw(p, [p[0] + cos(pat) * d, p[1] + sin(pat) * d, p[2] - d * K.wDol + kl(a.pochyl, -.3, .3) * d * .25], zim, dt, 'oczy'); this.fov += (K.fov + K.fovV * kl((a.v - 3) / 9, 0, 1) - this.fov) * (zim ? 1 : ZW(2.6, dt)); this.kop = max(0, this.kop - dt / this.K.uderzenie.wraca); this.zastosuj(this.fov); this.cam.rotateZ?.(-a.przechyl * .6 * gl(this.przej));
  }
  ustaw(p, c, zim, dt, co) {
    if (this.ost && this.ost !== co) { this.p0 = [...this.p]; this.c0 = [...this.c]; this.f0 = this.cam.fov; this.przej = zim ? 1 : 0; } this.ost = co; if (zim) this.przej = 1; this.przej = min(1, this.przej + dt / this.K.przejscie); const u = gl(this.przej), g = zim ? 1 : ZW(24, dt);
    for (let i = 0; i < 3; i++) { if (this.przej < 1) { this.p[i] = mix(this.p0[i], p[i], u); this.c[i] = mix(this.c0[i], c[i], u); } else { const v = zim ? 1 : i === 2 && co !== 'oczy' ? g * .7 : 1; this.p[i] += (p[i] - this.p[i]) * v; this.c[i] += (c[i] - this.c[i]) * v; } }
  }
  zastosuj(fov) { const C = this.cam, [x, y, z] = this.p, f = this.przej < 1 ? mix(this.f0, fov, gl(this.przej)) : fov; C.position.set(x - this.ox, z, this.oy - y); C.lookAt(this.c[0] - this.ox, this.c[2], this.oy - this.c[1]); if (abs(C.fov - f) > .01 || this.asp !== C.aspect) { C.fov = f; this.asp = C.aspect; C.updateProjectionMatrix?.(); } }
  
  kadrFilmu(dt, a, zim) {
    const f = this.film, pion = this.H > this.W; f.t = (f.t || 0) + dt; const u = gl(f.t / f.T), k = a.kat + mix(f.k0, f.k1, u) + (f.petla === true && f.t > f.T ? (f.t - f.T) * .06 : 0), d = mix(f.d0, f.d1, u) * (pion ? f.wPionie || 1.35 : 1), h = mix(f.h0, f.h1, u);
    let x = a.x + cos(k) * d, y = a.y + sin(k) * d; const s = this.odMuru(a.x, a.y, x, y); x = mix(a.x, x, s); y = mix(a.y, y, s); const b = pion ? 0 : f.bok || 0;
    this.kat = a.kat; this.zGr = this.z = a.z; this.ustaw([x, y, max(a.z + h, this.sw.grunt(x, y) + .7)], [a.x - sin(k) * b, a.y + cos(k) * b, a.z + (f.cel || 1.3) - (pion ? .5 : 0)], zim, dt, 'film'); this.fov = f.fov || 42; this.zastosuj(this.fov + (pion ? 14 : 0)); if (f.t >= f.T && !f.petla) this.film = null;
  }
  meta() { this.film = {T: 2.2, k0: PI * .92, k1: .6, d0: 6.6, d1: 5.6, h0: 2.8, h1: 1.35, cel: 1.45, petla: true, bok: 2.1}; }
  menu() { this.film = {T: 1, k0: .36, k1: .32, d0: 6.4, d1: 6.4, h0: 1.75, h1: 1.75, cel: 1.95, fov: 46, petla: 2}; this.zimny = true; }
  
  najazd(T) { this.film = {T, k0: .75, k1: PI * .97, d0: 5.2, d1: 6.6, h0: 1.35, h1: 3, cel: 1.45, fov: 50, wPionie: 1.08}; this.zimny = true; }
  /** ekran wygladu: z przodu i z boku; co: 'ja' | 'kon' | 'motor', sk = skala konia */
  wybor(co, sk = 1) {
    const pion = this.H > this.W, ja = co === 'ja', d = (ja ? 3.4 : 5.6) * (co === 'kon' ? sk : 1), a = this.ostA, m = d * (pion ? 1.35 : 1); let k = ja ? .5 : .95, naj = -1; if (a) for (const q of ja ? [.5, .8, .2, -.5, -.8] : [.95, .75, 1.2, -.95, -.75, -1.2, 1.5, -1.5]) { const w = a.kat + q, s = this.odMuru(a.x, a.y, a.x + cos(w) * m, a.y + sin(w) * m); if (s > naj + .02) { naj = s; k = q; } if (s >= 1) break; }
    this.film = {T: .9, k0: k * .85, k1: k, d0: d + .6, d1: d, h0: 1.8, h1: ja ? 1.9 : 1.6, cel: pion ? (ja ? 1.85 : .85) : ja ? 1.75 : 1.25, fov: pion ? 38 : 42, bok: pion ? 0 : -(ja ? 1 : 1.75), petla: 2}; this.zimny = true;
  }
  koniecFilmu() { this.film = null; }
  
  bokMuru(a, dl, zim, pi, dt) {
    this.licz = (this.licz || 0) + 1; const luz = o => this.odMuru(a.x, a.y, a.x - cos(this.kat + o) * dl, a.y - sin(this.kat + o) * dl); if (pi) this.bokC = 0; else if (zim || this.licz % 6 === 2) { const s0 = luz(0) * dl; this.bokC = 0; if (s0 < 3.4) { let naj = s0 + .4; for (const o of [.4, -.4, .8, -.8, 1.2, -1.2, 1.6, -1.6, 2.1, -2.1]) { const q = luz(o) * dl - abs(o) * .55 + (this.bok && o * this.bok > 0 ? .5 : 0); if (q > naj) { naj = q; this.bokC = o; } } } }
    return this.bok = zim ? this.bokC || 0 : (this.bok || 0) + ((this.bokC || 0) - (this.bok || 0)) * ZW(abs(this.bokC || 0) > abs(this.bok || 0) ? 5 : 1.6, dt);
  }
  
  wLesie(a, dt, zim) { if (!this.sw.gestoDrzew) return 0; this.licL = (this.licL || 0) + 1; if (this.licL % 10 === 1 || zim) this.lasC = max(this.sw.gestoDrzew(a.x, a.y), this.sw.gestoDrzew(this.p[0], this.p[1])); return this.las = zim ? this.lasC : (this.las || 0) + ((this.lasC || 0) - (this.las || 0)) * ZW(1.4, dt); }
  
  dojazd(dt, a, k0, dl, R, zim, pi) {
    const om = zim || !dt ? 0 : kl(roznica(a.kat, this.katA ?? a.kat) / dt, -2.5, 2.5); this.katA = a.kat; this.om = zim ? 0 : (this.om || 0) + (om - (this.om || 0)) * ZW(8, dt); const v = a.v || 0; let cel = 1, teraz = 1;
    for (const t of zim || pi ? [0] : PRZOD) {
      const ks = a.kat + this.om * t * .5, x = a.x + cos(ks) * v * t, y = a.y + sin(ks) * v * t, k = k0 + (t ? this.om * (t - (1 - exp(-R * t)) / R) + roznica(a.kat, k0) * (1 - exp(-R * t)) * .8 : 0), s = this.odMuru(x, y, x - cos(k) * dl, y - sin(k) * dl); if (!t) teraz = s; cel = min(cel, s + WJAZD * t / dl);
    }
    if (zim) { this.sciana = teraz; this.vS = 0; this.wolnoOd = 9; return; }
    const d = cel - this.sciana; if (d < -.01) this.wolnoOd = 0; else this.wolnoOd = (this.wolnoOd ?? 9) + dt; const glebia = (this.sciana - teraz) * dl, szybko = pi ? 9 : min(8, WJAZD + max(0, glebia - .1) * 9);
    const vt = d < 0 ? max(d * 7, -szybko / dl) : this.wolnoOd > (pi ? .15 : ZWLOKA) ? min(d * 3, ODJAZD * (pi ? 2 : 1) / dl) : 0; this.vS += kl(vt - this.vS, -(pi ? 60 : 24) / dl * dt, (pi ? 60 : 24) / dl * dt); this.sciana = kl(this.sciana + this.vS * dt, .14, 1); if (this.sciana === 1 && this.vS > 0) this.vS = 0;
  }
  
  odMuru(x0, y0, x1, y1) {
    const L = hypot(x1 - x0, y1 - y0), naj = this.ost === 'pieszo' ? .14 : .42, R = .35; if (L < .1) return 1; const ux = (x1 - x0) / L, uy = (y1 - y0) / L; let d = .3, wolne = 0;
    while (d <= L) { const q = this.sw.odSciany(x0 + ux * d, y0 + uy * d, 1.3), tak = q.d < 9 && !NISKIE.test(q.co); if (tak && q.d < R) { let a = wolne, b = d; for (let i = 0; i < 5; i++) { const m = (a + b) / 2, w = this.sw.odSciany(x0 + ux * m, y0 + uy * m, 1.3); if (w.d < R && !NISKIE.test(w.co)) b = m; else a = m; } return max(naj, a / L); } wolne = d; if (d === L) break; d = min(L, d + (tak ? max(.12, q.d - R) : q.d < 9 ? .4 : .62)); }
    for (let t = 1; t > .3; t -= .05) { const q = this.sw.odSciany(mix(x0, x1, t), mix(y0, y1, t), 1.3); if (!(q.d < .25 && q.R > .45 && /drzewo|pien/.test(q.co))) return t; } return .3; 
  }
}
