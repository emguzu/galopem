
import * as T from '../../../lib/three.module.js';
import {createHorse} from '../../../postacie/index.js';
import {opcjeKonia, zapiszWyglad} from '../../../gra/wyglad.js';
import {naPlan, zPlanu, katX, KAT} from './plan.js';
import {reka} from './pielegnacja.js';
import {wczytajStado, zapiszStado, dosiadz, czysteImie, zMasci, PODPOWIEDZI} from './stado.js';
const {min, max, abs, hypot, exp, sin, cos, atan2} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v, rozn = (a, b) => atan2(sin(a - b), cos(a - b)), czekaj = ms => new Promise(f => setTimeout(f, ms));


const CSS = `body.wStajni .skok{display:none}
body.wStajni .akcje{flex-wrap:wrap-reverse;gap:10px;box-sizing:border-box;padding:0 calc(14px + var(--sp)) 0 calc(14px + var(--sl));pointer-events:none}
body.wStajni .akcje .akcja{pointer-events:auto;flex:0 1 auto;font-size:18px}
@media (max-aspect-ratio:1/1){body.wStajni .akcje .akcja{flex:1 1 calc(50% - 5px);max-width:calc(50% - 5px);padding:8px 6px 9px}body.wStajni .akcje .akcja:only-child{max-width:240px}body.wStajni .podp{left:16px;right:16px;width:auto;bottom:calc(158px + var(--sd))}}
@media (min-aspect-ratio:1/1){body.wStajni .akcje{justify-content:flex-end;padding-left:34%}body.wStajni .podp{bottom:calc(26px + var(--sd));width:min(330px,30%)}}
.stImie h1{margin-bottom:10px}.stImie .imie{font-size:24px;text-align:center;min-height:54px}`;

export class ObslugaStajni {
  
  constructor(gra, w, {hud, graj}) {
    Object.assign(this, {gra, w, hud, graj, i: -1, uj: null, zKoniem: false, p: new T.Vector3(), c: new T.Vector3(), dom: null, trasa: null, szcz: null, pisze: false, zajety: false, ruch: false, wys: 0, dlon: 0, t: 0, A: [], ray: new T.Vector3(), cel: new T.Vector3()});
    if (!document.getElementById('stajniaCSS')) { const s = document.createElement('style'); s.id = 'stajniaCSS'; s.textContent = CSS; document.head.append(s); } document.body.classList.add('wStajni');
    this.st = wczytajStado(gra.wyglad); this.st.konie.forEach((q, i) => { if (!gra.stajnia?.jest?.(i)) w.wstawKonia(i, this.kon(i), {imie: q.imie}); else w.tabliczka(i, q.imie); }); w.naDzwiek = graj;
    w.naZdarzenie = e => { if (e.typ === 'zjadl') hud.podpowiedz(e.ile >= 1 ? 'Najedzony po same uszy.' : 'Chrup, chrup. Prosi o jeszcze.', 3); else if (e.typ === 'czysty') { hud.wielki('Lśni!', 1100); graj('sukces', {sila: .5}); if (this.szcz) this.szcz.koniec = 1.6; } else if (e.typ === 'czysciej') graj('punkt'); };

    const pl = gra.r?.domElement, z = e => { const s = this.szcz; if (!s) return; if (e.type === 'pointerdown') { if (e.target !== pl || s.palec != null) return; s.palec = e.pointerId; } else if (s.palec !== e.pointerId) return; e.stopPropagation(); if (e.type === 'pointerup' || e.type === 'pointercancel') { s.palec = null; return; } if (e.cancelable) e.preventDefault(); s.auto = null; s.cisza = 0; const q = w.zKamery(s.i, gra.kam, e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), H = w.miejsca[s.i].kon.wymiary.sk; s.cd = kl(q.d, -.85 * H, .48 * H); s.ch = kl(q.h, .86 * H, 1.5 * H); };
    this.nasluch = ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].map(n => { addEventListener(n, z, {capture: true, passive: false}); return () => removeEventListener(n, z, {capture: true}); });
  }
  kon(i) { return createHorse({...opcjeKonia({...this.gra.wyglad, ...this.st.konie[i]}), siodlo: false, oglowie: false, ziarno: 5 + i * 3}); }
  get imie() { return this.st.konie[this.i]?.imie; }
  
  zWybiegu(gdzie) { const z = this.gra.stajnia; if (!z?.jest) return -1; const [u, v] = this.w.zSwiata(gdzie); let n = -1, m = v > 7.2 && u < 5 ? 99 : 2.6; this.w.miejsca.forEach((q, i) => { if (q.kon || !z.jest(i)) return; const d = hypot(q.u - u, 5.1 - v); if (d < m) { m = d; n = i; } }); return n; }


  
  akcje(gdzie) {
    const w = this.w; if (this.pisze || this.zajety) return this.A = []; if (this.szcz) { this.i = this.szcz.i; return this.A = w.miejsca[this.i].czystosc >= 1 ? [['stOdloz', 'Gotowe', 'Q', false], ['stJazda', 'Jedziemy!', 'E', true]] : [['stPociagnij', 'Szczotkuj', 'E', true], ['stOdloz', 'Odłóż szczotkę', 'Q', false]]; }
    const i = this.i = w.obokKonia(gdzie), m = w.miejsca[i]; if (!m) { const z = this.zWybiegu(gdzie); if (z >= 0) { this.i = z; return this.A = [['stZawolaj', 'Zawołaj konia', 'E', true]]; } return this.A = []; } if (m.droga || !['boks', 'korytarz'].includes(m.stan)) return this.A = [];
    return this.A = m.stan === 'korytarz' ? [['stSzczotka', 'Szczotkuj', 'E', m.czystosc < 1], ['stJazda', 'Jedziemy!', '', true], ['stBoks', 'Do boksu', 'Q', false], ['stWybieg', 'Na wybieg', '', false]] : [['stWyjdz', 'Wyprowadź', 'E', true], ['stKarm', 'Marchewka', 'Q', false], ['stImie', this.imie ? 'Zmień imię' : 'Nadaj imię', '', false]];
  }
  /** true = przycisk nalezal do stajni; klawisze E i Q trafiaja tu jako 'wsiadz' i 'prowadz' */
  akcja(a) {
    if (this.pisze || this.zajety) return a !== 'pauza' && a !== 'ok' && a !== 'ust'; if (!this.A?.length || this.i < 0) return false; const kl2 = a === 'wsiadz' ? 'E' : a === 'prowadz' ? 'Q' : null; if (kl2) a = this.A.find(q => q[2] === kl2)?.[0] || ''; if (!a.startsWith('st')) return false; const i = this.i;
    if (a === 'stPociagnij') this.pociagnij(); else if (a === 'stOdloz') this.odloz(); else this.rob({stKarm: this.karm, stWyjdz: this.wyprowadz, stBoks: this.doBoksu, stSzczotka: this.czysc, stJazda: this.jazda, stWybieg: this.wybieg, stZawolaj: this.zawolaj, stImie: this.nazwij}[a], i); this.hud.ustawAkcje(this.szcz ? this.akcje(this.cel) : []); return true;
  }
  async rob(f, i) { if (!f || this.zajety) return; this.zajety = true; try { await f.call(this, i); } catch (e) { this.gra.bledy?.push('stajnia: ' + e.message); } this.zajety = false; }


  async karm(i) { this.kadr('karmienie', 9, i); const s = this.w.stanowisko('karmienie', i); if (await this.idz([s.uv], s.k) && this.w) { this.podaje = i; await this.w.nakarm(i, 'marchew'); this.podaje = -1; if (this.uj) this.uj.t = .7; } }
  
  async doBoksu(i) { this.odloz(); const m = this.w.miejsca[i]; this.kadr('calosc', 99, i); await this.idz([[m.u - 1.0, 8.2], [m.u + 1.9, 8.5]], -125, true); if (!this.w) return; await this.w.wroc(i); if (this.uj) this.uj.t = .8; }
  async wyprowadz(i) {
    const w = this.w, inny = w.miejsca.findIndex((m, j) => j !== i && m.stan === 'korytarz'); if (inny >= 0) { this.hud.podpowiedz((this.st.konie[inny].imie || 'Tamten koń') + ' wraca do siebie, już robi miejsce.', 4); await w.wroc(inny); if (!this.w) return; }
    const m = w.miejsca[i]; w.wybierz(i); this.kadr('calosc', 99, i); const idzie = this.idz([[m.u + 1.35, 7.4]], -120, true); await w.wyprowadz(i); await idzie; if (!this.w) return; const s = w.stanowisko('bok', i); this.kadr('bok', 1e9, i); await this.idz([[m.u - .1, 7.75], s.uv], s.k, true);
    if (this.w) this.hud.podpowiedz(m.czystosc < 1 ? 'Ktoś się tarzał w błocie. Weź szczotkę!' : 'Gotowy do drogi.', 5);
  }
  async czysc(i) { const s = this.w.stanowisko('bok', i); this.kadr('bok', 1e9, i); await this.idz([s.uv], s.k, true); if (!this.w) return; const H = this.w.miejsca[i].kon.wymiary.sk; this.kadr('szczotka', 1e9, i); this.szcz = {i, d: .1 * H, h: 1.15 * H, cd: .1 * H, ch: 1.15 * H, dd: .1 * H, palec: null, auto: null, cisza: 0, koniec: 0, podest: s.podest, glos: 0}; this.hud.podpowiedz('Jeździj palcem po błocie, aż koń zacznie lśnić.', 5); this.pociagnij(); }
  
  pociagnij() { const s = this.szcz; if (!s) return; const q = this.w.najbrudniej(s.i), H = this.w.miejsca[s.i].kon.wymiary.sk; s.cisza = 0; s.auto = {t: 0, d: q?.d ?? -.15 * H, h: q?.h ?? 1.2 * H}; }
  odloz() { if (!this.szcz) return; this.szcz = null; this.w.szczotkaW(null); }
  async jazda(i) {
    this.odloz(); const {gra, st} = this; if (!st.konie[i].imie && !await this.nazwij(i, true)) return; if (!this.w) return;
    if (i !== st.wybrany) { dosiadz(st, i, gra.wyglad); zapiszWyglad(gra.wyglad); this.odswiezKonia(); } this.kadr('calosc', 9, i); this.w.wyprowadz(i, 'brama'); await czekaj(1900); if (!this.w) return; this.zKoniem = true; await this.dom?.wyjdz('stajnia');
  }
  
  odswiezKonia() { const {gra} = this, K = gra.kamera, f = K?.film; if (K && !f) K.film = {};  try { gra.kreator?.naZmiane?.('kon'); gra.kreator?.naZmiane?.('imie'); } finally { if (K) K.film = f; } }
  
  async wybieg(i) {
    this.odloz(); const {gra, w} = this, z = gra.stajnia; this.kadr('calosc', 9, i); w.wyprowadz(i, 'padok'); this.graj('rzenie', {sila: .5}); await czekaj(2300); if (!this.w) return;
    if (i === this.st.wybrany || !z?.wypusc) { await this.dom?.wyjdz('stajnia_padok'); const [x, y] = naPlan(9.6, 11.9), k = gra.J?.kon; if (k && gra.J.ostatni === 'kon') { k.ustaw(x, y, katX(160)); gra.J.jakWolny = 'stoi'; } }
    else { const k = w.zabierz(i), gk = gra.J?.kon, [x, y] = naPlan(3.4, 17.1); await this.dom?.wyjdz('stajnia_padok'); z.wypusc(i, k); if (gk && gra.J.ostatni === 'kon') gk.ustaw(x, y, katX(15));  }
  }
  async zawolaj(i) { const k = this.gra.stajnia.oddaj(i); if (!k) return; this.graj('rzenie', {sila: .35}); this.w.zWybiegu(i, k, {imie: this.st.konie[i].imie}); this.hud.podpowiedz('Słychać kopyta przy małej bramce.', 3); this.kadr('calosc', 99, i); const [u, v] = zPlanu(this.gra.J.pieszy.x, this.gra.J.pieszy.y), bok = u < 6 && v > 6.3 ? this.idz([[3.1, 5.7]], 100, true) : null;  await bok; if (!this.w) return; await this.w.wroc(i); if (this.uj) this.uj.t = 1.2; }
  
  nazwij(i, droga = false) {
    const {hud, st} = this, q = st.konie[i]; this.pisze = true; hud.ustawAkcje([]); if (!droga) this.kadr('przod', 1e9, i); return new Promise(ok => {
      const el = (t, k, txt) => { const e = document.createElement(t); if (k) e.className = k; if (txt) e.textContent = txt; return e; }, pole = el('input', 'imie'), rz = el('div', 'rzad'); Object.assign(pole, {value: q.imie, maxLength: 14, autocomplete: 'off', spellcheck: false, placeholder: zMasci(q)}); pole.setAttribute('aria-label', 'Imię konia'); let n = i * 3 + (Date.now() % 7);
      const koniec = () => { if (!this.pisze) return; this.pisze = false; q.imie = czysteImie(pole.value) || (droga ? zMasci(q) : q.imie); zapiszStado(st); this.w?.tabliczka(i, q.imie); if (i === st.wybrany && q.imie) { this.gra.wyglad.imieKonia = q.imie; zapiszWyglad(this.gra.wyglad); this.gra.kreator?.naZmiane?.('imie'); } hud.zamknij(); this.graj('wybierz'); if (this.uj && !droga) this.uj.t = 1.6; ok(true); };
      pole.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { pole.blur(); koniec(); } }); rz.append(hud.duzy('Podpowiedz', () => { pole.value = PODPOWIEDZI[n++ % PODPOWIEDZI.length]; this.graj('klik'); }), hud.duzy('Gotowe', koniec, 'ceg')); hud.ekran(hud.karta('plansza stImie', el('h1', '', 'Jak ma na imię?'), pole, rz), true); });
  }


  kadr(rodzaj, s, i = this.i) { this.uj = {rodzaj, i, t: s, a: this.uj ? 1 : 0}; }
  
  idz(P, k, mus = false) { this.trasa?.ok(false); return new Promise(ok => { this.trasa = {P: P.map(q => [...q]), k, mus, t: 0, n: 0, ok}; }); }
  
  steruj(dt, a, we) {
    if (!this.w) return; this.t += dt; this.ruch = hypot(we.kx, we.ky) > .15; const zero = () => { we.kx = we.ky = 0; we.skok = we.skokNac = false; }; we.skokNac = we.skok = false; if (this.pisze) return zero();
    if (this.szcz) { if (this.ruch && this.szcz.palec == null) { this.odloz(); return; } zero(); return this.szczotkuj(dt, a); }
    const s = this.trasa; if (!s) return; if (this.ruch && !s.mus) { this.trasa = null; s.ok(false); return; } this.ruch = false; zero(); s.t += dt; const [u, v] = zPlanu(a.x, a.y), c = s.P[s.n]; if (c) { const du = c[0] - u, dv = c[1] - v, d = hypot(du, dv), ost = s.n === s.P.length - 1; if (d < (ost ? .07 : .4)) s.n++; else if (s.t > 5) { [a.x, a.y] = naPlan(...s.P.at(-1)); s.n = s.P.length; } else { const f = atan2(dv, du) + KAT * Math.PI / 180, m = ost ? kl(d * 1.6, .16, .82) : .82; we.kx = cos(f) * m; we.ky = sin(f) * m; } }
    else { const k = katX(s.k), r = rozn(k, a.kat); a.kat += r * (1 - exp(-dt * 9)); if (abs(r) < .08) { a.kat = k; this.trasa = null; s.ok(true); } }
  }
  szczotkuj(dt, a) {
    const s = this.szcz, w = this.w, m = w.miejsca[s.i]; if (m.stan !== 'korytarz') return this.odloz(); const H = m.kon.wymiary.sk; s.cisza += dt; if (s.auto) { const q = s.auto; q.t += dt; s.cd = kl(q.d + sin(q.t * 9) * .17 * H, -.85 * H, .48 * H); s.ch = q.h - .05 * H * cos(q.t * 4.5); if (q.t > 1.9) s.auto = null; } else if (s.cisza > 6 && m.czystosc < 1) { s.cisza = 0; this.hud.podpowiedz('Przeciągnij palcem po koniu.', 3); this.pociagnij(); }
    const f = 1 - exp(-dt * 16), dd = (s.cd - s.d) * f, dh = (s.ch - s.h) * f, droga = hypot(dd, dh); s.d += dd; s.h += dh; s.pd = (s.pd || 0) + (kl(dd / max(dt, .001), -2, 2) * .12 - (s.pd || 0)) * f; const p = w.szczotkaW(s.i, s.d, s.h, s.pd); s.p = w.grupa.localToWorld(p.clone()); if (droga > .0005 && m.czystosc < 1) w.czysc(s.i, droga, s.p); if ((s.glos -= droga) < 0) { s.glos = .38; this.graj('krok', {sila: .3, podloze: 'trawa'}); /* docelowo dzwiek 'szczotka' */; }
    s.dd += (kl(s.d + .06, -.58 * H, .42 * H) - s.dd) * (1 - exp(-dt * 5)); const q = w.stanowisko('bok', s.i).uv, [x, y] = naPlan(m.x - s.dd, q[1]); a.vx = a.vy = 0; s.krok = hypot(x - a.x, y - a.y) / max(dt, .001); a.x += (x - a.x) * min(1, dt * 10); a.y += (y - a.y) * min(1, dt * 10); a.kat += rozn(katX(-90), a.kat) * min(1, dt * 9); if (s.koniec && (s.koniec -= dt) <= 0) { this.odloz(); this.kadr('calosc', 1e9, s.i); this.hud.podpowiedz('Teraz można się w nim przejrzeć.', 4); }
  }
  
  poza(dt, a, j) {
    const s = this.szcz, J = j.jezdziec, wy = s ? s.podest : 0; this.wys += (wy - this.wys) * (1 - exp(-dt * 9)); if (this.wys > .002) { j.grupa.position.y += this.wys; j.grupa.updateMatrixWorld(true); } const m = this.w.miejsca[this.podaje] || null; this.dlon += ((s?.p || m ? 1 : 0) - this.dlon) * (1 - exp(-dt * 8)); if (!J || this.dlon < .02) return;
    const g = this.w.grupa; if (s?.p) { this.cel.copy(s.p); g.worldToLocal(this.cel); this.cel.z -= .13; this.cel.y += .015; g.localToWorld(this.cel); } else if (m) { this.cel.copy(this.w.pysk(this.podaje)); this.cel.y -= .1; } reka(J, this.cel, this.dlon, s ? .8 : .5);
  }
  
  kamera(cam, dt) { const u = this.uj; if (!u) return false; if (!this.szcz && !this.pisze && !this.trasa && this.ruch || (u.t -= dt) <= 0) { this.uj = null; return false; } const k = this.w.ujecie(u.rodzaj, u.i, innerWidth / innerHeight), f = u.a ? 1 - exp(-dt * 3.6) : 1; u.a = 1; this.p.lerp(k.p, f); this.c.lerp(k.cel, f); this.fov = u.t0 ? this.fov + (k.fov - this.fov) * f : k.fov; u.t0 = 1; cam.position.copy(this.p); cam.up.set(0, 1, 0); cam.lookAt(this.c); if (abs(cam.fov - this.fov) > .01) { cam.fov = this.fov; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); return true; }
  zwolnij() { this.trasa?.ok(false); this.trasa = null; this.szcz = null; document.body.classList.remove('wStajni'); for (const f of this.nasluch) f(); const K = this.w.miejsca.map(m => m.kon).filter(Boolean); this.w.naZdarzenie = null; this.w = null; for (const k of K) try { k.grupa.removeFromParent(); k.zniszcz(); } catch {  } }
}
