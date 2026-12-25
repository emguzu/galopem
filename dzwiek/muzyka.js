

import {kl, los, usunBufor} from './synteza.js';
import {PERK, nutaBufor, kluczNuty} from './instrumenty.js';
const NN = {c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11}, zn = z => z === '#' ? 1 : z === 'b' ? -1 : 0, MD = s => { const m = /^([a-g])([#b]?)(-?\d)$/.exec(s); return NN[m[1]] + zn(m[2]) + 12 * (+m[3] + 1); };
const mel = s => { let t = 0; const L = []; for (const q of s.replace(/\|/g, ' ').trim().split(/\s+/).filter(Boolean)) { const [n, d] = q.split(':'); if (n !== '.') L.push([t, MD(n), +d]); t += +d; } L.dl = t; return L; };
const AK = {'': [0, 4, 7], m: [0, 3, 7], 5: [0, 7, 12], 7: [0, 4, 10], maj7: [0, 4, 11], m7: [0, 3, 10]};
const akord = s => { const m = /^([A-G])([#b]?)([^/]*)(?:\/([A-G])([#b]?))?$/.exec(s), r = NN[m[1].toLowerCase()] + zn(m[2]), b = m[4] ? NN[m[4].toLowerCase()] + zn(m[5]) : r; return {r, b, i: AK[m[3]] || AK['']}; };

const stopien = (a, k, od) => { if (k === 0) { let b = a.b + 36; while (b < 38) b += 12; return b; } const T = new Set(); for (let o = 0; o < 9; o++) for (const i of a.i) { const n = a.r + i + 12 * o; if (n >= od) T.add(n); } return [...T].sort((x, y) => x - y)[k - 1]; };
const moc = a => { let m = a.r + 36; while (m < 40) m += 12; return m; };
/* temat: bpm, j = osemek w takcie, forma = kolejnosc czesci, czesci {ak: akord na takt, m: melodia "nuta:osemki"}
   warstwa: i instrument; mel | arp | akord | pow | pad | dron | per; p [od, pelna] intensywnosc; na = tylko w tej czesci; okt przesuniecie; takt co ktory takt */
export const TEMATY = {
  podworze: {bpm: 92, j: 8, ton: 67, forma: 'O A A B A O', czesci: {
    A: {ak: 'G C G D Em C D G', m: 'g4:1 a4:1 d5:3 b4:1 a4:1 g4:1 | e4:2 g4:2 c5:3 b4:1 | g4:1 a4:1 d5:3 b4:1 a4:1 b4:1 | a4:5 .:3 | g4:1 a4:1 e5:3 d5:1 b4:1 g4:1 | c5:2 b4:2 g4:3 e4:1 | f#4:2 a4:2 d5:2 c5:2 | b4:2 a4:1 g4:5'},
    B: {ak: 'C D Em Em C G Am D', m: 'e5:3 d5:1 c5:2 g4:2 | f#5:3 e5:1 d5:2 a4:2 | g5:3 f#5:1 e5:2 b4:2 | e5:4 .:4 | c5:1 d5:1 e5:3 d5:1 c5:1 b4:1 | d5:3 b4:1 g4:4 | a4:2 c5:2 e5:2 d5:2 | d5:3 c5:1 a4:2 .:2'},
    O: {ak: 'G C/G G D/F# Em C Am D', m: ''}},
  w: [{i: 'gitara', arp: '0 2 3 4 1 3 4 3', od: 55, g: .5, p: [0, 0]}, {i: 'gwizd', mel: 1, okt: 12, g: .2, p: [0, 0], na: 'A'}, {i: 'flet', mel: 1, g: .3, p: [0, .1], na: 'B'}, {i: 'kalimba', arp: '. . 3 . . 5 . 4', od: 67, g: .2, p: [.1, .3]}, {i: 'bas', arp: '0 . . 0 . . 0 .', g: .5, p: [.25, .45]}, {i: 'miotla', per: '. . x . . . x .', g: .22, p: [.2, .4]}, {i: 'shaker', per: 'x o x o x o x o', g: .13, p: [.4, .6]}, {i: 'gitara', akord: 'x . x x . x x .', od: 55, g: .22, p: [.55, .75]}, {i: 'stopa', per: 'x . . . x . . o', g: .5, p: [.6, .75]}, {i: 'klask', per: '. . x . . . x .', g: .22, p: [.7, .85]}, {i: 'smyczki', pad: 1, od: 60, g: .09, p: [.75, .95]}]},
  park: {bpm: 100, j: 6, ton: 74, forma: 'O A B C A B O', czesci: {
    A: {ak: 'D A/C# Bm G D/F# Em A A', m: 'd5:1 e5:1 a5:3 f#5:1 | e5:4 c#5:2 | d5:1 e5:1 f#5:3 d5:1 | b4:4 .:2 | a4:2 d5:2 f#5:2 | g5:3 f#5:1 e5:2 | e5:3 d5:1 c#5:2 | a4:4 .:2'},
    B: {ak: 'D F#m Bm G D A D D', m: 'd5:1 e5:1 a5:3 f#5:1 | c#5:2 f#5:2 a5:2 | f#5:3 e5:1 d5:2 | g4:2 b4:2 d5:2 | f#5:3 e5:1 d5:2 | e5:3 c#5:1 a4:2 | d5:6 | .:6'},
    C: {ak: 'G A F#m Bm G Em A A7', m: 'b5:3 a5:1 g5:2 | a5:3 g5:1 e5:2 | f#5:2 a5:2 c#5:2 | d5:4 .:2 | b4:1 d5:1 g5:3 f#5:1 | e5:3 d5:1 b4:2 | c#5:2 e5:2 g5:2 | e5:4 .:2'},
    O: {ak: 'D G D A Bm G A A', m: ''}},
  w: [{i: 'harfa', arp: '0 2 3 4 5 4', od: 57, g: .46, p: [0, 0]}, {i: 'flet', mel: 1, g: .27, p: [0, 0]}, {i: 'smyczki', pad: 1, od: 57, g: .11, p: [.05, .35]}, {i: 'harfa', mel: 1, okt: 12, g: .13, p: [.35, .55]}, {i: 'bas', arp: '0 . . . . .', g: .5, p: [.2, .4]}, {i: 'gitara', akord: '. . x . x .', od: 60, g: .22, p: [.35, .55]}, {i: 'miotla', per: '. . x . x .', g: .2, p: [.4, .6]}, {i: 'dum', per: 'x . . . o .', g: .32, p: [.6, .8]}, {i: 'shaker', per: 'x o o x o o', g: .13, p: [.65, .85]}, {i: 'smyczki', mel: 1, okt: -12, g: .09, p: [.8, 1]}]},
  jezioro: {bpm: 104, j: 6, ton: 69, forma: 'O A B A B O', czesci: {
    A: {ak: 'A E/G# F#m D A D E E', m: 'a4:1 b4:1 e5:3 c#5:1 | b4:5 .:1 | a4:1 b4:1 c#5:3 a4:1 | f#4:5 .:1 | e5:3 c#5:3 | d5:2 c#5:1 a4:3 | b4:2 a4:1 g#4:3 | b4:4 .:2'},
    B: {ak: 'D E F#m C#m D A Bm E', m: 'f#5:3 e5:2 d5:1 | e5:3 b4:3 | c#5:2 d5:1 e5:3 | e5:2 c#5:1 g#4:3 | a4:2 b4:1 d5:3 | c#5:3 a4:3 | d5:2 c#5:1 b4:3 | b4:4 .:2'},
    O: {ak: 'A Dmaj7 A Dmaj7 F#m D E E', m: ''}},
  w: [{i: 'smyczki', pad: 1, od: 57, g: .12, p: [0, 0]}, {i: 'harfa', arp: '1 3 4 5 4 3', od: 57, g: .36, p: [0, 0]}, {i: 'flet', mel: 1, g: .26, p: [0, 0]}, {i: 'bas', arp: '0 . . . . 0', g: .5, p: [.15, .35]}, {i: 'gitara', arp: '2 4 5 3 5 4', od: 57, g: .3, p: [.3, .5]}, {i: 'dum', per: 'x . o x . o', g: .4, p: [.45, .65]}, {i: 'tek', per: '. x x . x x', g: .14, p: [.6, .8]}, {i: 'gitara', akord: 'x . x x . x', od: 57, g: .24, p: [.65, .8]}, {i: 'smyczki', mel: 1, g: .1, p: [.75, .95]}, {i: 'shaker', per: 'x o o x o o', g: .13, p: [.8, 1]}]},

  ogrod: {gl: 1.8, bpm: 58, j: 8, ton: 74, swob: .035, forma: 'A O B O', czesci: {
    A: {ak: 'D5 D5 D5 A5 D5 D5 A5 D5', m: 'd5:1 e5:1 a5:6 | f#5:1 e5:1 d5:2 b4:4 | a4:2 b4:1 d5:5 | e5:2 .:6 | f#5:1 a5:1 b5:6 | a5:1 f#5:1 e5:2 d5:4 | b4:2 d5:1 e5:1 a4:4 | d5:5 .:3'},
    B: {ak: 'B5 B5 G5 F#5 B5 G5 F#5 B5', m: 'f#5:3 g5:1 f#5:4 | d5:1 c#5:1 b4:6 | g4:2 f#4:2 b4:4 | c#5:5 .:3 | d5:1 c#5:1 d5:1 f#5:5 | g5:2 f#5:2 d5:4 | c#5:1 d5:1 c#5:2 b4:4 | b4:5 .:3'},
    O: {ak: 'D5 D5 B5 B5', m: ''}},
  w: [{i: 'koto', mel: 1, ozd: 1, g: .4, p: [0, 0]}, {i: 'koto', arp: '0 . . . 1 . . .', od: 50, g: .3, p: [0, 0]}, {i: 'koto', arp: '. . . 4 . . 3 .', od: 62, g: .14, p: [0, 0]}, {i: 'fujarka', mel: 1, g: .1, p: [0, .2], na: 'B'}, {i: 'smyczki', pad: 1, od: 50, g: .055, p: [0, .2]}, {i: 'dzwonek', per: 'x . . . . . . .', takt: 4, nuta: 74, g: .1, p: [0, 0]}, {i: 'drewno', per: '. . . . . . x .', takt: 2, g: .1, p: [.15, .3]}, {i: 'koto', arp: '2 3 4 3 5 4 3 4', od: 57, g: .2, p: [.35, .6]}, {i: 'dum', per: 'x . . o . . x .', g: .24, p: [.4, .65]}, {i: 'drewno', per: 'x . x x . x x .', g: .08, p: [.7, .9]}]},
  osada: {bpm: 74, j: 8, ton: 62, swob: .012, forma: 'O A O A', czesci: {
    A: {ak: 'D5 D5 D5 A5 C5 A5 C5 D5', m: 'd4:1 e4:1 a4:6 | g4:1 a4:1 f4:2 e4:4 | d4:1 e4:1 a4:3 b4:1 c5:2 | a4:6 .:2 | c5:2 b4:1 a4:1 g4:4 | a4:2 g4:1 f4:1 e4:4 | f4:1 g4:1 e4:2 c4:4 | d4:6 .:2'},
    O: {ak: 'D5 D5 D5 C5', m: ''}},
  w: [{i: 'mruk', dron: '38 45', g: .17, p: [0, 0]}, {i: 'fujarka', mel: 1, okt: 12, g: .24, p: [0, 0]}, {i: 'dum', per: 'x . . o . . x .', g: .5, p: [0, 0]}, {i: 'tek', per: '. . o . x . . o', g: .14, p: [.05, .25]}, {i: 'harfa', arp: '1 . 2 . 3 . 2 .', od: 50, g: .26, p: [.15, .35]}, {i: 'grzech', per: 'x . x . x . x .', g: .12, p: [.35, .55]}, {i: 'dum', per: 'x o . x o . x o', g: .4, p: [.5, .75]}, {i: 'tom', per: 'x . . x . . x .', g: .4, p: [.7, .9]}, {i: 'gitara', arp: '1 2 3 2 4 3 2 3', od: 50, g: .28, p: [.6, .85]}, {i: 'mruk', mel: 1, g: .16, p: [.75, 1]}]},
  ognisko: {gl: 1.15, bpm: 70, j: 8, ton: 72, swob: .012, forma: 'O A B A O', czesci: {
    A: {ak: 'C G/B Am F C F G C', m: 'c5:1 d5:1 g5:3 e5:1 d5:1 c5:1 | b4:4 g4:4 | a4:1 c5:1 e5:4 d5:1 c5:1 | a4:5 .:3 | g4:2 c5:2 e5:4 | f5:2 e5:1 c5:1 a4:4 | b4:2 d5:2 g4:4 | c5:6 .:2'},
    B: {ak: 'Am Em F C Am Em F G', m: 'e5:3 d5:1 c5:4 | b4:3 c5:1 g4:4 | a4:2 c5:2 f5:3 e5:1 | e5:5 .:3 | c5:1 d5:1 e5:4 a4:2 | g4:3 b4:1 e5:4 | f5:2 e5:2 c5:4 | d5:5 .:3'},
    O: {ak: 'C F C G', m: ''}},
  w: [{i: 'gitara', arp: '0 2 3 4 2 4 3 2', od: 52, g: .52, p: [0, 0]}, {i: 'flet', mel: 1, g: .2, p: [0, 0], na: 'B'}, {i: 'kalimba', mel: 1, g: .3, p: [0, 0], na: 'A'}, {i: 'mruk', pad: 1, od: 48, g: .1, p: [0, .1]}, {i: 'bas', arp: '0 . . . 0 . . .', g: .4, p: [.15, .4]}, {i: 'dum', per: 'x . . . . . o .', g: .25, p: [.3, .5]}, {i: 'shaker', per: '. . x . . . x .', g: .1, p: [.4, .7]}]},
  motocross: {gl: .8, bpm: 142, j: 8, ton: 64, forma: 'O A A B O A B', czesci: {
    A: {ak: 'E5 E5 G5 A5 E5 E5 C5 D5', m: 'e4:1 g4:1 b4:3 a4:1 g4:1 e4:1 | d4:2 e4:4 .:2 | g4:1 a4:1 d5:3 b4:1 a4:1 g4:1 | a4:5 .:3 | e4:1 g4:1 b4:3 a4:1 g4:1 e4:1 | d5:2 b4:4 .:2 | c5:3 b4:1 g4:2 e4:2 | d4:2 f#4:2 a4:2 .:2'},
    B: {ak: 'C5 D5 E5 E5 C5 D5 A5 B5', m: 'e5:3 d5:1 c5:2 g4:2 | f#5:3 e5:1 d5:2 a4:2 | g5:4 e5:4 | b4:4 .:4 | e5:3 d5:1 c5:2 e5:2 | d5:3 e5:1 f#5:2 a5:2 | e5:6 .:2 | d#5:4 f#5:2 .:2'},
    O: {ak: 'E5 E5 G5 A5', m: ''}},
  w: [{i: 'bas', arp: '0 0 . 0 0 . 0 0', g: .62, p: [0, 0]}, {i: 'hat', per: 'x o x o x o x o', g: .12, p: [0, 0]}, {i: 'tlumik', pow: 'x x . x x . x x', g: .24, p: [.1, .3]}, {i: 'stopa', per: 'x . . x x . . .', g: .62, p: [.2, .4]}, {i: 'werbel', per: '. . x . . . x .', g: .4, p: [.3, .5]}, {i: 'solo', mel: 1, g: .15, p: [.45, .65]}, {i: 'przester', pow: 'x . . . . . . .', g: .2, p: [.6, .8]}, {i: 'tom', per: '. . . . . . x x', takt: 4, faza: 3, g: .4, p: [.6, .8]}, {i: 'hatO', per: '. x . x . x . x', g: .09, p: [.75, .95]}, {i: 'talerz', per: 'x . . . . . . .', takt: 8, g: .16, p: [.6, .8]}]},
};
for (const [n, T] of Object.entries(TEMATY)) { for (const [k, c] of Object.entries(T.czesci)) { c.A = c.ak.split(' ').map(akord); c.M = mel(c.m); c.dl = c.A.length * T.j; if (c.m) for (const [i, q] of c.m.split('|').entries()) if (mel(q).dl !== T.j) console.warn(`muzyka ${n} ${k} takt ${i + 1}: ${mel(q).dl} osemek`); } T.F = T.forma.split(' '); for (const w of T.w) for (const k of ['arp', 'per', 'akord', 'pow']) if (w[k]) w.K = w[k].split(' '); }
const POGLOS = {smyczki: .25, bas: 0, stopa: 0, hat: .03, hatO: .03, tlumik: .02, przester: .08, solo: .2, fujarka: .5, koto: .35}, WOLNE = {smyczki: 1, mruk: 1}, BRZMI = {koto: 1.4, harfa: 1.4, kalimba: 1};
export class Muzyka {
  constructor(d) { this.d = d; this.G = null; this.stare = []; this.int = 0; this.wybor = null; this.wl = true; this.kand = null; this.gotowe = new Map(); this.stale = new Set(); }

  zamowStale() { const Z = []; for (const [i, a, b] of [['kalimba', 48, 92], ['harfa', 64, 92], ['gitara', 48, 92], ['flet', 60, 84], ['smyczki', 60, 84], ['dzwonek', 72, 84]]) for (let m = a; m <= b; m += 4) Z.push(['nuta', i, m]); Z.push(['nuta', 'dum', 60]); for (const z of Z) this.stale.add(kluczNuty(z[1], z[2])); return this.d.liczydlo.policz(Z); }
  start(n, t) {
    const d = this.d, T = TEMATY[n], c = d.ctx; if (this.G) this.stop(t, 1.6); const wejdz = cel => { const z = c.createGain(); z.gain.setValueAtTime(0, t); z.gain.setTargetAtTime(1, t + .3, .5); z.connect(cel); return z; }, wyj = wejdz(d.szyny.muzyka), ech = d.echoMuz ? wejdz(d.echoMuz) : null;
    this.G = {n, T, wyj, ech, krok: 0, cz: 0, t: t + .4, s: T.w.map((w, i) => { const g = c.createGain(), p = d.panner(), srod = w.mel || ['bas', 'stopa', 'dum', 'werbel', 'przester'].includes(w.i), e = POGLOS[w.i] ?? .16; g.gain.value = 0; p.pan.value = srod ? 0 : i % 2 ? .4 : -.4; g.connect(p.we); p.wy.connect(wyj); if (ech && e) { const z = c.createGain(); z.gain.value = e * (n === 'osada' ? 1.6 : 1); p.wy.connect(z); z.connect(ech); } return {g: d.par(g.gain, .5), we: g, v: 0}; })};
  }
  stop(t = this.d.t(), sek = 1.6) { const G = this.G; if (!G) return; for (const w of [G.wyj, G.ech]) if (w) { w.gain.cancelScheduledValues(t); w.gain.setTargetAtTime(0, t, sek / 3); } this.stare.push([t + sek * 3, G]); this.G = null; }

  przygotuj(n) {
    const T = TEMATY[n]; if (!T || this.gotowe.has(n)) return; const Z = [];
    for (const w of T.w) { const S = new Set(); if (PERK[w.i]) S.add(60); else { if (w.nuta) S.add(w.nuta); if (w.dron) w.dron.split(' ').forEach(m => S.add(+m)); for (const c of Object.values(T.czesci)) { if (w.mel) for (const [, m] of c.M) S.add(m + (w.okt || 0)); for (const a of c.A) { if (w.arp) for (const k of w.K) if (k !== '.') S.add(stopien(a, +k, w.od)); if (w.pad || w.akord) for (let k = 1; k < 5; k++) S.add(stopien(a, k, w.od)); if (w.pow) S.add(moc(a)); } } } const B = new Set([...S].map(m => Math.round(m / 4) * 4)); for (const m of B) Z.push(['nuta', w.i, m]); }
    const K = new Set(Z.map(z => kluczNuty(z[1], z[2]))), q = {K, ok: false}; if (this.gotowe.size > 1) for (const [m, x] of this.gotowe) if (m !== this.G?.n && x.ok) { this.gotowe.delete(m); for (const k of x.K) if (!K.has(k) && !this.stale.has(k) && ![...this.gotowe.values()].some(y => y.K.has(k))) usunBufor(this.d.ctx, k); break; }
    this.gotowe.set(n, q); if (this.d.offline) { q.ok = true; for (const z of Z) nutaBufor(this.d.ctx, z[1], z[2]); } else this.d.liczydlo.policz(Z).then(() => q.ok = true);
  }
  nuta(we, i, m, t, v, dl, tr = .12) {
    const c = this.d.ctx, [b, r] = nutaBufor(c, i, m), s = c.createBufferSource(), g = c.createGain(), w = WOLNE[i], cal = b.duration / r; s.buffer = b; s.playbackRate.value = r;
    if (w) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.7, dl * .35)); } else g.gain.setValueAtTime(v, t); if (dl < cal - .02) { g.gain.setValueAtTime(v, t + dl); g.gain.setTargetAtTime(0, t + dl, (w ? .5 : tr) / 3); }
    s.connect(g); g.connect(we); s.start(t); s.stop(t + Math.min(cal, dl + (w ? 1 : tr * 2.5))); s.onended = () => g.disconnect(); return s;
  }
  klatka(dt, s, t) {
    const d = this.d, v = Math.abs(s.predkosc || 0), cel = s.intensywnosc ?? kl(v / (s.tryb === 'motor' ? 11 : s.tryb === 'pieszo' ? 14 : 9.5)); this.int += (cel - this.int) * Math.min(1, dt / (cel > this.int ? 1.6 : 4.5));
    const ch = !this.wl ? 'cisza' : this.wybor || (TEMATY[d.tematMiejsca] ? d.tematMiejsca : 'podworze'); if (ch !== this.kand) { this.kand = ch; this.kandT = t; this.przygotuj(ch); }
    const pewny = !this.G || this.wybor || !this.wl || t - this.kandT > 3;
    if (pewny && ch !== (this.G?.n || 'cisza')) { if (!TEMATY[ch]) this.stop(t, 2.5); else if (this.gotowe.get(ch)?.ok) this.start(ch, t); }
    this.stare = this.stare.filter(([k, G]) => { if (t < k) return true; G.wyj.disconnect(); G.ech?.disconnect(); return false; });
    const G = this.G; if (!G) return; const T = G.T; T.w.forEach((w, i) => { const [a, b] = w.p, x = b > 0 ? kl((this.int - a) / Math.max(.01, b - a)) : 1, z = x * w.g * (T.gl || 1); if (G.s[i].g(z, t)) G.s[i].v = z; });
    if (G.t < t - .3) G.t = t + .05;
    while (G.t < t + .35) { const sk = 30 / (T.bpm * (1 + .07 * this.int)); this.krok(G, T, G.t, sk); if (++G.krok >= T.czesci[T.F[G.cz % T.F.length]].dl) { G.krok = 0; G.cz++; } G.t += sk; }
  }
  krok(G, T, t0, sk) {
    const naz = T.F[G.cz % T.F.length], c = T.czesci[naz], k = G.krok, takt = k / T.j | 0, u = k % T.j, a = c.A[takt], nr = G.cz * 8 + takt, ak = u === 0 ? 1 : u === T.j / 2 ? .88 : .74, h = () => t0 + los(T.swob || .004); this.akord = a;
    T.w.forEach((w, i) => {
      if (G.s[i].v < .004) return; const we = G.s[i].we, z = w.K && w.K[u % w.K.length];
      if (w.mel) { if (w.na && w.na !== naz) return; for (const [s, m, dl] of c.M) if (s === k) { const n = m + (w.okt || 0), t = h(), L = dl * sk; if (w.ozd && dl >= 5 && Math.random() < .55) { let q = 0, dd = .19; for (let j = 0; q < L * .75; j++) { this.nuta(we, w.i, n, t + q, .85 * (j ? .42 + .2 * Math.sin(j * .7) : 1), L); q += dd; dd = Math.max(.075, dd * .86); } } else { let op = 0; if (w.ozd && dl >= 2 && Math.random() < .25) { op = .08; this.nuta(we, w.i, this.sasiad(c, n), t, .4, .07); } this.nuta(we, w.i, n, t + op, .82 + .18 * ak, BRZMI[w.i] ? L + BRZMI[w.i] : L * .94, .16); } } }
      else if (w.arp) { if (z !== '.') this.nuta(we, w.i, stopien(a, +z, w.od), h(), ak * los(.85, 1), sk * (w.i === 'bas' ? 2.6 : w.i === 'koto' ? 8 : 5), .3); }
      else if (w.akord) { if (z === 'x') for (let j = 1; j < 5; j++) this.nuta(we, w.i, stopien(a, j, w.od), h() + j * .009, ak * .6, sk * 1.3, .1); }
      else if (w.pow) { if (z === 'x') this.nuta(we, w.i, moc(a), h(), ak, w.i === 'przester' ? sk * T.j * .97 : sk, .06); }
      else if (w.pad) { if (u === 0) for (let j = 1; j < 4; j++) this.nuta(we, w.i, stopien(a, j, w.od), t0, .6, sk * T.j); }
      else if (w.dron) { if (u === 0) for (const m of w.dron.split(' ')) this.nuta(we, w.i, +m, t0, .6, sk * T.j + .5); }
      else if (w.per && z !== '.' && !(w.takt && nr % w.takt !== (w.faza || 0))) this.nuta(we, w.i, w.nuta || 60, h(), (z === 'x' ? 1 : .45) * los(.85, 1), 3);
    });
  }
  sasiad(c, n) { let b = n + 2, d = 99; for (const [, m] of c.M) if (m > n && m - n < d) { d = m - n; b = m; } return b; }
}
