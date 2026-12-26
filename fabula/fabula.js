 
import {Zapis} from './zapis.js';
import {gdzie, Rozkwit} from './mapa_pomoc.js';
import {Dymki, guzik, el, kopia, kartka} from './dymki.js';
import {Ekrany} from './ekrany.js';
import {Scenka} from './scenka.js';
import {naczynie, lisc, obrazek} from './rysunki.js';
import {policz, postaw} from './swiat_opowiesci.js';
 
const odl = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
 
export class Fabula {
  constructor({mapa, dane, kamera, wysokosc, kontener = document.body, teren, profil = '', imiona, portrety, pokazCel = true, przyciski = true, rozkwitaj = true}) {
    Object.assign(this, {mapa, dane, teren, pokazCel, rozkwitaj}); this.sl = new Map(); this.zapis = new Zapis(profil); this.stan = this.zapis.stan; if (imiona) this.stan.imiona = {...this.stan.imiona, ...imiona};
    this.spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches; this.dymki = new Dymki(kontener, {spokojnie: this.spokojnie, portrety}); this.dymki.naKwestie = q => this.wyslij('kwestia', {kto: q.kto, mina: q.mina, na: q.na, co: q.co, czas: q.czas}); this.ekrany = new Ekrany(this);
    this.scenka = new Scenka({mapa, kamera, wysokosc, dom: this.dymki, spokojnie: this.spokojnie, tekst: t => this.tekst(t), zdarzenie: (t, d) => this._zeScenki(t, d)});
    this.rozkwit = new Rozkwit(); if (this.stan.rozkwit) this.rozkwit.zTekstu(this.stan.rozkwit); this.zapis.przed = () => { this.stan.rozkwit = this.rozkwit.tekst(); };
    this.gracz = this.celTeraz = this.slad = this.swiat = this._rep = null; this._akt = new Map(); this.zeton = this.t = 0; this._z = false; this.karty = this._zbierzKarty();
    if (przyciski) { const s = el('div', 'skroty'); for (const [n, c, k] of [['Zielnik', lisc(dane.zielnik.karty.find(q => q.id === 'klon_palmowy')), 'zielnik'], ['Mapa', naczynie('#3f93c4'), 'mapa']]) s.append(guzik('kartka skrot', n, () => { if (!this.zajeta) this.ekrany.otworz(k); }, ...kartka('', 4, 5).children, kopia(c))); this.dymki.r.append(s); }
  }
   
  na(typ, f) { if (!this.sl.has(typ)) this.sl.set(typ, new Set()); this.sl.get(typ).add(f); return () => this.sl.get(typ).delete(f); }
  wyslij(typ, d = {}) { for (const f of [...(this.sl.get(typ) || []), ...(this.sl.get('*') || [])]) try { f(d, typ); } catch (e) { console.error('fabula/' + typ, e); } }
   
  get zajeta() { return !!(this.scenka.dziala || this.dymki.dlg || this.ekrany.otwarty); }  
  get kolory() { return this.stan.kolory; }
  get pora() { return this.stan.pora; }
  get etap() { return this.dane.historia.etapy.find(e => e.id === this.stan.etap); }
  get udzial() { return this.stan.kolory.length / this.dane.historia.kolory.length; }  
  get koniec() { return this.stan.zrobione.includes('ognisko'); }
  get aktorzy() { return [...this._akt.values()]; }  
  opcjeMyszy() { const z = this.stan.zrobione; return {gogle: !z.includes('osada') && (this.stan.etap === 'motocross' || z.includes('motocross')), srebrna: this.stan.kolory.includes('srebrny')}; }
  tekst(t) { const i = {...this.dane.historia.imiona, ...this.stan.imiona}; if (this.stan.imiona.gracz && !this.stan.imiona.graczu) i.graczu = i.gracz; return t.replace(/\{(\w+)\}/g, (_, k) => i[k] ?? _); }
  _kwestia([kto, tekst, mina = 'spokoj', o = {}], kadr) { if (kto === 'kon' && this.gracz?.tryb === 'motor') { if (!o.motor) return null; kto = 'motor'; tekst = o.motor; } const p = this.dane.historia.postacie[kto]; return {kto, tekst: this.tekst(tekst), surowy: tekst, mina, nazwa: this.tekst(p.nazwa), strona: p.strona, na: o.na || kadr, co: o.co, opcje: kto === 'mysz' ? this.opcjeMyszy() : {}}; }
  _zajetosc() { const z = this.zajeta; if (z !== this._z) { this._z = z; this.dymki.r.classList.toggle('zajety', z); this.wyslij('zajeta', {zajeta: z}); } }
   
  _swiatZ(st, pora = this.stan.pora) { const n = {...st.nastroj, ...(this._rep ? null : this.celTeraz?.swiat)}; return {osada: st.osada, ogien: st.ognie.map(o => { const p = gdzie(this.mapa, o.gdzie); return p && {m: o.gdzie.m, x: p.x, y: p.y, moc: o.moc}; }).filter(Boolean), snieg: pora === 'mroz' ? st.snieg : 0, deszcz: n.deszcz || 0, mgla: n.mgla || 0, paleta: n.paleta || null, ...(n.czas && {czas: n.czas})}; }
  _policz(po = false) { return policz(this.dane, this.stan.etap, this.stan.krok, po); }
   
  _stan(powtorka) { const S = this.stan, st = powtorka || this._policz(), kolory = powtorka ? st.kolory : S.kolory, pora = powtorka ? st.pora : S.pora; this.swiat = this._swiatZ(st, pora); this._akt.clear(); this.wyslij('stan', {kolory: [...kolory], pora, etap: S.etap, udzial: kolory.length / this.dane.historia.kolory.length, zapis: this.zapis.info, swiat: this.swiat, powtorka: !!powtorka}); this._ustawAktorow(st.aktorzy); }
  _odswiez(po = false) { const st = this._policz(po), s = this._swiatZ(st); if (JSON.stringify(s) !== JSON.stringify(this.swiat)) { this.swiat = s; this.wyslij('swiat', s); } this._ustawAktorow(st.aktorzy); }
  _ustawAktorow(L) {
    const klucz = this.stan.etap + '/' + this.stan.krok, C = new Map(); this._czeka = false;
    for (const a of L) { let q; if (a.gdzie === 'gracz') { if (this._obok?.klucz === klucz + a.kto) q = this._obok.q; else if (q = postaw(this.mapa, this.dane.historia, a, this.gracz, this.wolneXY)) this._obok = {klucz: klucz + a.kto, q}; else this._czeka = true; } else q = postaw(this.mapa, this.dane.historia, a, this.gracz, this.wolneXY); if (q) C.set(q.kto, q); }
    for (const [kto, q] of [...this._akt]) { const n = C.get(kto); if (!n || (n.x == null) !== (q.x == null) || n.x != null && odl(n, q) > 1.5) this._aktor({kto, poza: 'znika', x: q.x, y: q.y}); }
    for (const q of C.values()) { const b = this._akt.get(q.kto); if (!b || b.poza !== q.poza || b.kolor !== q.kolor || b.x !== q.x || b.y !== q.y) this._aktor(q); }
  }
  _aktor(d) { if (d.poza === 'znika') { if (!this._akt.delete(d.kto)) return; } else this._akt.set(d.kto, {...this._akt.get(d.kto), ...d}); this.wyslij('aktor', d); }
   
  start() { const E = this.dane.historia.etapy, S = this.stan; if (!E.some(e => e.id === S.etap)) { S.etap = (E.find(e => !S.zrobione.includes(e.id)) || E.at(-1)).id; S.krok = 0; } this._stan(); this._biegnij(); return this; }
  async _biegnij() {
    const zet = ++this.zeton, S = this.stan, E = this.dane.historia.etapy; let i = E.findIndex(e => e.id === S.etap); S.krok = Math.max(0, Math.min(S.krok | 0, E[i].kroki.length - 1));
    for (; i < E.length; i++) {
      const e = E[i]; if (S.etap !== e.id) { S.etap = e.id; S.krok = 0; } if (S.krok === 0) { this.wyslij('etap', {id: e.id, tytul: e.tytul, rozdzial: e.rozdzial}); const k = this.przedEtapem?.(e); if (k) { this.zapis.zapisz(); await k; if (zet !== this.zeton) return; } }  
      for (; S.krok < e.kroki.length; S.krok++) { this.zapis.zapisz(); await this._krok(e.kroki[S.krok]); if (zet !== this.zeton) return; }
      if (!S.zrobione.includes(e.id)) S.zrobione.push(e.id); this.wyslij('etapGotowy', {id: e.id}); this.zapis.zapisz();
    }
  }
  async _krok(k) {
    if (k.pora) { this.stan.pora = k.pora; this.wyslij('pora', {pora: k.pora}); }
    else if ('swiat' in k) return;  
    else if (k.kolor) this._kolor(k.kolor);
    else if (k.scenka) await this._graj(k.scenka);
    else if (k.dialog) { this._odswiez(); const p = this.dymki.rozmowa(k.dialog.map(q => this._kwestia(q, k.kadr)).filter(Boolean)); this._zajetosc(); await p; this._zajetosc(); }
    else if (k.cel) { const c = k.cel, T = c.trasa || c.gdzie?.trasa; this.celTeraz = {...c, opis: this.tekst(c.opis), m: c.m || c.gdzie?.m || c.gdzie?.miejsce || (T && this.mapa.trasy.find(t => t.id === T)?.m), p: null, zacz: (k.zaczepki || []).map(q => [...q]), droga: 0, swiat: null}; this._gdzieCel(); this._odswiez(); await new Promise(ok => { this.celTeraz.ok = ok; this.wyslij('cel', {cel: this.celTeraz}); }); }
  }
  async _graj(id, powtorka = false) {
    const d = this.dane.scenki[id]; if (!d) return; if (powtorka) { const e = this.dane.historia.etapy.find(q => q.kroki.some(k => k.scenka === id)); this._rep = policz(this.dane, e.id, e.kroki.findIndex(k => k.scenka === id)); this._stan(this._rep); } else this._odswiez();
    this.wyslij('scenka', {id, powtorka}); const p = this.scenka.odtworz(id, d, {powtorka}); this._zajetosc(); await p; this.stan.scenki[id] = 1; this.zapis.zapisz(); this._zajetosc();
  }
  powtorz(id) { return this.zajeta ? Promise.resolve() : this._graj(id, true); }
  _zeScenki(t, d) {
    if (t === 'kolor') { if (!d.powtorka) return this._kolor(d.id, true); const K = this.dane.historia.kolory, L = this._rep.kolory; if (!L.includes(d.id)) L.push(d.id); return this.wyslij('kolor', {...K.find(k => k.id === d.id), udzial: L.length / K.length, kolory: [...L], powtorka: true}); }
    if (t === 'aktor') return this._aktor(d); if (t === 'rozkwit' && !d.powtorka) this.rozkwit.posiej(d.x, d.y, d.r); if (t !== 'scenka_koniec') return this.wyslij(t, d);
    if (d.powtorka) { this._rep = null; this.wyslij(t, {...d, swiat: this._swiatZ(this._policz())}); return this._stan(); }  
    const st = this._policz(true); this.swiat = this._swiatZ(st); this.wyslij(t, {...d, swiat: this.swiat}); this._ustawAktorow(st.aktorzy);
  }
  _kolor(id, cicho) {
    const K = this.dane.historia.kolory.find(k => k.id === id), S = this.stan; if (!K) return;
    if (!S.kolory.includes(id)) { S.kolory.push(id); this.zapis.zapisz(); this.wyslij('kolor', {...K, udzial: this.udzial, kolory: [...S.kolory]}); this._nieogloszony = id; }
    if (!cicho && this._nieogloszony === id) { this._nieogloszony = null; this.dymki.odznaka({obraz: naczynie(K.hex), nad: 'Wrócił kolor', tytul: K.nazwa, opis: K.wraca, s: 5}); }
  }
  _gdzieCel() {
    const c = this.celTeraz, g = this.gracz; if (!c) return; if (c.typ !== 'karty') { c.p = c.typ === 'wolne' ? null : gdzie(this.mapa, c.typ === 'konkurencja' ? c.start || {trasa: c.trasa, s: 0} : c.typ === 'skoki' ? {trasa: c.trasa, s: c.hopki[c.nr ??= 0]} : c.gdzie, g, this.dane.historia); if (!c.p && c.typ === 'dojdz') console.warn('fabula: brak miejsca na mapie', c.gdzie); return; }
    const L = this.karty.filter(k => k.rodzaj === 'karty' && k.m === c.m && !this.stan.karty[k.id]); c.p = L.length ? !g ? L[0] : L.reduce((a, b) => odl(a, g) <= odl(b, g) ? a : b) : null;
  }
  _celGotowy() { const c = this.celTeraz; if (!c?.ok) return; this.celTeraz = null; this.dymki.cel(null); this.wyslij('celGotowy', {typ: c.typ, trasa: c.trasa}); c.ok(); }
   
  zaliczCel() { this._celGotowy(); }
   
  wynik(trasa, w = {}) {
    const S = this.stan, O = this.dane.historia.okrzyki, c = this.celTeraz, n = S.proby[trasa] || 0, moj = c?.typ === 'konkurencja' && c.trasa === trasa; S.proby[trasa] = n + 1; let nowyRekord = false, N = 0; if (moj && !w.ukonczone) { const klucz = S.etap + '/' + S.krok; N = (S.nieudane.klucz === klucz ? S.nieudane.n : 0) + 1; S.nieudane = {klucz, n: N}; }  
    if (w.ukonczone) { const r = S.wyniki[trasa] ??= {}; if (w.czas != null && (r.czas == null || w.czas < r.czas)) { r.czas = w.czas; nowyRekord = true; } if (w.zrzutki != null) r.zrzutki = Math.min(r.zrzutki ?? 99, w.zrzutki); }
    const lit = moj && !w.ukonczone && N >= (c.litosc || 3), T = q => q[trasa] || q.inne, L = w.ukonczone ? T(w.zrzutki ? O.zrzutki : O.czysto) : lit ? O.litosc : O.proba, zaliczone = moj && (!!w.ukonczone || lit); this._okrzyk(...L.slice(n % L.length), ...L.slice(0, n % L.length)); this.zapis.zapisz(); if (zaliczone) this._celGotowy(); return {zaliczone, nowyRekord};
  }
  _okrzyk(...L) { let k = null; for (const q of L) if (k = this._kwestia(q)) break; if (k)  
    { this.dymki.okrzyk(k); this.wyslij('kwestia', {kto: k.kto, mina: k.mina, okrzyk: true, czas: k.czas}); } }
   
  gdzieKarta(k) { return k.gdzie || (this.mapa.drzewa.some(d => d.gatunek === (k.gatunek || k.id)) ? {drzewo: k.gatunek || k.id} : null); }
  _zbierzKarty() {
    const W = [], d = (k, rodzaj, r, p) => p && W.push({id: k.id, rodzaj, r, x: p.x, y: p.y, m: p.m}); for (const k of this.dane.osada.karty) if (k.r) d(k, 'osada', k.r, gdzie(this.mapa, k.gdzie));
    for (const k of this.dane.zielnik.karty) if (k.gdzie) d(k, 'karty', k.r || 6, gdzie(this.mapa, k.gdzie)); else for (const t of this.mapa.drzewa) if (t.gatunek === (k.gatunek || k.id)) d(k, 'karty', 3.5 + Math.min(3, (t.wys || 5) * .15), t); return W;
  }
  _obrazKarty(k) { return obrazek(k.obraz); }
  odkryj(rodzaj, id) {  
    const S = this.stan[rodzaj], ros = rodzaj === 'karty', k = (ros ? this.dane.zielnik : this.dane.osada).karty.find(q => q.id === id); if (!k || S[id]) return false; S[id] = 1; this.zapis.zapisz();
    this.dymki.odznaka({obraz: ros ? lisc(k, {jesien: this.pora === 'jesien' || this.pora === 'mroz' ? 1 : 0}) : this._obrazKarty(k), nad: 'Nowa strona', tytul: k.nazwa || k.tytul, opis: 'Dotknij, żeby przeczytać', s: 6, klik: () => { if (!this.zajeta) this.ekrany.otworz(ros ? 'zielnik' : 'osada', id); }}); this.wyslij('odkrycie', {rodzaj, id});
    const n = Object.keys(this.stan.karty).length, L = this.dane.historia.okrzyki.karta; if (ros && n % 4 === 1) this._okrzyk(L[(n >> 2) % L.length]); return true;
  }
  prowadz(g, opis = '') { const p = gdzie(this.mapa, g, this.gracz, this.dane.historia); this.slad = p && {p, opis}; this.wyslij('prowadz', {cel: this.slad}); }
   
  aktualizuj(dt, gracz) {
    this.rozkwit.aktualizuj(dt); if (this.scenka.dziala) return this.scenka.krok(dt); if (!gracz) return false; const by = this.gracz; this.gracz = {...gracz}; if (this._czeka) this._odswiez(); if (this.zajeta) return false; this.stan.czas += dt; const krok = by ? odl(gracz, by) : 0, c = this.celTeraz;
    if (this.rozkwitaj && this.stan.kolory.length && krok > .01 && krok < 30) { const r = gracz.tryb === 'pieszo' ? 6 : 8, n = this.rozkwit.posiej(gracz.x, gracz.y, r); if (n) { this.zapis.zapisz(); this.wyslij('rozkwit', {x: gracz.x, y: gracz.y, r, pola: n}); } }
    if (c) { c.droga += Math.min(5, krok); const zi = c.zacz.findIndex(q => typeof q[0] === 'number' ? c.droga > q[0] : (q.p ??= gdzie(this.mapa, q[0].gdzie)) && odl(gracz, q.p) < q[0].r); if (zi >= 0) this._zaczep(c, c.zacz.splice(zi, 1)[0]); const jak = !c.czym || gracz.tryb === c.czym;   if (c.typ === 'dojdz' && c.p && odl(gracz, c.p) < c.r) { if (jak) { this._celGotowy(); return false; } if (!c.zly) { c.zly = true; this.wyslij('zlyWierzchowiec', {czym: c.czym}); } } if (c.typ === 'skoki' && jak && c.p && odl(gracz, c.p) < (c.r || 4.5)) { this.wyslij('skokZaliczony', {nr: c.nr, ile: c.hopki.length, x: c.p.x, y: c.p.y, cichy: c.cichy}); const q = c.okrzyki?.[c.nr]; if (q) { this.dymki.wyczysc(); this._okrzyk(q); } if (++c.nr >= c.hopki.length) { this._celGotowy(); return false; } this._gdzieCel(); this.wyslij('cel', {cel: c}); } }
    if ((this.t += dt) > .12) { this.t = 0; this._co8(gracz); } return false;
  }
   
  _zaczep(c, q) { this._okrzyk(q.slice(1)); const o = q[4]; if (o?.opis) c.opis = this.tekst(o.opis); if (o?.swiat) { c.swiat = {...c.swiat, ...o.swiat}; this._odswiez(); } }
  _co8(g) {
    const S = this.stan, c = this.celTeraz; if ((g.predkosc ?? 0) < 5) for (const q of this.karty) if (!S[q.rodzaj][q.id] && odl(g, q) < q.r) { this.odkryj(q.rodzaj, q.id); break; } if (S.kolory.length) S.osada.o_kolory = 1;
    if (c?.typ === 'karty') { this._gdzieCel(); if (new Set(this.karty.filter(k => k.rodzaj === 'karty' && k.m === c.m && S.karty[k.id]).map(k => k.id)).size >= c.ile) return this._celGotowy(); }
    if (this.slad && odl(g, this.slad.p) < 7) { this.slad = null; this.wyslij('prowadz', {cel: null}); } if (!this.pokazCel) return; const z = this.slad || c; if (!z) return this.dymki.cel(null);
    let kat = null, m = null; if (z.p) { const n = this.nawigator?.(z, g), do_ = n || z.p; m = n ? n.m : odl(z.p, g); if (z.metaP) m = odl(z.metaP, g);   if (z.typ === 'konkurencja' && odl(z.p, g) < 12) m = null; else { kat = (g.kat ?? Math.PI / 2) - Math.atan2(do_.y - g.y, do_.x - g.x); kat = Math.atan2(Math.sin(kat), Math.cos(kat)); } } this.dymki.cel({opis: z.opis, m, kat}, () => { if (!this.zajeta) this.ekrany.otworz('mapa'); });
  }
   
   
  ustawPore(pora) { if (!this.koniec || !this.dane.historia.pory.some(p => p.id === pora)) return false; this.stan.pora = pora; this.zapis.zapisz(); this.wyslij('pora', {pora, wybrana: true}); this._odswiez(); return true; }
  _sprzataj() { this.zeton++; this._rep = null; this.scenka.przerwij(); this.dymki.zamknijRozmowe(); this.dymki.wyczysc(true); this.dymki.cel(null); this.ekrany.zamknij(); this.celTeraz = this.slad = this._obok = null; }
  skoczDo(id, krok = 0) {  
    const S = this.stan, e = this.dane.historia.etapy.find(q => q.id === id); if (!e) return; krok = Math.max(0, Math.min(krok, e.kroki.length - 1)); this._sprzataj(); const st = policz(this.dane, id, krok); Object.assign(S, {etap: id, krok, zrobione: st.zrobione, kolory: st.kolory, pora: st.pora, nieudane: {}, scenki: Object.fromEntries(st.scenki.map(q => [q, 1]))}); this._zajetosc(); this.start();
  }
  odNowa() { this._sprzataj(); this.rozkwit.zTekstu(''); this.zapis.wyczysc(); this.zapis.info = 'nowy'; this._zajetosc(); this.start(); }
  zniszcz() { this._sprzataj(); this.zapis.zniszcz(); this.ekrany.zniszcz(); this.dymki.zniszcz(); this.sl.clear(); }
}
