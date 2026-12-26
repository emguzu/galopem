 
 
 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {RAD, PI, TAU, sin, cos, max, min, abs, hypot, atan2, round, floor, mix, gl, ogr} from '../miejsca/baza.js';
import {KU, naPlan, zPlanu, STALE, stala, PETLE, Petla} from './uklad.js';
import {walH} from './modele2.js';
import {Ruch, Klocki, Kurz, KURZ, SPALINY, TROCINY} from './ruch.js';
import {gasienicowy, kombajn, teleskopowa, burtowa, minikoparka, nagarniacz, klin, TAS} from './pojazdy.js';
import {Ludzik, Pies, kotSpiacy, kotMyje, paw} from './zywi.js';
import {stojace, postawRzeczy, KS, Stos, polanaWalu} from './plac.js';
import {slalom} from './tor.js';
import {zagraj} from './dzwieki.js'; import {LEKKO} from '../../gra/oszczedny.js';

const SL = new Set();   export const naZdarzenie = f => { SL.add(f); return () => SL.delete(f); };
const zd = (co, dzwiek, x, y) => { const d = dzwiek && DZ(); if (d) try { zagraj(d, dzwiek, x, y); } catch {   } for (const f of SL) f({co, dzwiek, x, y}); };
const SLUPY = [0, 1, 2, 3, 4, 5].map(i => naPlan(1.35 + i * 5.65, 6));  
const BUDZET = 10400;   export const ruchome = []; let ST = null, SKALA = 1, DZF = null; const DZ = () => DZF?.(); const VT = new T.Vector3();
export const ustawJakosc = k => { SKALA = k; if (ST) { ST.R.klucz = ''; ST.brud = true; } };
const BUDY = {pm_ciagnik_duzy: 1, pm_ciagnik_sredni: 1.15, pm_stary_zolty: 1.35, pm_rozowy: 1.2, pm_ladowarka_zolta: .8, pm_dzwig_czerwony: .75, pm_dzwig_niebieski: .85};
 
const wDyst = (x, y, o) => { const c = cos(o.kat), s = sin(o.kat), a = (x - o.x) * c + (y - o.y) * s, b = -(x - o.x) * s + (y - o.y) * c; return [hypot(max(abs(a) - o.dl / 2, 0), max(abs(b) - o.szer / 2, 0)), a, b]; };
const naRzeczy = (o, x, y) => { const c = cos(o.kat * RAD), s = sin(o.kat * RAD); return [o.x + x * c - y * s, o.y + x * s + y * c]; };

class Scena {
  constructor(H) {
    this.H = H; this.t = 0; const R = this.R = new Ruch(), na = naRzeczy; this.V = {}; let i = 0; ruchome.length = 0;
    for (const [n, f] of Object.entries({gasienicowy, kombajn, teleskopowa, burtowa, minikoparka})) {
      const m = f(R), d = PETLE[n]; Object.assign(m, {n, petla: new Petla(d), d, tp: n === 'kombajn' ? 5 : 0, pr: 1, st: {}, trz: 0, trab: 0, mach: 0, machT: 0, pl0: i, dT: 0, kT: 0}); i += m.plamy.length;
      const ile = max(2, round(d.dl / d.szer)); m.kol = Array.from({length: ile}, (_, j) => { const k = {x: 0, y: 0, R: d.szer / 2, id: 'maszyna', a: mix(-1, 1, j / (ile - 1)) * (d.dl - d.szer) / 2}; ruchome.push(k); return k; }); this.V[n] = m;
    }
    postawRzeczy(R); this.nag = nagarniacz(R); this.nagK = 0; this.klin = klin(R); const h = stala('pm_heder'), a = this.a = stala('pm_automat_drewna'), w = stala('pm_worki'), l = stala('pm_ladowarka_zolta'), wl = stala('pm_drewno_wal'); this.nag.rz.ustaw(h.x, h.y, h.g - .02, h.kat * RAD, h.poch); this.klin.rz.ustaw(a.x, a.y, a.g - .02, a.kat * RAD, a.poch);
     
    const miotla = z => { z.belka([.02, 0, -.95], [.02, 0, .35], .035, {c: '#c9a46c'}); z.box(.02, 0, -1.12, .12, .34, .2, {c: '#d9b25a', t: 'slama', zw: [.5, .8]}); }, klucz = z => z.belka([0, 0, -.32], [.16, 0, -.42], .035, {c: '#c9cfd2'}), P = (u, v) => { const [x, y] = naPlan(u, v); return {u: x, v: y}; }, [dx, dy] = na(a, -1.4, -1.3);
    this.L = [
      new Ludzik(R, 'drwal', {u: dx, v: dy, kat: a.kat * RAD + PI / 2, koszula: '#b8453a', spodnie: '#44546e', czapka: '#d9a743', wasy: 1, wlosy: '#7d7468', praca: (t, k) => { const c = this.cyk, p = c < 2 ? sin(c / 2 * PI) : .35 + .25 * sin((c - 2) * PI); k.tu.ry = .1 + p * .32; for (const o of k.R) { o.ra.ry = -1.1 - p * .5; o.pr.ry = -.5 + p * .3; o.ra.rx = -o.s * .1; } k.gw.ry = .15; }}),
      new Ludzik(R, 'mechanik', {...P(47.3, 5.35), kat: (KU + 90) * RAD, w: .97, koszula: '#5f7f6a', spodnie: '#33506e', czapka: '#33506e', broda: 1, wlosy: '#4b3526', narzedzie: klucz, praca: (t, k) => { k.tu.ry = .22; k.gw.ry = -.1 + sin(t * .5) * .1; const [r, l] = k.R; l.ra.ry = -1.5; l.pr.ry = -.35; r.ra.ry = -1.35 + sin(t * 2.6) * .16; r.pr.ry = -.5 + sin(t * 2.6) * .3; }}),
      new Ludzik(R, 'zamiatacz', {...P(24.2, 8.3), kat: KU * RAD, w: .94, koszula: '#e0b45a', spodnie: '#5a4a44', czapka: '#e6cf98', kapelusz: 1, szelki: 0, wlosy: '#8a5a34', narzedzie: miotla, praca: (t, k) => { const f = sin(t * 2.3); k.tu.ry = .16; k.tu.rz = f * .28; for (const o of k.R) { o.ra.ry = -.75 - (o.s > 0 ? .1 : .35); o.pr.ry = -.5; o.ra.rx = -o.s * .25 + f * .1; } k.gw.ry = .25; }})];
    this.L.slice(1).forEach(l => { l.kolo = {x: l.x, y: l.y, R: .4, id: 'czlowiek'}; ruchome.push(l.kolo); }); this.wolneF = (x, y) => this.wolne(x, y); this.L[0].stoiWysoko = 1; this.L[0].zp = a.g + .87; this.L[2].droga = t => { const f = t % 34 / 34, r = f < .5 ? f * 2 : 2 - f * 2, u = mix(24.2, 29.2, r), [x, y] = naPlan(u, 8.3 + sin(u * 2) * .2); return [x, y, (KU + (f < .5 ? 0 : 180)) * RAD, .35]; };
    const N = (u, v, s) => [...naPlan(u, v), s]; this.pies = new Pies(R, H, [N(4.6, 11, 'siedzi'), N(-1.6, 12.2, 'wacha'), N(.4, 10.8, 'lezy'), N(22, 11.2, 'wacha'), N(31.5, 10.6, 'siedzi'), N(38, 8.2, 'wacha'), N(17.5, 11, 'lezy')]);
    this.koty = [kotSpiacy(R), kotMyje(R)]; { const [x, y] = na(w, 1.1, .05); this.koty[0].rz.ustaw(x, y, w.g + 2.0, w.kat * RAD + .8); this.koty[0].rz.kor.sk = 1.25; const [p, q] = na(wl, -4.6, .3); this.koty[1].rz.ustaw(p, q, wl.g + walH(wl.dl, wl.szer, 1.75)(-4.6, .3) - .06, (KU - 100) * RAD); } this.paw = paw(R); { const [x, y] = na(l, .62, .15); this.paw.rz.ustaw(x, y, l.g + 1.66, l.kat * RAD + PI * .62); }
     
    { const [x, y] = na(a, TAS.b[0] + .45, 0), [u, v] = zPlanu(x, y); this.S1 = new Stos(H, u, v, 2.3, 1.55, 150, 84, 11); this.S2 = new Stos(H, -4.9, 56.6, 2.7, 1.5, 230, 96, 12); } this.wal = polanaWalu(wl); Object.assign(this, {cyk: 0, zapas: 2, ciecie: 1, lec: [], nr: 0, vA: 1, brud: true, kam: new T.Vector3(1e9, 0, 0)}); this.ks = new Klocki(1000, 'maszyny_szczapy'); this.kr = new Klocki(330, 'maszyny_ruchome_klocki'); this.plC = i; this.ku = new Kurz(44, i + 4); this.sr = naPlan(20, 28);
  }
   
  wolne(x, y) { const [u, v] = zPlanu(x, y); if (v < .5 && u > -.5 && u < 67) return false; for (const q of SLUPY) if (hypot(q[0] - x, q[1] - y) < .6) return false; for (const o of STALE) if (abs(o.x - x) + abs(o.y - y) < 16 && wDyst(x, y, {...o, kat: o.kat * RAD})[0] < .35) return false; for (const m of Object.values(this.V)) if (m.p && wDyst(x, y, {x: m.p.x, y: m.p.y, kat: m.p.kat, dl: m.d.dl, szer: m.d.szer})[0] < .7) return false; return true; }
  poza(m, p) { const H = this.H, c = cos(p.kat), s = sin(p.kat), a = m.d.dl * .3, b = m.d.szer * .4, f = H(p.x + c * a, p.y + s * a), t = H(p.x - c * a, p.y - s * a), l = H(p.x - s * b, p.y + c * b), q = H(p.x + s * b, p.y - c * b); m.rz.ustaw(p.x, p.y, (f + t) / 2, p.kat, -atan2(f - t, 2 * a), atan2(l - q, 2 * b)); }
   
  blokuje(m, p, g) { if (!g) return false; const [d, a, b] = wDyst(g.x, g.y, {x: p.x, y: p.y, kat: p.kat, dl: m.d.dl, szer: m.d.szer}); if (d < 2.2) return true; if (m.n === 'minikoparka') return hypot(a, b) < (p.jedzie ? 5.8 : 5); if (p.wMiejscu) return hypot(a, b) < m.d.dl / 2 + 2.6; if (!p.jedzie) return false; const prz = (p.tyl ? -a : a) - m.d.dl / 2; return prz > -.5 && prz < 5 + g.wsp * 1.2 && abs(b) < m.d.szer / 2 + 1.9 + max(0, prz) * .12; }
  krok(dt, k, fr, g) {
    this.t += dt; const t = this.t, H = this.H, V = Object.values(this.V), blisko = d => d < 45 * (.4 + .6 * SKALA), v = VT; let nk = 0;
    for (const m of V) {
      let p = m.petla.w(m.tp); const bl = this.blokuje(m, p, g); m.trz = bl ? 1.2 : max(0, m.trz - dt); m.trab = max(0, m.trab - dt); m.st.stoi = m.trz > 0; m.st.miga = m.st.stoi || p.jedzie; if (bl && !m.trab) { m.trab = 12; m.machT = 3; zd('klakson', 'klakson_' + (/gas|kom/.test(m.n) ? 'niski' : 'wysoki'), p.x, p.y); }
      m.pr += ((m.st.stoi ? 0 : 1) - m.pr) * min(1, dt * 7); if (m.pr < .02 && m.st.stoi) m.pr = 0; m.st.pr = m.pr; m.tp += dt * m.pr; p = m.p = m.petla.w(m.tp); this.poza(m, p); if (!(m.rz.d > 90)) m.ruch(t, dt, p, m.st);
      m.machT = max(0, m.machT - dt); m.mach += ((m.machT > 0 ? 1 : 0) - m.mach) * min(1, dt * 6); if (!(m.rz.d > 40)) m.kier.ruch(t, m.mach, g && m.rz.d < 25 ? ogr(((atan2(g.y - p.y, g.x - p.x) - p.kat - (m.kat ? m.kat() : 0) + PI * 5) % TAU) - PI, -1.3, 1.3) : 0); const c = cos(p.kat), s = sin(p.kat); for (const q of m.kol) { q.x = p.x + q.a * c; q.y = p.y + q.a * s; }
    }
    this.drewno(dt, g); const hd = this.nag, dg = e => g ? hypot(g.x - e.x - OX, g.y - e.y - OY) : 99; this.nagK += dt * (dg(hd.rz.kor) < 14 ? 1.5 : .5); hd.k.rx = -this.nagK;
    for (const l of this.L) if (!(l.rz.d > 80)) { l.ruch(t, dt, H, g, this.wolneF); if (l.kolo) { l.kolo.x = l.x; l.kolo.y = l.y; } } if (!(this.pies.rz.d > 90)) this.pies.ruch(t, dt, g, zd); for (const q of [...this.koty, this.paw]) if (!(q.rz.d > 60)) q.ruch(t, dg(q.rz.kor));
    this.R.aktualizuj(k, fr, SKALA, BUDZET * (.72 + .28 * SKALA) - (this.ks.n + this.kr.n) * 8, 7000 * (.4 + .6 * SKALA));
     
    this.kr.zacznij(); for (const m of V) if (m.klocki && m.rz.lod === 1) m.klocki(this.kr); if (this.klin.rz.d < 60) for (const q of this.lec) if (q.x) this.kr.dodaj(q.x, q.y, q.z, q.rz, q.ry, q.rx, .42, .17, q.c); this.kr.koniec(); if (this.brud || abs(k.x - this.kam.x) + abs(k.z - this.kam.z) > 2.5) this.szczapy(k);
     
    for (const m of V) {
      m.plamy.forEach(([ko, x, y, a, b], i) => { ko.punkt(x, y, 0, v); const e = ko.M.elements; v.y = H(v.x + OX, OY - v.z); this.ku.plama(m.pl0 + i, v, a, b, atan2(-e[2], e[0]), m.rz.d < 36 ? .75 : 0); }); if (!blisko(m.rz.d)) continue;
      if ((m.dT -= dt) < 0) { m.dT = .5 + Math.random() * .3; this.ku.dodaj(m.dym(v), {c: SPALINY, r: .42, T: 1.5, vy: .9, a: m.p.jedzie ? .32 : .2, roz: .04}); } if (m.p.jedzie && m.pr > .4 && m.kola.length && (m.kT -= dt) < 0) { m.kT = .22; this.ku.dodaj(m.kola[nk++ % m.kola.length](v), {c: KURZ, r: m.n === 'burtowa' ? .7 : 1.25, T: 2, vy: .25, a: .42, roz: .6}); }
    }
    [this.pies, ...this.L].forEach((q, i) => { v.set(q.x - OX, q.stoiWysoko ? q.zp : H(q.x, q.y), OY - q.y); this.ku.plama(this.plC + i, v, i ? .34 : .42, i ? .3 : .24, q.kat, q.rz.d < 30 ? .85 : 0); });  
    const kp = this.V.minikoparka; if (kp.st.cykl > 6.1 && kp.st.cykl < 6.6 && kp.pr > .5 && blisko(kp.rz.d)) this.ku.dodaj(kp.lyzka(v), {c: [.6, .45, .3], r: .5, T: .9, vy: -1.1, a: .5, roz: .2}); this.ku.aktualizuj(dt);
  }
  drewno(dt, g) {
    const K = this.klin, a = this.a, da = g ? wDyst(g.x, g.y, {...a, kat: a.kat * RAD})[0] : 99, te = this.V.teleskopowa, bu = this.V.burtowa, dA = K.rz.d ?? 0, st = da < 3.2 || (this.staje && da < 4.2); if (st && !this.staje) zd('automat_staje', 'pila_luparka_stop', a.x, a.y); this.staje = st; this.vA += ((st ? 0 : 1) - this.vA) * min(1, dt * 5);
    if (te.p.akcja === 'kladzie' && te.p.f > .58) { if (!te.dal) { te.dal = 1; this.zapas = min(2, this.zapas + 2); zd('klody', 'klody_na_stol', a.x, a.y); } } else te.dal = 0;  
    if (!this.ciecie && this.zapas > 0) { this.ciecie = 1; this.zapas--; } if (this.ciecie) this.cyk += dt * this.vA; if (this.cyk >= 12) { this.cyk = 0; this.ciecie = 0; }
    const c = this.cyk, f = this.ciecie ? gl((c - 2) / 8) : 0, [k0, k1, k2] = K.klo; k0.sk = this.ciecie && c < 9.8 ? mix(1, .4, f * f) : 0; k0.x = -2.3 + 4.6 * f; k0.y = -.22 + (c < 1.4 ? .54 * (1 - gl(c / 1.4)) : 0); k0.rx = min(c, 1.4) * 2; k1.sk = this.zapas > 0 ? 1 : 0; k2.sk = this.zapas > 1 ? 1 : 0; K.pchacz.x = c < 2 || !this.ciecie ? -3.65 : c < 9.8 ? k0.x - 1.15 * k0.sk - .12 : mix(1.8, -3.65, gl((c - 9.8) / 2.2)); for (const w of K.walki) w.ry = f * 40;
    const tnie = c > 2.5 && c < 10.4 && this.ciecie, ud = tnie ? (c - 2) % 2 : 9, nr = tnie ? floor((c - 1) / 2) : 0; K.noz.z = 2.75 - (ud > 1 && ud < 1.18 ? (ud - 1) / .18 : ud >= 1.18 && ud < 1.9 ? 1 - gl((ud - 1.18) / .72) : 0) * .62;
    if (tnie && ud > 1.12 && ud < 1.6 && this.ostCiecie !== nr) { this.ostCiecie = nr; zd('ciecie', 'pila_luparka', a.x, a.y); for (let i = 0; i < 3; i++) this.lec.push({s: -i * .38, y0: (i - 1) * .16, c: KS[this.nr++ % KS.length], rz: a.kat * RAD + (i - 1) * .5, ry: -.3, rx: i, x: 0, y: 0, z: 0, sp: 0}); if (dA < 45) for (let i = 0; i < 3; i++) this.ku.dodaj(K.rz.kor.punkt(1.9, .3 - i * .3, 1.0, VT), {c: TROCINY, r: .7, T: 1.6, vy: -.1, a: .5, roz: .3}); } if (!tnie) this.ostCiecie = 0;
    const S1 = this.S1, S2 = this.S2, n0 = this.lec.length; for (const q of this.lec) { if (q.s < 1) { q.s += dt * this.vA * (q.s < 0 ? 1 : .18); if (q.s > 0) { K.rz.kor.punkt(mix(TAS.a[0], TAS.b[0], q.s), q.y0, mix(TAS.a[2], TAS.b[2], q.s) + .1, VT); q.x = VT.x; q.y = VT.y; q.z = VT.z; } } else { q.sp += dt / .75; const e = min(1, q.sp), w = S1.cel(round(S1.ile)); q.px ??= [q.x, q.y, q.z]; q.x = mix(q.px[0], w.x, e); q.z = mix(q.px[2], w.z, e); q.y = mix(q.px[1], w.y, e * e) + sin(e * PI) * .12; q.ry += dt * 6; q.rx += dt * 4; } }
    this.lec = this.lec.filter(q => q.sp < 1); if (this.lec.length < n0) { S1.ile = min(S1.n, S1.ile + n0 - this.lec.length); this.brud = true; zd('szczapa', 'szczapa_spada', a.x, a.y); }
     
    const p = bu.p; if (p.akcja === 'nabiera' && p.f > .5) { if (!bu.wzial) { bu.wzial = 1; S1.ile = max(18, S1.ile - 11); this.brud = true; } } else if (p.akcja !== 'nabiera') bu.wzial = 0; if (p.akcja === 'sypie' && p.f > .5) { if (!bu.dal) { bu.dal = 1; S2.ile = min(S2.n, S2.ile + 11); this.brud = true; zd('szczapy', 'szczapy_sypie', p.x, p.y); if (bu.rz.d < 45) for (let i = 0; i < 4; i++) this.ku.dodaj(bu.lad.punkt(0, i * .3 - .5, 0, VT), {c: TROCINY, r: .8, T: 1.3, vy: -.2, a: .4, roz: .3}); } } else if (p.akcja !== 'sypie') bu.dal = 0; if (S2.ile >= S2.n && dA > 60) { S2.ile = 70; this.brud = true; }
  }
  szczapy(k) { this.kam.copy(k); this.brud = false; const K = this.ks, rr = (4 + 5 * SKALA) ** 2; K.zacznij(); for (const s of [this.S1, this.S2]) { const [x, y] = naPlan(s.u, s.v), d = hypot(x - OX - k.x, OY - y - k.z); if (d > 110) continue; const q = d < 11 * SKALA ? 1 : d < 40 ? 3 : 6, sk = q === 1 ? 1 : q === 3 ? 1.6 : 2.3; for (let i = 0; i < s.ile; i += q) { const o = s.L[i]; K.dodaj(o.x, o.y, o.z, o.rz, o.ry, o.rx, o.dl * (q > 1 ? 1.4 : 1), o.g * sk, o.c); } } for (const o of this.wal) { const x = o.x - k.x, z = o.z - k.z; if (x * x + z * z < rr && K.n < 420) K.dodaj(o.x, o.y, o.z, o.rz, o.ry, o.rx, o.dl, o.g, o.c); } K.koniec(); }
}

 
export function maszynyPrzy(x, y) { if (!ST?.V.kombajn.p || !DZ()) return null;   let n = null; const spr = (id, o, r) => { const d = wDyst(x, y, o)[0]; if (d < r && (!n || d < n.d)) n = {id, d}; }; for (const o of STALE) if (BUDY[o.id]) spr(o.id, {...o, kat: o.kat * RAD}, 2.4); for (const m of Object.values(ST.V)) spr(m.n, {x: m.p.x, y: m.p.y, kat: m.p.kat, dl: m.d.dl, szer: m.d.szer}, 3.2); return n && {id: n.id, nazwa: 'Klakson', podpowiedz: 'Zatrąb!'}; }
export function uzyj(id) { if (!ST) return false; const m = ST.V[id], o = m ? m.p : BUDY[id] && stala(id); if (!o) return false; if (m) m.machT = 3; else ST.ku.dodaj(VT.set(o.x - OX, o.g + 2.9, OY - o.y), {c: SPALINY, r: .7, T: 1.6, vy: 1, a: .5}); zd('klakson', 'klakson_' + (m || BUDY[id] <= 1.1 ? 'niski' : 'wysoki'), o.x, o.y); return true; }
  export const podlaczDzwiek = dz => { DZF = typeof dz === 'function' ? dz : () => dz; };  
function silniki(DZ) { const L = [...Object.values(ST.V).map(m => ({d: m.rz.d, x: m.p.x, y: m.p.y, g: (m.p.jedzie ? .5 : .3) * (m.st.stoi ? .45 : 1), r: /gas|kom/.test(m.n) ? .8 : 1.15})), {d: ST.klin.rz.d, x: ST.a.x, y: ST.a.y, g: .4 * (.3 + .7 * ST.vA), r: 1.3}].filter(q => q.d < 60).sort((a, b) => a.d - b.d); for (let i = 0; i < 2; i++) { const q = L[i]; if (q) DZ.zrodlo('maszyna_' + i, {co: 'ciagnik', x: q.x, y: q.y, zasieg: 11, g: q.g, r: q.r}); else if (ST['zr' + i]) DZ.zrodlo('maszyna_' + i, null); ST['zr' + i] = !!q; } }
export const stan = () => ST && {maszyny: Object.fromEntries(Object.entries(ST.V).map(([n, m]) => [n, {x: m.p.x, y: m.p.y, akcja: m.p.akcja || 'jedzie', stoi: !!m.st.stoi}])), stosy: [ST.S1.ile, ST.S2.ile], trojkaty: ST.R.trojkaty, scena: ST};



const KIER = {kombajn: 'marian', gasienicowy: 'janek'}, SIEDZ = [], SIEDZENIE = .5;  
export function posadzLudzi(z) {
  if (!ST || SIEDZ.length) return;
  for (const m of Object.values(ST.V)) { const k = m.kier; if (!k?.kosc) continue; const o = new T.Object3D(); o.matrixAutoUpdate = false; o.matrixWorldAutoUpdate = false; const Tr = new T.Matrix4().makeTranslation(k.poz[0], k.poz[2] - SIEDZENIE - .12 + (KIER[m.n] ? .3 : 0), -k.poz[1]);
    o.matrixWorld.copy(k.kosc.M).multiply(Tr); o.matrix.copy(o.matrixWorld);   const zdejmij = z.posadz(o, {osoba: KIER[m.n] || 'traktorzysta', robi: 'kieruje', sie: SIEDZENIE, kierowca: true}), a = z.sceny.at(-1).stworzone[0]; k.tu.sk = 1e-4; SIEDZ.push({m, o, Tr, a, zdejmij});
  }
}
export function sadz(czynny = true) { for (const q of SIEDZ) { const a = q.a; a.wid = czynny; if (!czynny) continue; q.o.matrixWorld.copy(q.m.kier.kosc.M).multiply(q.Tr); q.o.matrix.copy(q.o.matrixWorld); const e = q.o.matrixWorld.elements; a.x = e[12] + OX; a.y = OY - e[14]; a.z = e[13]; a.kat = atan2(-e[2], e[0]); } }
export const kierowcy = () => SIEDZ.map(q => ({maszyna: q.m.n, osoba: q.a.d.osoba, x: q.a.x, y: q.a.y, z: q.a.z, wid: q.a.wid, pokaz: q.a.pokaz}));

export default function (H) {
  SIEDZ.length = 0;
  if (LEKKO) { ruchome.length = 0; ST = null; return {siatki: [...stojace(H), ...slalom(H), new T.Group()], aktualizuj() {}, scena: null}; }  
  const W = [...stojace(H), ...slalom(H)], sc = ST = new Scena(H), [m, c] = sc.R.zbuduj(), kam = new T.Vector3(), g = {x: 0, y: 0, kat: 0, wsp: 0}, fr = new T.Frustum(), pm = new T.Matrix4(), sx = sc.sr[0] - OX, sz = OY - sc.sr[1], S5 = [m, c, sc.ks.m, sc.kr.m, sc.ku.m]; let zal = 0, pop = null, n = 0;
  const aktualizuj = (dt, kamera, gracz) => {
    kamera.getWorldPosition(kam); const d = hypot(kam.x - sx, kam.z - sz); if (d > 215) { for (const q of S5) q.visible = false; sadz(false); return; } sc.ku.m.visible = d < 110; c.visible = c.userData.tylkoCien !== true; zal += min(dt, .1); if (d > 120 && zal < .09) return;
    if (gracz) { const x = gracz.x + OX, y = OY - gracz.z; if (pop && zal > 1e-4) { const vx = (x - pop[0]) / zal, vy = (y - pop[1]) / zal, w = hypot(vx, vy); if (w < 40) { g.wsp += (w - g.wsp) * min(1, zal * 8); if (w > .4) g.kat = atan2(vy, vx); } } pop = [x, y]; g.x = x; g.y = y; }
    fr.setFromProjectionMatrix(pm.multiplyMatrices(kamera.projectionMatrix, pm.copy(kamera.matrixWorld).invert())); sc.krok(zal, kam, fr, gracz ? g : null); sadz(true); zal = 0; if (n++ % 24 === 0 && DZ()) try { silniki(DZ()); } catch { DZF = null; }
  };
  return {siatki: [...W, ...S5], aktualizuj, scena: sc};
}
