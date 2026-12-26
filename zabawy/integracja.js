 
 
 
 
import {Starty} from '../gra/efekty.js';
import {GRY, gra as znajdz, start, najlepsze, NAZWY_POZIOMOW} from './index.js';
import {dolozCss} from './silnik.js';
const PODK = '<path d="M5 3C1 9 1 22 9 27c4 2 8 2 12 0C29 22 29 9 25 3l-6 2c4 6 4 13 0 16-2 1-6 1-8 0-4-3-4-10 0-16z"/>';
const el = (t, k = '', ...d) => { const e = document.createElement(t); if (k) e.className = k; e.append(...d.filter(q => q != null)); return e; };
const podk = n => { const d = el('div', 'podk'); for (let i = 0; i < 3; i++) { const q = document.createElement('div'); q.innerHTML = `<svg viewBox="0 0 30 32" class="${n > i ? 'ma' : ''}" aria-hidden="true">${PODK}</svg>`; d.append(q.firstChild); } return d; };
 
export const MIEJSCA = [
  {id: 'kowal', nazwa: 'Kowal: uderzaj w żar', x: 155.2, y: 200.3},
  {id: 'podkowy', nazwa: 'Rzut podkową', x: 172, y: 203},
  {id: 'klucz', nazwa: 'Klucz do zamka', x: 150, y: 186},
  {id: 'puszki', nazwa: 'Puszki na płocie', x: -127, y: 97},
  {id: 'kaczki', nazwa: 'Kaczki na wodzie', x: 249.6, y: 29},
  {id: 'ryby', nazwa: 'Łowienie ryb', x: 248.6, y: 36},
  {id: 'zar', nazwa: 'Rozniecaj żar', x: 238.6, y: 50.4},
  {id: 'swiatelka', nazwa: 'Światełka do lampy', x: 41.4, y: 189.4},
];
export class Zabawy {
  constructor(gra, o) {
    Object.assign(this, {gra, trwa: false, ...o}); dolozCss(); this.L = MIEJSCA.map(m => ({...m})); this.zn = new Starty(o.scena, o.sw, this.L); if (!this.zn.g.parent) o.scena.add(this.zn.g);
  }
  get wolno() { const g = this.gra; return !this.trwa && g.stan === 'jazda' && !g.Z && !g.dom?.wl && !g.op?.zajeta && !g.zero?.zajeta && !g.zajeta && !g.J.przej; }
  blisko() { const a = this.gra.J.a; return this.zn.blisko(a.x, a.y, 3.2); }
  akcje() { if (!this.wolno) return []; const q = this.blisko(); return q ? [['zabawa:' + q.id, q.nazwa, 'Enter', true]] : []; }
  akcja(a, ok = false) { if (ok) a = this.akcje()[0]?.[0]; if (!a || !a.startsWith('zabawa:') || !this.wolno) return false; this.start(a.slice(7)); return true; }
   
  async start(id) {
    const g = this.gra, opis = znajdz(id); if (this.trwa || !opis) return null; this.trwa = true; g.zajeta = true; const wl = this.st.wl; this.st.wl = false; this.st.puscWszystko?.(); this.hud.podpowiedz?.('');
    let w = null; try { w = await start({gra: opis, poziom: this.poziom(), snd: (n, o) => this.graj(n, o), wib: ms => this.wibruj(ms)}); } catch (e) { (window.bledy ||= []).push('zabawy: ' + e.message); }
    g.zajeta = false; this.trwa = false; if (g.stan === 'jazda') this.st.wl = true; else this.st.wl = wl; g.zdarzenie?.('zabawa', w); return w;
  }
   
  zMenu(id) { this.gra.akcja('wznow'); setTimeout(() => this.start(id), 40); }
  listaGier(poziom) {
    const L = el('div', 'lista zb-lista'); for (const g of GRY) { const r = najlepsze(g.id, poziom), b = el('button', 'poz', el('span', '', el('b', '', g.nazwa), el('small', '', r ? 'rekord ' + r.pkt + ' pkt' : 'jeszcze nie grane')), podk(r?.gw || 0)); b.onclick = () => this.zMenu(g.id); L.append(b); } return L;
  }
   
  zakladki(ek, poziom) {
    const pl = ek?.querySelector('.plansza'), wys = pl?.querySelector('.lista'); if (!wys || pl.querySelector('.zb-zak')) return; dolozCss(); const gry = this.listaGier(poziom); gry.hidden = true; wys.after(gry);
    const bw = el('button', 'ma', 'Wyścigi'), bg = el('button', '', 'Gry'), T = el('div', 'zb-zak'); T.append(bw, bg);
    const pokaz = g => { wys.hidden = g; gry.hidden = !g; bw.className = g ? '' : 'ma'; bg.className = g ? 'ma' : ''; bw.setAttribute('aria-pressed', !g); bg.setAttribute('aria-pressed', g); pl.querySelector('h1').textContent = g ? 'Gry' : 'Konkurencje'; }; bw.onclick = () => pokaz(false); bg.onclick = () => pokaz(true); wys.before(T); pokaz(false);
    pl.dataset.poziom = NAZWY_POZIOMOW[poziom] || '';
  }
}
