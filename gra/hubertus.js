 
 
 
 
import {Jazda, roznica, PUSTE_WE} from './fizyka.js';
import {losy} from './owce.js';
import {WEZLY, KRAWEDZIE} from './hubertus_trasy.js';
const {sin, cos, abs, min, max, hypot, atan2, sqrt, floor, PI} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t;

 
export const HUB = {
  rzepy: 3, start: [122, 131], honor: 7.5, najdluzej: 90,
  latwo: {limit: 125, oddaje: true, obie: 70, strefa: [-3.4, 2.6, .2, 4.6], trzymaj: [.55, .65, .8], v: 1, wzgl: 1, za: .5, blisko: .84, zryw: 1.42, zrywS: 3.4, czeka: 26, daleko: 15, zmeczenie: .34, zmeczOd: 25, kluczy: 0, celCzas: 40, celUcieczka: 50, przewaga: 4, pv: [.88, 1.3], pT: 62, pTrzymaj: 1.2},
  srednio: {limit: 110, ustaje: 70, obie: 55, strefa: [-2.8, 2.1, .4, 3.7], trzymaj: [.75, .95, 1.15], v: 1.08, wzgl: 9, za: .92, blisko: .92, zryw: 1.42, zrywS: 3, czeka: 40, daleko: 24, zmeczenie: .16, zmeczOd: 30, kluczy: .7, celCzas: 55, celUcieczka: 40, przewaga: 3, pv: [1.03, 1.8], pT: 56, pTrzymaj: 1},
  trudno: {limit: 90, kon: {v: 1.16, za: .9, zmeczOd: 35, zmeczenie: .2, pv: [1.16, 1.8]}, motor: {wzgl: .97, za: .93, zryw: 1.3, zmeczOd: 30, zmeczenie: .2, pv: [1.24, 1.85], pTrzymaj: .6}, strefa: [-2.3, 1.7, .5, 3.1], trzymaj: [.9, 1.15, 1.4], v: 1.3, wzgl: 9, za: .97, blisko: .98, zryw: 1.4, zrywS: 2.8, czeka: 60, daleko: 34, zmeczenie: .13, zmeczOd: 45, kluczy: 1.15, celCzas: 55, celUcieczka: 60, przewaga: 2.5, pv: [1.24, 2], pT: 50, pTrzymaj: .8}};
const sek = s => s >= 60 ? floor(s / 60) + ':' + String(Math.round(s % 60)).padStart(2, '0') : s + ' s';
export const celeHubertusa = p => [{t: 'Chwyć kitę choć raz'}, {t: 'Kita w ręku w ' + sek(HUB[p].celCzas)}, {t: 'Jako lis uciekaj ' + sek(HUB[p].celUcieczka)}];
export const OPIS = {nazwa: 'Hubertus', jak: 'Lisem jest jeździec z pluszową kitą. Zrównaj się z nim z lewej strony i trzymaj się blisko. Potem uciekasz Ty!', kto: 'kon', start: HUB.start, wiecej: true, rekord: 'najdłuższa ucieczka', cele: celeHubertusa};

 
export class Sciezki {
  constructor(sw) {
    this.sw = sw; this.W = WEZLY; this.K = KRAWEDZIE.map((k, nr) => {
      const P = []; for (let i = 0; i < k.L.length; i++) { const p = k.L[i], n = k.L[i + 1]; if (!n) { P.push([...p]); break; } const d = hypot(n[0] - p[0], n[1] - p[1]), m = max(1, Math.round(d)); for (let j = 0; j < m; j++) P.push([p[0] + (n[0] - p[0]) * j / m, p[1] + (n[1] - p[1]) * j / m]); }
      let zle = false; for (const p of P) { for (let q = 0; q < 5; q++) { const s = sw.odSciany(p[0], p[1]); if (s.d >= 1.05) break; p[0] += s.nx * (1.1 - s.d); p[1] += s.ny * (1.1 - s.d); } const g = sw.grunt(p[0], p[1]); if (sw.odSciany(p[0], p[1]).d < .62 || sw.woda(p[0], p[1]) > g + .3) zle = true; }
      return {...k, nr, P, zle, byl: 0};
    });
    this.zW = {}; for (const k of this.K) if (!k.zle || !k.skrot) for (const n of [k.a, k.b]) (this.zW[n] ||= []).push(k);
  }
   
  blisko(x, y) { let n = null; for (const k of this.K) if (!k.zle || !k.skrot) for (let i = 0; i < k.P.length; i++) { const d = hypot(k.P[i][0] - x, k.P[i][1] - y); if (!n || d < n.d) n = {k, i, d}; } return n; }
}

 
export class Droga {
  constructor(siec, los) { this.siec = siec; this.los = los; this.P = []; this.i = 0; }
  zacznij(x, y, kat) {
    const {k, i} = this.siec.blisko(x, y), t = k.P, w = i < t.length - 1 ? atan2(t[i + 1][1] - t[i][1], t[i + 1][0] - t[i][0]) : atan2(t[i][1] - t[i - 1][1], t[i][0] - t[i - 1][0]), wprzod = abs(roznica(w, kat)) < PI / 2;
    this.P = []; this.i = 0; this.dolacz(k, wprzod, wprzod ? i : t.length - 1 - i); return this;
  }
  dolacz(k, wprzod, od = 1) { const L = wprzod ? k.P : [...k.P].reverse(); for (let i = od; i < L.length; i++) this.P.push(L[i]); this.k = k; this.wez = wprzod ? k.b : k.a; k.byl++; }
  krok(x, y, zly) {
    let n = 1e9, j = this.i; for (let i = max(0, this.i - 3); i < min(this.P.length, this.i + 14); i++) { const d = hypot(this.P[i][0] - x, this.P[i][1] - y); if (d < n) { n = d; j = i; } } this.i = j; this.od = n;
    if (this.P.length - this.i >= 30) return;
    const L = this.siec.zW[this.wez].filter(k => k !== this.k), W = this.siec.W[this.wez], q = this.P[max(0, this.P.length - 7)], kw = atan2(W[1] - q[1], W[0] - q[0]); let naj = null, w0 = -1e9;
    for (const k of L) {
      const wp = k.a === this.wez, m = k.P[floor((k.P.length - 1) * .6)], p = k.P[wp ? min(6, k.P.length - 1) : max(0, k.P.length - 7)], ost = abs(roznica(atan2(p[1] - W[1], p[0] - W[0]), kw));
      const w = (zly ? min(60, hypot(m[0] - zly.x, m[1] - zly.y)) * .02 : 0) + 1.3 / (1 + k.byl) + (k.skrot ? .3 : 0) + this.los() * .5 - (ost > 1.9 ? 2 : ost > 1.4 ? .5 : 0); if (w > w0) { w0 = w; naj = k; }
    }
    naj ||= this.k; this.dolacz(naj, naj.a === this.wez); if (this.i > 90) { this.P.splice(0, 50); this.i -= 50; }
  }
  punkt(m) { return this.P[min(this.P.length - 1, floor(this.i + m))]; }
  kat(m = 0) { const a = this.punkt(m), b = this.punkt(m + 2); return atan2(b[1] - a[1], b[0] - a[0]); }
   
  promien(m) { let r = 99; for (let d = 1; d < m; d += 2) r = min(r, 4 / max(.02, abs(roznica(this.kat(d + 4), this.kat(d))))); return r; }
}

 
class Jezdny {
  constructor(J, kto, nazwa) { this.J = new Jazda(J.sw, J.S, {poziom: 'latwo'}); this.J.zawody = true; this.kto = kto; this.nazwa = nazwa; this.we = PUSTE_WE(); this.a = this.J[kto]; this.p = {}; this.zd = []; this.tMiejsce = 0; this.mx = this.my = 1e9; this.powroty = 0; this.patrz = 0; }
  ustaw(x, y, kat) { this.J.ustaw(x, y, kat, this.kto); this.a = this.J.a; this.a.vCel = 0; this.a.tempo = 3; this.tMiejsce = 0; this.skok = true; }
   
  krok(dt, cx, cy, v) {
    const a = this.a, e = roznica(atan2(cy - a.y, cx - a.x), a.kat), w = Object.assign(this.we, PUSTE_WE()); w.dotyk = true; w.skret = v > .1 ? kl(-e * 2.6 / a.omega(), -1, 1) : 0; a.vCel = v * (abs(e) > 1.3 ? .55 : 1); a.tempo = 3; w.hamuj = a.v > a.vCel + 2.2;
    this.J.krok(dt, w); this.zd = this.J.zabierz(); for (const q of this.zd) if (q.typ === 'zrzutka') q.o.lezy = false;
    if (hypot(a.x - this.mx, a.y - this.my) > 1.5 || v < 1) { this.mx = a.x; this.my = a.y; this.tMiejsce = 0; } else this.tMiejsce += dt;
  }
}

export const zrobHubertusa = Baza => class Hubertus extends Baza {
  constructor(J, {kto = 'kon', ziarno, samaPogon = false} = {}) {
    super(); this.start0(J, kto); this.samaPogon = samaPogon;  
    Object.assign(this, {id: 'hubertus', H: (H => ({...H, ...(H[kto] || {})}))(HUB[J.poziom] || HUB.srednio), faza: 'pogon', tempoStart: 3, stada: [], krop: [], bram: [], kropleWszystkie: 0, zloteWszystkie: 0, okr: 1, okrazenie: 0, post: 0, dlugosc: HUB.rzepy, ref: 60, rzepy: 0, chwyt: 0, tP: 0, tU: 0, tH: 0, zryw: 0, lezace: [], trop: [], odpocz: 6.5, czekaj: 0, oddana: false});
    this.los = losy(1 + floor((ziarno ?? Math.random()) * 99991)); for (let i = 0; i < 4; i++) this.los();
    this.vb = kto === 'motor' ? J.pom.motorV : J.kon.P.predkosci[3]; this.vm = this.vb * (kto === 'motor' ? 1.35 : 1.49); this.vsr = this.vb; this.mk = kto === 'motor' ? .92 : 1;  
    J.sw.odstawPrzeszkody(); this.zd('odstawWszystko'); this.siec = new Sciezki(J.sw); this.lis = new Jezdny(J, kto, 'lis'); this.druh = new Jezdny(J, kto, 'druh'); this.NPC = [this.lis, this.druh];
     
    const kat = -1.95, [x, y] = HUB.start, c = cos(kat), s = sin(kat); J.ustaw(x, y, kat, kto); J.a.vCel = 0; J.a.zapal = 0;
    const wolne = (u, b) => { for (const q of [b, b * .6, b * 1.5, 0]) { const X = x + c * u - s * q, Y = y + s * u + c * q; if (J.sw.odSciany(X, Y).d > 1.1) return [X, Y]; } return [x + c * u, y + s * u]; };
    this.lis.ustaw(...wolne(11, -1.2), kat); this.druh.ustaw(...wolne(.5, -3.2), kat); this.lis.D = new Droga(this.siec, this.los).zacznij(this.lis.a.x, this.lis.a.y, kat); J.a.tor = q => this.prowadz(q); for (const n of this.NPC) this.zapamietaj(n);
  }
  get napis() { return this.faza === 'pogon' ? `chwyty ${this.rzepy}/${HUB.rzepy}` : this.faza === 'honor' ? 'runda honorowa' : `chwyty ${HUB.rzepy - this.rzepy}/${HUB.rzepy}`; }
  get tHud() { return this.faza === 'ucieczka' ? this.tU : this.tP; }
  get cel() { if (this.faza !== 'pogon') return null; const a = this.lis.a; return {x: a.x, y: a.y, co: 'lis'}; }
  cele() { if (this.samaPogon) return [{t: 'Zerwij kitę', ok: !!this.zlapany}]; const H = this.H, zl = this.zlapany && !this.oddana, ok = [!!this.zlapany || this.zerwane > 0, !!zl && this.tP <= H.celCzas, this.tU >= H.celUcieczka]; return celeHubertusa(this.J.poziom).map((c, i) => ({...c, ok: ok[i]})); }

   
  wzgl(a, b) { const dx = b.x - a.x, dy = b.y - a.y, c = cos(a.kat), s = sin(a.kat); return {u: dx * c + dy * s, b: -dx * s + dy * c, d: hypot(dx, dy)}; }
   
  prowadz(a) {
    let kat; if (this.faza === 'pogon') {
      const T = this.trop, f = this.lis.a, q = this.wzgl(f, a); let j = -1, n = 1e9; for (let i = max(0, T.length - 90); i < T.length; i++) { const d = hypot(T[i][0] - a.x, T[i][1] - a.y); if (d < n) { n = d; j = i; } }
      if (q.d < 13 && this.sterT > 0 && this.J.pom.prowadzenie > .5 && q.b > -1) { const u = 2 + a.v * .4; kat = atan2(f.y + cos(f.kat) * 2.1 + sin(f.kat) * u - a.y, f.x - sin(f.kat) * 2.1 + cos(f.kat) * u - a.x); }
      else { const p = j < 0 || n > 25 ? [f.x, f.y] : T[min(T.length - 1, j + 3 + floor(a.v * .45))]; if (hypot(p[0] - a.x, p[1] - a.y) < 1.5) return null; kat = atan2(p[1] - a.y, p[0] - a.x); }
    } else { const D = this.D; if (!D || D.od > 9) return null; const p = D.punkt(3 + a.v * .5); kat = atan2(p[1] - a.y, p[0] - a.x); }
    return {kat, katTrasy: kat, kr: 0, bok: 0, pol: 4, poza: false, sztywno: this.faza === 'honor'};
  }

  krok(dt, we) {
    const J = this.J; this.hamuje = we.hamuj; if (this.czekaj > 0 && this.stan === 'odliczanie') { this.czekaj -= dt; this.stoja(dt); J.krok(dt, PUSTE_WE()); return; }  
    if (this.stan === 'odliczanie') { this.odliczaj(dt, we); if (this.stan === 'odliczanie') { J.krok(dt, {...we, skret: 0, gaz: 0, skokNac: false, skok: false}); this.stoja(dt); return; } }
    for (const n of this.NPC) this.zapamietaj(n); this.sterT = abs(we.skret) > .15 ? 1.4 : max(0, (this.sterT || 0) - dt); const a = J.a;
    if (this.stan === 'meta') { this.tMeta += dt; a.tempo = min(a.tempo, this.tMeta > .5 ? 1 : 3); if (this.tMeta > 1.4) a.vCel = 0; J.krok(dt, {...we, skret: 0, skokNac: false}); this.przyMecie(dt); return; }
    const n0 = J.zd.length, h = this.faza === 'honor'; J.krok(dt, h ? {...PUSTE_WE(), dotyk: true} : we); this.t += dt; if (a.v > 1) this.vsr += (a.v - this.vsr) * min(1, dt / 5);
    for (const e of J.zd.slice(n0)) if (e.typ === 'zrzutka') this.lezace.push(e.o); if (this.lezace.length) this.lezace = this.lezace.filter(o => { if (hypot(o.x - a.x, o.y - a.y) < 22) return true; o.lezy = false; this.zd('odstaw', {o}); return false; });
    if (this.D && this.faza !== 'pogon') this.D.krok(a.x, a.y, null); if (this.faza === 'pogon') this.pogon(dt, a); else if (h) this.honor(dt, a, we); else this.ucieczka(dt, a); if (this.stan === 'jazda') { this.rozepchnij(dt); this.pilnuj(dt, a); }
  }
  zapamietaj(n) { const a = n.a, p = n.p; for (const k of ['x', 'y', 'z', 'kat', 'pochyl', 'przechyl', 'faza', 'przysiad', 'miekko', 'kolo', 'skret', 'v', 'vz']) p[k] = a[k] ?? 0; }
  stoja(dt) { for (const n of this.NPC) { this.zapamietaj(n); n.krok(dt, n.a.x + cos(n.a.kat) * 5, n.a.y + sin(n.a.kat) * 5, 0); } }

   
  pogon(dt, a) {
    const H = this.H, L = this.lis, f = L.a, D = L.D, q = this.wzgl(f, a), T = this.trop, o = T.at(-1), pow = min(1, .35 + this.t / 1.6); this.tP += dt; if (!o || hypot(o[0] - f.x, o[1] - f.y) > 1.1) { T.push([f.x, f.y]); if (T.length > 240) T.splice(0, 60); }
    D.krok(f.x, f.y, a); this.zryw = max(0, this.zryw - dt); this.odpocz = max(0, (this.odpocz || 0) - dt); const konczy = this.tP > H.limit;
     
    let v = max(H.za * min(this.vsr, this.vm), min(H.v * this.vb, H.wzgl * this.vsr + .5)) * this.mk * (1 - H.zmeczenie * kl((this.tP - H.zmeczOd) / 50, 0, 1)); if (H.ustaje) v *= (1 - .3 * kl((this.tP - H.ustaje) / 12, 0, 1)) * (this.rzepy > 1 && this.zryw <= 0 ? .93 : 1);   if (q.d < 7) v *= H.blisko * (1 + .03 * this.rzepy * (H.oddaje ? 0 : 1)); else if (q.d > H.daleko) v *= mix(1, .55, kl((q.d - H.daleko) / 12, 0, 1));
    this.bezR = this.sterT > 0 ? 0 : (this.bezR || 0) + dt; if (this.bezR > 4 && q.d < 9 && this.tP < 95) v = max(v, a.v * 1.04);  
    if (this.zryw > 0) v = max(v, min(this.vm * 1.15, max(H.v * this.vb * H.zryw, H.oddaje ? 0 : this.vsr * 1.15)) * (.75 + .25 * min(1, this.zryw))); v = min(v, sqrt(f.P.przyspBoczne * .62 * D.promien(4 + f.v))) * pow;
    const stoi = this.czekaLis ? q.d > H.czeka * .5 : q.d > H.czeka; if (stoi && !this.czekaLis) this.zd('hubLisStoi', {x: f.x, y: f.y}); this.czekaLis = stoi; if (stoi) v = 0;
    if (konczy && H.oddaje) { v = 0; this.tOdd = (this.tOdd || 0) + dt; if (q.d < 14 || this.tOdd > 5) { this.oddana = true; this.rzepy = HUB.rzepy; this.zlap(a); return; } } else if (konczy) { this.nieudane = true; this.zd('hubUciekl'); this.koniecH(); return; }
     
    let bok = -.8; if (H.kluczy) bok = q.d < 11 && q.u < 0 ? kl(q.b, -1, 1) * H.kluczy * (sin(this.tP * 1.3) > -.35 ? 1 : -1) : sin(this.tP * .9) * H.kluczy; const m = 2.4 + f.v * .42; if (D.od > 2.5 || this.J.sw.przyPrzeszkodach(f.x, f.y).some(p => hypot(p.x - f.x, p.y - f.y) < 10)) bok *= .2; if (this.tP > H.obie) bok *= .25;  
    this.bokL = (this.bokL || 0) + (bok - (this.bokL || 0)) * min(1, dt * 1.7); const p = D.punkt(m), k = D.kat(m); L.krok(dt, p[0] - sin(k) * this.bokL, p[1] + cos(k) * this.bokL, v); L.patrz = q.d < 24 && sin(this.tP * .8) > .35 || stoi ? (q.b >= 0 ? -1 : 1) * 1.1 : 0; this.odblokuj(L, D); this.towarzysz(dt, this.druh, a, 7, -3.2);
     
    const [t, pr, od, d0] = H.strefa, dowolna = this.tP > H.obie, b = dowolna ? abs(q.b) : q.b, s = 1 / this.mk ** 3, w = this.odpocz <= 0 && (this.bezR < 5 || this.tP > 95) && abs(a.z - f.z) < 1.7 && q.u > t * s && q.u < pr * s && b > od && b < d0 * s; this.wStrefie = w;
    this.tPrawa = !w && q.d < 4.5 && q.b < -.3 && q.u > -3 && !dowolna ? (this.tPrawa || 0) + dt : min(0, this.tPrawa || 0); if (this.tPrawa > .9) { this.tPrawa = -5; this.zd('hubLewa'); } this.trzymanie(dt, w, H.trzymaj[this.rzepy] * this.mk, true);
  }
   
  trzymanie(dt, w, ile, ja) {
    this.chwyt = kl(this.chwyt + (w ? dt / ile : -dt * .9), 0, 1); if (w) this.naj = max(this.naj || 0, this.chwyt); if (!w && this.chwyt <= 0) { if (this.naj > .45) { this.zd('hubPrawie', {ja}); if (ja) this.zryw = max(this.zryw, .8); } this.naj = 0; } if (this.chwyt < 1) return;
    this.chwyt = this.naj = 0; this.rzepy++; if (ja) this.zerwane = (this.zerwane || 0) + 1; const f = ja ? this.lis.a : this.J.a; this.post = this.rzepy; this.zd('hubChwyt', {nr: this.rzepy, ja, x: f.x, y: f.y, z: f.z + 2}); if (ja) { this.zryw = this.H.zrywS; this.odpocz = this.H.zrywS + 2.6; if (this.rzepy >= HUB.rzepy) this.zlap(this.J.a); } else { this.ogl = 3.4; if (this.rzepy >= HUB.rzepy) this.koniecH(); }
  }
  zlap(a) { this.zlapany = true; this.faza = 'honor'; this.tH = 0; this.chwyt = 0; this.D = new Droga(this.siec, this.los).zacznij(a.x, a.y, a.kat); this.zd('hubZlapany', {oddana: this.oddana, x: a.x, y: a.y, z: a.z + 2.4}); if (this.samaPogon) this.koniecH(); }
   
  honor(dt, a, we) {
    this.tH += dt; a.vCel = min(this.vb * .8, 7, sqrt(a.P.przyspBoczne * .6 * this.D.promien(4 + a.v))); this.towarzysz(dt, this.lis, a, .6, 2.7); this.towarzysz(dt, this.druh, a, .9, -2.7); if (this.tH < HUB.honor && !(we.skokNac && this.tH > 2)) return;
    this.faza = 'ucieczka'; this.rzepy = this.post = 0; this.trop = []; this.tU = 0; this.ogl = 0; this.gonia = false; a.vCel = null; a.tempo = this.tempoStart; this.zd('hubUciekaj', {s: this.H.przewaga});
  }
   
  ucieczka(dt, a) {
    const H = this.H, T = this.trop, o = T.at(-1); this.tU += dt; if (!o || hypot(o[0] - a.x, o[1] - a.y) > 1.1) { T.push([a.x, a.y]); if (T.length > 400) { T.splice(0, 100); } }
    if (this.tU < H.przewaga) { for (const n of this.NPC) n.krok(dt, a.x, a.y, 0); return; } if (!this.gonia) { this.gonia = true; this.zd('hubGonia'); }
    this.ogl = max(0, this.ogl - dt); const sw = this.J.sw, vv = min(this.vm * 1.15, mix(...H.pv, kl(this.tU / H.pT, 0, 1)) * this.vb), [A, B] = this.NPC, qa = this.wzgl(a, A.a), qb = this.wzgl(a, B.a), dal = this.pierwszy === A ? qb.d < qa.d - 3 : qa.d < qb.d - 3; this.tRola = (this.tRola || 0) + dt; if (!this.pierwszy || this.tRola > 5 && dal) { this.pierwszy = qb.d < qa.d ? B : A; this.tRola = 0; }
    let w = false; for (const n of this.NPC) {
      const f = n.a, q = this.wzgl(a, f), pier = n === this.pierwszy; let v = q.d > 26 ? max(vv * 1.12, min(this.vm, a.v + 2)) : vv, bx = pier ? 1.75 : -2.6, ux = pier ? .3 : -5, cx, cy; if (this.ogl > 0) v *= .55; if (pier && q.b < 0 && q.u > -3.5) ux = -3.8;  
      let mokro = 99; for (let m = 2; m <= 5 + f.v * 1.3; m += 2) { const lx = f.x + cos(f.kat) * m, ly = f.y + sin(f.kat) * m; if (sw.woda(lx, ly) > sw.grunt(lx, ly) + .35) { mokro = m; break; } } if (mokro < 99) v = min(v, sqrt(8 * max(0, mokro - 4))); n.tWoda = f.gleb > .55 || mokro <= 6 && f.v < 2 ? (n.tWoda || 0) + dt : 0;  
      if (mokro > 90 && q.d < 16 && this.wolna(f, a)) { const pr = 1.5 + f.v * .28; cx = a.x + cos(a.kat) * (ux + pr) - sin(a.kat) * bx; cy = a.y + sin(a.kat) * (ux + pr) + cos(a.kat) * bx; if (q.u > ux - 2.5) v = min(v, max(1.2, a.v + (ux - q.u) * 1.3)); }
      else { let j = 0, m = 1e9; for (let i = max(0, T.length - 120); i < T.length; i++) { const d = hypot(T[i][0] - f.x, T[i][1] - f.y); if (d < m) { m = d; j = i; } } [cx, cy] = T[min(T.length - 1, j + 3 + floor(f.v * .4))]; }
      n.krok(dt, cx, cy, v); n.patrz = 0; if (n.tMiejsce > 2.2 && a.gleb < .3 || q.d > 75 || n.tWoda > .8 && a.gleb < .3) this.dogon(n, a); if (this.ogl <= 0 && q.u > -2.2 / this.mk ** 3 && q.u < 1.9 / this.mk ** 3 && q.b > .5 && q.b < 3 / this.mk ** 2 && abs(f.z - a.z) < 1.5) { w = true; this.lapie = n; }
    }
    this.wStrefie = w; this.trzymanie(dt, w, H.pTrzymaj * (this.mk < 1 ? .75 : 1), false); if (this.stan === 'jazda' && this.tU >= HUB.najdluzej) { this.wytrwane = true; this.koniecH(); }
  }
  wolna(f, a) { const n = Math.ceil(hypot(a.x - f.x, a.y - f.y)); for (let i = 2; i < n - 1; i++) if (this.J.sw.odSciany(mix(f.x, a.x, i / n), mix(f.y, a.y, i / n)).d < .6) return false; return true; }
   
  dogon(n, a) { const T = this.trop, sw = this.J.sw, mokro = p => sw.woda(p[0], p[1]) > sw.grunt(p[0], p[1]) + .2; let j = T.length - 1, s = 0; n.tMiejsce = 0; if (n.tWoda > .3) { n.tWoda = 0; this.zaPlecy(a, n); return; } while (j > 0 && (s < 24 || mokro(T[j]) && s < 60)) { s += hypot(T[j][0] - T[j - 1][0], T[j][1] - T[j - 1][1]); j--; } const p = T[j], q = T[min(T.length - 1, j + 2)]; if (!p || hypot(p[0] - a.x, p[1] - a.y) < 11) { n.a.uwolnij?.(); return; } n.ustaw(p[0], p[1], atan2(q[1] - p[1], q[0] - p[0])); n.a.v = min(6, a.v); n.powroty++; }
   
  zaPlecy(a, tylko) { const D = new Droga(this.siec, this.los).zacznij(a.x, a.y, a.kat + PI); D.krok(a.x, a.y, null); this.ogl = max(this.ogl || 0, 1.5); this.NPC.forEach((n, i) => { if (tylko && n !== tylko) return; n.powroty++; const p = D.punkt(17 + i * 4), q = D.punkt(14 + i * 4); n.ustaw(p[0], p[1], atan2(q[1] - p[1], q[0] - p[0])); }); }
   
  towarzysz(dt, n, a, za, bok) {
    const f = n.a, q = this.wzgl(a, f), c = cos(a.kat), s = sin(a.kat), sw = this.J.sw, m = (u, b) => [a.x + c * u - s * b, a.y + s * u + c * b], pr = 2 + f.v * .35; if (sw.odSciany(...m(-za, bok)).d < 1.2 || sw.odSciany(...m(3, bok)).d < 1) { bok *= .35; za += 4.5; }
    n.patrz = 0; n.krok(dt, ...m(pr - za, bok), a.v < .5 && q.d < 6 ? 0 : kl(a.v + (-za - q.u) * .9, 0, this.vm)); if (n.tMiejsce <= 2.5 && q.d <= 38) return;
    n.tMiejsce = 0; for (const [u, b] of [[-15, -2], [-13, 2], [-17, 0], [-10, 0]]) { const [x, y] = m(u, b); if (sw.odSciany(x, y).d > 1.2 && sw.woda(x, y) < sw.grunt(x, y) && this.wolna({x, y}, a)) { n.ustaw(x, y, a.kat); n.a.v = min(6, a.v); n.powroty++; break; } }
  }
   
  odblokuj(L, D) { if (L.tMiejsce < 1.6) return; const p = D.punkt(3), q = D.punkt(5), v = L.a.v; L.powroty++; L.ustaw(p[0], p[1], atan2(q[1] - p[1], q[0] - p[0])); L.a.v = max(3, v); }
   
  rozepchnij(dt) {
    const L = [this.J.a, this.lis.a, this.druh.a]; for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) { const p = L[i], n = L[j], q = this.wzgl(p, n); if (abs(q.u) > 2.05 || abs(q.b) > 1.2) continue; const s = q.b >= 0 ? 1 : -1, e = (1.2 - abs(q.b)) * min(1, dt * 9), x = n.x - sin(p.kat) * s * e, y = n.y + cos(p.kat) * s * e; if (this.J.sw.odSciany(x, y).d > .6) { n.x = x; n.y = y; } else if (q.u < 0) n.v *= 1 - min(1, dt * 3); }
  }
  przyMecie(dt) {
    const a = this.J.a, c = cos(a.kat), s = sin(a.kat), sw = this.J.sw; if (!this.ciecie && this.tMeta > .8) {  
      this.ciecie = true; for (const [n, z] of [[this.lis, 1], [this.druh, -1]]) for (const [u, b] of [[-2.8, 2.3], [-3.4, 1.5], [-5, 1.6 * z], [-6 - 2 * z, 0], [-9 - 3 * z, 0]]) { const x = a.x + c * u - s * b * z, y = a.y + s * u + c * b * z; if (sw.odSciany(x, y).d < .9 || sw.woda(x, y) > sw.grunt(x, y) + .2 || !this.wolna({x, y}, a)) continue; n.ustaw(x, y, a.kat); n.a.v = max(0, a.v); break; }
      this.zd('hubCiecie');
    }
    for (const [n, b] of [[this.lis, 2.3], [this.druh, -2.3]]) { if (this.ciecie) { const f = n.a, v = this.wzgl(a, f).u > -2.2 ? 0 : max(0, a.v); f.v = min(f.v, v); n.krok(dt, f.x + c * 6, f.y + s * 6, v);   n.radosc = true; n.patrz = 0; continue; } n.krok(dt, a.x - s * b - c * 2.8, a.y + c * b - s * 2.8, max(0, a.v - 1)); n.radosc = true; n.patrz = 0; }
    this.rozepchnij(dt);
  }

  pilnuj(dt, a) {
    this.tStoi = (a.tempo > 0 || a.vCel > 0) && !this.hamuje && a.v < .6 && a.deba <= 0 ? (this.tStoi || 0) + dt : 0; const d = this.faza === 'pogon' ? hypot(a.x - this.lis.a.x, a.y - this.lis.a.y) : 0; this.tDal = d > (this.H.oddaje ? 48 : 78) ? (this.tDal || 0) + dt : 0; this.tWoda = a.plywa ? (this.tWoda || 0) + dt : 0;
    if (hypot(a.x - (this.gx ?? 1e9), a.y - (this.gy ?? 1e9)) > 2 || this.hamuje || !(a.tempo > 0 || a.vCel > 0)) { this.gx = a.x; this.gy = a.y; this.tTu = 0; } else this.tTu += dt;  
    if (this.tStoi > 5 || this.tTu > 6 || a.blok > this.S.utknalPo || this.tDal > (this.H.oddaje ? 4 : 7) || this.tWoda > 3) this.wroc();
  }
  wroc() {
    const J = this.J, a0 = J.a, z = a0.zapal, T = this.trop; let p, kat; if (this.faza === 'pogon' && T.length > 24) { p = T[T.length - 20]; const q = T[T.length - 17]; kat = atan2(q[1] - p[1], q[0] - p[0]); } else { const n = this.siec.blisko(a0.x, a0.y), L = n.k.P, i = min(n.i, L.length - 2); p = L[i]; kat = atan2(L[i + 1][1] - p[1], L[i + 1][0] - p[0]); if (abs(roznica(kat, a0.kat)) > PI / 2 && i > 1) kat += PI; }
    J.ustaw(p[0], p[1], kat, this.kto); const a = J.a; a.tor = q => this.prowadz(q); if (z != null) a.zapal = z * .5; a.ruszaj(3); if (this.faza !== 'pogon') { this.D = new Droga(this.siec, this.los).zacznij(p[0], p[1], kat); this.trop = []; this.zaPlecy(a); } this.tStoi = this.tTu = this.tDal = this.tWoda = 0; this.powroty = (this.powroty || 0) + 1; this.zd('wrocil', {x: p[0], y: p[1]});
  }
  koniecH() {
    this.stan = 'meta'; const cele = this.cele(), tU = +this.tU.toFixed(1), g = cele.filter(c => c.ok).length; this.zd('hubKoniec', {tU, nieudane: !!this.nieudane, wytrwane: !!this.wytrwane});
    this.wynik = {id: this.id, kto: this.kto, poziom: this.J.poziom, ukonczone: true, czas: +this.tP.toFixed(2), kary: 0, razem: tU, bezRekordu: !!this.nieudane || this.samaPogon, cele, gwiazdki: this.samaPogon ? 3 : g, punkty: 0, bledy: 0, krople: 0, kropleWszystkie: 0, zlote: 0, zloteWszystkie: 0, seria: this.rzepy, ref: this.H.celCzas, ...this.licz,
      naglowek: this.samaPogon ? 'Kita w ręku! Magdalena da nam garnek.' : this.nieudane ? (g ? 'Prawie! Lis ledwo uciekł.' : 'Lis był szybszy!') : this.wytrwane ? 'Nikt nie dał rady!' : ['', 'Kita zerwana!', 'Świetny Hubertus!', 'Mistrzowski Hubertus!'][g], liczby: this.samaPogon ? [[sek(Math.round(this.tP)), 'pogoń']] : this.nieudane ? [[this.rzepy + '/' + HUB.rzepy, 'chwyty']] : [[sek(Math.round(this.tP)), 'pogoń'], [String(tU).replace('.', ',') + ' s', 'ucieczka']]};
    this.zd('meta', {wynik: this.wynik});
  }
  zakoncz() { super.zakoncz(); this.J.sw.odstawPrzeszkody(); this.widok?.koniec(); this.widok = null; }

   
  wlasnyBot(B, w, dt) {
    const c = B.c, a = this.J.a; if (this.faza === 'honor') return w;
    if (B.t > B.nast) {
      B.nast = B.t + c.reakcja * (.6 + .8 * B.los()); let cx, cy, tempo = c.tempo; if (this.faza === 'pogon') {
        const f = this.lis.a, q = this.wzgl(f, a); if (q.d < 15 && this.wolna(a, f) || q.d < 6) { const b = q.b < .4 && q.u > -3 ? 3 : 2, u = (q.u > -2.5 ? 1.5 : -1.5) + a.v * .48; cx = f.x + cos(f.kat) * u - sin(f.kat) * b; cy = f.y + sin(f.kat) * u + cos(f.kat) * b; tempo = q.u > 1.2 ? 2 : q.u > -1.5 && a.v > f.v + 1 ? 3 : q.u < -2.5 ? 4 : c.tempo; if (c.tempo === 3) tempo = min(tempo, 3); }
        else { const T = this.trop; let j = 0, n = 1e9; for (let i = max(0, T.length - 100); i < T.length; i++) { const d = hypot(T[i][0] - a.x, T[i][1] - a.y); if (d < n) { n = d; j = i; } } const la = 4 + floor(a.v * .55); let p = T[min(T.length - 1, j + la)] || [f.x, f.y]; if (c.tempo === 4) for (let k = 26; k > la; k -= 5) { const s = T[j + k]; if (s && this.wolna(a, {x: s[0], y: s[1]})) { p = s; break; } } [cx, cy] = p; }
      } else { [cx, cy] = this.D.punkt(4 + a.v * .55); if (this.chwyt > .3 && c.tempo === 4) { cx += sin(a.kat) * 4; cy -= cos(a.kat) * 4; } }  
      const e = roznica(atan2(cy - a.y, cx - a.x), a.kat); B.cel = B.los() < c.puszcza * .6 ? 0 : kl(-e * 2.4 / a.omega() * .9 + B.gauss() * c.drzenie, -1, 1); B.tc = tempo; B.ham = c.tempo === 4 && abs(e) > 1.1 && a.v > 8;
    }
    B.kciuk(w, dt, B.tc >= 4 ? 1 : B.tc === 2 ? -.35 : c.tempo === 4 ? .5 : c.gaz * .7); w.dotyk = true; B.skret += (B.cel - B.skret || 0) * min(1, dt * 9); w.skret = B.skret; w.hamuj = !!B.ham;
    const n = this.J.sw.naWprost(a.x, a.y, a.kat, 13); if (n && n.o !== B.ost && n.d < a.v * (a.L.t + .02)) { B.ost = n.o; if (B.los() > c.zapomina) { w.skokNac = true; B.trzyma = .3; } } B.trzyma -= dt; w.skok = B.trzyma > 0; return w;
  }
};
