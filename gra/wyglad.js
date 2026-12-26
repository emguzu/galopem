 
 
 
 
import * as T from '../lib/three.module.js';
import {OX, OY} from '../swiat/kit.js';
import {U as STYL} from '../swiat/styl.js';
import {el} from './hud.js';
import {portret} from '../fabula/rysunki.js';
import {MASCI} from '../postacie/kon.js';
import {MOTORY} from '../postacie/motor.js';
import {BUDOWY} from '../postacie/jezdziec.js';
import {RYSY} from '../postacie/jedenastka.js';
import {POLA, dzieciTeraz, wczytajDzieci, portretDziecka} from '../postacie/dzieci.js';
const K = 'mania3d.wyglad', losuj = L => L[Math.floor(Math.random() * L.length)], {sin, cos, abs, max, min, hypot, PI, exp, atan} = Math;
 
export const PLEC = {
  dziewczynka: {imie: 'Mania', fryzura: 'warkocz', nakrycie: 'toczek', wlosy: '#e3b45c', kask: '#3a2f35', bluza: '#8e2733', spodnie: '#c9b18a', szalik: '#ae2a2f', oczy: '#4d6b7a'},
  chlopiec: {imie: 'Janek', fryzura: 'krotkie', nakrycie: 'gogle', wlosy: '#7a4a2c', kask: '#7a5a44', bluza: '#6d7048', spodnie: '#4b6c92', szalik: 'brak', oczy: '#4a6a52'}};
export const DOMYSLNY = {rasa: 'duzy', masc: 'kasztan', odmiana: 'lysina', grzywa: 'swoja', czaprak: '#2f4a78', oglowie: '#4a2a20', imieKonia: 'Kasztan', plec: 'dziewczynka', skora: '#f2c6a0', ...PLEC.dziewczynka, imieWlasne: '', motor: 'czerwony', kto: 'mania', wzrost: 'sredni', okulary: 'brak', oprawka: '#3a2f35', stroj: 'swoj', buty: 'swoje', kolbuty: '#f0c02e', ozdoba: 'brak', kolOzdoby: '#c9476b', wzor: 'brak', bluza2: '#f0e2c4', nogawki: 'zwykle', rysy: ''};
const SKORY = ['#f7d8bd', '#f2c6a0', '#eab387', '#c98d61', '#a8714c', '#74482f'], WLOSY = ['#e6cf8e', '#e3b45c', '#b5522e', '#7a4a2c', '#5b3524', '#2e2028'], UBRANIA = ['#8e2733', '#d1553c', '#f0a531', '#6d7048', '#3f7f78', '#2f4a78', '#6a4c93', '#c9476b', '#f0e2c4', '#3a2f35'], OPRAWKI = ['#3a2f35', '#2f4a78', '#a8323a', '#6a4c93', '#3f7f78', '#c9a24a', '#e8dcc4'], OCZY = ['#4d6b7a', '#4a6a52', '#5a3b24', '#4a3a30', '#7a6a3a', '#6a6a62'], BUTY = ['#f0c02e', '#c9432f', '#3f7ac0', '#4a8a5a', '#c9476b', '#7a5a44', '#efe6d2'], KASKI = ['#3a2f35', '#7a5a44', ...UBRANIA.slice(1, 9)], SPODNIE = ['#827e76', '#efe0c2', '#c9b18a', '#7a5a44', '#4b6c92', '#4a4f6e', '#39405e'], barwy = L => L.map(k => [k, '', [k]]);
const PASTEL = {swoja: null, jasna: {s: '#efe2c6', k: '#fff8e6'}, ciemna: {s: '#241b26', k: '#4a3438'}, ruda: {s: '#8f3f22', k: '#d8874a'}};
export const LISTY = {
  ja: [
    ['plec', 'Kim jestem?', [['dziewczynka', 'Dziewczynka'], ['chlopiec', 'Chłopiec']]],
    ['wzrost', 'Jaki wzrost?', [['maluch', 'Maluch'], ['maly', 'Mały'], ['sredni', 'Średni'], ['duzy', 'Duży'], ['nastolatka', 'Największy']]],
    ['fryzura', 'Fryzura', [['warkocz', 'Warkocz'], ['dwa', 'Dwa warkocze'], ['kucyk', 'Kucyk'], ['krotkie', 'Krótkie'], ['puszek', 'Czupryna'], ['loki', 'Loki'], ['bob', 'Do brody'], ['zaczesane', 'Zaczesane'], ['potargane', 'Potargane'], ['dluzsze', 'Za uszy'], ['grzywka', 'Z grzywką'], ['proste', 'Długie proste'], ['kucyk_wysoki', 'Wysoki kucyk'], ['dwa_kucyki', 'Dwa kucyki'], ['krecone', 'Kręcone'], ['maluch', 'Jak maluch'], ['jezyk', 'Na jeżyka'], ['prosta_grzywka', 'Prosta grzywka'], ['rwana', 'Postrzępiona'], ['na_bok', 'Na bok'], ['falowane', 'Falowane'], ['gladkie', 'Gładko do tyłu'], ['meszek', 'Meszek']]], ['wlosy', 'Kolor włosów', barwy(WLOSY)],
    ['nakrycie', 'Na głowie', [['toczek', 'Kask'], ['gogle', 'Gogle'], ['czapka', 'Czapka'], ['pirat', 'Kapelusz pirata'], ['brak', 'Nic']]], ['kask', 'Kolor kasku, gogli i czapki', barwy(KASKI)], ['skora', 'Kolor skóry', barwy(SKORY)],
    ['oczy', 'Kolor oczu', barwy(OCZY)], ['okulary', 'Okulary', [['brak', 'Bez okularów'], ['okragle', 'Okrągłe'], ['prostokatne', 'Prostokątne'], ['duze', 'Duże'], ['kocie', 'Kocie']]], ['oprawka', 'Kolor okularów', barwy(OPRAWKI)],
    ['stroj', 'Ubranie', [['swoj', 'Do jazdy'], ['bluza', 'Bluza'], ['koszulka', 'Koszulka'], ['sukienka', 'Sukienka'], ['ogrodniczki', 'Ogrodniczki']]],
    ['bluza', 'Kolor ubrania', barwy(UBRANIA)], ['wzor', 'Wzór na bluzie', [['brak', 'Gładka'], ['paski', 'Paski'], ['raglan', 'Inne rękawy'], ['kotek', 'Kotek'], ['dinozaur', 'Dinozaur'], ['stokrotki', 'Stokrotki'], ['serce', 'Serce'], ['podkowa', 'Podkowa']]], ['bluza2', 'Drugi kolor', barwy(['#f0e2c4', '#3a2f35', '#c9432f', '#f0c02e', '#3f7ac0', '#4a8a5a', '#c9476b'])], ['spodnie', 'Spodnie', barwy(SPODNIE)], ['nogawki', 'Jakie spodnie', [['zwykle', 'Zwykłe'], ['szerokie', 'Szerokie'], ['krotkie', 'Krótkie'], ['wstawki', 'Kolorowe kolana']]], ['szalik', 'Szalik', [['brak', 'Bez szalika'], ...barwy(['#efe3c8', '#f2b632', '#ae2a2f', '#3f7f78', '#c9476b'])]],
    ['buty', 'Buty', [['swoje', 'Zwykłe'], ['trampki', 'Trampki'], ['kalosze', 'Kalosze']]], ['kolbuty', 'Kolor trampek i kaloszy', barwy(BUTY)], ['ozdoba', 'We włosach', [['brak', 'Nic'], ['opaska', 'Opaska'], ['kokarda', 'Kokarda'], ['wianek', 'Wianek']]], ['kolOzdoby', 'Kolor ozdoby', barwy(['#c9476b', '#c9432f', '#f0c02e', '#3f7f78', '#6a4c93', '#f0e2c4'])]],
  kon: [
    ['rasa', 'Jaki duży?', [['duzy', 'Duży koń'], ['kuc', 'Kucyk'], ['szetland', 'Malutki']]],
    ['masc', 'Kolor konia', Object.keys(MASCI).map(k => [k, {kasztan: 'Rudy', siwy: 'Szary w kropki', srokaty: 'Łaciaty', gniady: 'Brązowy', kary: 'Czarny', bulany: 'Piaskowy', izabelowaty: 'Złoty', myszaty: 'Myszka'}[k] || k, [MASCI[k].s, MASCI[k].g2]])],
    ['grzywa', 'Grzywa i ogon', [['swoja', 'Zwykła'], ['jasna', 'Jasna', ['#efe2c6']], ['ciemna', 'Ciemna', ['#241b26']], ['ruda', 'Ruda', ['#a84f2a']]]],
    ['odmiana', 'Biały znak na pysku', [['brak', 'Bez znaku'], ['gwiazdka', 'Gwiazdka'], ['strzalka', 'Kreska'], ['lysina', 'Szeroki pas']]],
    ['czaprak', 'Kocyk pod siodłem', barwy(UBRANIA)], ['oglowie', 'Paski na głowie', barwy(['#4a2a20', '#2b2430', '#8a4b28', '#a8323a'])]],
  motor: [['motor', 'Kolor motoru', Object.keys(MOTORY).map(k => [k, {czerwony: 'Czerwony', morski: 'Morski', sloneczny: 'Żółty', zielony: 'Zielony'}[k] || k, [MOTORY[k].k, MOTORY[k].a]])]]};
 
const opcje = (k, O) => k === 'nakrycie' && !globalThis.gra?.siwobrody?.get?.('kapelusz') ? O.filter(q => q[0] !== 'pirat') : O;
const POZWOLONE = {}; for (const L of Object.values(LISTY)) for (const [k, , o] of L) POZWOLONE[k] = o.map(q => q[0]); POZWOLONE.rysy = ['', ...Object.keys(RYSY)];
const BARWNE = new Set(Object.values(LISTY).flat().filter(l => l[2].some(q => /^#/.test(q[0]))).map(l => l[0])), dobra = (k, v) => POZWOLONE[k].includes(v) || BARWNE.has(k) && /^#[0-9a-f]{6}$/i.test(v || '');  
const imie = (t, d) => (String(t ?? '').replace(/[^\p{L}\p{N} '-]/gu, '').trim().slice(0, 14)) || d;
 
export function wczytajWyglad() { const W = {...DOMYSLNY}; try { const q = JSON.parse(localStorage.getItem(K)) || {}; for (const k in W) if (POZWOLONE[k] ? dobra(k, q[k]) : typeof q[k] === 'string') W[k] = q[k]; if (q.oczy === undefined) W.oczy = PLEC[W.plec].oczy; if (W.kto === 'mania' && W.wlosy === '#d9a24a') W.wlosy = DOMYSLNY.wlosy;   if (q.kto === undefined) W.kto = q.plec !== 'chlopiec' && (q.imie ?? 'Mania') === 'Mania' ? 'mania' : ''; const d = W.kto && q.imieWlasne === '' && q.imie || PLEC[W.plec].imie; if (q.imie === undefined) W.imie = d; W.imie = imie(W.imie, d); W.imieKonia = imie(W.imieKonia, DOMYSLNY.imieKonia); if (q.imieWlasne === undefined && W.imie !== d) W.imieWlasne = 'tak'; } catch {   } return W; }
export const zapiszWyglad = W => { try { localStorage.setItem(K, JSON.stringify(W)); } catch {   } };
export const opcjeKonia = W => ({rasa: W.rasa, masc: W.masc, odmiany: [...(W.masc === 'srokaty' ? ['srokacz'] : []), ...(W.odmiana === 'brak' ? [] : [W.odmiana]), ...(W.odmiana === 'lysina' && W.masc !== 'srokaty' ? ['skarpety'] : [])], ...(PASTEL[W.grzywa] ? {grzywa: PASTEL[W.grzywa]} : {}), czaprak: W.czaprak, oglowie: W.oglowie});
 
export const opcjeJezdzca = (W, stroj) => {
  const ch = W.plec === 'chlopiec', o = {stroj: stroj || (ch ? 'gutek' : 'mania'), skora: W.skora, wlosy: W.wlosy, fryzura: W.fryzura, kask: W.kask, pasek: {'#f0e2c4': '#2f4a78', '#3a2f35': '#4c3f44'}[W.kask] || '#f0e2c4', bluza: W.bluza};
  o.oczy = W.oczy; o.wzrost = W.wzrost; if (ch) o.rzesy = false; if (W.rysy) { o.rysy = W.rysy; o.piegi = false; if (W.rysy === 'roza') Object.assign(o, {wargi: '#c8706a', golf: W.stroj === 'swoj' ? '#3b3237' : undefined, kolczyki: '#e0b64a'}); if (W.rysy === 'witek' && !stroj) o.bidon = '#7fc4e6'; if (W.rysy === 'witek' || W.rysy === 'jurek') o.brwi = '#b8925a'; else o.brwi = '#' + [1, 3, 5].map(i => Math.round(parseInt(W.wlosy.slice(i, i + 2), 16) * .74).toString(16).padStart(2, '0')).join(''); if (W.rysy === 'roza') o.buty = '#54382c'; } if (stroj) return o; if (ch) o.budowa = 'chlopiec'; if (W.okulary !== 'brak') Object.assign(o, {okulary: W.okulary, oprawki: W.oprawka}); if (W.ozdoba !== 'brak') Object.assign(o, {ozdoba: W.ozdoba, kolOzdoby: W.kolOzdoby}); if (W.stroj !== 'swoj') Object.assign(o, {kroj: W.stroj === 'bluza' ? null : W.stroj, wstawka: null, rekawice: null, but: 'trzewik', buty: '#7a6148'}); if (W.buty !== 'swoje') Object.assign(o, {but: W.buty === 'kalosze' ? 'kalosze' : 'trzewik', buty: W.kolbuty}); Object.assign(o, {nakrycie: W.nakrycie, spodnie: W.spodnie, szalik: W.szalik === 'brak' ? null : W.szalik});
  if (W.buty === 'trampki') o.podeszwa = '#efe8da'; if (W.nogawki !== 'zwykle') o.nogawki = W.nogawki; o.bluza2 = W.bluza2; if (W.wzor !== 'brak' && (ch || W.stroj !== 'swoj')) { o.wzor = W.wzor; if (W.wzor === 'paski') o.wstawka = W.bluza2; } return o;
};
 
export const maluch = W => W.wzrost === 'maluch';
const OPIEKUN = {...DOMYSLNY};
 
export function zrobJezdzca(MODELE, W, stroj, bezMalego = false) {
  if (!maluch(W)) { if (stroj || W.nakrycie === 'toczek') return MODELE.jezdziec(opcjeJezdzca(W, stroj));  
    const j = MODELE.jezdziec(opcjeJezdzca({...W, nakrycie: 'toczek', ozdoba: 'brak'})), n = MODELE.jezdziec(opcjeJezdzca(W)); if (!j.jezdziec || !n.jezdziec) return n; const grupa = new T.Group(); grupa.name = 'jezdziec'; grupa.add(j.grupa, n.grupa); j.grupa.visible = false; let akt = n;
    return {grupa, get kotwice() { return akt.kotwice; }, get jezdziec() { return akt.jezdziec; }, wKasku: j, bezKasku: n, bezGlowy(b) { j.bezGlowy(b); n.bezGlowy(b); }, mina(m) { j.mina(m); n.mina(m); }, zniszcz() { j.zniszcz(); n.zniszcz(); }, set naKrok(f) { j.naKrok = n.naKrok = f; }, get naKrok() { return n.naKrok; },
      ustaw(s, dt, poza = 'pieszo', cele) { const a = poza === 'kon' ? j : n; if (a !== akt) { a.grupa.visible = true; akt.grupa.visible = false; akt = a; } a.ustaw(s, dt, poza, cele); return this; }}; }
  const duzy = MODELE.jezdziec(opcjeJezdzca(OPIEKUN, stroj)); if (stroj || !duzy.jezdziec) return duzy;
  const maly = MODELE.jezdziec(opcjeJezdzca(W)), grupa = new T.Group(), v = new T.Vector3(); grupa.name = 'jezdziec'; grupa.add(duzy.grupa, maly.grupa); duzy.grupa.visible = false; let akt = maly;
  return {grupa, get kotwice() { return akt.kotwice; }, get jezdziec() { return akt.jezdziec; }, maly, duzy, bezGlowy(b) { duzy.bezGlowy(b); maly.bezGlowy(b); }, mina(m) { duzy.mina(m); maly.mina(m); }, zniszcz() { duzy.zniszcz(); maly.zniszcz(); }, set naKrok(f) { duzy.naKrok = maly.naKrok = f; }, get naKrok() { return maly.naKrok; },
    ustaw(s, dt, poza = 'pieszo', cele) {
      const jedzie = poza === 'kon' || poza === 'motor'; akt = jedzie ? duzy : maly; duzy.grupa.visible = jedzie; if (!jedzie) { maly.grupa.visible = true; maly.grupa.position.set(0, 0, 0); maly.grupa.quaternion.identity(); maly.ustaw(s, dt, poza, cele); return this; }
      duzy.ustaw(s, dt, poza, cele); const w = maly.grupa.visible = poza === 'kon' && !bezMalego && (s.wsiada ?? 1) > .6; if (!w) return this; const S = duzy.jezdziec.grupa; maly.grupa.quaternion.copy(S.quaternion); maly.grupa.position.copy(S.position).add(v.set(.2, -.2, 0).applyQuaternion(S.quaternion)); maly.jezdziec.grupa.position.set(0, 0, 0); maly.jezdziec.grupa.quaternion.identity(); maly.jezdziec.update(dt, {mode: 'horse', speed: Math.abs(s.v || 0), turn: s.skret, mood: 'radosc'}); return this; }};
}
export const opcjeMotoru = W => ({barwy: W.motor});
 
export function wolacz(n) { if (/((n|s|z|c|k)i|[jl])a$/i.test(n)) return n.replace(/a$/, 'u'); if (/a$/.test(n)) return n.replace(/a$/, 'o'); return n; }
 
export const zastepca = (W, kto) => kto === 'gutek' && W?.kto === 'gutek' ? 'mania' : kto === 'witek' && W?.kto === 'witek' ? 'jurek' : null;
export const opcjeZastepcy = id => { const d = dzieciTeraz().find(q => q.id === id); return d ? {...opcjeJezdzca({...DOMYSLNY, ...d}), piegi: !!d.piegi} : {stroj: 'mania'}; };
export const imiona = W => ({gracz: W.imie, graczu: wolacz(W.imie), kon: W.imieKonia, brat: zastepca(W, 'gutek') ? 'Mania' : 'Gutek', maluch: zastepca(W, 'witek') ? 'Jurek' : 'Witek'});
 
const dymek = id => m => { const d = {...DOMYSLNY, ...dzieciTeraz().find(q => q.id === id)}; return portret('gracz', m, {bluza: d.bluza, wlosy: d.wlosy, skora: d.skora, kask: d.kask, krotkie: id !== 'mania', oczy: d.oczy, nakrycie: d.nakrycie}); };
export const portrety = W => ({...(zastepca(W, 'gutek') ? {gutek: dymek('mania')} : {}), ...(zastepca(W, 'witek') ? {witek: dymek('jurek')} : {}), gracz: m => portret('gracz', m, {bluza: W.bluza, wlosy: W.wlosy, skora: W.skora, kask: W.kask, krotkie: ['krotkie', 'puszek', 'zaczesane', 'potargane', 'krecone', 'maluch', 'jezyk', 'prosta_grzywka', 'rwana', 'na_bok', 'meszek'].includes(W.fryzura), okulary: W.okulary !== 'brak' && W.nakrycie !== 'gogle' ? W.oprawka : undefined, oczy: W.oczy, nakrycie: W.nakrycie}), kon: m => portret('kon', m, {masc: MASCI[W.masc].s, grzywa: PASTEL[W.grzywa]?.s || MASCI[W.masc].g})});

const GLOWA = new Set(['fryzura', 'wlosy', 'nakrycie', 'kask', 'skora', 'oczy', 'okulary', 'oprawka', 'ozdoba', 'kolOzdoby']);
const TWARZ = {
  dziewczynka: '<path d="M14 27C8 38 9 45 13 49M50 27c6 11 5 18 1 22" fill="none" stroke="#2b2036" stroke-width="12" stroke-linecap="round"/><path d="M14 27C8 38 9 45 13 49M50 27c6 11 5 18 1 22" fill="none" stroke="#e3b45c" stroke-width="8" stroke-linecap="round"/><path d="M9 48h8M47 48h8" stroke="#f2b632" stroke-width="5" stroke-linecap="round"/><ellipse cx="32" cy="35" rx="16" ry="18" fill="#f2c6a0" stroke="#2b2036" stroke-width="2.5"/><path d="M12 30C12 14 21 7 32 7s20 7 20 23c-12-5-28-5-40 0z" fill="#3a2f35" stroke="#2b2036" stroke-width="2.5"/>',
  chlopiec: '<ellipse cx="32" cy="37" rx="16" ry="18" fill="#f2c6a0" stroke="#2b2036" stroke-width="2.5"/><path d="M14 30l-5-9 8 1-1-11 9 5 5-11 6 10 9-6v11l9 0-6 10c-10-5-24-5-34 0z" fill="#7a4a2c" stroke="#2b2036" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 26c12-5 24-5 36 0" fill="none" stroke="#2b2036" stroke-width="5"/><circle cx="24.500" cy="24" r="6.500" fill="#b9d6d8" stroke="#2b2036" stroke-width="2.5"/><circle cx="39.500" cy="24" r="6.500" fill="#b9d6d8" stroke="#2b2036" stroke-width="2.5"/>'};
const twarz = p => `<svg viewBox="0 0 64 58" aria-hidden="true">${TWARZ[p]}<circle cx="26" cy="39" r="2.6" fill="#2b2036"/><circle cx="38" cy="39" r="2.6" fill="#2b2036"/><path d="M27 46c3 3 7 3 10 0" fill="none" stroke="#2b2036" stroke-width="2.5" stroke-linecap="round"/></svg>`;

export class Kreator {
  constructor(gra, o) {
    Object.assign(this, {gra, zakl: 'ja', wl: false, blisko: false, kat: 0, c: {}, pam: {}, wym: {ja: {r: .6, h: 1.75}, kon_duzy: {r: 1.7, h: 2.75}, kon_kuc: {r: 1.45, h: 2.45}, kon_szetland: {r: 1.2, h: 2.2}, motor: {r: 1.2, h: 2}}}, o);
    const nowe = () => { if (this.wl) this.przelicz(true); }; addEventListener('resize', nowe); addEventListener('orientationchange', () => setTimeout(nowe, 300)); window.visualViewport?.addEventListener('resize', nowe); window.visualViewport?.addEventListener('scroll', nowe);
  }
   
  otworz(zakl = 'ja') {
    const J = this.J, b = this.byl = {stan: this.gra.stan, tryb: J.tryb, ostatni: J.ostatni, jakWolny: J.jakWolny, P: {}}; for (const k of ['kon', 'motor', 'pieszy']) b.P[k] = [J[k].x, J[k].y, J[k].kat];
    this.zakl = zakl; this.wl = true; this.blisko = false; this.m = this.wybierzMiejsce(J.a.x, J.a.y); this.poza(); this.rysuj();
  }
  zamknij() {
    if (!this.wl) return; document.activeElement?.blur?.(); this.wl = false; zapiszWyglad(this.gra.wyglad); this.hud.zamknij(); const J = this.J, b = this.byl; J.ustaw(...b.P[b.tryb === 'pieszo' ? 'pieszy' : b.tryb], b.tryb); for (const k in b.P) J[k].ustaw(...b.P[k]);
    J.ostatni = b.ostatni; J.jakWolny = b.jakWolny; J.zabierz(); this.odNowa(); this.kam.clearViewOffset(); this.ekran = this.panel = this.lista = null; this.cien(); this.koniec(b);
  }
   
  poza() { const {J, m} = this; if (this.zakl === 'ja') J.ostatni = 'kon';   this.kat = m.k - {ja: .32, kon: .85, motor: .8}[this.zakl]; J.ustaw(m.x, m.y, this.kat, this.zakl === 'ja' ? 'pieszo' : this.zakl); J.zabierz(); this.odNowa(); this.cien(); this.mierz = .8; this.zimny = true; }
   
  wybierzMiejsce(x0, y0) {
    const sw = this.sw, S = STYL.uSlonce?.value, ls = S ? hypot(S.x, S.z) || 1 : 1, sx = S ? S.x / ls : 0, sy = S ? -S.z / ls : 0, D = 7.2, R = [];
    for (const t of this.gra.rosliny?.T || []) { if (!t.M || t.wys < .3) continue; const M = t.M; for (let i = 0; i < M.length; i += 16) { const x = M[i + 12] + OX, y = OY - M[i + 14]; if (abs(x - x0) > 40 || abs(y - y0) > 40) continue; const s = hypot(M[i], M[i + 1], M[i + 2]), h = t.wys * hypot(M[i + 4], M[i + 5], M[i + 6]); if (h > .5) R.push([x, y, t.typ === 'drzewo' ? .5 + .13 * t.szer * s : .42 * t.szer * s]); } }
    const czysto = (x, y, r) => { for (const p of R) if (hypot(p[0] - x, p[1] - y) < p[2] + r) return false; for (const o of sw.przyPrzeszkodach(x, y)) if (hypot(o.x - x, o.y - y) < o.pol + r) return false; return true; };
    let naj = null; for (let r = 0; r <= 30; r += 3) { if (naj && naj.ok > 1.2 - r * .05) break; for (let i = 0, n = r ? 6 + r / 1.5 | 0 : 1; i < n; i++) {
      const u = i / n * 2 * PI, x = x0 + cos(u) * r, y = y0 + sin(u) * r, z = sw.grunt(x, y); if (sw.woda(x, y) > z - .1 || sw.naDeskach(x, y, z) || !czysto(x, y, 1.7)) continue;
      let sp = 0, zle = false; for (let j = 0; j < 8 && !zle; j++) { const a = j * PI / 4, X = x + cos(a) * 1.7, Y = y + sin(a) * 1.7; sp = max(sp, abs(sw.grunt(X, Y) - z)); zle = sw.odSciany(X, Y).d < .5; } if (zle || sp > .7) continue;
      for (let j = 0; j < 16; j++) { const k = j * PI / 8, c = cos(k), q = sin(k); let wolna = true; for (let d = 1.8; d <= D && wolna; d += .6) { const X = x + c * d, Y = y + q * d; wolna = sw.odSciany(X, Y).d > .45 && sw.grunt(X, Y) < z + .5 && czysto(X, Y, .5); } if (!wolna) continue; const ok = 1.4 - r * .05 - sp * 2 + (c * sx + q * sy) * .8; if (!naj || ok > naj.ok) naj = {ok, x, y, k}; }
    } }
    return naj || {x: x0, y: y0, k: this.J.a.kat + .6, ok: -9};
  }
   
  model() { const G = this.G; return this.zakl === 'ja' ? [G.jezdziec] : this.zakl === 'kon' ? [G.kon, G.jezdziec] : [G.motor, G.cross]; }
   
  wymiary() {
    const p = new T.Vector3(), g = new T.Vector3(this.m.x - OX, this.J.a.z, OY - this.m.y); let r = .3, h = .5;
    for (const m of this.model()) { m.grupa.updateWorldMatrix(true, true); m.grupa.traverse(q => { if (!q.isMesh || q.userData.kontur) return; const n = q.geometry.attributes.position.count; for (let i = 0; i < n; i += 11) { q.getVertexPosition(i, p); p.applyMatrix4(q.matrixWorld).sub(g); const d = hypot(p.x, p.z); if (d < 4 && p.y < 5) { r = max(r, d); h = max(h, p.y); } } }); } return {r, h};
  }
   
  przelicz(zimny) {
    if (!this.panel) return; const E = this.ekran, v = window.visualViewport, W = innerWidth, H = innerHeight, kl = !!v && document.activeElement?.tagName === 'INPUT' && H - v.height > 120; E.style.top = kl ? v.offsetTop + 'px' : ''; E.style.height = kl ? v.height + 'px' : ''; E.style.bottom = kl ? 'auto' : ''; E.classList.toggle('klaw', kl);
    const c = getComputedStyle(E), g = q => parseFloat(c[q]) || 0, e = E.getBoundingClientRect(), p = this.panel.getBoundingClientRect(), bok = p.width < e.width * .6;
    const w = this.wolne = {x0: bok ? p.right : e.left + g('paddingLeft'), y0: e.top + g('paddingTop'), x1: e.right - g('paddingRight'), y1: bok ? e.bottom - g('paddingBottom') : p.top, W, H}; if (zimny) this.zimny = true; this.znak.style.left = (w.x0 + w.x1) / 2 - e.left + 'px'; this.znak.style.top = w.y1 - e.top - 32 + 'px';
  }
   
  kadr(dt) {
    const {kam, m, c} = this; if (!this.wolne) return; if (this.wolne.W !== innerWidth || this.wolne.H !== innerHeight) this.przelicz(true); const w = this.wolne;
    const ktory = this.zakl === 'kon' ? 'kon_' + this.gra.wyglad.rasa : this.zakl; if (this.mierz > 0 && (this.mierz -= min(dt, .1)) <= 0) { const n = this.wymiary(), s = this.wym[ktory]; if (abs(n.h - s.h) > .06 || abs(n.r - s.r) > .1) this.wym[ktory] = n;   }   const q = this.wym[ktory];
    const bl = this.blisko && this.zakl === 'ja', hh = bl ? .4 : q.h / 2 + (this.zakl === 'ja' ? .04 : .1), hw = bl ? .45 : q.r, D = {ja: 5, kon: 7, motor: 6}[this.zakl], sk = min((w.x1 - w.x0 - 20) / 2 / hw, (w.y1 - w.y0 - 46) / 2 / hh), C = {cel: bl ? q.h - min(.34, q.h * .27) : q.h / 2, t: innerHeight / 2 / (sk * (D - (bl ? .2 : q.r * .75))), x: (w.x0 + w.x1) / 2, y: (w.y0 + w.y1 - 26) / 2};
    const u = this.zimny || c.t === undefined ? 1 : 1 - exp(-dt * 6); for (const k in C) c[k] = u === 1 || abs(C[k] - c[k]) < (k === 'x' || k === 'y' ? .3 : .0015) ? C[k] : c[k] + (C[k] - c[k]) * u;
    const z = this.J.a.z, X = m.x + cos(m.k) * D, Y = m.y + sin(m.k) * D, Z = max(z + (this.zakl === 'ja' ? 1.25 : 1.7), this.sw.grunt(X, Y) + .6);
    kam.position.set(X - OX, Z, OY - Y); kam.up.set(0, 1, 0); kam.lookAt(m.x - OX, z + c.cel, OY - m.y); kam.fov = 2 * atan(c.t) * 180 / PI; kam.setViewOffset(innerWidth, innerHeight, innerWidth / 2 - c.x, innerHeight / 2 - c.y, innerWidth, innerHeight); kam.updateMatrixWorld();
    if (this.zimny) { this.zimny = false; this.gra.rosliny?.aktualizuj(kam, true); this.cien(); }
    const op = this.gra.op; if (op?.akt) for (const a of op.akt.values()) a.m.grupa.visible = false; if (op?.rek?.znak) op.rek.znak.visible = false; if (this.zakl === 'ja') this.G.kon.grupa.visible = this.G.motor.grupa.visible = false;
  }
   
  zmien(k, v) { const W = this.gra.wyglad; this.blisko = GLOWA.has(k); this.ekran.classList.toggle('blisko', this.blisko); if (W[k] === v) return; if (k === 'kto') this.zmienKto(v); else if (k === 'plec') this.zmienPlec(v); else W[k] = v; zapiszWyglad(W); this.graj('klik'); clearTimeout(this.t); this.t = setTimeout(() => this.odswiez(k), 30); }
   
  zmienPlec(v) { const W = this.gra.wyglad, pola = [...Object.keys(PLEC[v]).filter(q => q !== 'imie'), 'kto', 'rysy', 'wzor', 'nogawki', ...(W.imieWlasne ? [] : ['imie'])]; this.pam[W.plec] = Object.fromEntries(pola.map(q => [q, W[q]])); const n = this.pam[v] || {...PLEC[v], kto: v === 'dziewczynka' && !W.imieWlasne ? 'mania' : '', rysy: '', wzor: 'brak', nogawki: 'zwykle'}; W.plec = v; for (const q of pola) if (n[q] !== undefined) W[q] = n[q]; if (!W.imieWlasne) this.naImie(); }
   
  zmienKto(id) { const W = this.gra.wyglad, d = dzieciTeraz().find(q => q.id === id); W.kto = d ? id : ''; if (!d) return; this.pam = {}; for (const p of POLA) if (d[p] !== undefined && dobra(p, d[p])) W[p] = d[p]; W.imie = imie(d.imie, W.imie); W.imieWlasne = ''; this.naImie(); }
  rzadDzieci() {
    const L = dzieciTeraz(); if (!L.length) return null; const W = this.gra.wyglad, r = el('div', 'wopc dzieci'); r.setAttribute('role', 'group'); r.setAttribute('aria-label', 'Kto jedzie?');
    for (const d of [...L, {id: '', imie: 'Ktoś inny'}]) { const ma = d.id ? W.kto === d.id : !L.some(q => q.id === W.kto), b = el('button', 'dziecko' + (ma ? ' ma' : '')); b.dataset.k = 'kto'; b.dataset.v = d.id; b.setAttribute('aria-pressed', ma); if (d.id) { const i = el('img'); i.src = portretDziecka(d.id); i.alt = ''; i.draggable = false; b.append(i); } else b.append(el('b', '', '?')); b.append(el('span', '', d.imie)); b.onclick = () => { this.zmien('kto', d.id); for (const q of r.children) { q.classList.toggle('ma', q === b); q.setAttribute('aria-pressed', q === b); } }; r.append(b); }
    return el('div', 'wrz', el('span', '', 'Kto jedzie?'), r);
  }
  odswiez(k) { if (!this.wl) return; const z = this.zakl; if (z === 'ja') { this.wymien('cross'); this.wymien('jezdziec'); } else this.wymien(z); this.odNowa(); this.cien(); if (['plec', 'rasa', 'los', 'kto', 'wzrost', 'fryzura', 'nakrycie'].includes(k)) this.mierz = .8; if (k === 'plec' || k === 'los' || k === 'kto') this.wypelnij(); }
  pole(k, nazwa) {
    const W = this.gra.wyglad, i = el('input', 'imie'); i.value = W[k]; i.maxLength = 14; i.autocomplete = 'off'; i.spellcheck = false; i.enterKeyHint = 'done'; i.setAttribute('aria-label', nazwa); i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); });
    i.addEventListener('change', () => { const d = k === 'imie' ? dzieciTeraz().find(q => q.id === W.kto)?.imie || PLEC[W.plec].imie : DOMYSLNY[k], v = imie(i.value, ''); W[k] = i.value = v || d; if (k === 'imie') W.imieWlasne = v ? 'tak' : ''; zapiszWyglad(W); this.naImie(); });
    i.addEventListener('focus', () => { this.blisko = false; }); i.addEventListener('blur', () => { scrollTo(0, 0); setTimeout(() => this.wl && this.przelicz(true), 60); }); const r = el('label', 'wrz pimie', el('span', '', nazwa), i); i.addEventListener('focus', () => r.classList.add('pisze')); i.addEventListener('blur', () => r.classList.remove('pisze')); return r;
  }
  wypelnij() {
    const W = this.gra.wyglad, L = this.lista, prz = this.rysZ === this.zakl ? L.scrollTop : 0; this.rysZ = this.zakl; L.replaceChildren(); if (this.zakl === 'kon') L.append(this.pole('imieKonia', 'Imię konia'));
    if (this.zakl === 'ja') { const r = this.rzadDzieci(); if (r) L.append(r); }
    for (let [k, n, O] of LISTY[this.zakl]) { O = opcje(k, O); if (BARWNE.has(k) && /^#/.test(W[k]) && !O.some(q => q[0] === W[k])) O = [...O, [W[k], '', [W[k]]]];  
      const r = el('div', 'wopc' + (k === 'plec' ? ' plec' : '')); r.setAttribute('role', 'group'); r.setAttribute('aria-label', n);
      O.forEach(([id, t, kol], i) => { const b = el('button', (kol && !t ? 'barwa' : 'nazwa') + (W[k] === id ? ' ma' : '')); b.dataset.k = k; b.dataset.v = id; b.setAttribute('aria-pressed', W[k] === id); if (k === 'plec') b.innerHTML = twarz(id); if (kol) { const p = el('i', 'plamka'); p.style.background = kol.length > 1 ? `linear-gradient(115deg,${kol[0]} 60%,${kol[1]} 61%)` : kol[0]; b.append(p); } if (t) b.append(el('span', '', t)); else b.setAttribute('aria-label', n + ' ' + (i + 1)); b.onclick = () => { this.zmien(k, id); for (const q of r.children) { q.classList.toggle('ma', q === b); q.setAttribute('aria-pressed', q === b); } }; r.append(b); });
      L.append(el('div', 'wrz', el('span', '', n), r)); if (k === 'plec') L.append(this.pole('imie', 'Moje imię'));
    } L.scrollTop = prz; { const m = prz ? null : L.querySelector('.dziecko.ma:not([data-v=""])'), a = m?.getBoundingClientRect(), b = L.getBoundingClientRect(); if (a && a.top + a.height * .75 > b.bottom) L.scrollTop += a.bottom - b.bottom + 12; }   this.wiecejWidac?.(); if (this.znak) this.przelicz(false);
  }
  zakladka(id) { if (id === this.zakl) return; this.zakl = id; this.blisko = false; this.graj('klik'); this.poza(); for (const b of this.zak.children) { b.className = b.dataset.z === id ? 'ma' : ''; b.setAttribute('aria-pressed', b.dataset.z === id); } this.wypelnij(); }
  losuj() { const W = this.gra.wyglad; for (const [k, , O] of LISTY[this.zakl]) if (k !== 'plec' && k !== 'wzrost') W[k] = losuj(opcje(k, O))[0]; zapiszWyglad(W); this.graj('wybierz'); this.blisko = false; this.odswiez('los'); }
  rysuj() {
    const h = this.hud, L = this.lista = el('div', 'wlista'); this.rysZ = null;
    this.zak = el('div', 'wzakl', ...[['ja', 'Ja'], ['kon', 'Koń'], ['motor', 'Motor']].map(([id, n]) => { const b = el('button', id === this.zakl ? 'ma' : '', n); b.dataset.z = id; b.setAttribute('aria-pressed', id === this.zakl); b.onclick = () => this.zakladka(id); return b; }));
      const dol = el('div', 'wdol'), str = el('button', '', '▾'); str.setAttribute('aria-label', 'Pokaż więcej'); str.onclick = () => { this.graj('klik'); L.scrollBy({top: L.clientHeight * .8, behavior: 'smooth'}); }; dol.append(str); this.wiecejWidac = () => dol.classList.toggle('jest', L.scrollHeight - L.scrollTop - L.clientHeight > 40); L.addEventListener('scroll', this.wiecejWidac, {passive: true});
    this.panel = h.karta('plansza wyglad', this.zak, L, dol, el('div', 'rzad', h.duzy('Losuj', () => this.losuj()), h.duzy('Gotowe', () => this.zamknij(), 'ceg'))); const E = this.ekran = h.ekran(this.panel); E.classList.add('wybieranie'); E.append(this.znak = el('div', 'wobroc', '↔ obróć palcem')); this.wypelnij(); wczytajDzieci().then(q => { if (q.length && this.wl && this.lista === L && !L.querySelector('.dzieci')) this.wypelnij(); });
      E.addEventListener('touchstart', e => { if (e.target === E) e.preventDefault(); }, {passive: false}); let px = null; E.addEventListener('pointerdown', e => { if (e.target !== E) return; document.activeElement?.blur?.(); px = e.clientX; try { E.setPointerCapture(e.pointerId); } catch {   } }); E.addEventListener('pointermove', e => { if (px === null) return; this.kat += (e.clientX - px) * .011; px = e.clientX; this.znak.classList.add('nie'); this.cien(); }); for (const n of ['pointerup', 'pointercancel']) E.addEventListener(n, () => { px = null; });
      let py = null; this.panel.addEventListener('touchstart', e => { py = e.touches.length === 1 && !L.contains(e.target) ? e.touches[0].clientY : null; }, {passive: true}); this.panel.addEventListener('touchmove', e => { if (py === null) return; const y = e.touches[0].clientY; L.scrollTop += py - y; py = y; }, {passive: true});
    this.przelicz(true);
  }
}
