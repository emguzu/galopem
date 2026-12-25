

const {sin, cos, abs, min, max, hypot, atan2, sqrt, exp, sign, PI} = Math;
export const kl = (v, a, b) => v < a ? a : v > b ? b : v;
export const gl = t => (t = kl(t, 0, 1), t * t * (3 - 2 * t));
export const roznica = (a, b) => { let d = (a - b) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };


export const PUSTE_WE = () => ({skret: 0, skokNac: false, skokPusc: false, skok: false, hamuj: false, hamujStuk: false, galop: false, pochyl: 0, dotyk: false, gaz: 0, kx: 0, ky: 0});
export const PUSTE = Object.freeze(PUSTE_WE());


export const grawitacja = (G, vz, trzyma) => vz > G.szczytVz ? (trzyma ? G.gora : G.cieta) : vz > -G.szczytVz ? (trzyma || vz < 0 ? G.szczyt : G.cieta) : G.dol;

export function lot(G, vz) {
  let z = 0, v = vz, t = 0, h = 0, th = 0; const d = 1 / 240;
  while (z >= 0 && t < 5) { v -= grawitacja(G, v, true) * d; z += v * d; t += d; if (z > h) { h = z; th = t; } }
  return {h, t: th, tz: t};
}

export class Wierzchowiec {
  constructor(J, P) {
    this.J = J; this.P = P; this.kto = '';
    Object.assign(this, {
      x: 0, y: 0, z: 0, kat: 0, v: 0, vz: 0, skret: 0, palec: 0, tempo: 0, chod: 0, faza: 0,
      wPow: false, czasPow: 0, kojot: 0, bufor: 0, trzyma: false, pelny: false, skokZa: null, cel: null, odbicie: null,
      premie: [], premia: 1, seria: 0, odNac: 9, przerwaNac: 9, naBrzegu: 0,
      pochyl: 0, przechyl: 0, przysiad: 0, przysiadV: 0, przysiadCel: 0, miekko: 0,
      potk: 0, deba: 0, chybot: 0, gleb: 0, plywa: false, gaz: 0, blok: 0, vzS: 0,
      tor: null, vCel: null, vMax: null, zwalniaSam: 0, stoi: 0, cof: 0, hamT: 0, bezRuchu: 0,
    });
    this.wTrakcie = new Map(); this.L = lot(J.S.grawitacja, P.skokVz);
  }
  zd(typ, d = {}) { this.J.zd.push({typ, kto: this.kto, x: this.x, y: this.y, z: this.z, ...d}); }
  ustaw(x, y, kat) {
    Object.assign(this, {x, y, kat, v: 0, vz: 0, skret: 0, palec: 0, tempo: 0, wPow: false, czasPow: 0, bufor: 0, kojot: 0, skokZa: null, cel: null, odbicie: null, premie: [], premia: 1, odNac: 9, przerwaNac: 9, naBrzegu: 0, pochyl: 0, przechyl: 0, przysiad: 0, przysiadV: 0, miekko: 0, potk: 0, deba: 0, chybot: 0, vzS: 0, stoi: 0, cof: 0, hamT: 0, blok: 0, zwalniaSam: 0, bezRuchu: 0});
    this.z = this.J.sw.grunt(x, y); this.wTrakcie.clear(); return this;
  }
  
  ruszaj(v = 0) { if (!this.tempo) { this.tempo = 3; this.zd('rusza'); } this.v = max(this.v, v); }


  
  dodajPremie(razy, czas, zrodlo) { this.premie = this.premie.filter(q => q.zrodlo !== zrodlo); this.premie.push({razy, czas, zrodlo}); }
  get wiatr() { return this.seria >= this.J.S.wiatr.prog; }
  
  czysto(ile = 1) { const b = this.wiatr; this.seria = min(this.J.S.wiatr.prog + 2, this.seria + ile); this.zd('seria', {ile: this.seria}); if (!b && this.wiatr) this.zd('wiatr', {jest: true}); }
  blad() { const b = this.wiatr; this.seria = b ? this.J.S.wiatr.prog - 1 : max(0, this.seria - 1); if (b) this.zd('wiatr', {jest: false}); }
  krokPremii(dt) {
    let s = this.wiatr ? this.J.S.wiatr.razy - 1 : 0; for (const q of this.premie) { q.czas -= dt; s += q.razy - 1; }
    if (this.premie.some(q => q.czas <= 0)) this.premie = this.premie.filter(q => q.czas > 0);
    const cel = min(1 + s, this.J.S.premiaMax); this.premia += (cel - this.premia) * (1 - exp(-dt / (cel > this.premia ? .09 : .3)));
  }

  get zapal() { return min(1, this.seria / this.J.S.wiatr.prog); }
  set zapal(v) { this.seria = v <= 0 ? 0 : this.seria; }
  dodajZapal(d) { if (d < 0) this.blad(); else if (d >= .1) this.czysto(); else this.dodajPremie(1.05, .7, 'kropla'); }


  omega() { return min(this.P.skretMax, this.P.przyspBoczne / max(1, abs(this.v))); }
  

  skretWe(we, R) {
    const J = this.J, sw = J.sw, p = J.pom, u0 = kl(we.skret, -1, 1), om = this.omega(); let u = u0; this.palec = u0;
    this.wolnyPalec = abs(u0) < .04 ? min(1, (this.wolnyPalec ?? 1) + J.dt / p.wraca) : max(0, 1 - abs(u0) * 1.5);
    const c = this.tor?.(this); this.naTorze = c || null; this.naBrzegu = 0;
    if (c) {
      const w = c.sztywno ? 1 : p.prowadzenie * this.wolnyPalec, luk = kl(-(c.kr || 0) * this.v / om, -1, 1) * p.luk, prow = kl(-roznica(c.kat, this.kat) * 2.6 / om, -1, 1);
      const wl = u0 * luk > 0 ? sign(u0) * max(abs(u0), abs(luk)) : u0 + luk * (abs(u0) > .04 ? .7 : 1); u = wl * (1 - w) + prow * w;
      if (c.pol && !c.sztywno) {
        const Z = J.S.brzeg, odchyl = roznica(this.kat, c.katTrasy ?? c.kat), b = (c.bok || 0) + this.v * sin(odchyl) * Z.naprzod, s = sign(b), za = gl((abs(b) - c.pol * Z.od) / (c.pol * (1 - Z.od))) * p.brzeg;
        if (za > 0) { const chce = kl((s * c.pol * Z.wzdluz - (c.bok || 0)) * .16, -.55, .55), ug = kl((-(c.kr || 0) * this.v + (odchyl - chce) * 3) / om, -1, 1), m = u * (1 - za) + ug * za; u = s > 0 ? max(u, m) : min(u, m); if (u0 * s < 0) this.naBrzegu = za * min(1, abs(u0) * 1.5); }
      }
    }
    if (p.omijanie > 0 && this.v > .6 && !this.wPow) {
      const w0 = c?.pol ? -kl((this.skret + u) / 2, -1, 1) * om : 0;  let s = 0;
      for (const [t, w] of [[.32, 1], [.62, .75], [.95, .45]]) { const d = 1.1 + this.v * t, kt = this.kat + w0 * t / 2, ck = cos(kt), sk = sin(kt), q = sw.odSciany(this.x + ck * d, this.y + sk * d, .2); if (q.d < R + .45) { let lewo = -q.nx * sk + q.ny * ck; if (abs(lewo) < .12 && u) lewo = -sign(u); s += (lewo >= 0 ? -1 : 1) * w * (1 - max(0, q.d) / (R + .45)); } }
      if (s && c?.pol && !c.sztywno && s * (c.bok || 0) < 0) s *= 1 - kl(abs(c.bok) / c.pol * 2 - 1, 0, 1);
      if (s && c?.pol && !c.sztywno && abs(c.bok) < c.pol && s * (c.kr || 0) > 0 && abs(c.kr) > .05) s *= .3;
      if (s) u = kl(u + kl(s * 1.6, -1, 1) * p.omijanie * (1 - .55 * abs(u0)), -1, 1);
    }
    if (p.naSrodek > 0 && (!c || p.prowadzenie < .3) && abs(u0) < .6 && !this.wPow && this.v > 2) { const n = sw.naWprost(this.x, this.y, this.kat, p.naSrodek); if (n && n.d > 1) u = kl(u - kl(roznica(atan2(n.o.y - this.y, n.o.x - this.x), this.kat) * 2 / om, -.5, .5) * (1 - abs(u0)), -1, 1); }
    if (sw.odBrzegu && this.plywa && sw.odBrzegu(this.x, this.y) < -9) { const f = sw.odBrzegu, gx = f(this.x + 6, this.y) - f(this.x - 6, this.y), gy = f(this.x, this.y + 6) - f(this.x, this.y - 6); if (gx || gy) u = kl(-roznica(atan2(gy, gx), this.kat) * 1.5, -1, 1); }
    const G = sw.granice; if (this.x < G[0] + 8 || this.x > G[2] - 8 || this.y < G[1] + 8 || this.y > G[3] - 8) u = kl(-roznica(atan2((G[1] + G[3]) / 2 - this.y, (G[0] + G[2]) / 2 - this.x), this.kat) * 1.5, -1, 1);
    return u;
  }
  
  wolniej(b, g, dol) { return b + (dol - b) * min(1, -g / .75); }
  
  baza() { const J = this.J; return J.bazaV ?? (J.zawody ? (this.kto === 'motor' ? J.pom.motorV : this.P.predkosci[3]) : this.P.spokojnie); }
  
  ostroznyBezPalca(P) { return 1 - P.bezPalca * gl((this.bezRuchu - 2.5) / 1.5); }
  
  ogranicz(vt) { this.zwalniaSam = 0; if (this.vMax != null && vt > this.vMax) { if (this.v > this.vMax * 1.03) this.zwalniaSam = 1; return this.vMax; } return vt; }


  uwolnij() { const sw = this.J.sw; for (let r = .6; r < 7; r += .5) for (let i = 0; i < 12; i++) { const a = this.kat + PI + i * PI / 6, x = this.x + cos(a) * r, y = this.y + sin(a) * r; if (sw.odSciany(x, y).d < 1.1 || sw.odSciany(x + cos(a) * 2, y + sin(a) * 2).d < 1.1 || abs(sw.grunt(x, y) - this.z) > 1.5) continue; const t = this.tempo; this.ustaw(x, y, a); this.tempo = min(t, 3); this.zd('uwolniony'); return true; } return false; }
  
  cofanie(dt, we) {
    const sw = this.J.sw, chce = this.tempo > 0 && this.vCel == null && !we.hamuj; this.stoi = chce && abs(this.v) < .7 && this.potk <= 0 && this.deba <= 0 && !this.wPow ? this.stoi + dt : 0; this.cof = max(0, this.cof - dt); this.cofT = (this.cofT || 0) + dt;
    if (this.stoi > .8) { this.stoi = 0; this.cofN = this.cofT < 5 ? (this.cofN || 0) + 1 : 1; this.cofT = 0; if (this.cofN >= 3) { this.uwolnij(); this.cofN = 0; } this.cof = 1.25; const f = z => { let d = 0; for (const r of [1.4, 2.6, 4]) d += min(1.5, sw.odSciany(this.x + cos(this.kat + z) * r, this.y + sin(this.kat + z) * r).d); return d; }; this.cofS = f(1.1) >= f(-1.1) ? 1 : -1; this.zd('cofa'); }
    if (this.cof > 0) { this.kat += this.cofS * dt * 1.25; return -1.5; }
    this.hamT = we.hamuj && this.v < .15 && !this.wPow ? this.hamT + dt : 0;  if (this.hamT > .45 || (this.wTyl && we.hamuj && this.v < .15)) { this.wTyl = true; this.hamT += dt; return -min(this.kto === 'motor' ? 2.6 : 2, .9 + (this.hamT - .45) * 1.1); } this.wTyl = false; return null;
  }


  
  odlegloscOdbicia(v = this.v) { return v * this.L.t; }
  /** stukanie na oslep nie jest rytmem: kolejne nacisniecie w ciagu klepieS sekund daje najwyzej 'czysto' */
  liczNacisniecia(dt, we) { this.odNac += dt; if (we.skokNac) { this.przerwaNac = this.odNac; this.odNac = 0; } }
  ocen(blad) { const p = this.J.pom, b = abs(blad) / (this.okno ?? 1); return this.przerwaNac < this.J.S.skok.klepieS ? 'czysto' : b <= p.idealnie ? 'idealnie' : b <= p.swietnie ? 'swietnie' : 'czysto'; }
  skokWe(we, dt) {
    const J = this.J, K = J.S.skok, sw = J.sw; this.trzyma = we.skok || (this.pelny && this.vz > 0);
    if (we.skokNac) this.bufor = K.bufor; else if (this.bufor > 0) this.bufor -= dt;
    this.kojot = this.wPow ? this.kojot - dt : J.pom.kojot; const moze = (!this.wPow || (this.kojot > 0 && this.vz <= .5)) && this.potk <= 0 && this.deba <= 0;

    if (we.skokNac && this.wPow && this.cel?.jak === 'sam' && this.czasPow <= K.poSamym) { this.cel.blad = -this.czasPow; this.cel.jak = this.ocen(this.cel.blad); this.bufor = 0; this.zd('ocenaSkoku', {jak: this.cel.jak, blad: this.cel.blad, o: this.cel.o}); return; }
    if (this.skokZa) {
      const n = sw.naWprost(this.x, this.y, this.kat, 16); this.przysiadCel = .6;
      if (!n || n.o !== this.skokZa.o || !moze) { if (moze) this.odbij(null); this.skokZa = null; } else if (n.d <= this.odlegloscOdbicia() + .1) { this.odbij(n, this.skokZa.blad); this.skokZa = null; } return;
    }
    if (this.bufor > 0 && moze) {
      const n = this.v > 1.5 ? sw.naWprost(this.x, this.y, this.kat, 16) : null, naj = this.odlegloscOdbicia(); this.bufor = 0;
      if (n && n.d > naj + .15 && n.d < naj + K.wczesnieM + this.v * K.wczesnieS) { this.skokZa = {o: n.o, blad: (n.d - naj) / this.v}; this.zd('zbiera', {o: n.o}); } else if (n && n.d <= naj + .15) this.odbij(n, (n.d - naj) / this.v); else this.skokBezPrzeszkody(we);
    } else if (J.pom.samSkacze && moze && this.v > 1.2) { const n = sw.naWprost(this.x, this.y, this.kat, 16); if (n && n.d <= this.odlegloscOdbicia() && n.d > .4) this.odbij(n, null); }
  }
  skokBezPrzeszkody() { this.odbij(null); }
  odbij(n, blad = null, razy = 1) {
    const K = this.J.S.skok, G = this.J.S.grawitacja, V = this.P.skokVz * razy; let vz = V, jak = null; this.pelny = false; this.cel = null;
    if (n) { const o = n.o, t = max(.05, n.d / max(1, this.v)), trzeba = o.g + o.wys + K.zapasNad - this.z - this.P.zwiniecieNog; this.pelny = true; if (n.d < this.odlegloscOdbicia()) vz = kl((trzeba + .5 * G.gora * t * t) / t, V, V * K.pozno); jak = blad == null ? 'sam' : this.ocen(blad); this.cel = {o, jak, blad}; }
    this.vz = max(this.vz, 0) * .6 + vz; this.wPow = true; this.czasPow = 0; this.kojot = 0; this.odbicie = {t: 0}; this.przysiadV += 3.2; this.zd('skok', {jak, blad, o: n?.o, sila: vz / this.P.skokVz});
  }
  opad(dt) { const G = this.J.S.grawitacja, q = this.odbicie, krotko = q && q.t < this.P.skokMinTrzymania; if (q) q.t += dt; this.vz = max(-G.maxSpadek, this.vz - grawitacja(G, this.vz, this.trzyma || krotko || !q) * dt); }

  
  sprawdzPrzeszkody() {
    const J = this.J, tol = J.pom.tolerancja, ck = cos(this.kat), sk = sin(this.kat);
    for (const o of J.sw.przyPrzeszkodach(this.x, this.y)) {
      const dx = this.x - o.x, dy = this.y - o.y; let T = this.wTrakcie.get(o.i); if (dx * dx + dy * dy > 40) { if (T) this.wTrakcie.delete(o.i); continue; }
      const u = dx * o.c + dy * o.k, w = -dx * o.k + dy * o.c, f = ck * o.c + sk * o.k, b = -ck * o.k + sk * o.c;
      if (!T) { if (abs(u) > 3.2) continue; this.wTrakcie.set(o.i, T = {u0: u, hit: false, luz: 9}); }
      if (!T.hit && (!o.lezy || o.twarda) && abs(f) > .35) for (const e of [this.P.przod, 0, -this.P.tyl]) {
        if (abs(u + e * f) > o.dl / 2 + .08 || abs(w + e * b) > o.pol) continue; const luz = this.z - o.g + (this.wPow ? this.P.zwiniecieNog : 0) + tol - (o.lezy ? .35 : o.wys); T.luz = min(T.luz, luz); if (luz < 0) { T.hit = true; this.uderzPrzeszkode(o, luz, (w + e * b) / o.pol); break; }
      }
      if (T.u0 * u < 0 && !T.srodek) { T.srodek = true; T.obok = abs(w) > o.pol + .3; if (T.obok && abs(w) < o.pol + 5 && (!J.liczOminiete || J.liczOminiete(o, f * T.u0 < 0))) { this.blad(); this.zd('ominieta', {o, bok: sign(-dx * sk + dy * ck)}); } }
      if (T.srodek && !T.koniec && abs(u) > o.dl / 2 + this.P.tyl + .12) { T.koniec = true; if (!T.obok) { const c = this.cel?.o === o ? this.cel : null, jak = T.hit ? null : c ? c.jak : 'czysto'; this.nagrodaZaSkok(jak); this.zd('przeszkoda', {o, czysto: !T.hit, luz: T.luz, jak, blad: c?.blad ?? null, wprzod: T.u0 < 0}); } }
      if (abs(u) > 5) this.wTrakcie.delete(o.i);
    }
  }
  nagrodaZaSkok(jak) { const N = this.J.S.nagrody[jak]; if (!N) return; if (N.razy) this.dodajPremie(N.razy, N.czas, 'skok'); if (N.seria) this.czysto(N.seria); if (N.jablko && this.jablka != null) this.jablka = min(this.P.jablka, this.jablka + N.jablko); }
  uderzPrzeszkode(o, luz, gdzie) {
    const mocno = luz < -.42 && this.J.pom.potyka; o.lezy = true; o.lezyT = this.J.t; this.blad(); this.premie = []; this.zd('zrzutka', {o, sila: kl(-luz * 1.4, .25, 1), gdzie, mocno, vx: cos(this.kat) * this.v, vy: sin(this.kat) * this.v});
    if (o.twarda && !this.wPow) { this.wPow = true; this.odbicie = null; this.czasPow = 0; this.vz = max(this.vz, sqrt(2 * 13 * (o.wys + .1))); } if (mocno) this.potknij(); else this.v *= this.J.S.skok.strata;
  }
  potknij() { if (this.potk > 0) return; this.potk = this.P.potkniecieCzas; this.v *= this.P.potkniecieV; this.przysiadV -= 4; this.zd('potkniecie'); }


  mury(R, a, b) { const sw = this.J.sw, H = this.wPow ? this.z - sw.grunt(this.x, this.y, this.z) : 0, c = cos(this.kat), k = sin(this.kat); let u = null; for (const e of [a, -b]) { const w = sw.wypchnij(this.x + c * e, this.y + k * e, R, H); if (!w) continue; this.x = w.x - c * e; this.y = w.y - k * e; const d = -(c * w.nx + k * w.ny) * sign(this.v || 1); if (!u || d > u.d) u = {nx: w.nx, ny: w.ny, co: w.co, d, e}; } return u; }
  woda(dt) {
    const l = this.J.sw.woda(this.x, this.y), P = this.P; this.gleb = l > -90 ? max(0, l - this.z) : 0; this.plywa = false;
    if (this.gleb > P.zanurzenie) { this.z = l - P.zanurzenie; this.gleb = P.zanurzenie; this.plywa = true; if (this.wPow) this.laduj(max(0, -this.vz) * .4, this.z); this.vz = 0; }
    if (this.gleb > .06 && !this.wPow) { this.bryzg = (this.bryzg || 0) - dt * (1 + abs(this.v) * .8); if (this.bryzg < 0 && abs(this.v) > .5) { this.bryzg = .5; this.zd('chlup', {sila: kl(abs(this.v) / 9, .12, 1), gleb: this.gleb}); } }
    return 1 - P.wodaZwalnia * gl(this.gleb / P.zanurzenie);
  }
  sprezynaPrzysiadu(dt) { const c = -.35 * this.przysiadCel; this.przysiadV += ((c - this.przysiad) * 190 - this.przysiadV * 17) * dt; this.przysiad = kl(this.przysiad + this.przysiadV * dt, -.55, .4); this.przysiadCel = 0; }
}
