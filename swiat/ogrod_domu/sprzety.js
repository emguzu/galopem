 
import {Zbior, PI, TAU, sin, cos, abs, mix, hypot, floor, atan2} from '../miejsca/baza.js';
import {O, KAT, KAT_LEZ, ZT, ZP, DACH, LEZANKI, FOTELE, MISA, BLAT, STOL, DONICE, SCIEZKA, SZER_SC, ODNOGA, PIASKOWNICA, HUSTAWKA, PIEC, naPlan, zPlanu} from './uklad.js';
import {zDachu, OCYNK, GRAFIT, MODRZEW} from './taras.js';
import {ZRASZACZ} from './woda.js';
import {GORNA, SZER_G} from './skarpa_uklad.js';

const kulka = (z, x, y, h, r, c) => z.tocz(x, y, h, [[0, -r], [r * .87, -r * .4], [r * .87, r * .4], [0, r]], 5, {c, j: .14});
const daszek = y => abs(y) / .85 * 1.1;

 
function kamyk(z, H, x, y, r) {
  const n = 5, a0 = z.los(0, TAU), g = H(x, y), c = z.z('#aba9a6', '#9c9a98', '#b8afa3', '#a89a92', '#8f9294'), k = z.los(.72, 1), P = Array.from({length: n}, (_, i) => { const a = a0 + i / n * TAU, q = r * z.los(.85, 1.12); return [x + cos(a) * q, y + sin(a) * q * k, g + .004]; }), s = [x, y, g + r * .24];
  for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n], ex = (p[0] + q[0]) / 2 - x, ey = (p[1] + q[1]) / 2 - y; z.wiel([p, q, s], {c, t: 'gladkie', ton: 1 + (ex * .6 - ey * .4) / r * .12}); }
}

function naTarasie(z) {
  const tek = {c: '#b98a5c', t: 'belka'};
   
  LEZANKI.forEach(([u, v], nr) => z.w(u, v, ZT, KAT_LEZ - KAT, () => {
    for (const s of [-.31, .31]) z.box(0, s, .22, 1.92, .05, .07, tek);
    for (const x of [-.8, .75]) for (const s of [-.3, .3]) z.box(x, s, 0, .06, .06, .24, tek);
    z.box(.3, 0, .25, 1.3, .6, .03, {c: '#b98a5c', t: 'deski'}); const mat = nr === 1 ? '#e8c9b4' : '#efe6d2';
    z.fbox(.3, 0, .28, 1.3, .58, .09, .03, {c: mat, j: .04}); z.w(-.36, 0, .33, 0, () => z.fbox(-.32, 0, -.03, .66, .58, .09, .03, {c: mat, j: .04}), {ry: 38});
    z.w(-.75, 0, .72, 0, () => z.fbox(0, 0, 0, .2, .46, .1, .035, {c: ['#c9604a', '#6f98a0', '#e0a94e'][nr]}), {ry: 38});
    if (nr === 0) z.blisko(() => { z.box(.35, .08, .375, .2, .15, .03, {c: '#3f6a78', rz: 20}); z.box(.35, .08, .4, .19, .14, .008, {c: '#f3ead6', rz: 20}); });
    if (nr === 2) z.blisko(() => { z.box(.75, 0, .37, .3, .62, .025, {c: '#7fa9ad'}); z.quad([.6, .33, .1], [.9, .33, .1], [.9, .33, .39], [.6, .33, .39], {c: '#7fa9ad', dwa: 1}); });
  }));
  z.blisko(() => {  
    const u = 2.55, v = 2.45; z.walec(u, v, ZT, .2, .42, 9, {c: '#c79c6c', t: 'kora', gora: '#e0bd8b'}, .22); z.tocz(u, v, ZT + .42, [[.04, 0], [.11, .02], [.13, .07], [.1, .06], [0, .05]], 9, {c: '#f1e8d6'});
    for (let i = 0; i < 5; i++) kulka(z, u + cos(i * 1.3) * .06, v + sin(i * 1.3) * .06, ZT + .49, .028, '#cc2f2a'); z.tocz(u + .12, v - .11, ZT + .42, [[.03, 0], [.038, .12]], 7, {c: '#f0c25a'});
  });
   
  const m = MISA; z.box(m.u, m.v, ZT, 1.3, 1.3, .025, {c: '#8f8a83', t: 'kamien'});
  z.tocz(m.u, m.v, ZT + .12, [[.12, 0], [.34, .06], [m.r, .22], [m.r + .02, .25], [m.r - .04, .24], [.3, .12], [0, .1]], 14, {c: '#5b4a44', t: 'rdza'});
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3; z.box(m.u + cos(a) * .24, m.v + sin(a) * .24, ZT, .05, .05, .16, {c: GRAFIT}); }
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + .4; z.bal([m.u + cos(a) * .3, m.v + sin(a) * .3, ZT + .3], [m.u - cos(a) * .04, m.v - sin(a) * .04, ZT + .46], .045, {}, .04, 6); }
  z.zar(() => { for (let i = 0; i < 6; i++) z.glaz(m.u + z.los(-.16, .16), m.v + z.los(-.16, .16), ZT + .27, .07, .06, .05, {d: 0, c: '#ff7a2a', t: 'gladkie'}); });
  for (const [u, v, k] of FOTELE) z.w(u, v, ZT, k, () => {
    const f = {c: '#4a4541', t: 'plecionka', j: .06}; z.box(0, 0, 0, .7, .7, .3, f); for (const s of [-.3, .3]) z.box(0, s, .28, .7, .11, .28, f); z.fbox(-.3, 0, .28, .12, .7, .46, .03, f);
    z.fbox(.05, 0, .3, .54, .5, .12, .04, {c: '#e2d6bf', j: .04}); z.fbox(-.2, 0, .42, .13, .42, .34, .04, {c: z.z('#c9604a', '#d99a4a', '#6f98a0'), ry: -12});
  });
   
  DONICE.forEach(([u, r], i) => { const v = .1;
    if (i % 3 === 0) z.tocz(u, v, ZP, [[r * .62, 0], [r * .92, .42], [r, .44], [r, .52], [r * .86, .52], [r * .8, .45, '#4b382b'], [0, .45]], 12, {c: '#b9693f', t: 'glina'});
    else if (i % 3 === 1) z.tocz(u, v, ZP, [[r * .8, 0], [r * .92, .4], [r * .96, .42], [r * .88, .42], [r * .84, .36, '#4b382b'], [0, .36]], 12, {c: OCYNK, t: 'metal'});
    else z.box(u, v, ZP, r * 1.9, r * 1.3, .4, {c: '#9d968b', t: 'kamien', zw: [1.04, 1.06], gora: {c: '#4b382b', t: 'gladkie'}}); });
   
  const [pu, pv] = zPlanu(PIEC.x, PIEC.y), hA = zDachu(DACH.vA) - .1;
  for (const [a, e, zw] of [[[DACH.slupy[3], DACH.vA, hA], [pu, pv, 2.2], .3], [[-.05, DACH.vA, hA], [-2.2, -7.6, 2.2], .35]]) {
    const n = 13, L = Array.from({length: n + 1}, (_, i) => { const t = i / n; return [mix(a[0], e[0], t), mix(a[1], e[1], t), mix(a[2], e[2], t) - sin(t * PI) * zw]; }); z.blisko(() => z.rura(L, .008, 3, {c: '#3a3330', bezk: 1}));
    for (let i = 1; i < n; i++) z.zar(() => z.tocz(L[i][0], L[i][1], L[i][2] - .1, [[0, 0], [.048, .05], [0, .1]], 4, {c: '#ffd58c', ton: 1})); const q = L[n >> 1]; z.zar(() => 0, q[0], q[1], q[2], {kolor: '#ffc06a', r: 7, moc: .9});
  }
  for (const [u, v] of [[.45, 4.15], [10.4, 3.75], [1.2, 8.05]]) {  
    z.box(u, v, ZT, .2, .2, .04, {c: GRAFIT}); z.blisko(() => { for (const [a, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) z.box(u + a * .085, v + q * .085, ZT + .04, .02, .02, .28, {c: GRAFIT}); }); z.box(u, v, ZT + .32, .2, .2, .05, {c: GRAFIT, zw: [.5, .5]}); z.zar(() => z.tocz(u, v, ZT + .05, [[.045, 0], [.045, .16], [0, .19]], 7, {c: '#ffe0a0', ton: 1}));
  }
}

function naPlacu(z) {
  const tek = {c: '#b98a5c', t: 'belka'}, deska = {c: '#b48656', t: 'deski', spod: 1};
   
  const s = STOL; for (const e of [-1.15, 1.15]) for (const f of [-1, 1]) z.belka([s.u + e, s.v + f * .36, ZP], [s.u + e, s.v - f * .2, ZP + .72], .07, tek, .06); z.box(s.u, s.v, ZP + .72, 2.9, .92, .05, deska);
  for (const f of [-1, 1]) { z.box(s.u, s.v + f * .82, ZP + .42, 2.7, .32, .05, deska); for (const e of [-1.1, 1.1]) z.box(s.u + e, s.v + f * .82, ZP, .07, .28, .42, tek); }
  z.plama(s.u, s.v, 1.7, 1.2, 0, .55); z.box(s.u, s.v, ZP + .772, 2.0, .42, .006, {c: '#e9e2cf', j: .02});
  z.blisko(() => { const h = ZP + .78; z.tocz(s.u - .3, s.v, h, [[.09, 0], [.17, .09], [.15, .08], [0, .05]], 10, {c: '#6f98a0'}); for (let i = 0; i < 6; i++) kulka(z, s.u - .3 + cos(i) * .08, s.v + sin(i) * .08, h + .1, .04, i % 3 ? '#cf3b2b' : '#e8b33c');
    z.tocz(s.u + .35, s.v + .05, h, [[.07, 0], [.09, .1], [.05, .2], [.055, .24]], 9, {c: '#dfe9e4'}); z.X.dom.krzyz(z, 'klosy', s.u + .35, s.v + .05, h + .18, 2, .34, .26, '#9d7fc0', {w: .05, dol: .7});
    z.box(s.u + .85, s.v - .05, h, .3, .18, .02, {c: '#c79c6c', t: 'belka', rz: 15}); z.glaz(s.u + .85, s.v - .05, h + .06, .13, .075, .06, {d: 1, c: '#c78a48', t: 'gladkie', nr: 2}); for (const [a, b] of [[-.9, .25], [-.9, -.25], [.1, .28], [.1, -.28]]) z.tocz(s.u + a, s.v + b, h, [[.1, 0], [.12, .012], [0, .01]], 9, {c: '#f3ecdf'}); });
   
  const b = BLAT; z.w(b.u, b.v, ZP, 0, () => {
    for (const x of [-.9, .9]) z.box(x, 0, 0, .3, .62, .84, {c: '#b98368', t: 'mur'}); z.box(0, 0, .84, 2.25, .72, .06, deska); z.box(0, 0, .3, 1.5, .58, .03, tek);
    for (let i = 0; i < 9; i++) { const x = -.6 + (i % 5) * .28 + (i > 4 ? .14 : 0), h = .41 + (i > 4 ? .15 : 0); z.bal([x, -.27, h], [x, .27, h], .075, {j: .3}, .075, 6); }
    z.blisko(() => { z.box(-.6, 0, .9, .44, .3, .03, {c: '#caa06d', t: 'belka'}); z.glaz(-.66, .02, .97, .14, .1, .07, {d: 1, c: '#c78a48', t: 'gladkie', nr: 4}); z.tocz(.05, .08, .9, [[.12, 0], [.2, .1], [.18, .09], [0, .05]], 10, {c: '#efe6d2'}); for (let i = 0; i < 7; i++) kulka(z, .05 + cos(i * 2.1) * .1, .08 + sin(i * 2.1) * .1, 1.0, .045, z.z('#d23b2a', '#d8512e', '#ecb63f'));
      z.tocz(.6, -.05, .9, [[.07, 0], [.1, .1], [.06, .22], [.075, .28]], 9, {c: '#dfe9e4'}); z.tocz(.86, .12, .9, [[.035, 0], [.045, .11]], 7, {c: '#f2cf6a'}); for (let i = 0; i < 4; i++) z.rura([[-.98 + i * .1, .37, .82], [-.98 + i * .1, .39, .55]], .012, 4, {c: GRAFIT}); z.quad([.35, -.365, .5], [.65, -.365, .5], [.65, -.365, .86], [.35, -.365, .86], {c: '#e6dcc6', dwa: 1}); });
    z.plama(0, 0, 1.3, .6, 0, .6);
  });
}

function sciezka(z, H) {  
  for (let i = 0; i < 10; i++) for (const [v0, v1] of [[-1.15, -.02], [-2.3, -1.15]]) { const p = (u, v) => { const [x, y] = naPlan(u, v); return [x, y, H(x, y) + .035]; }, u0 = -3 + i * 1.45, u1 = u0 + 1.45; z.quad(p(u0, v0), p(u1, v0), p(u1, v1), p(u0, v1), {c: '#b08a74', t: 'mur', rz: 2, j: .12}); }
  const L = [], dodaj = (P, w) => { for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], l = hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s < l; s += .46) L.push([mix(a[0], b[0], s / l), mix(a[1], b[1], s / l), atan2(b[1] - a[1], b[0] - a[0]), w]); } }; dodaj(SCIEZKA, SZER_SC); dodaj(ODNOGA, 1.1); dodaj(GORNA, SZER_G);
  z.blisko(() => L.forEach(([x, y, k, w], q) => { const m = floor(w / .42); for (let j = 0; j < m; j++) { const e = (j + .5 + (q % 2) * .4 - .2) * w / m - w / 2 + z.los(-.05, .05), s = z.los(-.06, .06); kamyk(z, H, x - sin(k) * e + cos(k) * s, y + cos(k) * e + sin(k) * s, z.los(.175, .25)); } }));
}

function piaskownica(z) {  
  const b = PIASKOWNICA.b / 2, tek = {c: '#b98a5c', t: 'belka'}, d = (x, y) => [x, y, 1.6 - daszek(y) * .16]; for (const e of [-1, 1]) { z.box(e * b, 0, -.05, .16, b * 2 + .16, .27, tek); z.box(0, e * b, -.05, b * 2, .16, .27, tek); z.box(e * b, 0, .2, .06, .06, 1.35, tek); }
  z.quad([-b, -b, .13], [b, -b, .13], [b, b, .13], [-b, b, .13], {c: '#dfc08a', t: 'gladkie'}); z.glaz(.2, .25, .1, .42, .36, .16, {d: 1, c: '#e2c48e', t: 'gladkie', nr: 3});
  z.quad(d(-1, -.85), d(1, -.85), d(1, 0), d(-1, 0), {c: '#2f62bd', dwa: 1, j: .06}); z.quad(d(-1, 0), d(1, 0), d(1, .85), d(-1, .85), {c: '#2f62bd', dwa: 1, j: .06}); z.belka([-1, 0, 1.58], [1, 0, 1.58], .05, tek);
  z.blisko(() => { z.tocz(-.35, -.3, .13, [[.09, 0], [.12, .2], [.1, .19]], 8, {c: '#e5533c'}); z.box(-.1, -.5, .14, .32, .07, .03, {c: '#f0c23c', rz: 30}); z.tocz(.45, -.35, .13, [[.12, 0], [.09, .1], [0, .11]], 6, {c: '#3f9a6a'}); }); z.plama(0, 0, 1.1, 1.1, 0, .55);
}

function hustawka(z) {  
  const o = {c: [.92, 1.04, 1.14], t: 'gladkie', j: .05, kon: '#c3cfd8'}, h = 2.5, X = 2.02, R = .92, no = (e, f, q) => [e * (X + .12 * (1 - q / h)), f * R * (1 - q / h), q];
  z.belka([-X - .85, 0, h], [X + .06, 0, h], .085, o, .1); z.belka([-X - .85, -.02, h - .1], [-X, -.02, h - .1], .05, o);
  for (const e of [-1, 1]) { for (const f of [-1, 1]) { z.belka(no(e, f, h), no(e, f, -.08), .08, o); z.blisko(() => { const a = no(e, f, h - .06); z.belka([e * X, 0, h - .05], [a[0] - e * .3, 0, h - .05], .05, o, .02); }); } z.belka(no(e, -1, .42), no(e, 1, .42), .06, o); }
  z.belka([X + .03, -.62, 1.52], [X + .03, .74, 1.52], .06, o); z.belka([X + .3, -.62, 1.52], [X + .3, .74, 1.52], .06, o); for (const f of [-.6, .72]) z.belka([X, f, 1.5], [X + .32, f, 1.5], .05, o);  
  for (const f of [-.24, .2]) z.belka([X + .08, f, .42], [X + .03, f, 1.5], .05, o); for (const q of [.63, .84, 1.05, 1.26]) z.belka([X + .06, -.24, q], [X + .06, .2, q], .045, {...o, bezk: 1}, .03);  
  const lina = (x, y, a, b, c = '#c9d2d6', z0 = .55, g = .024) => z.do_('tkanina', () => z.quad([a, b, z0], [a + g, b, z0], [x + g, y, h - .05], [x, y, h - .05], {c, dwa: 1, n: [1, 2], fal: (_, w) => (1 - w) * .7}));
  for (const x of [-.3, .3]) for (const y of [-.32, .32]) lina(-.05 + x * .7, 0, -.05 + x * 1.7, y * 1.25); for (const x of [-1.36, -.98]) lina(x, 0, x, 0); for (const x of [1.0, 1.36]) lina(x + (x < 1.2 ? -.08 : .08), 0, x, 0, '#f2c02e', .8, .03);
  z.do_('tkanina', () => { const r = .56, y = .13;
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, b = (i + 1) / 12 * TAU, p = (q, k, d) => [-.05 + cos(q) * r * k, sin(q) * r * k, .55 + d]; z.quad(p(a, 1.12, -.01), p(b, 1.12, -.01), p(b, .96, .09), p(a, .96, .09), {c: '#df3440', dwa: 1, fal: () => .7}); z.wiel([p(a, 1, .02), p(b, 1, .02), [-.05, 0, .47]], {c: '#3b3636', dwa: 1}); const W = z.K.tkanina.w; for (let e = 1; e <= 6; e++) W[W.length - e] = .7; }
    z.quad([-1.4, -y, .52], [-.92, -y, .52], [-.92, y, .52], [-1.4, y, .52], {c: '#df3440', dwa: 1, fal: () => .8});
    const kb = (a, b, c, d, k) => z.quad(a, b, c, d, {c: k, dwa: 1, fal: () => .75}), k0 = .98, k1 = 1.4; kb([k0, -.15, .55], [k1, -.15, .55], [k1, .16, .52], [k0, .16, .52], '#df3440'); kb([k0, .16, .52], [k1, .16, .52], [k1 - .03, .24, .95], [k0 + .03, .24, .95], '#e8434a'); kb([k0, -.15, .55], [k0, .18, .53], [k0, .2, .78], [k0, -.17, .72], '#c92c36'); kb([k1, -.15, .55], [k1, .18, .53], [k1, .2, .78], [k1, -.17, .72], '#c92c36'); kb([k0, -.17, .66], [k1, -.17, .66], [k1, -.17, .76], [k0, -.17, .76], '#f2c02e');
    const x = -X - .72, K = [[.03, h - .1], [.17, 1.75], [.31, 1.0], [.33, .72], [.05, .36]], nb = 8; for (let i = 0; i < nb; i++) { const a = i / nb * TAU, b = (i + 1) / nb * TAU; for (let j = 0; j < 4; j++) { if (i === 5 && (j === 1 || j === 2)) continue; z.quad([x + cos(a) * K[j + 1][0], sin(a) * K[j + 1][0], K[j + 1][1]], [x + cos(b) * K[j + 1][0], sin(b) * K[j + 1][0], K[j + 1][1]], [x + cos(b) * K[j][0], sin(b) * K[j][0], K[j][1]], [x + cos(a) * K[j][0], sin(a) * K[j][0], K[j][1]], {c: j === 2 ? '#a9dd3a' : '#3f9fe0', dwa: 1, fal: (_, w) => (1 - (K[j + 1][1] + (K[j][1] - K[j + 1][1]) * w) / h) * .8}); } }
  }); z.plama(0, 0, 2.2, .7, 0, .35);
}

export function sprzety(H, X) {
  const z = new Zbior('ogrod_sprzety', {zasieg: 120, bliz: 10, prog: 13}); z.X = X; const zP = new Zbior('ogrod_piaskownica', {zasieg: 90, bliz: 11, prog: 14}), zH = new Zbior('ogrod_hustawka', {zasieg: 150, bliz: 18, prog: 20}), zK = new Zbior('ogrod_kuchnia', {zasieg: 90, bliz: 7, prog: 11}); zK.X = X; z.reszta = [zP, zH, zK]; zK.w(O[0], O[1], 0, KAT, () => naPlacu(zK)); z.w(O[0], O[1], 0, KAT, () => naTarasie(z)); { const s = new Zbior('ogrod_sciezka', {zasieg: 60, bliz: 5, prog: 60}); sciezka(s, H); z.sciezka = s; }
  zP.w(PIASKOWNICA.x, PIASKOWNICA.y, H(PIASKOWNICA.x, PIASKOWNICA.y), PIASKOWNICA.kat, () => piaskownica(zP)); zH.w(HUSTAWKA.x, HUSTAWKA.y, H(HUSTAWKA.x, HUSTAWKA.y), HUSTAWKA.kat, () => hustawka(zH));
  const [x, y] = ZRASZACZ, g = H(x, y); z.box(x, y, g, .3, .06, .04, {c: '#4b7f55'}); z.box(x, y, g, .06, .3, .04, {c: '#4b7f55'});  
  z.blisko(() => { z.rura([[x, y, g + .04], [x, y, g + .22]], .02, 6, {c: '#d8b13c', t: 'metal'}); z.rura(Array.from({length: 13}, (_, i) => { const t = i / 12, [a, b] = naPlan(9.6 + (1 - t) * 2.3, 10.1), px = mix(x, a, t) + sin(t * 7) * .8, py = mix(y, b, t) + cos(t * 6) * .5; return [px, py, H(px, py) + .03]; }), .022, 5, {c: '#4f8f56', bezk: 1}); });
  return z;
}
