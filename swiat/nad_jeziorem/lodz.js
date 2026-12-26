 
 
 
 
 
 
 
import {OX, OY} from '../kit.js';
import {RAD, PI, sin, cos, min, max, abs, mix, gl, ogr} from '../miejsca/baza.js';
import {CZ, BIEL, TEAK, me, tab, deska, odbijacz} from './wspolne.js';
import {Szklo} from './szklo.js';
const TYM = new Float32Array(4096);  

export const WODA = -6.8, WYM = {dl: 6.7, platforma: .62, szer: 2.55, wys: 2.7, burta: .8};
 
export const PUNKTY = {kierowca: [-.28, -.62, .62, 0], pasazer: [.2, .72, .6, 180], lawa_lewa: [-1.1, .82, .58, -90], dziob_lewy: [1.75, .62, .56, -60], dziob_prawy: [1.75, -.62, .56, 60], dziob_srodek: [2.4, 0, .56, 180], rufa_1: [-2.5, .5, .96, 180], rufa_2: [-2.5, -.5, .96, 180], platforma: [-3.65, 0, .36, 180], hol: [-1.0, 0, 2.7, 180]};
export const OBRYS = [[-2.6, 0, 1.2], [-1, 0, 1.3], [.7, 0, 1.3], [2.2, 0, 1.15]];
const BOR = '#c0202a', BOR2 = '#8a151e', SK = '#b07c55', SK2 = '#966545', GR = '#4d4a50', L = 6.7;
const bw = tab([[0, 1.12], [.15, 1.2], [.35, 1.275], [.6, 1.275], [.75, 1.21], [.86, 1.05], [.94, .8], [1, .46]]), zg = tab([[0, .78], [.3, .8], [.6, .88], [1, 1.03]]), yc = tab([[0, 1.0], [.5, 1.06], [.7, .94], [.85, .64], [.95, .32], [1, .1]]), zc = tab([[0, -.02], [.55, 0], [.75, .1], [.9, .34], [1, .6]]), zk = tab([[0, -.3], [.6, -.3], [.8, -.14], [.92, .2], [1, .54]]);
const biale = t => max(zc(t), t < .24 ? -9 : t < .34 ? mix(-.02, .24, (t - .24) / .1) : mix(.24, .56, ((t - .34) / .66) ** 1.7)), listwa = t => zg(t) - mix(.24, .16, t), gora = t => t < .26 ? listwa(t) : t < .5 ? mix(listwa(t), zg(t) - .07, (t - .26) / .24) : zg(t) - .07;
const dno = t => .2 + .46 * gl((t - .74) / .2), X = t => t * L - L / 2, pt = (t, z, s) => { const c = zc(t), u = ogr((z - c) / (zg(t) - c)), k = gl((t - .68) / .32); return [X(t) - .42 * k * (1 - u), s * mix(yc(t), bw(t), u ** .75), z]; }, kil = t => [X(t) - .62 * gl((t - .7) / .3), 0, zk(t)];

function kadlub(z, N) {
  for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N; for (const s of [-1, 1]) {
    const q = (A, B, C, D, o) => s < 0 ? z.quad(A, B, C, D, o) : z.quad(B, A, D, C, o), pas = (f, g, c, j = 0) => { const p = [f(a), f(b), g(b), g(a)]; if (max(p[3] - p[0], p[2] - p[1]) > .004) q(pt(a, p[0], s), pt(b, p[1], s), pt(b, p[2], s), pt(a, p[3], s), {c, j, t: 'gladkie', rz: 1, obr: false}); };
    q(kil(a), kil(b), pt(b, zc(b), s), pt(a, zc(a), s), {c: b < .27 ? BOR2 : '#d9d6cc', j: 0}); pas(zc, biale, BIEL); pas(biale, listwa, BOR); pas(listwa, gora, BOR); pas(gora, zg, BIEL);
    if (N > 8) { const w = .012, r = t => pt(t, listwa(t), s), o = p => [p[0], p[1] + s * w, p[2]]; const A = r(a), B = r(b); q(o([A[0], A[1], A[2] - .022]), o([B[0], B[1], B[2] - .022]), o([B[0], B[1], B[2] + .022]), o([A[0], A[1], A[2] + .022]), me('#4b4a50', {j: 0})); }
     
    const ws = t => bw(t) - (t > .93 ? min(bw(t), .3 + (t - .93) * 6) : .25), D = (t, y, h = 0) => [X(t), s * y, zg(t) + h]; q(D(a, bw(a)), D(b, bw(b)), D(b, ws(b), .015), D(a, ws(a), .015), {c: BIEL, j: 0, rz: 1, obr: false});
    if (N > 8 && ((a > .02 && b < .46) || (a > .66 && b < .95))) q(D(a, bw(a) - .06, .012), D(b, bw(b) - .06, .012), D(b, bw(b) - .2, .022), D(a, bw(a) - .2, .022), {c: TEAK, t: 'gladkie', j: .06, rz: 1});
     
    if (a > .2 && b < .97) { const w = t => [X(t), s * (bw(t) - .25), zg(t) + .015], wn = (t, h) => { const q = pt(t, h, 1); return [q[0], s * max(0, min(bw(t) - .25, q[1] - .09)), h]; }, g = t => wn(t, dno(t)), m = t => wn(t, mix(dno(t), zg(t), .55)); s > 0 ? z.quad(m(a), m(b), w(b), w(a), {c: SK, j: .05, rz: 1, obr: false}) : z.quad(m(b), m(a), w(a), w(b), {c: SK, j: .05, rz: 1, obr: false}); s > 0 ? z.quad(g(a), g(b), m(b), m(a), {c: '#d8d4ca', j: 0, rz: 1, obr: false}) : z.quad(g(b), g(a), m(a), m(b), {c: '#d8d4ca', j: 0, rz: 1, obr: false}); }
  } }
  const F = [listwa, zg], c1 = 1; for (const [f, g, c] of [[zc, biale, BIEL], [biale, listwa, BOR], [listwa, zg, BIEL]]) z.quad(pt(1, f(1), -1), pt(1, f(1), 1), pt(1, g(1), 1), pt(1, g(1), -1), {c, j: 0}); z.wiel([kil(1), pt(1, zc(1), 1), pt(1, zc(1), -1)], {c: BIEL});  
  z.wiel([[X(0), 0, zk(0)], pt(0, zc(0), -1), pt(0, zg(0), -1), pt(0, zg(0), 1), pt(0, zc(0), 1)], {c: BOR, j: 0}); z.quad([X(.955), -.62, zg(.955) + .015], [X(1), -.44, zg(1)], [X(1), .44, zg(1)], [X(.955), .62, zg(.955) + .015], {c: BIEL, j: 0});
  z.quad([X(.2), -.96, .2], [X(.78), -.8, .2], [X(.78), .8, .2], [X(.2), .96, .2], {c: SK2, t: 'deski', rz: 3, j: .05});  
}
function wnetrze(z) {
   
  z.fbox(-2.42, 0, .74, 1.36, 1.86, .19, .05, {c: SK, j: .04}); z.box(-3.2, 0, .77, .26, 2.0, .035, {c: TEAK, j: .05}); z.blisko(() => { for (const s of [-1, 1]) for (const d of [0, .24]) z.quad([-3.0 + d, s * .12, .936], [-2.84 + d, s * .12, .936], [-2.54 + d, s * .86, .936], [-2.7 + d, s * .86, .936], {c: '#5b5a60', dwa: 1, j: 0}); z.box(-2.42, 0, .93, 1.3, .025, .008, {c: SK2}); for (const s of [-1, 1]) z.box(-1.98, s * .98, .75, .5, .1, .12, {c: SK2, j: 0}); });
   
  const sied = (x, y, dx, dy, h = .38) => { z.box(x, y, .2, dx, dy, h - .14, {c: '#dedad0', j: 0}); z.fbox(x, y, .2 + h - .14, dx, dy, .14, .035, {c: SK, j: .05}); };
  sied(-.75, .78, 1.7, .5); sied(-1.55, -.1, .46, 1.7); z.fbox(-1.8, 0, .55, .14, 1.8, .4, .04, {c: SK2}); z.box(-.75, 1.0, .58, 1.7, .06, .26, {c: SK2});
   
  z.box(-.3, -.62, .2, .4, .4, .22, {c: '#d8d4ca'}); z.fbox(-.26, -.62, .44, .52, .52, .16, .05, {c: SK}); z.w(-.5, -.62, .56, 0, () => { z.fbox(0, 0, 0, .13, .52, .6, .05, {c: SK}); z.box(-.075, 0, .08, .04, .3, .4, me(CZ)); z.fbox(.03, 0, .52, .16, .4, .13, .04, {c: SK2}); }, {ry: -12});
  z.box(.72, -.66, .2, .62, .72, .56, {c: '#e4e1d8', j: 0}); z.fbox(.68, -.66, .74, .56, .76, .24, .06, me(CZ)); z.blisko(() => { z.zar(() => z.quad([.39, -.4, .84], [.39, -.62, .84], [.42, -.62, .96], [.42, -.4, .96], {c: '#7fb6c8'})); z.box(.36, -.94, .72, .1, .06, .2, me(CZ)); z.tocz(.36, -.94, .92, [[.035, 0], [.035, .07], [0, .09]], 6, me(OCYNK)); }); z.box(.78, .7, .2, .56, .64, .6, {c: '#e4e1d8', j: 0}); z.fbox(.76, .7, .78, .5, .66, .1, .03, me(GR));
  z.blisko(() => { z.tocz(-.55, 0, .205, [[.2, 0], [.18, .008], [0, .008]], 12, {c: BIEL}); z.tocz(-.55, 0, .212, [[.16, 0], [0, .004]], 12, {c: '#3a3338'}); });
   
  for (const s of [-1, 1]) { const K = [[1.3, .98], [2.05, .84], [2.5, .66]]; for (let i = 0; i < 2; i++) { const [a, p] = K[i], [b, q] = K[i + 1]; z.quad([a, s * (p - .5), .56], [b, s * (q - .5 * (1 - i * .3)), .58], [b, s * q, .58], [a, s * p, .56], {c: SK, dwa: 1, j: .05}); z.quad([a, s * (p - .5), .2], [b, s * (q - .5 * (1 - i * .3)), i ? .46 : .24], [b, s * (q - .5 * (1 - i * .3)), .58], [a, s * (p - .5), .56], {c: '#dedad0', dwa: 1, j: 0}); z.blisko(() => z.quad([a, s * (p + .02), .72], [b, s * (q + .02), .76], [b, s * (q + .05), .86], [a, s * (p + .05), .84], {c: '#35333a', dwa: 1})); } } z.quad([2.35, -.44, .58], [2.55, -.44, .58], [2.55, .44, .58], [2.35, .44, .58], {c: SK, dwa: 1}); z.quad([2.35, .44, .3], [2.35, -.44, .3], [2.35, -.44, .58], [2.35, .44, .58], {c: '#dedad0', dwa: 1}); z.box(2.6, 0, .64, .1, 1.0, .3, {c: SK2});
}
const OCYNK = '#c3cacb';
function szybaPrzednia(z, SZ) {  
  const D = [[.2, 1.08, .9], [.86, .98, .93], [1.22, .62, .95], [1.3, .3, .96]], G = [[-.02, .98, 1.12], [.42, .9, 1.42], [.72, .57, 1.5], [.8, .3, 1.5]];
  for (const s of [-1, 1]) { const f = p => [p[0], s * p[1], p[2]]; for (let i = 0; i < 3; i++) { const A = f(D[i]), B = f(D[i + 1]), C = f(G[i + 1]), E = f(G[i]); SZ.szyba(null, ...(s < 0 ? [A, B, C, E] : [B, A, E, C])); z.belka(E, C, .045, me(CZ)); z.belka(A, B, .05, me(CZ)); } z.belka(f(D[0]), f(G[0]), .05, me(CZ)); z.belka(f(D[3]), f(G[3]), .045, me(CZ)); z.belka(f(D[1]), f(G[1]), .035, me(CZ)); z.profil([[.02, .88], [.86, .92], [.4, 1.3], [-.02, 1.1]].map(p => [p[0] - .06, p[1]]), s * 1.03 - .02, s * 1.03 + .02, me('#38363d')); }
  z.blisko(() => { z.belka([.6, -.62, 1.5], [.5, -.62, 1.62], .025, me(CZ)); z.box(.46, -.62, 1.56, .04, .34, .13, me(CZ)); z.quad([.435, -.46, 1.58], [.435, -.78, 1.58], [.435, -.78, 1.67], [.435, -.46, 1.67], {c: '#cfe0e6'}); });
}
function palak(z) {  
  const DA = [[-2.05, .84, 2.34], [-1.45, 1.02, 2.5], [-.8, 1.07, 2.56], [.2, 1.0, 2.47], [1.3, .8, 2.3]], P = (i, y) => [DA[i][0], y * DA[i][1], DA[i][2] + .1 * (1 - y * y)];
  for (const s of [-1, 1]) {
    const a0 = [.3, s * 1.16, .86], a1 = [-.72, s * .98, 2.44], b0 = [-.02, s * 1.16, .85], b1 = [-1.02, s * .98, 2.42], m = (p, q, t) => [mix(p[0], q[0], t), mix(p[1], q[1], t), mix(p[2], q[2], t)]; z.belka(a0, a1, .085, me(CZ), .06); z.belka(b0, b1, .075, me(CZ), .06); z.box(.12, s * 1.16, .8, .62, .1, .1, me(CZ)); for (const t of [.3, .52, .76]) z.belka(m(a0, a1, t), m(b0, b1, t), .05, me(CZ), .16);
    z.belka([-.2, s * 1.09, 1.62], [.62, s * .92, 2.4], .024, me(OCYNK));  
    for (const h of [1.42, 1.7]) { const x = -.02 - (h - .86) * .64; z.belka([x, s * 1.1, h], [x + .06, s * 1.42, h + .05], .05, me(CZ)); z.blisko(() => { for (const e of [-.12, .0, .12]) z.belka([x + .02 + e, s * 1.18, h + .02], [x - .2 + e, s * 1.52, h + .24], .028, me(CZ)); }); }
  }
  z.belka([-.88, -.98, 2.43], [-.88, .98, 2.43], .09, me(CZ)); z.tocz(-.9, 0, 2.6, [[.05, 0], [.035, .06], [.06, .1], [.05, .16], [0, .17]], 7, me(CZ));
  const Y = [-1, -.38, .38, 1]; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const o = {c: i > 1 && j !== 1 ? '#4a4d55' : '#2b2c33', j: .05, rz: 1, obr: false}; z.quad(P(i, Y[j]), P(i + 1, Y[j]), P(i + 1, Y[j + 1]), P(i, Y[j + 1]), o); const e = p => [p[0], p[1], p[2] - .035]; z.quad(e(P(i, Y[j + 1])), e(P(i + 1, Y[j + 1])), e(P(i + 1, Y[j])), e(P(i, Y[j])), {...o, ton: .6}); }
}
 
export function lodz(R, {deski = true, prog = 24, zasieg = 230} = {}) {
  const r = R.nowa('czerwona_lodka', {prog, zasieg, r: 4.4, ziarno: 11}), ka = r.kor, SZ = new Szklo('szyba_lodki');  
  r.czesc(ka, z => {
    z.osobno(() => kadlub(z, 14), () => kadlub(z, 7)); wnetrze(z); szybaPrzednia(z, SZ); palak(z);
    z.fbox(-3.66, 0, .22, .62, 2.1, .1, .04, {c: BOR, j: 0, spod: 1}); z.box(-3.66, 0, .322, .52, 1.94, .015, {c: TEAK, t: 'deski'});
    for (const x of [-2.75, 1.55]) z.blisko(() => { for (const s of [-1, 1]) { const t = (x + L / 2) / L; z.box(x, s * (bw(t) - .1), zg(t) + .02, .2, .035, .03, me(OCYNK)); } });
    if (deski) { z.w(-.5, 1.4, 1.52, 0, () => deska(z, 1.4, .43, '#3f8fc4', '#dfe5a0', '#26262b', {nos: 3.2, ogon: 3.2, n: 6, lyzka: .07}), {rx: -74}); z.w(-.5, -1.42, 1.56, 0, () => { deska(z, 1.62, .56, '#efeade', '#d7d2c6', '#c2432f', {n: 8}); z.blisko(() => z.box(-.5, 0, .047, .3, .34, .01, {c: '#55565e'})); }, {rx: 74}); }
    z.rura([[-.9, 0, 2.72], [-1.6, .2, 2.56], [-2.02, .5, 2.42], [-2.04, .52, 1.5], [-2.06, .5, .98]], .014, 4, {c: '#dfe44a', bezk: 1}); z.blisko(() => { for (let k = 0; k < 3; k++) z.rura(Array.from({length: 9}, (_, i) => [-2.1 + cos(i / 4 * PI + k) * (.2 + k * .04), .5 + sin(i / 4 * PI + k) * (.16 + k * .03), .95 + k * .012]), .012, 3, {c: '#dfe44a', bezk: 1}); });
    for (const x of [-1.75, .55]) odbijacz(z, x, -1.4, .5);
  });
  const kier = r.kosc(ka, [.34, -.62, .98], z => { z.w(0, 0, 0, 0, () => { z.rura(Array.from({length: 11}, (_, i) => [0, cos(i / 5 * PI) * .17, sin(i / 5 * PI) * .17]), .018, 5, me('#1e1e23', {bezk: 1})); z.belka([0, -.16, 0], [0, .16, 0], .03, me(CZ)); z.belka([0, 0, 0], [0, 0, -.16], .03, me(CZ)); z.belka([0, 0, 0], [.12, 0, -.03], .035, me(CZ)); }); }); kier.ry = -.42;
  const l = {rz: r, x: 0, y: 0, kat: 0, t: 0, nos: 0, przechyl: 0, sk: 0, PUNKTY, OBRYS, WYM, szklo: SZ.mesh(70)}; l.szklo.matrixAutoUpdate = false; l.szklo.frustumCulled = false;
  l.ustaw = (x, y, kat) => { l.x = x; l.y = y; l.kat = kat; l.update(0); return l; };
  l.update = (dt, {predkosc = 0, skret = 0} = {}) => {
    l.t += dt; const t = l.t, v = min(1, abs(predkosc) / 9), k = min(1, dt * 2.2), sp = 1 - v * .6; l.nos += ((v > .12 ? 5.5 * sin(PI * min(1, v * 1.25)) + 1.5 * v : 0) - l.nos) * k; l.przechyl += (skret * 11 * v - l.przechyl) * k; l.sk += (skret - l.sk) * min(1, dt * 6);
    r.ustaw(l.x, l.y, WODA + .012 + sin(t * 1.25) * .022 * sp + sin(t * 2.1 + 1) * .01 + v * .14, l.kat * RAD, -(l.nos + sin(t * .9 + .6) * .45 * sp) * RAD, (-l.przechyl + sin(t * 1.05) * .9 * sp) * RAD); kier.rx = l.sk * 1.9; ka.licz(R.buf || TYM); l.szklo.matrix.copy(ka.M); l.szklo.matrixWorldNeedsUpdate = true; return l;
  };
  l.punkt = (x, y, z) => { ka.licz(R.buf || TYM); const p = ka.punkt(x, y, z); return [p.x + OX, OY - p.z, p.y]; };
  l.miejsce = n => { const [x, y, z, a] = PUNKTY[n], p = l.punkt(x, y, z); return {x: p[0], y: p[1], z: p[2], kat: l.kat + a}; };
  return l;
}
