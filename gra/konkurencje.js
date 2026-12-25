


import {M, trasa, czas, SKOKI, wWielokacie, rzutNaLinie} from '../swiat/mapa.js';
import {roznica} from './fizyka.js';
import {zeSplajnu, kierunek, bezpieczna, pomocPoBledzie} from './prowadzenie.js';
import {Stado, losy} from './owce.js';
import {zrobHubertusa, OPIS as HUBERTUS} from './hubertus.js';
const {min, max, abs, sin, cos, hypot, atan2, sqrt, floor, ceil, sign, PI} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v;
export const minuty = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
export const LISTA = ['wyprawa', 'parkur', 'lasek', 'jezioro', 'slalom', 'owce', 'motocross', 'zagon', 'hubertus'];
export const OPISY = {
  wyprawa: {nazwa: 'Wielka wyprawa', jak: 'Jeden długi galop: podwórze, park klonowy, łąka, osada we mgle i brzeg jeziora.', kto: 'kon'},
  parkur: {nazwa: 'Parkur', jak: 'Osiem przeszkód, dwa okrążenia. Naciśnij skok na ostatnim białym znaku.', kto: 'kon'}, jezioro: {nazwa: 'Galop brzegiem jeziora', jak: 'Kilometr pędu wokół półwyspu. Pchnij kciuk do przodu, a koń pogalopuje.', kto: 'kon'},
  lasek: {nazwa: 'Lasek za ogrodem', jak: 'Dwa okrążenia między olchami: trzy kłody do skoku, rów z trawą i nawrót na polanie.', kto: 'kon'},
  slalom: {nazwa: 'Slalom między maszynami', jak: 'Mieść się w bramkach i nie zahacz o ciągnik.', kto: 'kon'}, owce: {nazwa: 'Przez park do owiec', jak: 'Przejedź między owcami i żadnej nie trąć. Kciuk w dół: wolniej, czyli łatwiej.', kto: 'kon'},
  motocross: {nazwa: 'Motocross', jak: 'Trzymaj skok na podjeździe, puść na szczycie. Ląduj równo, a motor przyspieszy.', kto: 'motor'}, zagon: {nazwa: 'Zagoń stado', jak: 'Zajedź owce od tyłu i popchnij je w stronę otwartej bramy.', kto: 'kon'}, hubertus: HUBERTUS};
const LAKA = () => M.miejsca.find(m => m.id === 'laka_owiec')?.obrys;
/** stada z mapy (do swobodnej jazdy i do konkurencji 'owce') */
export const stada = (sw, S) => M.obiekty.filter(o => o.typ === 'stado_owiec').map((o, i) => new Stado(sw, S.owce, {x: o.x, y: o.y, r: o.r_stada, ile: o.ile, ziarno: i + 3, granica: LAKA()}));

/** Przeszkody na trasie: wlasne i (gdy trasa ma "dzieli": [id...]) te z innych tras, przez ktore przebiega. Zwraca Mape przeszkoda -> s na TEJ trasie, od poczatku. */
export function przeszkodyTrasy(sw, t) { const L = sw.przeszkody.filter(o => o.trasa === t.id).map(o => [o, o.s]); if (t.dzieli) for (const o of sw.przeszkody) if (t.dzieli.includes(o.trasa)) { const r = t.splajn.rzut(o.x, o.y); if (r.d < .9 && cos(roznica(o.kat, r.kat)) > .9) L.push([o, r.s]); } return new Map(L.sort((a, b) => a[1] - b[1])); }

export function rozlozKrople(t, sw) {
  const S = t.splajn, los = losy(t.id.length * 977 + 31), W = min(1.5, t.szer * .4), K = [], P = [...przeszkodyTrasy(sw, t)].map(([o, s]) => ({s, wys: o.wys})), dod = (s, bok, h) => { const p = S.w(s), x = p.x - sin(p.kat) * bok, y = p.y + cos(p.kat) * bok; K.push({s, bok, h, x, y, z: sw.grunt(x, y) + h}); };
  for (const p of P) for (const q of [-1.5, 0, 1.5]) dod(p.s + q, 0, p.wys + 1.05 - abs(q) * .22);
  for (const p of t.hopki) if (p.typ !== 'mulda') for (let i = 0; i < 4; i++) dod(p.s + p.dl * .1 + i * 1.9, 0, 1.5 + .55 * sin(PI * (i + .7) / 4.4));
  const zajete = s => P.some(p => abs(s - p.s) < 7) || t.hopki.some(p => abs(s - p.s) < p.dl / 2 + 7) || t.przeszkody.some(p => p.typ === 'stado' && abs(s - p.s) < p.dl / 2); let tor = 0;
  for (let s = 9; s < S.dl - 8;) { const n = 4 + floor(los() * 3), od = 1.9; if ([...Array(n)].some((_, i) => zajete(s + i * od))) { s += 2.5; continue; } const z = tor; tor = los() < .14 ? 0 : tor > 0 ? -1 : tor < 0 ? 1 : los() < .5 ? 1 : -1; if (los() < .3) tor = z || tor; for (let i = 0; i < n; i++) dod(s + i * od, W * (z + (tor - z) * (i / (n - 1)) ** 2 * (3 - 2 * i / (n - 1))), .95); s += n * od + 7 + los() * 9; }
  return [...K.filter(k => !zlote(t, sw).some(q => abs(q.s - k.s) < 3)), ...zlote(t, sw)].sort((a, b) => a.s - b.s);
}

const ZL = new Map();
export function zlote(t, sw) {
  if (ZL.get(t.id)?.sp === t.splajn) return ZL.get(t.id).L; const S = t.splajn, L = [], bok = t.szer / 2 + .2, P = [...przeszkodyTrasy(sw, t)].map(([, s]) => ({s})), zajete = s => P.some(p => s - p.s > -13 && s - p.s < 6) || t.hopki.some(p => abs(s - p.s) < p.dl / 2 + 6) || t.przeszkody.some(p => p.typ === 'stado' && abs(s - p.s) < p.dl / 2 + 4); let str = t.id.length % 2 ? 1 : -1;
  for (let s = 14; s < S.dl - 10;) { const L3 = [0, 1.7, 3.4].map(d => s + d); let ok = false; for (const q of [str, -str]) { const G = L3.map(e => { const p = S.w(e), x = p.x - sin(p.kat) * bok * q, y = p.y + cos(p.kat) * bok * q; return {s: e, bok: bok * q, h: .95, x, y, z: sw.grunt(x, y) + .95, zloto: true}; }); if (L3.some(zajete) || S.promien(s + 2) < 9 || G.some(g => sw.odSciany(g.x, g.y).d < .75 || sw.woda(g.x, g.y) > sw.grunt(g.x, g.y) || abs(sw.grunt(g.x, g.y) - S0(sw, S, g.s)) > .6)) continue; L.push(...G); str = -q; ok = true; break; } s += ok ? 27 : 3; }
  ZL.set(t.id, {sp: S, L}); return L;
}
const S0 = (sw, S, s) => { const p = S.w(s); return sw.grunt(p.x, p.y); };

export function bramki(t) { const S = t.splajn, B = [], R = []; for (let s = 0; s < S.dl; s++) R.push(S.promien(s)); for (let i = 0; i < R.length; i++) if (R[i] < 13 && !R.some((q, j) => { let d = abs(i - j); if (t.petla) d = min(d, R.length - d); return d < 9 && (q < R[i] || (q === R[i] && j < i)); })) { const p = S.w(i); B.push({s: i, x: p.x, y: p.y, kat: p.kat, pol: t.szer / 2 + .45}); } return B; }


export const refTrasy = (t, id, kto, S) => czas(t, kto) * (S.zawody.refRazy[id + '_' + kto] || 1) + (t.petla ? 1.2 + (-7 - (S.zawody.startS[id] ?? -7)) / t.predkosc[kto] : 0);

class Baza {
  zd(typ, d = {}) { this.J.zd.push({typ, ...d}); }
  punkt(n, d = {}) { const m = 1 + min(this.S.seriaMax - 1, floor(this.seria / this.S.seriaCo)); this.punkty += n * m; this.zd('punkty', {ile: n * m, mnoznik: m, ...d}); }
  dobrze() { this.seria++; this.seriaNaj = max(this.seriaNaj, this.seria); }
  zle() { if (this.seria >= this.S.seriaCo) this.zd('koniecSerii', {seria: this.seria}); this.seria = 0; }
  kara(s, co) { this.kary += s; this.bledy++; this.zle(); this.zd('kara', {s, co}); }
  start0(J, kto) { Object.assign(this, {J, kto, S: J.S.zawody, stan: 'odliczanie', t: 0, odl: J.S.zawody.odliczanie, punkty: 0, kary: 0, bledy: 0, seria: 0, seriaNaj: 0, krople: 0, zlote: 0, wlasnyT: 0, licz: {zrzutki: 0, ominiete: 0, owce: 0, bramki: 0, idealne: 0, czyste: 0, wlasne: 0, rowne: 0, lot: 0}, slad: [], wynik: null, tMeta: 0}); J.zawody = true; J.bazaV = null; J.liczOminiete = () => false; }
  odliczaj(dt, we) { const p = ceil(this.odl); this.odl -= dt; if (ceil(this.odl) !== p || !this.zaczete) { this.zaczete = true; this.zd('odliczanie', {n: ceil(this.odl)}); } if (we.skokNac && this.odl < .35) this.wczesny = true; if (this.odl <= 0) { this.stan = 'jazda'; const a = this.J.a; a.vCel = null; a.tempo = 0; a.ruszaj(a.kto === 'motor' ? 5 : 3.5); if (this.wczesny || we.gaz > .5) { a.dodajZapal(.35); this.zd('dobryStart'); } this.zd('start', {id: this.id}); } }
  zapiszSlad(dt) { this._sl = (this._sl || 0) - dt; if (this._sl > 0) return; this._sl += .1; const a = this.J.a; this.slad.push([a.x, a.y, a.z, a.kat, a.pochyl, a.v]); }
  
  cele(ref) {
    const p = this.J.S.pomoc[this.J.poziom] , czasMax = Math.round(ref * p.czas), C = this.S.cele, [co, ile] = C[this.id + '_' + this.kto] || C[this.id] || ['owce', 2], lat = { latwo: .7, srednio: 1.2, trudno: 1.4 }[this.J.poziom], L = [{t: this.id === 'zagon' ? 'Wszystkie owce w zagrodzie' : 'Dojedź do mety', ok: this.stan === 'meta'}, {t: 'Czas do ' + minuty(czasMax), ok: this.t + this.kary <= czasMax}];
    if (co === 'czyste') { const n = ceil(this.prz.length * this.okr * min(.95, ile * lat * (this.kto === 'motor' ? .75 : 1))); L.push({t: `Skoki w dobrej chwili: ${n}`, ma: this.licz.wlasne, z: n, ok: this.licz.wlasne >= n}); } else if (co === 'zlote') { const n = ceil(this.zloteWszystkie * min(.86, ile * {latwo: .74, srednio: 1.5, trudno: 1.5}[this.J.poziom])); L.push({t: `Złote krople z boku trasy: ${n}`, ma: this.zlote, z: n, ok: this.zlote >= n}); } else if (co === 'ladowania') { const n = ile[{latwo: 0, srednio: 1, trudno: 2}[this.J.poziom]]; L.push({t: `Własne równe lądowania: ${n}`, ma: this.licz.rowne, z: n, ok: this.licz.rowne >= n}); } else { const n = min(2, Math.round(ile / lat)); L.push({t: `Potrącone owce: najwyżej ${n}`, ma: this.licz.owce, z: n, ok: this.licz.owce <= n}); } return L;
  }
  koniec(ref) { const razem = this.t + this.kary; this.stan = 'meta'; const cele = this.cele(ref); this.wynik = {id: this.id, kto: this.kto, poziom: this.J.poziom, ukonczone: true, czas: +this.t.toFixed(2), kary: this.kary, razem: +razem.toFixed(2), cele, gwiazdki: cele.filter(c => c.ok).length, punkty: this.punkty, bledy: this.bledy, krople: this.krople, kropleWszystkie: this.kropleWszystkie || 0, zlote: this.zlote, zloteWszystkie: this.zloteWszystkie || 0, seria: this.seriaNaj, ref: Math.round(ref), ...this.licz}; this.zd('meta', {wynik: this.wynik}); }
  zakoncz() { const J = this.J; J.zawody = false; J.bazaV = null; J.liczOminiete = null; J.ustawBaze(0); J.jablkoCo = 0; for (const a of [J.kon, J.motor]) { a.tor = null; a.vCel = null; a.vMax = null; } J.sw.odstawPrzeszkody(); this.zd('odstawWszystko'); }
}

export class Zawody extends Baza {
  constructor(J, id, {kto = 'kon', sterowanie = 'wodze', tempo} = {}) {
    super(); this.start0(J, kto); this.id = id; const t = this.trasa = trasa(id), start = t.petla ? J.S.zawody.startS[id] ?? -7 : 1.5, Sp = this.sp = t.splajn; this.T = zeSplajnu(Sp); this.bledyTu = {gdzie: -99, ile: 0}; J.ustawPoziom(J.poziom); J.ustawBaze(id === 'jezioro' ? 1.7 : 0); J.jablkoCo = id === 'jezioro' ? 80 : 0; this.start = start; this.okr = t.okrazenia || 1; this.tempoStart = tempo || (t.predkosc[kto] > (kto === 'kon' ? 9 : 12) ? 4 : 3); this.sterowanie = sterowanie; this.tor = 0; this.torB = 0; this.dlugosc = Sp.dl * this.okr; this.ref = refTrasy(t, id, kto, J.S);

    const n = ceil(Sp.dl), R = Array.from({length: n}, (_, s) => Sp.promien(s, 2.5)), w = i => t.petla ? R[(i + n) % n] : R[kl(i, 0, n - 1)]; this.R = R.map((_, i) => min(w(i - 1), w(i), w(i + 1)));

    const rk = J.S[kto].promien + .6; this.luz = Array.from({length: n}, (_, s) => { const q = Sp.w(s), pol = t.szer / 2; for (const b of [0, .4, .8, 1.2, 1.6, 2, 2.4, 2.8]) { if (b > pol + .3) break; for (const z of [-b, b]) if (J.sw.odSciany(q.x - sin(q.kat) * z, q.y + cos(q.kat) * z).d < rk) return max(.8, b - .2); } return pol; });
    this.mapaPrz = przeszkodyTrasy(J.sw, t); this.prz = [...this.mapaPrz.keys()]; this.szereg = [...this.mapaPrz.values()].filter((s, i, L) => i && s - L[i - 1] < 10); this.bram = id === 'slalom' ? bramki(t) : []; this.krop = rozlozKrople(t, J.sw).map(k => ({...k, okr: -1})); this.kropleWszystkie = this.krop.length * this.okr; this.zloteWszystkie = this.krop.filter(k => k.zloto).length * this.okr;
    this.stada = id === 'owce' || id === 'wyprawa' ? stada(J.sw, J.S) : []; J.sw.odstawPrzeszkody(t.dzieli ? null : id); this.zd('odstawWszystko'); this.naStart();
  }
  naStart() {
    const s = this.start, p = this.sp.w(s); this.J.ustaw(p.x, p.y, p.kat, this.kto); this.s = this.trasa.petla ? this.sp.dl + s : s; this.post = s; this.najdalej = s; this.okrazenie = 0; this.zrob = this.plan(0); const a = this.J.a; a.seria = 0; a.vCel = 0; a.tor = q => this.prowadz(q); this.J.liczOminiete = (o, wprzod) => wprzod && this.zrob.some(q => q.o === o && !q.gotowe && abs(q.s - this.post) < 6); 
  }
  plan(o) { return [...this.prz.map(q => ({s: this.mapaPrz.get(q) + o * this.sp.dl, o: q, typ: 'prz'})), ...this.bram.map((q, i) => ({s: q.s + o * this.sp.dl, b: q, i, typ: 'bramka'}))].sort((a, b) => a.s - b.s); }
  
  prowadz(a) {
    const pol = max(.4, this.trasa.szer / 2 - .55), n = this.nast('prz'), blisko = n ? 1 - kl((n.s - this.post - 5) / 9, 0, 1) : 0; let bok; const tory = this.sterowanie === 'tory';
    if (tory) bok = this.torB * this.trasa.szer * this.J.S.tory3.odstep; else bok = kl(this.bok || 0, -pol, pol) * (1 - .75 * blisko); const i = Math.round(this.s + a.v * .3), L = this.luz, m = j => L[this.trasa.petla ? (j % L.length + L.length) % L.length : kl(j, 0, L.length - 1)]; return kierunek(a, this.T, {s: this.s, bok: this.bok || 0}, min(m(i - 1), m(i), m(i + 1), m(i + 2)), tory, bok);
  }
  nast(typ) { for (const q of this.zrob) if ((!typ || q.typ === typ) && !q.gotowe && q.s > this.post - .5) return q; return null; }
  
  bezpieczna(a) { let v = bezpieczna(a, this.T, this.s, this.J.pom) ?? 99; if (this.szereg?.some(s => { const d = s - this.s; return d > -9 && d < 9 + a.v; })) v = min(v, this.S.szereg[this.kto]); if (this.kto === 'motor' && !a.wPow) for (const q of this.zrob) { if (q.typ !== 'prz' || q.gotowe) continue; const d = q.s - this.post; if (d > 24) break; if (d < 0) continue; const kr = max(...[4, 7, 10].map(e => abs(this.T.w(this.s + d + e).kr))); if (kr > .02) v = min(v, sqrt(5 / kr + 9 * max(0, d - 7))); }  return v; }
  krok(dt, we) {
    const J = this.J, a = J.a, T = J.S.tory3; this.hamuje = we.hamuj; if (this.stan === 'odliczanie') { this.odliczaj(dt, we); if (this.stan === 'odliczanie') { J.krok(dt, {...we, skret: 0, gaz: 0, skokNac: false, skok: false}); return; } }
    if (this.sterowanie === 'tory') { if (we.torLewo && this.tor < 1) { this.tor++; this.zd('tor', {tor: this.tor}); } if (we.torPrawo && this.tor > -1) { this.tor--; this.zd('tor', {tor: this.tor}); } this.torB += kl(this.tor - this.torB, -dt / T.przejscie, dt / T.przejscie); we = {...we, skret: 0}; }
    this.sterT = abs(we.skret) > .15 || abs(this.tor) > 0 ? 1.4 : max(0, (this.sterT || 0) - dt); this.wlasnyT = we.skok || we.skokNac || a.wPow && abs(we.pochyl) > .25 ? 1.6 : max(0, this.wlasnyT - dt); if (this.stan === 'meta') { this.tMeta += dt; if (this.tMeta > .5 && a.tempo > 1) { this._zw = (this._zw || 0) - dt; if (this._zw <= 0) { this._zw = .5; a.tempo--; } } } else this.t += dt;
    a.vMax = J.pom.zakret ? this.bezpieczna(a) : null; if (this.pomDo && this.post > this.pomDo) { this.pomDo = 0; J.ustawPoziom(J.poziom); } const n0 = J.zd.length; J.krok(dt, we); const nowe = J.zd.slice(n0);

    const r = this.sp.rzut(a.x, a.y, this.s); let ds = r.s - this.s; if (this.trasa.petla) { if (ds > this.sp.dl / 2) ds -= this.sp.dl; if (ds < -this.sp.dl / 2) ds += this.sp.dl; } this.s = r.s; this.bok = r.bok; this.odTrasy = r.d; this.post += ds; this.najdalej = max(this.najdalej, this.post); for (const s of this.stada) s.krok(dt, [a]);
    if (this.stan !== 'jazda') { this.owceZd(false); return; } this.zapiszSlad(dt);
    for (const e of nowe) this.zdarzenie(e); for (const q of this.zrob) if (!q.gotowe && this.post > q.s + (q.typ === 'prz' ? 3.4 : .3)) { q.gotowe = true; if (q.typ === 'prz') { if (!q.lekcja) { this.licz.ominiete++; this.kara(this.S.karaOminieta, 'ominieta'); } } else this.bramka(q); }
    this.zbierz(a); this.owceZd(true); for (const q of this.zrob) if (q.o?.lezy && this.post > q.s + 24) { q.o.lezy = false; this.zd('odstaw', {o: q.o}); }

    if (this.trasa.petla && this.post >= this.sp.dl * (this.okrazenie + 1)) { this.okrazenie++; if (this.okrazenie < this.okr) { this.zrob = this.zrob.filter(q => !q.gotowe || q.o?.lezy).concat(this.plan(this.okrazenie)); this.zd('okrazenie', {nr: this.okrazenie + 1, z: this.okr, czas: this.t}); } }
    if (this.post >= this.dlugosc - (this.trasa.petla ? 0 : 1.2)) { this.koniec(this.ref); return; }
    this.pilnuj(dt, a);
  }
  zdarzenie(e) {
    const Z = this.J.S.zapal, a = this.J.a; if (e.typ === 'zrzutka' && this.mapaPrz.has(e.o)) { if (this.zrob.some(q => q.o === e.o && q.lekcja && abs(q.s - this.post) < 12)) this.zle(); else { this.licz.zrzutki++; this.kara(this.S.karaZrzutka, 'zrzutka'); } }
    if (e.typ === 'przeszkoda' && this.mapaPrz.has(e.o) && e.wprzod) { const q = this.zrob.find(q => q.o === e.o && !q.gotowe && abs(q.s - this.post) < 12); if (q) { q.gotowe = true; q.czysto = e.czysto; } if (e.czysto && q) { this.dobrze(); this.licz.czyste++; const id = e.jak === 'idealnie', sw = e.jak === 'swietnie'; if (id) this.licz.idealne++; if (id || sw) this.licz.wlasne++; this.punkt(id ? this.S.punktIdealnie : sw ? this.S.punktSwietnie : this.S.punktCzysto, {jak: e.jak === 'sam' ? 'czysto' : e.jak, x: e.o.x, y: e.o.y, z: e.o.g + e.o.wys + .8}); } }
    if (e.typ === 'ladowanie' && this.kto === 'motor' && e.jak) { this.licz.lot += e.czas; if (e.czyste) { this.dobrze(); if (e.jak === 'rowno') this.licz.rowne++; } this.punkt(Math.round(this.S.punktLot * e.czas * (e.czyste ? 2 : 1) / 10) * 10, {jak: e.czyste ? 'czysteLadowanie' : 'lot', czas: e.czas, x: a.x, y: a.y, z: a.z + 2}); }
    if (e.typ === 'naKole') this.punkt(Math.round(e.czas * 3) * 10, {jak: 'naKole', czas: e.czas, x: a.x, y: a.y, z: a.z + 2}); if (['deba', 'uderzenie'].includes(e.typ)) this.zle();
  }
  bramka(q) { const ok = abs(this.bok) < q.b.pol + .25; q.czysto = ok; if (ok) { this.dobrze(); this.punkt(this.S.punktBramka, {jak: 'bramka'}); this.zd('bramka', {i: q.i, ok}); } else { this.licz.bramki++; this.zd('bramka', {i: q.i, ok}); this.kara(this.S.karaBramka, 'bramka'); } }
  zbierz(a) { const L = this.sp.dl; for (let i = 0; i < this.krop.length; i++) { const k = this.krop[i]; if (k.okr === this.okrazenie) continue; let d = k.s - this.s; if (abs(d) > 2.2) continue; const dx = k.x - a.x, dy = k.y - a.y, c = cos(a.kat), s = sin(a.kat), u = dx * c + dy * s, b = -dx * s + dy * c, h = k.z - a.z; if (u > -1.2 && u < 1.5 && abs(b) < (k.zloto ? (this.sterT > 0 && !(a.naBrzegu > .3) ? 1.1 : .35) : .72) && h > -.5 && h < 2.55) { k.okr = this.okrazenie; this.krople++; if (k.zloto) this.zlote++; a.dodajZapal(this.J.S.zapal.kropla * (k.zloto ? 1.6 : 1)); this.punkty += this.S.punktKropla * (k.zloto ? 3 : 1); this.zd('kropla', {i, x: k.x, y: k.y, z: k.z, ile: this.krople, zloto: !!k.zloto}); } } }
  owceZd(gra) { for (const st of this.stada) { const n = st.dotkniete(this.J.a); for (const e of st.zd) this.J.zd.push(e); st.zd.length = 0; if (n && gra) { this.licz.owce += n; for (let i = 0; i < n; i++) this.kara(this.S.karaOwca, 'owca'); } } if (gra) for (const p of this.trasa.przeszkody) if (p.typ === 'stado' && !p['_' + this.id] && this.post > p.s + p.dl / 2 + 2 && !(this._st ||= new Set()).has(p.s)) { this._st.add(p.s); const b = this.licz.owce - (this._ow || 0); this._ow = this.licz.owce; if (!b) { this.dobrze(); this.punkt(this.S.punktOwce, {jak: 'owceCale'}); } } }
  
  pilnuj(dt, a) {
    const S = this.S, poza = this.odTrasy > this.trasa.szer / 2 + S.pozaTrasa; this.tPoza = poza ? (this.tPoza || 0) + dt : 0; this.tStoi = a.tempo > 0 && a.v < .7 && a.deba <= 0 && !this.hamuje ? (this.tStoi || 0) + dt : 0; if (this.tPoza > .4 && !this._poza) { this._poza = true; this.zd('pozaTrasa'); } if (!poza) this._poza = false;
    this.tyl = abs(roznica(a.kat, this.sp.w(this.s).kat)) > 2.2 && a.v > 1 ? (this.tyl || 0) + dt : 0; if (this.tyl > 1 && !this._zle) { this._zle = true; this.zd('zleTam'); } if (!this.tyl) this._zle = false;
    if (!(this.postepNaj > this.post - 2.5)) { this.postepNaj = this.post; this.tMiejsce = 0; } else this.tMiejsce = (a.tempo > 0 || a.deba > 0) && !this.hamuje ? (this.tMiejsce || 0) + dt : 0; if (this.tMiejsce > 12) { this.tMiejsce = 0; return this.wroc(); }
    if (this.tPoza > S.wrocPo || this.odTrasy > S.wrocDaleko || a.blok > S.utknalPo || this.tStoi > 5 || this.tyl > 6) this.wroc();
  }
  wroc() { const J = this.J, q0 = pomocPoBledzie(J, this.bledyTu, this.najdalej), s = max(this.start, q0.s), p = this.sp.w(s), z = J.a.seria, jb = J.a.jablka, tor = J.a.tor; this.pomDo = q0.pomocDo; J.ustaw(p.x, p.y, p.kat, this.kto); const a = J.a; a.tor = tor; a.seria = max(0, z - 1); if (jb != null) a.jablka = jb; a.ruszaj((a.kto === 'motor' ? 9 : 7) * .6); this.najdalej = s; this.post = this.postepNaj = s; this.s = this.trasa.petla ? ((s % this.sp.dl) + this.sp.dl) % this.sp.dl : s; this.tPoza = this.tStoi = this.tyl = 0; this.powroty = (this.powroty || 0) + 1; for (const q of this.zrob) if (!q.gotowe && q.s <= s + 1) q.gotowe = true; this.zd('wrocil', {x: p.x, y: p.y}); }
}


export class Zagon extends Baza {
  constructor(J, {kto = 'kon'} = {}) {
    super(); this.start0(J, kto); this.id = 'zagon'; this.tempoStart = 3; J.bazaV = kto === 'motor' ? 3.8 : 3.9; const O = J.S.owce, b = J.sw.brama, gr = LAKA(); this.brama = b; this.x0 = b.x + b.nx * 33 + b.ny * 9; this.y0 = b.y + b.ny * 33 - b.nx * 9; const wsp = {granica: gr, cel: b, boczne: kto === 'motor' ? .3 : .12};
    let q = null; for (const [w, k] of O.grupa2) { const x = b.x + b.nx * w - b.ny * k, y = b.y + b.ny * w + b.nx * k; if (wWielokacie(x, y, gr) && rzutNaLinie(x, y, gr, true).d > 6 && J.sw.odSciany(x, y).d > 3) { q = [x, y]; break; } } q ||= [this.x0, this.y0];
    this.stada = [new Stado(J.sw, O, {x: this.x0, y: this.y0, r: 5.2, ile: O.ileZagon[0], ziarno: 11, ...wsp}), new Stado(J.sw, O, {x: q[0], y: q[1], r: 4, ile: O.ileZagon[1], ziarno: 17, ...wsp})]; this.ile = O.ileZagon[0] + O.ileZagon[1];
    const kx = this.x0 + b.nx * 14, ky = this.y0 + b.ny * 14; J.sw.odstawPrzeszkody(); J.ustaw(kx, ky, atan2(-b.ny, -b.nx), kto); J.a.vCel = 0; this.post = 0; this.dlugosc = this.ile; this.ref = O.refZagon[kto]; this.kropleWszystkie = this.zloteWszystkie = 0; this.krop = []; this.bram = []; this.sr = {x: this.x0, y: this.y0, d: 14, stado: this.stada[0]};
  }
  
  gdzieOwce() { const a = this.J.a; let n = null; for (const st of this.stada) { let x = 0, y = 0, k = 0; for (const o of st.o) if (!o.wZagrodzie) { x += o.x; y += o.y; k++; } if (!k) continue; x /= k; y /= k; const d = hypot(x - a.x, y - a.y), w = d - (st === this.sr?.stado ? 7 : 0); if (!n || w < n.w) n = {x, y, d, w, ile: k, stado: st}; } return n; }
  
  get cel() { const q = this.sr, a = this.J.a, b = this.brama; if (!q) return null; const l = hypot(q.x - b.x, q.y - b.y) || 1, ux = (q.x - b.x) / l, uy = (q.y - b.y) / l, za = (a.x - q.x) * ux + (a.y - q.y) * uy, bok = abs(-(a.x - q.x) * uy + (a.y - q.y) * ux); if (za > 0 && q.d < 14 && (this.idzie || 0) > .4) return {x: b.x, y: b.y, co: 'brama'}; return za > 1.5 && bok < 5 ? {x: q.x, y: q.y, co: 'owce'} : {x: q.x + ux * 7, y: q.y + uy * 7, co: 'za owce'}; }
  /** tuz przy owcach wierzchowiec sam trzyma ich tempo, takze przy pelnym gazie; na 'doroslym' bez pomocy */
  tempoPrzyOwcach(a) { const O = this.J.S.owce, v = O.vZagon[this.kto]; if (!this.J.pom.zakret) return v; let n = 99; const c = cos(a.kat), s = sin(a.kat); for (const st of this.stada) for (const o of st.o) if (!o.wZagrodzie) { const dx = o.x - a.x, dy = o.y - a.y, u = dx * c + dy * s; if (u > -.5 && abs(-dx * s + dy * c) < 3.5) n = min(n, hypot(dx, dy)); } return min(v, 2.3 + max(0, n - 3.4) * .75); }
  krok(dt, we) {
    const J = this.J, a = J.a, O = J.S.owce; if (this.stan === 'odliczanie') { this.odliczaj(dt, we); if (this.stan === 'odliczanie') { J.krok(dt, {...we, skret: 0, gaz: 0, skokNac: false}); for (const s of this.stada) s.krok(dt, []); return; } } const gra = this.stan === 'jazda'; if (gra) { this.t += dt; this.zapiszSlad(dt); } else { this.tMeta += dt; if (this.tMeta > .5) a.tempo = min(a.tempo, 1); }
    a.vMax = this.tempoPrzyOwcach(a); J.krok(dt, we); if (we.skret || we.gaz) this.tKieruje = (this.tKieruje || 0) + dt; const od = this.tKieruje > 5 ? O.pomocOd[J.poziom] : max(50, O.pomocOd[J.poziom]) , pom = kl((this.t - od) / (O.czasZagon - od), 0, 1);
    for (const st of this.stada) { st.pomoc = pom; st.krok(dt, [a]); const n = st.dotkniete(a); if (n && gra) { this.licz.owce += n; this.kara(this.S.karaOwca * n, 'owca'); } for (const e of st.zd) { J.zd.push(e); if (e.typ === 'wZagrodzie' && gra) { this.dobrze(); this.punkt(this.S.punktCzysto, {jak: 'wZagrodzie', x: e.x, y: e.y, z: J.sw.grunt(e.x, e.y) + 1.4}); } } st.zd.length = 0; }
    this.post = this.stada.reduce((n, st) => n + st.ileWZagrodzie(), 0); if (!gra) return; if (this.post >= this.ile) { this.koniec(this.ref); return; }
    if ((this._k = (this._k || 0) + 1) % 12 === 0 || !this.sr) { const o = this.sr, n = this.sr = this.gdzieOwce(), b = this.brama; if (o && n && o.stado === n.stado && o.ile === n.ile) this.idzie = (this.idzie || 0) * .9 + (hypot(o.x - b.x, o.y - b.y) - hypot(n.x - b.x, n.y - b.y)) / (12 * dt) * .1; else if (o?.stado !== n?.stado) this.idzie = 0; } const q = this.sr, daleko = q && q.d > O.daleko; this.tDal = daleko ? (this.tDal || 0) + dt : 0; if (this.tDal > .8 && !this._dal) { this._dal = true; this.zd('owceDaleko'); } if (!daleko) this._dal = false; if (pom > 0 && !this._pom) { this._pom = true; this.zd('owcePomoc'); }
    this.tStoi = a.tempo > 0 && a.v < .6 && !we.hamuj ? (this.tStoi || 0) + dt : 0; if (this.tDal > O.wrocPo || q?.d > O.daleko * 2 || a.blok > this.S.utknalPo || this.tStoi > 6 || a.plywa) this.wroc();
  }
  wroc() { const J = this.J, q = this.sr || {x: this.x0, y: this.y0}, b = this.brama, u = atan2(q.y - b.y, q.x - b.x), z = J.a.zapal; let m = null; for (const r of [11, 9, 13, 7]) { for (let i = 0; i < 13; i++) { const k = u + (i % 2 ? 1 : -1) * (i + 1 >> 1) * .35, x = q.x + cos(k) * r, y = q.y + sin(k) * r; if (J.sw.odSciany(x, y).d > 1.5 && J.sw.woda(x, y) < -90) { m = {x, y}; break; } } if (m) break; } m ||= {x: this.x0 + b.nx * 14, y: this.y0 + b.ny * 14}; J.ustaw(m.x, m.y, atan2(q.y - m.y, q.x - m.x), this.kto); J.a.ruszaj(2.5); J.a.zapal = z * .5; this.tDal = this.tStoi = 0; this.powroty = (this.powroty || 0) + 1; this.zd('wrocil', {x: m.x, y: m.y}); }
}

export const Hubertus = zrobHubertusa(Baza);
export const stworzZawody = (J, id, o) => id === 'zagon' ? new Zagon(J, o) : id === 'hubertus' ? new Hubertus(J, o) : new Zawody(J, id, o);

export function duch(slad, t) { const f = t * 10, i = floor(f); if (!slad?.length || i >= slad.length - 1) return null; const a = slad[i], b = slad[i + 1], u = f - i, m = k => a[k] + (b[k] - a[k]) * u; return {x: m(0), y: m(1), z: m(2), kat: a[3] + roznica(b[3], a[3]) * u, pochyl: m(4), v: m(5)}; }
