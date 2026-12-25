
import {TAU, kl, los, wybierz, klekot} from './synteza.js';

const PETLE = {liscie: ['liscie', 1], trzciny: ['liscie', 1.3, 'highpass', 2300], fale: ['fale', .82, 'lowpass', 5200], strumien: ['strumien', 1], ptaki: ['ptaki', 1], swierszcze: ['swierszcze', 1], ogien: ['ogien', 1], deszcz: ['deszcz', 1], ciagnik: ['ciagnik', .92], wicher: ['liscie', .5, 'lowpass', 620]};

export const MIEJSCA = {
  podworze: {temat: 'podworze', t: {liscie: .16, ptaki: .3}, g: [['wrobel', 5, .3, 'dzien'], ['jaskolka', 11, .22, 'dzien'], ['bocian', 48, .34, 'dzien'], ['kogut', 95, .16, 'rano'], ['wrona', 60, .13, 'dzien']]},
  motocross: {temat: 'motocross', t: {liscie: .12, ptaki: .12, wicher: .1}, g: [['skowronek', 16, .16, 'dzien'], ['wrona', 40, .14, 'dzien']]},
  park: {temat: 'park', t: {liscie: .5, ptaki: .34}, g: [['sikora', 9, .26, 'dzien'], ['kos', 14, .24, 'dzien'], ['dzieciol', 30, .22, 'dzien'], ['wrona', 45, .16, 'dzien'], ['sowa', 30, .3, 'noc']]},
  jezioro: {temat: 'jezioro', t: {fale: .42, trzciny: .22, ptaki: .12}, g: [['trzciniak', 9, .2, 'dzien'], ['kaczka', 17, .26, ''], ['zaba', 12, .2, 'noc'], ['skrzydla', 50, .25, 'dzien'], ['ges', 80, .15, ''], ['kukulka', 55, .12, 'dzien']]},
  ogrod: {temat: 'ogrod', t: {strumien: .22, liscie: .14, ptaki: .16}, g: [['kos', 15, .18, 'dzien'], ['zaba', 17, .22, ''], ['bambus', 21, .4, ''], ['pszczola', 28, .1, 'dzien'], ['kropla', 7, .12, '']]},
  wawoz: {temat: 'ogrod', t: {strumien: .2, liscie: .36, ptaki: .24}, g: [['sikora', 12, .22, 'dzien'], ['kukulka', 28, .17, 'dzien'], ['dzieciol', 32, .2, 'dzien'], ['kropla', 9, .1, '']]},
  laka: {temat: 'jezioro', t: {liscie: .2, trzciny: .1, ptaki: .14}, g: [['skowronek', 10, .24, 'dzien'], ['pszczola', 22, .1, 'dzien'], ['bocian', 65, .16, 'dzien']]},
  osada: {temat: 'osada', t: {wicher: .5, fale: .2, trzciny: .16}, g: [['wrona', 22, .2, ''], ['ges', 60, .14, ''], ['trzciniak', 24, .1, 'dzien'], ['sowa', 40, .2, 'noc'], ['skrzydla', 45, .22, '']]},
  ognisko: {temat: 'ognisko', t: {fale: .24, swierszcze: .3, trzciny: .1}, g: [['zaba', 9, .24, ''], ['sowa', 26, .28, ''], ['kaczka', 60, .12, '']]},
  wnetrze: {temat: 'podworze', wn: 1, t: {liscie: .06, ptaki: .06}, g: []},
};

export const ZNAJDZ = {podworze: 'podworze', klomb: 'podworze', parkur: 'podworze', maszyny: 'podworze', slalom: 'podworze', ogrod_dom: 'podworze', motocross: 'motocross', silosy: 'motocross', trawnik_jezioro: 'jezioro', plaza: 'jezioro', jezioro: 'jezioro', kladka_houseboat: 'jezioro', laka_owiec: 'laka', owce: 'laka', ognisko: 'ognisko', ogrod_stawy: 'ogrod', park_klonowy: 'park', kolekcja: 'park', wawoz: 'wawoz', osada: 'osada', podgrodzie: 'osada', dwor: 'wnetrze', wnetrze: 'wnetrze', menu: 'podworze'};
const NASTROJ = {cieply_poranek: 'podworze', pyl_i_zachod: 'motocross', zlota_jesien: 'park', jezioro: 'jezioro', noc_jedno_swiatlo: 'ognisko', mgielka_zielen_czerwien: 'ogrod', swit_mgla_ogien: 'osada'};
export const zestaw = id => MIEJSCA[id] ? id : ZNAJDZ[id] || 'podworze';

const SPIEW = {
  wrobel: () => { const L = []; let t = 0; for (let i = 0, n = 2 + los(5) | 0; i < n; i++) { const f = los(3300, 4300); L.push([t, .035, f * .86, f * 1.12, .8], [t + .036, .045, f * 1.12, f * .8, 1]); t += los(.14, .34); } return L; },
  jaskolka: () => { const L = []; let t = 0; for (let i = 0; i < 9 + los(6); i++) { const f = los(3400, 6200); L.push([t, .03, f, f * los(.7, 1.3), los(.4, .9)]); t += los(.05, .09); } L.push([t, .32, 4300, 4050, .6, 46, .1]); return L; },
  sikora: () => { const L = [], f = los(3700, 4100), n = 3 + los(3) | 0; for (let i = 0; i < n; i++) L.push([i * .36, .12, f * 1.24, f * 1.23, .9], [i * .36 + .16, .15, f * .93, f * .92, 1]); return L; },
  kos: () => { const L = [], S = [1650, 1850, 2080, 2340, 2480, 2780]; let t = 0, f = wybierz(S); for (let i = 0; i < 4 + los(3); i++) { const g = wybierz(S), d = los(.11, .27); L.push([t, d, f, g, 1, i % 3 === 2 ? 11 : 0, .03]); f = g; t += d + los(.015, .08); } for (let i = 0; i < 4; i++) L.push([t + i * .05, .04, los(4200, 6200), los(3600, 6500), .3]); return L; },
  skowronek: () => { const L = []; let t = 0; while (t < 3.4) { const f = los(2700, 5200), n = 2 + los(5) | 0, k = los(.055, .1), g = f * los(.8, 1.25); for (let i = 0; i < n; i++) L.push([t + i * k, k * .8, f, g, los(.5, 1)]); t += n * k + los(.01, .05); } return L; },
  trzciniak: () => { const L = []; let t = 0; for (let j = 0; j < 4; j++) { const nis = j % 2 === 0, f = nis ? los(1500, 1800) : los(3300, 4200); for (let i = 0; i < 3; i++) { L.push([t, nis ? .11 : .07, f, f * (nis ? .93 : 1.2), .9, nis ? 78 : 0, .16]); t += nis ? .15 : .11; } t += .05; } return L; },
  kukulka: () => { const L = [], n = 3 + los(4) | 0; for (let i = 0; i < n; i++) L.push([i * 1.25, .17, 668, 655, .9], [i * 1.25 + .37, .27, 530, 520, 1]); return L; },
};
export class Otoczenie {
  constructor(d) { this.d = d; this.P = {}; this.zegar = {}; this.zrodla = new Map(); this.podm = 0; this.nast = 0; this.podmuch = .5; }
  spiew(n, o) {
    const d = this.d, c = d.ctx, t0 = o.t, L = SPIEW[n](), z = L.at(-1), os = c.createOscillator(), g = c.createGain(), w = d.glos({...o, g: o.g * .55, szyna: 'otoczenie', dl: z[0] + 1}); if (!w) return;
    g.gain.setValueAtTime(0, 0);
    for (const [s, l, f1, f2, v, tr, gl] of L) {
      const t = t0 + s; os.frequency.setValueAtTime(f1, t);
      if (tr) { const k = Math.max(2, Math.round(l * tr * 2)); for (let i = 1; i <= k; i++) os.frequency.linearRampToValueAtTime((f1 + (f2 - f1) * i / k) * (1 + (i % 2 ? gl : -gl)), t + l * i / k); } else os.frequency.exponentialRampToValueAtTime(f2, t + l);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + l * .2); g.gain.setValueAtTime(v, t + l * .55); g.gain.linearRampToValueAtTime(0, t + l * .97);
    }
    os.connect(g); g.connect(w.we); os.start(t0); os.stop(t0 + z[0] + z[1] + .05); os.onended = () => g.disconnect();
  }
  glos(n, o = {}) {
    const d = this.d, t = o.t ?? d.t(), g = o.g ?? .3, q = {t, g, pan: o.pan ?? los(-.8, .8), szyna: 'otoczenie', echo: o.echo ?? .3};
    if (SPIEW[n]) return this.spiew(n, q);
    if (n === 'bocian') return d.puscBufor(klekot(d.ctx), {...q, r: los(.94, 1.05), hp: 500});
    if (n === 'dzieciol') { const k = 11 + los(7) | 0, r = los(1.5, 1.8); for (let i = 0; i < k; i++) d.puscBufor(d.probki.daj('drag'), {...q, t: t + i * .052 * (1 - i * .008), g: g * (1 - .6 * i / k) * .7, r, echo: .5}); return; }
    if (n === 'bambus') { d.puscBufor(d.probki.daj('drag'), {...q, r: .62, echo: .6}); return d.puscBufor(d.probki.daj('kaluza'), {...q, t: t + .12, g: g * .22, r: 1.2}); }
    if (n === 'kropla') { const c = d.ctx, w = d.glos({...q, dl: .4}); if (!w) return; const os = c.createOscillator(), a = c.createGain(), f = los(700, 1500); os.frequency.setValueAtTime(f, t); os.frequency.exponentialRampToValueAtTime(f * 1.7, t + .05); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.8, t + .004); a.gain.exponentialRampToValueAtTime(.001, t + .13); os.connect(a); a.connect(w.we); os.start(t); os.stop(t + .15); return; }
    const LP = {ges: 3500, wrona: 4200, sowa: 2200, kogut: 5000}; return d.puscBufor(d.probki.daj(n), {...q, r: los(.92, 1.08) * (o.r || 1), lp: o.lp || LP[n], hp: n === 'pszczola' ? 120 : 0});
  }
  petlaTla(n) {
    if (this.P[n]) return this.P[n]; const d = this.d, c = d.ctx, [pr, r, typ, hz] = PETLE[n], s = d.petla(d.probki.tlo(pr), true), g = c.createGain(), p = d.panner(); s.playbackRate.value = r; g.gain.value = 0;
    if (typ) { const f = c.createBiquadFilter(); f.type = typ; f.frequency.value = hz; s.connect(f); f.connect(g); } else s.connect(g); g.connect(p.we); p.wy.connect(d.szyny.otoczenie);
    return this.P[n] = {s, wy: p.wy, cisza: 0, g: d.par(g.gain, .7), pan: d.par(p.pan, .15)};
  }

  zrodlo(id, o) { if (!o) this.zrodla.delete(id); else this.zrodla.set(id, {zasieg: 12, g: 1, co_ile: 6, ...o, nast: 0}); return this.zrodla.get(id); }
  zMapy(m) {
    for (const k of [...this.zrodla.keys()]) if (/^m\d+$/.test(k)) this.zrodla.delete(k);
    for (const q of m.miejsca || []) ZNAJDZ[q.id] ??= NASTROJ[q.swiat]; // nowe miejsca dziedzicza dzwiek po nastroju "swiat"
    let i = 0; for (const o of m.obiekty || []) { if (o.typ === 'palenisko') this.zrodlo('m' + i++, {co: 'ogien', x: o.x, y: o.y, zasieg: 7, g: 1.1}); if (o.typ === 'stado_owiec') this.zrodlo(o.id, {co: 'owca', x: o.x, y: o.y, r: o.r_stada || 6, zasieg: 16, g: .55, co_ile: 5}); if (o.typ === 'kaskada') this.zrodlo('m' + i++, {co: 'strumien', x: o.x, y: o.y, zasieg: 7, g: 1}); }
    for (const c of m.cieki || []) { if (c.suchy) continue; for (let k = 1; k < c.punkty.length; k += 3) this.zrodlo('m' + i++, {co: 'strumien', x: c.punkty[k][0], y: c.punkty[k][1], zasieg: 5, g: .55}); }
    this.woda = [...this.zrodla.values()].some(z => z.co === 'strumien');
    for (const w of m.wody || []) { const P = w.obrys; if (P) this.zrodlo('m' + i++, {co: 'zaba', x: P.reduce((a, p) => a + p[0], 0) / P.length, y: P.reduce((a, p) => a + p[1], 0) / P.length, r: 6, zasieg: 14, g: .3, co_ile: 13}); }
  }
  klatka(dt, s, t) {
    const d = this.d, M = MIEJSCA[d.zestaw], h = s.pora ?? (d.zestaw === 'ognisko' ? 21.5 : d.zestaw === 'osada' ? 5.5 : 9), noc = h < 4.5 || h > 21, deszcz = kl(s.deszcz || 0), wiatr = s.wiatr ?? .4, cisza = 1 - .5 * kl((Math.abs(s.predkosc || 0) - 5) / 9);
    if (t >= this.podm) { this.podm = t + los(2.5, 6); this.podmuch = los(.25, 1); }
    if (t >= this.nast) {
      this.nast = t + .1; const C = {...M.t}, W = .55 + wiatr * (.35 + 1.1 * this.podmuch), PA = {}; for (const n of ['liscie', 'trzciny', 'wicher']) if (C[n]) C[n] *= W;
      if (this.woda && C.strumien) C.strumien *= .25; if (C.ptaki) C.ptaki *= noc ? 0 : 1 - deszcz * .9; if (noc && !M.wn) C.swierszcze = Math.max(C.swierszcze || 0, .22) * (1 - deszcz); if (deszcz > .02) C.deszcz = .75 * deszcz ** .7 * (M.wn ? .4 : 1); if (wiatr > .7) C.wicher = Math.max(C.wicher || 0, (wiatr - .5) * .9); if (s.wodaDal !== undefined) C.fale = .5 / (1 + (s.wodaDal / 14) ** 2);
      for (const z of this.zrodla.values()) if (PETLE[z.co]) { const {g, pan} = d.zOdleglosci(z.x, z.y, z.zasieg, s); if (g * z.g > (C[z.co] || 0)) { C[z.co] = g * z.g; PA[z.co] = pan; } }
      for (const n of new Set([...Object.keys(this.P), ...Object.keys(C)])) { const g = (C[n] || 0) * cisza; if (g < .004 && !this.P[n]) continue; const p = this.petlaTla(n); if (g >= .004) p.cisza = 0; else if ((p.cisza ||= t) < t - 5) { p.s.stop(); p.wy.disconnect(); delete this.P[n]; continue; } p.g(g < .004 ? 0 : g, t); p.pan(PA[n] || 0, t); }
    }
    for (const [n, co, g, kiedy] of M.g) { const k = d.zestaw + n; if (this.zegar[k] === undefined || t - this.zegar[k] > co) this.zegar[k] = t + co * los(.1, .8); if (t < this.zegar[k]) continue; this.zegar[k] = t + co * los(.5, 1.6); if (kiedy === 'dzien' && noc || kiedy === 'noc' && !noc || kiedy === 'rano' && (h > 9.5 || h < 4) || deszcz > .5 && n !== 'zaba') continue; this.glos(n, {t, g: g * cisza}); }
    for (const z of this.zrodla.values()) if (!PETLE[z.co] && t >= z.nast) { const boj = z.strach || 0; z.nast = t + z.co_ile * los(.4, 1.6) * (1 - .8 * boj); const a = los(TAU), r = los(z.r || 0), {g, pan, lp} = d.zOdleglosci(z.x + Math.cos(a) * r, z.y + Math.sin(a) * r, z.zasieg, s); if (g > .03) this.glos(z.co, {t, g: g * z.g, pan, lp, r: z.co === 'owca' ? los(.8, 1.12) + .08 * boj : 1}); }
  }
}
