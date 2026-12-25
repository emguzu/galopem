
import * as T from '../../../lib/three.module.js';
import {OX, OY} from '../../kit.js';
import {reka} from '../stajnia/pielegnacja.js';
import {naPlan, zPlanu, zSwiata, doSwiata, katX, KAT, STOI, LUNETA, DRAB, P, ZD, KV, K1} from './plan.js';
import {RYBY} from './houseboat.js';
import {zapisH, doAlbumu, NA_KLADCE} from './wejscia.js';
const {min, max, abs, hypot, exp, sin, cos, atan2, PI} = Math, rozn = (a, b) => atan2(sin(a - b), cos(a - b)), kl = (v, a, b) => v < a ? a : v > b ? b : v, STOP = Symbol('stop');
const WCZESNIE = ['Za wcześnie. Ryba jeszcze czyta menu.', 'Spokojnie. Na razie tylko woda.', 'Robak mówi, że nic się nie dzieje.'], UCIEKLA = ['Robak zjedzony. Ryba mówi: pyszne!', 'Popłynęła. Machnęła ogonem.', 'Bez pośpiechu. Jezioro nie ucieknie.'], WRACA = ['Plusk! I już w domu.', 'Wróciła. Opowie rodzinie.', 'Hop! Ryby nie lubią powietrza.'], WIDZI = ['Widzi! Aż podskoczył.', 'Teraz macha obiema rękami.', 'Tak to można do wieczora.'];
const CSS = 'body.wHouseboacie .skok{display:none}.luneta{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity .22s;background:radial-gradient(circle at 50% 47%,transparent 0,transparent min(41vh,41vw),#171226 calc(min(41vh,41vw) + 3px))}.luneta.jest{opacity:1}.luneta.ciemno{background:#171226}';

export class ObslugaHouseboatu {
  constructor(gra, w, {hud, graj}) {
    Object.assign(this, {gra, w, hud, graj, dom: null, A: [], zajety: false, bieg: 0, trasa: null, uj: null, ruch: false, co: null, dlon: 0, t: 0, Cz: [], czeka: null, szcz: null, drab: null, L: null, nr: 0, p: new T.Vector3(), c: new T.Vector3(), cel: new T.Vector3(), s: zapisH.czytaj()});
    if (!document.getElementById('houseboatCSS')) { const s = document.createElement('style'); s.id = 'houseboatCSS'; s.textContent = CSS; document.head.append(s); } this.szkl = Object.assign(document.createElement('div'), {className: 'luneta'}); hud.r.before(this.szkl); document.body.classList.add('wHouseboacie');
    w.naZnalezisko = (q, nowe) => { if (q.id === 'dziennik') { this.uj = {rodzaj: 'dziennik', a: 0, t: 3.2}; this.ruch = false; } if (!nowe) return; if (!this.s.zn.includes(q.id)) { this.s.zn.push(q.id); zapisH.zapisz(this.s); } if (q.id === 'dziennik') { const F = gra.op?.F; if (!F || doAlbumu(F)) this.za(5, () => { graj('karta'); hud.podpowiedz(F ? 'Nowa strona w albumie: Dziennik pokładowy.' : 'Dziennik trafi do albumu.', 4); }); } };
    if (w.odstawKonia()) this.za(5.2, () => { if (!this.zajety) hud.podpowiedz(gra.J.obok.kto === 'kon' ? 'Koń czeka na brzegu. Woli suche kopyta.' : 'Motor czeka na brzegu.', 3.4); });
    if (!w.nocJuz) this.za(9.5, () => { if (!this.zajety && !w.zmierzch) hud.podpowiedz('Zapal lampę, a zrobi się zmierzch.', 4.5); });
  }

  za(s, f) { this.Cz.push({t: this.t + s, f}); }
  zadanie(f) { const nr = ++this.bieg, ok = () => { if (nr !== this.bieg || !this.w) throw STOP; }; this.zajety = true; this.hud.podpowiedz(null); this.pokaz([]); f({ok, cz: s => new Promise((r, x) => this.za(s, () => { nr === this.bieg && this.w ? r() : x(STOP); }))}).catch(e => { if (e !== STOP) this.gra.bledy?.push('houseboat: ' + e.message); }).finally(() => { if (nr === this.bieg) this.koniec(); }); }
  pokaz(L) { this.hud.ustawAkcje(this.A = L); }
  
  wybor(L, s = 0) { this.pokaz(L); return new Promise(r => { const q = this.czeka = {r: v => { if (this.czeka === q) { this.czeka = null; r(v); } }}; if (s) this.za(s, () => q.r(null)); }); }


  akcje(gdzie) {
    if (this.zajety) return [...this.A]; const [u, v, z] = zSwiata(gdzie), w = this.w; if (w.przyDrzwiach(gdzie)) { this.dom.skad = {d: this.dom.W.WEJSCIA.find(q => q.id === 'houseboat_poklad'), ...NA_KLADCE}; return this.A = []; } let L = [];
    if (z > 2.4) { if (hypot(u - STOI.luneta[0], v - STOI.luneta[1]) < .95) L = [['hbLuneta', 'Popatrz przez lunetę', 'E', true]]; else if (hypot(u - DRAB.na[0] - .3, v - DRAB.na[1]) < 1.0) L = [['hbDol', 'Zejdź', 'E', true]]; }
    else if (u > K1 + .05) { if (hypot(u - DRAB.dol[0], v - 1.3) < .85) L = [['hbDach', 'Na dach', 'E', true], ['hbRyby', 'Łów ryby', 'Q', false]]; else if (u > 3.9) L = [['hbRyby', 'Łów ryby', 'E', true]]; }
    else if (abs(v) < KV && hypot(u - 1.2, v + .05) < .95 && !w.nocJuz) L = [['hbLampa', w.zmierzch ? 'Zgaś lampę' : 'Zapal lampę', 'E', !w.zmierzch]];
    this.A = L; return [...L];
  }
  /** true = przycisk nalezal do lodki; klawisze E, Q i Enter trafiaja tu jako 'wsiadz', 'prowadz', 'ok' */
  akcja(a) {
    if (a === 'ok' && this.hud.ek) return false; const k = {wsiadz: 'E', ok: 'E', prowadz: 'Q'}[a]; if (k) a = this.A.find(q => q[2] === k)?.[0] || (this.zajety ? '-' : a); if (this.zajety) { if (this.czeka && this.A.some(q => q[0] === a)) { this.czeka.r(a); return true; } return !['pauza', 'wznow', 'ust', 'lista', 'dotyk'].includes(a); } if (!a.startsWith('hb')) return false;
    if (a === 'hbLampa') { const z = !this.w.zmierzch; this.w.ustawZmierzch(z); this.graj('klik'); this.hud.podpowiedz(z ? 'Lampa świeci. Dzień idzie spać.' : 'Dzień wraca. Trochę zaspał.', 3.5); } else if (a === 'hbRyby') this.zadanie(q => this.lowic(q)); else if (a === 'hbLuneta') this.zadanie(q => this.patrzec(q)); else if (a === 'hbDach' || a === 'hbDol') this.zadanie(q => this.drabina(q, a === 'hbDach')); return true;
  }


  chlup(q, s = .5) { const [x, y] = naPlan(q.x, -q.z); this.gra.cz?.bryzg(x, y, doSwiata(0, 0).y, s); this.graj('chlup', {sila: s}); this.w.krag(); }
  
  lot(m, B, s, wys, f = () => {}) { return new Promise(r => { this.leci = {m, A: m.position.clone(), B: B.clone(), s, wys, f, t: 0, r}; }); }
  async lowic({ok, cz}) {
    const {w, hud} = this, W = w.wed, W3 = w.W3; this.kadr('ryby'); await this.idz([STOI.ryby], STOI.ryby[2]); ok(); W.jest = true; W.ugiecie = 0; W.naWodzie = 1; W.cel = null; W.spl.position.copy(W3(7.3, .5, P + 1.0)); this.co = 'wedka'; await cz(.35); let pierwszy = true;
    for (;;) {
      if (pierwszy) hud.podpowiedz('Zarzuć i patrz na spławik.', 4); pierwszy = false; if (await this.wybor([['hbZarzuc', 'Zarzuć', 'E', true], ['hbKoniec', 'Kończę', 'Q', false]]) !== 'hbZarzuc') return; ok(); hud.podpowiedz(null); this.pokaz([]); this.graj('swist', {sila: .5}); W.S.copy(W3(9.0 + Math.random() * .9, -.3 + Math.random() * 1.0, .02)); await this.lot(W.spl, W.S, .7, 1.3); ok(); this.chlup(W.S, .18); this.plywa = 1;
      const T0 = 2.4 + Math.random() * 3; this.za(T0 * .55, () => { if (this.plywa === 1) { this.skub = .4; w.krag(); } }); let a = await this.wybor([['hbCiagnij', 'Ciągnij!', 'E', false], ['hbKoniec', 'Kończę', 'Q', false]], T0); ok(); if (a === 'hbKoniec') return; if (a) { hud.podpowiedz(WCZESNIE[this.nr++ % 3], 3); await this.zwin(ok); continue; }
      this.plywa = 2; W.ugiecie = .5; this.graj('chlup', {sila: .35}); w.krag(); hud.wielki('Bierze!', 900); a = await this.wybor([['hbCiagnij', 'Ciągnij!', 'E', true]], 4.5); ok(); if (!a) { hud.podpowiedz(UCIEKLA[this.nr++ % 3], 3); await this.zwin(ok); continue; }
      this.pokaz([]); await this.zdobycz(ok, cz);
    }
  }
  async zwin(ok) { const W = this.w.wed; this.plywa = 0; this.pokaz([]); W.ugiecie = .25; await this.lot(W.spl, this.w.W3(7.3, .5, P + 1.0), .6, .5); W.ugiecie = 0; ok(); }
  async zdobycz(ok, cz) {
    const {w, hud, s} = this, W = w.wed, W3 = w.W3; let i = s.ryby % RYBY.length; if (!RYBY[i].k && s.kalosz) i = 0; const R = RYBY[i], m = w.dajRybe(i); this.plywa = 0; W.ugiecie = 1; m.scale.setScalar(2); this.chlup(W.S, .55); W.naWodzie = 0; m.position.copy(W.S).setY(-.3); W.cel = m.position;
    await this.lot(m, W3(6.35, .28, P + .72), .85, 1.1, (q, t) => { q.rotation.set(0, PI * .5 + t * 2.2, .9 - t * .9); }); ok(); this.macha = m; W.ugiecie = .3; s.ryby++; zapisH.zapisz(s); this.graj('sukces', {sila: .5}); hud.wielki(R.n + '!', 1300); await cz(.5); hud.podpowiedz(R.t, 3.6); await cz(2.9); this.macha = null;
    if (!R.k) { s.kalosz = true; zapisH.zapisz(s); await this.lot(m, W3(4.35, -.95, P + .02), .7, .5, q => { q.rotation.set(0, .6, 0); }); ok(); this.graj('klik'); hud.podpowiedz('Kalosz zostaje. Jezioro dziękuje.', 3); await cz(1.6); }
    else { W.ugiecie = 0; W.cel = null; W.naWodzie = 1; W.spl.position.copy(W3(7.3, .5, P + 1.0)); const B = W3(8.0, 1.5, -.35); await this.lot(m, B, .75, .9, (q, t) => { q.rotation.set(0, PI * .2, .7 - t * 2); }); ok(); W.S.copy(B).setY(.02); this.chlup(W.S, .5); hud.podpowiedz(WRACA[s.ryby % 3], 2.2); }
    W.cel = null; W.ugiecie = 0; W.naWodzie = 1; w.dajRybe(null); W.spl.position.copy(W3(7.3, .5, P + 1.0)); await cz(.5);
  }


  async patrzec({ok, cz}) {
    const {w, hud, gra} = this, O = w.OGIEN, S = this.szkl.classList; await this.idz([STOI.luneta], STOI.luneta[2]); ok(); this.co = 'luneta'; await cz(.45); S.add('jest', 'ciemno'); const pan = await w.wezPana(); ok(); await cz(.3);

    const sw = this.dom.sw0 || gra.sw, g = sw.grunt(O.x, O.y), kx = O.x - 6, ky = O.y + 16, x = O.x + 1.75, y = O.y + 1.0, cx = O.x + .8, cy = O.y + .4, z = max(g + 4.2, sw.grunt(kx, ky) + 2.2), a0 = atan2(cy - ky, cx - kx), hc = atan2(g + 1.05 - z, hypot(cx - kx, cy - ky)); this.L = {p: new T.Vector3(kx - OX, z, OY - ky), a0, a: a0 + (this.s.macha % 2 ? -.5 : .5), h: hc + .08, hc, w: 0, zoom: 30};
    pan.grupa.position.set(x - OX, sw.grunt(x, y), OY - y); pan.grupa.rotation.y = atan2(ky - y, kx - x); pan.grupa.visible = !gra.op?.akt?.get?.('straznik')?.m?.grupa?.visible; w.panPoza = 'macha'; w.luneta = true; this.dom.zimna = true; await cz(.25); S.remove('ciemno'); hud.podpowiedz('Kciukiem w bok. Szukaj ognia na cyplu.', 5); let raz = false;
    for (;;) {
      const L = [['hbDosc', 'Wystarczy', 'Q', false]]; if (raz) L.unshift(['hbMachaj', 'Odmachaj', 'E', true]); const a = await this.wybor(L, raz ? 0 : .2); ok(); if (a === 'hbDosc') break;
      if (!raz && this.L.w > .7) { raz = true; this.graj('sukces', {sila: .5}); hud.podpowiedz(null); hud.wielki('Pan macha!', 1600); this.s.macha++; zapisH.zapisz(this.s); this.za(1.7, () => { if (this.L) hud.podpowiedz('Albo bardzo grzeczny krzak.', 3); }); }
      if (a === 'hbMachaj') { w.panPoza = 'radosc'; this.graj('czysto', {seria: 2, sila: .6}); hud.podpowiedz(WIDZI[this.nr++ % 3], 3); this.za(2.6, () => { if (this.w) this.w.panPoza = 'macha'; }); }
    }
    this.pokaz([]); S.add('ciemno'); await cz(.25); this.zLunety(); await cz(.12);
  }
  zLunety() { this.L = null; if (this.w?.luneta) { this.w.luneta = false; this.w.wezPana().then(p => { p.grupa.visible = false; }).catch(() => {}); } this.szkl.classList.remove('jest', 'ciemno'); if (this.dom) this.dom.zimna = true; }


  async drabina({ok}, wGore) {
    const nad = [DRAB.gora[0] - .55, DRAB.gora[1], ZD]; await this.idz([wGore ? STOI.drabina : nad], 180); ok(); const D = wGore ? [STOI.drabina.slice(0, 2).concat(P), DRAB.dol, DRAB.gora, nad, DRAB.na] : [nad, DRAB.gora, DRAB.dol, [5.05, .95, P]]; this.szcz = {krok: .9};
    for (let i = 1; i < D.length; i++) { const A = D[i - 1], B = D[i], pion = abs(B[2] - A[2]) > .5, l = hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]); await new Promise(r => { this.drab = {A, B, s: max(.12, l / (pion ? 1.35 : 1.6)), t: 0, r, pion}; }); ok(); if (pion) this.graj('klik'); }
  }
  koniec() { Object.assign(this, {zajety: false, co: null, uj: null, trasa: null, szcz: null, drab: null, plywa: 0, macha: null, leci: null, czeka: null, A: []}); if (this.L) this.zLunety(); if (this.w) { const W = this.w.wed; W.jest = false; W.cel = null; W.spl.visible = false; this.w.dajRybe(null); if (this.dom) { this.dom.kat = this.gra.J.pieszy.kat; this.dom.zimna = true; } } this.hud.ustawAkcje([]); }


  kadr(rodzaj) { this.uj = {rodzaj, a: 0}; }
  
  idz(PP, k) { return new Promise(ok => { this.trasa = {P: PP, k, t: 0, n: 0, ok}; }); }
  steruj(dt, a, we) {
    this.t += dt; for (let i = 0; i < this.Cz.length; i++) if (this.Cz[i].t <= this.t) this.Cz.splice(i--, 1)[0].f(); const W = this.w?.wed; if (!W) return;
    if (this.L) { const c = cos(this.dom.kat), s = sin(this.dom.kat), fx = we.kx * s - we.ky * c, fy = -(we.kx * c + we.ky * s), L = this.L; L.a = L.a0 + kl(L.a - L.a0 - fx * dt * .5, -.75, .75); L.h = kl(L.h - fy * dt * .3, -.42, .14); const d = hypot(L.a - L.a0, L.h - L.hc); L.w = d < .13 ? L.w + dt : 0; if (d < .2 && abs(fx) + abs(fy) < .05) { L.a += (L.a0 - L.a) * (1 - exp(-dt * 1.2)); L.h += (L.hc - L.h) * (1 - exp(-dt * 1.2)); } L.zoom += ((d < .2 ? 15 : 30) - L.zoom) * (1 - exp(-dt * 2)); }
    we.skok = we.skokNac = false; this.ruch = hypot(we.kx, we.ky) > .15; if (!this.zajety) return; we.kx = we.ky = 0;

    this.skub = max(0, (this.skub || 0) - dt); if (this.plywa) W.spl.position.y = .06 + .018 * sin(this.t * 2.6) - (this.skub ? .07 * sin(this.skub * 16) ** 2 : 0) - (this.plywa === 2 ? .2 + .08 * sin(this.t * 13) : 0);
    const l = this.leci; if (l) { l.t = min(1, l.t + dt / l.s); l.m.position.lerpVectors(l.A, l.B, l.t); l.m.position.y += 4 * l.wys * l.t * (1 - l.t); l.f(l.m, l.t); if (l.t >= 1) { this.leci = null; l.r(); } } if (this.macha && !l) this.macha.rotation.set(sin(this.t * 7) * .14, PI * .5 + 2.2 + sin(this.t * 2) * .3, sin(this.t * 11) * .16);
    const s = this.trasa; if (!s) { a.vx = a.vy = 0; return; } s.t += dt; const [u, v] = zPlanu(a.x, a.y), c = s.P[s.n];
    if (c) { const du = c[0] - u, dv = c[1] - v, d = hypot(du, dv); if (d < .08) { s.n++; s.t = 0; } else if (s.t > 3.2) { [a.x, a.y] = naPlan(...s.P.at(-1)); s.n = s.P.length; } else { const f = atan2(dv, du) + KAT * PI / 180, m = kl(d * 1.6, .18, .82); we.kx = cos(f) * m; we.ky = sin(f) * m; } }
    else { const k = katX(s.k), r = rozn(k, a.kat); a.vx = a.vy = 0; a.kat += r * (1 - exp(-dt * 9)); if (abs(r) < .08) { a.kat = k; this.trasa = null; s.ok(true); } }
  }
  
  poza(dt, a, j) {
    const D = this.drab, W = this.w.wed, J = j.jezdziec; if (D) {
      if (this.gra.stan === 'jazda') D.t = min(1, D.t + dt / D.s); const q = D.A.map((x, i) => x + (D.B[i] - x) * D.t), p = doSwiata(...q); [a.x, a.y] = naPlan(q[0], q[1]); a.z = p.y; a.vx = a.vy = a.vz = 0; a.wPow = false; a.kat = katX(180); j.grupa.position.copy(p); j.grupa.rotation.set(0, a.kat, 0); if (D.pion && J) { this.cel.copy(doSwiata(q[0] - .24, q[1] - .1, Math.round((q[2] + 1.0) / .3) * .3)); reka(J, this.cel, .9, .9); } if (D.t >= 1) { this.drab = null; D.r(); } return; }
    this.dlon += ((this.co ? 1 : 0) - this.dlon) * (1 - exp(-dt * 8)); if (!J || this.dlon < .02) return; if (this.co) this.ost = this.co; this.cel.copy(this.ost === 'wedka' ? doSwiata(W.reka.x, -W.reka.z, W.reka.y) : doSwiata(LUNETA[0] - .32, LUNETA[1] - .08, LUNETA[2] - .06)); reka(J, this.cel, this.dlon, .9);
  }
  kamera(cam, dt) {
    if (this.L) { const L = this.L, r = this.t, a = L.a + .004 * sin(r * .9), h = L.h + .003 * sin(r * 1.3), f = innerHeight > innerWidth ? min(75, L.zoom * innerHeight / innerWidth * 1.05) : L.zoom; cam.position.copy(L.p); this.c.set(L.p.x + cos(a) * cos(h), L.p.y + sin(h), L.p.z - sin(a) * cos(h)); cam.up.set(0, 1, 0); cam.lookAt(this.c); if (abs(cam.fov - f) > .01) { cam.fov = f; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); return false; }
    const u = this.uj; if (!u) return false; if (u.t && (this.ruch || (u.t -= dt) <= 0)) { this.uj = null; return false; } if (!u.a) { u.a = 1; this.p.copy(cam.position); this.c.copy(this.dom.patrz); this.fov = cam.fov; } const k = this.w.ujecie(u.rodzaj, innerWidth / innerHeight), g = 1 - exp(-dt * 3.4); this.p.lerp(k.p, g); this.c.lerp(k.cel, g); this.fov += (k.fov - this.fov) * g;
    cam.position.copy(this.p); cam.up.set(0, 1, 0); cam.lookAt(this.c); cam.fov = this.fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); if (u.t) this.gra.G.jezdziec.grupa.visible = false;  return !u.t;
  }
  zwolnij() { this.bieg++; this.Cz = []; this.zajety = false; this.L = null; document.body.classList.remove('wHouseboacie'); this.szkl.remove(); this.w.luneta = false; this.w = null; }
}
