 
 
 
import {Rdzen, POZIOMY} from './rdzen.js';
import {TUSZ, poswiata} from './rys.js';
const {min, max, round, ceil, floor} = Math, KLUCZ = 'mania3d.zabawy';
const el = (t, k, ...d) => { const e = document.createElement(t); if (k) e.className = k; for (const x of d) if (x != null) e.append(x); return e; };
export const NAZWY_POZIOMOW = {latwo: 'Łatwy', srednio: 'Średni', trudno: 'Trudny'};
 
export const rekordy = () => { try { return JSON.parse(localStorage.getItem(KLUCZ)) || {}; } catch { return {}; } };
export function zapiszRekord(id, poziom, pkt, gw) { const R = rekordy(), k = id + '_' + poziom, s = R[k]; if (s && s.pkt >= pkt) { if (gw > (s.gw || 0)) { s.gw = gw; try { localStorage.setItem(KLUCZ, JSON.stringify(R)); } catch {   } } return false; } R[k] = {pkt, gw: max(gw, s?.gw || 0)}; try { localStorage.setItem(KLUCZ, JSON.stringify(R)); } catch {   } return true; }
export const najlepsze = (id, poziom) => { const R = rekordy(); return R[id + '_' + poziom] || null; };
 
export function podkowy(n, klasa = 'zb-gw') { const w = el('div', klasa); for (let i = 0; i < 3; i++) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 44 44'); s.setAttribute('aria-hidden', 'true'); s.classList.toggle('jest', i < n); s.innerHTML = '<path d="M9 37V20a13 13 0 0 1 26 0v17" fill="none" stroke="#2b2036" stroke-width="14" stroke-linecap="round"/><path d="M9 37V20a13 13 0 0 1 26 0v17" fill="none" class="zb-p" stroke-width="8" stroke-linecap="round"/><circle cx="9" cy="30" r="1.8" fill="#2b2036"/><circle cx="35" cy="30" r="1.8" fill="#2b2036"/><circle cx="9" cy="22" r="1.8" fill="#2b2036"/><circle cx="35" cy="22" r="1.8" fill="#2b2036"/>'; w.append(s); } w.setAttribute('role', 'img'); w.setAttribute('aria-label', n + ' z 3 podków'); return w; }
let cssGotowy = false;
export const dolozCss = () => { if (cssGotowy || typeof document === 'undefined') return; cssGotowy = true; if (document.querySelector('link[data-zabawy]')) return; const l = el('link'); l.rel = 'stylesheet'; l.href = new URL('./zabawy.css', import.meta.url); l.dataset.zabawy = 1; document.head.append(l); };
const wciecia = () => { const p = el('div'); p.style.cssText = 'position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'; document.body.append(p); const s = getComputedStyle(p), r = {t: parseFloat(s.paddingTop) || 0, r: parseFloat(s.paddingRight) || 0, b: parseFloat(s.paddingBottom) || 0, l: parseFloat(s.paddingLeft) || 0}; p.remove(); return r; };

class Sesja {
  constructor(o, koniec) {
    dolozCss(); this.o = o; this.gra = o.gra; this.poz = POZIOMY.includes(o.poziom) ? o.poziom : 'srednio'; this.koniec = koniec; this.ruchoma = !matchMedia('(prefers-reduced-motion: reduce)').matches; this.faza = 'zasada'; this.zyje = true; this.rundy = 0; this.dzw = {};
    const r = this.r = el('div', 'zb ' + (o.klasa || '')); r.setAttribute('role', 'dialog'); r.setAttribute('aria-label', 'Zabawa: ' + this.gra.nazwa); this.pl = el('canvas', 'zb-pl'); this.c = this.pl.getContext('2d'); this.gora = this.zbudujGore(); this.karta = null; this.odl = el('div', 'zb-odl'); r.append(this.pl, this.gora, this.odl); (o.kontener || document.body).append(r);
    this.w0 = this.w = 0; this.mierz(); this.nowaRunda(); this.podpiecie(); globalThis.__zb = this; this.ost = performance.now(); this.rafId = requestAnimationFrame(t => this.petla(t)); this.pokazZasade();
  }
  zbudujGore() {
    const g = el('div', 'zb-gora'); this.pktE = el('b', '', '0'); this.serE = el('small', '', ' '); this.wyn = el('div', 'zb-wynik', this.pktE, this.serE); this.cz = el('div', 'zb-czas'); this.czI = el('i'); this.czT = el('span', '', ''); this.cz.append(this.czI, this.czT); this.cz.setAttribute('role', 'progressbar');
    this.bP = el('button', 'zb-b', '❚❚'); this.bP.setAttribute('aria-label', 'Pauza'); this.bP.onclick = () => this.pauza(true); this.bX = el('button', 'zb-b zb-x', '✕'); this.bX.setAttribute('aria-label', 'Wyjdź'); this.bX.onclick = () => (this.faza === 'gra' || this.faza === 'odlicz') ? this.pauza(true) : this.wyjdz(); g.append(this.wyn, this.cz, this.bP, this.bX); return g;
  }
  mierz() {
    const w = innerWidth, h = innerHeight; this.w = w; this.h = h; const W = this.o.wciecia || wciecia(), dpr0 = min(globalThis.devicePixelRatio || 1, 2), dpr = min(dpr0, Math.sqrt(3.4e6 / (w * h))); this.dpr = max(1, dpr);
    this.pl.width = round(w * this.dpr); this.pl.height = round(h * this.dpr); this.pl.style.width = w + 'px'; this.pl.style.height = h + 'px'; this.c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); this.W = W; this.r.style.setProperty('--sg', W.t + 'px'); this.r.style.setProperty('--sd', W.b + 'px'); this.r.style.setProperty('--sl', W.l + 'px'); this.r.style.setProperty('--sp', W.r + 'px');
    this.bezp = {l: W.l + 12, t: W.t + 82, r: w - W.r - 12, b: h - W.b - 14}; if (this.E) this.E.rozmiar(w, h, this.bezp); const v = this.v = this.c.createRadialGradient(w / 2, h / 2, min(w, h) * .3, w / 2, h / 2, max(w, h) * .75); v.addColorStop(0, 'rgba(244,231,204,.30)'); v.addColorStop(1, 'rgba(60,40,70,.42)');
  }
  nowaRunda() {
    this.rundy++; const na = (t, d) => this.zdarzenie(t, d); this.E = new Rdzen({w: this.w, h: this.h, bezp: this.bezp, poziom: this.poz, gra: this.gra, ziarno: this.o.ziarno, na}); this.g = this.gra.nowy(this.E); this.fl = 0; this.odlN = 4; this.pktE.textContent = '0'; this.serE.textContent = ' '; this.wyn.classList.remove('jest'); this.czI.style.transform = 'scaleX(1)'; this.cz.classList.remove('kon');
  }
  zdarzenie(t, d) {
    if (t === 'snd') { const n = performance.now(); if (n - (this.dzw[d.n] || 0) < 90) return; this.dzw[d.n] = n; try { this.o.snd?.(d.n, d.o); } catch {   } }
    else if (t === 'wib') { try { this.o.wib ? this.o.wib(d.ms) : (matchMedia('(pointer:coarse)').matches && navigator.vibrate?.(d.ms)); } catch {   } }
    else if (t === 'pud') { this.fl = .22; this.zdarzenie('snd', {n: 'blad'}); if (d.glosne) this.zdarzenie('wib', {ms: 22}); }
    else if (t === 'traf') { if (d.mnoz > (this.ostMnoz || 1)) this.zdarzenie('snd', {n: 'czysto', o: {seria: d.seria}}); this.ostMnoz = d.mnoz; }
  }
  podpiecie() {
    const P = this.pl, wsp = e => { const b = P.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    this.H = {
      pointerdown: e => { if (this.faza !== 'gra') return; e.preventDefault(); try { P.setPointerCapture(e.pointerId); } catch {   } this.gra.wej(this.g, this.E, 'down', ...wsp(e), e.pointerId); },
      pointermove: e => { if (this.faza !== 'gra') return; this.gra.wej(this.g, this.E, 'move', ...wsp(e), e.pointerId); },
      pointerup: e => { if (this.faza !== 'gra') return; this.gra.wej(this.g, this.E, 'up', ...wsp(e), e.pointerId); }, pointercancel: e => { if (this.faza !== 'gra') return; this.gra.wej(this.g, this.E, 'up', ...wsp(e), e.pointerId); },
    };
    for (const n in this.H) P.addEventListener(n, this.H[n]); P.addEventListener('contextmenu', e => e.preventDefault());
    this.Kb = e => { if (!this.zyje) return; if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); if (this.faza === 'gra' || this.faza === 'odlicz') this.pauza(true); else if (this.faza === 'pauza') this.pauza(false); else this.wyjdz(); } else if ((e.key === 'Enter' || e.key === ' ') && this.faza !== 'gra' && this.faza !== 'odlicz') { const b = this.karta?.querySelector('.zb-duzy.ceg'); if (b && document.activeElement?.tagName !== 'BUTTON') { e.stopPropagation(); e.preventDefault(); b.click(); } } else if (this.faza === 'gra') e.stopPropagation(); };
    addEventListener('keydown', this.Kb, true); this.Rz = () => { if (!this.zyje) return; const p0 = this.h > this.w * 1.05, w0 = this.w, h0 = this.h; this.mierz(); const p1 = this.h > this.w * 1.05; if ((p0 !== p1 || Math.abs(h0 - this.h) / h0 > .18 || Math.abs(w0 - this.w) / w0 > .18)) { if (this.faza === 'gra' || this.faza === 'odlicz') { this.pauza(true, 'Ekran się obrócił. Zaczniemy rundę od nowa.', true); } else { this.g = this.gra.nowy(this.E); } } }; addEventListener('resize', this.Rz);
    this.Wd = () => { if (document.hidden && this.faza === 'gra') this.pauza(true); }; document.addEventListener('visibilitychange', this.Wd);
  }
   
  usunKarte() { this.karta?.remove(); this.karta = null; }
  karta0(k, ...d) { this.usunKarte(); const K = this.karta = el('div', 'zb-karta ' + k, ...d); this.r.append(K); this.r.classList.add('karta'); setTimeout(() => (K.querySelector('.zb-duzy.ceg') || K.querySelector('button'))?.focus({preventScroll: true}), 30); return K; }
  duzy(n, f, k = '') { const b = el('button', 'zb-duzy ' + k, n); b.onclick = f; return b; }
  pokazZasade() {
    this.faza = 'zasada'; this.gora.classList.add('uk'); const rek = najlepsze(this.gra.id, this.poz), dc = el('canvas', 'zb-demo'); const sw = 280, sh = 160; dc.width = sw * 2; dc.height = sh * 2; const dctx = dc.getContext('2d'); dctx.scale(2, 2);
    const poz = el('div', 'zb-poz'); for (const p of POZIOMY) { const b = el('button', p === this.poz ? 'ma' : '', NAZWY_POZIOMOW[p]); b.onclick = () => { this.poz = p; this.nowaRunda(); this.pokazZasade(); }; poz.append(b); }
    const K = this.karta0('zb-zasada', el('div', 'zb-lewo', el('h1', '', this.gra.nazwa), el('p', 'zb-regula', this.gra.zasada), poz, rek ? el('p', 'zb-rek', 'Twój rekord: ' + rek.pkt + ' pkt') : null, rek ? podkowy(rek.gw, 'zb-gw mala') : null), el('div', 'zb-prawo', dc, el('div', 'zb-rzad', this.duzy('Zaczynamy!', () => this.odliczanie(), 'ceg'), this.duzy('Wróć', () => this.wyjdz()))));
    this.demoT = 0; const dem = () => { if (!this.zyje || this.karta !== K) return; this.demoT += 1 / 60; dctx.clearRect(0, 0, sw, sh); dctx.fillStyle = '#f9efd8'; dctx.fillRect(0, 0, sw, sh); try { this.gra.demo(dctx, this.demoT, sw, sh); } catch {   } this.demoR = requestAnimationFrame(dem); }; dem();
  }
  odliczanie() { this.usunKarte(); this.r.classList.remove('karta'); this.gora.classList.remove('uk'); this.faza = 'odlicz'; this.odlN = 3; this.odlT = 0; this.pokazOdl('3'); this.zdarzenie('snd', {n: 'odliczanie'}); }
  pokazOdl(t) { this.odl.textContent = t; this.odl.classList.remove('hop'); void this.odl.offsetWidth; this.odl.classList.add('hop', 'jest'); }
  pauza(b, tekst, restart) {
    if (b) { if (this.faza === 'pauza' || this.faza === 'koniec' || this.faza === 'zasada') return; this.przed = this.faza; this.faza = 'pauza'; this.odl.classList.remove('jest'); const sc = [this.duzy(restart ? 'Zaczynamy od nowa' : 'Gramy dalej', () => restart ? (this.nowaRunda(), this.odliczanie()) : this.pauza(false), 'ceg')]; if (!restart) sc.push(this.duzy('Od nowa', () => { this.nowaRunda(); this.odliczanie(); })); sc.push(this.duzy('Wyjdź z zabawy', () => this.wyjdz())); this.karta0('zb-pauza', el('h1', '', 'Pauza'), tekst ? el('p', '', tekst) : null, el('div', 'zb-kol', ...sc)); }
    else { if (this.faza !== 'pauza') return; this.usunKarte(); this.r.classList.remove('karta'); this.faza = this.przed === 'odlicz' ? 'odlicz' : 'gra'; if (this.faza === 'odlicz') this.odl.classList.add('jest'); this.ost = performance.now(); }
  }
   
  petla(now) {
    if (!this.zyje) return; this.rafId = requestAnimationFrame(t => this.petla(t)); const dt = min(.05, (now - this.ost) / 1000); this.ost = now; for (let i = 0, n = this.o.tempo || 1; i < n; i++) this.krok(dt); this.rysuj();
  }
  krok(dt) {
    const E = this.E; if (this.faza === 'odlicz') { this.odlT += dt; if (this.odlT >= .75) { this.odlT -= .75; this.odlN--; if (this.odlN > 0) { this.pokazOdl(String(this.odlN)); this.zdarzenie('snd', {n: 'odliczanie'}); } else if (this.odlN === 0) { this.pokazOdl('Start!'); this.zdarzenie('snd', {n: 'start'}); this.faza = 'gra'; E.t = 0; setTimeout(() => this.odl.classList.remove('jest'), 650); } } }
    else if (this.faza === 'gra') { E.t += dt; this.hak?.(dt); this.gra.krok(this.g, E, dt); if (E.t >= E.T) { E.t = E.T; this.zakoncz(); } }
    E.efekty(dt); this.fl = max(0, this.fl - dt);
    const pk = String(E.pkt); if (this.pktE.textContent !== pk) { this.pktE.textContent = pk; this.pktE.classList.remove('hop'); void this.pktE.offsetWidth; this.pktE.classList.add('hop'); } const se = E.seria >= 2 ? 'seria ' + E.seria + (E.mnoz > 1 ? ' ×' + E.mnoz : '') : ' '; if (this.serE.textContent !== se) { this.serE.textContent = se; this.wyn.classList.toggle('jest', E.seria >= 2); if (E.seria >= 2) { this.serE.classList.remove('hop'); void this.serE.offsetWidth; this.serE.classList.add('hop'); } }
    const lef = max(0, E.T - E.t), sx = (lef / E.T).toFixed(3), tt = ceil(lef) + ' s'; if (this.sx !== sx) { this.sx = sx; this.czI.style.transform = `scaleX(${sx})`; } if (this.czT.textContent !== tt) { this.czT.textContent = tt; this.cz.setAttribute('aria-valuenow', String(ceil(lef))); this.cz.classList.toggle('kon', lef < 6 && this.faza === 'gra'); }
  }
  rysuj() {
    const c = this.c, E = this.E, w = this.w, h = this.h; c.clearRect(0, 0, w, h); c.fillStyle = this.v; c.fillRect(0, 0, w, h);
    if (this.faza !== 'zasada') { c.save(); if (E.tr > 0 && this.ruchoma) c.translate((Math.sin(E.t * 90) * 3) * E.tr / .16, (Math.cos(E.t * 70) * 2) * E.tr / .16); c.lineJoin = 'round'; try { this.gra.rysuj(this.g, E, c); } catch (e) { this.blad ||= e; } this.efektyRys(c, E); c.restore(); }
    if (this.fl > 0 && this.ruchoma) { c.fillStyle = `rgba(196,71,45,${(this.fl / .22) * .22})`; c.fillRect(0, 0, w, h); }
  }
  efektyRys(c, E) {
    for (const p of E.cz) { const u = 1 - p.t / p.l; c.globalAlpha = u; c.fillStyle = p.kol; c.strokeStyle = TUSZ; c.lineWidth = 1.5; c.beginPath(); c.arc(p.x, p.y, p.r * (.5 + u * .5), 0, 6.283); c.fill(); c.stroke(); } c.globalAlpha = 1;
    for (const p of E.pop) { const u = p.t / 1.1, sk = (p.t < .14 ? .5 + p.t * 5 : 1.2 - min(.2, (p.t - .14) * 1)) * p.sk, y = max(E.b.t + 14, p.y - 52 * (1 - (1 - u) ** 2)); c.globalAlpha = u > .7 ? (1 - u) / .3 : 1; c.save(); c.translate(clampX(p.x, E), y); c.scale(sk, sk); c.font = '700 26px "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 7; c.strokeStyle = TUSZ; c.strokeText(p.txt, 0, 0); c.fillStyle = p.kol; c.fillText(p.txt, 0, 0); c.restore(); } c.globalAlpha = 1;
  }
   
  zakoncz() {
    this.faza = 'koniec'; const E = this.E, gw = E.gwiazdki(), nowy = zapiszRekord(this.gra.id, this.poz, E.pkt, gw); this.wynik = {id: this.gra.id, poziom: this.poz, pkt: E.pkt, gwiazdki: gw, rekord: nowy && E.pkt > 0, wyszedl: false, najSeria: E.najSeria, trafienia: E.traf, pudla: E.pudla}; try { this.o.naWynik?.(this.wynik); } catch {   }
    this.zdarzenie('snd', {n: gw >= 2 ? 'meta' : gw === 1 ? 'sukces' : 'porazka'}); this.gora.classList.add('uk'); this.wibraKoniec(gw);
    const tytul = ['Prawie! Spróbuj jeszcze raz', 'Dobra robota!', 'Świetnie!', 'Mistrzowsko!'][gw], nast = this.poz === 'latwo' ? 'srednio' : this.poz === 'srednio' ? 'trudno' : null;
    this.karta0('zb-koniec', podkowy(gw), el('h1', '', tytul), el('div', 'zb-liczby', el('div', '', el('b', '', String(E.pkt)), el('span', '', 'punkty')), el('div', '', el('b', '', String(E.najSeria)), el('span', '', 'najdłuższa seria')), el('div', '', el('b', '', String(E.traf)), el('span', '', 'trafienia'))), this.wynik.rekord ? el('p', 'zb-rekord', 'Nowy rekord!') : null, gw === 3 && nast ? el('p', 'zb-rek', 'Spróbuj poziomu: ' + NAZWY_POZIOMOW[nast]) : null, el('div', 'zb-rzad', this.duzy('Jeszcze raz', () => { this.usunKarte(); this.nowaRunda(); this.pokazZasade(); }, 'ceg'), this.duzy('Wróć', () => this.wyjdz())));
  }
  wibraKoniec(gw) { if (gw) this.zdarzenie('wib', {ms: 30}); }
  wyjdz() { if (!this.zyje) return; const w = this.wynik && this.faza === 'koniec' ? this.wynik : {id: this.gra.id, poziom: this.poz, pkt: this.E.pkt, gwiazdki: 0, rekord: false, wyszedl: true, najSeria: this.E.najSeria}; this.zniszcz(); this.koniec(w); }
  zniszcz() { this.zyje = false; cancelAnimationFrame(this.rafId); cancelAnimationFrame(this.demoR); for (const n in this.H) this.pl.removeEventListener(n, this.H[n]); removeEventListener('keydown', this.Kb, true); removeEventListener('resize', this.Rz); document.removeEventListener('visibilitychange', this.Wd); this.r.remove(); if (globalThis.__zb === this) globalThis.__zb = null; }
}
const clampX = (x, E) => max(60, min(E.w - 60, x));
export function start(o) { return new Promise(f => { new Sesja(o, f); }); }
