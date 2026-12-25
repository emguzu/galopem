
import {T, Model, Spr, kap, el, dol, para, pole, promien, kl, mix, gl, prz, frac, losy, kolor, mieszK, ton, dogon, ik2, kat} from './rdzen.js';
const {sin, cos, PI, max, min, hypot, atan2, abs, sqrt, exp, sign} = Math, TAU = 2 * PI;




export const RASY = {
  duzy: {nazwa: 'duży koń', sk: .97, nl: 1.15, dx: 1, wz: .04, wzr: .42, gr: 1.02, ns: 1.4, nd: 1.15, gh: 1.12, gn: 1.4, gs: 1.05, zd: 1.05, kp: 1.04, kop: 1.42, usz: .9, pysk: .9, oko: .92, brwi: .12, grzywa: .33, kepek: 13, ogon: 1.38, grzywka: .32, szczotki: 1},
  kuc: {nazwa: 'kuc', sk: .77, nl: 1, dx: .94, wz: .08, wzr: .42, gr: 1.08, ns: 1.4, nd: 1.03, gh: 1.34, gn: 1.34, gs: 1.04, zd: 1.03, kp: 1.03, kop: 1.38, usz: 1, pysk: .94, oko: .98, brwi: .12, pl: .82, grzywa: .4, kepek: 11, ogon: 1.28, grzywka: .42, szczotki: .5},
  szetland: {nazwa: 'szetland', sk: .67, nl: .78, dx: .82, wz: .14, wzr: .4, pl: .74, gsz: 1.12, gr: 1.13, ns: 1.6, nd: .78, gh: 1.62, gn: 1.7, gs: 1.2, zd: .98, kp: 1.03, kop: 1.6, usz: .9, pysk: 1.1, oko: .95, brwi: 0, grzywa: .8, kepek: 8, obie: true, ogon: 1.15, grzywka: .58, szczotki: .7, kudly: 1}};

export const MASCI = {
  kasztan: {s: '#87492f', b: '#b0754f', n: '#5c3830', g: '#6d3422', g2: '#a45a36', piora: '#ece7e2'},
  siwy: {s: '#adacb6', b: '#c6c3c8', n: '#6d6673', g: '#6a6875', g2: '#aeadb8', nogi: '#95939f', jablka: '#e6e3e0'},
  srokaty: {s: '#8a4f2c', b: '#a8683c', n: '#c08a7c', g: '#b98a56', g2: '#f0dfb8', plamy: 'srokacz', piora: '#f3e6cd'},
  gniady: {s: '#73402a', b: '#96603a', n: '#3a2830', g: '#241b26', g2: '#4a3438', nogi: '#2f2229'},
  kary: {s: '#37303f', b: '#4c4354', n: '#2a2430', g: '#1f1a26', g2: '#463c50'},
  bulany: {s: '#c79a56', b: '#e2c188', n: '#5c4440', g: '#33262b', g2: '#5e4640', nogi: '#46342f'},
  izabelowaty: {s: '#d9b377', b: '#efd6a6', n: '#b5866e', g: '#efe2c6', g2: '#fff8e6'},
  myszaty: {s: '#8b8792', b: '#aaa5aa', n: '#4d4755', g: '#38323f', g2: '#5d5664', nogi: '#4a4451'}};

export const ODMIANY = {
  lysina: [['G', 1.10, 1.96, 0, 1.20, 1.86, 0, .034], ['G', 1.20, 1.86, 0, 1.44, 1.60, 0, .03], ['G', 1.45, 1.59, 0, 1.49, 1.53, 0, .045]],
  gwiazdka: [['G', 1.125, 1.955, 0, 1.15, 1.925, 0, .034]], strzalka: [['G', 1.12, 1.95, 0, 1.36, 1.69, 0, .017]],
  skarpety: [['N', -.61, .34, .15, -.60, 0, .15, .135], ['N', .5, .28, .15, .47, 0, .15, .135]], skarpetka: [['N', -.68, .20, .15, -.60, 0, .15, .13, -1]],
  srokacz: [['T', .30, 1.62, 0, .16, 1.02, .22, .16, 1], ['T', .34, 1.6, 0, .30, 1.2, -.28, .15, -1], ['T', -.28, 1.55, 0, -.36, .86, .3, .13], ['T', -.40, .84, 0, .1, .8, 0, .16], ['T', -.92, 1.3, .1, -.84, 1.05, .16, .13, 1], ['T', .70, 1.0, 0, .62, .8, 0, .15],
    ['N', -.70, .52, .15, -.60, 0, .15, .135], ['N', .42, .5, .15, .47, 0, .15, .125], ['G', 1.12, 1.96, 0, 1.40, 1.64, 0, .042], ['G', 1.42, 1.6, 0, 1.49, 1.5, 0, .07]]};




export const CHODY = [
  {n: 'stoj', f: [0, .25, .5, .75], d: .92, u: .02, zg: .1, y: 0, r: 0, k: 0, kr: 0},
  {n: 'step', f: [0, .25, .5, .75], d: .62, u: .1, zg: .42, y: .011, r: .006, k: .075, kr: .03, faY: .2},
  {n: 'klus', f: [0, .5, .5, 1], d: .41, u: .2, zg: .78, y: .042, r: 0, k: .025, kr: .012, faY: .46},
  {n: 'galop', f: [0, .32, .3, .58], d: .3, u: .27, zg: .92, y: .075, r: .17, k: .25, kr: .02, jeden: 1},
  {n: 'cwal', f: [0, .37, .12, .49], d: .25, u: .33, zg: 1, y: .07, r: .16, k: .25, kr: .015, jeden: 1}];
const NAZWY = {stoj: 0, idle: 0, stand: 0, step: 1, walk: 1, klus: 2, trot: 2, galop: 3, canter: 3, cwal: 4, gallop: 4, jump: 3, graze: 0, stumble: 1};

export const kroki = (chod, v, H = 1) => { v = abs(v); return [0, .45 + .3 * v, .95 + .13 * v, 1.15 + .075 * v, 1.3 + .075 * v][chod] / H ** .8; };
const klucze = (u, K) => { let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; const [a, p] = K[i], [b, q] = K[i + 1]; return mix(p, q, gl((u - a) / (b - a))); };

/**
 * createHorse({rasa: 'duzy'|'kuc'|'szetland', masc: nazwa | {s,b,n,g,g2,nogi}, odmiany: ['lysina','skarpety',...], grzywa: {s, k}, grzywaDl, grzywkaDl, czaprak, lamowka, skora, oglowie, naczolek, siodlo: bool, detal: .4-1 (ponizej .6 = wersja daleka), przezr})
 * uklad: x przod, y gora, z prawo; ziemia y = 0.
 */
export function createHorse(o = {}) {
  const rasa = o.rasa || 'duzy', R = {...RASY[rasa], ...(o.budowa || {})}, H = R.sk, m = typeof o.masc === 'object' ? {...MASCI.kasztan, ...o.masc} : {...MASCI[o.masc || {duzy: 'kasztan', kuc: 'siwy', szetland: 'srokaty'}[rasa]]};
  if (o.grzywa) { m.g = o.grzywa.s || m.g; m.g2 = o.grzywa.k || o.grzywa.s || m.g2; }
  const czap = o.czaprak || '#2f4a78', lam = o.lamowka || '#f0e2c4', skora = o.skora || '#5b3222', skoraJ = ton(skora, 1.45), ogl = typeof o.oglowie === 'string' ? o.oglowie : '#43251c', met = '#c9c2b4', jestS = o.siodlo !== false, jestO = o.oglowie !== false;
  const D = (o.detal || 1) * (R.obie ? .77 : .85), seg = n => max(5, Math.round(n * D)), se4 = n => max(8, Math.round(n * D / 4) * 4), los = losy(o.ziarno || 11), {nl, gr, ns, nd, gh, gn} = R, h = gh, gs = R.gs || 1, zd = R.zd || 1, kpk = R.kp || 1, gk = R.kop || gn, uz = R.usz || 1, sx = R.dx || 1, py = R.pysk || 1, ok0 = R.oko || 1, gu = 1 + (gn - 1) * .55;

  const dy = .94 * (nl - 1), B = (x, y, z = 0) => [x * sx, y + dy, z * gr], N = (x, y, z = 0) => [.5 * sx + (x - .5) * nd, 1.3 + dy + (y - 1.3) * nd, z * ns], po = N(1.02, 1.9), pl = R.pl || 1, G = (x, y, z = 0) => { const u = (x - 1.12) * .72 - (y - 1.85) * .69, w = u > 0 ? u * (pl - 1) : 0; return G1(x + w * .72, y - w * .69, z); }, gsz = R.gsz || 1, G1 = (x, y, z) => [po[0] + (x - 1.02) * gh, po[1] + (y - 1.9) * gh, z * gh * gsz], cof = y => -.18 + .02 * prz(.62, .97, y), P = (x, y, z = 0) => [(x < 0 ? x + cof(y) : x) * sx, y * nl, z * mix(1, gr, .7)];
  const M = new Model(), K = M.K, STR = [['L', -1], ['P', 1]], NOGI = [['0', -1, 1], ['1', -1, 0], ['2', 1, 1], ['3', 1, 0]];


  M.kosc('tulow', null, B(-.02, 1.2)).kosc('zad', 'tulow', B(-.28, 1.3)).kosc('klatka', 'tulow', B(.16, 1.28)).kosc('szyja1', 'klatka', N(.48, 1.3)).kosc('szyja2', 'szyja1', N(.7, 1.53)).kosc('szyja3', 'szyja2', N(.87, 1.73)).kosc('glowa', 'szyja3', N(1.0, 1.9)).kosc('szczeka', 'glowa', G(1.11, 1.735));
  for (const [n, s] of STR) M.kosc('ucho' + n, 'glowa', G(1.035, 1.965, s * .06)).kosc('pow' + n, 'glowa', G(1.166, 1.823, s * .095)).kosc('zr' + n, 'glowa', G(1.166, 1.823, s * .095)).kosc('br' + n, 'glowa', G(1.21, 1.87, s * .08));
  for (const [i, s, t] of NOGI) t ? M.kosc('a' + i, 'zad', B(-.6, 1.27, s * .14)).kosc('b' + i, 'a' + i, P(-.34, .97, s * .175)).kosc('c' + i, 'b' + i, P(-.69, .575, s * .15)).kosc('d' + i, 'c' + i, P(-.665, .19, s * .148)).kosc('e' + i, 'd' + i, P(-.615, .075, s * .148))
    : M.kosc('a' + i, 'klatka', B(.44, 1.36, s * .13)).kosc('b' + i, 'a' + i, P(.4, .94, s * .16)).kosc('c' + i, 'b' + i, P(.425, .5, s * .152)).kosc('d' + i, 'c' + i, P(.41, .185, s * .148)).kosc('e' + i, 'd' + i, P(.465, .075, s * .148));


  const g3 = r => [r[0], r[1] * (1 + (gr - 1) * .8), r[2] * gr];
  const TUL = [

    el(B(.13, 1.165 - (gr - 1) * .12), g3([.45, .335, .28]), 'tulow', {k: .1}), el(B(-.3, 1.228), g3([.38, .287, .25]), [['tulow', .6], ['zad', .4]], {k: .15}), el(B(.35, 1.19), g3([.31, .345 * mix(1, kpk, .4), .25 * mix(1, kpk, .5)]), 'klatka', {k: .1}), ...para(s => el(B(-.36, 1.28, s * .178), g3([.21, .2, .105]), [['tulow', .5], ['zad', .5]], {k: .14})), kap(B(.43, 1.51), B(.12, 1.45), .065, .06, [['klatka', .6], ['tulow', .4]], {k: .16, sz: .8}), kap(B(.12, 1.43), B(-.4, 1.435), .06, .08, 'tulow', {k: .14, sz: 1.3}),
    ...para(s => el(B(-.63, 1.31, s * .132 * zd), g3([.35 * zd, .25 * zd, .24 * zd]), 'zad', {k: .03})), dol(kap(B(-1.06, 1.4), B(-.93, .9), .05, .11, 'zad', {k: .05})), kap(B(-.38, 1.43), B(-.62, 1.468), .1, .115, 'zad', {k: .16, sz: 1.5}), kap(B(-.64, 1.46), B(-.82, 1.33), .11, .1, 'zad', {k: .14, sz: 1.4}), el(B(.55, 1.12), g3([.17 * kpk, .235 * kpk, .185 * kpk]), 'klatka', {k: .14}), ...para(s => el(B(.615, 1.06, s * .118 * kpk), [.125 * kpk, .165 * kpk, .108 * kpk], 'klatka', {k: .025})),
    ...para(s => { const [a, b] = s < 0 ? ['a1', 'a0'] : ['a3', 'a2']; return [
      kap(B(.4, 1.42, s * .11), B(.59, 1.12, s * .185), .09, .12 * gu, [[a, .55], ['klatka', .45]], {k: .08}), kap(B(.56, 1.08, s * .17), P(.4, .97, s * .165), .105 * gu, .105 * gu, a, {k: .07}), kap(B(.4, 1.2, s * .205), P(.36, 1.0, s * .17), .085 * gu, .09 * gu, a, {k: .09}),
      kap(B(-.62, 1.27, s * .172), P(-.4, .92, s * .172), .215 * zd, .15 * gu, [[b, .75], ['zad', .25]], {k: .07, sz: .8}), kap(B(-.83, 1.2, s * .155), P(-.65, .86, s * .158), .145 * zd, .09 * gu, [[b, .65], ['zad', .35]], {k: .12})]; })];
  const SZY = [kap(N(.49, 1.28), N(.8, 1.6), .24 * mix(1, gs, .8), .15 * gs, 'szyja1', {k: .12, sz: .62}), kap(N(.54, 1.2), N(.76, 1.46), .2, .13, 'szyja1', {k: .12, sz: .62}), kap(N(.68, 1.47), N(.86, 1.67), .168 * gs, .126 * gs, 'szyja2', {k: .1, sz: .62}), kap(N(.86, 1.67), N(1.0, 1.86), .126 * gs, .102 * mix(1, gs, .7), 'szyja3', {k: .09, sz: .68}),
    kap(N(.34, 1.48), N(.6, 1.755 + (gs - 1) * .16), .075, .055, [['klatka', .4], ['szyja1', .6]], {k: .12}), kap(N(.6, 1.755 + (gs - 1) * .16), N(.88, 1.97 + (gs - 1) * .08), .055, .04, [['szyja2', .5], ['szyja3', .5]], {k: .1})];
  const GLO = [el(G(1.075, 1.865), [.128 * h, .115 * h, .1 * h], 'glowa', {k: .07}),
    ...para(s => [el(G(1.1, 1.742, s * .052), [.15 * h, .16 * h, .07 * h], [['glowa', .8], ['szczeka', .2]], {k: .03}), el(G(1.135, 1.87, s * .072), [.055 * h, .035 * h, .038 * h], 'glowa', {k: .05, kat: -.6}), kap(G(1.2, 1.755, s * .055), G(1.34, 1.62, s * .045), .022 * h, .014 * h, 'glowa', {k: .05}), el(G(1.45, 1.558, s * .05), [.056 * h * py, .05 * h * py, .038 * h * py], 'glowa', {k: .025})]),
    kap(G(1.1, 1.865), G(1.37, 1.6), .088 * h, .062 * h, 'glowa', {k: .07, sz: .82}), el(G(1.422, 1.54), [.1 * h * py, .082 * h * py, .078 * h * py], 'glowa', {k: .05, kat: -.7}), kap(G(1.16, 1.86), G(1.35, 1.67), .05 * h, .045 * h, 'glowa', {k: .05, sz: .8}), kap(G(1.12, 1.705), G(1.34, 1.515), .058 * h, .04 * h, 'szczeka', {k: .06, sz: .8}), el(G(1.4, 1.475), [.07 * h * py, .052 * h * py, .056 * h * py], 'szczeka', {k: .025, kat: -.5}),
    ...para(s => dol(el(G(1.168, 1.822, s * .112), [.05 * h, .036 * h, .03 * h], 'glowa', {k: .04, kat: -.5}))), ...para(s => dol(el(G(1.478, 1.556, s * .075), [.02 * h, .014 * h, .018 * h], 'glowa', {k: .02, kat: .9})))];
  const NOG = NOGI.map(([i, s, t]) => { const a = 'a' + i, b = 'b' + i, c = 'c' + i, d = 'd' + i, q = gn, f = 1.05; return t ? [
    kap(B(-.6, 1.27, s * .15), P(-.37, .96, s * .178), .17, .14 * gu, a, {k: .1, sz: .8}), kap(B(-.82, 1.15, s * .16), P(-.655, .79, s * .158), .14 * zd, .072 * gu, [[a, .55], [b, .45]], {k: .12}), kap(P(-.4, .93, s * .172), P(-.655, .64, s * .152), .165 * gu, .066 * q, b, {k: .07, sz: .85}), el(P(-.335, .86, s * .172), [.12 * gu, .15 * gu, .095 * gu], b, {k: .08, kat: -.5}), kap(P(-.44, .8, s * .165), P(-.625, .63, s * .152), .1 * gu, .05 * q, b, {k: .07, sz: .85}), kap(P(-.56, .9, s * .16), P(-.735, .655, s * .15), .045, .023 * q, b, {k: .06}), el(P(-.683, .572, s * .15), [.062 * q, .08 * q, .052 * q], [[b, .5], [c, .5]], {k: .035, kat: .25}), kap(P(-.766, .666, s * .15), P(-.722, .56, s * .15), .03 * q, .034 * q, c, {k: .03}),
    kap(P(-.688, .54, s * .15), P(-.667, .2, s * .148), .051 * q, .047 * q, c, {k: .04}), kap(P(-.722, .53, s * .15), P(-.694, .22, s * .148), .026 * q, .025 * q, c, {k: .03}), el(P(-.672, .188, s * .148), [.054 * q * f, .05 * q * f, .053 * q * f], [[c, .5], [d, .5]], {k: .04}), kap(P(-.665, .175, s * .148), P(-.622, .09, s * .148), .038 * q, .048 * q * f, d, {k: .035})]
    : [kap(B(.5, 1.1, s * .165), P(.41, .95, s * .165), .095 * gu, .105 * gu, a, {k: .08}), kap(P(.41, .98, s * .163), P(.423, .55, s * .153), .112 * gu, .05 * q, b, {k: .06, sz: .9}), el(P(.43, .5, s * .152), [.063 * q, .074 * q, .064 * q], [[b, .5], [c, .5]], {k: .04}), kap(P(.42, .47, s * .152), P(.412, .2, s * .148), .043 * q, .041 * q, c, {k: .03}), kap(P(.392, .46, s * .152), P(.384, .215, s * .148), .021 * q, .021 * q, c, {k: .03}),
      el(P(.404, .185, s * .148), [.053 * q * f, .05 * q * f, .053 * q * f], [[c, .5], [d, .5]], {k: .04}), kap(P(.41, .17, s * .148), P(.455, .09, s * .148), .037 * q, .047 * q * f, d, {k: .035})]; });
  const Ftul = pole([...TUL, ...SZY]), Fglo = pole(GLO), Fsz = pole([...SZY, ...GLO]), Fnog = NOG.map(pole), Fcal = pole([...TUL, ...SZY, ...NOG.flat()]);


  const nogiK = m.nogi ? kolor(m.nogi) : null, gora = 1.45 + dy;
  const skK = (x, y, z, n) => {
    let k = mieszK(m.s, m.b, prz(.35, -.5, n[1]) * prz(.5 * nl, .8 * nl, y) * .95); k = k.map(v => v * (1 + .1 * prz(.3, .95, n[1]) * prz(gora - .3, gora, y)));
    const pach = exp(-((x + .3 * sx) ** 2 + (y - 1.0 * nl) ** 2) / .018) + exp(-((x - .3 * sx) ** 2 + (y - .92 * nl) ** 2) / .012); k = k.map(v => v * (1 - .12 * min(1, pach) * prz(.6, .1, abs(n[1])))); const ps = exp(-((x + .84 * sx) ** 2 + (y - 1.4 - dy) ** 2) / .02 - (abs(z) - .2) ** 2 / .012) * .2 - exp(-(z * z) / .003) * prz(-.8, -.95, x / sx) * .3; k = k.map(v => v * (1 + ps)); return nogiK ? mieszK(k, nogiK, prz(.72 * nl, .4 * nl, y)) : k; };
  const glK = (x, y, z, n) => { const g = G(1.1, 1.86), u = ((x - g[0]) - (y - g[1])) * .7 / gh; return mieszK(mieszK(m.s, m.b, prz(.2, -.8, n[1]) * .5), m.n, prz(.33 * pl, .43 * pl, u) * .85); };
  const tylX = -.65 - (promien(Ftul, B(-.65, 1.29), [-1, 0, 0]) - .004) / sx; M.loft(Ftul, {srodki: [B(tylX, 1.29), B(tylX + .025, 1.285), B(tylX + .085, 1.27), B(-.82, 1.25), B(-.66, 1.23), B(-.48, 1.215), B(-.29, 1.215), B(-.13, 1.19), B(.03, 1.17), B(.17, 1.17), B(.3, 1.175), B(.4, 1.18), B(.455, 1.19), B(.5, 1.212), B(.54, 1.245), N(.585, 1.29), N(.64, 1.36), N(.715, 1.46), N(.795, 1.565), N(.86, 1.66), N(.92, 1.755), N(.975, 1.85)], osie: {11: [1, 0, 0], 12: [.98, .18, 0], 13: [.93, .37, 0], 14: [.83, .56, 0], 15: [.72, .69, 0], 16: [.65, .76, 0]}, gora: Object.fromEntries([[12, 3], [13, 5], [14, 8], [15, 12], [16, 22], [17, 36]].map(([i, a]) => [i, [-sin(a / 57.3), cos(a / 57.3), 0]])), n: se4(24), eN: .1, FN: Fcal, kol: skK, maska: 1, tau: .055});
  M.loft(Fglo, {srodki: [G(1.01, 1.865), G(1.045, 1.845), G(1.09, 1.812), G(1.135, 1.775), G(1.18, 1.735), G(1.225, 1.69), G(1.27, 1.645), G(1.315, 1.6), G(1.36, 1.558), G(1.4, 1.535), G(1.435, 1.518), G(1.458, 1.505), G(1.472, 1.497)], n: se4(18), FN: Fsz, kol: glK, maska: 1, tau: .03});
  const SRN = [[[.42, 1.08, .165], [.415, 1.0, .164], [.415, .9, .161], [.418, .78, .157], [.422, .66, .154], [.426, .57, .152], [.427, .52, .152], [.425, .47, .152], [.416, .41, .151], [.409, .32, .149], [.404, .245, .148], [.404, .205, .148], [.41, .17, .148], [.432, .13, .148], [.455, .092, .148]],
    [[-.4, 1.08, .178], [-.415, .99, .178], [-.465, .9, .168], [-.54, .8, .16], [-.605, .71, .155], [-.655, .64, .152], [-.687, .59, .15], [-.694, .54, .15], [-.692, .47, .15], [-.684, .37, .149], [-.675, .27, .148], [-.67, .215, .148], [-.666, .178, .148], [-.643, .13, .148], [-.622, .092, .148]]];
  NOGI.forEach(([i, s, t], q) => {
    M.loft(Fnog[q], {srodki: SRN[t].map(c => P(c[0], c[1], s * c[2])), n: seg(9), FN: Fcal, kol: skK, maska: 1, tau: .02, zam: [0, 1], dalej: .3});
    const x0 = P(t ? -.615 : .465, 0)[0], kz = P(0, 0, s * .148)[2], hx = 1.0 * gk, kk = m.kopyta || '#57443c';
    M.rura([[x0 - .004, .085 * nl, .061, .064, mieszK(kk, '#cbb79c', .3)], [x0 + .018, .01, .077, .088, kk], [x0 + .02, .004, .08, .091, '#b8b3b4'], [x0 + .02, 0, .074, .085, '#d2ccc8'], [x0 + .012, 0, .05, .058, '#8d8688'], [x0 + .008, .006, .046, .053, '#2c2124']].map(([x, y, a, b, k]) => ({p: [x, y, kz], a: a * hx, b: b * hx, k, w: 'e' + i, os: [0, -1, 0]})), seg(7), {zam: [0, 1]});
    if (R.szczotki) {
      const L = R.szczotki, pk = kolor(m.piora || mieszK(m.nogi || m.s, '#e9dcc6', .45)), ny = D < .6 ? 6 : 8, yg = .3 * nl, cx = P(t ? -.672 : .404, .2)[0], RS = [0, 1, 2].map(r => Array.from({length: ny}, (_, j) => { const f = j / ny * TAU, tyl = .5 - .5 * cos(f), rr = [.05, .082 + .016 * tyl, .094 + .024 * tyl][r] * mix(1, gk, .5), y = [yg + .07 * L, .165 * nl + .02, max(.022, .062 - .02 * L - .02 * tyl)][r], ox = [cx, mix(cx, x0, .45) - .02 * tyl, x0 - .02 - .035 * tyl][r]; return [ox + cos(f) * rr, y, kz + sin(f) * rr]; }));
      M.spodnica(RS, {pasm: D < .6 ? 8 : 15, os: p => [mix(cx, x0, .5), 0, kz], kol: (r, j) => mieszK(pk, r ? '#ffffff' : m.nogi || m.s, r ? .1 : m.piora ? .12 : .5), W: r => r < 1 ? 'c' + i : r < 2 ? [['c' + i, .35], ['d' + i, .65]] : [['d' + i, .5], ['e' + i, .5]]});
}
  });

  const grad = (F, p) => { const q = .006, e = F(...p), n = [F(p[0] + q, p[1], p[2]) - e, F(p[0], p[1] + q, p[2]) - e, F(p[0], p[1], p[2] + q) - e], w = hypot(...n) || 1; return n.map(v => v / w); };
  const wypchnij = (F, p, off, ile = 3) => { for (let k = 0; k < ile; k++) { const e = F(...p); if (e >= off) break; const n = grad(F, p); p = p.map((v, j) => v + n[j] * (off - e)); } return p; };
  const przyklej = (F, p, off) => { for (let k = 0; k < 6; k++) { const e = F(...p), n = grad(F, p); p = p.map((v, j) => v + n[j] * (off - e)); } return p; };


  for (const [n, s] of STR) {
    const u = 'ucho' + n, g0 = G(1.03, 1.95, s * .058), v = (a, b, c) => [g0[0] + a * h * uz, g0[1] + b * h * uz, g0[2] + s * c * h * uz], wn = k => f => sin(f) < -.4 ? ton(m.n, k) : m.s;
    M.rura([{p: v(0, -.01, 0), a: .03 * h, b: .032 * h, k: m.s, w: 'glowa', m: 1}, {p: v(-.002, .035, .012), a: .034 * h, b: .028 * h, k: wn(.7), w: u, m: 1}, {p: v(.002, .085, .02), a: .031 * h, b: .02 * h, k: wn(.6), w: u, m: 1}, {p: v(.014, .13, .014), a: .017 * h, b: .012 * h, k: m.s, w: u, m: 1}, {p: v(.026, .162, .004), a: .003, b: .003, k: ton(m.g, .9), w: u}], 7, {zam: [0, 0]});

    const oc = G(1.166, 1.823, s * .095), ob = [s * .1, s * .1, -.5], od = (a, b, c) => { const q = new T.Vector3(a * h, b * h, s * c * h).applyEuler(new T.Euler(...ob)); return [oc[0] + q.x, oc[1] + q.y, oc[2] + q.z]; }, ca = cos(-.5), sa = sin(-.5);
    M.tusz = false; const kop = (r, k, w, nx, ny, f1, od0 = 0, do0 = TAU) => { const R0 = [], z = new T.Euler(...ob); for (let j = 0; j <= ny; j++) { R0.push(M.p.length / 3); for (let i = 0; i <= nx; i++) { const f = f1 * j / ny, a2 = mix(od0, do0, i / nx), u = [sin(f) * cos(a2), sin(f) * sin(a2), cos(f)], q = new T.Vector3(u[0] * r[0] * h, u[1] * r[1] * h, s * u[2] * r[2] * h).applyEuler(z), nn = new T.Vector3(u[0] / r[0], u[1] / r[1], s * u[2] / r[2]).normalize().applyEuler(z); M.pkt(oc[0] + q.x, oc[1] + q.y, oc[2] + q.z, [nn.x, nn.y, nn.z], k(u[0], u[1]), w); } } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a2 = R0[j] + i, c2 = R0[j + 1] + i; s > 0 ? (M.tr(a2, c2, c2 + 1), j && M.tr(a2, c2 + 1, a2 + 1)) : (M.tr(a2, c2 + 1, c2), j && M.tr(a2, a2 + 1, c2 + 1)); } };
    const e0 = ok0; kop([.05 * e0, .05 * e0, .026], (x, y) => hypot(x, y) > .96 ? '#1f1419' : y > .6 ? '#6a5048' : '#b7a69c', 'glowa', 12, 4, PI * .5);
    kop([.0485 * e0, .0495 * e0, .0305], (x, y) => { const q = hypot(x, y); return q > .9 || q < .62 ? '#1b1016' : y < 0 ? '#7a4224' : '#3a1e16'; }, 'zr' + n, 10, 3, PI * .4);
    M.kula(od(.014 * e0, .018 * e0, .028), [.0135 * h, .014 * h, .006 * h], '#fffdf5', 'zr' + n, {nx: 6, ny: 3, obr: ob});
    M.kula(oc, [.0545 * h * e0, .0535 * h * e0, .0345 * h], (a, b) => b < .5 ? '#241519' : ton(m.s, .88), 'pow' + n, {nx: 12, ny: 3, f1: PI * .33, obr: [ob[0] - s * .05, ob[1], ob[2] + .1]});
    if (R.brwi) { const Q = [-1, -.35, .35, 1].map((u, i) => { const a = (-.052 - .012 * u) * e0, b = [.045, .07, .09, .1][i] * e0 + .018; return przyklej(Fglo, G(1.166 + a * .72 + b * .69, 1.823 - a * .69 + b * .72, s * .1), .01 * h); }); M.tusz = true; M.pukiel(Q, {szer: u => .03 * h * R.brwi * [.45, 1, .85, .1][Math.round(u * 3)], gr: u => .013 * h * [.8, 1, 1, .2][Math.round(u * 3)], k0: ton(m.s, .7), k1: ton(m.s, .6), W: () => 'br' + n, n: 5}); M.tusz = false; }
    const kr = (L, z, g, k, off) => M.kreska(Fglo, L.map((p, i) => G(p[0], p[1], s * (p[2] ?? z))), g, k, {W: 'glowa', off});
    kr([[-.052, -.01], [-.03, -.036], [0, -.045], [.03, -.036], [.053, -.012]].map(([a, b]) => [1.166 + a * ca - b * sa, 1.823 + a * sa + b * ca]), .1, u => .011 * h * (1 - abs(u - .5)), ton(m.s, .5));
    { const c0 = przyklej(Fglo, G(1.455, 1.572, s * .09), -.008); M.kula(c0, [.03 * h * py, .019 * h * py, .012 * h], '#241720', 'glowa', {nx: 8, ny: 5, obr: [s * -.1, s * .75, -.95]}); } kr([[1.465, 1.487, .012], [1.43, 1.493, .05], [1.395, 1.51, .066], [1.362, 1.535, .068], [1.345, 1.558, .064]], 0, u => .009 * h * (1 - u * .5), ton(m.n, .42)); kr([[1.015, 1.76], [1.05, 1.68], [1.115, 1.645], [1.19, 1.66]], .085, u => .008 * h * sin(PI * u), ton(m.s, .55)); M.tusz = true;
  }


  const Fgr = pole([...TUL, ...SZY, ...GLO]), DLG = o.grzywaDl || R.grzywa, NG = 5, GRK = [], srG = [N(1.05, 1.94), N(.97, 1.84), N(.92, 1.755), N(.86, 1.66), N(.795, 1.565), N(.725, 1.475), N(.655, 1.39), N(.585, 1.305), N(.505, 1.235)], glS = o.strona || 1, strony = [glS, -glS], kSzy = t => t < .28 ? 'szyja3' : t < .62 ? 'szyja2' : 'szyja1';
  const grzbiet = t => { const u = t * (srG.length - 1), i = min(srG.length - 2, u | 0), f = u - i, a = srG[i], b = srG[i + 1], c = [mix(a[0], b[0], f), mix(a[1], b[1], f), 0], l = hypot(b[0] - a[0], b[1] - a[1]); let g = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, 0]; if (g[1] < 0) g = g.map(v => -v); const r = promien(Fgr, c, g); return {p: [c[0] + g[0] * r, c[1] + g[1] * r, 0], g}; };

  const spad = (p, d, dl, ile, F, off, wiatr) => { const Q = [p]; for (let i = 0; i < ile; i++) { d = [d[0] * .5 - .1 * wiatr, d[1] * .5 - .62, d[2] * .55]; const l = hypot(...d); d = d.map(v => v / l); p = p.map((v, j) => v + d[j] * dl / ile); p = !R.obie || i < 1 ? przyklej(F, p, off) : wypchnij(F, p, off); Q.push(p); } return Q; };
  for (const st of strony) for (let i = 0; i < NG; i++) { const t = (i + .5) / NG * .96, {p} = grzbiet(t), n = `gr${st > 0 ? 'P' : 'L'}${i}`; M.kosc(n + 'a', kSzy(t), [p[0], p[1], st * .02]).kosc(n + 'b', n + 'a', [p[0] - .03, p[1] - DLG * .42, st * (.1 * ns + .02)]); GRK.push({a: K[n + 'a'], b: K[n + 'b'], t, s: st, r: kSzy(t), z: new Spr(70 - i * 3, 7.5), x: new Spr(60, 7), z2: new Spr(42, 5), x2: new Spr(38, 4.6)}); }
  const kep = D < .6 ? Math.ceil(R.kepek * .55) : R.kepek;
  const W2 = (s0, n) => u => u < .1 ? s0 : u < .3 ? [[s0, .85], [n + 'a', .15]] : u < .55 ? [[s0, .45], [n + 'a', .55]] : u < .7 ? [[n + 'a', .4], [n + 'b', .6]] : n + 'b', IL = (T2, u) => { const q = kl(u, 0, 1) * (T2.length - 1), i = min(T2.length - 2, q | 0); return mix(T2[i], T2[i + 1], q - i); };
  for (const st of strony) {

    const NP = 9, WR = [0, .3, .62], st0 = []; for (let i = 0; i < NP; i++) { const t = R.obie ? i / (NP - 1) * .97 : .1 + i / (NP - 1) * .8, {p, g} = grzbiet(t), n = `gr${st > 0 ? 'P' : 'L'}${min(NG - 1, t / .96 * NG | 0)}`, L = DLG * .74 * (R.obie ? 1 - .55 * prz(.4, .95, t) : 1), Q = spad([p[0] - g[0] * .02, p[1] - g[1] * .02, -st * .01], [g[0] * .2, g[1] * .15, st * 1.6], L, 5, Fgr, .008, 0), s0 = kSzy(t); st0.push([0, 2, 3, 4].map(j => M.pkt(...Q[j], j ? grad(Fgr, Q[j]) : [0, 1, 0], ton(m.g, .95 - .03 * j), j ? [[s0, [0, .92, .65, .4][j]], [n + 'a', [0, .08, .35, .6][j]]] : s0))); }
    for (let i = 0; i < NP - 1; i++) for (let j = 0; j < 3; j++) { const [a, b, c, d] = [st0[i][j], st0[i][j + 1], st0[i + 1][j], st0[i + 1][j + 1]]; M.tusz = false; st > 0 ? (M.tr(a, b, c), M.tr(b, d, c)) : (M.tr(a, c, b), M.tr(b, c, d)); M.tusz = true; }
    const gl2 = st === glS, ks = R.obie ? 3 : 0, kw = D < .6 ? (R.obie || gl2 ? 5 : 3) : R.obie ? 7 : gl2 ? 10 : 7;
    const kos = (i, ile, wst) => {
      const t = wst ? (R.obie ? 0 : -.05) + (i + .2 + los() * .45) / ile * (R.obie ? .84 : .9) : (i + .3 + los() * .3) / ile * .98, {p, g} = grzbiet(t), n = `gr${st > 0 ? 'P' : 'L'}${min(NG - 1, t / .96 * NG | 0)}`, L = DLG * (R.obie ? 1 - .72 * prz(.35, .8, t) : 1) * (wst ? .85 + los() * .55 : .62 + los() * .25) * (.74 + .4 * sin(PI * (t * .8 + .12))), j = los(), zag = (los() - .3) * .2, bc = [.94, 1.12, 1.03][i % 3] + los() * .08;
      const Q = spad([p[0] - g[0] * (wst ? -.004 : .015), p[1] - g[1] * (wst ? -.004 : .015), -st * .012], [g[0] * .4 + .05, g[1] * (wst ? .55 : .3), st * 1.2], L, wst ? 4 : 4, Fgr, wst ? .013 + .009 * (i % 2) + (R.obie ? .025 * prz(.4, .8, t) : 0) : .008, j - .5).map((q, k) => { const v = [q[0] + zag * (k < 2 ? .25 * k : sin(k * 1.1)), q[1], q[2]]; return !k ? q : R.obie && k > 2 ? v : przyklej(Fgr, v, (wst ? .013 + .009 * (i % 2) : .008) + .004 * k); });
      if (wst) M.wstega(Q, {szer: u => (R.obie ? .2 : (gl2 ? .155 : .21) * mix(.62, 1, prz(.02, .2, t))) * (R.obie ? 1.2 - .75 * prz(.35, .75, t) : 1) * (.8 + .4 * j) * [R.obie ? .55 : .3, .85, 1.1, 1.05, .9][Math.round(u * 4)], k0: ton(m.g, bc), k1: ton(m.g2, bc), kr: 1.3, W: W2(kSzy(t), n), bok: R.obie ? [.85, -.4, 0] : [.8, mix(-.25, .75, prz(.02, .2, t)), 0], N: (u, q) => grad(Fgr, q), pasm: 4 + (i % 2)});
      else { const sz = .075; M.tusz = false; M.pukiel(Q, {szer: u => sz * IL([.85, 1.25, 1.2, .8, .04], u), gr: u => .012 * IL([.7, 1.1, 1.2, .9, .08], u), k0: ton(m.g, .82 * bc), k1: ton(mieszK(m.g, m.g2, .5), .85 * bc), kr: 1.6, W: W2(kSzy(t), n), n: 4, plasko: u => R.obie ? [.85, -.4, 0] : [1, .95 - 1.1 * u, 0]}); M.tusz = true; } };
    for (let i = 0; i < ks; i++) kos(i, ks, 0); for (let i = 0; i < kw; i++) kos(i, kw, 1);
  }
  if (!R.obie) for (const [x, y, z, L] of [[1.02, 1.7, .03, .3], [.98, 1.655, -.035, .26]]) { const P0 = przyklej(Fsz, N(x, y, z), .004), Q = [0, .33, .67, 1].map(u => wypchnij(Fsz, [P0[0] + .05 * sin(PI * u * .8), P0[1] - L * u, P0[2] + z * u], .012 + .03 * u)); M.wstega(Q, {szer: u => .12 * (1 - .3 * u), k0: ton(m.g, .9), k1: m.g2, W: () => 'szyja3', bok: [.5, 0, 1], N: [1, 0, z * 9], pasm: 3}); }
  M.kosc('grzA', 'glowa', G(1.055, 1.985)).kosc('grzB', 'grzA', G(1.14, 1.93)); const DLK = o.grzywkaDl || R.grzywka;
  for (const [z, d, dz] of R.obie ? [[-.02, .95, -.08], [.03, .72, .1], [-.05, .62, -.35], [.055, .9, .4], [-.08, 1, -.85], [.085, 1.05, .85], [.005, .55, .02]] : [[-.03, .85, -.3], [.03, .9, .34]]) {
    let p = G(1.03, 1.975, R.obie ? z * .5 : z), q = R.obie ? [.9, .35, dz * .4] : [.85, .5, dz]; const Q = [p], I = u => Math.round(u * 4); for (let i = 0; i < 4; i++) { const l = hypot(...q); p = wypchnij(Fglo, p.map((v, j) => v + q[j] / l * DLK * d / 4), .016); Q.push(p); q = R.obie ? [q[0] * .42 + .2, q[1] * .3 - .75, q[2] * .4] : [q[0] * .7 + .25, q[1] * .4 - .62, q[2] * .8]; }
    for (const w of [0, 1]) { const X = Q.map(q => wypchnij(Fglo, [q[0] + .01, q[1] + .006, q[2] * (w ? .55 : 1.12)], (R.obie ? .028 : .03) + .012 * w)); if (w || !R.obie || abs(z) > .05) M.wstega(X, {szer: u => (R.obie ? .075 : .1) * [.8, 1.1, 1.05, .9, R.obie ? .5 : .95][I(u)], k0: ton(m.g, w ? 1.05 : .85), k1: ton(m.g2, w ? 1.1 : .9), kr: 1.2, W: u => u < .1 ? 'glowa' : u < .5 ? 'grzA' : 'grzB', bok: [-.2, .1, 1], N: (u, q) => grad(Fglo, q), pasm: 4}); }
    M.pukiel(Q, {szer: u => (R.obie ? .05 : .045) * [.9, 1.25, 1.1, .75, .05][I(u)], gr: u => .02 * [1.2, 1.3, 1, .7, .1][I(u)], k0: m.g, k1: m.g2, kr: 1.4, W: u => u < .1 ? 'glowa' : u < .5 ? 'grzA' : 'grzB', n: 5});
  }
  const og = [[-.88, 1.455], [-.98, 1.405], [-1.06, 1.27], [-1.105, 1.06], [-1.115, .83], [-1.12, .6], [-1.14, .37]].map(([x, y]) => [x * sx - .05 * (zd - 1), mix(1.4 + dy, y + dy, R.ogon * (nl < .8 ? .74 : .9)), 0]), OG = []; og.slice(0, 5).forEach((p, i) => { M.kosc('og' + i, i ? 'og' + (i - 1) : 'zad', p); OG.push({b: K['og' + i], z: new Spr(62 - i * 9, 6.2 - i * .75), y: new Spr(55 - i * 8, 5.4 - i * .7)}); });
  const wOg = u => { const q = kl(u * 6 - .7, 0, 4), i = q | 0, f = gl(q - i); return u < .02 ? [['zad', .5], ['og0', .5]] : i >= 4 ? 'og4' : [['og' + i, 1 - f], ['og' + (i + 1), f]]; }, I6 = u => Math.round(u * 6), I5 = u => Math.round(u * 5);
  const skr = (P, d) => P.map((p, i) => [p[0], mix(P[0][1], p[1], d), p[2]]);
  M.pukiel(skr(og, .82), {szer: u => .115 * [.12, .45, .72, .82, .7, .42, .03][I6(u)], gr: u => .1 * [.12, .42, .72, .85, .78, .45, .04][I6(u)], k0: ton(m.g, .85), k1: ton(m.g, .75), W: u => wOg(u * .86), n: seg(7)});
  for (const [z, dx, d] of [[.045, .03, .8], [-.047, -.04, .92]]) M.pukiel(skr(og.slice(1), d).map((p, i) => { const w = sin(PI * (i + .6) / 6.2); return [p[0] + dx * w * 1.7, p[1], z * (w * 1.25 + .1 * i)]; }), {szer: u => .055 * [.7, 1, 1.05, .8, .5, .03][I5(u)], gr: u => .05 * [.6, 1, 1, .8, .5, .05][I5(u)], k0: ton(m.g, .95), k1: ton(mieszK(m.g, m.g2, .5), .9), kr: 1.5, W: u => wOg((u * 5 + 1) / 6 * .9), n: 5});
  const kOg = new T.CatmullRomCurve3(og.map(p => new T.Vector3(...p))), ogG = Array.from({length: 9}, (_, i) => kOg.getPoint(i / 8).toArray());
  { const ile = D < .6 ? 5 : 10; for (let i = 0; i < ile; i++) { const f = i * 2.4, cf = cos(f), sf = sin(f), d = .8 + los() * .3, j = los(), bc = [.85, 1.15, 1][i % 3];
    M.wstega(ogG.map(p => [p[0], mix(og[0][1], p[1], d), 0]).map((p, k) => { const u = k / 8, rr = (.012 + .088 * sin(PI * min(1, u * 1.15)) + .01 * u) * R.ogon * .9; return [p[0] + cf * rr + (j - .5) * .2 * u * u, p[1] + abs(cf) * .03 * u, sf * rr]; }), {szer: u => .175 * (.8 + .4 * j) * IL([.2, .6, 1.05, 1.15, 1.1, .95, .7], u), k0: ton(m.g, bc), k1: ton(m.g2, bc), kr: 1.5, W: wOg, bok: [-sf, 0, cf], N: [cf, 0, sf], pasm: 3 + i % 2}); } }


  if (D > .6 && !m.plamy && !m.jablka && !R.kudly) { const ja = mieszK(ton(m.s, 1.14), m.b, .4), ci = ton(m.s, .78), far = (P, g, k) => M.kreska(Fcal, P, u => g, k, {off: .011, maska: -1, pasm: 2});
    for (const s of [-1, 1]) { const b = L => L.map(([x, y, z = .34]) => B(x, y, s * z)); far(b([[-.38, 1.47, .1], [-.56, 1.47, .15], [-.74, 1.4, .18], [-.87, 1.27, .16]]), .11, ja); far(b([[-.44, 1.36, .26], [-.6, 1.33, .3], [-.75, 1.23, .27], [-.83, 1.1, .22]]), .09, ja);  
      far(b([[.36, 1.38, .22], [.45, 1.24, .27], [.47, 1.1, .27]]), .09, ja);  far([N(.6, 1.52, s * .14), N(.74, 1.66, s * .13), N(.88, 1.82, s * .1)], .08, ja); far([N(.6, 1.3, s * .12), N(.74, 1.42, s * .13), N(.86, 1.56, s * .1)], .08, ci); } }
  M.tusz = false; if (D > .6) { const ink = ton(mieszK(m.s, '#2a1420', .5), .5), kr = (F, L, g, u0 = .5) => M.kreska(F, L, u => g * max(.12, sin(PI * min(1, u ** (u0 < .5 ? .6 : 1.5)))), ink, {off: .005});
    kr(Fcal, [B(-.9, 1.33), B(-.95, 1.2), B(-.9, 1.05), B(-.82, .95)], .024);
    for (const s of [-1, 1]) { const b = L => L.map(([x, y, z = .34]) => B(x, y, s * z)), g = .019;
      kr(Fcal, b([[.38, 1.44, .2], [.5, 1.32, .25], [.56, 1.16], [.5, .99]]), g); kr(Fcal, b([[.33, 1.36, .24], [.42, 1.26], [.46, 1.14]]), g * .7); kr(Fcal, b([[-.24, 1.3], [-.31, 1.16], [-.29, 1.02], [-.2, .93]]), g); kr(Fcal, b([[-.19, 1.2], [-.23, 1.1], [-.22, 1.01]]), g * .7);
      kr(Fcal, b([[-.72, 1.36, .28], [-.8, 1.26, .28], [-.81, 1.14, .26]]), g * .8); kr(Fcal, [N(.62, 1.36, s * .2), N(.76, 1.5, s * .2), N(.87, 1.68, s * .16)], g * .8); kr(Fcal, [N(.7, 1.4, s * .16), N(.8, 1.52, s * .16)], g * .55);
      for (const i of [0, 1, 2]) kr(Fcal, b([[.6 + i * .035, 1.28 - i * .02, .2], [.64 + i * .03, 1.17 - i * .02, .2]]), g * .55); for (const i of [0, 1, 2]) kr(Fcal, b([[-.02 + i * .085, .9, .26], [.03 + i * .085, .86, .2]]), g * .6);
    } } M.tusz = true;
  if (R.kudly) {
    const n = 12, y0 = .9, w = x => x < -.28 ? 'zad' : x > .24 ? 'klatka' : 'tulow', osp = p => [p[0] * .6 - .03, y0, 0], RR = [[], [], []], KS = [[], [], []]; for (let i = 0; i < n; i++) { const f = i / n * TAU, c0 = B(cos(f) * .42 - .08, y0 + .06 + .1 * max(0, cos(f)), 0), d = [cos(f), 0, sin(f)], r = promien(Ftul, c0, d), P1 = c0.map((v, j) => v + d[j] * (r + .006)), g = grad(Ftul, P1), k = skK(...P1, g); [[0, 0, 0], [.02, .13, .01], [-.004, .2 + .07 * ((i * 5) % 3) / 2, -.02]].forEach(([a, y, x], r2) => { RR[r2].push([P1[0] + d[0] * a + x, P1[1] - y, P1[2] + d[2] * a]); KS[r2].push(ton(k, [1, .97, .84][r2])); }); }
    M.spodnica(RR, {pasm: 15, os: osp, kol: (r, j) => KS[r][j], W: (r, j) => w(RR[0][j][0]), maska: 1});
    if (D > .6) for (const s of [-1, 1]) for (const [x, y] of [[.62, 1.06], [-.12, .92], [-.32, .98]]) { const P0 = przyklej(Fcal, B(x, y, s * .33), .004), g = grad(Fcal, P0), k = skK(...P0, g), L = .15 + .06 * los(), Q = [P0]; for (const u of [.4, .75, 1]) Q.push(wypchnij(Fcal, [P0[0] - .05 * u, P0[1] - L * u, P0[2]], .016 + .02 * u)); M.wstega(Q, {szer: u => .13 * (1 - .5 * u), k0: k, k1: ton(k, .84), W: () => w(P0[0]), bok: [1, 0, 0], N: g, pasm: 4, maska: 1, jedna: true}); } }


  const xs = R.obie ? -.13 : -.05, ys = 1.17 + dy, c = x => [x, ys, 0], pion = n => Object.fromEntries(Array.from({length: n}, (_, i) => [i, [1, 0, 0]])), kc = PI / 2, grz = x => promien(Ftul, c(x), [0, 1, 0]) + ys, sied = [xs, grz(xs) + .052, 0], bokS = promien(Ftul, c(xs), [0, .18, .98]), S2 = {L: [xs + .1, sied[1] - .1, -bokS * .93], P: [xs + .1, sied[1] - .1, bokS * .93]};
  if (jestS) {
    M.loft(Ftul, {srodki: [-.3, -.27, -.16, 0, .14, .265, .295].map(d => c(xs + d)), osie: pion(7), n: seg(12), kat: i => { const a = [1.12, 1.2, 1.24, 1.26, 1.24, 1.18, 1.08][i]; return [kc - a, kc + a]; }, off: .013, brzeg: 1, kol: (x, y, z, n, i, f) => i === 0 || i === 6 || abs(f - kc) > 1.1 ? lam : czap, tau: .055});
    M.loft(Ftul, {srodki: [.13, .135, .185, .19].map(d => c(xs + d)), osie: pion(4), n: seg(14), off: i => [0, .014, .014, 0][i], kol: ton(skora, .8), zam: [0, 0], tau: .055});
    for (const s of [-1, 1]) M.loft(Ftul, {srodki: [-.13, -.06, .03, .12, .19].map(d => c(xs + d)), osie: pion(5), n: 5, kat: i => { const a = [.42, .36, .34, .36, .42][i], b = [.86, 1.02, 1.08, 1.06, .9][i]; return s > 0 ? [kc - b, kc - a] : [kc + a, kc + b]; }, off: .034, brzeg: 1, kol: skora, tau: .055, geo: true});
    const pr = [[-.245, .125, .3], [-.225, .142, .42], [-.17, .092, .47], [-.08, .06, .44], [.02, .055, .4], [.11, .075, .38], [.165, .108, .32], [.19, .1, .22]];
    M.loft(Ftul, {srodki: pr.map(p => c(xs + p[0])), osie: pion(8), n: seg(10), kat: i => [kc - pr[i][2], kc + pr[i][2]], off: (i, f) => mix(pr[i][1], .038, abs((f - kc) / pr[i][2]) ** 2.4), brzeg: 1, kol: (x, y, z, n, i, f) => abs(f - kc) > .3 ? skora : skoraJ, tau: .055, geo: true});
  }
  M.drobne = true; for (const [n, s] of STR) { const q = S2[n], w = 'st' + n, y = q[1] - .3; M.kosc(w, 'tulow', q); if (!jestS) continue; M.rura([0, .5, 1].map(u => ({p: [q[0], q[1] - .3 * u, q[2] + s * .012], a: .006, b: .014, k: skora, w})), 4, {kat0: PI / 4}); M.rura([[0, 0], [-.058, -.045], [-.07, -.1], [0, -.108], [.07, -.1], [.058, -.045], [0, 0]].map(([a, b]) => ({p: [q[0], y + b, q[2] + s * .012 + a], a: .008, b: a === 0 && b < -.05 ? .026 : .011, k: met, w, bok: [1, 0, 0]})), 5); }
  M.drobne = false; const wedz = G(1.345, 1.548, .0745);
  if (jestO) {
    const p = G(1.275, 1.64), os = [.66, -.75, 0], g = .023 * h; M.loft(Fglo, {srodki: [-1, -.9, .9, 1].map(q => p.map((v, i) => v + os[i] * g * q)), osie: {0: os, 1: os, 2: os, 3: os}, n: seg(14), off: i => [0, .014, .014, 0][i], kol: ogl, zam: [0, 0], tau: .03, dalej: .3});
    M.tusz = false; for (const [, s] of STR) { const L = Q => Q.map(([x, y, z]) => G(x, y, s * z)); M.kreska(Fglo, L([[1.03, 1.955, .03], [1.055, 1.9, .09], [1.095, 1.81, .1], [1.17, 1.73, .1], [1.25, 1.65, .08], [1.335, 1.56, .075]]), .03 * h, ogl, {off: .007, W: 'glowa'}); M.kreska(Fglo, L([[1.06, 1.89, .095], [1.095, 1.93, .075], [1.115, 1.955, .035], [1.12, 1.96, 0]]), .028 * h, o.naczolek || czap, {off: .008, W: 'glowa'}); M.kreska(Fglo, L([[1.045, 1.91, .08], [1.035, 1.8, .07], [1.06, 1.68, .055], [1.08, 1.645, 0]]), .016 * h, ogl, {off: .006, W: 'glowa'}); } M.tusz = true;
    for (const [, s] of STR) M.rura([0, 1, 2, 3, 4, 5, 6].map(i => ({p: [wedz[0] + cos(i / 6 * TAU) * .028 * h, wedz[1] + sin(i / 6 * TAU) * .028 * h, s * (wedz[2] + .014)], a: .006 * h, b: .006 * h, k: met, w: 'glowa'})), 4, {zam: [0, 0]});
  }
  M.drobne = true; for (const [n, s] of STR) {
    const a = [wedz[0] - .02, wedz[1], s * (wedz[2] + .016)], b = [.42, sied[1] + .17, s * .06], sr = [mix(a[0], b[0], .5), mix(a[1], b[1], .5) - .05, s * .2 * gr]; M.kosc('wo' + n, 'tulow', b).kosc('wm' + n, 'tulow', sr);
    if (jestO) M.rura(Array.from({length: 8}, (_, i) => { const u = i / 7, A = (1 - u) ** 2, C = 2 * u * (1 - u), E = u * u; return {p: a.map((v, j) => v * A + sr[j] * C + b[j] * E), a: .005, b: .011, k: ogl, w: [['glowa', A], ['wm' + n, C], ['wo' + n, E]]}; }), 4, {kat0: PI / 4});
  }

  M.drobne = false;

  const lista = o.odmiany || (m.plamy ? [m.plamy] : o.masc === undefined && rasa === 'duzy' ? ['lysina', 'skarpety'] : []), prze = {G, T: B, N: P};
  const plamy = lista.flatMap(k => ODMIANY[k] || []).map(([cz, a, b, z, d, e, f, r, st = 0]) => [...prze[cz](a, b, z), ...prze[cz](d, e, f), cz === 'G' ? r * gh : cz === 'N' ? r * gn * .95 : r, st]);
  const grupa = new T.Group(), ciag = new T.Group(); grupa.name = 'kon'; grupa.add(ciag); ciag.scale.setScalar(H); ciag.add(M.gotowe({nazwa: 'kon', kontur: .016 * (o.tusz ?? 1), rim: .75, skala: H, siersc: 1, fas: .3, daleko: 1500, sylw: o.sylw ?? .1, plamy, bialy: m.bialy || '#ece7e2', jablka: m.jablka && {kolor: m.jablka, gdzie: [-.18, 1.22 + dy, .85, .42]}, przezr: o.przezr}));
  const kotw = (b, p) => { const q = new T.Object3D(), r = M.R.get(b); q.position.set(p[0] - r[0], p[1] - r[1], p[2] - r[2]); K[b].add(q); return q; }, kk = grzbiet(.8).p;
  const kotwice = {siodlo: kotw('tulow', sied), pyskL: kotw('glowa', [wedz[0], wedz[1], -wedz[2]]), pyskP: kotw('glowa', wedz), oczy: kotw('tulow', [.1, sied[1] + .85, 0]), stopaL: kotw('stL', [S2.L[0], S2.L[1] - .4, S2.L[2] - .012]), stopaP: kotw('stP', [S2.P[0], S2.P[1] - .4, S2.P[2] + .012]), kark: kotw('szyja1', kk)};


  const noga = NOGI.map(([i, s, t], nr) => {
    const r = n => M.R.get(n + i), a = r('a'), b = r('b'), cc = r('c'), d = r('d'), e = r('e'), v = (p, q) => [q[0] - p[0], q[1] - p[1]], V = [v(a, b), v(b, cc), v(cc, d), v(d, e)], pal = [e[0] + .018 + .09 * gk, 0];
    return {t, s, V, L: V.map(q => hypot(...q)), Kt: V.map(q => atan2(q[1], q[0])), Kn: atan2(d[1] - a[1], d[0] - a[0]), px: pal[0], kp: v(pal, e), pe: v(e, d), z: a[2], ze: e[2], prost: hypot(d[0] - b[0], d[1] - b[1]), par: t ? K.zad : K.klatka, A: K['a' + i], B: K['b' + i], C: K['c' + i], D: K['d' + i], E: K['e' + i], off: CHODY[1].f[nr], pf: 0, lx: pal[0], ly: 0, le: 0, lr: 0, s0: null, info: {}, post: (R.obie ? .5 : 1) * nl * [.15, -.055, -.2, .055][nr]}; });

  const GP = .6, ROZ = .2 * prz(.65, 1, nl), UD = [.36, .34, .3], LAN = ['tulow', 'klatka', 'szyja1', 'szyja2', 'szyja3', 'glowa'].map(n => M.R.get(n)), PYS = [G(1.38, 1.43 - (py - 1) * .1), G(1.45, 1.468 - (py - 1) * .12), G(1.5 + (py - 1) * .05, 1.53 - (py - 1) * .08)].map(p => [p[0] - LAN[5][0], p[1] - LAN[5][1]]);
  const wysLba = (S3, g) => { let a = T0.rotation.z, y = T0.position.y; for (let i = 1; i < 6; i++) { const r = i > 2 ? 1 + ROZ * pas : 1; y += (sin(a) * (LAN[i][0] - LAN[i - 1][0]) + cos(a) * (LAN[i][1] - LAN[i - 1][1])) * r; a += i === 1 ? K.klatka.rotation.z : i < 5 ? S3 * UD[i - 2] : g; } const c = cos(a), q = sin(a); return y + min(PYS[0][0] * q + PYS[0][1] * c, PYS[1][0] * q + PYS[1][1] * c, PYS[2][0] * q + PYS[2][1] * c); };
  const G0 = {d: .92, u: 0, zg: 0, y: 0, r: 0, k: 0, kr: 0, jeden: 0, faY: 0, cw: 0}, s1 = new Spr(75, 12), s2 = new Spr(60, 11), pit = new Spr(110, 15), uA = new Spr(150, 13), uB = new Spr(130, 12), grzS = new Spr(70, 6.5), grzS2 = new Spr(46, 5), ela = new Spr(240, 17), brw = [new Spr(180, 16), new Spr(160, 15)];
  const T0 = K.tulow, y0 = T0.position.y, x0 = T0.position.x, mI = new T.Matrix4(), mP = new T.Matrix4(), v3 = new T.Vector3(), wT = new T.Vector3(), uko = (ob, r, out) => { ob.getWorldPosition(out); mI.copy(r.matrixWorld).invert(); return out.applyMatrix4(mI); };
  let faza = 0, t = (o.ziarno || 1) * 3.7, lot = 0, mrug = 2, mr = 0, uT = 1, uL = .1, uP = .1, dG = 0, pyS = 0, pyV = 0, strona = 1, jezd = null, siedzi = 0, rB = 0, bylStoi = true, tS = 9, pas = 0, deb = 0, pot = 0, zmecz = 0;

  const Q = {grupa, model: M, kotwice, naKopyto: null, trojkaty: M.trojkaty, rasa: R, stan: {},
    wymiary: {klab: grz(.36) * H, siodlo: sied[1] * H, dlugosc: 2.35 * H, sk: H, polszer: bokS * H},
    
    cele: {dlonL: null, dlonP: null, stopaL: null, stopaP: null},
    
    posadz(j) { jezd = j; if (!j) return; kotwice.siodlo.add(j.grupa); j.grupa.position.set(0, 0, 0); j.grupa.quaternion.identity(); j.grupa.scale.setScalar(1 / H); j.wierzchowiec?.(Q); },
    zsadz() { const j = jezd; jezd = null; if (j) { j.grupa.removeFromParent(); j.grupa.scale.setScalar(1); j.wierzchowiec?.(null); } for (const k in Q.cele) Q.cele[k] = null; return j; },
    zniszcz() { M.zniszcz(); },
    /**
     * s: gait 'idle|walk|trot|canter|gallop' lub 0-4; speed m/s; phase (cykle krokow; bez niej liczy sam); turn -1..1 (+ prawo); air bool, vz m/s; jump 0-1 = postep skoku (sam ustawia lot);
     * stumble, rear, graze, brake, collect, paw, neigh, angry, fear, sleepy 0-1; look rad; crouch m (ugiecie, minus = w dol); slope rad (pochylenie, ktore nadala gra); ground [4] wysokosci pod kopytami; lead 'left'|'right'
     */
    update(dt, s = {}) {
      dt = min(dt, .1); t += dt; const ch = typeof s.gait === 'string' ? NAZWY[s.gait] ?? 0 : s.gait ?? 0, v = s.speed ?? [0, 1.5, 3.6, 6.2, 9.5][ch] * sqrt(H), vH = v / H, hz = kroki(ch, v, H) || .5, C = CHODY[ch], cPas = s.graze ?? (s.gait === 'graze' ? 1 : 0);
      const skok = s.jump, wLocie = s.air ?? (skok > 0 && skok < 1), q = skok !== undefined && wLocie ? kl(2 * skok - 1, -1, 1) : kl(-(s.vz || 0) / 4.5, -1, 1), skr = kl(s.turn || 0, -1, 1), a = 1 - exp(-dt * 7); faza = s.phase !== undefined ? s.phase : faza + (wLocie ? 0 : dt * hz); const F = faza;
      if (abs(skr) > .25) strona = sign(skr); if (s.lead) strona = s.lead === 'left' ? -1 : 1;
      for (const k of ['d', 'u', 'zg', 'y', 'r', 'k', 'kr']) G0[k] += (C[k] - G0[k]) * a; G0.jeden += ((C.jeden || 0) - G0.jeden) * a; G0.cw += ((ch === 4 ? 1 : 0) - G0.cw) * a; G0.faY = C.jeden ? mix(.94, .86, G0.cw) : C.faY ?? G0.faY;
      lot = dogon(lot, wLocie ? 1 : 0, wLocie ? 15 : 11, dt); pas = dogon(pas, cPas, 2.2, dt); deb = dogon(deb, s.rear || 0, 9, dt); pot = dogon(pot, s.stumble || 0, 14, dt); zmecz = dogon(zmecz, v > 6 ? 1 : 0, .25, dt);
      const ruch = min(1, v / .8), stoi0 = v < .2 && !wLocie, zlap = stoi0 && !bylStoi; rB = dogon(rB, ruch, 9, dt); bylStoi = stoi0; if (zlap) tS = 0; else tS += dt; const luz = 1 - rB, g1 = (1 - lot) * rB, J = G0.jeden, kr = vH / hz, dd = min(G0.d, (.87 + .4 * J) * mix(1, nl, .8) / max(.01, kr)), dl = kr * dd;

      const py = cos(TAU * (F - G0.faY) * (J > .5 ? 1 : 2)) * G0.y * g1, bieg = (cos(TAU * (F - .11)) * J + cos(2 * TAU * (F - .1)) * (1 - J)) * G0.r * g1;
      const pitch = pit.krok(bieg - lot * q * (s.slope !== undefined ? .06 : .22) + deb * .62 - pot * .24 * mix(.45, 1, prz(.6, 1, nl)) - (s.brake || 0) * .05 - pas * .125, dt), ty = py - J * g1 * .06 - G0.cw * .02 * g1 + (s.crouch || 0) / H - pot * .17 * nl - pas * mix(.03, .085, prz(.65, 1, nl)) + deb * .27 + luz * (sin(t * .43) * .006 - .004);
      T0.position.set(x0 - deb * .2, y0 + ty, 0); T0.rotation.set(sin(TAU * F + .5) * G0.kr * g1 * (1 - J) + luz * sin(t * .37) * .012, sin(TAU * F) * .025 * (1 - J) * g1, pitch, 'YXZ'); { const e = ela.krok(J * g1 * .035 * sin(TAU * (F - .02)) + lot * mix(.055, -.01, abs(q)) + kl((s.crouch || 0) * .25, -.06, .02), dt); T0.scale.set(1 + e, 1 - e * .8, 1 - e * .4 + (sin(t * mix(1.7, 5, zmecz)) * .5 + .5) * .016 * (1 + zmecz)); }
      const kreg = -cos(TAU * F) * (.1 + .07 * G0.cw) * J * g1; K.zad.rotation.set(0, skr * .1, -kreg * .9 + lot * mix(-.1, .14, prz(-1, 1, q)) + (s.brake || 0) * .16 - deb * .12, 'YXZ'); K.klatka.rotation.set(0, -skr * .12, -kreg * .22 - lot * .08 * q, 'YXZ'); T0.updateMatrix(); K.zad.updateMatrix(); K.klatka.updateMatrix();

      const fz = strona < 0 && C.jeden ? [C.f[2], C.f[3], C.f[0], C.f[1]] : C.f, odpocz = luz * (1 - pas) * (1 - lot) * prz(.8, .95, sin(t * .21));
      for (let k = 0; k < 4; k++) {
        const n = noga[k], tyl = n.t, wSw = frac(F - n.off) >= dd; let e = fz[k] - n.off; e -= Math.round(e); if (s.skrub) n.off = fz[k]; else if (wLocie || v < .2) n.off += e * (1 - exp(-dt * 30)); else if (wSw) n.off += kl(e, -1.5 * dt * hz, .7 * dt * hz);
        const f = frac(F - n.off), px = n.px, sr = px + (tyl ? .02 + .1 * J : .02 - .03 * J) * nl; if (n.pf > .7 && f < .3 && !wLocie && v > .25) Q.naKopyto?.(k, kl(.35 + v / 12, .3, 1)); n.pf = f;
        let X = px, Y = 0, eta = 0, ro = 0, zwin = 0, st = 1;
        if (ruch > .02) { if (f < dd) { const u = f / dd, pt = prz(.7, 1, u); X = sr + dl * (.5 - u); eta = -pt * pt * mix(.55, .95, G0.zg); ro = mix(sin(PI * min(1, u * 1.08)) * (.16 + .1 * J + G0.y * 2.2), eta * .55, pt); st = 1 - prz(.45, 1, u); }
          else { const u = (f - dd) / (1 - dd), Z = G0.zg, z0 = -mix(.55, .95, Z); X = sr + dl * (klucze(u, [[0, 0], [.22, .1], [.72, .92], [.88, 1.05], [1, 1]]) - .5) + (tyl ? -.17 : -.06) * J * (1 + .4 * G0.cw) * sin(PI * kl(u / .42, 0, 1)) * nl + (tyl ? .06 : .15) * J * (1 + .4 * G0.cw) * sin(PI * kl((u - .55) / .45, 0, 1)) * nl; Y = G0.u * nl * (tyl ? .82 : 1) * sin(PI * u ** .78) ** 1.15; eta = klucze(u, tyl ? [[0, z0], [.3, -1.75 * Z - .15], [.72, -.25], [.9, .16], [1, .03]] : [[0, z0], [.34, -2.3 * Z - .15], [.7, -.45 * Z], [.9, .2], [1, .03]]); ro = eta * .62; zwin = sin(PI * min(1, u * 1.15)) * Z; st = prz(.5, 1, u); }
          X = mix(px, X, ruch); Y *= ruch; eta *= ruch; ro *= ruch; }
        X += n.post * (1 - ruch) * (1 - lot) * (tyl ? 1 : 1 - pas); if (k === (strona > 0 ? 0 : 2) && odpocz > 0) { X += .04 * odpocz; Y += .004 * odpocz; eta -= .35 * odpocz; ro -= .25 * odpocz; st *= 1 - odpocz; } if (pas > .01 && !tyl) X += (n.s > 0 ? .27 : -.13) * pas * luz * nl;
        if (s.paw && k === 3) { const g = max(0, sin(t * 8)) * s.paw; X += .16 * g - .05 * s.paw; Y += .2 * g; eta -= 1.1 * g; ro -= .7 * g; st *= 1 - s.paw; } if (s.ground) Y += s.ground[k] / H;
        if (lot > .005) {
          const w = prz(-1, 1, q), r = k < 2 ? .05 : -.02, lx = (tyl ? klucze(w, [[0, px - .52], [.35, px - .42], [.62, px - .22], [1, px + .04]]) : klucze(w, [[0, px + .12], [.45, px + .06], [.75, px + .3], [1, px + .34]])) + r, ly = (tyl ? klucze(w, [[0, .06], [.35, .3], [.65, .52], [1, .3]]) : klucze(w, [[0, .5], [.45, .66], [.78, .32], [1, .06]])) * nl, le = tyl ? klucze(w, [[0, -1.2], [.4, -1.7], [.7, -1.6], [1, -.5]]) : klucze(w, [[0, -1.7], [.45, -2.4], [.78, -.6], [1, .12]]);
          X = mix(X, lx, lot); Y = mix(Y, ly + ty, lot); eta = mix(eta, le, lot); ro = mix(ro, le * .6, lot); st *= 1 - lot; zwin = mix(zwin, tyl ? .5 : sin(PI * min(1, w * 1.1)), lot); }
        if (deb > .01 && !tyl) { const e2 = sin(t * 11 + k * 2) * .07; X = mix(X, px + .02 + (n.s > 0 ? .12 : 0) + e2, deb); Y = mix(Y, (1.02 + e2) * nl, deb); eta = mix(eta, -2.1, deb); ro = mix(ro, -1.3, deb); st *= 1 - deb; zwin = max(zwin, deb); } if (pot > .02 && !tyl) { const e2 = k === 3 ? pot : pot * .3; X -= .05 * e2; Y += .1 * e2; eta -= 1.5 * e2; ro -= .9 * e2; st *= 1 - e2; zwin = max(zwin, e2); }

        if (zlap) n.s0 = [n.lx - X, n.ly - Y, n.le - eta, n.lr - ro]; if (n.s0) { const op = k === 0 || k === 3 ? 0 : .17, u = kl((tS - op) / .26, 0, 1), w = 1 - gl(u), wy = 1 - gl(tS / (op || .12)); if (tS > .6) n.s0 = null; else { X += n.s0[0] * w; Y = max(Y + n.s0[1] * wy, 0) + sin(PI * u) * .055 * nl * prz(.03, .15, abs(n.s0[0])); eta += n.s0[2] * min(w, wy); ro += n.s0[3] * min(w, wy); } } n.lx = X; n.ly = Y; n.le = eta; n.lr = ro;
        if (eta > 0) Y += eta * .165 * gk;

        const ce = cos(eta), se = sin(eta), cr = cos(ro), sz = sin(ro), dx = X + n.kp[0] * ce - n.kp[1] * se + n.pe[0] * cr - n.pe[1] * sz, dyy = Y + n.kp[0] * se + n.kp[1] * ce + n.pe[0] * sz + n.pe[1] * cr;
        mI.multiplyMatrices(T0.matrix, n.par.matrix).invert(); v3.set(dx, dyy, n.ze * mix(1, tyl ? .98 : .7, J * g1)).applyMatrix4(mI); const p = n.A.userData.p0, kp = pitch + n.par.rotation.z, ax = v3.x - p.x, az = v3.z - p.z - (n.ze - n.z), h2 = hypot(v3.y - p.y, az), rx = atan2(-az, -(v3.y - p.y)), ay = -h2; let oy = 0, bx, by; const Lm = n.L[1] + n.L[2] - .002, leg = kat(atan2(ay, ax) - n.Kn);
        let A1 = tyl ? leg * .5 + zwin * .3 : leg * .95 * (1 - zwin * .5) - zwin * .16; const staw = () => { bx = n.V[0][0] * cos(A1) - n.V[0][1] * sin(A1); by = n.V[0][0] * sin(A1) + n.V[0][1] * cos(A1); }; staw();
        if (!tyl) { const gx = ax - bx; oy = kl(ay + sqrt(max(0, n.prost ** 2 - gx * gx)) - by, -.09, .1) * max(st, prz(n.prost - .01, n.prost + .04, hypot(gx, ay - by))); } else if (hypot(ax - bx, ay - by) > Lm * .985) { const a0 = A1, zn = kat(atan2(ay, ax) - n.Kt[0] - A1) * .9; let lo = 0, hi = 1; for (let i = 0; i < 8; i++) { const m2 = (lo + hi) / 2; A1 = a0 + zn * m2; staw(); hypot(ax - bx, ay - by) > Lm * .985 ? lo = m2 : hi = m2; } }
        const [k2, k3] = ik2(ax - bx, ay - by - oy, n.L[1], n.L[2], tyl ? -1 : 1), A2 = kat(k2 - n.Kt[1]), A3 = kat(k3 - n.Kt[2]); n.A.position.y = p.y + oy; n.A.rotation.set(rx, 0, A1); n.B.rotation.z = kat(A2 - A1); n.C.rotation.z = kat(A3 - A2); n.D.rotation.z = kat(ro - kp - A3); n.E.rotation.z = kat(eta - ro); n.info = {f, stoi: f < dd && ruch > .5 && !wLocie};
      }

      const gal = prz(4, 9, vH), kiw = (J > .5 ? -cos(TAU * (F - .7)) : -cos(2 * TAU * (F - (ch === 2 ? .2 : .06)))) * G0.k * g1, spok = sin(t * .5) * .5 + sin(t * .23 + 1) * .5, wol = luz * (1 - pas), ziem = (s.ground ? (s.ground[1] + s.ground[3]) / 2 : 0) / H;
      const S = s1.krok(kiw * .55 - gal * .3 - lot * mix(-.02, .42, prz(-1, -.1, q)) * (1 - prz(.4, 1, q) * .7) - pitch * .55 + deb * .28 - pot * .4 + (s.brake || 0) * .2 - (s.collect || 0) * .1 + wol * .03 * spok, dt), bok = s2.krok(-skr * .42 + (s.look || 0) + wol * prz(.2, .8, abs(spok)) * sign(spok) * .38 + pas * sin(t * .27) * .1, dt);

      let gb = -S * 1.15 + gal * .34 + lot * .12 - pot * .1 - (s.collect || 0) * .15 + (s.brake || 0) * .12 + luz * sin(t * .9) * .015; const wzn = mix(R.wz || 0, R.wzr ?? .4, prz(.3, 3, vH)) * (1 - pas), luk = mix(.17, wzn * .52, prz(.3, 3, vH)) * (1 - pas) * mix(1, .35, gal) * (1 - lot * .5); gb -= wzn * 1.05; let gr2 = 0; if (pas > .01) { let lo = .6, hi = 2.35; for (let i = 0; i < 9; i++) { const m2 = (lo + hi) / 2; wysLba(S * 1.6 - m2, gb + m2 * GP) - ziem > .05 / H ? lo = m2 : hi = m2; } dG = hi; gr2 = pas * dG; }
      let S3 = S * 1.6 - gr2 + wzn, g3b = gb + gr2 * GP; if (!wLocie && wysLba(S3, g3b) - ziem < .045 / H) { let lo = 0, hi = 1.8; for (let i = 0; i < 9; i++) { const m2 = (lo + hi) / 2; wysLba(S3 + m2, g3b - m2 * .25) - ziem < .045 / H ? lo = m2 : hi = m2; } S3 += hi * (pas > .01 ? prz(0, .5, 1 - pas) : 1); g3b -= hi * .25 * (pas > .01 ? prz(0, .5, 1 - pas) : 1); }
      ['szyja1', 'szyja2', 'szyja3'].forEach((n, i) => K[n].rotation.set(0, bok * [.3, .3, .25][i], S3 * UD[i] + luk * [.5, 0, -.5][i], 'YXZ')); const r1 = K.szyja1.rotation.z, r2 = r1 + K.szyja2.rotation.z, r3 = r2 + K.szyja3.rotation.z;
      for (const n of ['szyja2', 'szyja3', 'glowa']) K[n].position.copy(K[n].userData.p0).multiplyScalar(1 + ROZ * pas);
      K.glowa.rotation.set(bok * .15, bok * .3, g3b, 'YXZ'); K.szczeka.rotation.z = -max(0, sin(t * 7)) * .11 * pas - (s.neigh || 0) * (.22 + .08 * sin(t * 40)) - zmecz * .03;

      const str0 = min(1, max(s.stumble || 0, s.fear || 0) + lot * .6 + (s.neigh || 0)); if ((mrug -= dt) < 0) { mrug = 1.6 + los() * 3.5; mr = 1; } mr = max(0, mr - dt * 5.5); const zam = max(sin(PI * mr), .14 * (1 - str0), (s.sleepy || 0) * .6, pas * .3), str = max(s.stumble || 0, s.fear || 0); for (const [n, sg] of STR) { K['pow' + n].rotation.set(sg * (zam * 1.15 - str * .25), 0, -zam * .15); const gn2 = sg * .13 * (bok + spok * wol * .6) + (s.angry || 0) * .1; K['zr' + n].rotation.set(sg * -.12 * (pas - str * .5) + sg * spok * wol * .08, -gn2 * 1.6 - kl(skr, -1, 1) * .22, 0); const b0 = brw[sg > 0 ? 1 : 0], un = b0.krok(str * .03 + (s.neigh || 0) * .02 + lot * .014 + wol * max(0, sin(t * .53 + sg * .7) - .72) * .09 - (s.angry || 0) * .016 - (s.sleepy || 0) * .01 - pas * .008, dt), pB = K['br' + n]; pB.position.copy(pB.userData.p0); pB.position.x += un * .69 * gh; pB.position.y += un * .72 * gh; pB.rotation.z = -(s.angry || 0) * .3 + str * .3 + un * 3; }
      if ((uT -= dt) < 0) { uT = .8 + los() * 2.5; uL = los() < .55 ? .1 : -.75 * los(); uP = los() < .6 ? .1 : -.75 * los(); } const doT = gal * .55 + (s.angry || 0) * .9 + pot * .5 - .08 * (1 - gal); K.uchoL.rotation.set(0, -.25 - uA.krok(mix(uL, -.1, ruch), dt) * 1.1, doT); K.uchoP.rotation.set(0, .25 + uB.krok(mix(uP, -.1, ruch), dt) * 1.1, doT);

      let aY = 0; if (dt > 1e-4) { const Y = T0.position.y + (s.y || 0), nv = (Y - pyS) / dt; aY = kl((nv - pyV) / dt * .05, -1, 1); pyV = nv; pyS = Y; } const ped = min(1, v / 11), podr = kl(-aY * 1.4 - (s.vz || 0) * .06, -.5, .8), fal = (i, c2) => sin(t * (4 + v * .9) - i * 1.1 + c2) * (.03 + ped * .11), szum = min(.55, .1 + DLG * .7);
      siedzi = dogon(siedzi, Q.cele.stopaL ? 1 : 0, 5, dt); for (const g of GRK) { const w5 = siedzi * prz(.12, .55, g.t) * prz(.42, .7, DLG), i = g.t * 5, rk = (g.r === 'szyja3' ? r3 : g.r === 'szyja2' ? r2 : r1) + pitch + K.klatka.rotation.z, w = -ped * (.75 + .2 * g.t) * (1 - w5 * .9), kz = g.z.krok(max(-rk * .5 + w * .75 + fal(i, 0) * .7, w5 * .1 - 9 * (1 - w5)) + w5 * ((R.obie ? 1.42 : .95) + .6 * max(0, skr * g.s)), dt), out = g.x.krok(max(-.02, podr * .55 * szum + ped * .28 + abs(fal(i, 2)) * .6 + g.s * skr * .22), dt); g.a.scale.y = 1 - w5 * (.5 + .12 * max(0, skr * g.s)); g.a.rotation.set(-g.s * max(-.03, out), 0, kz); g.b.rotation.set(-g.s * max(-.05, g.x2.krok(podr * .9 * szum + ped * .2 + fal(i + 1, 1) * .8 - out * .3, dt)), 0, g.z2.krok(w * .45 + fal(i + 1.2, 0) - kz * .1, dt)); }
      const gz = grzS.krok(podr * .4 * szum + ped * .35 + fal(0, 1) * .5 - kl((r3 + K.glowa.rotation.z) * .4, -.5, .3), dt); K.grzA.rotation.set(fal(1, 0) * .4, 0, max(-.06, gz * .5)); K.grzB.rotation.set(fal(2, 0) * .7, 0, max(-.12, grzS2.krok(gz * 1.1 + fal(1, .5), dt)));
      const mach = luz * max(0, sin(t * .9)) ** 8 * sin(t * 7) * .85 + pas * max(0, sin(t * 1.1 + 2)) ** 6 * sin(t * 8) * .8, uno = -.05 - J * g1 * .32 - ped * 1.42 - G0.y * 1.5 * g1 - lot * .3 - pitch * .6 - podr * .18;
      { const q = 1 - .12 * J * g1; const w = 1 - .25 * J * g1; K.og0.scale.set(w, q, w); } OG.forEach((g, i) => { g.b.rotation.z = g.z.krok((uno * [.58, .5, .12, -.2, -.32][i] - ped * [0, 0, 0, .05, .2][i]) + fal(i, 0) * (.35 + i * .42) + sin(TAU * F - i * 1.15 - .6) * (.05 + .05 * i) * g1 * J, dt); g.b.rotation.y = g.y.krok(sin(TAU * F - .4) * J * g1 * [.2, .14, .08, 0, 0][i] + skr * .22 * (i ? .6 : 1) + mach * [.5, .5, .4, .3, .2][i] + sin(TAU * F - i * .8) * .07 * g1 + fal(i, 1) * .4, dt); });
      Object.assign(Q.stan, {F, d: dd, dl: dl * H, chod: ch, lot, pitch, v, ped, galop: J, nogi: noga.map(n => n.info)}); if (!s.bezRzedu) Q.rzad(dt, podr); return Q;
    },
    
    rzad(dt = 0, podr = 0) {
      grupa.updateWorldMatrix(true, true); const {F = 0, ped = 0, pitch = 0} = Q.stan, zyje = min(1, (Q.stan.v || 0) / 1);
      for (const [n, sg] of STR) { const b = K['st' + n], cel = Q.cele['stopa' + n], w = K['wo' + n], w0 = K['wm' + n]; let h1 = Q.cele['dlon' + n]; if (h1 && uko(h1, T0, wT).y > sied[1] - 1.2 - dy + .52 / H) h1 = Q.cele['dlon' + (n === 'L' ? 'P' : 'L')];
        if (cel) { uko(cel, T0, wT).sub(b.position); b.scale.y = kl(wT.length() / .4, .55, 1.35); b.rotation.set(kl(atan2(-wT.z, -wT.y), -.7, .7), 0, atan2(wT.x, -wT.y), 'ZXY'); } else { b.scale.y = 1; b.rotation.set(-sg * (.02 + max(0, podr) * .25 + abs(sin(TAU * F)) * .1 * zyje), 0, -pitch + sin(2 * TAU * F) * .12 * zyje - ped * .2); }
        if (h1) uko(h1, T0, w.position); else w.position.copy(w.userData.p0).add(wT.set(-.02, -.12 + sin(TAU * F) * .01 * zyje, sg * .06)); uko(kotwice['pysk' + n], T0, wT); const zw = max(.02, .82 - wT.distanceTo(w.position)) * .42 + (h1 ? 0 : .06); w0.position.copy(wT).lerp(w.position, .5); w0.position.y -= zw; w0.position.z += sg * (h1 ? .06 : .24) * gr; }
    }};
  return Q;
}
