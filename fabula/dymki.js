 
import {portret, papier, brzeg} from './rysunki.js';
export const el = (t, kl = '', ...dz) => { const e = document.createElement(t); if (kl) e.className = kl; e.append(...dz.filter(q => q != null)); return e; };
export const guzik = (kl, etyk, f, ...dz) => { const b = el('button', kl, ...dz); b.type = 'button'; if (etyk) b.setAttribute('aria-label', etyk); b.addEventListener('click', e => { e.stopPropagation(); f(e); }); return b; };
let nr = 1; export function kartka(kl, zab = 5, n = 11) { const k = el('div', 'kartka ' + kl), c = el('i', 'k-tusz'), t = el('i', 'k-tlo'); c.style.clipPath = brzeg(nr++, zab, n); t.style.clipPath = brzeg(nr++, zab, n); k.append(c, t); return k; }
export class Dymki {
  constructor(kontener, {spokojnie = false, portrety = {}} = {}) {
    if (!document.querySelector('link[data-fab]')) { const l = el('link'); l.rel = 'stylesheet'; l.href = new URL('fabula.css', import.meta.url); l.dataset.fab = 1; document.head.append(l); }
    this.r = el('div', 'fab'); this.r.style.setProperty('--papier', `url(${papier()})`); this.gora = el('div', 'gora'); this.gora.setAttribute('aria-live', 'polite'); this.r.append(this.gora); kontener.append(this.r); this.spokojnie = spokojnie; this.portrety = portrety; this.kolejka = [];
    this._kl = e => { if (this.dlg) { if (['Enter', ' ', 'ArrowRight'].includes(e.key)) { e.preventDefault(); this.dlg.dalej(); } else if (e.key === 'Escape') this.dlg.pomin(); } else if (this.film && e.key === 'Escape') this.film.pomin(); }; addEventListener('keydown', this._kl);
  }
   
  obraz(kto, mina, o) { const w = this.portrety[kto], z = typeof w === 'function' ? w(mina, o) : w, q = z || portret(kto, mina, o), c = el('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); try { g.drawImage(q, 0, 0, 256, 256); } catch { g.drawImage(portret(kto, mina, o), 0, 0, 256, 256); } return c; }
   
  get glosy() { return globalThis.gra?.dzwiek?.glosy || globalThis.glosyGry || null; }
   
  _mow(q, o, poKoncu) {
    let gotowe = false; const G = this.glosy, h = G?.mow({kto: q.kto || 'narrator', tekst: q.tekst, surowy: q.surowy}, {...o, start: w => this._napisGl(w), pauza: w => this._napisGl(w), koniec: (w, jak) => { if (this.napH === w) this._napisGl(null); if (gotowe) poKoncu?.(jak); }}); gotowe = true; if (!h?.trwa) return null; q.czas = h.czas; this._napisGl(h); return h;
  }
  _napisGl(h) {
    for (const z of this.napZ || []) clearTimeout(z); this.napZ = []; this.napH = h; if (!h || h.o.film || !this.glosy?.napisy) { if (this.nap) this.nap.className = 'mowa-napis'; return; } if (!this.nap) this.r.append(this.nap = el('p', 'mowa-napis')); const n = this.nap; n.className = 'mowa-napis widac' + (h.q.kto === 'narrator' ? ' narr' : '');
     
    const t = h.napis, m = (this._miara ||= document.createElement('canvas').getContext('2d')), s = getComputedStyle(n); m.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; const szer = this.r.clientWidth - parseFloat(s.left || 0) - parseFloat(s.right || 0) - 34, sz = q => m.measureText(q).width;  
    const dziel = (W, ile) => { if (ile < 2 || W.length < 2) return [W.join(' ')]; const cel = W.join(' ').length / ile; let naj = null; for (let i = 1; i < W.length; i++) { const a = W.slice(0, i).join(' '), c = Math.abs(a.length - cel) - (/[.!?]$/.test(a) ? 9 : /[,:;]$/.test(a) ? 5 : 0) + (sz(a) > szer ? 99 : 0); if (!naj || c < naj.c) naj = {c, i}; } return [W.slice(0, naj.i).join(' '), ...dziel(W.slice(naj.i), ile - 1)]; };
    const W = t.split(' '); let K = [t]; for (let ile = 1; ile <= W.length; ile++) { K = dziel(W, ile); if (K.every(q => sz(q) <= szer)) break; }
    n.textContent = K[0]; n.style.bottom = ''; const miejsce = () => { if (!this.dlg) for (let nr = 0; nr < 3; nr++) { const a = n.getBoundingClientRect(), b = [...document.querySelectorAll('.hud button, .hud .podp:not(.nie)')].map(q => q.getBoundingClientRect()).filter(q => q.width && q.left < a.right && q.right > a.left && q.top < a.bottom && q.bottom > a.top && q.height < innerHeight * .4); if (!b.length) break; n.style.bottom = innerHeight - Math.min(...b.map(q => q.top)) + 6 + 'px'; if (innerHeight - n.getBoundingClientRect().bottom > innerHeight * .24) { n.style.bottom = innerHeight - (this.c?.e.getBoundingClientRect().bottom || 80) - 8 - a.height + 'px'; break; } }   }; miejsce(); const pilnuj = () => { if (this.napH === h) { miejsce(); this.napZ[0] = setTimeout(pilnuj, 200); } }; this.napZ.push(setTimeout(pilnuj, 200));  
    let zn = 0; K.forEach((k, i) => { if (i) this.napZ.push(setTimeout(() => { n.textContent = k; }, zn / t.length * h.czas * 1000)); zn += k.length + 1; });
  }
   
  rozmowa(L) {
    this.zamknijRozmowe(); this.wyczysc(); if (!L.length) return Promise.resolve({pominieta: false});
    return new Promise(ok => {
      const ek = el('div', 'dlg'), box = el('div', 'dlg-box'), k = kartka('dlg-kartka', 6, 13), tr = el('div', 'dlg-tresc'), im = el('div', 'dlg-imie'), tx = el('p', 'dlg-tekst'), por = el('div', 'dlg-portret'), st = el('span', 'dlg-strz'), pom = guzik('dlg-pomin', '', () => D.pomin(), 'Pomiń rozmowę');
      ek.setAttribute('role', 'dialog'); ek.setAttribute('aria-label', 'Rozmowa'); tx.setAttribute('aria-live', 'polite'); tr.append(im, tx, st); k.append(tr); box.append(por, k); ek.append(pom, box); let i = -1, t0 = 0, rafa = 0, pelny = true, ost = 0, glos = null, nast = 0; this.glosy?.przygotuj(L);
      const pisz = q => { const a = el('span'), b = el('span', 'niewid'); tx.replaceChildren(a, b); pelny = false; t0 = performance.now(); const kr = () => { const n = Math.min(q.length, (performance.now() - t0) / 1000 * 52 | 0); a.textContent = q.slice(0, n); b.textContent = q.slice(n); if (n >= q.length) gotowy(q); else rafa = requestAnimationFrame(kr); }; kr(); }, gotowy = q => { cancelAnimationFrame(rafa); tx.textContent = q; pelny = true; st.classList.add('widac'); };
      const D = this.dlg = {
        dalej: () => { const t = performance.now(); if (t - ost < 140) return; ost = t; if (!pelny) return gotowy(L[i].tekst); if (glos) { const g = glos; glos = null; g.stop(); } clearTimeout(nast); if (++i >= L.length) return D.koniec(false); const q = L[i], nr = i; st.classList.remove('widac'); box.className = 'dlg-box ' + (q.strona || 'brak'); im.textContent = q.nazwa || ''; por.replaceChildren(...(q.strona === 'brak' || !q.kto ? [] : [this.obraz(q.kto, q.mina, q.opcje)])); por.classList.remove('hop'); void por.offsetWidth; por.classList.add('hop'); glos = this._mow(q, {trwala: true}, jak => { if (this.dlg !== D || i !== nr || jak === 'uciete') return; glos = null; if (jak === 'brak') { ek.classList.remove('glosem'); return gotowy(q.tekst); } nast = setTimeout(() => { if (this.dlg === D && i === nr) { ost = 0; D.dalej(); } }, 320); }); ek.classList.toggle('glosem', !!glos); this.naKwestie?.(q); if (this.spokojnie || glos) gotowy(q.tekst); else pisz(q.tekst); },
        pomin: () => D.koniec(true), koniec: p => { if (this.dlg !== D) return; cancelAnimationFrame(rafa); clearTimeout(nast); this.dlg = null; glos?.stop(); ek.classList.add('zanika'); setTimeout(() => ek.remove(), 220); ok({pominieta: p}); }, zerwij: () => { cancelAnimationFrame(rafa); clearTimeout(nast); ek.remove(); this.dlg = null; glos?.stop(); }};
      ek.addEventListener('click', () => D.dalej()); this.r.append(ek); D.dalej(); ost = performance.now() + 120;
    });
  }
  zamknijRozmowe() { this.dlg?.zerwij(); }
   
   
  ruch(jedzie, dt, zajete = false) {
    this.jedzie = jedzie; this.zajete = zajete; this.stoiT = jedzie ? 0 : (this.stoiT || 0) + dt; for (const q of this.kolejka) q.t -= dt; this.kolejka = this.kolejka.filter(q => q.t > 0);
    if (this.dlg || this.film || zajete || this.gora.childElementCount) return; const q = this.kolejka.shift(); if (q) return this._pokaz(q.k, q.s); if (this.kieszen?.length && this.stoiT > 1.1) this._zKieszeni();
  }
  okrzyk(q) { if (!this.dlg && !this.film && this.r.style.display !== 'none' && (this.okrzykH = this._mow(q, {}, jak => { if (jak === 'brak') this._okrzykKarta(q); }))) return; this._okrzykKarta(q); }
  _okrzykKarta({kto, tekst, mina = 'spokoj', opcje, strona}) { const k = kartka('okrzyk', 4, 9); if (strona !== 'brak') k.append(el('div', 'ok-portret', this.obraz(kto, mina, opcje))); else k.classList.add('narr'); k.append(el('p', '', tekst)); this._wstaw(k, 2.2 + tekst.length / 18); }
  _wstaw(k, s) { if (!this.gora.childElementCount && !this.zajete) return this._pokaz(k, s); if (this.kolejka.length > 1) this.kolejka.shift(); this.kolejka.push({k, s, t: 9}); }
   
  odznaka(o) { if (o.klik && this.jedzie) { (this.kieszen ||= []).push(o); return this._ikona(); } this._wstaw(this._karta(o), o.s || 4.5); }
  _karta({obraz, nad, tytul, opis, klik}) { const k = kartka('odznaka', 4, 9); if (obraz) k.append(el('div', 'od-obraz', kopia(obraz))); k.append(el('div', 'od-tekst', el('small', '', nad), el('b', '', tytul), opis ? el('span', '', opis) : null)); if (klik) { k.classList.add('klik'); k.setAttribute('role', 'button'); k.tabIndex = 0; const f = () => { k.remove(); klik(); }; k.addEventListener('click', f); k.addEventListener('keydown', e => e.key === 'Enter' && f()); } return k; }
  _ikona() { const L = this.kieszen; if (!L?.length) { this.kie?.remove(); this.kie = null; return; } if (!this.kie) { this.kieN = el('b', 'kie-n'); this.kieO = el('span', 'kie-o'); this.kie = guzik('kartka kieszen', 'Nowe strony, otwórz', () => { const o = this.kieszen.at(-1); this.kieszen = []; this._ikona(); o.klik(); }, ...kartka('', 4, 5).children, this.kieO, this.kieN); this.r.append(this.kie); } this.kieO.replaceChildren(kopia(L.at(-1).obraz)); this.kieN.textContent = L.length; this.kie.classList.remove('hop'); void this.kie.offsetWidth; this.kie.classList.add('hop'); }
  _zKieszeni() { const L = this.kieszen, o = L.at(-1); this.kieszen = []; this._ikona(); this._pokaz(this._karta(L.length > 1 ? {...o, nad: 'Nowe strony: ' + L.length, tytul: L.slice(-3).map(q => q.tytul).join(', '), opis: L.length > 3 ? 'i jeszcze ' + (L.length - 3) : 'Dotknij, żeby przeczytać'} : o), 5); }
   
  wyczysc(wszystko) { this.okrzykH?.stop(); this.okrzykH = null; this.kolejka = []; this.gora.replaceChildren(); if (wszystko) { this.kieszen = []; this._ikona(); } }
  _pokaz(k, s) { this.gora.replaceChildren(k); setTimeout(() => k.classList.add('zanika'), s * 1000); setTimeout(() => k.remove(), s * 1000 + 300); }
   
  pasy(on, pomin) { if (on) { this.film?.e.remove(); const e = el('div', 'film'), n = el('p', 'film-napis'), b = guzik('film-pomin', '', () => pomin(), 'Pomiń'); n.setAttribute('aria-live', 'polite'); e.append(el('i', 'pas g'), el('i', 'pas d'), n, b, el('i', 'blysk')); this.r.append(e); this.r.classList.add('wFilmie'); this.film = {e, n, pomin, t: ''}; requestAnimationFrame(() => e.classList.add('on')); this.ciecie(); } else if (this.film) { const {e, v} = this.film; this.film = null; v?.stop(); this.r.classList.remove('wFilmie'); e.classList.remove('on'); setTimeout(() => e.remove(), 420); } }
  ciecie() { const b = this.film?.e.querySelector('.blysk'); if (b) { b.classList.remove('gra'); void b.offsetWidth; b.classList.add('gra'); } }
  napis(t, surowy) { const f = this.film; if (!f || f.t === t) return; f.t = t; f.v?.stop(); f.v = t ? this._mow({kto: 'narrator', tekst: t, surowy}, {trwala: true, film: true}, jak => { if (jak === 'brak') f.n.classList.remove('schowany'); }) : null; f.n.classList.toggle('schowany', !!f.v && !this.glosy.napisy); if (f.v) t = f.v.napis; f.n.classList.remove('widac'); if (t) { f.n.textContent = t; void f.n.offsetWidth; f.n.classList.add('widac'); } }
   
  cel(o, klik) {  
    if (!o) { this.c?.e.remove(); this.c = null; return; }
    if (!this.c) { const s = el('i', 'cel-strz'), t = el('span', 'cel-tekst'), m = el('b', 'cel-m'), e = guzik('kartka cel', 'Cel, otwórz mapę', () => klik?.()), k = kartka('', 4, 9); e.append(...k.children, s, el('span', 'cel-kol', t, m)); this.r.append(e); this.c = {e, s, t, m}; }
    const c = this.c; if (c.o !== o.opis) c.t.textContent = c.o = o.opis; const m = o.m == null ? '' : o.m < 1000 ? Math.round(o.m / 5) * 5 + ' m' : (o.m / 1000).toFixed(1).replace('.', ',') + ' km'; if (c.w !== m) c.m.textContent = c.w = m; const st = o.kat == null ? null : Math.round(o.kat * 57.3 / 4) * 4; if (c.k !== st) { c.k = st; c.s.style.display = st == null ? 'none' : ''; if (st != null) c.s.style.transform = `rotate(${st}deg)`; }
  }
  zniszcz() { this.napH?.stop(); removeEventListener('keydown', this._kl); this.r.remove(); }
}
export const kopia = c => { const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d').drawImage(c, 0, 0); return k; };
