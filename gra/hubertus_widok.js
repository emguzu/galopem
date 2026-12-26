 
 
import * as T from '../lib/three.module.js';
import {OX, OY} from '../swiat/kit.js';
import * as S from '../swiat/styl.js';
import {MODELE} from '../postacie/gry.js';
import {createFoxTail, createFox} from '../postacie/kita.js';
import {roznica} from './fizyka.js';
const {sin, cos, abs, min, max, hypot, atan2, random, PI} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v, gl = t => (t = kl(t, 0, 1), t * t * (3 - 2 * t)), LISCIE = ['#ffd23e', '#ffb52e', '#ffe88a', '#ff7a3c', '#ffd23e'], NL = 130;
const WYGLAD = {
  kon: [[{rasa: 'duzy', masc: 'gniady', odmiany: ['gwiazdka'], czaprak: '#3f7f78'}, {stroj: 'borys'}], [{rasa: 'duzy', masc: 'siwy', czaprak: '#6a4c93'}, {stroj: 'iga'}]],
  motor: [[{barwy: 'zielony'}, {stroj: 'cross', kask: '#3f7f78', bluza: '#3f7f78', fryzura: 'krotkie', rzesy: false}], [{barwy: 'sloneczny'}, {stroj: 'cross', kask: '#6a4c93', bluza: '#6a4c93', fryzura: 'loki'}]]};

export function stworz(gra, {hud, graj}) { return new Widok(gra, hud, graj); }
class Widok {
  constructor(gra, hud, graj) {
    Object.assign(this, {gra, hud, graj, Z: null, N: null, kto: null, t: 0, kolej: []}); const g = this.g = new T.Group(); g.name = 'hubertus'; g.userData.styl = false; g.visible = false; gra.scena.add(g); gra.na('*', (d, typ) => { if (this.Z) this.zdarzenie(typ, d); });
    this.kita = createFoxTail(); this.lisek = createFox(); g.add(this.kita.grupa, this.lisek.grupa);
     
    const K = []; for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI + PI / 2, r = i % 2 ? .4 : i === 0 ? 1 : i === 4 || i === 6 ? .72 : .92; K.push(new T.Vector2(cos(a) * r, sin(a) * r)); } const lg = new T.ShapeGeometry(new T.Shape(K)).rotateX(-PI / 2); this.lis = new T.InstancedMesh(lg, new T.MeshBasicMaterial({color: '#ffffff', side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3}), NL); this.lis.frustumCulled = false; this.lis.count = 0; this.lis.renderOrder = 3; this.lis.setColorAt(0, new T.Color('#fff')); this.L = []; g.add(this.lis);
     
    this.znak = new T.Mesh(new T.RingGeometry(.82, 1, 36).rotateX(-PI / 2), new T.MeshBasicMaterial({color: '#ffe28a', transparent: true, opacity: .8, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5})); this.znak.renderOrder = 14; this.znak.scale.set(1.7, 1, .85); g.add(this.znak);
    this.plamy = [0, 1].map(() => { const m = new T.Mesh(new T.CircleGeometry(1, 20).rotateX(-PI / 2), new T.MeshBasicMaterial({color: '#2a2036', transparent: true, opacity: .34, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4})); m.scale.set(1.25, 1, .55); m.renderOrder = 2; g.add(m); return m; });
    for (const m of [this.lis, this.znak, ...this.plamy]) m.userData.styl = false;  
    const k = this.kolko = document.createElement('div'); k.style.cssText = 'position:absolute;left:0;top:0;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;opacity:0;pointer-events:none;will-change:transform;box-shadow:0 0 0 3px #2b2036;-webkit-mask:radial-gradient(circle,transparent 17px,#000 18px);mask:radial-gradient(circle,transparent 17px,#000 18px)'; hud.r.append(k);
     
    const kr = this.kitki = document.createElement('div'); kr.className = 'przejazd'; kr.style.cssText = 'top:calc(84px + var(--sg));padding:0;min-width:0;display:none;gap:5px;pointer-events:none'; kr.innerHTML = Array(3).fill('<svg viewBox="0 0 30 40" style="width:30px;height:40px;transition:transform .3s,opacity .3s"><path d="M13 2c8 3 14 12 13 21-1 7-6 13-14 15C5 33 2 26 4 18 6 12 8 9 7 4z" fill="#e2702a" stroke="#2b2036" stroke-width="3" stroke-linejoin="round"/><path d="M4.5 25l5 3 4-4 5 4 6-3c-2 6-6 10-12.5 12C8 34 5 30 4.5 25z" fill="#fff6e2"/></svg>').join(''); hud.r.append(kr);
    this.v1 = new T.Vector3(); this.v2 = new T.Vector3(); this.v3 = new T.Vector3(); this.pop0 = new T.Vector3(); this.m = new T.Matrix4(); this.q = new T.Quaternion(); this.e = new T.Euler();
  }
  zbuduj(kto) {
    if (this.kto === kto) return; for (const n of this.N || []) { n.m.grupa.removeFromParent(); n.j.grupa.removeFromParent(); try { n.m.zniszcz(); n.j.zniszcz(); } catch {   } } this.kto = kto;
    this.N = WYGLAD[kto].map(([a, b], i) => { const m = MODELE[kto](a), j = MODELE.jezdziec(b), n = {m, j, s: {}, i}; for (const q of [m, j]) { q.grupa.traverse(o => { if (o.isMesh && !o.userData.kontur && o.material.emissive) { o.material.emissive.set('#5a3a34'); o.material.emissiveIntensity = this.gra.STR.obraz?.bohaterMin ?? .3; } }); this.g.add(q.grupa); } if (kto === 'kon') m.naKopyto = (noga, sila) => this.tupot(n, noga, sila); return n; });
  }
   
  wzor() { const W = WYGLAD.kon.map(([a]) => MODELE.kon(a)); for (const m of W) m.grupa.traverse(o => { if (o.isMesh && !o.userData.kontur && o.material.emissive) { o.material.emissive.set('#5a3a34'); o.material.emissiveIntensity = this.gra.STR.obraz?.bohaterMin ?? .3; } }); return {L: W.map(m => m.grupa), posprzataj: () => W.forEach(m => { m.grupa.removeFromParent(); try { m.zniszcz(); } catch {   } })}; }
  start(Z) { this.zbuduj(Z.kto); this.Z = Z; Z.widok = this; this.N[0].n = Z.lis; this.N[1].n = Z.druh; this.g.visible = true; this.kita.skocz(); this.L.length = 0; this.lis.count = 0; this.nosi = 'lis'; this.lot = 1; this.kolej.length = 0; this.tLisek = 0; this.ukl = false; this.lOst = null; this.postaw(Z.J.a, 9, 4.5, true); }
  koniec() { this.Z = null; this.g.visible = false; this.kolko.style.opacity = 0; this.kitki.style.display = 'none'; this.kitkiS = this.kitkiN = undefined; for (const i of [0, 1]) if (this.zr?.[i]) this.gra.dzwiek?.zrodlo('hub' + i, null); this.zr = null; }
   
  cienie() { return this.Z ? [...this.N.flatMap(n => [n.m.grupa, n.j.grupa]), this.kita.grupa, this.lisek.grupa] : []; }

   
   
  tupot(n, noga, sila) { const Z = this.Z; if (!Z || this.gra.stan === 'pauza') return; const a = Z.J.a, f = n.n.a, d = hypot(f.x - a.x, f.y - a.y), s = sila * .7 / (1 + (d / 13) ** 2); if (s > .035) this.graj('kopyto', {noga, sila: s, podloze: this.gra.sw.podloze(f.x, f.y, f.z)}); }
  rog(konc) { const dz = this.gra.dzwiek; if (!dz) return; try { if (dz.opo?.gotowy && dz.opo.rog) dz.opo.rog(); else { const t = dz.t(); (konc ? [[0, 0], [2, .22], [4, .44], [5, .66]] : [[0, 0], [2, .3], [4, .6]]).forEach(([st, k], i, L) => dz.nutka('flet', st, t + k, .5, i === L.length - 1 ? 1.1 : .28, -1)); } } catch {   } }
  silniki() { const dz = this.gra.dzwiek; if (this.kto !== 'motor' || !dz) return; this.zr ||= []; for (const n of this.N) { const a = n.n.a; let z = this.zr[n.i]; if (!z) try { z = this.zr[n.i] = dz.zrodlo('hub' + n.i, {co: 'ciagnik', x: a.x, y: a.y, zasieg: 13, g: .5, r: 1.7}) || {}; } catch { z = this.zr[n.i] = {}; } z.x = a.x; z.y = a.y; } }

   
   
  powiedz(t, s = 3.4, odRazu = false) { if (odRazu) { this.kolej.length = 0; this.hud.podpowiedz(t, s); } else this.kolej.push([t, s, 6]); }
  zdarzenie(typ, d) {
    const Z = this.Z, h = this.hud, a = Z.J.a, cz = this.gra.cz, ZOST = ['', 'zostały dwa', 'został jeden', ''];
    switch (typ) {
      case 'start': this.rog(); this.powiedz('Dogoń Magdalenę i jedź obok niej z lewej strony. Złap jej kitę!', 4.5); break;
      case 'hubChwyt': if (d.nr < 3) h.pop(d.ja ? ['', 'Pierwszy chwyt!', 'Drugi chwyt!'][d.nr] : 'Kita się wyrwała!', ZOST[d.nr], d.ja ? 'id' : 'zle', d.x, d.y, d.z); this.graj('drag', {}); this.graj(d.ja ? 'czysto' : 'zrzutka', {seria: d.nr * 2, sila: .8}); cz?.iskry(d.x, d.y, d.z, 14, LISCIE, 1.1); if (d.ja && d.nr < 3) this.graj('parsk', {sila: .7}); break;
      case 'hubPrawie': h.pop(d.ja ? 'Prawie!' : 'Uff!', '', d.ja ? '' : 'id'); this.graj('swist', {sila: .7}); break;
      case 'hubLewa': this.powiedz('Kita wisi z lewej strony. Podjedź z lewej.', 3, true); break;
      case 'hubLisStoi': this.powiedz('Lis czeka. Jedź po liściach.', 3, true); if (this.kto === 'kon') this.graj('rzenie', {x: d.x, y: d.y, zasieg: 40}); break;
      case 'hubZlapany': this.nosi = 'gracz'; this.lot = 0; this.pop0.copy(this.zaczep || this.v1); h.wielki('Masz kitę!', 1500); if (d.oddana) this.powiedz('Lis oddaje kitę. Teraz runda honorowa.', 3.5, true); else this.powiedz('Runda honorowa!', 3, true); this.rog(true); this.graj('sukces'); cz?.konfetti(d.x, d.y, d.z); this.gra.kamera.film = {t: 0, T: 5.2, k0: 1.05, k1: 2.75, d0: 6.6, d1: 6.6, h0: 1.5, h1: 2.6, cel: 1.6}  ; break;
      case 'hubUciekaj': this.gra.kamera.film = null; h.wielki('Teraz lisem jesteś Ty!', 2100); h.srodek.firstChild.style.fontSize = '.48em'; this.powiedz('Uciekaj! Nie wpuszczaj nikogo na lewą stronę.', 4.5, true); this.graj('start'); this.L.length = 0; break;
      case 'hubGonia': h.pop('Gonią!', '', 'zle'); if (this.kto === 'kon') this.graj('rzenie', {x: Z.lis.a.x, y: Z.lis.a.y, zasieg: 40}); else this.graj('silnikStart'); break;
      case 'hubUciekl': h.wielki('Lis uciekł!', 1500); this.rog(); break;
      case 'hubKoniec': if (d.wytrwane) h.wielki('Nikt nie dał rady!', 1500); else if (!d.nieudane) h.wielki('Kita zerwana!', 1300); this.nosi = d.nieudane ? 'lis' : d.wytrwane ? 'gracz' : 'goniacy'; if (this.nosi === 'goniacy') { this.lot = 0; this.pop0.copy(this.zaczep || this.v1); } this.kolej.length = 0; this.hud.podpowiedz(null); break;
      case 'hubCiecie': { const pion = innerHeight > innerWidth; this.kita.skocz(); this.lot = 1; this.postaw(a, 1 + (a.v || 0) * .15, 3.2, true); this.gra.kamera.film = this.fm = {t: 0, T: 2.6, k0: .15, k1: .42, d0: pion ? 5.8 : 7, d1: pion ? 6.4 : 7.8, h0: 2.4, h1: 2, cel: pion ? -.9 : 1.3, bok: pion ? 0 : -2, petla: 2}; this.gra.kamera.zimny = true; this.gra.kamera.ost = 'film'; break; }  
      case 'teleport': this.kita.skocz(); break;
    }
  }

   
  klatka(dt, u, w) {
    const Z = this.Z; if (!Z) return; this.t += dt; if (this.kolej.length) { const q = this.kolej[0]; q[2] -= dt; if (this.hud.podp.classList.contains('nie') || q[2] < 0) { this.kolej.shift(); this.hud.podpowiedz(q[0], q[1]); } }
    if (Z.stan === 'meta') { if (!Z.ciecie) this.gra.kamera.film = null; else if (this.gra.kamera.film?.petla === true) this.gra.kamera.film = this.fm; }  
    for (const n of this.N) this.jezdziec(n, dt, u); this.kitaKlatka(dt, w); this.licznik(Z); if (dt > 0) this.slad(dt); this.kibic(dt, w); this.silniki();
     
    const f = Z.lis.a, m = this.znak, d = hypot(f.x - w.x, f.y - w.y), jest = Z.stan === 'jazda' && Z.faza === 'pogon' && Z.J.poziom !== 'trudno' && d < 17 && d > .5 && !(Z.odpocz > 0) && !Z.wStrefie; this.zn = (this.zn || 0) + ((jest ? 1 : 0) - (this.zn || 0)) * min(1, dt * 6); m.visible = this.zn > .03; if (m.visible) { const s = this.N[0].s, x = s.x - sin(s.kat) * 2, y = s.y + cos(s.kat) * 2, h = this.gra.sw.grunt(x, y, s.z + 1), c = .6; m.position.set(x - OX, h + .1, OY - y); m.rotation.set(0, s.kat, atan2(this.gra.sw.grunt(x + cos(s.kat) * c, y + sin(s.kat) * c, s.z + 1) - this.gra.sw.grunt(x - cos(s.kat) * c, y - sin(s.kat) * c, s.z + 1), 2 * c), 'YZX'); m.material.opacity = this.zn * (.55 + .25 * sin(this.t * 6)); }
    const k = this.kolko, c = Z.stan === 'jazda' ? Z.chwyt : 0; if (c > .02 && this.zaczep) { const p = this.v1.copy(this.zaczep).setY(this.zaczep.y + .75).project(this.gra.kam), x = kl((p.x * .5 + .5) * innerWidth, 50, innerWidth - 50), y = kl((.5 - p.y * .5) * innerHeight, 70, innerHeight * .7), st = Math.round(c * 360), kol = Z.faza === 'ucieczka' ? '#e0452c' : '#ffd23e'; if (st !== this.kSt) k.style.background = `conic-gradient(${kol} ${this.kSt = st}deg,#fff6e2 0)`; k.style.transform = `translate(${x.toFixed(0)}px,${y.toFixed(0)}px) scale(${(1 + c * .25 + (c > .75 ? .06 * sin(this.t * 30) : 0)).toFixed(3)})`; k.style.opacity = 1; } else if (k.style.opacity !== '0') k.style.opacity = 0;
  }
   
  licznik(Z) {
    const jest = Z.stan === 'jazda' && Z.faza !== 'honor' ? 'flex' : 'none', n = Z.faza === 'ucieczka' ? 3 - Z.rzepy : Z.rzepy, kl = jest + n; if (this.kitkiS === kl) return; const byl = this.kitkiN; this.kitkiS = kl; this.kitkiN = n; this.kitki.style.display = jest;
    [...this.kitki.children].forEach((q, i) => { const on = i < n; q.style.opacity = on ? 1 : .6; q.style.filter = on ? '' : 'grayscale(1)'; q.style.transform = on ? 'scale(1)' : 'scale(.8)'; if (jest === 'flex' && byl !== undefined && on !== i < byl) q.animate?.([{transform: 'scale(1.9) rotate(-18deg)', opacity: 1, filter: 'none'}, {transform: 'scale(1)'}], {duration: 650, easing: 'ease-out'}); });
  }
  grupa(g, s) { g.position.set(s.x - OX, s.z, OY - s.y); g.rotation.set(s.przechyl, s.kat, s.pochyl, 'YZX'); }
  jezdziec(n, dt, u) {
    const a = n.n.a, p = n.n.p, s = n.s, Z = this.Z, blisko = hypot(p.x - a.x, p.y - a.y) < 1.5, kto = this.kto, {m, j} = n; for (const k of ['x', 'y', 'z', 'pochyl', 'przechyl']) s[k] = blisko ? p[k] + (a[k] - p[k]) * u : a[k]; s.kat = blisko ? p.kat + roznica(a.kat, p.kat) * u : a.kat; for (const k of ['v', 'vz', 'chod', 'faza', 'skret', 'przysiad', 'miekko', 'gaz', 'poslizg', 'kierownica', 'kolo', 'uP', 'uT', 'czasPow', 'potk', 'deba', 'gleb']) s[k] = a[k] ?? 0; if (blisko) for (const k of ['faza', 'przysiad', 'miekko', 'kolo', 'skret', 'v', 'vz']) { const d = (a[k] ?? 0) - (p[k] ?? 0); if (Math.abs(d) < 1) s[k] = (p[k] ?? 0) + d * u; }
    {   const g = n.gl ||= {}, e = 1 - Math.exp(-dt * 24); if (g.x === undefined || hypot(g.x - s.x, g.y - s.y) > 2.5) Object.assign(g, {x: s.x, y: s.y, z: s.z, kat: s.kat, pochyl: s.pochyl, przechyl: s.przechyl}); else if (dt > 0) { for (const k of ['x', 'y', 'z', 'pochyl', 'przechyl']) g[k] += (s[k] - g[k]) * e; g.kat += roznica(s.kat, g.kat) * (1 - Math.exp(-dt * 12)); } for (const k of ['x', 'y', 'z', 'kat', 'pochyl', 'przechyl']) s[k] = g[k]; }
    s.wPow = a.wPow; s.zbiera = !!a.skokZa; s.t = this.t + n.i * 3; s.patrz = 0; s.niecierpliwy = Z.stan === 'odliczanie' && n.i === 0 ? 1.2 : 0; s.radosc = Z.faza === 'honor' || Z.stan === 'meta';
    this.grupa(m.grupa, s); m.ustaw(s, dt); m.grupa.updateMatrixWorld(true); const g = j.grupa; m.kotwice.siodlo.getWorldPosition(this.v1); g.position.set(0, -.6, 0).applyQuaternion(m.grupa.quaternion).add(this.v1); g.quaternion.copy(m.grupa.quaternion); s.patrz = this.pat = n.i ? 0 : (this.pat || 0) + (n.n.patrz - (this.pat || 0)) * min(1, dt * 6); j.ustaw(s, dt, kto, kto === 'motor' ? m.kotwice : null);
    const q = this.plamy[n.i]; q.visible = !!this.gra.STR.jakosc.poziomy[this.gra.poz].cien0; if (q.visible) { q.position.set(s.x - OX, this.gra.sw.grunt(s.x, s.y, s.z + .3) + .06, OY - s.y); q.rotation.y = s.kat; }
  }
   
  gdzie(kto2, o) {
    const G = this.gra.G, mot = this.kto === 'motor', gr = kto2 === 'gracz', n = gr ? null : this.N[kto2 === 'goniacy' && this.Z.lapie === this.Z.druh ? 1 : 0], j = gr ? (mot ? G.cross : G.jezdziec) : n.j, K = j.jezdziec?.model.K, s = gr ? this.gr : n.s; o.set(s.x - OX, s.z + 2, OY - s.y); if (!K) return s; j.grupa.updateMatrixWorld(true); const c = cos(s.kat), k = sin(s.kat); (mot ? K.piers : K.raL).getWorldPosition(o); if (mot) { o.x -= c * .2; o.z += k * .2; o.y += .14; } else { o.x += -k * .1; o.z += -c * .1; o.y += .02; } return s;
  }
  kitaKlatka(dt, w) { this.gr = w; const o = this.zaczep ||= new T.Vector3(), s = this.gdzie(this.nosi, o), Z = this.Z; if (this.lot < 1) { this.lot = min(1, this.lot + dt / .7); const e = gl(this.lot); o.lerpVectors(this.pop0, this.v2.copy(o), e); o.y += sin(PI * e) * .9; } const v = this.lot < 1 ? 2 : s.v || 0; this.v3.set(cos(s.kat) * v, 0, -sin(s.kat) * v); this.kita.krok(dt, o, this.v3, Z.stan === 'jazda' && Z.faza !== 'honor' ? Z.rzepy : 0, s.kat); this.kita.grupa.visible = !(this.nosi === 'gracz' && this.gra.kamera.widok === 'oczy' && !this.gra.kamera.film); }
   
  slad(dt) {
    const Z = this.Z, f = Z.lis.a, L = this.L, cz = this.gra.cz, sw = this.gra.sw; if (Z.stan === 'jazda' && Z.faza === 'pogon') { const o = this.lOst; if (!o || hypot(o[0] - f.x, o[1] - f.y) > .62) { this.lOst = [f.x, f.y]; for (let i = 0; i < 2; i++) { const b = (random() - .5) * 1.7, x = f.x - sin(f.kat) * b, y = f.y + cos(f.kat) * b; if (L.length >= NL) L.shift(); L.push({x, y, z: sw.grunt(x, y, f.z + .5) + .035, a: random() * 6.28, p: (random() - .5) * .5, r: .15 + random() * .1, k: new T.Color(LISCIE[random() * 5 | 0]), t: this.t}); } } this.lw = (this.lw || 0) + dt * f.v * .9; while (this.lw > 1) { this.lw--; const a = random() * 6.28; cz?.daj(f.x - cos(f.kat) + cos(a) * .4, f.y - sin(f.kat) + sin(a) * .4, f.z + .2, cos(a) * 1.2 - cos(f.kat) * f.v * .1, sin(a) * 1.2 - sin(f.kat) * f.v * .1, 1.8 + random() * 2.2, {r: .085, dr: -.02, t: 1.2, k: LISCIE[random() * 5 | 0], g: 4.5, op: 1.6, j: .06}); } }
    L.forEach((q, i) => { const s = q.r * min(1, (this.t - q.t) * 5) * kl((i + (NL - L.length)) / 14, 0, 1); this.m.compose(this.v1.set(q.x - OX, q.z, OY - q.y), this.q.setFromEuler(this.e.set(q.p, q.a, q.p * .7)), this.v2.setScalar(max(.001, s))); this.lis.setMatrixAt(i, this.m); this.lis.setColorAt(i, q.k); }); this.lis.count = L.length; this.lis.instanceMatrix.needsUpdate = true; this.lis.instanceColor.needsUpdate = true;
  }
   
  postaw(a, przod, bok, zawsze) { const sw = this.gra.sw, c = cos(a.kat), s = sin(a.kat); for (const [p, b] of [[przod, bok], [przod - .8, bok * 1.2], [przod + .8, bok * .85], [przod, bok * 1.4], [przod, -bok], [przod + 2, bok * .7], [przod * .8, -bok * .8], [przod + 4, bok], [przod, bok * 1.5]]) { const x = a.x + c * p - s * b, y = a.y + s * p + c * b, z = sw.grunt(x, y); if (sw.odSciany(x, y).d < .9 || sw.woda(x, y) > z - .1 || abs(z - (a.z ?? z)) > 1.6) continue; this.lx = x; this.ly = y; this.lisek.grupa.position.set(x - OX, z, OY - y); this.jest = true; return true; } if (zawsze) this.jest = false; return false; }
  kibic(dt, w) {
    const Z = this.Z, l = this.lisek, kam = this.gra.kam; l.grupa.visible = !!this.jest; const meta = Z.stan === 'meta'; if (!meta && (this.tLisek -= dt) < 0) { this.tLisek = .5; this.v1.set((this.lx || 0) - OX, w.z + .5, OY - (this.ly || 0)); const dk = this.v1.distanceTo(kam.position); this.v1.project(kam); const wKadrze = this.jest && this.v1.z < 1 && abs(this.v1.x) < 1.1 && abs(this.v1.y) < 1.2 && dk < 70, D = Z.faza === 'pogon' ? Z.lis.D : Z.D; if (!wKadrze && (!this.jest || dk > 14) && D?.P.length) { const p = D.punkt(24), k = D.kat(24); if (hypot(p[0] - w.x, p[1] - w.y) > 24) this.postaw({x: p[0], y: p[1], kat: k}, 0, random() < .5 ? 3.8 : -3.8); } }
    if (!this.jest) return; const d = hypot(this.lx - w.x, this.ly - w.y), k = atan2(w.y - this.ly, w.x - this.lx); if (dt > 0) { if (this.ly !== this.lyO) { this.lyO = this.ly; l.grupa.rotation.y = k; } l.grupa.rotation.y += roznica(k, l.grupa.rotation.y) * min(1, dt * 1.2); } if (d < 60) l.update(dt, {mode: meta ? (Z.tMeta > 1 && Z.tMeta < 7 ? 'klania' : 'cieszy') : d < 15 ? 'cieszy' : 'siedzi', look: kl(roznica(k, l.grupa.rotation.y), -1, 1)});
  }
}
