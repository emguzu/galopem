


import {kl, los} from './synteza.js';
import {TEMATY} from './muzyka.js';
const {sin, cos, hypot, abs, max, min, floor, round, PI, random} = Math, LG = f => 69 + 12 * Math.log2(f / 440);

const NN = {c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11}, ZN = {'#': 1, b: -1}, AK = {'': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 10], m7: [0, 3, 10], maj7: [0, 4, 11]};
const MD = s => { const m = /^([a-g])([#b]?)(\d)$/.exec(s); return NN[m[1]] + (ZN[m[2]] || 0) + 12 * (+m[3] + 1); }, akord = s => { const m = /^([A-G])([#b]?)([^/]*)(?:\/([A-G])([#b]?))?$/.exec(s), r = NN[m[1].toLowerCase()] + (ZN[m[2]] || 0); return {r, b: m[4] ? NN[m[4].toLowerCase()] + (ZN[m[5]] || 0) : r, i: AK[m[3]]}; };
const CHLEB = {gl: 1.15, bpm: 84, j: 6, ton: 65, swob: .012, forma: 'O A A B A', czesci: {
  A: {ak: 'F Dm Gm C F Dm7 C7 F', m: 'f4:1 g4:1 c5:4 | a4:1 g4:1 f4:4 | g4:1 a4:1 d5:4 | c5:5 .:1 | f4:1 g4:1 c5:4 | d5:1 c5:1 a4:4 | bb4:2 a4:1 g4:1 e4:2 | f4:5 .:1'},
  B: {ak: 'Bb F/A Gm Dm Bb F/A Gm C', m: 'f5:2 e5:1 d5:3 | c5:5 .:1 | bb4:1 c5:1 d5:4 | a4:5 .:1 | d5:1 e5:1 f5:4 | f5:1 e5:1 c5:4 | bb4:2 a4:1 g4:3 | g4:1 a4:1 bb4:1 c5:3'}, O: {ak: 'F Dm Bb C', m: ''}},
w: [{i: 'gitara', arp: '0 2 3 4 3 2', od: 53, g: .5, p: [0, 0]}, {i: 'kalimba', mel: 1, okt: 12, g: .2, p: [0, 0]}, {i: 'flet', mel: 1, g: .24, p: [.12, .3], na: 'A'}, {i: 'mruk', mel: 1, okt: -12, g: .26, p: [.3, .55], na: 'B'}, {i: 'smyczki', pad: 1, od: 57, g: .11, p: [.15, .4]}, {i: 'bas', arp: '0 . . 0 . .', g: .42, p: [.25, .5]},
  {i: 'harfa', arp: '. . 4 . 5 6', od: 60, g: .2, p: [.35, .6]}, {i: 'dum', per: 'x . . . o .', g: .26, p: [.45, .7]}, {i: 'mruk', mel: 1, okt: -12, g: .22, p: [.6, .85], na: 'A'}, {i: 'smyczki', mel: 1, okt: 12, g: .07, p: [.75, 1]}, {i: 'dzwonek', per: 'x . . . . .', takt: 4, nuta: 77, g: .1, p: [.7, .9]}]};
{ const T = CHLEB; for (const c of Object.values(T.czesci)) { let t = 0; c.A = c.ak.split(' ').map(akord); c.M = []; for (const q of c.m.replace(/\|/g, ' ').split(/\s+/).filter(Boolean)) { const [n, d] = q.split(':'); if (n !== '.') c.M.push([t, MD(n), +d]); t += +d; } c.dl = c.A.length * T.j; } T.F = T.forma.split(' '); for (const w of T.w) for (const k of ['arp', 'per']) if (w[k]) w.K = w[k].split(' '); TEMATY.chleb ??= T; }

export const MELODIA = [0, 1, 3, 2, 1, 0, 1, 2, 4], MELODIA2 = [0, 1, 3, 2, 1, 0, 1, 3, 5];

const SIL = {x: 197.42, y: 247.06, k: 44 * PI / 180, u0: 6.8, co: 6.95, v: [-2.1, 5.85], r: 3, ile: 6}, SC = cos(SIL.k), SS = sin(SIL.k), gdzieSilos = i => { const u = SIL.u0 + SIL.co * i, v = SIL.v[1]; return {x: SIL.x + u * SC - v * SS, y: SIL.y + u * SS + v * SC}; };
const WOLA = [3, 4, 5, 0]; // zdarzenie "nuta" z danych: trzy puste wolaja z daleka, pelny odpowiada

const SAM = 'aeiouy', ZAST = {wiadro: 'chlup', wiadroLej: 'chlup', polano: 'uderzenie', kloda: 'uderzenie', klepBobr: 'uderzenie', kowadlo: 'kowadlo', bruk: 'bruk', silos: 'silos', czkawka: 'blad'};
const MOWA = {kon: {odst: .185, wah: .05, g: 1, og: 'parsk'}, owca: {odst: .2, wah: .04, g: .95, og: 'owca'}, kura: {odst: .125, wah: .16, g: .85, kon: [0, .1, .2]}, ges: {odst: .15, wah: .03, g: .8, og: 'ges'}, paw: {odst: .19, wah: .15, g: .8, kon: [0, .34], r: 1.35}, pawica: {odst: .15, wah: .05, g: .9}, mysz: {odst: .11, wah: .1, g: .7}};
export class DzwiekOpowiesci {
  constructor(dz, {gra = null, mapa = null, baza = new URL('./probki/', import.meta.url)} = {}) {
    Object.assign(this, {dz, gra, F: null, L: new Map(), P: new Map(), hz: {}, gotowy: false, sila: null, tl: {muzyka: 1, otoczenie: 1}, cz: {moc: 0, do: 0, most: false}, org: [], orgG: 0, brT: -9, brN: 0, brO: [-1, -1], epoka: 0, etap: null, licz: 0, trzT: 0, ost: {nr: -1, okr: 0}, zniszczony: false});
    this.dzis = null; const M = mapa || {}; this.mosty = (M.pomosty || []).filter(p => ['mostek_wawoz', 'mostek_jaru', 'most_fosa'].includes(p.id)).map(p => ({id: p.id, p: p.punkty, b: p.szer / 2 + .8})); this.piecXY = (M.obiekty || []).find(o => o.typ === 'piec_chlebowy') || null; this.prz = [...((M.trasy || []).find(t => t.id === 'parkur')?.przeszkody || [])].map(q => q.s).sort((a, b) => a - b);
    this.org0 = {graj: dz.graj, klatka: dz.klatka, poz: dz.poz};
    dz.graj = (n, o = {}) => { const f = GRAJ[n]; if (f && this.mozna()) { if (this.gotowy) return f(this, o, o.t ?? dz.t()); const z = ZAST[n]; return z && this.org0.graj.call(dz, z, o); } return this.org0.graj.call(dz, n, o); };
    dz.klatka = (dt, s) => { if (this.sila !== null) s.intensywnosc = this.sila; else if (this.bylaSila) s.intensywnosc = undefined; this.bylaSila = this.sila !== null; this.org0.klatka.call(dz, dt, s); try { this.klatka(min(dt, .1), s); } catch (e) { if (!this.blad) dz.bledy.push('opowiesc: ' + (this.blad = e.message)); } };
    dz.poz = n => (this.final && n === 'muzyka' ? 1 : this.org0.poz.call(dz, n)) * (this.tl[n] ?? 1); dz.opo = this;
    const w = async (n, j) => { const r = await fetch(new URL(n, baza)); if (!r.ok) throw Error(n + ' ' + r.status); return r[j](); }, dane = Promise.all([w('opowiesc.json', 'json'), w('opowiesc.mp3', 'arrayBuffer')]); dane.catch(() => {});
    this.gotowosc = new Promise(ok => dz.poBudowie(() => dane.then(([s, b]) => this.rozpakuj(s, b)).catch(e => dz.bledy.push('opowiesc: ' + e.message)).then(() => ok(this)))); if (gra?.na) this.sluchajGry(gra);
  }
  async rozpakuj(spis, ab) {
    const c = this.dz.ctx, b = await new Promise((t, n) => { const q = c.decodeAudioData(ab, t, n); q?.catch?.(n); }), d = b.getChannelData(0), sr = b.sampleRate; let m = 0, i0 = 0; for (let k = 0; k < sr * .24; k++) if (abs(d[k]) > m) { m = abs(d[k]); i0 = k; } const prz = m > .2 ? i0 / sr - spis.wzorzec - .00075 : 0;
    const tnij = ([s, dl]) => { const n = round(dl * sr), a = max(0, round((s + prz) * sr)), o = c.createBuffer(1, n, sr); o.getChannelData(0).set(d.subarray(a, min(d.length, a + n))); return o; }; for (const [n, L] of Object.entries(spis.probki)) this.L.set(n, L.map(tnij)); for (const [n, q] of Object.entries(spis.petle)) this.L.set(n, [tnij(q)]); this.hz = spis.hz; this.gotowy = true;
  }
  mozna() { const d = this.dz; return !!d.ctx && (d.offline || d.ctx.state === 'running'); }

  
  pusc(n, o = {}) {
    const L = this.L.get(n), d = this.dz; if (!L) return null; let {g = .5, pan = 0, lp, r = 1, k} = o; if (o.x !== undefined) { const z = d.zOdleglosci(o.x, o.y, o.zasieg || 14); g *= z.g; pan = z.pan; lp = min(lp || 14000, z.lp); if (g < .006) return null; }
    if (k === undefined) { k = random() * L.length | 0; const kl = 'o_' + n; if (L.length > 1 && k === this[kl]) k = (k + 1) % L.length; this[kl] = k; } if (o.m !== undefined) r *= 2 ** ((o.m - LG(this.hz[n])) / 12);
    return d.puscBufor(L[k % L.length], {t: o.t ?? d.t(), g, pan, lp, hp: o.hp, r, dl: o.dl, echo: o.echo ?? .12, szyna: o.szyna || 'efekty'});
  }
  
  nuta(st, od = 74) { const n = this.dz.muzyka?.G?.n, P = n === 'osada' || n === 'motocross' ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9]; let b = (TEMATY[n]?.ton ?? 67) % 12; while (b < od) b += 12; return b + 12 * floor(st / 5) + P[((st % 5) + 5) % 5]; }
  
  petla(n, g, t, {r = 1, pan = 0, lp = 0, hp = 0, klucz = n, szyna = 'efekty', tau = .18} = {}) {
    let p = this.P.get(klucz); if (!p) { if (g < .004 || !this.L.has(n)) return; const d = this.dz, c = d.ctx, s = d.petla(this.L.get(n)[0], true), w = c.createGain(), q = d.panner(); let o = s; w.gain.value = 0; const F = [['lowpass', lp], ['highpass', hp]].filter(f => f[1]).map(([typ, f]) => { const b = c.createBiquadFilter(); b.type = typ; b.frequency.value = f; o.connect(b); return o = b; }); s.playbackRate.value = r; o.connect(w); w.connect(q.we); q.wy.connect(d.szyny[szyna]); let e = null; if (d.echa) { e = c.createGain(); e.gain.value = .25; q.wy.connect(e); e.connect(d.echa[szyna]); } this.P.set(klucz, p = {s, wy: q.wy, e, F, cisza: 0, g: d.par(w.gain, tau), pan: d.par(q.pan, .12)}); }
    if (g < .004) { p.cisza ||= t; if (t - p.cisza > 3) { p.s.stop(); p.wy.disconnect(); p.e?.disconnect(); this.P.delete(klucz); return; } p.g(0, t); } else { p.cisza = 0; p.g(g, t); p.pan(pan, t); }
  }

  skok(nr, okr = 0, jak = 'czysto', t = this.dz.t()) { const st = (okr % 2 ? MELODIA2 : MELODIA)[nr % 9], d = this.dz; this.pusc('podkowa', {t, m: this.nuta(st), g: .42, echo: .3}); d.nutka('harfa', st, t + .012, .5, 1.6); d.nutka('gitara', st, t, .42, 1.4, -1); if (jak === 'idealnie') { d.nutka('harfa', st + 2, t + .07, .3, 1.4); d.nutka('dzwonek', st, t + .03, .1, 1.6, 0); } d.przycisz(5, .55); }
  
  melodia(t = this.dz.t(), cicho = .8) { const d = this.dz, R = [0, .19, .38, .95, 1.14, 1.33, 1.9, 2.09, 2.28]; d.przycisz(10, 3.6, true); R.forEach((k, i) => { const st = MELODIA2[i], dl = i % 3 === 2 ? .9 : .3; d.nutka('flet', st, t + k, .34 * cicho, dl); d.nutka('harfa', st, t + k, .42 * cicho, 1.4); this.pusc('podkowa', {t: t + k, m: this.nuta(st), g: .2 * cicho, echo: .3}); }); for (const [k, L] of [[.38, [0, 3, 5]], [1.33, [-1, 2, 4]], [2.28, [0, 3, 5, 7]]]) for (const [i, st] of L.entries()) d.nutka('gitara', st, t + k + i * .02, .32 * cicho, 1.8, -1); this.bezSukcesu = t + 4; return 3.4; }

  mow(rod, tekst, {x, y, g = .75, t = this.dz.t(), zasieg = 9} = {}) {
    const Z = MOWA[rod], L = this.L.get('sm_' + rod); if (!Z || !L || !this.mozna()) return 0; const S = []; let sp = '', p = 0; const T = String(tekst).toLowerCase().replace(/ch/g, 'h').replace(/rz/g, 'ż').replace(/[sc]z/g, 'ś').replace(/i(?=[aąeęoóu])/g, '');
    for (const c of T) { const v = {ą: 'o', ę: 'e', ó: 'u'}[c] || c; if (SAM.includes(v)) { S.push({v, sp, p, z: ''}); sp = ''; p = 0; } else if (/[sścćzźżfh]/.test(c)) sp = 's'; else if (/[ptkbdg]/.test(c)) sp ||= 'p'; else if (c === 'r') sp = 'r'; else if (c === ' ') { if (S.length) S.at(-1).kon = true; p += .035; } else if (/[,–:]/.test(c)) p += .12; else if (/[.!?…]/.test(c)) { p += .22; if (S.length) S.at(-1).z = c; } }
    let k = t + .03, nr = 0; const ile = S.length, q = {x, y, zasieg, echo: .1}; for (const [i, s] of S.entries()) { if (s.p) nr = s.p > .2 ? 0 : nr; k += i ? s.p : 0; const pyt = S[i + 1]?.z === '?' || s.z === '?', akc = !S[i + 1] || S[i + 1].kon, r = (1.07 - .13 * min(1, nr / 12)) * (1 + los(-1, 1) * Z.wah) * (pyt ? 1.17 : 1) * (akc ? 1.06 : 1), gg = g * Z.g * (akc ? 1.1 : .85) * (s.z === '!' ? 1.15 : 1);
      if (s.sp) { this.pusc('sp_' + s.sp, {...q, t: k, g: gg * .55, r: rod === 'mysz' || rod === 'kura' ? 1.3 : 1}); k += {s: .05, p: .018, r: .06}[s.sp]; } this.pusc('sm_' + rod, {...q, t: k, k: SAM.indexOf(s.v), g: gg, r}); k += Z.odst * (akc ? 1.1 : .92) * los(.93, 1.07); nr++; }
    if (Z.kon) for (const a of Z.kon) this.pusc('sm_' + rod, {...q, t: k + .12 + a, k: rod === 'paw' ? 0 : 3, g: g * Z.g * .8, r: (Z.r || 1.1) - a * .5}); if (Z.og) this.org0.graj.call(this.dz, Z.og, {t: k + .12, sila: .35, ...(x === undefined ? {} : {x, y, zasieg})}); this.dz.przycisz(5, k - t + .3); return ile ? k - t + .45 : 0;
  }

  
  cisza(moc = 1) { const t = this.dz.t(), c = this.cz; if (!moc && c.moc) this.wraca(t); c.moc = moc; c.do = t + 16; c.wjechal = c.most; }
  wraca(t = this.dz.t()) { this.wrocil = t; const b = this.dz.probki?.tlo?.('ciagnik'); if (b) for (const [k, dl, r, g] of [[.5, .16, 1.5, .16], [.95, .2, 1.6, .2], [1.35, 1.7, 1.95, .24]]) this.dz.puscBufor(b, {t: t + k, dl, r, g, lp: 2600, pan: -.3, szyna: 'efekty', echo: .3}); }
  naMoscie(x, y) { for (const m of this.mosty) for (let i = 1; i < m.p.length; i++) { const [ax, ay] = m.p[i - 1], [bx, by] = m.p[i], dx = bx - ax, dy = by - ay, u = kl(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); if (hypot(x - ax - u * dx, y - ay - u * dy) < m.b) return m; } return null; }
  progi(s, t) {
    if (s.x === undefined) return; const c = this.cz, m = this.naMoscie(s.x, s.y), st = this.F && this.F.opowiesc >= 2 && ['dwa_mosty', 'osada', 'objazd', 'na_cypel'].includes(this.etap), tu = this.gra?.dom?.wl || s.tryb === 'menu'; c.most = !!m && !tu; if (c.most) c.wjechal = true; else if (c.wjechal && c.moc || t > c.do) { c.moc = 0; c.wjechal = false; }
    const ja = s.x < -18 + (s.y - 49) * .407, fo = s.x < -200 && (s.x + 235.6) * -.657 + (s.y - 119.1) * .754 > 0, e = !st ? 0 : fo ? 2 : ja ? 1 : 0; if (this.epoka && !e && this.etap === 'objazd' && !this.zapalil) { this.zapalil = true; if (!this.wrocil || t - this.wrocil > 20) this.wraca(t); } this.epoka = e; const w = c.most ? 1 : c.moc, mu = min(1 - w, e === 1 ? .7 : 1, this.orgG > .1 ? .38 : 1), ot = min(1 - .78 * w, e ? .85 : 1), T = this.tl;
    if (abs(T.muzyka - mu) > .02 || abs(T.otoczenie - ot) > .02) { const dol = mu < T.muzyka || ot < T.otoczenie; T.muzyka = mu; T.otoczenie = ot; this.dz.poziomy(dol ? .22 : .9, ['muzyka', 'otoczenie']); }

    const g = st && !e && !c.moc && !c.most ? .11 : 0; if (g) { const dx = 226 - s.x, dy = 165 - s.y, d = hypot(dx, dy) || 1, q = this.dzis ||= this.dz.zrodlo('swiat_dzis', {co: 'ciagnik', zasieg: 60, g}); if (q) { const o = min(d, 60); q.x = s.x + dx / d * o; q.y = s.y + dy / d * o; q.g = g; } } else if (this.dzis !== null) { this.dz.zrodlo('swiat_dzis', null); this.dzis = null; }
  }

  organy(s, t) {
    const dx = s.x - SIL.x, dy = s.y - SIL.y, u = dx * SC + dy * SS, v = dy * SC - dx * SS, d = max(0, v > SIL.v[1] ? v - SIL.v[1] - SIL.r : v < SIL.v[0] ? SIL.v[0] - v - SIL.r : 0), poza = !(d < 17 && u > -4 && u < SIL.u0 + SIL.co * 5 + 8) || s.tryb === 'menu' || !!this.gra?.dom?.wl; if (poza && !this.orgG) return;
    const ruch = kl((abs(s.predkosc || 0) - .5) / 2), cel = poza ? 0 : ruch / (1 + (d / 10) ** 2) * kl((17 - d) / 4); this.orgG = cel; let ile = 0; const p = (u - SIL.u0) / SIL.co, k = (s.kat ?? 90) * PI / 180;
    for (let i = 0; i < SIL.ile; i++) { const o = abs(p - i), w = o < .95 ? cos(o / .95 * PI / 2) ** .8 : 0, g = cel * w, byl = this.org[i] || 0, pel = i === 0; if (g > .02 || byl) { const n = pel ? 'organPelny' : 'organPusty', m = pel ? this.nuta(0, 45) : this.nuta(i - 1, 60), q = gdzieSilos(i), ex = q.x - s.x, ey = q.y - s.y; this.petla(n, g * (pel ? .95 : .62), t, {klucz: 'silos' + i, r: 2 ** ((m - LG(this.hz[n])) / 12), pan: kl(.8 * (ex * sin(k) - ey * cos(k)) / max(6, hypot(ex, ey)), -1, 1), tau: .1}); if (w > .55 && g > .05 && !byl) { this.org[i] = 1; this.pusc(pel ? 'bom' : 'bim', {t, m, g: (pel ? 1 : .6) * (.4 + .6 * cel), echo: .45}); } if (g <= .004) { this.org[i] = 0; if (this.P.has('silos' + i)) this.org[i] = .001; } } ile += g; }
    if (poza && !ile) { let zyje = false; for (let i = 0; i < SIL.ile; i++) if (this.P.has('silos' + i)) zyje = true; this.orgG = zyje ? 1e-6 : 0; if (!zyje) this.org.fill(0); }
  }

  zar(dt, s, t) {
    const Z = this.F?.zar, v = Z && !this.F.zajeta ? Z.v : 0; if (!v && !this.P.has('zar')) return; this.petla('piec', v ? .045 + .05 * v : 0, t, {klucz: 'zar', hp: 700, r: 1.25, tau: .4}); if (!v) return;
    if (t >= this.trzT) { this.trzT = t + -Math.log(1 - random() * .98) / (1.6 + 8 * v); this.pusc('trzask', {t: t + .01, g: (.07 + .3 * v) * random() ** 1.3 + .02, r: los(.75, 1.35), pan: los(-.25, .25), echo: .06}); }
    if (this.zarV !== undefined && v - this.zarV > .035) { this.dz.nutka('kalimba', 1 + round(v * 4), t, .2, .5); this.dz.nutka('kalimba', 3 + round(v * 4), t + .08, .2, .6); this.pusc('mrug', {t, g: .22, r: 1.5}); } this.zarV = v; if (Z.slaby && t > (this.dmT || 0)) { this.dmT = t + 4.2; this.pusc('dmuch', {t, g: .4}); }
  }
  piec(s, t) { const P = this.gra?.ruina?.PIEC?.paszcza, x = P?.[0] ?? this.piecXY?.x, y = P?.[1] ?? this.piecXY?.y; if (x === undefined || s.x === undefined) return; const z = this.pali && !this.gra?.dom?.wl ? this.dz.zOdleglosci(x, y, 5.5, s) : null; if (z && z.g > .012 || this.P.has('piec')) this.petla('piec', z ? .62 * z.g : 0, t, {pan: z?.pan || 0, lp: 3800, szyna: 'otoczenie', tau: .35}); }

  klatka(dt, s) {
    const d = this.dz; if (!d.ctx || d.pauzaWl || !this.mozna()) return; const t = d.t(), F = this.gra?.op?.F || null; if (F !== this.F && this.gra) this.podlacz(F); if (!this.gotowy) return; this.brN = max(0, this.brN - dt * .8);
    if (this.licz++ % 6 === 0) { this.progi(s, t); this.piec(s, t); } if (s.x !== undefined) this.organy(s, t); this.zar(dt, s, t);
    if (this.silaCel !== undefined && this.sila !== null) this.sila += (this.silaCel - this.sila) * min(1, dt / 1.5); if (this.tematDo && t > this.tematDo) { this.tematDo = 0; this.sila = null; d.temat(null); }
    if (this.straz && t > this.straz) { this.straz = t + los(140, 220); const q = this.piecXY; if (q && !F?.zajeta && !this.gra?.Z) this.pusc('gwizdek', {t, x: q.x, y: q.y, zasieg: 26, g: .5, lp: 3600, echo: .6}); }
  }

  sluchajGry(gra) {
    const par = () => !this.zniszczony && gra.Z?.id === 'parkur' && this.gotowy; gra.na('odliczanie', () => { this.ost.nr = -1; this.ost.okr = 0; this.ost.zle = 0; });
    gra.na('kara', e => { if (e.co === 'ominieta') this.ost.zle++; });
    gra.na('przeszkoda', e => { if (!par() || !e.wprzod) return; const nr = this.prz.findIndex(s => abs(s - e.o.s) < .1); if (nr < 0) return; if (nr < this.ost.nr) this.ost.okr++; this.ost.nr = nr; if (e.czysto) this.skok(nr, this.ost.okr, e.jak); else this.ost.zle++; });
  }
  get wParkurze() { return this.gra?.Z?.id === 'parkur' && this.gra.J?.tryb === 'kon'; }

  podlacz(F) {
    this.odp?.forEach(f => f()); this.odp = []; if (this.F) { this.pali = false; this.straz = 0; this.final = false; this.sila = null; this.tematDo = 0; this.cz.moc = 0; this.dz.temat(null); } this.F = F; this.etap = null; if (!F || F.opowiesc < 2) return; const na = (n, f) => this.odp.push(F.na(n, d => { if (this.gotowy && this.mozna()) f(d, this.dz.t()); })), od = f => this.odp.push(f);
    const etap = id => { this.etap = id; if (id === 'chleb' || id === 'ognisko') { this.sila = .1; this.silaCel = .12; this.dz.temat('chleb'); } else if (id === 'wolna_droga') { if (this.sila !== null) this.tematDo = this.dz.t() + 75; this.straz = this.dz.t() + 60; } else if (this.sila !== null) { this.sila = null; this.dz.temat(null); } if (id !== 'objazd') this.zapalil = false; };
    od(F.na('etap', d => etap(d.id))); etap(F.stan?.etap || null); const nagr = L => { this.pali = (L || []).some(q => q.co === 'piec_plonie'); }; nagr(F.nagrody); od(F.na('stan', d => nagr(d.nagrody)));
    od(F.na('nagroda', d => { if (d.co === 'piec_plonie') { if (!this.pali && this.gotowy) this.pusc('piecRusza', {g: .6, echo: .2}); this.pali = true; } if (d.co === 'gwizdek' && this.gotowy) this.pusc('gwizdek', {t: this.dz.t() + .4, g: .3, echo: .5}); if (d.co === 'lampka_pieca' && this.gotowy) this.pusc('piecDrzwi', {g: .3}); }));
    na('rytm', (d, t) => { if (d.stan === 'start') { this.rytm = d.def; if (d.def?.skorka === 'polana') this.pusc('piecDrzwi', {t, g: .45, echo: .25}); } else { if (this.rytm?.skorka === 'wiadra') this.pusc('wiadroLej', {t: t + .15, g: .55}); this.rytm = null; } });
    na('uderzenie', (d, t) => {
      const D = this.rytm || {}, L = D.stuk?.length || 1; if (d.skorka === 'mlot') { this.mlotNr = d.takt; if (d.trafione && !this.gra?.kuznia) GRAJ.kowadlo(this, {sila: .9}, t); if (d.trafione && d.nr % L === L - 1) { this.pusc('podkowa', {t: t + .42, m: this.nuta(d.takt), g: .4, echo: .3}); this.dz.nutka('harfa', d.takt, t + .43, .3, 1.2); } }
      else if (d.skorka === 'wiadra') { const n = max(1, (D.takty || 6) - 1), u = d.takt / n; if (d.trafione) { GRAJ.wiadro(this, {nr: d.takt, pan: -.6 + 1.2 * u}, t); this.dz.nutka('kalimba', d.takt, t + .02, .2, .5); } else this.pusc('wiadroLej', {t, g: .3, r: 1.25}); }
      else if (d.skorka === 'polana' && d.trafione) { GRAJ.polano(this, {nr: d.takt}, t); this.pusc('kloda', {t: t + .4, g: .4, r: 1.25, echo: .3}); for (let i = 0; i < 4 + d.takt; i++) this.pusc('trzask', {t: t + .42 + random() * .5, g: los(.08, .26), r: los(.8, 1.3)}); this.silaCel = .15 + .09 * d.takt; } });
    na('ogien', (d, t) => { if (!d.daleki || d.pominiete) return; if (d.co === 'drugi') { if (!this.rogT || t - this.rogT > 12) { this.rogT = t; this.rog(t + .1); } } else if (d.moc <= .35) { this.mrN = t - (this.mrT || -9) < 3 ? 1 : 0; this.mrT = t; this.pusc('mrug', {t, g: .5, echo: .3}); this.dz.nutka('harfa', this.mrN ? 3 : 0, t + .03, .4, 1.8); this.dz.nutka('gitara', this.mrN ? 3 : 0, t + .03, .22, 1.5, -1); } });
    na('scenka', d => { if (d.id === 'final') { this.final = true; if (this.sila === null) { this.sila = .3; this.dz.temat('chleb'); } this.silaCel = 1; } }); od(F.na('scenka_koniec', () => { if (this.final) { this.final = false; this.silaCel = .55; if (this.etap !== 'chleb' && this.etap !== 'ognisko') this.tematDo = this.dz.t() + 20; this.dz.poziomy(.4, ['muzyka', 'otoczenie']); } }));
    od(F.na('zarDowieziony', () => { this.zarV = undefined; }));
  }
  
  rog(t = this.dz.t(), g = .62) { this.dz.przycisz(13, 4.6, true); [[0, 0], [1, .62], [3, 1.24]].forEach(([st, k], i) => this.pusc('rog', {t: t + k, m: this.nuta(st, 60), g: g * (i === 2 ? 1 : .8), dl: i === 2 ? undefined : 1.15, pan: .25, echo: .45})); }
  zniszcz() { this.zniszczony = true; const d = this.dz; for (const n in this.org0) delete d[n]; this.podlacz(null); this.tl.muzyka = this.tl.otoczenie = 1; for (const p of this.P.values()) { p.s.stop(); p.wy.disconnect(); p.e?.disconnect(); } this.P.clear(); if (d.ctx) { d.zrodlo('swiat_dzis', null); d.poziomy(.2, ['muzyka', 'otoczenie']); } delete d.opo; }
}

const polozenie = o => o.x === undefined ? {pan: o.pan || 0} : {x: o.x, y: o.y, zasieg: o.zasieg};

export const kamien = (x, y) => min(4, floor((sin(x * 1.05 + y * .4) + sin(y * .95 - x * .3) + 2) / 4 * 5));
const GRAJ = {
  bruk(D, o, t) { if (t - D.brT < .09) return; const s = D.dz.ost; let n = o.nr ?? (s.x === undefined ? (o.seria || 0) % 5 : kamien(s.x, s.y)); const [a, b] = D.brO; if (n === a && n === b) n = (n + (n > 2 ? -1 : 1)); D.brO[1] = a; D.brO[0] = n; D.brT = t; D.brN = min(40, D.brN + 1); D.pusc('podkowa', {t, m: D.nuta(n), g: (o.sila ?? 1) * .62 * (.5 + .5 * Math.exp(-D.brN / 14)) * los(.85, 1.05), pan: D.brO.p = -(D.brO.p || .12), echo: .22}); },
  silos(D, o, t) { if (D.orgG > .05) return; const i = WOLA[(o.nr || 0) % 4], q = gdzieSilos(i), pel = i === 0, m = pel ? D.nuta(0, 45) : D.nuta(i - 1, 60), P = {...q, zasieg: 60, t, m, echo: .6}; D.pusc(pel ? 'bom' : 'bim', {...P, g: pel ? 1.5 : 1.3}); D.pusc(pel ? 'organPelny' : 'organPusty', {...P, k: 0, g: pel ? 1.1 : .8, dl: pel ? 1.9 : 1}); },
  kowadlo(D, o, t) { if (o.mur) return D.org0.graj.call(D.dz, 'kowadlo', o); const r = D.rytm?.skorka === 'mlot'; D.pusc('mlot', {t, ...polozenie(o), g: (o.sila ?? .8) * .62, m: r ? D.nuta(D.mlotNr || 0, 82) : undefined, r: r ? 1 : los(.96, 1.04), echo: .25}); },
  mlot(D, o, t) { GRAJ.kowadlo(D, o, t); },
  podkowa(D, o, t) { D.pusc('podkowa', {t, ...polozenie(o), m: D.nuta(o.nr || 0), g: .5 * (o.sila ?? .8), echo: .3}); },
  wiadro(D, o, t) { D.pusc('wiadro', {t, ...polozenie(o), g: .62 * (o.sila ?? 1), r: .86 + .055 * (o.nr || 0)}); },
  wiadroLej(D, o, t) { D.pusc('wiadroLej', {t, ...polozenie(o), g: .6 * (o.sila ?? 1)}); },
  polano(D, o, t) { D.pusc('polano', {t, ...polozenie(o), m: D.nuta([0, 1, 2, 3, 5][(o.nr || 0) % 5], 62), g: .7 * (o.sila ?? 1), echo: .2}); },
  kloda(D, o, t) { D.pusc('kloda', {t, ...polozenie(o), g: .7 * (o.sila ?? 1)}); },
  klepBobr(D, o, t) { D.pusc('klepBobr', {t, ...polozenie(o), g: .8 * (o.sila ?? 1), echo: .25}); },
  piecDrzwi(D, o, t) { D.pusc('piecDrzwi', {t, ...polozenie(o), g: .5 * (o.sila ?? 1), echo: .2}); },
  piecRusza(D, o, t) { D.pusc('piecRusza', {t, ...polozenie(o), g: .6 * (o.sila ?? 1), echo: .2}); },
  gwizdek(D, o, t) { D.pusc('gwizdek', {t, ...polozenie(o), g: .34 * (o.sila ?? 1), echo: .4}); },
  dmuch(D, o, t) { D.pusc('dmuch', {t, ...polozenie(o), g: .45 * (o.sila ?? 1)}); },
  czkawka(D, o, t) { D.pusc('czkawka', {t, ...polozenie(o), g: .4 * (o.sila ?? 1), r: los(.93, 1.08), echo: .15}); },
  drugiOgien(D, o, t) { D.rog(t); }, melodia(D, o, t) { D.melodia(t); }, skokNuta(D, o, t) { D.skok(o.nr || 0, o.okr || 0, o.jak, t); },
  zwierze(D, o, t) { D.mow(o.rod, o.tekst, {...o, t, g: .75 * (o.sila ?? 1)}); },

  czysto(D, o) { if (!D.wParkurze) D.org0.graj.call(D.dz, 'czysto', o); },
  zrzutka(D, o, t) { if (D.wParkurze) { D.pusc('czkawka', {t: t + .32, g: .4, r: los(.93, 1.08), echo: .15}); D.dz.przycisz(5, .5); } else D.org0.graj.call(D.dz, 'zrzutka', o); },
  meta(D, o, t) { if (D.wParkurze && D.ost.nr >= 0 && !D.ost.zle) D.melodia(t + .1); else D.org0.graj.call(D.dz, 'meta', o); },
  sukces(D, o, t) { if (!(t < D.bezSukcesu)) D.org0.graj.call(D.dz, 'sukces', o); },
};
