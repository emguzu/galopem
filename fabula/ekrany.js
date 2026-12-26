 
import {el, guzik, kopia} from './dymki.js';
import {lisc, sniezka, obrazek, naczynie, plotno, losy, plama, gladka, elipsa, TUSZ} from './rysunki.js';
import {gdzie} from './mapa_pomoc.js';
const RAMA = [-345, -62, 312, 350], PX = 2;  
const BEZ_POR = ['swierk', 'sosna', 'magnolia', 'wisnia', 'forsycja', 'igly', 'paproc', 'lotos', 'pioro', 'luskiewnik'];  
export class Ekrany {
  constructor(f) { this.f = f; this.dom = f.dymki; this.e = null; this._kl = e => { if (e.key === 'Escape' && this.e) this.zamknij(); }; addEventListener('keydown', this._kl); }
  get otwarty() { return this.e ? this.ktory : null; }
  otworz(ktory = 'zielnik', id) {  
    if (this.dom.dlg || this.dom.film) return false;
    if (!this.e) this.skad = document.activeElement; this.e?.remove(); this.ktory = ktory; const e = this.e = el('section', 'ekran'), z = el('nav', 'zakladki'); e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.setAttribute('aria-label', 'Księga');
    for (const [k, n] of [['mapa', 'Mapa'], ['zielnik', 'Zielnik'], ['osada', 'Osada'], ['opowiesc', 'Opowieść']]) { const b = guzik('zakl' + (k === ktory ? ' on' : ''), '', () => this.otworz(k), n); if (k === ktory) b.setAttribute('aria-current', 'page'); z.append(b); }
    const zam = guzik('zamknij', 'Zamknij', () => this.zamknij(), '✕'); e.append(el('div', 'ek-gora', z, zam)); this.dom.r.append(e); this[ktory](e, id); zam.focus({preventScroll: true}); this.f._zajetosc(); this.f.wyslij('ekran', {ktory});
  }
  zamknij() { if (!this.e) return; this.e.remove(); this.e = null; this.skad?.focus?.({preventScroll: true}); this.skad = null; this.f._zajetosc(); this.f.wyslij('ekran', {ktory: null}); }
  tresc(e, ...d) { const t = el('div', 'ek-tresc', ...d); e.append(t); return t; }
   
  przyciski(ktory, cel, opis) { const r = el('div', 'rzad'); if (cel) r.append(guzik('przyc', '', () => { this.f.prowadz(cel, opis); this.zamknij(); }, 'Prowadź tam')); r.append(guzik('przyc cichy', '', () => this.otworz(ktory), 'Wszystkie strony')); return r; }
  mysi(t) { if (!t) return document.createTextNode(''); return el('div', 'mysi', this.dom.obraz('mysz', 'radosc', this.f.opcjeMyszy()), el('q', '', t)); }
   
  zielnik(e, id) {
    const f = this.f, S = f.stan, L = f.dane.zielnik.karty, jes = f.pora === 'jesien' || f.pora === 'mroz' ? 1 : 0; if (id) return this.kartaRosliny(e, L.find(k => k.id === id), jes);
    const n = L.filter(k => S.karty[k.id]).length, s = el('div', 'siatka'); this.tresc(e, el('p', 'ek-wstep', n ? `Zapisane strony: ${n} z ${L.length}.` : 'Tu zamieszkają rośliny, do których podejdziesz bez pośpiechu.'), s);
    for (const k of L) { const z = !!S.karty[k.id]; s.append(guzik('kart' + (z ? '' : ' nie'), z ? k.nazwa : 'Nieznana roślina, pokaż wskazówkę', () => this.otworz('zielnik', k.id), kopia(lisc(k, {jesien: jes, znane: z})), z ? k.nazwa : '?')); }
  }
  kartaRosliny(e, k, jes) {
    const f = this.f, z = !!f.stan.karty[k.id], zm = z && !BEZ_POR.includes(k.lisc.typ), rys = () => kopia(lisc(k, {jesien: jes, znane: z, N: 512})), opis = () => jes ? 'Tak wygląda jesienią. Dotknij, a wróci lato.' : 'Tak wygląda latem. Dotknij, a zrobi się jesień.', T = el('div');
    const pod = el('span', 'lac podpis', zm ? opis() : ''), ob = zm ? guzik('ka-obraz', 'Zmień porę roku', () => { jes = 1 - jes; ob.replaceChildren(rys()); pod.textContent = opis(); }, rys()) : el('div', 'ka-obraz', rys());
    if (z) T.append(el('h2', '', k.nazwa), el('span', 'lac', k.lacina), el('p', 'poznasz', k.poznasz), el('p', '', k.fakt), this.mysi(k.mysz)); else T.append(el('h2', '', 'Jeszcze nieznana'), el('p', '', 'Podpowiedź: ' + k.poznasz.charAt(0).toLowerCase() + k.poznasz.slice(1)), el('p', '', 'Podejdź powoli, wtedy ta roślina sama się przedstawi.'));
    T.append(this.przyciski('zielnik', f.gdzieKarta(k), z ? k.nazwa : 'Nieznana roślina')); this.tresc(e, el('div', 'karta', el('div', '', ob, pod), T));
  }
   
  osada(e, id) {
    const f = this.f, D = f.dane.osada, S = f.stan, pw = p => el('span', 'pewnosc p-' + p, D.pewnosci[p].nazwa);
    if (id) {
      const k = D.karty.find(q => q.id === id), z = !!S.osada[id], T = el('div'); if (z) T.append(el('h2', '', k.tytul), pw(k.pewnosc), el('p', '', k.tekst), el('p', 'lac', D.pewnosci[k.pewnosc].opis), this.mysi(k.mysz)); else T.append(el('h2', '', 'Pusta strona'), el('p', '', 'Tę stronę zapiszesz na cyplu albo tuż obok.'));
      T.append(this.przyciski('osada', k.r && k.gdzie, z ? k.tytul : 'Tajemnica osady')); this.tresc(e, el('div', 'karta', el('div', 'ka-obraz szer', kopia(obrazek(k.obraz, z))), T)); return;
    }
    const s = el('div', 'siatka szeroka'), n = D.karty.filter(k => S.osada[k.id]).length; this.tresc(e, el('p', 'ek-wstep', `Na cyplu naprawdę ktoś mieszkał. Zapisane strony: ${n} z ${D.karty.length}. Pieczątka mówi, jak bardzo jesteśmy pewni.`), el('div', 'legenda', ...Object.keys(D.pewnosci).map(pw)), s);
    for (const k of D.karty) { const z = !!S.osada[k.id]; s.append(guzik('kart' + (z ? '' : ' nie'), z ? k.tytul : 'Pusta strona', () => this.otworz('osada', k.id), kopia(obrazek(k.obraz, z)), z ? k.tytul : 'Jeszcze pusta', z ? pw(k.pewnosc) : null)); }
  }
   
  opowiesc(e) {
    const f = this.f, H = f.dane.historia, S = f.stan, t = this.tresc(e);
    if (f.koniec) {  
      const L = H.pory.map(p => { const k = f.dane.zielnik.karty.find(q => q.id === p.karta), on = f.pora === p.id, b = guzik('kart pora' + (on ? ' on' : ''), '', () => { f.ustawPore(p.id); for (const q of L) { const w = q === b; q.classList.toggle('on', w); q.setAttribute('aria-pressed', w); } }, kopia(k ? lisc(k, {jesien: p.jesien || 0}) : sniezka()), p.nazwa); b.setAttribute('aria-pressed', on); return b; });
      t.append(el('div', 'rozdz', el('h2', '', 'Pora roku'), el('p', '', 'czyli co dziś wisi na drzewach'), el('div', 'pory', ...L)));
    }
    for (const r of H.rozdzialy) {
      const E = H.etapy.filter(q => q.rozdzial === r.id && (S.zrobione.includes(q.id) || q.id === S.etap)); if (!E.length) { t.append(el('p', 'ek-wstep lac', 'Ciąg dalszy nastąpi. Najlepiej w siodle.')); break; } const d = el('div', 'rozdz', el('h2', '', r.tytul), el('p', '', r.podtytul));
      for (const q of E) { const z = S.zrobione.includes(q.id), sc = q.kroki.find(k => k.scenka && S.scenki[k.scenka])?.scenka; d.append(el('div', 'etap' + (z ? '' : ' teraz'), el('div', '', el('b', '', q.tytul), z ? q.skrot : f.celTeraz?.opis || ''), sc ? guzik('graj', 'Obejrzyj scenkę jeszcze raz', () => { this.zamknij(); f.powtorz(sc); }) : null)); } t.append(d);
    }
  }
   
  async mapa(e) {
    const f = this.f, H = f.dane.historia, M = f.mapa, pol = el('div', 'polka'), okno = el('div', 'mapa-okno'), tlo = el('div', 'mapa-tlo'), dol = el('div', 'mapa-dol'), info = (t, o, g) => { dol.replaceChildren(el('div', '', el('b', '', t), o)); if (g) dol.append(guzik('przyc', '', () => { f.prowadz(g, t); this.zamknij(); }, 'Prowadź')); };
    for (const k of H.kolory) pol.append(kopia(naczynie(k.hex, f.stan.kolory.includes(k.id)))); pol.setAttribute('role', 'img'); pol.setAttribute('aria-label', `Odzyskane kolory: ${f.stan.kolory.length} z ${H.kolory.length}`); tlo.append(el('p', 'mapa-czeka', 'Rozkładam mapę…')); okno.append(tlo); e.append(el('div', 'mapa-uklad', okno, el('div', 'mapa-bok', pol, dol)));
    const [x0, y0, x1, y1] = RAMA, W = x1 - x0, h = y1 - y0, ust = (q, x, y) => { q.style.left = (x - x0) / W * 100 + '%'; q.style.top = (y1 - y) / h * 100 + '%'; return q; }, c = f.celTeraz, g = f.gracz, sr = g || c?.p; info(c ? 'Teraz' : 'Mapa', c ? c.opis : 'Dotknij nazwy, żeby zobaczyć, co tam jest.');
    const s = Math.max(okno.clientWidth / W, okno.clientHeight / h, 1.42); tlo.style.width = W * s + 'px'; tlo.style.height = h * s + 'px'; if (sr) { okno.scrollLeft = (sr.x - x0) * s - okno.clientWidth / 2; okno.scrollTop = (y1 - sr.y) * s - okno.clientHeight / 2; }
    for (const p of H.mapa) { const q = gdzie(M, {miejsce: p.id}); if (q) tlo.append(ust(guzik('pin' + (c?.m === p.id ? ' on' : ''), '', () => info(p.nazwa, f.swiat?.osada && p.opisPo || p.opis, {miejsce: p.id}), el('span', '', p.nazwa)), q.x + (p.dx || 0), q.y + (p.dy || 0))); }
    if (c?.p) tlo.append(ust(el('i', 'znak'), c.p.x, c.p.y)); if (g) tlo.append(ust(el('div', 'ja', this.dom.obraz('gracz', 'radosc', {})), g.x, g.y));
    await new Promise(r => setTimeout(r, 30)); const D = await this.rysujMape(); if (this.e !== e) return; const k = plotno(D.szara.width, D.szara.height), G = k.getContext('2d'); G.drawImage(D.szara, 0, 0); G.drawImage(this.kolorowa(D), 0, 0); tlo.querySelector('.mapa-czeka').remove(); tlo.prepend(k);
  }
   
  kolorowa(D) {
    const R = this.f.rozkwit, m = plotno(R.nx, R.ny), g = m.getContext('2d'), I = g.createImageData(R.nx, R.ny), c = plotno(D.kolor.width, D.kolor.height), q = c.getContext('2d'), X = (R.x0 - R.d / 2 - RAMA[0]) * PX, Y = (RAMA[3] - (R.y0 + (R.ny - .5) * R.d)) * PX, w = R.nx * R.d * PX, h = R.ny * R.d * PX;
    for (let j = 0; j < R.ny; j++) for (let i = 0; i < R.nx; i++) I.data[((R.ny - 1 - j) * R.nx + i) * 4 + 3] = R.cel[j * R.nx + i] * 255; g.putImageData(I, 0, 0); q.imageSmoothingQuality = 'high'; for (const [dx, dy] of [[0, 0], [9, 5], [-9, 5], [5, -9], [-5, -9]]) q.drawImage(m, X + dx, Y + dy, w, h); q.globalCompositeOperation = 'source-in'; q.drawImage(D.kolor, 0, 0); return c;
  }
  async rysujMape() {
    if (this.pamMapa) return this.pamMapa; let t = this.f.teren; if (!t || typeof t === 'string') { try { t = await (await fetch(t || new URL('../swiat/teren.json', import.meta.url))).json(); } catch { t = null; } } if (this.pamMapa) return this.pamMapa;
    const M = this.f.mapa, [x0, y0, x1, y1] = RAMA, w = (x1 - x0) * PX, h = (y1 - y0) * PX, c = plotno(w, h), g = c.getContext('2d', {willReadFrequently: true}), X = x => (x - x0) * PX, Y = y => (y1 - y) * PX, los = losy(5), P = L => L.map(([x, y]) => [X(x), Y(y)]);
    const ram = L => { const a = L.map(p => p[0]), b = L.map(p => p[1]), u = Math.min(...a), v = Math.min(...b); return [u, v, Math.max(...a) - u, Math.max(...b) - v]; }, bry = (L, kol, o) => plama(g, gladka(L), kol, ram(L), o), prost = (x, y, a, b) => [[x - a, y - b, 1], [x + a, y - b, 1], [x + a, y + b, 1], [x - a, y + b, 1]];
    if (t) {  
      const I = g.createImageData(w, h), d = I.data, sz = new Float32Array(4096).map(() => los() - .5), szum = (x, y) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, q = (i, j) => sz[(j & 63) * 64 + (i & 63)]; return (q(a, b) * (1 - u) + q(a + 1, b) * u) * (1 - v) + (q(a, b + 1) * (1 - u) + q(a + 1, b + 1) * u) * v; };
      const las = [124, 156, 82], jas = [156, 184, 100], plyt = [130, 184, 186], sr = [92, 155, 180], gl = [68, 126, 162], brz = [231, 208, 158], tusz = [43, 32, 54], T = t.lad;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const fx = Math.max(0, Math.min(t.nx - 1.001, (x0 + i / PX - t.x0) / t.d)), fy = Math.max(0, Math.min(t.ny - 1.001, (y1 - j / PX - t.y0) / t.d)), a = fx | 0, b = fy | 0, u = fx - a, v = fy - b, k = b * t.nx + a, n = szum(i / 9 + j / 17, j / 8 - i / 23), n2 = szum(i / 46, j / 34);
        const l = (T[k] * (1 - u) + T[k + 1] * u) * (1 - v) + (T[k + t.nx] * (1 - u) + T[k + t.nx + 1] * u) * v + n * 1.6, q = l > -.55 && l < .55 ? tusz : l > 0 ? l < 2.2 ? brz : n2 + n * .5 > .04 ? jas : las : l > -7 + n * 5 ? plyt : l > -26 + n2 * 22 ? sr : gl, o = (j * w + i) * 4, s = n * 16; d[o] = q[0] + s; d[o + 1] = q[1] + s; d[o + 2] = q[2] + s; d[o + 3] = 255;
      }
      g.putImageData(I, 0, 0);
    } else { g.fillStyle = '#8fae62'; g.fillRect(0, 0, w, h); }
    const BARWY = {parkur: '#e8cd94', maszyny: '#cfc0a8', motocross: '#d99a5c', podworze: '#d8c4a4', ogrod_dom: '#b6cf78', trawnik_jezioro: '#b6cf78', plaza: '#f0dca8', ognisko: '#d8b088', ogrod_stawy: '#86b87e', park_klonowy: '#e5a344', kolekcja: '#d9bf5e', wawoz: '#4f8a5a', laka_owiec: '#c9d987', sad: '#b4c86c', osada: '#d0b283', podgrodzie: '#d0b283', silosy: '#c2b6a6'};
    for (const m of M.miejsca) if (BARWY[m.id]) bry(P(m.obrys), BARWY[m.id], {tusz: 0, z: m.id.length, cien: .5, swiatlo: .6}); for (const q of M.wody) bry(P(q.obrys), '#6fb0b8', {tusz: 1.6});
    g.lineCap = g.lineJoin = 'round'; const lin = (o, kol, gr, kr = []) => { g.strokeStyle = kol; g.lineWidth = gr; g.setLineDash(kr); g.beginPath(); o.splajn.p.forEach(([x, y], i) => { if (i % 3 === 0 || i === o.splajn.p.length - 1) g.lineTo(X(x), Y(y)); }); g.stroke(); g.setLineDash([]); };
    for (const o of M.cieki) lin(o, '#6fb0b8', 3); for (const o of M.drogi) lin(o, o.typ === 'asfalt' || o.typ === 'beton' ? '#b8a894' : '#ecd9ae', Math.max(3, o.szer * PX * .8)); for (const o of M.trasy) if (['parkur', 'slalom', 'motocross', 'lasek'].includes(o.id)) lin(o, '#8a4a2a', 1.6, [5, 5]);
    for (const o of M.pomosty) { lin(o, TUSZ, 7); lin(o, o.id.includes('czerwony') || o.id === 'kladka' ? '#c4472d' : '#b98455', 4.4); }
     
    const kepa = (x, y, r, kol) => plama(g, elipsa(X(x), Y(y), r, r * .92), kol, [X(x) - r, Y(y) - r, 2 * r, 2 * r], {tusz: 1.2, z: (x * 7 + y) | 0, cien: .8});
    if (t) for (let i = 0, n = 0; i < 1100 && n < 260; i++) { const x = x0 + los() * (x1 - x0), y = y0 + los() * (y1 - y0), a = Math.round((x - t.x0) / t.d), b = Math.round((y - t.y0) / t.d); if (a < 0 || b < 0 || a >= t.nx || b >= t.ny || t.lad[b * t.nx + a] < 7 || M.miejsca.some(m => x > m.ramka[0] - 5 && x < m.ramka[2] + 5 && y > m.ramka[1] - 5 && y < m.ramka[3] + 5) || M.drogi.some(o => o.splajn.rzut(x, y).d < 6)) continue; kepa(x, y, 7 + los() * 6, ['#5d8a4a', '#6f9a4e', '#4f7f52', '#7fa552'][n++ % 4]); }
    const JES = {klon_czerwony: '#c8402e', klon_zwyczajny: '#e5ab30', klon_ginnala: '#dd5a34', klon_palmowy: '#c5302c', klon_shirasawy: '#e8a53a', milorzab: '#f0c02c', wisnia_placzaca: '#f0a9bc', magnolia: '#efb8c6', forsycja_jajo: '#f2c62e'}; for (const o of M.drzewa) kepa(o.x, o.y, 4 + (o.wys || 5) * .35, JES[o.gatunek] || '#7a9a48');
    for (const b of M.budynki) { const L = P(b.obrys).map(p => [...p, 1]); g.fillStyle = '#2b203655'; g.save(); g.translate(4, 5); g.fill(gladka(L)); g.restore(); bry(L, /silos|zbiornik|kontener/.test(b.id) ? '#d9d4c8' : '#c4553a', {tusz: 1.8, cien: .7}); }
    for (const o of M.obiekty) { const x = X(o.x), y = Y(o.y); if (o.typ === 'dom_slupowy') bry([[x - 9, y + 5, 1], [x, y - 9, 1], [x + 9, y + 5, 1]], '#b58f4a', {tusz: 1.4}); else if (o.typ === 'palenisko') bry([[x, y - 10, 1], [x + 5, y], [x, y + 4], [x - 5, y]], '#f08a2c', {tusz: 1.2, cien: 0}); else if (o.typ === 'houseboat') bry(prost(x, y, 9, 5), '#f0e6d2', {tusz: 1.4}); }
     
    const s = plotno(w, h), G = s.getContext('2d', {willReadFrequently: true}); G.drawImage(c, 0, 0); const I = G.getImageData(0, 0, w, h), d = I.data; for (let i = 0; i < d.length; i += 4) { const q = Math.min(1, .16 + (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 215); d[i] = 60 + 180 * q; d[i + 1] = 52 + 176 * q; d[i + 2] = 72 + 136 * q; } G.putImageData(I, 0, 0); return this.pamMapa = {kolor: c, szara: s};
  }
  zniszcz() { removeEventListener('keydown', this._kl); this.e?.remove(); }
}
