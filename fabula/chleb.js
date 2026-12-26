 
import {Fabula} from './fabula.js';
import {Ekrany} from './ekrany.js';
import {Rytm} from './rytm.js';
import {Zar} from './zar.js';
import {dopasuj, zloz, nagrody} from './dopasuj.js';
import {gdzie} from './mapa_pomoc.js';
import {maSyrene} from '../swiat/zatoka_syren/wlacznik.js';
import {el, guzik, kopia} from './dymki.js';
import {PORTRETY, rzecz, CIEPLA, obrazek2} from './rysunki2.js';
const odl = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), json = async p => { const o = await fetch(new URL(p, import.meta.url)); if (!o.ok) throw new Error('fabula: ' + p + ' ' + o.status); return o.json(); };
export const PROFIL = 'chleb';
export async function stworzChleb(o = {}) {
  const [historia, scenki, osada, skarby, zielnik, zielnikBaza] = await Promise.all([...['historia', 'scenki', 'osada', 'skarby', 'zielnik'].map(n => json((o.nr === 2 ? 'dane_v2/' : 'dane_v6/') + n + '.json')), json(o.nr === 2 ? 'dane/zielnik.json' : 'dane_v6/zielnik_baza.json')]);
  if (!maSyrene()) skarby.karty = skarby.karty.filter(k => k.id !== 's_grzebien');  
  const {dane, braki} = dopasuj(zloz({historia, scenki, osada, skarby, zielnik, zielnikBaza}), o.mapa, o.opcje); return new Chleb({...o, dane, braki, profil: (o.nr === 2 ? PROFIL : 'ogien') + (o.profil ? '.' + o.profil : ''), portrety: {...PORTRETY, ...o.portrety}});
}

 
const KTO = [[.09, 'Kasztan'], [.205, 'Kucyk'], [.308, 'Malutki kucyk'], [.41, 'Mania'], [.497, 'Gutek'], [.565, 'Witek'], [.632, 'Bocian'], [.705, 'Paw'], [.808, 'Lis'], [.888, 'Bóbr']];
class Album extends Ekrany {
  otworz(k, id) { const w = super.otworz(k, id); for (const z of this.e?.querySelectorAll('.zakl') || []) if (z.textContent === 'Osada') z.textContent = 'Album'; return w; }
  osada(e, id) {
    const f = this.f, D = f.dane.osada, S = f.stan.osada, pw = p => el('span', 'pewnosc p-' + p, D.pewnosci[p].nazwa), nas = () => el('span', 'pewnosc p-bajka', 'Miejsce wybraliśmy my'); if (id === 'kto') return this.kto(e);
    if (id) {
      const k = D.karty.find(q => q.id === id), z = !!S[id], T = el('div');
      if (z) T.append(el('h2', '', k.tytul), el('p', 'zdanie', k.dziecko), el('p', 'prawda', 'Dla dorosłych:'), el('p', '', k.tekst), k.bajka ? el('p', 'lac', k.bajka) : '', el('div', 'stemple', pw(k.pewnosc), k.nasze ? nas() : null), this.mysi(k.mysz));
      else T.append(el('h2', '', 'Pusta strona'), el('p', '', k.daje ? 'Ta strona przyjdzie sama, razem z opowieścią.' : f.dostepna(k) ? 'To leży gdzieś w gospodarstwie. Szukaj powoli, nie w galopie.' : 'Jeszcze nie teraz. Najpierw opowieść.'));
      T.append(this.przyciski('osada', k.r && f.dostepna(k) && k.gdzie, z ? k.tytul : 'Coś do albumu')); this.tresc(e, el('div', 'karta', el('div', 'ka-obraz szer', kopia(obrazek2(k.obraz, z))), T)); return;
    }
    const n = D.karty.filter(k => S[k.id]).length, t = this.tresc(e, el('p', 'ek-wstep', `Strony w albumie: ${n} z ${D.karty.length}. Pieczątka mówi, co jest prawdą, a co naszą bajką.`), el('div', 'legenda', ...Object.keys(D.pewnosci).map(pw)), guzik('przyc kto-guz', '', () => this.otworz('osada', 'kto'), 'Kto jest kim'));
    for (const [dz, ty] of [['skarby', 'Skarby'], ['miejsca', 'Miejsca']]) { const s = el('div', 'siatka szeroka'); for (const k of D.karty) if (k.dzial === dz) { const z = !!S[k.id]; s.append(guzik('kart' + (z ? '' : ' nie'), z ? k.tytul : 'Pusta strona', () => this.otworz('osada', k.id), kopia(obrazek2(k.obraz, z)), z ? k.tytul : 'Jeszcze pusta', z ? pw(k.pewnosc) : null)); } t.append(el('h2', 'album-dz', ty), s); }
  }
   
  kto(e) {
    const o = el('div', 'kto-obraz'), okno = el('div', 'kto-okno', o); KTO.forEach(([x, n], i) => { const p = el('span', i % 2 ? 'nizej' : '', n); p.style.left = x * 100 + '%'; o.append(p); });
    this.tresc(e, el('div', 'kto', el('h2', 'album-dz', 'Kto jest kim'), okno, el('p', 'ek-wstep lac kto-przesun', 'Przesuń palcem w bok, stoją tu wszyscy.'), guzik('przyc cichy', '', () => this.otworz('osada'), 'Wszystkie strony')));
    import('../gra/plansze.js').then(({wczytajPlansze}) => wczytajPlansze('postacie')).then(i => { if (i) { i.alt = 'Wszyscy bohaterowie opowieści w jednym rzędzie'; o.prepend(i); } }).catch(() => 0);
  }
  kolorowa(D) { return D.kolor; }  
  mapa(e) { const f = this.f, p = super.mapa(e), pol = e.querySelector('.polka'); pol.replaceChildren(...f.dane.historia.kolory.map(k => kopia(rzecz(CIEPLA[k.id], 128, f.stan.kolory.includes(k.id))))); pol.setAttribute('aria-label', `Zebrane w drodze: ${f.stan.kolory.length} z ${f.dane.historia.kolory.length}`); return p; }
}

export class Chleb extends Fabula {
  constructor(o) {
    super(o); this.wolneXY = o.wolne; if (!document.querySelector('link[data-chleb]')) { const l = el('link'); l.rel = 'stylesheet'; l.href = new URL('chleb.css', import.meta.url); l.dataset.chleb = 1; document.head.append(l); }
    Object.assign(this, {opowiesc: o.nr || 3, braki: o.braki || [], rytmWGrze: o.rytm === 'gra', swiatla: o.swiatla !== false, kamera2: o.kamera, wys2: o.wysokosc || (() => 0), rytm: null, zar: null, pauza: false, _ogn: new Map()}); this.ekrany.zniszcz(); this.ekrany = new Album(this); if (this.opowiesc === 3 && this.zapis.info === 'nowy') this._zeStarego(o.profil);
    const m = this.dymki.r.querySelectorAll('.skrot')[1]?.querySelector(':scope > canvas'); m?.replaceWith(kopia(rzecz('garnek', 128)));
  }
   
  _zeStarego(profil) { try { const s = JSON.parse(localStorage.getItem('mania3d.fabula.' + profil.replace(/^ogien/, 'chleb'))); if (!s) return; const S = this.stan, D = this.dane; for (const [n, L] of [['karty', D.zielnik.karty], ['osada', D.osada.karty.filter(k => k.r || k.zGry)]]) for (const k of L) if (s[n]?.[k.id]) S[n][k.id] = 1; if (s.imiona) S.imiona = {...s.imiona, ...S.imiona}; this.zapis.zapisz(); } catch {   } }
   
  get udzial() { return 1; }  
  get postep() { return this.stan.kolory.length / this.dane.historia.kolory.length; }
  get koniec() { return this.stan.zrobione.includes(this.dane.historia.koniec); }
  get zajeta() { return super.zajeta || !!this.rytm; }
  get nagrody() { return nagrody(this.dane.historia, this.stan.etap, this.stan.krok).map(n => this._miejsceN(n)); }
   
  get poczatek() { const S = this.stan, p = this.dane.historia.poczatek, E = this.dane.historia.etapy[0].id; if (S.etap && (S.etap !== E || S.krok > 2)) return null; const q = gdzie(this.mapa, p.gdzie); return q && {x: q.x, y: q.y, kat: p.kat != null ? p.kat * Math.PI / 180 : q.kat}; }
  get skarby() { return this.dane.osada.karty.filter(k => k.dzial === 'skarby' && k.model).map(k => { const p = gdzie(this.mapa, k.gdzie, null, this.dane.historia); return {id: k.id, model: k.model, x: p?.x, y: p?.y, widac: this.dostepna(k) && !this.stan.osada[k.id]}; }); }
  dostepna(k) { return !k.po || this.stan.zrobione.includes(k.po); }
  opcjeMyszy() { const S = this.stan; return {mokra: S.etap === 'wiadra' && S.krok >= 3 || S.etap === 'pan'}; }
   
  wyslij(typ, d = {}) {
    if (d && 'udzial' in d) d = {...d, postep: d.udzial, udzial: 1}; if (typ === 'stan' && this.dane) d = {...d, nagrody: this.nagrody, skarby: this.skarby}; if (typ === 'ogien') this._ogien(d);
    super.wyslij(typ, d); if (typ === 'etapGotowy') this._poEtapie(d.id); if (typ === 'scenka_koniec' || typ === 'stan') this._zgas();
  }
  _miejsceN(n) { const p = n.gdzie && gdzie(this.mapa, n.gdzie); return {co: n.co, ...(p && {x: p.x, y: p.y})}; }
  _poEtapie(id) { let raz = false; for (const k of this.dane.osada.karty) if (k.daje === id && !this.stan.osada[k.id]) { if (!raz) { raz = true; this.odkryj('osada', k.id); } else { this.stan.osada[k.id] = 1; super.wyslij('odkrycie', {rodzaj: 'osada', id: k.id, cicho: true}); } } for (const q of this.skarby) if (q.widac) super.wyslij('skarb', q); }
  _obrazKarty(k) { return obrazek2(k.obraz); }
  odkryj(rodzaj, id) { if (rodzaj === 'osada') { const k = this.dane.osada.karty.find(q => q.id === id); if (!k || !this.dostepna(k)) return false; } const n = super.odkryj(rodzaj, id); if (n && rodzaj === 'osada') { const q = this.skarby.find(q => q.id === id); if (q) super.wyslij('skarb', q); } return n; }
   
  async _krok(k) {
    if (k.nagroda) { for (const n of [k.nagroda].flat()) this.wyslij('nagroda', this._miejsceN(n)); return; }
    if (k.cel) { const c = {...k.cel}; if (c.przez) c.punkty = c.przez.map(q => gdzie(this.mapa, q)).filter(Boolean).map(({x, y}) => ({x, y})); if (c.nuty) c.nuty = c.nuty.map(q => ({...q, p: gdzie(this.mapa, q.gdzie)})).filter(q => q.p); if (c.zar) this._zarStart(); else this._zarStop(); if (c.meta) c.metaP = gdzie(this.mapa, c.meta); return super._krok({...k, cel: c}); }
    return super._krok(k);
  }
  _kolor(id, cicho) {
    const K = this.dane.historia.kolory.find(k => k.id === id), S = this.stan; if (!K) return; if (!S.kolory.includes(id)) { S.kolory.push(id); this.zapis.zapisz(); this.wyslij('kolor', {...K, udzial: S.kolory.length / this.dane.historia.kolory.length, kolory: [...S.kolory]}); }
    if (!cicho) this.dymki.odznaka({obraz: rzecz(CIEPLA[id]), nad: K.nad, tytul: K.nazwa, opis: K.wraca, s: 5});
  }
  _celGotowy() { const c = this.celTeraz; this._rytmStop(); if (c?.zar?.meta && this.zar) { const Z = this.zar, r = this.stan.wyniki.zar ??= {}; r.jasnosc = Math.max(r.jasnosc || 0, +Z.v.toFixed(2)); r.gwiazdki = Math.max(r.gwiazdki || 0, Z.gwiazdki); this.wyslij('zarDowieziony', {jasnosc: Z.v, gwiazdki: Z.gwiazdki}); } super._celGotowy(); }
  _zaczep(c, q) { super._zaczep(c, q); const z = q[4]?.zdarzenie; if (z) this.wyslij(z[0], z[1]); }
   
  _rytmStart(c) {
    this.wyslij('rytm', {stan: 'start', def: c.rytm, x: c.p.x, y: c.p.y}); if (c.rytm.zabawa) { this._czekaRytm = true; this.wyslij('zabawa', {id: c.rytm.zabawa, x: c.p.x, y: c.p.y}); return; }   if (this.rytmWGrze) { this._czekaRytm = true; return; }
    this.rytm = new Rytm(this.dymki, c.rytm, {pauza: () => this.pauza || this.dymki.r.style.display === 'none', uderzenie: d => this.wyslij('uderzenie', d), takt: t => { for (const o of c.rytm.okrzyki || []) if (o[0] === t) this._okrzyk(o.slice(1)); }, koniec: w => { this.rytm = null; this._zajetosc(); this.wynikRytmu(w); }}); this._zajetosc();
  }
  _rytmStop() { this._czekaRytm = false; if (this.rytm) { this.rytm.zamknij(); this.rytm = null; this._zajetosc(); } }
   
  wynikRytmu({trafione = 0, wszystkie = 1, wyszedl = false} = {}) {
    const c = this.celTeraz, S = this.stan, O = this.dane.historia.okrzyki; if (c?.typ !== 'rytm') return {zaliczone: false}; this._czekaRytm = false; const u = trafione / wszystkie, dobrze = u >= .5, klucz = S.etap + '/' + S.krok, n = (S.nieudane.klucz === klucz ? S.nieudane.n : 0) + (dobrze ? 0 : 1); S.nieudane = {klucz, n}; const lit = !dobrze && n >= (c.litosc || 2), gw = u >= .9 ? 3 : u >= .7 ? 2 : 1;
    const r = S.wyniki['rytm_' + c.rytm.skorka] ??= {}; if (dobrze) r.gwiazdki = Math.max(r.gwiazdki || 0, gw); this.wyslij('rytm', {stan: 'koniec', trafione, wszystkie, gwiazdki: dobrze ? gw : 0, zaliczone: dobrze || lit}); this._okrzyk(...(dobrze ? gw === 3 ? O.rytmCzysto : O.rytmDobrze : lit ? O.litosc : O.proba)); this.zapis.zapisz(); if (dobrze || lit) this._celGotowy(); else c.nieWczesniej = this.stan.czas + (c.rytm.zabawa ? (wyszedl ? 20 : .9) : 2.2); return {zaliczone: dobrze || lit, gwiazdki: dobrze ? gw : 0};
  }
   
  _zarStart() { if (!this.zar) this.zar = new Zar(this.dane.historia.zar, this.stan.wyniki.zar?.wDrodze); if (!this._zarE) { const i = el('i'), e = this._zarE = el('div', 'zar', kopia(rzecz('garnek', 96)), el('div', '', i)); e.i = i; e.setAttribute('role', 'img'); e.setAttribute('aria-label', 'Jasność żaru'); this.dymki.r.append(e); } this._zarRys(true); }
  _zarStop() { if (this.zar && this.stan.wyniki.zar) delete this.stan.wyniki.zar.wDrodze; this.zar = null; this._zarE?.remove(); this._zarE = null; }
  _zarRys(zaw) { const Z = this.zar, v = Math.round(Z.v * 50) / 50; if (!zaw && v === this._zarV) return; this._zarV = v; this._zarE.i.style.transform = `scaleX(${v})`; this._zarE.style.setProperty('--j', .7 + v * .6); this._zarE.classList.toggle('slaby', Z.slaby); (this.stan.wyniki.zar ??= {}).wDrodze = v; this.wyslij('zar', {v: Z.v, slaby: Z.slaby}); }
   
  akcja(typ) { if (!this.zar || !this.celTeraz?.zar) return false; this.zar.akcja(typ); this._zarRys(); return true; }
   
  _ogien(d) { if (!d.daleki || !this.swiatla || !this.kamera2?.matrixWorldInverse || d.x == null) return; const k = Math.round(d.x) + ',' + Math.round(d.y); let o = this._ogn.get(k); if (!o) { o = {e: el('i', 'swiatelko')}; this.dymki.r.prepend(o.e); this._ogn.set(k, o); } Object.assign(o, {x: d.x, y: d.y, moc: d.moc}); }
  _zgas() { for (const o of this._ogn?.values() || []) o.e.remove(); this._ogn?.clear(); }
  _rysujOgnie() {
    if (!this._ogn.size) return; const k = this.kamera2; k.updateMatrixWorld(); const m = (M, [x, y, z, w]) => [0, 1, 2, 3].map(i => M[i] * x + M[i + 4] * y + M[i + 8] * z + M[i + 12] * w), W = this.dymki.r.clientWidth, H = this.dymki.r.clientHeight;
    for (const o of this._ogn.values()) { const c = m(k.projectionMatrix.elements, m(k.matrixWorldInverse.elements, [o.x - 205, this.wys2(o.x, o.y) + 1, -(o.y - 195), 1])), wid = c[3] > .1; o.e.style.display = wid ? '' : 'none'; if (wid) o.e.style.transform = `translate(${((c[0] / c[3] + 1) / 2 * W).toFixed(1)}px,${((1 - c[1] / c[3]) / 2 * H).toFixed(1)}px) scale(${(o.moc * Math.min(1.6, .45 + 34 / c[3])).toFixed(2)})`; }
  }
   
  _co8(g) { const L = this.karty; this.karty = L.filter(q => q.rodzaj !== 'osada' || this.dostepna(this.dane.osada.karty.find(k => k.id === q.id))); const c = this.celTeraz, p = !this.nawigator && c?.punkty && !this.slad && this._przezPunkty(c, g), meta = c?.p; if (p) c.p = p; try { super._co8(g); } finally { this.karty = L; if (p) c.p = meta; } }
   
  _przezPunkty(c, g) { const P = c.punkty; c.nr ??= 0; while (c.nr < P.length && (odl(g, P[c.nr]) < 12 || odl(g, c.p) < odl(P[c.nr], c.p))) c.nr++; if (c.nr >= P.length) return null; let d = odl(g, P[c.nr]), k = Math.atan2(P[c.nr].y - g.y, P[c.nr].x - g.x); for (let i = c.nr; i < P.length; i++) d += odl(P[i], P[i + 1] || c.p); return {...c.p, x: g.x + Math.cos(k) * d, y: g.y + Math.sin(k) * d}; }
  aktualizuj(dt, gracz) {
    const kam = super.aktualizuj(dt, gracz); this._rysujOgnie(); if (kam || !gracz || this.zajeta) return kam; const c = this.celTeraz; if (!c) return kam;
    if (c.nuty) for (const q of c.nuty) if (!q.bylo && odl(gracz, q.p) < (q.r || 10)) { q.bylo = true; this.wyslij('nuta', {co: q.co, nr: q.nr, x: q.p.x, y: q.p.y}); }
    if (c.zar && this.zar) { if (this.zar.krok(dt, gracz.predkosc ?? 0)) { const L = this.dane.historia.okrzyki.zarSlaby; this._okrzyk(L[(this._dm = (this._dm || 0) + 1) % L.length]); } this._zarRys(); }
    if (c.typ === 'rytm' && c.p && !this._czekaRytm && this.stan.czas >= (c.nieWczesniej || 0) && odl(gracz, c.p) < c.r) this._rytmStart(c); return kam;
  }
  _sprzataj() { this._rytmStop(); this._zarStop(); this._zgas(); super._sprzataj(); }
}
