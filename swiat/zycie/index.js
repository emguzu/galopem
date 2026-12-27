 
 
import * as T from '../../lib/three.module.js'; import * as S from '../styl.js'; import {Pula, wczytajWzory} from './pula.js'; import {rig, licz, Poza, mieszaj, ustawCzlowieka, korzenCzlowieka, narzedzie, ustawZwierze, u, kl, gl, mix} from './szkielet.js';
import {POZY, SIEDZACE, WESOLE, RUCHY4, RUCHYP, CIALO4} from './pozy.js'; import {SCENKI} from './scenki.js'; import {przywiaz} from './kotwice.js'; import {M as MAPA} from '../mapa.js';
import {LEKKO} from '../../gra/oszczedny.js'; import {Plakietka} from './plakietka.js';
const OX = 205, OY = 195, WODA = -6.8, {sin, cos, PI, max, min, abs, hypot, atan2, sqrt} = Math, TAU = 2 * PI, RAD = PI / 180, kat0 = a => atan2(sin(a), cos(a)), frac = q => q - Math.floor(q), dog = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), los = n => frac(sin(n * 91.73 + 4.1) * 43758.5453);
export const PORY = {podworze_poranek: 'rano', park_jesien: 'dzien', jezioro_dzien: 'dzien', ogrod_mgla: 'rano', osada_swit: 'swit', ognisko_noc: 'noc', motocross_zachod: 'wieczor'};
export const LIMIT = LEKKO ? {figury: 4, tr: 4200, aktywne: 12} : {figury: 14, tr: 14500, aktywne: 42}, ODL = {lod0: 7.5, lod1: 27, tusz: 22, cien: 24, znika: 100};
 
export const DZWIEKI = {chlup: ['chlup', 1], plusk: ['chlup', .35], kaczka: ['kaczka', 1], ges: ['ges', 1], skrzyp: ['skrzyp', .4], kropla: ['kropla', .7], swist: ['swist', .5], szelest: ['skrzydla', .35], kura: ['skrzydla', .5], koza: ['owca', .8], trzask_drzewa: ['uderzenie', 1], bocian: ['bocian', .7], dzieciol: ['dzieciol', .8], sowa: ['sowa', .7], pies: ['zy_pies', 1], hej: ['zy_hej', .6], radosc: ['zy_radosc', .8], chrupanie: ['zy_chrupanie', .7], miotla: ['zy_miotla', .5], pazurki: ['zy_pazurki', .5], para: ['zy_para', .4]};
 
const GLOSY = {klekot: ['bocian', 7, .5, 60], kuje: ['dzieciol', 3.4, .05, 35], hustaGlowa: ['sowa', 6, .1, 30], zamiata: ['miotla', 2.417, .4, 14], paw: ['szelest', 22, 6, 20], cieszy: ['radosc', 19, .4, 18]};
const roz = {jaskolka: .5, wiewiorka: .45, dzieciol: .45, kuna: .55, kura: .6, kaczka: .65, kaczka_pani: .65, kot: .6, bobr: .8, wydra: .7, pszczoly: .35, wrobel: .5, para: .9, puszczyk: .55, bocian_lot: 1.6, kania: 1.7, sarna: 1.15, koziol: 1.15, zeremie: 1.3, drzewo: 1.6, lodz: 1.5, paw: 1.1}, LATA = new Set(['jaskolka', 'kania', 'bocian_lot']), PLASKIE = 1.6;  
const mK = new T.Matrix4(), mT = new T.Matrix4(), mR = new T.Matrix4(), v3 = new T.Vector3(), v4 = new T.Vector3(), P0 = new Poza(), KUL = new T.Sphere(), FR = new T.Frustum(), mPV = new T.Matrix4(), KOL = new Map(), barwy = o => { const k = JSON.stringify(o || 0); if (!KOL.has(k)) { const w = {}; for (const n in o || {}) { const c = new T.Color(o[n]); w[n] = [c.r, c.g, c.b]; } KOL.set(k, w); } return KOL.get(k); };

 
class Aktor {
  constructor(Z, sc, d, nr) {
    this.Z = Z; this.sc = sc; this.d = d; const o = d.osoba && Z.plan.osoby[d.osoba]; if (d.osoba && !o) throw new Error('zycie: brak osoby ' + d.osoba); this.rodz = o ? 'c' : d.gat ? 'z' : 'r'; this.nazwa = o ? o.cialo : d.gat || d.co; this.imie = o?.imie || null; this.kwestie = o?.kwestie || null; this.kwestieW = o?.kwestie_wnetrze || null; this.kol = o ? barwy({...Z.plan.barwy[o.cialo], ...o.kolory}) : null; this.R = rig(Z.wz.W[this.nazwa] || (() => { throw new Error('zycie: brak wzoru ' + this.nazwa); })());
    this.gat = d.gat; this.id = d.id; this.l = d.l ?? los(nr * 7.3 + sc.nr * 31.7); this.x = this.x0 = d.x; this.y = this.y0 = d.y; this.kat = this.kat0 = (d.kat || 0) * RAD; this.sk = d.sk || 1; this.t = this.l * 40; this.v = 0; this.F = this.l; this.robi = d.robi || (LATA.has(d.gat) ? 'leci' : 'stoi'); this.narz = d.narz || null; this.krok = 0; this.tk = 0; this.ox = this.oy = 0; this.wid = true; this.e = null; this.rek = null; this.ost = new Poza(); this.mieszT = 1; this.stara = new Float32Array(64); this.poza = null; this.pomach = 0; this.minaT = 0; this.mina = 0; this.mrug = 1 + this.l * 4; this.strach = 0; this.dys = 1e3; this.lod = 2; this.dz = 0; this.poch = 0; this.sch = 0; this.ruszyl = false; this.a = {}; this.dl = 0; this.ustal();
    this.rad = (this.rodz === 'c' ? 1.1 : this.rodz === 'z' ? .8 : 1.4) * this.sk * (roz[this.nazwa] > 1 ? 2.2 : 1); this.zasieg = ODL.znika * (roz[this.nazwa] || (this.rodz === 'c' ? 1 : .8)) * (d.sk > 1 ? d.sk : 1);
  }
  ustal() { this.z = this.wysokosc(this.x, this.y); }
  wysokosc(x, y) { const z = this.d.z; return z === 'woda' ? WODA : typeof z === 'number' ? z : z === 'szukaj' ? this.Z.poklad(x, y) : this.Z.wys(x, y) + (this.d.nad || 0); }
  zmien(robi, narz = null) { if (robi === this.robi && narz === this.narz) return; this.robi = robi; this.narz = narz; }
   
  idz(x, y, v, dt, blisko = .15) { const dx = x - this.x, dy = y - this.y, l = hypot(dx, dy); if (l < blisko) { this.v = 0; return true; } const k = atan2(dy, dx), r = kat0(k - this.kat); this.kat += kl(r, -dt * (this.rodz === 'c' ? 5 : 7), dt * (this.rodz === 'c' ? 5 : 7)); const w = v * max(.15, cos(r)), s = min(l, w * dt); this.v = dog(this.v, w, 8, dt); this.x += cos(k) * s; this.y += sin(k) * s; this.ruszyl = true; return false; }
  obroc(k, dt, sz = 4) { const r = kat0(k - this.kat); this.kat += kl(r, -dt * sz, dt * sz); return abs(r) < .05; }
}

export async function stworzZycie({wysokosc, plan, opcje = {}} = {}) {
   
  const flaga = (plik, n) => import(plik).then(m => !!m[n]).catch(() => false); const daneSa = opcje.sa; opcje.sa ||= (await Promise.all([['../budynki/silosy.js', 'BEZ_BOCIANOW', 'silosy_bez_bocianow'], ['../budynki/poludnie.js', 'BEZ_HUSTAWKI', 'hustawka']].map(async ([f, n, k]) => await flaga(f, n) && k))).filter(Boolean); if (!daneSa && !opcje.maszyny) opcje.sa.push('maszyny_bez_ludzi');  
  const [wz, pl] = await Promise.all([wczytajWzory(), plan || fetch(new URL('zycie.json', import.meta.url)).then(o => o.json())]); if (!plan) try { const {posadzDzieci} = await import('./dzieci_schody.js'); await posadzDzieci(pl, wz, LEKKO ? LIMIT.figury : 99); } catch (e) { console.warn('dzieci na schodach', e); } return new Zycie(wz, przywiaz(pl, MAPA.drzewa), wysokosc, opcje);
}
export class Zycie {
  constructor(wz, plan, wys, opcje) {
    this.wz = wz; this.plan = plan; this.wys = wys; this.opcje = opcje; this.grupa = new T.Group(); this.grupa.name = 'zycie'; this.grupa.userData.styl = false; this.pula = new Pula(wz); this.grupa.add(this.pula.s); this.t = 0; this.licz = 0; this.skala = 1; this.pora = 'rano'; this.poraStala = null; this.wezwania = []; this.cichoB = false; this.ukryte = new Set(); this.bezScen = new Set(); this.zajete = []; this.zywe = []; this.lampy = []; this.kotwice = new Map(); this.ruchome = []; this.zas = 1; this.swobodnie = 1.5;
    this.gracz = {x: 1e6, y: 0, z: 0, v: 0, kat: 0, tryb: 'kon'}; this.sceny = plan.sceny.filter(s => !s.wylaczona && (!s.wymaga || this._jest(s.wymaga))).map((s, nr) => ({d: s, nr, id: s.id, A: null, t: 0, m: {}, s: s.srodek, r: (s.wnetrze ? s.r : max(s.r || 75, (s.kto || []).some(k => k.osoba && plan.osoby?.[k.osoba]?.imie) ? 110 : 0)) || 75, wznow: 0, imienna: (s.kto || []).some(k => k.osoba && plan.osoby?.[k.osoba]?.imie)}))  ; for (const s of this.sceny) for (const [x, y, z, kolor, pr, moc] of s.d.lampy || []) this.lampy.push({p: new T.Vector3(x - OX, wys(x, y) + z, OY - y), kolor, r: pr, moc}); this.akt = []; this.stan = {figury: 0, tr: 0, aktywne: 0};
  }
   
  _jest(w) { return w.startsWith('zbior:') ? (this.opcje.zbiory || []).includes(w.slice(6)) : (this.opcje.sa || []).includes(w); }
  poklad(x, y) { return this.opcje.poklad?.(x, y) ?? this.wys(x, y); }
  naZdarzenie(f) { this.wezwania.push(f); return () => { this.wezwania = this.wezwania.filter(q => q !== f); }; }
   
  zdarzenie(co, a, dzwiek, sila = .6) { const e = {co, dzwiek, x: a.x, y: a.y, z: a.z, sila, kto: a.id || a.nazwa, scena: a.sc?.id}; for (const f of this.wezwania) try { f(e); } catch (b) { console.error(b); } }
  ustawPore(p) { this.poraStala = p; } ustawJakosc(k) { this.skala = k; }
   
  ustawZasieg(m = 1e4) { this.zasiegM = m; }
   
  cisza(b) { this.cichoB = b; }
   
  ukryj(lista = [], sceny = [], miejsca = []) { const kl = JSON.stringify([lista, sceny, miejsca]); if (kl === this.ukryteKl) return; this.ukryteKl = kl; this.ukryte = new Set(lista); this.bezScen = new Set(sceny); this.zajete = miejsca; for (const s of [...this.akt]) { if (this._zabrana(s)) { this._konczScene(s); continue; } for (const a of s.A) if (this.ukryte.has(a.d.osoba) && (!a.obiekt || a.kierowca)) this._zdejmij(a); } }
   
  wnetrze(b) { b = !!b; if (b === !!this.wnetrzeOn) return; this.wnetrzeOn = b; for (const s of [...this.akt]) if (this._zabrana(s)) this._konczScene(s); for (const s of this.sceny) if (!s.A) s.wznow = 0; }
  _zabrana(s) { if (this.impreza) {   if (s === this.impreza) return !!this.wnetrzeOn; if (!s.obiekt && (s.d.kto || []).some(k => k.osoba && (this.kolidujeZ.has(k.osoba) || hypot(s.s[0] - this.impreza.s[0], s.s[1] - this.impreza.s[1]) < 40)) || s.id === 'gesi_i_pies') return true; } const w = !!s.d.wnetrze !== !!this.wnetrzeOn; return s.obiekt ? w : w || this.bezScen.has(s.id) || this.zajete.some(m => hypot(m.x - s.s[0], m.y - s.s[1]) < (m.r || 8)); }  
   
   
  opowiesc(op, gra) { const L = [], M = []; if (gra?.kto) { L.push('dz_' + gra.kto); if (gra.kto === 'gutek') L.push('gutek'); if (gra.kto === 'witek') L.push('maluch'); if (gra.wzrost === 'maluch') L.push('dz_mania'); } if (!this.impreza && this.plan.sceny.at(-1)?.najwyzej < 99) { const Q = this.plan.sceny.at(-1); let n = 0; for (const k of Q.kto) if (!L.includes(k.osoba) && ++n > Q.najwyzej) L.push(k.osoba); } if (!op?.wl) return this.ukryj(L.sort()); for (const a of op.akt?.values?.() || []) { if (a.osoba) L.push(a.osoba);   if (a.kto === 'gutek') L.push('gutek', gra?.kto === 'gutek' ? 'dz_mania' : 'dz_gutek'); if (a.kto === 'witek') L.push('maluch', gra?.kto === 'witek' ? 'dz_jurek' : 'dz_witek'); if (a.x != null && a.poza !== 'jedzie' && !a.osoba) M.push({x: Math.round(a.x), y: Math.round(a.y), r: 9}); } this.ukryj(L.sort(), ['paw_na_kominie'], M); }
   
  wepnij(sw) { if (sw.zZyciem) return; sw.zZyciem = true; const st = sw.odSciany; sw.odSciany = (x, y, wys) => { const n = st(x, y, wys); if (wys === undefined || wys > 1.4 || !this.grupa.visible) return n; let w = n; for (const o of this.zywe) { const dx = x - o.x, dy = y - o.y, l = hypot(dx, dy) || 1e-6, d = l - o.r; if (d < w.d && d < 1.2) w = {d, nx: dx / l, ny: dy / l, co: 'zycie'}; } return w; }; }
   
  posadz(obiekt, {osoba = 'traktorzysta', robi = 'kieruje', sie = 0, x, y, kierowca = false} = {}) { const w = new T.Vector3(); obiekt.getWorldPosition(w); const sc = {d: {pory: null, stala: true}, nr: 900 + this.ruchome.length, id: 'kierowca_' + this.ruchome.length, A: [], t: 0, m: {}, s: [w.x + OX, OY - w.z], r: 80, obiekt, wznow: 0}; const a = new Aktor(this, sc, {osoba, robi, sie, x: sc.s[0], y: sc.s[1], z: w.y}, 1); a.obiekt = obiekt; a.d.stoi = true; sc.stworzone = [a]; sc.A = null; if (kierowca) { a.kierowca = sc.kierowca = osoba; (this.kierowcy ||= []).push(sc); }   this.sceny.push(sc); this.ruchome.push(sc); return () => { this._konczScene(sc); this.sceny = this.sceny.filter(q => q !== sc); this.kierowcy = (this.kierowcy || []).filter(q => q !== sc); }; }
   
  _kierowcaZajal(s) { if (!this.kierowcy?.length || s.obiekt || s === this.impreza) return false; const g = this.gracz; for (const k of s.d.kto || []) if (k.osoba) for (const q of this.kierowcy) if (q.kierowca === k.osoba) { q.obiekt.getWorldPosition(v3); if (hypot(v3.x + OX - g.x, OY - v3.z - g.y) < q.r) return true; } return false; }
   
  kolizje() { const o = []; for (const s of this.plan.sceny) if (!s.wylaczona && (!s.wymaga || this._jest(s.wymaga))) for (const r of s.rzeczy || []) if (r.kol) o.push({x: r.kolXY?.[0] ?? r.x, y: r.kolXY?.[1] ?? r.y, r: r.kol, co: 'zycie_' + r.co}); return o; }

   
  cienie() { const L = [this.pula.s]; if (this.pula.druga) L.push(this.pula.druga.s); for (const s of this.akt) if (s.drzewo?.m) L.push(s.drzewo.m); return L; }
  _poraPasuje(s) { return !s.d.pory || s.d.pory.includes(this.pora); }
   
  _wariant(s) { const g = s.d.grupa; if (!g) return s.d.szansa === undefined || los(s.nr * 3.1 + Math.floor(this.t0 / 420)) < s.d.szansa; const L = this.sceny.filter(q => q.d.grupa === g && this._poraPasuje(q)); return L.length && L[(Math.floor((this.t0 || 0) / (this.plan.zmiana_co || 150)) + L[0].nr) % L.length] === s; }
  _otworz(s) { let n = 0; s.otw = true; s.A = s.stworzone || []; if (!s.stworzone) { for (const r of s.d.rzeczy || []) s.A.push(new Aktor(this, s, r, n++)); for (const k of s.d.kto || []) { const ile = k.n || 1; for (let i = 0; i < ile; i++) { const a = new Aktor(this, s, ile > 1 && k.bladzi ? {...k, x: k.x + cos(i * 2.4) * k.bladzi * .6 * sqrt((i + .5) / ile), y: k.y + sin(i * 2.4) * k.bladzi * .6 * sqrt((i + .5) / ile), kat: i * 137, sk: (k.sk || 1) * (.94 + .12 * los(i + 5))} : k, n++); a.nr = i; s.A.push(a); } } } s.t = 0; s.m = {}; s.schodzi = false; s.A = s.A.filter(a => this._gra(a)); s.skrypt = s.d.skrypt ? SCENKI[s.d.skrypt]?.(s, this) : null; this.akt.push(s); }
  _zdejmij(a) { if (a.e) { this.pula.usun(a.e); a.e = null; } if (a.rek) { this.pula.usun(a.rek.e); a.rek = null; } }
   
  _zwolnij() { const L = []; for (const s of this.akt) for (const a of s.A) if (a.e && !a.pokaz) L.push(a); L.sort((a, b) => b.d3 - a.d3); for (const a of L.slice(0, 4)) this._zdejmij(a); return L.length; }
  _konczScene(s) { if (!s.A) return; s.koniec?.(); s.koniec = null; s.schodzi = s.poWejsciu = false; for (const a of s.A) this._zdejmij(a); s.A = null; s.skrypt = null; this.akt = this.akt.filter(q => q !== s); s.wznow = this.t + 4; }
  _widoczny(a, zap = 0) { KUL.center.set(a.x - OX, a.z + a.dz + .8 * a.sk, OY - a.y); KUL.radius = a.rad + zap; return FR.intersectsSphere(KUL); }

  _gra(a) { return !a.d.pory || a.d.pory.includes(this.pora); }
   
  _doDomu(a) { const D = this.plan.domy?.[a.d.dom || a.sc.d.dom], g = this.gracz; if (a.rodz === 'c' && D) return D; const k = atan2(a.y - g.y, a.x - g.x) + (a.l - .5); return [[a.x + cos(k) * 26, a.y + sin(k) * 26]]; }
   
  _rozejscie(s) { s.schodzi = true; s.skrypt = null; for (const a of s.A) this._odejdz(a); }
  _odejdz(a) { if (a.wyj || a.rodz === 'r' || a.d.lot) return; a.wyj = {P: this._doDomu(a), i: 0, t: -a.l * 1.6, tam: true}; a.wej = null; if (a.ox || a.oy) { a.x += a.ox; a.y += a.oy; a.ox = a.oy = 0; } a.pomach = a.rodz === 'c' ? 1.4 : 0; }
   
  _przyjdz(a) { const D = this.plan.domy?.[a.d.dom || a.sc.d.dom]; if (!D || a.rodz !== 'c') return; const P = [...D].reverse(); [a.x, a.y] = P[0]; a.z = P[0][2] ?? this.wys(a.x, a.y); a.wyj = {P: [...P.slice(1), [a.x0, a.y0, typeof a.d.z === 'number' ? a.d.z : undefined]], i: 0, t: -a.nrS * 1.1, tam: false}; }
  _wedruje(a, dt) {
    const w = a.wyj; w.t += dt; if (w.t < 0) { a.v = 0; a.zmien(a.rodz === 'c' ? 'stoi' : a.d.z === 'woda' ? 'plywa' : 'stoi'); return; } const c = w.P[w.i], male = a.R.w.sk < 1.1; a.rodz === 'c' ? a.zmien('idzie') : a.robi = a.d.z === 'woda' ? (a.R.w.rodz === 'p' ? 'plywa' : 'plynie') : 'idzie';
    if (c[2] !== undefined) { a.recznyZ = true; a.z = dog(a.z, c[2], 5, dt); } else a.recznyZ = false; if (a.idz(c[0], c[1], a.rodz === 'c' ? (male ? 2.3 : 1.5) : 1.1, dt, .25)) w.i++;
    if (w.i >= w.P.length) { if (w.tam) { a.wid = false; a.wyszedl = true; } else { a.wyj = null; a.recznyZ = false; a.v = 0; a.robi = a.d.robi || 'stoi'; a.narz = a.d.narz || null; } }
    else if (w.tam && w.t > 3 && a.d3 > 14 && (!a.pokaz || a.d3 > 62)) { a.wid = false; a.wyszedl = true; }
  }

   
  _rezyser() {
    const g = this.gracz, w = this.poraStala || (S.paletaTeraz && PORY[S.paletaTeraz()]) || null; if (w !== this.poraCz) { this.poraCz = w; this.poraT = this.t; } if (w && (!this.byla || this.t - this.poraT > 2.2)) { this.pora = w; this.byla = true; }
    let n = 0; const zajeci = new Map(); for (const s of [...this.akt]) {
      if (s.obiekt) { s.obiekt.getWorldPosition(v3); s.s = [v3.x + OX, OY - v3.z]; } const d = hypot(s.s[0] - g.x, s.s[1] - g.y); if (d > s.r + 14 || this._zabrana(s)) { this._konczScene(s); continue; } if (!s.obiekt && this._kierowcaZajal(s) && !s.A.some(a => a.e?.wid && this._widoczny(a, 1.5))) { this._konczScene(s); s.wznow = this.t + 2; continue; } if (s.schodzi) { if (s.A.every(a => a.wyszedl || a.rodz === 'r')) { const wraca = this._poraPasuje(s), rzeczy = s.A.some(a => a.rodz === 'r' && a.e?.wid && this._widoczny(a, .5)); if (wraca || !rzeczy) { this._konczScene(s); s.wznow = wraca ? this.t - 1 : this.t + 12; } } continue; }  
      const pasuje = this._poraPasuje(s); if (!(pasuje && (s.d.szansa !== undefined || this._wariant(s)))) { const widac = d <= 62 && s.A.some(a => a.e && a.e.wid && this._widoczny(a, 1) && a.dys < 70); if (!widac) { this._konczScene(s); continue; } if (!pasuje) { this._rozejscie(s); continue; } }
      for (const a of [...s.A]) { if (a.czeka && !this._widoczny(a, 1)) { a.czeka = false; a.wid = true; } if (a.wyszedl) { this._zdejmij(a); s.A.splice(s.A.indexOf(a), 1); } else if (!this._gra(a) && !a.wyj) { if (a.pokaz && a.d3 < 70) this._odejdz(a); else { this._zdejmij(a); s.A.splice(s.A.indexOf(a), 1); } } } n += s.A.filter(a => a.rodz !== 'r').length; const ma = (s.d.kto || []).filter(k => !k.pory || k.pory.includes(this.pora)).reduce((q, k) => q + (k.n || 1), 0); if (!s.obiekt && s.A.filter(a => a.rodz !== 'r').length < ma && !s.A.some(a => a.e?.wid && this._widoczny(a, 1))) { this._konczScene(s); s.wznow = this.t; }  
    }
    for (const s of this.akt) for (const a of s.A) if (a.d.osoba) zajeci.set(a.d.osoba, [a.x, a.y]);
    const K = this.sceny.filter(s => !s.A && s.wznow < this.t && this._poraPasuje(s) && !this._zabrana(s)).map(s => { if (s.obiekt) { s.obiekt.getWorldPosition(v3); s.s = [v3.x + OX, OY - v3.z]; } return [s, hypot(s.s[0] - g.x, s.s[1] - g.y)]; }).filter(([s, d]) => d < s.r).sort((a, b) => a[1] - b[1]);
    for (const [s, d] of K) {
      if (this._kierowcaZajal(s) || s.kierowca && zajeci.has(s.kierowca)) continue;  
      const ile = s.stworzone ? 1 : min(s.d.najwyzej ?? 99, (s.d.kto || []).reduce((q, k) => q + (k.n || 1), 0)); if (s !== this.impreza && n + ile > LIMIT.aktywne + ((s.d.kto || []).some(k => k.osoba && this.plan.osoby?.[k.osoba]?.imie) ? 8 : 0) || !this._wariant(s) || s.d.grupa && this.akt.some(q => q.d.grupa === s.d.grupa)) continue; if (!s.stworzone && (s.d.kto || []).some(k => k.osoba && zajeci.has(k.osoba) && hypot(zajeci.get(k.osoba)[0] - s.s[0], zajeci.get(k.osoba)[1] - s.s[1]) < 130)) continue;  
      let zDomu = false; if (d < 48 && this.t > this.swobodnie + (s.imienna ? 2.5 : 0) && !this.wnetrzeOn && !s.wymus && !(s.imienna && !s.otw)) { KUL.center.set(s.s[0] - OX, this.wys(...s.s) + 1, OY - s.s[1]); KUL.radius = s.d.rs || 5; if (FR.intersectsSphere(KUL)) { if (!s.d.dom) continue; zDomu = true; } }
      this._otworz(s); if (zDomu && s.d.skrypt) { s.skrypt = null; s.poWejsciu = true; for (const a of s.A) if (a.rodz === 'r' && a.id && a.nazwa !== 'siodelko') a.wid = false; } s.A.forEach((a, i) => { a.nrS = i; if (a.d.osoba) zajeci.set(a.d.osoba, [a.x, a.y]); if (zDomu) a.rodz === 'c' ? this._przyjdz(a) : a.rodz === 'z' && (a.wid = false, a.czeka = true); }); n += ile;
    }
  }

   
  _plan(a, dt) { const L = a.d.plan; if (!L) return; const k = L[a.krok % L.length]; a.tk += dt; if (k.do) { if (k.robi) a.zmien(k.robi, k.narz || null); else a.zmien('idzie', k.narz || null); if (a.idz(k.do[0], k.do[1], k.v || 1.1, dt, k.blisko || .15)) dalej(); } else { if (k.kat !== undefined) a.obroc(k.kat * RAD, dt); a.v = dog(a.v, 0, 8, dt); a.zmien(k.robi || 'stoi', k.narz || null); if (k.sie !== undefined) a.sieT = k.sie; if (a.tk > (k.s || 4)) dalej(); } function dalej() { a.krok++; a.tk = 0; if (!k.plynnie) a.v = 0;   } }
   
  _bladzi(a, dt) { const d = a.d, m = a.m ||= {t: a.l * 5, cel: null, i: Math.floor(a.l * 50), n: 0}; if ((m.t -= dt) > 0 && !m.cel) { a.v = dog(a.v, 0, 6, dt); return; } if (!m.cel) { m.i++; const q = los(m.i * 1.7 + a.l * 9) * TAU, r = sqrt(los(m.i * 2.9 + a.l * 4)) * d.bladzi; m.cel = [d.x + cos(q) * r, d.y + sin(q) * r]; m.n = 0; } m.n += dt; a.robi = d.z === 'woda' ? (a.R.w.rodz === 'p' ? 'plywa' : 'plynie') : 'idzie'; if (a.idz(...m.cel, d.v || a.R.ya * 1.6 + .15, dt, .2) || m.n > 14) { m.cel = null; const R = d.robi2 || ['stoi']; a.robi = R[Math.floor(los(m.i * 5.3 + a.l) * R.length)]; m.t = 2.5 + los(m.i * 3.7) * 6; a.v = 0; } }
  _lot(a, dt) { const L = a.d.lot, v = L.v || 7, w = v / L.r, q = this.t * w + a.nr * 2.1 + a.l * 6, e = L.e ?? .6, ax = q => L.r * (cos(q) + .3 * cos(q * 2.3 + a.l * 9)), ay = q => L.r * e * (sin(q) + .35 * sin(q * 1.7 + a.l * 5)), x = L.x + ax(q), y = L.y + ay(q), x2 = L.x + ax(q + .04), y2 = L.y + ay(q + .04), k = atan2(y2 - y, x2 - x), z = (a.zL ??= L.zAbs ?? this.wys(L.x, L.y) + L.z) + sin(q * 1.9 + a.l * 7) * (L.dz ?? L.z * .25); a.przech = dog(a.przech || 0, kl(-kat0(k - a.kat) / max(dt, .004) * .25, -.9, .9), 4, dt); a.poch = kl((z - a.z) / max(.004, v * dt), -.5, .5) * .8; a.kat = k; a.x = x; a.y = y; a.z = z; a.a.szyb = L.szyb ?? (sin(q * 3.1 + a.l * 20) > .1 ? 1 : 0); a.a.czest = L.czest || 5.5; }
   
  _reakcje(a, dt) {
    const g = this.gracz, dx = a.x + a.ox - g.x, dy = a.y + a.oy - g.y, d = a.dys = hypot(dx, dy), d2 = a.d; if (a.rodz === 'r' || LATA.has(a.gat)) return;
    if (a.rodz === 'c') {
      const siedzi = !a.wyj && (SIEDZACE.has(a.robi) || d2.stoi), nad = abs(a.z - g.z) > 2.5;  
       
      const vx = cos(g.kat) * g.v, vy = sin(g.kat) * g.v, zbl = max(0, (dx * vx + dy * vy) / max(.1, g.v)), bok = dx * -sin(g.kat) + dy * cos(g.kat), tor = abs(g.v) > .5 && zbl > 0 && zbl < 2.2 + g.v * 1.15 && abs(bok) < 1.7; let cx = 0, cy = 0; if (!siedzi && !nad && (tor || d < 2.1)) { const s = bok >= 0 ? 1 : -1, il = tor ? 2.1 - abs(bok) : 0, r = max(0, 2.1 - d); cx = a.ox + -sin(g.kat) * s * il + dx / (d || 1) * r; cy = a.oy + cos(g.kat) * s * il + dy / (d || 1) * r; const l = hypot(cx, cy); if (l > 3.2) { cx *= 3.2 / l; cy *= 3.2 / l; } a.odstep = 1.6; if (!a.ustepuje) { a.ustepuje = true; a.minaT = 1.4; a.mina = 3; this.zdarzenie('ustepuje', a, 'hej', .4); } } else if ((a.odstep = (a.odstep || 0) - dt) > 0) { cx = a.ox; cy = a.oy; }
      const ux = cx - a.ox, uy = cy - a.oy, ul = hypot(ux, uy), krok = min(ul, (a.ustepuje && a.odstep > 0 ? 4.6 : 1.1) * dt); if (ul > .02) { a.ox += ux / ul * krok; a.oy += uy / ul * krok; a.odV = krok / max(dt, .001); } else a.odV = 0; if (a.ustepuje && !(a.odstep > 0) && hypot(a.ox, a.oy) < .05) a.ustepuje = false;
      if (!a.obiekt && a.wid && d < 14 && abs(a.z - g.z) < PLASKIE && !this.ukryte.has(d2.osoba)) this.zywe.push({x: siedzi && d2.kolXY ? d2.kolXY[0] : a.x + a.ox, y: siedzi && d2.kolXY ? d2.kolXY[1] : a.y + a.oy, r: siedzi && d2.rk || (siedzi ? .75 : .4)});
       
      if ((a.cisz = (a.cisz || 0) - dt) < 0 && d < 17 && d > (this.wnetrzeOn ? 1.2 : 3) && d2.wita !== false && !this.cichoB && !['drzemie', 'leci', 'plynie', 'ciagnie', 'naprawia'].includes(a.robi) && this.powital + .7 < this.t) { a.pomach = 2.1 + a.l; a.cisz = 45 + a.l * 25; a.mina = 2; a.minaT = 3.5; this.powital = this.t; this.zdarzenie('wita', a, 'hej', .5); }
    } else { this._uskok(a, dt); if (d2.plochosc && !a.wyj) {  
      const m = a.u ||= {t: 0}, dom = a.noc && d2.noca?.robi || d2.robi || 'stoi'; if (d < d2.plochosc + abs(g.v) * .9 && m.t <= 0 && abs(g.v) > .4 && abs(a.z - g.z) < 3) { m.t = 2 + a.l; { const s = g.v < 0 ? -1 : 1, c = cos(g.kat) * s, q = sin(g.kat) * s, zb = dx * c + dy * q, bo = -dx * q + dy * c; m.k = zb > 0 && abs(bo) < 2.6 ? atan2(q, c) + (bo >= 0 ? 1.25 : -1.25) : atan2(dy, dx) + (a.l - .5) * .9; m.v = min(6, abs(g.v) * .6 + 1.2); } a.m && (a.m.cel = null); this.zdarzenie('sploszony', a, {kura: 'kura', ges: 'ges', kaczka: 'kaczka', kaczka_pani: 'kaczka', pies: 'pies'}[a.gat] || 'szelest', .5); }
      if (m.t > 0) { m.t -= dt; a.robi = a.R.w.rodz === 'p' && d2.z === 'woda' ? 'plywa' : a.gat === 'ges' && m.t > 1.2 ? 'idzie' : 'idzie'; const od = hypot(a.x - a.x0, a.y - a.y0), daleko = d2.ucieka || 9; if (od < daleko) a.idz(a.x + cos(m.k) * 3, a.y + sin(m.k) * 3, max(m.v, d2.vu || a.R.ya * 5 + 1), dt); else m.t = 0; m.byl = 5; a.a.strach = 1; return true; } a.a.strach = 0;
      if (m.byl > 0) { m.byl -= dt; a.v = 0; if (a.rodz === 'z') a.robi = d2.z === 'woda' ? 'plywa' : 'stoi'; if (d < d2.plochosc * 1.6) m.byl = 3; return true; } if (!d2.bladzi && !d2.plan && hypot(a.x - a.x0, a.y - a.y0) > .3) { a.robi = d2.z === 'woda' ? 'plywa' : 'idzie'; if (a.idz(a.x0, a.y0, d2.v || a.R.ya * 1.6, dt)) { a.robi = dom; } else return true; } else if (!d2.bladzi && !d2.plan && a.robi !== dom) { a.robi = dom; } if (!d2.bladzi && !d2.plan) a.obroc(a.kat0, dt, 2);
    } } return false; }
   
  _uskok(a, dt) {
    const g = this.gracz, v = abs(g.v), dx = a.x + a.ox - g.x, dy = a.y + a.oy - g.y, d = hypot(dx, dy), P = 1.35 + a.sk * .15; a.odV = 0; if (a.d.z === 'woda' && !a.d.uskok || abs(a.z + a.dz - g.z) > PLASKIE || a.d.stoi) { a.strona = 0; return; }
    const zw = g.v < 0 ? -1 : 1, c = cos(g.kat) * zw, s = sin(g.kat) * zw, zbl = dx * c + dy * s, bok = -dx * s + dy * c; let ux = 0, uy = 0, sz = 0;
    if (v > .5 && zbl > -.7 && zbl < 1.2 + v * 1.1 && abs(bok) < P) { a.strona ||= bok >= 0 ? 1 : -1; const il = P + .1 - bok * a.strona, cz = max(.07, (zbl - .8) / v); ux = -s * a.strona; uy = c * a.strona; sz = min(10, max(1.6, il / cz * 1.25)); } else if (d < P && d > 1e-4) { ux = dx / d; uy = dy / d; sz = 3.2; } else { if (d > 4 || v < .3) a.strona = 0; const l = hypot(a.ox, a.oy); if (l > .02 && d > 4.5) { ux = -a.ox / l; uy = -a.oy / l; sz = min(1, l / dt); } }
    if (!sz) return; a.ox += ux * sz * dt; a.oy += uy * sz * dt; a.odV = sz; a.odK = atan2(uy, ux); if (sz > 1.5 && !a.odb) { a.odb = 1; this.zdarzenie('uskok', a, {kot: 'pazurki', kura: 'kura', ges: 'ges', koza: 'koza', pies: 'pies'}[a.gat] || 'szelest', .4); } if (sz <= 1) a.odb = 0; }

  _rysujCzlowieka(a, dt) {
    const R = a.R, s = R.w.sk * a.sk, P = P0.zeruj(R.hb), A = a.a; A.hb = R.hb; A.sk = s; A.l = a.l; A.sie = ((a.sieT ?? a.d.sie) || 0) / s; let robi = a.robi; if (a.ustepuje && a.odV > .4 && a.narz !== 'rower') robi = a.odstep > .9 ? 'ustepuje' : 'idzie'; A.v = robi === 'idzie' && a.odV > .4 ? max(1, a.odV) : a.v; a.F = frac(a.F + dt * (.75 + .45 * A.v) * (A.v > .05 ? 1 : 0)); A.F = a.F; if (a.narz === 'rower') { a.droga = (a.droga || 0) + (robi === 'jedzie_rower' ? a.v : 0) * dt; A.droga = a.droga; a.dtRow = dt; }   if (POZY[robi] === undefined) throw new Error('zycie: brak pozy ' + robi); POZY[robi](P, a.t, A);
    if (a.poza !== robi) { if (a.poza) { a.stara.set(a.ost.a); a.mieszT = 0; } a.poza = robi; } if (a.mieszT < 1) { a.mieszT = min(1, a.mieszT + dt / .32); mieszaj(P.a, a.stara, P.a, gl(a.mieszT)); } a.ost.a.set(P.a);
     
    const g = this.gracz, kx = a.x + a.ox, ky = a.y + a.oy, kg = kat0(atan2(g.y - ky, g.x - kx) - a.kat), pat = a.dys < 14 && a.dys > .8 && abs(kg) < 2 && robi !== 'drzemie' && a.d.wita !== false ? 1 : 0; a.wzrok = dog(a.wzrok || 0, pat, 4, dt); if (a.wzrok > .01) { P.g[1] = mix(P.g[1], kl(kg, -1.15, 1.15) - P.br[1] - P.t[1] - P.p[1], a.wzrok); P.g[2] = mix(P.g[2], kl(atan2(g.z + 1.5 - a.z - 1.4 * a.sk, a.dys), -.5, .5) - P.br[2] - P.t[2] - P.p[2] + .06, a.wzrok * .8); }
    if (a.pomach > 0) { a.pomach -= dt; a.pw = dog(a.pw || 0, a.pomach > .3 ? 1 : 0, 9, dt); } else a.pw = 0; if (a.pw > .01) { const i = a.narz || a.d.reka === 'P' ? 0 : 1, sg = i ? 1 : -1, w = a.pw, q = sin(a.t * 9), by = P.b[1] + .315; u(v4u, .1, by + .26, sg * (.29 + q * .06)); for (let j = 0; j < 3; j++) { P.h[i][j] = mix(P.h[i][j], v4u[j], w); P.e[i][j] = mix(P.e[i][j], [-.2, -.6, sg][j], w); P.r[i][j] = mix(P.r[i][j], [q * .3, 0, 0][j], w); } P.c[i] = mix(P.c[i], .05, w); }
    ustawCzlowieka(R, P, a.t, A.v / 4); if (a.obiekt) { a.obiekt.updateWorldMatrix(true, false); a.obiekt.matrixWorld.decompose(v3, qX, v4); mK.compose(v3, qX, v4.setScalar(s)); mK.multiply(mT.makeTranslation(0, -R.w.nq - .1, 0)); } else { korzenCzlowieka(R, kx - OX, a.z + a.dz, OY - ky, a.kat, mK, a.poch); if (a.sk !== 1) mK.scale(v4.setScalar(a.sk)); }
    licz(R, mK, a.e.m);  
    if ((a.mrug -= dt) < -.13) a.mrug = 1.4 + los(a.t) * 3.5; a.minaT -= dt; const mi = a.robi === 'drzemie' ? 1 : a.minaT > 0 ? a.mina : a.mrug < 0 ? 1 : WESOLE.has(a.robi) && a.robi !== 'opowiada' ? 2 : a.robi === 'opowiada' || a.d.mowi ? (sin(a.t * 9) + sin(a.t * 5.3) > .3 ? 2 : 0) : a.d.mina || 0, G = R.glowaNr ??= R.L.indexOf(R.N.glowa), M = R.w.miny[mi]; a.e.m[G * 16 + 3] = M[0]; a.e.m[G * 16 + 7] = M[1];
    this._narzedzie(a, P);
  }
  _narzedzie(a, P) { const n = a.narz; if (a.rek && a.rek.n !== n) { this.pula.usun(a.rek.e); a.rek = null; } if (!n) return; if (!a.rek) { const e = this.pula.wstaw(n, a.d.narzKol && barwy(a.d.narzKol)); if (!e) return; a.rek = {n, e}; } const Q = rig(this.wz.W[n]); for (const o of Q.L) { o.rotation.set(0, 0, 0); o.position.copy(o.p0); }
    if (n === 'rower') this._rower(a, Q); else mT.copy(narzedzie(a.R, P, mK, null, a.d.narzSk || max(.72, a.R.w.sk * .8))); if (n === 'wedka') { mT.decompose(v3, qX, v4); Q.N.zylka.quaternion.copy(qX).invert(); Q.N.zylka.scale.set(1, a.d.zylka || 1, 1); const k = v4.set(0, 2.35, 0).applyMatrix4(mT); a.koniec = {x: k.x + OX, y: OY - k.z, z: k.y}; } if (n === 'taczka') { Q.N.kolo.rotation.z = -(a.droga = (a.droga || 0) + a.v * .016) / .2; mT.setPosition(v3.setFromMatrixPosition(mT).setY(a.z)); } if (n === 'zzz') for (const o of Q.L) o.scale.setScalar(1); licz(Q, mT, a.rek.e.m); }
   
  _rower(a, Q) {
    const R = a.R, s = R.w.sk * a.sk, cel = a.robi === 'stoi_rower' ? .55 : 0; a.rowerBok = a.rowerBok === undefined ? cel : dog(a.rowerBok, cel, 4, a.dtRow || .016); mT.copy(mK).multiply(mR.makeTranslation(0, R.w.nq, 0)).scale(v4.setScalar(1 / s)).multiply(mR.makeTranslation(0, 0, a.rowerBok));
    const d = a.droga || 0, th = d / .828, N = Q.N; N.kolP.rotation.z = N.kolT.rotation.z = -d / .345; N.korba.rotation.z = -th; N.ped0.rotation.z = N.ped1.rotation.z = th;
  }
  _rysujZwierze(a, dt) {
    const R = a.R, N = R.N, A = a.a, d = a.d; for (const o of R.L) { o.position.copy(o.p0); o.quaternion.identity(); o.scale.set(1, 1, 1); } A.l = a.l; A.gat = a.gat; A.v = a.v; A.c4 = CIALO4[a.gat]; A.merda = a.gat === 'pies' && a.dys < 14; A.spi = d.spi; const hn = R.w.rodz === 's' ? A.c4.h : R.ya * .8; const vF = max(a.v, a.odV || 0); a.F = frac(a.F + dt * (vF > .03 ? (R.w.rodz === 's' ? (vF / hn) * .55 + .35 : min(4, vF / hn * .75 + .4)) : 0)); A.F = a.F; const Z = R.w.rodz === 's' ? RUCHY4 : RUCHYP; let f = Z[a.robi]; if (!f) throw new Error(`zycie: ${a.gat} nie umie ${a.robi}`); if (a.odV > .3) { f = Z.idzie; A.v = max(a.v, a.odV); if (R.w.rodz === 'p') A.strach = 1; } else if (a.robi === 'idzie' && a.v < .04) f = Z.stoi; const s = f(N, a.t, A);
    if (a.odV > .8) { a.kat += kl(kat0(a.odK - a.kat), -dt * 9, dt * 9); } if (LATA.has(a.gat)) { N.cialo.position.y += s.dy; N.cialo.rotation.set(a.przech || 0, 0, a.poch, 'YZX'); } else ustawZwierze(R, s); const kx = a.x + a.ox - OX, ky = OY - a.y - a.oy; mK.compose(v3.set(kx, a.z + a.dz, ky), qX.setFromEuler(eX.set(0, a.kat, a.dpoch || 0, 'YZX')), v4.setScalar(a.sk)); licz(R, mK, a.e.m); }
   
  _zapisz(a, co, swiez) { for (const e of a.rek ? [a.e, a.rek.e] : [a.e]) { if (!e.iB || e.iB.length !== e.m.length) { e.iA = e.m.slice(); e.iB = e.m.slice(); } else if (swiez) { e.iA.set(e.m); e.iB.set(e.m); } else { e.iA.set(e.iB); e.iB.set(e.m); } } a.ip = 0; a.ico = co; if (co > 1 && !swiez) this._miesz(a, true); }
   
  _miesz(a, pierwsza) { if (!pierwsza) a.ip++; const u = a.ico > 1 ? min(1, (a.ip + 1) / a.ico) : 1; for (const e of a.rek ? [a.e, a.rek.e] : [a.e]) { const A = e.iA, B = e.iB, m = e.m; if (!B) continue; if (u >= 1 || abs(B[12] - A[12]) + abs(B[13] - A[13]) + abs(B[14] - A[14]) > 1.2) { m.set(B); continue; } const G = e === a.e && a.rodz === 'c' ? (a.R.glowaNr ?? -1) * 16 : -1; for (let k = 0; k < m.length; k++) m[k] = A[k] + (B[k] - A[k]) * u; if (G >= 0) { m[G + 3] = B[G + 3]; m[G + 7] = B[G + 7]; } } }
  _rysujRzecz(a) { if (a.stala && !a.anim) return; const R = a.R, d = a.d; for (const o of R.L) { o.position.copy(o.p0); o.quaternion.identity(); o.scale.set(1, 1, 1); } a.anim?.(R.N, a); if (a.nazwa === 'pszczoly') for (let i = 1; i < 4; i++) { const o = R.N['p' + i]; o.rotation.set(sin(a.t * (1.7 + i * .3) + i) * .5, a.t * (.9 + i * .35), 0); o.position.set(sin(a.t * 2.3 + i * 2) * .25, sin(a.t * 3.1 + i) * .2, cos(a.t * 1.9 + i) * .25); } mK.compose(v3.set(a.x - OX, a.z + a.dz, OY - a.y), qX.setFromEuler(eX.set(a.przech || (d.przech || 0) * RAD, a.kat, a.poch || (d.poch || 0) * RAD, 'YZX')), v4.set(a.sk, a.sk * (a.sy ?? 1), a.sk)); licz(R, mK, a.e.m); a.stala = !a.anim && a.nazwa !== 'pszczoly' && d.z !== 'woda'; }

  aktualizuj(dt, kamera, gracz) {
    dt = min(dt, .1); this.t += dt; this.t0 = (this.t0 || 0) + dt; if (gracz) { if (hypot(gracz.x - this.gracz.x, gracz.y - this.gracz.y) > 25) { this.swobodnie = this.t + 1; this.byla = false; this.licz = 0; } Object.assign(this.gracz, gracz); } this.powital ??= -9; kamera.updateMatrixWorld?.(); FR.setFromProjectionMatrix(mPV.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse)); if (this.licz++ % 20 === 0) this._rezyser(); const kx = kamera.matrixWorld.elements[12] + OX, ky = OY - kamera.matrixWorld.elements[14], kz = kamera.matrixWorld.elements[13], fz = Math.tan((kamera.fov || 52) * PI / 360) * 2.05, W = []; this.zywe.length = 0;
    for (const s of this.akt) { if (s.poWejsciu && !s.schodzi && !s.A.some(a => a.wyj)) { s.poWejsciu = false; s.t = 0; for (const a of s.A) if (a.rodz === 'r') a.wid = true; s.skrypt = SCENKI[s.d.skrypt]?.(s, this) || null; } s.t += dt; for (const a of s.A) { a.t += dt; a.ruszyl = false; if (a.rodz === 'r') continue; if (a.d.noca && !a.wyj && !s.skrypt) { const n = this.pora === 'noc'; if (n !== a.noc) { a.noc = n; if (!a.reczny) { a.robi = (n ? a.d.noca : a.d).robi || 'stoi'; a.narz = (n ? a.d.noca : a.d).narz || null; } } } const zajety = this._reakcje(a, dt); const gs = GLOSY[a.robi]; if (gs && a.dys < gs[3] && (a.t - gs[2]) % gs[1] < dt) this.zdarzenie('glos', a, gs[0], .5); if (a.d.lot) this._lot(a, dt); else if (a.wyj) { if (!(a.ustepuje && a.odstep > 0)) this._wedruje(a, dt); } else if (!zajety && !(a.ustepuje && a.odstep > 0) && !(a.pomach > .4 && a.d.plan) && !a.reczny && !(a.noc && a.d.noca)) { if (a.d.plan) this._plan(a, dt); else if (a.d.bladzi) this._bladzi(a, dt); } } try { s.skrypt?.(dt, s, this); } catch (e) { console.error('zycie: scenka ' + s.id, e); s.skrypt = null; }
      for (const a of s.A) { if (a.ruszyl || a.d.z === 'woda' && !a.recznyZ) { if (!a.recznyZ) a.z = dog(a.z, a.wysokosc(a.x, a.y), 14, dt); } const d3 = hypot(a.x + a.ox - kx, a.y + a.oy - ky, a.z + a.dz - kz) * fz; a.d3 = d3; a.pokaz = a.wid && !a.wyszedl && ((a.obiekt && !a.kierowca) || !this.ukryte.has(a.d.osoba)) && d3 < min(a.zasieg * (a.pokaz ? 1.08 : 1), (this.zasiegM || 1e4) * (a.pokaz ? 1.12 : 1)) && this._widoczny(a, 1.2); if (a.pokaz) W.push(a); else if ((a.pbyl = false), a.e && a.e.wid) { this.pula.ustaw(a.e, 2, false, false, d3 < 14 && a.wid); if (a.rek) this.pula.ustaw(a.rek.e, 2, false, false, false); } if (!a.wid && a.e) this.pula.ustaw(a.e, 2, false, false, false); } }
     
    W.sort((a, b) => (a.imie ? a.d3 * .55 : a.d3) - (b.imie ? b.d3 * .55 : b.d3));  
    let fig = 0, nowe = 0; const imp = this.impreza?.A, LF = imp ? 60 : LIMIT.figury, BUD = LIMIT.tr * this.skala + (imp ? (LEKKO ? 11000 : 26000) : LEKKO ? 0 : this.akt.reduce((q, s) => max(q, s.d.naddatek && hypot(s.s[0] - this.gracz.x, s.s[1] - this.gracz.y) < 32 ? s.d.naddatek : 0), 0));  
    const blisko = d => d * (this.zas || 1), F = [];
    for (const a of W) { if (a.rodz !== 'r' && ++fig > LF + (a.imie ? (LEKKO ? 2 : 4) : 0)) { a.pbyl = false; if (a.e) this.pula.ustaw(a.e, 2, false, false, false); if (a.rek) this.pula.ustaw(a.rek.e, 2, false, false, false); a.pokaz = false; fig--; continue; }
      if (!a.e) { if (nowe > (this.t > 1 && this.t > this.swobodnie ? 0 : 2) && this.t > 1 && a.rodz !== 'r') { a.pokaz = false; continue; } a.e = this.pula.wstaw(a.nazwa, a.kol) || (this._zwolnij() && this.pula.wstaw(a.nazwa, a.kol)); nowe++; if (!a.e) { a.pokaz = false; continue; } a.stala = false; }
      const mal = a.rodz === 'c' ? 1 : roz[a.nazwa] || .8, h = a.lod === 0 ? 1.12 : 1, h1 = a.lod === 1 ? 1.08 : 1, ht = a.sTusz ? 1.12 : 1, hc = a.sCien ? 1.12 : 1; let lod = a.d3 < blisko(ODL.lod0 * min(1, mal * 1.15)) * h ? 0 : a.d3 < blisko(ODL.lod1 * min(1.3, mal)) * h1 ? 1 : 2, tusz = a.d3 < ODL.tusz * min(1.2, mal * 1.1) * ht, cien = a.d3 < ODL.cien * max(.7, mal) * hc;
      if (a.sT !== undefined && this.t - a.sT < .9) { lod = a.lod; tusz = a.sTusz; cien = a.sCien; }  
      a.nL = lod; a.nT = tusz; a.nC = cien; F.push(a); }
     
    const kosz = a => a.R.w.lod[a.nL][1] / 3 + (a.nT ? a.R.w.tusz[a.nL] / 3 : 0); let tr = 0; for (const a of F) tr += kosz(a);
    if (tr > BUD) for (const twardo of [false, true]) for (let i = F.length - 1; i >= 0 && tr > BUD; i--) { const a = F[i]; if (!twardo && a.sT !== undefined && this.t - a.sT < .9) continue; while (tr > BUD) { const k0 = kosz(a); if (a.nL < 2) a.nL++; else if (a.nT) a.nT = false; else break; tr += kosz(a) - k0; } }
    for (const a of F) { if (a.sT === undefined || a.nL !== a.lod || a.nT !== a.sTusz || a.nC !== a.sCien) a.sT = this.swobodnie > this.t ? undefined : this.t; a.lod = a.nL; a.sTusz = a.nT; a.sCien = a.nC; this.pula.ustaw(a.e, a.nL, true, a.nT, a.nC); }
     
    let i = 0, ranga = 0; for (const a of W) if (a.pokaz) { const co = ranga++ < 8 || a.d3 < 12 ? 1 : a.d3 < 38 ? 2 : 3, swiez = !a.pbyl; a.pbyl = true; a.dtR = (a.dtR || 0) + dt; if (a.rodz !== 'r' && a.e.m[15] && !swiez && co > 1 && (this.licz + i++) % co) { this._miesz(a); continue; } const q = a.dtR; a.dtR = 0; if (a.rodz === 'c') this._rysujCzlowieka(a, q); else if (a.rodz === 'z') this._rysujZwierze(a, q); else this._rysujRzecz(a); if (a.rodz !== 'r') this._zapisz(a, co, swiez); if (a.rek) this.pula.ustaw(a.rek.e, a.lod, true, a.e.tusz, a.d3 < 12); }
    for (const s of this.akt) for (const a of s.A) if (!a.pokaz && a.e?.cien && a.rodz !== 'r') { a.dtR = 0; if (a.rodz === 'c') this._rysujCzlowieka(a, dt); else this._rysujZwierze(a, dt); }
    this.pula.zloz(); if (this.plak !== null) { try { (this.plak ||= typeof document !== 'undefined' && this.opcje.plakietki !== false ? new Plakietka(this) : null)?.klatka(dt, kamera); } catch (e) { console.warn('zycie: plakietki', e); this.plak = null; } } Object.assign(this.stan, {figury: fig, tr: this.pula.stat.tr, tusz: this.pula.stat.tusz, cien: this.pula.stat.cien, aktywne: this.akt.reduce((n, s) => n + s.A.length, 0), sceny: this.akt.map(s => s.id), pora: this.pora});
  }
  info() { return {...this.stan}; }
  zniszcz() { for (const s of [...this.akt]) this._konczScene(s); this.pula.zniszcz(); this.grupa.removeFromParent(); }
}
const v4u = [0, 0, 0], qX = new T.Quaternion(), eX = new T.Euler();
export default stworzZycie;
