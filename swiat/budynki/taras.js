



import * as T from '../../lib/three.module.js';
import {Budynek, OX, OY} from '../kit.js';
import {PX, PY, KAT, Z0, zGrunt} from './dwor.js';
import {zLod, sciana, polac} from './lod.js';
import {PT, PB, DNO, MUR, T0, SCHODY, ZEJSCIE, DONICE, SKRZYNIE, YSKRZ, STOL, SOFA, POWIERZCHNIE, KOLIZJE, naPlan} from './taras_grunt.js';
export {SCHODY, ZEJSCIE, POWIERZCHNIE, KOLIZJE, pokladTarasu, kolizjaTarasu, gruntTarasu, naTarasie} from './taras_grunt.js';
export const CAD = {dx: 0, dy: 0, dz: -2.34, skala: .001, obrot: 0};
const Z = c => c / 1000 + CAD.dz, YS = -8.19, ul = (a, b, t) => a + (b - a) * t;


const sub = (a, b) => a.map((v, i) => v - b[i]), kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nor = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const przekrojI = (w, h) => { const s = .005, p = .011; return [[-w / 2, 0], [w / 2, 0], [w / 2, p], [s, p], [s, h - p], [w / 2, h - p], [w / 2, h], [-w / 2, h], [-w / 2, h - p], [-s, h - p], [-s, p], [-w / 2, p]]; };
const przekrojC = (w, h) => [[-w / 2, 0], [w / 2, 0], [w / 2, .011], [-w / 2 + .008, .011], [-w / 2 + .008, h - .011], [w / 2, h - .011], [w / 2, h], [-w / 2, h]];
const przekrojO = (w, h) => Array.from({length: 6}, (_, i) => [w / 2 * Math.cos(i * Math.PI / 3), h / 2 + h / 2 * Math.sin(i * Math.PI / 3)]);
const KOL = new Map(), kol = c => { if (!KOL.has(c)) KOL.set(c, new T.Color(c)); return KOL.get(c); };
let ziarno = 3; const los = () => (ziarno = Math.imul(ziarno, 48271) % 2147483647, (ziarno & 0x7fffffff) / 2147483647), roz = (a, b) => a + (b - a) * los(), wyb = L => L[los() * L.length | 0];
class Bryla {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  q(P, k, uv) {
    const o = this.p.length / 3, N = nor(kr(sub(P[1], P[0]), sub(P[2], P[0])));
    P.forEach((v, j) => { this.p.push(...v); this.n.push(...N); this.u.push(...(uv ? uv[j] : [v[0], v[1]])); const c = kol(Array.isArray(k) ? k[j] : k); this.c.push(c.r, c.g, c.b); });
    this.i.push(o, o + 1, o + 2); if (P.length > 3) this.i.push(o, o + 2, o + 3); return this;
  }

  k(x0, y0, z0, x1, y1, z1, k, bez = '') {
    const v = (a, b, c) => [a ? x1 : x0, b ? y1 : y0, c ? z1 : z0], S = {d: [[0, 1, 0], [1, 1, 0], [1, 0, 0], [0, 0, 0]], g: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], l: [[0, 1, 0], [0, 0, 0], [0, 0, 1], [0, 1, 1]], p: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], f: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], t: [[1, 1, 0], [0, 1, 0], [0, 1, 1], [1, 1, 1]]};
    for (const s in S) if (!bez.includes(s)) this.q(S[s].map(a => v(...a)), k); return this;
  }

  pret(A, B, w, h, k, {profil = '', czapki = 0, sr = .5} = {}) {
    const d = nor(sub(B, A)), s = nor(kr(d, Math.abs(d[2]) > .99 ? [0, 1, 0] : [0, 0, 1])), u = kr(s, d), P = profil === 'I' ? przekrojI(w, h) : profil === 'C' ? przekrojC(w, h) : profil === 'O' ? przekrojO(w, h) : [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]];
    const f = (Q, [a, b]) => [0, 1, 2].map(j => Q[j] + s[j] * a + u[j] * (b - h * sr)); P.forEach((a, i) => { const b = P[(i + 1) % P.length]; this.q([f(A, a), f(A, b), f(B, b), f(B, a)], k); });
    if (czapki && !profil) { this.q([0, 3, 2, 1].map(i => f(A, P[i])), k); this.q([0, 1, 2, 3].map(i => f(B, P[i])), k); }
    if (czapki && profil === 'O') for (const Q of [A, B]) { this.q([0, 1, 2, 3].map(i => f(Q, P[i])), k); this.q([0, 3, 4, 5].map(i => f(Q, P[i])), k); } return this;
  }
  walec(x, y, z, r, h, r2, k, n = 10) { for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, P = (t, q, zz) => [x + q * Math.cos(t), y + q * Math.sin(t), zz]; this.q([P(a, r, z), P(b, r, z), P(b, r2, z + h), P(a, r2, z + h)], k); this.q([[x, y, z + h], P(a, r2, z + h), P(b, r2, z + h)], k); } return this; }
  siatka(m, nazwa, M4, cien = true) {
    const g = new T.BufferGeometry(), F = (a, n) => new T.Float32BufferAttribute(a, n); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); if (m.map) g.setAttribute('uv', F(this.u, 2)); if (m.vertexColors) g.setAttribute('color', F(this.c, 3)); g.setIndex(this.i); g.applyMatrix4(M4);
    const o = new T.Mesh(g, m); o.name = nazwa; o.castShadow = cien; o.receiveShadow = true; return o;
  }
}


const M = {}, STAL = '#50575d', KRATA = '#dfe5e6', OCYNK = '#a9b1b4', NOSEK = '#f1f4f2', BETON = '#aeaaa0', CZAPA = '#c9c5b9', BLACHA = '#b4b8ba', DESKA = '#8f8682', DACH = '#4b5257', DACH2 = '#3d4448', FUGA = '#6b655a', KAMIEN = ['#a09a8e', '#938c80', '#aca598', '#89847a', '#b0a591'];
function plotno(w, h, f, powt) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (powt) t.wrapS = t.wrapT = T.RepeatWrapping; return t; }
function materialy() {
  if (M.stal) return; const lam = (n, o) => { const m = new T.MeshLambertMaterial(o); m.name = 'taras_' + n; return m; };
  M.stal = lam('stal', {vertexColors: true, side: T.DoubleSide});
  M.deski = lam('deski', {vertexColors: true, map: plotno(512, 512, (g, w, h) => {
    ziarno = 21;
    for (let i = 0; i < 8; i++) {
      const y = i * h / 8, t = 1 + roz(-.09, .09); g.fillStyle = `rgb(${[214, 164, 116].map(v => v * t | 0)})`; g.fillRect(0, y, w, h / 8);
      for (let j = 0; j < 9; j++) { g.globalAlpha = roz(.08, .28); g.strokeStyle = los() < .7 ? '#8a5a35' : '#f0c896'; g.lineWidth = roz(.6, 2); const q = y + roz(4, h / 8 - 4); g.beginPath(); g.moveTo(0, q); g.bezierCurveTo(w * .3, q + roz(-4, 4), w * .7, q + roz(-4, 4), w, q); g.stroke(); }
      g.globalAlpha = 1; g.fillStyle = '#6d4527'; g.fillRect(roz(0, w), y, 1.5, h / 8); g.fillStyle = '#4a2e1c'; g.fillRect(0, y, w, 2.6);
    }
  }, 1)});
  M.krata = lam('krata', {vertexColors: true, map: plotno(128, 128, (g, w, h) => {
    g.fillStyle = '#6b757b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { g.fillStyle = '#4b545a'; g.fillRect(i * 32 + 10, 0, 9, h); } for (let i = 0; i < 4; i++) { g.fillStyle = '#e3e9ea'; g.fillRect(0, i * 32, w, 7); } for (let i = 0; i < 4; i++) { g.fillStyle = '#ffffff'; g.fillRect(i * 32, 0, 10, h); }
  }, 1)});
  M.zwir = lam('zwir', {vertexColors: true, map: plotno(256, 256, (g, w, h) => {
    ziarno = 91; g.fillStyle = '#8f8676'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1100; i++) { const x = los() * w, y = los() * h, a = roz(3, 7.5), b = a * roz(.6, .95), o = roz(0, 3), c = roz(.72, 1.18), q = wyb([[178, 168, 150], [160, 152, 140], [196, 184, 160], [148, 146, 144]]); for (const X of [x, x - w, x + w]) for (const Y of [y, y - h, y + h]) { if (X < -9 || X > w + 9 || Y < -9 || Y > h + 9) continue; g.fillStyle = '#6a6256'; g.beginPath(); g.ellipse(X + 1, Y + 1.4, a, b, o, 0, 7); g.fill(); g.fillStyle = `rgb(${q.map(v => Math.min(255, v * c) | 0)})`; g.beginPath(); g.ellipse(X, Y, a, b, o, 0, 7); g.fill(); } }
  }, 1)}); M.zwir.userData.styl = {ziemia: true, rim: 0};
  M.szklo = lam('szklo', {color: '#a9c6d2', transparent: true, opacity: .2, depthWrite: false, side: T.DoubleSide});
  M.zar = lam('zar', {color: '#ffd79a', emissive: '#ffb45c', emissiveIntensity: 1.15, side: T.DoubleSide}); M.zar.userData.styl = {rim: 0};
  const atlas = plotno(512, 256, (g, w, h) => {
    ziarno = 57;
    for (let i = 0; i < 17; i++) { const a = i * 2.4, r = Math.sqrt(i / 17) * 58, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, b = a + roz(-.5, .5), L = roz(34, 52); for (let j = 0; j < 7; j++) for (const s of j === 6 ? [0] : [-1, 1]) { const t = j / 6 - .4, c = roz(170, 245) | 0; g.save(); g.translate(x + Math.cos(b) * t * L, y + Math.sin(b) * t * L); g.rotate(b + s * 1.05); g.fillStyle = `rgb(${c},${c},${c})`; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(10, -7.5, 24, 0); g.quadraticCurveTo(10, 7.5, 0, 0); g.fill(); g.restore(); } }
    for (let j = 0; j < 24; j++) { const t = j / 23, sz = 48 * Math.pow(1 - t, .75) + 5; for (let i = 0; i < 9; i++) { const x = 384 + roz(-sz, sz), y = 12 + t * 226 + roz(-5, 5), c = roz(165, 255) | 0, rr = 11 - 6 * t; g.fillStyle = `rgb(${c},${c * .97 | 0},${c})`; g.beginPath(); g.ellipse(x, y, rr, rr * .72, roz(-.6, .6), 0, 7); g.fill(); } }
  });
  M.rosl = lam('rosliny', {vertexColors: true, map: atlas, alphaTest: .42}); M.rosl.userData.styl = {wind: {sila: .05, od: 0, do: 6}};
}


const XG = i => -4.962 + 1.0185 * i;
function stopa(s, x, y, a, b, zt) { const g = zGrunt(x, y); s.k(x - a, y - b, g - .3, x + a, y + b, g + zt, BETON, 'd'); return g + zt; }
const tralka = (s, x, y, z0, z1) => { const r = .0123, P = [0, 1, 2].map(i => [x + r * Math.cos(i * 2.0944), y + r * Math.sin(i * 2.0944)]); for (let i = 0; i < 3; i++) { const a = P[i], b = P[(i + 1) % 3]; s.q([[...a, z0], [...b, z0], [...b, z1], [...a, z1]], STAL); } };

function balustrada(s, A, B, zb, plaski = 0) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.round(L / 1.33)), P = t => [ul(A[0], B[0], t), ul(A[1], B[1], t)], po = Math.abs(B[0] - A[0]) > .1, a = po ? .015 : .025, b = po ? .025 : .015;
  for (let i = 0; i <= n; i++) { const [x, y] = P(Math.min(1 - .015 / L, Math.max(.015 / L, i / n))); s.k(x - a, y - b, zb, x + a, y + b, zb + 1.05, STAL, 'dg'); }
  const m = Math.floor((L / n - .03) / .118); for (let i = 0; i < n; i++) for (let j = 1; j <= m; j++) { const [x, y] = P((i + j / (m + 1)) / n); tralka(s, x, y, zb + .085, zb + 1.05); }
  s.pret([...A, zb + .085], [...B, zb + .085], .03, .01, STAL); if (plaski) s.pret([...A, zb + 1.082], [...B, zb + 1.082], .055, .038, STAL, {czapki: 1}); else s.pret([...A, zb + 1.0715], [...B, zb + 1.0715], .057, .057, STAL, {profil: 'O', czapki: 1});
}
function krata(s, kr, x0, y0, z0, x1, y1, z1) {
  const U = (x, y) => [x / .132, y / .132], G = (a, z) => kr.q(a.map(([x, y]) => [x, y, z]), KRATA, a.map(([x, y]) => U(x, y))); G([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z1); G([[x0, y1], [x1, y1], [x1, y0], [x0, y0]], z0); s.k(x0, y0, z0, x1, y1, z1, OCYNK, 'dg');
}
function bieg(s, kr, y0, zg, n, r) {
  const L = .3 * (n - 1), m = r / .3, q = Math.sqrt(1 + m * m), P = (x, y, dz) => [x, y0 + y, zg + m * y + dz];
  for (const [x, k] of [[-1.635, 1], [1.895, -1]]) { const A = P(x, 0, .035 - .09 * q), B = P(x, -L, .035 - .09 * q); s.pret(k > 0 ? B : A, k > 0 ? A : B, .07, .18, STAL, {profil: 'C'}); }
  for (const x of [-.44, .76]) s.pret(P(x, 0, -(r + .043) - .07 * q), P(x, -L, -(r + .043) - .07 * q), .06, .14, STAL);
  for (let i = 0; i < n - 1; i++) { const y = y0 - .3 * i, z = zg - r * (i + 1); krata(s, kr, -1.598, y - .31, z - .04, 1.858, y, z); s.k(-1.598, y - .313, z - .042, 1.858, y - .272, z + .004, NOSEK, 'dt'); }
  for (const x of [-1.645, 1.905]) {
    const ile = Math.floor((L - .095) / .118) + 1; for (let i = 0; i < ile; i++) { const y = -.055 - .118 * i, z = zg + m * y; tralka(s, x, y0 + y, z + .02, z + 1.035); }
    for (let i = 0; i < 3; i++) { const y = -.026 - (L - .052) * i / 2, z = zg + m * y; s.k(x - .015, y0 + y - .025, z - .15, x + .015, y0 + y + .025, z + 1.035, STAL, 'dg'); } s.pret(P(x, .03, 1.05), P(x, -L, 1.05), .057, .057, STAL, {profil: 'O', czapki: 1});
  }
}
function deski(d, x0, y0, x1, y1, z0, z1, k, sp = '#8a7a6c') { // deski wzdluz y (jak w CAD); mapa: 8 desek na 1,248 m; sp = barwa spodu albo '' (bez)
  const U = (a, b) => [b / 2.4, a / 1.248]; d.q([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], k, [U(x0, y0), U(x1, y0), U(x1, y1), U(x0, y1)]); if (sp) d.q([[x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0]], sp, [U(x0, y1), U(x1, y1), U(x1, y0), U(x0, y0)]);
}

function mur(s, k) {
  const Q = ZEJSCIE, yk = T0.yw, xw = k < 0 ? T0.wl : T0.wp, xz = k < 0 ? T0.xl : T0.xp, gora = y => y >= yk ? MUR : ul(Q.gr + .06, MUR, (y - Q.ye) / (yk - Q.ye)), q = (P, c) => s.q(k < 0 ? P : [...P].reverse(), c), a = xw, b = xz;
  q([[a, Q.ye, DNO - .2], [a, YS, DNO - .2], [a, YS, MUR], [a, yk, MUR]], BETON); q([[a, Q.ye, DNO - .2], [a, yk, MUR], [a, Q.ye, gora(Q.ye)]], BETON);
  const e = b + k * .025; q([[e, yk, MUR], [a, yk, MUR], [a, YS, MUR], [e, YS, MUR]], CZAPA); q([[e, Q.ye, gora(Q.ye)], [a, Q.ye, gora(Q.ye)], [a, yk, MUR], [e, yk, MUR]], CZAPA); q([[e, YS, MUR - .06], [e, yk, MUR - .06], [e, yk, MUR], [e, YS, MUR]], CZAPA); q([[e, yk, MUR - .06], [e, Q.ye, gora(Q.ye) - .06], [e, Q.ye, gora(Q.ye)], [e, yk, MUR]], CZAPA);
  s.q([[Math.min(a, b), Q.ye, DNO], [Math.max(a, b), Q.ye, DNO], [Math.max(a, b), Q.ye, gora(Q.ye)], [Math.min(a, b), Q.ye, gora(Q.ye)]], BETON);
  const zd = y => zGrunt(b, y) - .12, f = b - k * .012; for (let i = 0, n = 6; i < n; i++) { const y0 = ul(yk, YS, i / n), y1 = ul(yk, YS, (i + 1) / n); q([[f, y1, zd(y1)], [f, y0, zd(y0)], [f, y0, MUR], [f, y1, MUR]], FUGA); } q([[f, yk, zd(yk)], [f, Q.ye, zd(Q.ye)], [f, Q.ye, gora(Q.ye)], [f, yk, MUR]], FUGA);
  ziarno = 31 + k; for (let w = 0, z = MUR - .075; z > -.75; w++) { const h = [.19, .23, .17][w % 3]; for (let y = Q.ye + .02 - (w % 2) * .2; y < YS - .05;) { const l = roz(.3, .62), y0 = Math.max(y, Q.ye + .02), y1 = Math.min(y + l - .022, YS - .02); y += l; if (y1 - y0 < .1 || z < Math.max(zd(y0), zd(y1))) continue; const g0 = Math.min(z, gora(y0) - .075), g1 = Math.min(z, gora(y1) - .075), dz = z - h + .02; if (g0 < dz + .03 || g1 < dz + .03) continue; const c = wyb(KAMIEN), j = roz(0, .012); q([[b, y1, dz + j], [b, y0, dz], [b, y0, g0 - j], [b, y1, g1]], [c, c, wyb(KAMIEN), c]); } z -= h; }
}
function taras(s, d, kr) {
  const B = SCHODY, Q = ZEJSCIE, zs = PB - .09, bO = {profil: 'I', sr: 0};

  for (const x of [-5.98, 6.24]) { s.k(x - .26, -8.75, DNO, x + .26, YS, DNO + .14, BETON, 'dt'); s.pret([x, -8.42, DNO + .14], [x, -8.42, PB], .22, .22, STAL, {profil: 'I', czapki: 0}); }
  for (const x of [-6.02, 6.28]) { s.k(x - .235, -11.49, DNO, x + .235, -10.99, -.42, BETON, 'd'); s.k(x - .19, -11.43, -.42, x + .19, -11.05, -.4, STAL, 'd'); s.pret([x, -11.24, -.4], [x, -11.24, PB], .3, .3, STAL, {profil: 'I'}); s.k(x - .15, -11.39, PB - .01, x + .15, -11.09, PB + .005, STAL, 'd'); }
  for (const x of [-5.995, 6.255]) { s.k(x - .2, -14.36, DNO, x + .2, -13.96, DNO + .1, BETON, 'd'); s.pret([x, -14.16, DNO + .1], [x, -14.16, PT], .25, .26, STAL, {profil: 'I'}); }

  s.pret([-6.0, -14.16, PT - .27], [6.26, -14.16, PT - .27], .28, .265, STAL, bO); s.pret([-5.87, -11.24, PT - .425], [6.13, -11.24, PT - .425], .2, .2, STAL, bO); s.pret([-5.87, -8.42, PT - .25], [6.13, -8.42, PT - .25], .2, .24, STAL, bO);
  for (const x of [-5.98, 6.24]) s.pret([x, -14.05, PT - .27], [x, -8.31, PT - .27], .135, .27, STAL, bO); for (let i = 0; i < 11; i++) s.k(XG(i) - .04, -14.05, PT - .2, XG(i) + .04, -8.5, PT - .03, STAL, 'gft');
  deski(d, -5.91, -14.03, 6.17, -8.56, PT - .025, PT + .002, DESKA); s.k(-6.0, -8.56, PT - .02, 6.6, YS, PT + .004, BLACHA, 'dt'); s.k(6.31, -9.6, PT - .05, T0.ox0, -8.25, PT + .005, BLACHA);

  s.pret([-5.87, -11.24, PB - .36], [6.13, -11.24, PB - .36], .17, .36, STAL, bO); s.pret([-5.87, -8.42, PB - .25], [6.13, -8.42, PB - .25], .2, .25, STAL, bO); for (const x of [-5.98, 6.24]) s.pret([x, -11.1, PB - .33], [x, -8.31, PB - .33], .16, .33, STAL, bO);
  deski(d, -5.9, -11.15, 6.16, -8.56, PB - .025, PB + .002, DESKA, ''); s.k(-6.0, -8.56, PB - .02, 6.3, YS, PB + .004, BLACHA, 'dt'); { const z = Z(6519), U = (x, y) => [x / 2.4, y / 1.248]; d.q([[-5.9, YS, z], [6.16, YS, z], [6.16, -11.16, z], [-5.9, -11.16, z]], '#f2dcb8', [U(-5.9, YS), U(6.16, YS), U(6.16, -11.16), U(-5.9, -11.16)]); }

  const ramie = (x, y) => { const g = Z(6735), a = .08, P = (yy, h) => [[x - a, yy, g - h], [x + a, yy, g - h], [x + a, yy, g], [x - a, yy, g]], A = P(y, .2), E = P(-12.5, .11); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; s.q([A[i], A[j], E[j], E[i]].reverse(), STAL); } s.q(E, STAL); }; for (let i = 0; i < 11; i++) ramie(XG(i), -11.32); ramie(-6.02, -11.39); ramie(6.28, -11.39);
  for (const y of [-12.08, -11.75]) s.pret([-6.75, y, Z(6750)], [7.01, y, Z(6750)], .035, .035, STAL);
  for (const [x, k] of [[-6.72, 1], [6.98, -1]]) { const y0 = -12.46, y1 = -11.27, g = stopa(s, x, (y0 + y1) / 2, .15, .72, .03); for (const y of [y0, y1]) s.k(x - .025, y - .04, g - .1, x + .025, y + .04, Z(6720), STAL, 'd'); const n = 13; for (let i = 0; i < n; i++) { const z = ul(g + .35, Z(6600), i / (n - 1)); s.pret([x, y0, z], [x, y1, z], .018, .018, STAL); } for (const z of [Z(3900), Z(6600)]) s.pret([x, y1, z], [x + k * .6, y1, z], .05, .06, STAL); }

  balustrada(s, [-6.008, -14.21], [-1.665, -14.21], PT); balustrada(s, [1.925, -14.21], [6.268, -14.21], PT); balustrada(s, [-5.98, -14.178], [-5.98, -11.41], PT); balustrada(s, [6.24, -14.178], [6.24, -11.41], PT); balustrada(s, [-5.98, -11.07], [-5.98, -8.55], PT); balustrada(s, [6.24, -11.07], [6.24, -9.65], PT); balustrada(s, [6.265, -9.66], [6.72, -9.66], PT);
  balustrada(s, [-6.008, -11.24], [6.268, -11.24], PB, 1); for (const x of [-5.98, 6.24]) balustrada(s, [x, -11.2], [x, -8.21], PB, 1);
  bieg(s, kr, B.yg, PT, B.n, B.r); s.k(-1.82, B.yf - .5, B.gr - .3, 2.08, B.yf + .42, B.gr + .015, BETON, 'd');

  mur(s, -1); mur(s, 1); s.k(T0.xl + .03, -8.26, DNO, -6.04, -8.1, MUR - .012, BETON, 'd'); s.k(6.55, -8.26, DNO, T0.xp - .03, YS + .01, MUR - .012, BETON, 'd'); 
  for (let i = 0; i < Q.n; i++) { const y1 = T0.yw - .3 * i, y0 = y1 - .3, z = DNO + Q.r * (i + 1), x0 = T0.wl, x1 = T0.zx1; s.q([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], i % 2 ? '#c6c2b6' : '#bdb9ad'); s.q([[x1, y1, z - Q.r], [x0, y1, z - Q.r], [x0, y1, z], [x1, y1, z]], '#a19d92'); s.q([[x1, y1 - .035, z + .002], [x0, y1 - .035, z + .002], [x0, y1, z + .002], [x1, y1, z + .002]].reverse(), '#dcd8cc'); }
  { const a = T0.zx1, b = T0.kx1, y0 = Q.ye, y1 = T0.yw, h = y => ul(Q.gr + .05, DNO + .2, (y - y0) / (y1 - y0)); s.q([[a, y1, DNO], [a, y0, DNO], [a, y0, h(y0)], [a, y1, h(y1)]], BETON); s.q([[b, y0, DNO], [b, y1, DNO], [b, y1, h(y1)], [b, y0, h(y0)]], BETON); s.q([[a, y0, h(y0)], [b, y0, h(y0)], [b, y1, h(y1)], [a, y1, h(y1)]], CZAPA); s.q([[b, y1, DNO], [a, y1, DNO], [a, y1, h(y1)], [b, y1, h(y1)]], BETON);
    const x = T0.zx1 - .11, zp = y => DNO + Q.r + Q.r / .3 * (y1 - .15 - y); for (const i of [0, Q.n >> 1, Q.n - 1]) { const y = y1 - .15 - .3 * i; s.k(x - .024, y - .024, zp(y), x + .024, y + .024, zp(y) + .92, STAL, 'dg'); } for (const [dz, g] of [[.92, .057], [.48, .025]]) s.pret([x, y1 - .03, zp(y1 - .03) + dz], [x, y0 + .03, zp(y0 + .03) + dz], g, g, STAL, {profil: 'O', czapki: 1}); }
  { const n = 8; for (let i = 0; i < n; i++) { const a = ul(T0.kx1, T0.wp, i / n), b = ul(T0.kx1, T0.wp, (i + 1) / n), g = x => zGrunt(x, Q.yb) + .01, m = x => ul(g(x), DNO, .5) + .05 * Math.sin(x * 3), ym = (Q.yb + T0.yw) / 2; s.q([[a, Q.yb - .03, g(a)], [b, Q.yb - .03, g(b)], [b, ym, m(b)], [a, ym, m(a)]], ['#7f9648', '#7f9648', '#6d8742', '#6d8742']); s.q([[a, ym, m(a)], [b, ym, m(b)], [b, T0.yw + .06, DNO], [a, T0.yw + .06, DNO]], ['#6d8742', '#6d8742', '#58733a', '#58733a']); } }
  s.q([[T0.wl + .2, -14.4, DNO + .012], [T0.wp - .2, -14.4, DNO + .012], [T0.wp - .2, -14.28, DNO + .012], [T0.wl + .2, -14.28, DNO + .012]], '#3f4448');
}

function rama(s, sz, O, os, w, h1, h2, pola) {
  const f = (a, z) => os === 'x' ? [O[0] + a, O[1], O[2] + z] : [O[0], O[1] + a, O[2] + z], H = a => ul(h1, h2, a / w) - .025, b = (a, z0, c, z1, g = .05) => s.pret(f(a, z0), f(c, z1), g, .05, STAL);
  b(.025, 0, .025, H(0)); b(w - .025, 0, w - .025, H(w)); b(0, .025, w, .025); b(0, H(0), w, H(w)); for (let i = 1; i < pola; i++) b(w * i / pola, .05, w * i / pola, H(w * i / pola), .045); sz.q([f(.05, .05), f(w - .05, .05), f(w - .05, H(w)), f(.05, H(0))], '#ffffff');
}
function ogrod(s, sz) {
  const {ox0, ox1, oy0} = T0, yT = -6.5;
  for (const [x, y] of [[13.36, -9.4875], [13.36, -6.72], [7.0, -6.72]]) { const g = stopa(s, x, y, .175, .175, .08); s.k(x - .07, y - .07, g, x + .07, y + .07, Z(2720), STAL, 'dg'); }
  s.pret([6.36, -9.4875, Z(2765)], [13.62, -9.4875, Z(2765)], .2, .24, STAL, {profil: 'I', sr: 0}); s.pret([6.82, -6.72, Z(2705)], [13.62, -6.72, Z(2705)], .15, .3, STAL, {profil: 'I', sr: 0}); for (const x of [6.86, 8.0, 9.12, 10.23, 11.34, 12.45, 13.52]) s.k(x - .045, -9.4, Z(2820), x + .045, -6.75, Z(3000), STAL, 'gft');
  s.k(ox0, oy0, Z(2990), ox1, yT, PT - .012, '#cfd1c4', 'gt');
  s.k(6.6, YS, PT - .05, ox0, yT, PT + .004, BLACHA);
  ziarno = 77; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const a = ul(ox0 + .02, ox1 - .05, i / 6), b = ul(ox0 + .02, ox1 - .05, (i + 1) / 6), c = ul(oy0 + .04, yT, j / 4), e = ul(oy0 + .04, yT, (j + 1) / 4); s.q([[a + .008, c + .008, PT + .002], [b, c + .008, PT + .002], [b, e, PT + .002], [a + .008, e, PT + .002]], wyb(['#cbc3b4', '#c2baab', '#d3ccbe', '#bdb6a8'])); } s.q([[ox0, oy0, PT - .004], [ox1, oy0, PT - .004], [ox1, yT, PT - .004], [ox0, yT, PT - .004]], '#8d877b');
  const X = [6.86, 9.053, 11.277, 13.5], zO = Z(5433); for (const x of X) s.k(x - .05, -9.56, PT, x + .05, -9.41, zO, STAL, 'dg'); for (let i = 0; i < 3; i++) { const a = X[i] + .05, b = X[i + 1] - .05; sz.q([[a, -9.55, PT + .05], [b, -9.55, PT + .05], [b, -9.55, zO], [a, -9.55, zO]], '#ffffff'); s.k(a, -9.57, PT, b, -9.52, PT + .05, STAL, 'd'); }
  s.k(ox0, -9.58, zO, ox1, -9.41, zO + .2, STAL);
  rama(s, sz, [13.57, -9.53, PT], 'y', 2.93, 2.586, 3.142, 3);
  { const x = 6.79, y0 = -9.5, w = 1.102, H = y => ul(2.586, 2.795, (y - y0) / w), f = (a, z0, c, z1, g = .07) => s.pret([x, y0 + a, PT + z0], [x, y0 + c, PT + z1], g, .06, STAL); f(.03, 0, .03, H(y0)); f(w - .03, 0, w - .03, H(y0 + w)); f(0, 2.2, w, 2.2, .06); f(0, H(y0) - .03, w, H(y0 + w) - .03, .06); sz.q([[x, y0 + .06, PT + 2.23], [x, y0 + w - .06, PT + 2.23], [x, y0 + w - .06, PT + H(y0 + w) - .06], [x, y0 + .06, PT + H(y0) - .06]], '#ffffff'); s.k(6.6, y0 + w, PT, 6.83, YS + .01, Z(6030), STAL, 'dt'); s.k(6.5, y0 + w - .2, PT + 2.62, 6.83, YS + .01, Z(5950), STAL, 'dt'); }

  const y0 = -9.66, y1 = -6.62, a0 = Z(5752), a1 = Z(6345), x0 = 6.62, x1 = 13.66, zz = y => ul(a0, a1, (y - y0) / (y1 - y0)); s.q([[x0, y0, a0], [x1, y0, a0], [x1, y1, a1], [x0, y1, a1]], DACH); s.q([[x0, y1, a1 - .11], [x1, y1, a1 - .11], [x1, y0, a0 - .11], [x0, y0, a0 - .11]], '#d8d4c8'); s.q([[x1, y0, a0 - .13], [x1, y1, a1 - .13], [x1, y1, a1 + .02], [x1, y0, a0 + .02]], DACH2); s.q([[x0, y1, a1 - .13], [x0, y0, a0 - .13], [x0, y0, a0 + .02], [x0, y1, a1 + .02]], DACH2);
  for (let i = 0; i <= 14; i++) { const x = ul(x0 + .02, x1 - .02, i / 14); s.pret([x, y0, a0 + .02], [x, y1, a1 + .02], .028, .045, DACH2); } s.k(x0, y0 - .11, a0 - .14, x1, y0 + .01, a0 - .01, DACH2);
  for (const x of [8.0, 9.1, 10.2, 11.3, 12.4]) s.pret([x, y0 + .15, zz(y0 + .15) - .16], [x, y1, a1 - .16], .06, .1, STAL);
  s.q([[x0, y1 - .02, a1 + .03], [x1, y1 - .02, a1 + .03], [x1, yT, a1 + .09], [x0, yT, a1 + .09]], BLACHA); s.k(x0, yT - .02, a1 + .05, 13.6, yT, a1 + .2, BLACHA, 't'); s.q([[6.612, y1, a1 + .15], [6.612, YS, zz(YS) + .15], [6.612, YS, zz(YS) - .05], [6.612, y1, a1 - .05]], BLACHA);

  { const x = 6.604, y = -7.48, w = .475, z0 = PT + .03, z1 = PT + 2.53, RAM = '#4b4f52', A = [...Array(7)].map((_, i) => { const u = -1 + i / 3; return [y + u * w, z1 + .15 * (1 - u * u)]; }), q = (P, c) => s.q(P, c); s.k(x, y - w, z0, x + .05, y - w + .08, z1, RAM, 'dgl'); s.k(x, y + w - .08, z0, x + .05, y + w, z1, RAM, 'dgl'); for (const z of [z0, z0 + .66, z0 + 1.3, z0 + 1.95]) s.k(x, y - w + .08, z, x + .045, y + w - .08, z + (z === z0 ? .1 : .045), RAM, 'l'); q([[x + .02, y - w + .05, z0], [x + .02, y + w - .05, z0], [x + .02, y + w - .05, z1], [x + .02, y - w + .05, z1]], '#7f97a3'); for (let i = 0; i < 6; i++) q([[x + .045, A[i][0], z1 - .08], [x + .045, A[i + 1][0], z1 - .08], [x + .045, ...A[i + 1]], [x + .045, ...A[i]]], RAM); }
}

function podloze(b) { const n = 6, m = 3; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = ul(T0.wl, T0.wp, i / n), c = ul(T0.wl, T0.wp, (i + 1) / n), e = ul(T0.yw, YS, j / m), f = ul(T0.yw, YS, (j + 1) / m), Q = [[a, e, DNO], [c, e, DNO], [c, f, DNO], [a, f, DNO]]; b.q(Q, Q.map(p => p[1] > YS - .1 ? '#cfc2a8' : '#fff3da'), Q.map(p => [p[0] / 1.2, p[1] / 1.2])); } }


const LISCIE = ['#7f9f4a', '#93b257', '#6b8c40', '#a6bd63'], FIOLET = ['#b49be6', '#cdb8f7', '#a288dc', '#e0d0fb'], OLIWKA = ['#8b9b72', '#a0ad86', '#75875f'], KORA = '#6f5a48', CZERN = '#2f3336';
function karta(b, x, y, z, w, h, pole, k, {kat = roz(0, 6.28), poch = 0, dol = null} = {}) {
  const c = Math.cos(kat) * w / 2, s = Math.sin(kat) * w / 2, px = -Math.sin(kat) * poch * h, py = Math.cos(kat) * poch * h, [u0, u1] = pole ? [.63, .87] : [.02, .48], [v0, v1] = pole === 2 ? [1, .02] : [.02, 1];
  b.q([[x - c, y - s, z], [x + c, y + s, z], [x + c + px, y + s + py, z + h], [x - c + px, y - s + py, z + h]], dol ? [dol, dol, k, k] : k, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]); const n = b.n.length; for (let i = n - 12; i < n; i += 3) { b.n[i] *= .4; b.n[i + 1] *= .4; b.n[i + 2] = .85; }
  const o = b.p.length / 3 - 4; b.i.push(o, o + 2, o + 1, o, o + 3, o + 2);
}
function grono(b, x, y, z, h) { const k = wyb(FIOLET), a = roz(0, 3); for (const o of [0, 1.57]) karta(b, x, y, z - h, h * .42, h, 1, k, {kat: a + o, dol: '#9a7ad6'}); }
const OLIWKA_CIEN = ['#55663f', '#617349'];

function krzew(s, li, x, y, z, w) {
  const R = w * .4, zs = z + w * .72, n = w > 1.3 ? 46 : 32, kw = w > 1.3 ? .46 : .36, g = roz(-.05, .05) * w; let p = [x, y, z]; for (let i = 1; i <= 4; i++) { const t = i / 4, q = [x + g * Math.sin(t * Math.PI) + .03 * t, y - g * .7 * Math.sin(t * Math.PI), ul(z, zs, t)]; s.pret(p, q, ul(.055, .03, t), ul(.055, .03, t), KORA); p = q; }
  for (let i = 0; i < 5; i++) { const a = i * 1.257 + roz(-.3, .3), h = roz(-.1, .55), A = [x + g * .7, y - g * .5, ul(z, zs, .62 + .07 * i)], B = [x + Math.cos(a) * R * .72, y + Math.sin(a) * R * .72, zs + h * R]; s.pret(A, B, .018, .018, KORA); karta(li, B[0], B[1], B[2] - kw * .45, kw, kw, 0, wyb(OLIWKA), {poch: roz(-.4, .4)}); }
  for (let i = 0; i < n; i++) { const a = i * 2.4 + roz(-.3, .3), f = Math.acos(roz(-.62, 1)), t = Math.pow(los(), .55), q = R * ul(.15, 1, t); karta(li, x + Math.cos(a) * Math.sin(f) * q, y + Math.sin(a) * Math.sin(f) * q, zs + Math.cos(f) * q * .9 - kw / 2, kw, kw, 0, wyb(t < .55 || Math.cos(f) < -.2 ? OLIWKA_CIEN : OLIWKA), {poch: roz(-.7, .7)}); }
}

export const LAMPY = [];
function ozdoby(gr, M4) {
  ziarno = 7; const s = new Bryla(), li = new Bryla(), kw = new Bryla(), st = new Bryla(), za = new Bryla(), B = SCHODY, zP = Z(6750);

  for (const [x0, kx, koniec] of [[-6.72, 1, .3], [6.98, -1, .6]]) {
    const zg = zGrunt(x0, -11.86); for (const o of [-.05, .05]) {
      let p = [x0 + o, -11.86, zg - .05]; for (let i = 1; i <= 9; i++) { const t = i / 9, q = [x0 + .06 * Math.sin(t * 15 + o * 40), -11.86 + .3 * Math.cos(t * 15 + o * 40), ul(zg, zP - .1, t)]; s.pret(p, q, ul(.075, .045, t), ul(.075, .045, t), KORA); p = q; }
      for (let i = 1; i <= 3; i++) { const q = [x0 + kx * .1 * i, ul(-11.86, -12.08, i / 3), zP + .03]; s.pret(p, q, .045, .045, KORA); p = q; } for (let i = 1; i <= 8; i++) { const q = [ul(x0 + kx * .3, koniec, i / 8), -12.0 + .1 * Math.sin(i * 2 + o * 30), zP + .04 + .03 * Math.cos(i * 2.3)]; s.pret(p, q, ul(.045, .02, i / 8), ul(.045, .02, i / 8), KORA); p = q; }
    }
    for (let i = 0; i < 150; i++) { const t = Math.pow(los(), .7), z = ul(zg + .3, zP, t), a = roz(0, 6.28), q = roz(.05, .3) * (.6 + t * .7), w = roz(.28, .42); karta(li, x0 + Math.cos(a) * q, -11.86 + Math.sin(a) * q * 1.9, z - .1, w, w, 0, wyb(LISCIE), {poch: roz(-.5, .5)}); if (t > .45 && los() < .36) grono(kw, x0 + Math.cos(a) * (q + .08), -11.86 + Math.sin(a) * q * 1.9, z, roz(.28, .46)); }
  }
  for (let i = 0; i < 1150; i++) { const x = roz(-6.8, 7.05), sr = Math.abs((x - .13) / 6.8); if (los() > .4 + .6 * sr * sr) continue; const y = los() < .72 ? -12.12 + roz(-.2, .22) : roz(-12.0, -11.45), w = roz(.28, .46); karta(li, x, y, zP + roz(-.2, .1), w, w, 0, wyb(LISCIE), {poch: roz(-1, 1)}); if (los() < .5) grono(kw, x + roz(-.1, .1), -12.14 + roz(-.2, .14), zP - roz(.02, .16), roz(.28, .58) * (.8 + .4 * sr)); }

  for (const [x, y, z, r, w] of DONICE) { const h = r * 1.7; s.walec(x, y, z, r * .72, h, r, '#7d8386', 10); s.walec(x, y, z + h, r * .9, .008, r * .9, '#4a3b30', 8); krzew(s, st, x, y, z + h, w); }
  for (const x of SKRZYNIE) { s.k(x - .75, YSKRZ - .175, PT, x + .75, YSKRZ + .175, PT + .42, '#6a7074', 'd'); for (let i = 0; i < 16; i++) { karta(st, x + roz(-.66, .66), YSKRZ + roz(-.12, .12), PT + .36, .34, .34, 0, wyb(LISCIE)); karta(st, x + roz(-.68, .68), YSKRZ + roz(-.12, .12), PT + .42, .13, roz(.35, .5), 2, wyb(FIOLET)); } }

  { const Q = ZEJSCIE; for (let i = 0; i < 74; i++) { const x = roz(T0.kx1 + .15, T0.wp - .15), u = los(), y = ul(Q.yb + .05, T0.yw - .05, u), z = ul(Q.gb, DNO, u), w = roz(.3, .5); if (Math.abs(x - .13) < 1.9 && los() < .5) continue; karta(st, x, y, z - .06, w, w * .8, 0, wyb(LISCIE), {poch: roz(-.9, .2), kat: roz(-.5, .5)}); if (i % 6 === 0) karta(st, x, y, z, .16, roz(.35, .5), 2, wyb(FIOLET)); } for (const [x, y] of [[-6.0, -12.8], [6.25, -12.4], [6.2, -9.6]]) for (let i = 0; i < 9; i++) karta(st, x + roz(-.15, .15), y + roz(-.3, .3), DNO - .05, .5, roz(.35, .55), 0, wyb(LISCIE), {poch: roz(-.8, .8)}); }

  const [tx, ty] = STOL, DR = '#c79a68', kl = (a, b, z0, c, e, z1, k) => s.k(a, b, z0, c, e, z1, k, 'd'), drewno = new Bryla();

  const zDesek = (x0, y0, x1, y1, z0, z1, n) => { const w = (y1 - y0 + .012) / n; for (let i = 0; i < n; i++) { const a = y0 + i * w, b = a + w - .012, j = (i * 3 + n) % 8, v0 = (j + .06) / 8, v1 = (j + .92) / 8, o = i * .37, U = x => (x - x0) / 2.4 + o, uv = [[U(x0), v0], [U(x1), v0], [U(x1), v1], [U(x0), v1]], k = '#f3dcc0', b1 = (P, c = k) => drewno.q(P, c, uv); b1([[x0, a, z1], [x1, a, z1], [x1, b, z1], [x0, b, z1]]); b1([[x0, b, z0], [x1, b, z0], [x1, a, z0], [x0, a, z0]], '#8a7a6c'); b1([[x0, a, z0], [x1, a, z0], [x1, a, z1], [x0, a, z1]]); b1([[x1, b, z0], [x0, b, z0], [x0, b, z1], [x1, b, z1]]); b1([[x0, b, z0], [x0, a, z0], [x0, a, z1], [x0, b, z1]]); b1([[x1, a, z0], [x1, b, z0], [x1, b, z1], [x1, a, z1]]); } };
  const noga = (x, y, g, d, h) => { for (const k of [-1, 1]) s.pret([x, y + k * d, PT], [x, y + k * g, PT + h - .05], .05, .05, STAL); for (const [w, z] of [[g + .05, h - .025], [ul(d, g, .3), h * .3]]) s.pret([x, y - w, PT + z], [x, y + w, PT + z], .05, .05, STAL, {czapki: 1}); };
  zDesek(tx - 1, ty - .42, tx + 1, ty + .42, PT + .71, PT + .755, 4); for (const k of [-1, 1]) noga(tx + k * .78, ty, .24, .35, .71); s.pret([tx - .755, ty, PT + .213], [tx + .755, ty, PT + .213], .05, .05, STAL); s.pret([tx - .95, ty, PT + .69], [tx + .95, ty, PT + .69], .05, .04, STAL, {czapki: 1});
  for (const k of [-1, 1]) { const y = ty + k * .68; zDesek(tx - .95, y - .17, tx + .95, y + .17, PT + .42, PT + .46, 3); for (const e of [-.72, .72]) noga(tx + e, y, .09, .15, .42); s.pret([tx - .695, y, PT + .126], [tx + .695, y, PT + .126], .04, .04, STAL); }
  s.walec(tx - .15, ty, PT + .755, .06, .16, .08, '#d8d2c6', 8); for (let i = 0; i < 6; i++) karta(st, tx - .15 + roz(-.05, .05), ty + roz(-.05, .05), PT + .88, .11, .3, 2, wyb(FIOLET));
  { const [x, y] = SOFA, T0 = '#b9b5aa'; kl(x - 1.1, y - .42, PT + .12, x + 1.1, y + .4, PT + .42, T0); kl(x - 1.1, y + .2, PT + .42, x + 1.1, y + .42, PT + .82, T0); for (const k of [-1, 1]) { kl(x + k * 1.1 - .09, y - .42, PT + .12, x + k * 1.1 + .09, y + .42, PT + .62, '#a7a398'); kl(x + k * .55 - .22, y + .02, PT + .42, x + k * .55 + .22, y + .18, PT + .74, k > 0 ? '#8f79b8' : '#d9b27c'); } s.walec(x, y - 1.15, PT, .05, .4, .05, STAL, 8); s.walec(x, y - 1.15, PT + .4, .42, .035, .42, DR, 14); }

  const swiatlo = (x, y, z, promien, moc) => { const [X, Y] = naPlan(x, y); LAMPY.push({x: X, y: Y, z: z + Z0, kolor: '#ffb45c', promien, moc}); }, KR = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const zarowka = (x, y, z, r = .035) => { for (let i = 0; i < 4; i++) { const a = KR[i], b = KR[(i + 1) % 4], A = [x + a[0] * r, y + a[1] * r, z], C = [x + b[0] * r, y + b[1] * r, z]; za.q([A, C, [x, y, z + r * 1.3]], '#fff'); za.q([C, A, [x, y, z - r * 1.5]], '#fff'); } };
  { let p = null; for (let i = 0; i <= 48; i++) { const x = ul(-5.86, 6.12, i / 48), z = Z(6470) - .2 * Math.sin(Math.PI * (i % 12) / 12), q = [x, -11.36, z]; if (p) s.pret(p, q, .012, .012, '#2b2826'); if (i % 2) zarowka(x, -11.36, z - .05); p = q; } }
  const latarenka = (x, y, z, k = 1) => { const a = .1 * k, h = .3 * k; s.k(x - a, y - a, z, x + a, y + a, z + .03, CZERN, 'd'); s.k(x - a, y - a, z + h, x + a, y + a, z + h + .03, CZERN); s.k(x - a * .5, y - a * .5, z + h + .03, x + a * .5, y + a * .5, z + h + .09, CZERN, 'd'); for (const i of [-1, 1]) for (const j of [-1, 1]) s.k(x + i * a - .01, y + j * a - .01, z, x + i * a + .01, y + j * a + .01, z + h, CZERN, 'dg'); za.k(x - .035, y - .035, z + .03, x + .035, y + .035, z + .17 * k, '#fff', 'd'); };
  for (const x of [-1.5, 1.46]) { latarenka(x * 1.0 + (x < 0 ? -.1 : .4), B.yf - .3, B.gr + .015, 1.25); } latarenka(-4.55, -8.95, PT, 1.3); latarenka(-5.7, -9.4, DNO, 1.3); latarenka(1.95, -8.6, DNO, 1.2); latarenka(tx + .5, ty, PT + .755, .6);
  for (const x of [-2.28, .58, 2.22]) { const y = -8.22;   s.k(x - .05, y - .03, PT + 1.9, x + .05, y + .03, PT + 2.25, CZERN); for (const e of [1.92, 2.2]) s.k(x - .06, y - .15, PT + e, x + .06, y - .03, PT + e + .025, CZERN); za.k(x - .04, y - .13, PT + 1.945, x + .04, y - .05, PT + 2.2, '#fff', 'dg'); }
  s.pret([10.2, -8.1, Z(5890)], [10.2, -8.1, PT + 2.05], .012, .012, '#2b2826'); za.walec(10.2, -8.1, PT + 1.8, .13, .2, .17, '#fff', 10); za.walec(10.2, -8.1, PT + 1.72, .05, .08, .13, '#fff', 10);
  for (let i = 1; i < B.n - 1; i += 2) { const y = B.yg - .3 * i, z = PT - B.r * i; za.k(-1.5, y, z - .052, 1.76, y + .012, z - .042, '#fff', 't'); }
  for (let i = 0; i < 7; i++) for (const y of [-9.1, -10.3]) { const x = -5 + 1.71 * i, z = Z(6515), r = .055; za.q([[x - r, y, z], [x, y + r, z], [x + r, y, z], [x, y - r, z]], '#fff'); }
  LAMPY.length = 0; swiatlo(.6, -10, Z(6100), 9, 1.5); swiatlo(10.2, -8.1, PT + 1.7, 8, 1.8); swiatlo(-2.5, -11.2, DNO + 1.1, 7, .9);
  const o = [s.siatka(M.stal, 'taras_donice_meble', M4), drewno.siatka(M.deski, 'taras_meble_deski', M4), li.siatka(M.rosl, 'taras_glicynia_liscie', M4), kw.siatka(M.rosl, 'taras_glicynia_kwiaty', M4), za.siatka(M.zar, 'taras_swiatla', M4, false), st.siatka(M.rosl, 'taras_donice_rosliny', M4)]; o[5].receiveShadow = false;  o[2].userData.styl = {liscie: true}; o[2].receiveShadow = o[3].receiveShadow = o[3].castShadow = false; gr.add(...o);
}


const DALEKO = () => ({nazwa: 'taras', surowe: 1.4, uklad: {x: PX, y: PY, kat: KAT, z: Z0}, sciany: [sciana('A', -14.2, -6.1, 6.35, DNO, PT + 1.2, {przod: 2.6, tyl: .5, azur: 1}), sciana('A', -11.24, -6.8, 7.1, PT, PB + 1.2, {przod: 1.35, tyl: .5, azur: 1}), sciana('K', -6.0, -14.3, -8.2, -1, PB + 1.2, {przod: .9, tyl: .3, azur: 1}), sciana('P', 6.27, -14.3, -9.6, -1, PB + 1.2, {przod: .9, tyl: .3, azur: 1}), sciana('A', -9.58, 6.6, 13.68, PT - .5, Z(5760), {przod: .3, tyl: .3, azur: 1}), sciana('P', 13.6, -9.7, -6.5, PT - .5, Z(6400), {przod: .3, tyl: .3, azur: 1}), polac(6.6, 13.68, -9.7, Z(5760), -6.5, Z(6440), {przod: .4, tyl: .4})]});

/** Kwiaty glicynii tylko wiosna (kwitnie w maju): ustawSezon('wiosna' | 'lato' | 'jesien') */
let KWIATY = null; export function ustawSezon(s) { if (KWIATY) KWIATY.visible = s === 'wiosna'; }
export default ({ozdoby: oz = true, sezon = 'lato'} = {}) => {
  materialy(); const M4 = new Budynek({nazwa: 'taras', x: PX, y: PY, kat: KAT, z: Z0}).M, s = new Bryla(), d = new Bryla(), sz = new Bryla(), kr = new Bryla(), zw = new Bryla(), gr = new T.Group(), kon = new T.Group(); gr.name = 'taras'; kon.name = 'taras_konstrukcja';
  taras(s, d, kr); ogrod(s, sz); podloze(zw); const szk = sz.siatka(M.szklo, 'taras_szklo', M4, false); szk.receiveShadow = false; szk.renderOrder = 6; kon.add(s.siatka(M.stal, 'taras_stal', M4), d.siatka(M.deski, 'taras_deski', M4), kr.siatka(M.krata, 'taras_kraty', M4), zw.siatka(M.zwir, 'taras_zwir', M4, false), szk);
  {
    const a = new Bryla(), b = new Bryla(), h = 2.13, w = .95, p = (y0, z0, y1, z1) => a.pret([0, y0, z0], [0, y1, z1], .045, .07, STAL); p(-.035, 0, -.035, h); p(-w + .035, 0, -w + .035, h); p(0, .035, -w, .035); p(0, h - .035, -w, h - .035); p(-.07, 1.03, -w + .07, 1.03); a.k(-.06, -w + .06, 1.0, -.03, -w + .09, 1.25, '#c4c8cb');
    b.q([[0, -.07, .07], [0, -w + .07, .07], [0, -w + .07, h - .07], [0, -.07, h - .07]], '#ffffff'); const o = new T.Group(), O = new T.Matrix4().makeRotationX(-Math.PI / 2), g = b.siatka(M.szklo, 'taras_drzwi_szklo', O, false), [X, Y] = naPlan(6.74, -9.43), zam = (KAT + 180) * Math.PI / 180;
    g.renderOrder = 6; g.receiveShadow = false; o.add(a.siatka(M.stal, 'taras_drzwi_rama', O), g); o.name = 'taras_drzwi_ogrod'; o.position.set(X - OX, PT + .006 + Z0, -(Y - OY)); o.rotation.y = zam + 86 * Math.PI / 180; o.userData = {drzwi: true, zamkniete: zam, otwarte: zam + 88 * Math.PI / 180}; kon.add(o);
  }
  gr.add(kon); if (oz) { const g = new T.Group(); g.name = 'taras_ozdoby'; ozdoby(g, M4); gr.add(g); } const W = zLod(gr, {czesci: [DALEKO()], dodatki: [{nazwa: 'taras_kwiaty', co: /^taras_glicynia_kwiaty$/, odl: 60}]}); KWIATY = W.getObjectByName('taras_glicynia_kwiaty'); ustawSezon(sezon); W.userData = {powierzchnie: POWIERZCHNIE, kolizje: KOLIZJE, lampy: LAMPY, ...W.userData}; return W;
};
