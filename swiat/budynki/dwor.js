 
 
 
 
import * as T from '../../lib/three.module.js';
import {Budynek, swiat, obrysOtworu, OX, OY} from '../kit.js';
import {wysokosc} from './teren.js';
import * as S from '../styl.js';
import {zLod, sciana, polac as polD, polacV} from './lod.js';
import {zPrzyDworze, odDworu} from './dwor_grunt.js';
import {wytnijWykop, SCHODY} from './taras_grunt.js';
export const PX = 147.708, PY = 158.892, KAT = -45, Z0 = 1.0, PODLOGA = .70;  
const R = Math.SQRT1_2, naPlan = (x, y) => [PX + R * (x + y), PY + R * (y - x)];
export const doDworu = (X, Y) => [R * ((X - PX) - (Y - PY)), R * ((X - PX) + (Y - PY))];
 
const WNEKA_SE = 'okna';
const XW = -13.34, XE = 13.60, YF = 6.47, YP = -6.50, RW = -2.87, RE = 3.06, YR = 7.66, SW = -6.34, SE = 6.60, YS = -8.19;
const ZK = 9.95, N1 = .613, N2 = .644, XK = .1, zKorp = (x, y) => ZK - N1 * Math.abs(y), zSkrz = x => ZK - N1 * Math.abs(x - XK), zRyz = x => ZK - N2 * Math.abs(x - XK);

 
let ziarno = 5; const los = () => (ziarno = Math.imul(ziarno, 48271) % 2147483647, (ziarno & 0x7fffffff) / 2147483647);
const rgb = (c, k = 1) => `rgb(${c.map(v => Math.round(Math.max(0, Math.min(255, v * k)))).join()})`;
function tekstura(w, h, sw, sh, rys) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; rys(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.repeat.set(1 / sw, 1 / sh); return t;
}
const lam = (n, {moc = 1, ...o}) => { const m = new T.MeshLambertMaterial({side: T.DoubleSide, ...o}); m.color.multiplyScalar(moc); m.name = 'dwor_' + n; return m; };
 
const barwa = (cel, kolor, moc = 1) => ({cel, k: new T.Color(kolor).multiplyScalar(moc)});
class Bud extends Budynek {
  dodaj(g, m) {
    g = g.index ? g.toNonIndexed() : g; const cel = m.cel || m, n = g.attributes.position.count, k = m.k || {r: 1, g: 1, b: 1};
    for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a) && !(a === 'color' && cel.vertexColors)) g.deleteAttribute(a);
    if (!g.attributes.normal) g.computeVertexNormals(); if (!g.attributes.uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(n * 2), 2));
    if (cel.vertexColors && !g.attributes.color) { const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new T.BufferAttribute(a, 3)); }
    if (!this.w.has(cel)) this.w.set(cel, []); this.w.get(cel).push(g); return this;
  }
}
const M = {};
 
const PAL = ['#4f7a34', '#5f8f3c', '#3f6a30', '#6f9c46', '#86a84a', '#9dbb58', '#6f9440', '#47752f', '#568637', '#a9b9a2', '#9d82d4', '#bba4ea', '#8d6fc4', '#f4efe2', '#e39ab0', '#7f9670', '#9cc257', '#83ad45', '#7655b0', '#6a5cb8', '#d9c48e', '#e4efcf'];
function materialy() {
  if (M.cegla) return;
  const wzor = (CEG, spoina, {sp = 2, cien = .93, roz = .05} = {}) => tekstura(1024, 608, 2.08, 1.232, (g, w, h) => {  
    g.fillStyle = rgb(spoina); g.fillRect(0, 0, w, h); const n = 16, bh = h / n, B = w / 8;
    for (let j = 0; j < n; j++) {
      const gl = j % 2, bw = gl ? B / 2 : B, d = gl ? B / 4 : (j % 4 ? B / 2 : 0), ile = Math.round(w / bw);
      for (let i = -1; i <= ile; i++) { ziarno = 977 + j * 1310 + ((i + ile) % ile) * 171; los(); los(); const c = CEG[los() * (CEG.length - .6) | 0], k = 1 - roz + los() * 2 * roz, x = i * bw + d + sp; g.fillStyle = rgb(c, k); g.fillRect(x, j * bh + sp, bw - 2 * sp, bh - 2 * sp); g.fillStyle = rgb(c, k * cien); g.fillRect(x, j * bh + bh - sp - 3, bw - 2 * sp, 3); }
    }
  });
   
  const mur = wzor([[186, 117, 87], [191, 123, 93], [181, 112, 84], [177, 107, 81], [195, 128, 97], [166, 100, 79]], [216, 176, 153]), row = wzor([[194, 121, 86], [199, 127, 91], [189, 116, 82], [195, 123, 88]], [222, 176, 148], {sp: 1.9, cien: .96, roz: .03});
  const cg = lam('cegla', {map: mur, vertexColors: true}), rg = lam('cegla_ryzalit', {map: row, vertexColors: true}), gl = lam('gladkie', {vertexColors: true});
  Object.assign(M, {cegla: barwa(cg, '#f2ece8', 1.46), luk: barwa(cg, '#fff0e4', 1.5), osc: barwa(cg, '#c2b2ab', 1.2), cien: barwa(cg, '#a39590', 1.05), ryz: barwa(rg, '#fff6ee', 1.44), lukr: barwa(rg, '#f2dccf', 1.4)});
  for (const [n, k] of Object.entries({grafit: '#33373b', braz: '#ab6f49', braz2: '#8a563a', deskad: '#96603f', deskac: '#5e3a27', ciemne: '#1c1b1a', cynk: '#c3c8cc', tynk: '#cfc9b0', deska: '#8a7255', len: '#e6dfd0', biel: '#ece6d8', terakota: '#b9674a', piasek: '#cfae83', ziemia: '#5a4534', glaz: '#a39c86', przewod: '#2a2624'})) M[n] = barwa(gl, k);
  M.kamien = lam('kamien', {map: tekstura(1024, 1024, 2.7, 2.7, (g, w, h) => {  
    ziarno = 77; g.fillStyle = rgb([196, 187, 170]); g.fillRect(0, 0, w, h);
    const K = [[152, 146, 134], [170, 162, 147], [138, 134, 126], [178, 153, 139], [160, 151, 135], [126, 124, 120], [184, 174, 156]], H = [0, .15, .27, .43, .56, .71, .83, 1], fala = (j, x) => (H[j] + (j % 7 ? .012 * Math.sin(x * 6.283 * 2 + j * 2) + .009 * Math.sin(x * 6.283 * 5 + j * 4.1) : .009 * Math.sin(x * 6.283 * 3))) * h;
    const kam = P => { const cx = P.reduce((a, p) => a + p[0], 0) / P.length, cy = P.reduce((a, p) => a + p[1], 0) / P.length, c = K[los() * 7 | 0], k = .93 + los() * .14, Q = P.map(([x, y]) => { const l = Math.hypot(x - cx, y - cy); return [cx + (x - cx) * (1 - 5 / l), cy + (y - cy) * (1 - 5 / l)]; });
      for (const p of [-w, 0]) { const r = (s, dy) => { g.beginPath(); Q.forEach((q, i) => { const n = Q[(i + 1) % Q.length], m = [(q[0] + n[0]) / 2, (q[1] + n[1]) / 2], X = v => cx + p + (v - cx) * s, Y = v => cy + dy + (v - cy) * s; i || g.moveTo(X((Q[Q.length - 1][0] + q[0]) / 2), Y((Q[Q.length - 1][1] + q[1]) / 2)); g.lineTo(X(q[0] * .92 + (Q.at(i - 1)[0]) * .08), Y(q[1] * .92 + (Q.at(i - 1)[1]) * .08)); g.quadraticCurveTo(X(q[0]), Y(q[1]), X(q[0] * .92 + n[0] * .08), Y(q[1] * .92 + n[1] * .08)); g.lineTo(X(m[0]), Y(m[1])); }); g.closePath(); g.fill(); }; g.fillStyle = rgb(c, k * .95); r(1, 0); g.fillStyle = rgb(c, k * 1.02); r(.9, -3); } };
    for (let j = 0; j < 7; j++) { const X = []; let x = los() * .1; const x0 = x; while (x < x0 + 1) { X.push(x); x += .085 + los() * .13; } if (x0 + 1 - X.at(-1) < .06) X.pop(); X.push(x0 + 1); const sk = X.map(() => (los() - .5) * .035); sk[sk.length - 1] = sk[0];
      for (let i = 0; i < X.length - 1; i++) { const a = X[i], b = X[i + 1], A = [(a - sk[i]) * w, fala(j, a - sk[i])], B = [(b - sk[i + 1]) * w, fala(j, b - sk[i + 1])], C = [(b + sk[i + 1]) * w, fala(j + 1, b + sk[i + 1])], D = [(a + sk[i]) * w, fala(j + 1, a + sk[i])], e = los(), s = (P, Q, u) => [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u];
        if (e < .22 && b - a < .16) { const u = .4 + los() * .2, v = .4 + los() * .2; kam([A, B, s(B, C, v), s(A, D, u)]); kam([s(A, D, u), s(B, C, v), C, D]); } else kam(e > .6 ? [A, s(s(A, B, .3 + los() * .4), s(D, C, .5), -.05), B, C, D] : [A, B, C, D]); } }
  }), moc: 1.12});
  M.dach = lam('blachodachowka', {map: tekstura(512, 448, 1.6, 1.4, (g, w, h) => {  
    const c = [76, 82, 91], lw = w / 8, rh = h / 4;
    for (let i = 0; i < w; i++) {
      const f = (i % lw) / lw, k = .84 + .34 * Math.pow(Math.sin(f * Math.PI), 1.3), zab = 7 * Math.cos(f * 2 * Math.PI);
      for (let j = -1; j <= 4; j++) { const y = j * rh + zab, q = g.createLinearGradient(0, y, 0, y + rh); q.addColorStop(0, rgb(c, k * 1.02)); q.addColorStop(.86, rgb(c, k * 1.16)); q.addColorStop(.861, rgb(c, .42)); q.addColorStop(1, rgb(c, .55)); g.fillStyle = q; g.fillRect(i, y, 1, rh + 1); }
    }
  })});
  M.szyba = lam('szyba', {map: tekstura(64, 256, 1, 1, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#c3d3de'); q.addColorStop(.3, '#a3b8c6'); q.addColorStop(.36, '#5b6c78'); q.addColorStop(.62, '#39444c'); q.addColorStop(1, '#262d32'); g.fillStyle = q; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(8, 0); g.lineTo(34, 0); g.lineTo(10, h); g.lineTo(-16, h); g.fill();
    for (const [a, k] of [[0, 1], [w, -1]]) for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(${i % 2 ? '236,228,210' : '206,196,178'},.72)`; g.beginPath(); g.moveTo(a + k * i * 3.2, 0); g.lineTo(a + k * (i + 1) * 3.2, 0); g.lineTo(a + k * (i + 1) * 2.3, h); g.lineTo(a + k * i * 2.3, h); g.fill(); }  
  })});
  M.granit = lam('granit', {map: tekstura(128, 128, 1.1, 1.1, (g, w, h) => { g.fillStyle = '#c4bdae'; g.fillRect(0, 0, w, h); ziarno = 91; for (let i = 0; i < 420; i++) { g.fillStyle = rgb([190, 183, 168], .84 + los() * .3); g.globalAlpha = .55; g.fillRect(los() * w, los() * h, 1 + los() * 5, 1 + los() * 3); } g.globalAlpha = 1; })});
  M.bruk = lam('bruk', {map: tekstura(512, 512, 2.4, 2.4, (g, w, h) => {  
    g.fillStyle = '#8f8670'; g.fillRect(0, 0, w, h); const K = [[176, 165, 150], [180, 160, 147], [150, 150, 145], [176, 169, 154], [138, 136, 131]], n = 15;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const c = rgb(K[los() * 5 | 0], .88 + los() * .24), rx = w / n * (.36 + los() * .2), ry = h / n * (.34 + los() * .14), o = (los() - .5) * 1.1, x = (i + .5 + (j % 2) * .5 + (los() - .5) * .35) * w / n, y = (j + .5 + (los() - .5) * .3) * h / n; g.fillStyle = c; for (const p of [-w, 0, w]) for (const q of [-h, 0, h]) { g.beginPath(); for (let k = 0; k < 7; k++) { const f = k / 7 * 6.283 + o, u = 1 + .16 * Math.sin(k * 2.4 + i * 3 + j); g.lineTo(x + p + Math.cos(f) * rx * u, y + q + Math.sin(f) * ry * u); } g.closePath(); g.fill(); } }
  })});
  M.taras = lam('taras', {map: tekstura(256, 256, 2.4, 1.16, (g, w, h) => {  
    ziarno = 53; for (let j = 0; j < 8; j++) { const k = .9 + los() * .2; g.fillStyle = rgb([173, 132, 98], k); g.fillRect(0, j * 32, w, 32); for (let i = 0; i < 26; i++) { g.fillStyle = rgb([173, 132, 98], k * (.86 + los() * .22)); g.fillRect(los() * w, j * 32 + los() * 30, 20 + los() * 90, 1.4); } g.fillStyle = '#4c3829'; g.fillRect(0, j * 32, w, 2.5); g.fillRect((j * 97) % w, j * 32, 2, 32); }
  })});
  M.szklo = lam('szklo_oranzerii', {color: '#cfe2e4', transparent: true, opacity: .2, depthWrite: false});
  M.lampa = lam('swiatlo', {vertexColors: true, emissive: '#ffb347', emissiveIntensity: .6}); M.swiatlo = barwa(M.lampa, '#ffdf9c');
   
  if (!S.paletaTeraz()) S.ustawPalete('podworze_poranek');
  M.zielen = S.malowany({name: 'dwor_rosliny', map: atlasRoslin(), alphaTest: .36, vertexColors: true, side: T.DoubleSide, liscie: true, przeswit: .5, rim: .2, wind: {sila: .05, od: .4, do: 7}}); const kod = M.zielen.onBeforeCompile;
  M.zielen.onBeforeCompile = (q, r) => { kod.call(M.zielen, q, r); q.fragmentShader = q.fragmentShader.replace('kl*(.45+l*1.5),uLisMoc)', 'kl*(.45+l*1.5),uLisMoc*(vMapUv.y<.25&&vMapUv.x<.25?1.:vMapUv.x>.75&&vMapUv.y>.25&&vMapUv.y<.5?.5:0.))'); }; M.zielen.customProgramCacheKey = () => 'dworRosliny';
}

 
const ksztalt = K => new T.Shape(K.map(p => new T.Vector2(...p))), sciezka = K => new T.Path(K.map(p => new T.Vector2(...p)));
const ceg = m => m === M.cegla || m === M.ryz || m === M.luk || m === M.lukr || m === M.osc;
class Sciana {  
  constructor(b, P0, P1) {
    this.b = b; this.P = P0; this.wew = []; this.dl = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]); this.d = [(P1[0] - P0[0]) / this.dl, (P1[1] - P0[1]) / this.dl]; this.n = [this.d[1], -this.d[0]];
    this.na = (s, z, w = 0) => [P0[0] + this.d[0] * s + this.n[0] * w, P0[1] + this.d[1] * s + this.n[1] * w, z];
  }
  s(x, y = 0) { return (x - this.P[0]) * this.d[0] + (y - this.P[1]) * this.d[1]; }
  plyta(sh, w, m, uv) {
    const g = new T.ShapeGeometry(sh, 1), p = g.attributes.position, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { const s = p.getX(i), z = p.getY(i); u.setXY(i, ...(uv ? uv(s, z) : [s, z])); p.setXYZ(i, ...this.na(s, z, w)); }
    g.deleteAttribute('normal'); this.b.dodaj(g, m); return this;
  }
  czworo(P, m, uv) {
    const v = [], t = []; for (const i of [0, 1, 2, 0, 2, 3]) { v.push(...this.na(...P[i])); t.push(...(uv ? uv[i] : [P[i][0] + P[i][2], P[i][1]])); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(t, 2)); this.b.dodaj(g, m); return this;
  }
   
  kl(a, b, z0, z1, w0, w1, m, rol = 0, wierzch = 1) {
    const h = z1 - z0;
    this.czworo([[a, z0, w1], [b, z0, w1], [b, z1, w1], [a, z1, w1]], m, rol ? [[0, a], [0, b], [h, b], [h, a]] : 0);
    this.czworo([[a, z0, w0], [a, z0, w1], [a, z1, w1], [a, z1, w0]], m); this.czworo([[b, z0, w1], [b, z0, w0], [b, z1, w0], [b, z1, w1]], m);
    this.czworo([[a, z0, w0], [b, z0, w0], [b, z0, w1], [a, z0, w1]], ceg(m) ? M.cien : m, [[a, w0], [b, w0], [b, w1], [a, w1]]);
    if (wierzch) this.czworo([[a, z1, w1], [b, z1, w1], [b, z1, w0], [a, z1, w0]], m, rol ? [[w1, a], [w1, b], [w0, b], [w0, a]] : [[a, w1], [b, w1], [b, w0], [a, w0]]); return this;
  }
  oscieze(K, w0, w1, m, od = 0) { if (m === M.cegla || m === M.luk) m = M.osc;  
    let l = 0; for (let i = od; i < K.length; i++) { const a = K[i], b = K[(i + 1) % K.length], q = Math.hypot(b[0] - a[0], b[1] - a[1]), pion = Math.abs(a[0] - b[0]) < 1e-3; this.czworo([[a[0], a[1], w0], [b[0], b[1], w0], [b[0], b[1], w1], [a[0], a[1], w1]], m, pion ? [[-w0, a[1]], [-w0, b[1]], [-w1, b[1]], [-w1, a[1]]] : [[-w0, l], [-w0, l + q], [-w1, l + q], [-w1, l]]); l += q; } return this;
  }
  pierscien(K, W, w, m) { const s = ksztalt(K); s.holes.push(sciezka(W)); return this.plyta(s, w, m); }
  mur({gora, dol = .74, otwory = [], m = M.cegla, w = 0}) { const G = Array.isArray(gora) ? gora : [[0, gora], [this.dl, gora]], s = ksztalt([[0, dol], [this.dl, dol], ...[...G].reverse()]); for (const q of otwory) s.holes.push(sciezka(obrysOtworu(q))); return this.plyta(s, w, m); }
   
  luk(q, h = .27, w = .025, wys = .06, m = M.luk) {
    const n = q.sz < 1.25 ? 6 : 7, st = q.strz ?? .17, a = q.sz / 2, r = (a * a + st * st) / (2 * st), F = Math.asin(a / r) + wys / r, zc = q.g - r; let l = 0;
    for (let i = 0; i < n; i++) { const f0 = -F + 2 * F * i / n, f1 = -F + 2 * F * (i + 1) / n, P = (f, q1) => [q.s + q1 * Math.sin(f), zc + q1 * Math.cos(f), w], d = r * (f1 - f0); this.czworo([P(f0, r), P(f1, r), P(f1, r + h), P(f0, r + h)], m, [[0, l], [0, l + d], [h, l + d], [h, l]]); l += d; } return this;
  }
  rama(q, gr, w, gl, m, bok = 1) { const K = obrysOtworu(q), q2 = {...q, sz: q.sz - 2 * gr, d: q.d + gr, g: q.g - gr, strz: (q.strz ?? .17) * .92}, W = obrysOtworu(q2); this.pierscien(K, W, w, m); if (bok) this.oscieze(W, w, w - gl, m); return q2; }
   
  okno(q, {slem = 0, w = -.17} = {}) {
    const a = this.rama(q, .07, w, .03, M.braz), b = this.rama(a, .055, w - .03, .035, M.braz2, 0), h = b.g - b.d; this.plyta(ksztalt(obrysOtworu(b)), w - .065, M.szyba, (s, z) => [(s - b.s) / b.sz + .5, (z - b.d) / h]);
    if (slem) this.kl(a.s - a.sz / 2, a.s + a.sz / 2, slem - .072, slem + .072, w - .06, w + .012, M.braz, 0, 0);
    const v = w - .045, p = (s0, s1, z0, z1, m) => this.czworo([[s0, z0, v], [s1, z0, v], [s1, z1, v], [s0, z1, v]], m), gz = slem ? slem - .07 : b.g - .02, l = b.s - b.sz / 2, r = b.s + b.sz / 2;  
    p(b.s - .042, b.s + .042, b.d, gz, M.braz2); if (slem) { p(b.s - .018, b.s + .018, slem + .07, b.g - .01, M.braz2); const n = Math.max(1, Math.round((gz - b.d) / .62) - 1); for (let i = 1; i <= n; i++) { const z = b.d + (gz - b.d) * i / (n + 1); p(l, r, z - .016, z + .016, M.braz2); } } return this;
  }
   
  T1(s, m = M.cegla, {dol = .745, drzwi = 0} = {}) {
    const q = {s, sz: 1.34, d: dol, g: 3.70, typ: 'luk', strz: .17}, i = {s, sz: 1.10, d: drzwi ? dol + .01 : 1.65, g: 3.60, typ: 'luk', strz: .15}, K = obrysOtworu(q), W = obrysOtworu(i);
    this.oscieze(K, 0, -.12, m); this.pierscien(K, W, -.12, m); this.oscieze(W, -.12, -.36, m); this.luk(q, .27, .025, .06, m === M.cien ? m : M.luk); if (!drzwi) { this.kl(s - .6, s + .6, 1.55, 1.655, -.12, -.075, M.luk, 1); this.okno(i, {slem: 2.95, w: -.2}); } this.wew.push(i); return q;
  }
  T2(s, {sz = 1.18, d = 5.50, g = 7.05, slem = 6.52, m = M.cegla, strz = .13} = {}) { const q = {s, sz, d, g, typ: 'luk', strz}; this.oscieze(obrysOtworu(q), 0, -.2, m); const l = m === M.ryz ? M.lukr : M.luk; this.luk(q, .25, .025, .05, l); this.okno(q, {slem, w: -.12}); this.kl(s - sz / 2 - .06, s + sz / 2 + .06, d - .12, d, 0, .035, l, 1); return q; }
  oko(s, m = M.cegla, z = 8.42) {
    const q = {s, sz: .7, d: z - .35, g: z + .35, typ: 'okr'}, K = obrysOtworu(q), n = 16, l = .137; this.oscieze(K, 0, -.2, m);
    for (let i = 0; i < n; i++) { const P = (f, r) => [s + r * Math.cos(f), z + r * Math.sin(f), .025], a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI; this.czworo([P(a, .57), P(b, .57), P(b, .35), P(a, .35)], m === M.ryz ? M.lukr : M.luk, [[.22, i * l], [.22, i * l + l], [0, i * l + l], [0, i * l]]); }
    const W = K.map(([a, b]) => [s + (a - s) * .84, z + (b - z) * .84]); this.pierscien(K, W, -.12, M.braz); this.plyta(ksztalt(W), -.15, M.szyba, (a, b) => [(a - s) / .7 + .5, (b - z) / .7 + .5]); return q;
  }
   
  piw(s, {sz = .95, d = -.22, g = .43, co = 'okno'} = {}) {
    const q = {s, sz, d, g, typ: 'luk', strz: .12}, K = obrysOtworu(q), z1 = g - .06; this.oscieze(K, .024, -.25, M.cegla);
    for (const k of [-1, 1]) { const a = s + k * sz / 2, b = a + k * .27, l = Math.min(a, b), p = Math.max(a, b); this.czworo([[l, d - .1, .024], [p, d - .1, .024], [p, z1, .024], [l, z1, .024]], M.luk); }
    this.luk(q, .2, .026, .16); if (co === 'okno') this.okno(q, {w: -.14}); if (co === 'mur') this.plyta(ksztalt(K), -.08, M.kamien); if (co === 'ciemne') this.plyta(ksztalt(K), -.24, M.ciemne); return q;
  }
  cokol(otwory = []) { const s = ksztalt([[0, -2.2], [this.dl, -2.2], [this.dl, .62], [0, .62]]); for (const q of otwory) s.holes.push(sciezka(obrysOtworu(q))); this.plyta(s, 0, M.kamien); return this.kl(-.05, this.dl + .05, .62, .75, -.02, .05, M.luk, 1); }
   
  fryz(a, b, zg = 5.2, zo = 5.78) {
    this.czworo([[a, zg - .36, .012], [b, zg - .36, .012], [b, zg, .012], [a, zg, .012]], M.osc); this.czworo([[a, zo - .25, .12], [b, zo - .25, .12], [b, zo - .16, .12], [a, zo - .16, .12]], M.cien);
    const n = Math.max(1, Math.round((b - a) / .5)), t = (b - a) / n; for (let i = 0; i < n; i++) { const s = a + t * (i + .5); for (const [w, z, d] of [[.25, zg - .117, .11], [.17, zg - .234, .075], [.09, zg - .351, .04]]) this.kl(s - w / 2, s + w / 2, z, z + .117, 0, d, M.cegla, 0, 0); }
    this.kl(a, b, zg, zo - .16, 0, .11, M.cegla); const k = Math.round((b - a) / .22), p = (b - a) / k; for (let i = 0; i < k; i++) { const u = a + p * (i + .2), v = a + p * (i + .75); this.czworo([[u, zo - .24, .15], [v, zo - .24, .15], [v, zo - .16, .15], [u, zo - .16, .15]], M.luk); this.czworo([[u, zo - .24, .1], [v, zo - .24, .1], [v, zo - .24, .15], [u, zo - .24, .15]], M.cien); } return this.kl(a, b, zo - .16, zo + .05, 0, .17, M.cegla);
  }
   
  skos(a, za, b, zb, h = .24) { const l = Math.hypot(b - a, zb - za), v = h * l / Math.abs(b - a); this.czworo([[a, za - v, .035], [b, zb - v, .035], [b, zb, .035], [a, za, .035]], M.luk, [[0, 0], [0, l], [h, l], [h, 0]]); return this.czworo([[a, za - v, 0], [b, zb - v, 0], [b, zb - v, .035], [a, za - v, .035]], M.luk); }
}
 
function pinakiel(S, s, k, m, {z = 4.25, zt = 6.05, cynk = 1, glowa = 1} = {}) {
  const a = Math.min(s, s + k * .55), b = a + .55, w = .22, z1 = z + .385, zp = z + .6, zq = Math.min(zt - .5, z + 1.5), c = (a + b) / 2, t = .32;
  for (let i = 0; i < 5; i++) { const q = w * (i + 1) / 5 - .012; S.kl(a, b, z + i * .077, z + i * .077 + .025, 0, q, M.cien, 0, 0); S.kl(a, b, z + i * .077 + .025, z + (i + 1) * .077, 0, q, m, 0, 0); }
  const H = [[c - .065, zp], [c + .065, zp], [c + .065, zq], [c - .065, zq]]; S.pierscien([[a, z1], [b, z1], [b, zt], [a, zt]], H, w, m); S.oscieze(H, w, w - .07, m); S.czworo(H.map(p => [...p, w - .07]), M.cien);
  for (const x of [a, b]) S.czworo([[x, z1, 0], [x, z1, w], [x, zt, w], [x, zt, 0]], m); S.czworo([[a, z1, 0], [b, z1, 0], [b, z1, w], [a, z1, w]], m);
  if (!glowa) return;  
  const B = (e, z0, z2, q = m) => { S.kl(a - e, b + e, z0, z2, -t - e, w + e, q); S.czworo([[a - e, z0, -t - e], [b + e, z0, -t - e], [b + e, z2, -t - e], [a - e, z2, -t - e]], q); };
  B(.012, zt - .35, zt - .06); B(.04, zt - .06, zt + .02); B(.012, zt + .02, zt + .2); B(.05, zt + .2, zt + .3);
  const e = .055, zz = zt + .3, A = [[a - e, zz, w + e], [b + e, zz, w + e], [b + e, zz, -t - e], [a - e, zz, -t - e]], sz = [c, zz + (cynk ? .2 : .03), -.05]; for (let i = 0; i < 4; i++) S.czworo([A[i], A[(i + 1) % 4], sz, sz], cynk ? M.cynk : M.luk);
}
function polac(b, P, zf, uv, gr = .1) {  
  const g = new T.ShapeGeometry(ksztalt(P)), d = g.clone();
  for (const [q, dz] of [[g, 0], [d, -gr]]) { const p = q.attributes.position, u = q.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); u.setXY(i, ...uv(x, y)); p.setZ(i, zf(x, y) + dz); } q.deleteAttribute('normal'); } b.dodaj(g, M.dach); b.dodaj(d, M.grafit);
}
function listwa(b, A, B, gr, h, m = M.grafit) {  
  const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, n = [-(B[1] - A[1]) / l * gr / 2, (B[0] - A[0]) / l * gr / 2], p = (Q, k, z) => [Q[0] + n[0] * k, Q[1] + n[1] * k, Q[2] - z];
  for (const k of [1, -1]) b.wielokat([p(A, k, 0), p(B, k, 0), p(B, k, h), p(A, k, h)], m); for (const z of [0, h]) b.wielokat([p(A, 1, z), p(B, 1, z), p(B, -1, z), p(A, -1, z)], m); for (const Q of [A, B]) b.wielokat([p(Q, 1, 0), p(Q, -1, 0), p(Q, -1, h), p(Q, 1, h)], m);
}
function rura(b, P, r = .055, m = M.grafit, zakl = .6, n = 6) { for (let i = 0; i < P.length - 1; i++) { const p = new T.Vector3(...P[i]), q = new T.Vector3(...P[i + 1]), d = q.clone().sub(p), g = new T.CylinderGeometry(r, r, d.length() + r * zakl, n, 1, true); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize())); g.translate(...p.add(q).multiplyScalar(.5).toArray()); b.dodaj(g, m); } }
const rynna = (b, A, B, z) => rura(b, [[...A, z], [...B, z]], .08, M.grafit, 0);
function komin(b, x, y, dx, dy, zt, {wneki = 0, daszek = 0, bialy = 0} = {}) {
  const m = bialy ? M.len : M.luk, z0 = zKorp(x, Math.abs(y) + dy / 2) - .3; b.klocek(x, y, z0, dx, dy, zt - .5 - z0, m); b.klocek(x, y, z0 + .1, dx + .1, dy + .1, .3, M.grafit); b.klocek(x, y, zt - .5, dx + .08, dy + .08, .1, m); b.klocek(x, y, zt - .4, dx + .14, dy + .14, .32, m); b.klocek(x, y, zt - .08, dx + .22, dy + .22, .09, M.granit);
  const n = Math.max(2, Math.round(dx / .28)); for (const k of [-1, 1]) { for (let i = 0; i < n; i++) { const u = x - dx / 2 + dx * (i + .5) / n; b.klocek(u, y + k * (dy / 2 + .068), zt - .3, .11, .02, .14, M.ciemne); if (wneki) b.klocek(u, y + k * (dy / 2 + .004), zt - .92, .1, .02, .36, M.ciemne); } if (wneki) for (const e of [-.14, .14]) b.klocek(x + k * (dx / 2 + .004), y + e, zt - .92, .02, .1, .36, M.ciemne); }
  if (daszek) { b.walec(x + dx * .25, y, zt, .07, .3, M.cynk, 8); b.walec(x + dx * .25, y, zt + .3, .16, .1, M.cynk, 8, .02); }
}
function kominBialy(b, x, y, dx, dy, zt) {  
  const zd = Math.max(zKorp(x, y), Math.abs(y) > 4 ? zSkrz(x) : 0), z0 = zd - .6, z1 = zt - .34; b.klocek(x, y, z0, dx, dy, z1 - z0, M.biel); b.klocek(x, y, z0, dx + .1, dy + .1, .78, M.grafit); b.klocek(x, y, z1 - .16, dx + .08, dy + .08, .1, M.biel); b.klocek(x, y, z1, dx + .14, dy + .14, .06, M.granit); b.klocek(x, y, z1 + .061, dx * .6, dy * .6, .03, M.ciemne);
  for (const i of [-1, 1]) for (const j of [-1, 1]) b.klocek(x + i * (dx / 2 - .03), y + j * (dy / 2 - .03), z1 + .06, .03, .03, .17, M.grafit); const a = dx / 2 + .12, c = dy / 2 + .12, h = z1 + .23, R4 = [[-a, -c], [a, -c], [a, c], [-a, c]].map(([u, v]) => [x + u, y + v, h]); for (let i = 0; i < 4; i++) b.wielokat([R4[i], R4[(i + 1) % 4], [x, y, h + .17]], M.grafit); b.wielokat(R4, M.ciemne);
}
 
function skrzydlo(nazwa, S, zaw, kier, szer, d, g, {w = -.24, szyba = 0, strz = 0, m = M.braz2, deski = 0} = {}) {
  if (deski) return drzwiDeski(nazwa, S, zaw, kier, szer, d, g, w, strz, deski);
  const b = new Bud({nazwa, x: OX, y: OY}), s = new Sciana(b, [0, 0], [1, 0]), q = {s: kier * szer / 2, sz: szer, d: 0, g: g - d, typ: strz ? 'luk' : 'prost', strz}, K = obrysOtworu(q), a = Math.min(0, kier * szer), e = a + szer, W = szyba && [[a + .1, szyba[0]], [e - .1, szyba[0]], [e - .1, szyba[1]], [a + .1, szyba[1]]], pl = ksztalt(K);
  if (W) pl.holes.push(sciezka(W)); s.plyta(pl, .025, m); s.plyta(pl, -.025, m); s.oscieze(K, .025, -.025, m); if (W) { s.oscieze(W, .025, -.025, m); s.plyta(ksztalt(W), 0, M.szyba, (u, z) => [(u - a) / szer, .1 + .5 * z / (g - d)]); }
  const zg = g - d - strz; for (const [z0, z1] of szyba ? [[.12, szyba[0] - .12]] : [[.12, zg * .42], [zg * .5, zg - .1]]) if (z1 > z0 + .1) s.kl(a + .12, e - .12, z0, z1, .025, .042, m); const kl = kier > 0 ? e - .06 : a + .06; s.kl(kl - .02, kl + .02, .95, 1.15, .025, .045, m); s.kl(Math.min(kl, kl - kier * .1), Math.max(kl, kl - kier * .1), 1.04, 1.07, .05, .07, m);
  const o = b.siatka(), p = S.na(zaw, d, w), [X, Y] = naPlan(p[0], p[1]); o.position.copy(swiat(X, Y, Z0 + d)); o.rotation.y = KAT * Math.PI / 180 + Math.atan2(S.d[1], S.d[0]); o.userData = {drzwi: true, kier}; return o;
}

 
function drzwiDeski(nazwa, S, zaw, kier, szer, d, g, w, strz, nas) {
  const b = new Bud({nazwa, x: OX, y: OY}), s = new Sciana(b, [0, 0], [1, 0]), H = g - d, a = Math.min(0, kier * szer), e = a + szer, q = {s: (a + e) / 2, sz: szer, d: 0, g: H, typ: 'luk', strz}, K = obrysOtworu(q), zn = H - nas, o1 = {...q, sz: szer - .2, d: zn, g: H - .09, strz: strz * .85}, O = obrysOtworu(o1), pl = ksztalt(K); pl.holes.push(sciezka(O));
  s.plyta(pl, .02, M.deskac); s.plyta(pl, -.025, M.deskad); s.oscieze(K, .02, -.025, M.deskad); s.oscieze(O, .03, -.025, M.braz2); s.plyta(ksztalt(O), 0, M.szyba, (u, z) => [(u - a) / szer, .72 + .28 * (z - zn) / nas]);
  const n = Math.round((szer - .03) / .125), t = (szer - .03) / n; for (let i = 0; i < n; i++) s.kl(a + .015 + t * i + .005, a + .015 + t * (i + 1) - .005, .03, zn - .1, .02, .036, i % 3 === 1 ? M.braz2 : M.deskad, 0, 0);
  s.kl(a + .01, e - .01, zn - .1, zn - .005, .02, .05, M.braz2); s.kl(a + .01, e - .01, .02, .16, .02, .046, M.braz2); s.pierscien(K, O, .03, M.braz2); s.oscieze(K, .03, .02, M.braz2);
  for (const u of [-.17, .17]) s.kl(q.s + u * szer - .011, q.s + u * szer + .011, zn, H - .1 - strz * .12, .004, .024, M.braz2, 0, 0); { const z = zn + (nas - .09) * .48; s.kl(o1.s - o1.sz / 2, o1.s + o1.sz / 2, z - .01, z + .01, .004, .022, M.braz2, 0, 0); }  
  for (const z of [.34, zn - .34]) { const l = kier * szer * .74, x0 = Math.min(kier * .02, l), x1 = Math.max(kier * .02, l); s.kl(x0, x1, z - .026, z + .026, .036, .046, M.grafit); s.czworo([[l, z - .055, .047], [l + kier * .1, z, .047], [l, z + .055, .047], [l - kier * .03, z, .047]], M.grafit); for (let i = 0; i < 4; i++) { const x = kier * szer * (.1 + .19 * i); s.kl(x - .012, x + .012, z - .012, z + .012, .046, .054, M.cynk, 0, 0); } }
  const k = kier * (szer - .1); s.kl(k - .03, k + .03, .9, 1.16, .036, .046, M.grafit); s.kl(k - .012, k + .012, 1.05, 1.075, .046, .09, M.grafit); s.kl(Math.min(k, k - kier * .13), Math.max(k, k - kier * .13), 1.05, 1.075, .075, .095, M.grafit); s.kl(k - .008, k + .008, .95, 1.0, .046, .049, M.ciemne, 0, 0);
  const o = b.siatka(), p = S.na(zaw, d, w), [X, Y] = naPlan(p[0], p[1]); o.position.copy(swiat(X, Y, Z0 + d)); o.rotation.y = KAT * Math.PI / 180 + Math.atan2(S.d[1], S.d[0]); o.userData = {drzwi: true, kier}; return o;
}

 
 
export default ({taras: zTarasem = true, glicynia: zGlicynia = zTarasem} = {}) => {
  materialy(); CADt = !zTarasem; const b = new Bud({nazwa: 'dwor', x: PX, y: PY, kat: KAT, z: Z0}), W = [], drzwi = [], okap = 5.93, sc = (P0, P1) => { const s = new Sciana(b, P0, P1); W.push(s); return s; };
   
  for (const [x0, x1, X] of [[XE, RE, [11.65, 9.53, 6.63, 4.50]], [RW, XW, [-4.33, -6.48, -9.38, -11.57]]]) {
    const s = sc([x0, YF], [x1, YF]), L = x0 === XE; s.mur({gora: okap, otwory: X.map(x => s.T1(s.s(x)))}); s.cokol(X.map(x => s.piw(s.s(x), {d: L ? -.3 : -.12})));
    s.fryz(L ? .55 : 0, L ? s.dl : s.dl - .55); pinakiel(s, L ? 0 : s.dl, L ? 1 : -1, M.cegla); if (!L) for (const x of X) s.kl(s.s(x) - .7, s.s(x) + .7, -.05, .03, 0, .7, M.grafit);  
  }
   
  const r = sc([RE, YR], [RW, YR]), zg = x => zRyz(x) - .06, AR = [[1.885, 1.135], [.13, 1.305], [-1.64, 1.15]].map(([x, sz]) => ({s: r.s(x), sz, d: PODLOGA, g: 3.80, typ: 'luk', strz: .15}))  ; r.zew = 1;
  r.mur({dol: PODLOGA - .001, gora: [[0, zg(RE)], [RE - XK, zg(XK)], [r.dl, zg(RW)]], m: M.ryz, otwory: [...AR, ...[1.21, -.84].map(x => r.T2(r.s(x), {d: 5.55, g: 7.1, slem: 6.6, m: M.ryz})), r.oko(r.s(XK), M.ryz)]});
  r.mur({dol: PODLOGA - .001, gora: 4.2, m: M.cien, w: -.46, otwory: AR}); for (const q of AR) { r.oscieze(obrysOtworu(q), 0, -.46, M.ryz, 1); r.luk(q, .27, .025, .03, M.lukr); } { const c = r.s(.13), P = [[c - .07, 3.77], [c + .07, 3.77], [c + .115, 4.1], [c - .115, 4.1]]; r.plyta(ksztalt(P), .07, M.granit); r.oscieze(P, .07, .02, M.granit); }  
  [[RE, 2.46], [1.31, .79], [-.53, -1.06], [-2.22, RW]].forEach(([a, c], i) => { const nar = i % 3 === 0, y1 = nar ? 7.01 : YR - .46, B = (e, z0, z1) => b.klocek((a + c) / 2, (YR + y1) / 2, z0, a - c + 2 * e, YR - y1 + 2 * e, z1 - z0, M.ryz); B(.075, PODLOGA, .84); B(.045, .84, .95); B(.035, 3.05, 3.15); B(.05, 3.3, 3.38); B(.085, 3.38, 3.5); if (nar) b.klocek((a + c) / 2, 7.105, .7, a - c - .02, .19, 3.3, M.ryz); });
  r.skos(.3, zg(RE - .3) - .02, RE - XK, zg(XK) - .02); r.skos(RE - XK, zg(XK) - .02, r.dl - .3, zg(RW + .3) - .02);
  for (const x of [1.13, -.76]) { const c = r.s(x), z = 4.62; for (const k of [-1, 1]) b.belka(r.na(c - .17, z - k * .2, .03 + k * .004), r.na(c + .17, z + k * .2, .03 + k * .004), .034, M.ciemne, .05); r.kl(c - .035, c + .035, z - .035, z + .035, .02, .062, M.ciemne); }  
  for (const [x, L] of [[RE, 1], [RW, 0]]) {  
    const od = y => L ? new Sciana(b, [x, y], [x, YR]) : new Sciana(b, [x, YR], [x, y]), s = od(3.0), dolny = od(YF - .2); dolny.mur({gora: 5.2, dol: PODLOGA, m: M.ryz}); dolny.cokol();
    s.mur({dol: 5.2, gora: zRyz(RW) - .02, m: M.ryz}); s.fryz(L ? 0 : .55, L ? s.dl - .55 : s.dl, 7.36, 7.83); pinakiel(s, L ? s.dl : 0, L ? -1 : 1, M.ryz, {z: 6.25, zt: 8.0});
  }
   
  const tyl = sc([RE - .43, 4.92], [RW + .42, 4.92]), dq = {s: tyl.s(.14), sz: 1.3, d: PODLOGA + .005, g: 3.62, typ: 'luk', strz: .16}; tyl.mur({dol: PODLOGA - .01, gora: 4.2, m: M.cien, otwory: [tyl.T1(tyl.s(1.8), M.cien), tyl.T1(tyl.s(-1.62), M.cien), dq]}); tyl.oscieze(obrysOtworu(dq), 0, -.4, M.cegla); tyl.luk(dq, .27, .025, .06, M.cien); tyl.wew.push(dq);
  { const f = tyl.rama(dq, .07, -.2, .08, M.braz), l = f.s - f.sz / 2, p = f.s + f.sz / 2, h = f.sz / 2 - .004; tyl.kl(l, p, 2.82, 2.94, -.27, -.18, M.braz); tyl.plyta(ksztalt(obrysOtworu({...f, d: 2.94})), -.25, M.szyba, (s, z) => [s - f.s + .5, .75 + (z - 2.94) / 3]); drzwi.push(skrzydlo('dwor_drzwi_glowne_L', tyl, l, 1, h, PODLOGA + .015, 2.82, {szyba: [.75, 2.0]}), skrzydlo('dwor_drzwi_glowne_P', tyl, p, -1, h, PODLOGA + .015, 2.82, {szyba: [.75, 2.0]})); }
  { const e = new Sciana(b, [RE - .43, 7.1], [RE - .43, 4.92]), w = new Sciana(b, [RW + .42, 4.92], [RW + .42, 7.1]), n = {s: 1.15, sz: 1.0, d: PODLOGA + .02, g: 3.0, typ: 'luk', strz: .16}; e.mur({dol: PODLOGA, gora: 4.2, m: M.cien}); w.mur({dol: PODLOGA, gora: 4.2, m: M.cien, otwory: [n]}); w.oscieze(obrysOtworu(n), 0, -.12, M.cegla); w.plyta(ksztalt(obrysOtworu(n)), -.12, M.cien); w.luk(n, .27, .025, .06, M.cien); }
  b.klocek(.095, 6.05, 4.15, 5.1, 2.3, .1, M.cien); b.klocek(.095, 6.04, PODLOGA - .14, 5.0, 2.32, .14, M.granit); b.klocek(.095, 7.59, PODLOGA - .16, 5.92, .78, .16, M.granit);  
   
  const szczyt = (P0, P1, os, O, C, kon = .32) => { const s = sc(P0, P1), c = s.s(...os), z = u => ZK - .06 - N1 * Math.abs(u - c); s.mur({gora: [[0, z(0)], [c, z(c)], [s.dl, z(s.dl)]], otwory: [...O(s), s.oko(c)]}); s.cokol(C(s)); s.skos(.32, z(.32) - .02, c, z(c) - .02); s.skos(c, z(c) - .02, s.dl - kon, z(s.dl - kon) - .02); return s; }, male = {sz: .8, g: 6.4, slem: 0, strz: .1};
  const nw = szczyt([XW, YF], [XW, YP], [XW, 0], s => {
    const d = {s: 3.40, sz: .95, d: .745, g: 2.90, typ: 'luk', strz: .13}; s.oscieze(obrysOtworu(d), 0, -.36, M.cegla); s.luk(d, .27, .03, .13, M.luk); s.wew.push(d); s.rama(d, .06, -.2, .08, M.braz2); drzwi.push(skrzydlo('dwor_drzwi_boczne', s, d.s - .41, 1, .82, .8, 2.84, {strz: .12, deski: .56})); for (const k of [-1, 1]) for (let i = 0; i < 9; i++) { const z0 = .77 + i * .2264, a = d.s + k * d.sz / 2, e = a + k * (i % 2 ? .24 : .36), l = Math.min(a, e), p = Math.max(a, e); s.czworo([[l, z0, .025], [p, z0, .025], [p, z0 + .2264, .025], [l, z0 + .2264, .025]], M.luk); }  
    return [d, s.T1(5.15), s.T1(7.85), s.T2(2.65, male), s.T2(5.20), s.T2(7.90), s.T2(10.60, male)];
  }, s => [5.15, 7.85].map(u => s.piw(u, {d: -.1})));
  { for (let i = 0; i < 3; i++) nw.kl(2.75, 4.05, -.5, PODLOGA - .02 - .23 * i, .3 * i, .6 + .3 * i, M.granit); }
  szczyt([XE, YP], [XE, YF], [XE, 0], s => { const n = {s: 8.07, sz: 1.34, d: .76, g: 3.7, typ: 'luk', strz: .17}; s.oscieze(obrysOtworu(n), 0, -.14, M.cien); s.plyta(ksztalt(obrysOtworu(n)), -.14, M.ryz); s.luk(n); return [s.T1(2.47), s.T1(4.92), n, s.T1(10.52), s.T2(2.45, {...male, sz: .85}), s.T2(5.0), s.T2(7.97), s.T2(10.5, {...male, sz: .85})]; }, s => [s.piw(2.47, {d: -.17}), s.piw(4.92, {d: -.2}), s.piw(8.07, {co: 'mur', d: -.24}), s.piw(10.52, {d: -.28})]);
  szczyt([SW, YS], [SE, YS], [XK, YS], s => {
    const g = s.T1(s.s(1.40), M.cegla, {dol: .76, drzwi: 1}), f = s.rama({s: g.s, sz: 1.1, d: .77, g: 3.6, typ: 'luk', strz: .15}, .06, -.2, .08, M.braz); s.kl(f.s - f.sz / 2, f.s + f.sz / 2, 2.89, 3.0, -.27, -.18, M.braz); s.plyta(ksztalt(obrysOtworu({...f, d: 3})), -.25, M.szyba, (u, z) => [u - f.s + .5, .8 + (z - 3) / 3]); drzwi.push(skrzydlo('dwor_drzwi_ogrodowe', s, f.s - f.sz / 2, 1, f.sz, .83, 2.89, {szyba: [.16, 1.95]}));
    return [s.T1(s.s(-3.5)), s.T1(s.s(-1.46)), g, s.T1(s.s(3.52)), s.T2(s.s(-3.75), {...male, g: 6.35}), s.T2(s.s(-1.42), {sz: 1.24, d: 4.56, slem: 6.38}), s.T2(s.s(1.47), {sz: 1.24, d: 4.56, slem: 6.38}), s.T2(s.s(3.70), {...male, d: 5.55})];
  }, s => { const q = s.piw(s.s(1.4), {sz: 1.0, d: -1.18, g: .42, co: 'drzwi'}); drzwi.push(skrzydlo('dwor_drzwi_piwnica', s, q.s - .5, 1, 1.0, -1.17, .42, {strz: .12, w: -.18})); return [s.piw(s.s(-3.5), {d: -.16}), s.piw(s.s(-1.46), {d: -.16}), q, s.piw(s.s(3.52), {d: -.16})]; }, .02);
   
  { const s = sc([XW, YP], [SW, YP]), k = {s: s.s(-7.1), sz: 1.0, d: 3.1, g: 4.4, typ: 'luk', strz: .12}, d = {...k, d: .02, g: 2.45}; s.oscieze(obrysOtworu(k), 0, -.2, M.cegla); s.luk(k, .25); s.okno(k, {slem: 3.95, w: -.14}); s.kl(k.s - .55, k.s + .55, 2.99, 3.1, 0, .035, M.luk, 1); s.oscieze(obrysOtworu(d), 0, -.36, M.cegla); s.luk(d, .25); s.wew.push(d); drzwi.push(skrzydlo('dwor_drzwi_park', s, d.s - .5, 1, 1.0, .03, 2.45, {strz: .12, w: -.16, deski: .62}));
    s.mur({gora: okap, otwory: [s.T1(s.s(-10.25)), k, {...d, d: .7401}]}); const c = ksztalt([[0, -2.2], [s.dl, -2.2], [s.dl, .62], [0, .62]]); c.holes.push(sciezka(obrysOtworu(s.piw(s.s(-10.25), {d: -.3}))), sciezka(obrysOtworu({...d, typ: 'prost', g: .619}))); s.plyta(c, 0, M.kamien); for (const [u, v] of [[-.05, d.s - .5], [d.s + .5, s.dl]]) s.kl(u, v, .62, .75, -.02, .05, M.luk, 1); s.fryz(.55, s.dl); pinakiel(s, 0, 1, M.cegla, {cynk: 0}); s.kl(d.s - .75, d.s + .75, -1.2, 0, 0, .9, M.granit); s.kl(d.s - .75, d.s + .75, -1.2, -.2, .9, 1.25, M.granit); }
  { const s = sc([SW, YP], [SW, YS]), o = [[1.6, 2.4], [3.7, 4.5]].map(([d, g]) => ({s: .7, sz: .42, d, g, typ: 'prost'})); for (const q of o) { s.oscieze(obrysOtworu(q), 0, -.2, M.cegla); s.okno(q, {w: -.12}); s.kl(q.s - .25, q.s + .25, q.d - .1, q.d, 0, .03, M.luk, 1); } s.mur({gora: okap, otwory: o}); s.cokol(); s.fryz(.17, s.dl - .55); pinakiel(s, s.dl, -1, M.cegla, {cynk: 0}); }
  { const s = sc([SE, YS], [SE, YP]); s.mur({gora: okap}); s.cokol(); s.fryz(.55, s.dl - .17); pinakiel(s, 0, 1, M.cegla, {glowa: 0, zt: 5.76}); }  
  { const s = sc([SE, YP], [XE, YP]); let O; if (WNEKA_SE === 'okna') O = [7.8, 10.45].map(x => s.T1(s.s(x))); else { O = [[7.8, 1.4], [10.45, 2.2]].map(([x, sz]) => ({s: s.s(x), sz, d: .75, g: 3.8, typ: 'prost'})); for (const q of O) { s.oscieze(obrysOtworu(q), 0, -.5, M.cegla); s.plyta(ksztalt(obrysOtworu(q)), -.5, M.ciemne); } s.kl(.3, 5.4, 3.8, 4.02, 0, .03, M.grafit); }
    s.mur({gora: okap, otwory: O}); s.cokol([7.8, 10.45].map(x => s.piw(s.s(x), {d: -.16}))); s.fryz(0, s.dl - .55); pinakiel(s, s.dl, -1, M.cegla, {cynk: 0}); }
   
  const e = 6.77, nx = .6, ny = 6.13, ek = zKorp(0, e), h1 = Math.hypot(1, N1), h2 = Math.hypot(1, N2), zn = zKorp(0, ny) + .03;
  for (const k of [-1, 1]) {
    const X0 = k < 0 ? XW - .15 : XE + .15, X1 = k < 0 ? XW + nx : XE - nx, RX = k < 0 ? RW + .02 : RE - .02, yk = N2 / N1 * Math.abs(RX - XK), X2 = XK + k * e, ys = YS - .15, xs = XK + k * ny, er = 3.27, X3 = XK + k * er, y3 = er * N2 / N1, z3 = zRyz(X3), yr = YR + .15, xn = XK + k * 2.62;
    const uN = (x, y) => [x, -h1 * Math.abs(y)], uS = (x, y) => [y, -h1 * Math.abs(x - XK)], uR = (x, y) => [y, -h2 * Math.abs(x - XK)];
    polac(b, [[X0, 0], [XK, 0], [RX, yk], [RX, e], [X1, e], [X1, ny], [X0, ny]], zKorp, uN); polac(b, [[X0, 0], [XK, 0], [X2, -e], [X1, -e], [X1, -ny], [X0, -ny]], zKorp, uN);
    const pelny = k > 0, yz = pelny ? ys : YS + nx, xw = pelny ? X2 : xs; polac(b, pelny ? [[XK, 0], [X2, -e], [X2, ys], [XK, ys]] : [[XK, 0], [X2, -e], [X2, YS + nx], [xs, YS + nx], [xs, ys], [XK, ys]], zSkrz, uS); polac(b, [[XK, 0], [X3, y3], [X3, YR - nx], [xn, YR - nx], [xn, yr], [XK, yr]], zRyz, uR);
    for (const g of [-1, 1]) listwa(b, [X0, g * ny, zn], [X0, 0, ZK + .03], .09, .24); listwa(b, [xw, ys, zSkrz(xw) + .03], [XK, ys, ZK + .03], .09, .24); listwa(b, [xn, yr, zRyz(xn) + .03], [XK, yr, ZK + .03], .09, .24);  
    for (const [A, B, z] of [[[RX, e], [X1, e], ek], [[X2, -e], [X1, -e], ek], [[X2, -e], [X2, yz], ek], [[X3, y3], [X3, YR - nx], z3]]) listwa(b, [...A, z + .008], [...B, z + .008], .03, .15);
    rynna(b, [RX + k * .02, e + .08], [X1, e + .08], ek - .07); rynna(b, [X2 + k * .08, -e - .08], [X1, -e - .08], ek - .07); rynna(b, [X2 + k * .08, -e - .08], [X2 + k * .08, yz], ek - .07); rynna(b, [X3 + k * .08, y3 + .1], [X3 + k * .08, YR - nx], z3 - .07);
    const xr = (k < 0 ? RW : RE) + k * .16, xp = X1 - k * .1; rura(b, [[xr, e + .08, ek - .1], [xr, e + .04, ek - .35], [xr, YF + .24, ek - .5], [xr, YF + .22, 4.85], [xr, YF + .09, 4.6], [xr, YF + .09, .02]]); rura(b, [[xp, -e - .08, ek - .1], [xp, -e - .06, 4.4], [xp + k * .1, YP - .1, 4.1], [xp + k * .1, YP - .1, -.7]]);  
    listwa(b, [XK, 0, ZK + .015], [X2, -e, ek + .015], .16, .02); listwa(b, [XK, 0, ZK + .015], [RX, yk, zKorp(0, yk) + .015], .16, .02);  
  }
  rura(b, [[XW - .15, 0, ZK - .01], [XE + .15, 0, ZK - .01]], .1, M.grafit, 0); rura(b, [[XK, YS - .15, ZK - .01], [XK, YR + .15, ZK - .01]], .1, M.grafit, 0);  
  komin(b, -10.3, 2.3, 1.2, .62, 10.55, {daszek: 1}); komin(b, -2.9, 1.95, .8, .6, 10.32, {wneki: 1}); kominBialy(b, 4.0, -1.9, .66, .52, 11.45); kominBialy(b, 4.85, -5.4, .46, .46, 10.55); b.walec(-7.7, -.2, 9.7, .06, .5, M.grafit, 8); b.walec(-7.7, -.2, 10.2, .1, .08, M.grafit, 8, .03);
  const cienie = g => { for (const m of g.children) { if (m.material === M.zielen) m.customDepthMaterial = GL ||= S.glebia(M.zielen); if ([M.szklo, M.lampa].includes(m.material)) m.castShadow = false; if (m.material === M.szklo) { m.renderOrder = 3; m.receiveShadow = false; } } return g; };
  const grupa = (nazwa, f) => { const t = new Bud({nazwa, x: PX, y: PY, kat: KAT, z: Z0}); Z = new Zielen(); f(t); Z.koniec(t); return cienie(t.siatka()); };
  Z = new Zielen(); przedFrontem(b); ogrod(b); bluszcz(); Z.koniec(b); const g0 = cienie(b.siatka()); g0.add(...przedpole(b), ...drzwi); const gr = zLod(g0, {czesci: [DALEKO()], dodatki: [{nazwa: 'dwor_drzwi', co: /^dwor_drzwi_/, odl: 7, stale: 1}, {nazwa: 'dwor_przedpole', co: /^dwor_(trawa|bruk)$/, odl: 95, zDala: true}]}); gr.add(wnetrze(W)); if (zTarasem) gr.add(grupa('dwor_taras', taras)); if (zGlicynia) gr.add(grupa('dwor_glicynia', t => glicynia(t, zTarasem ? G_WLASNA : G_CAD))); return gr;
};

 
const DALEKO = () => ({nazwa: 'dwor', surowe: 1.2, uklad: {x: PX, y: PY, kat: KAT, z: Z0}, wnetrze: [[XW + .1, XE - .1, YP + .1, YF - .1, -3, 9.2], [SW + .1, SE - .1, YS + .1, 0, -3, 9.2], [RW + .1, RE - .1, 0, 6.9, 0, 9.2]], sciany: [
  sciana('B', YF, XW, RW, -1, 5.98), sciana('B', YF, RE, XE, -1, 5.98), sciana('B', YR, RW, RE, .4, ZK, {tyl: 3}), sciana('K', RW, YF, YR, .4, 8, {tyl: .3}), sciana('P', RE, YF, YR, .4, 8, {tyl: .3}),
  sciana('K', XW, YP, YF, -1.6, ZK), sciana('P', XE, YP, YF, -1.6, ZK), sciana('A', YP, XW, SW, -2.2, 5.98), sciana('A', YP, SE, XE, -2.2, 5.98), sciana('A', YS, SW, SE, -2.4, ZK), sciana('K', SW, YS, YP, -2.4, 5.98, {tyl: .3}), sciana('P', SE, YS, YP, -2.4, 5.98, {tyl: .3}),
  polD(XW - .15, XE + .15, -6.77, 5.84, 0, ZK + .03), polD(XW - .15, XE + .15, 6.77, 5.84, 0, ZK + .03), polacV(YS - .15, 0, XK - 6.77, 5.84, XK, ZK + .03), polacV(YS - .15, 0, XK + 6.77, 5.84, XK, ZK + .03), polacV(1.5, YR + .15, XK - 3.27, 7.87, XK, ZK + .03), polacV(1.5, YR + .15, XK + 3.27, 7.87, XK, ZK + .03)]});
let CADt = false, GL = null;
 
function przedFrontem(b) {
  for (let i = 0; i < 4; i++) b.klocek(.1, 8.0 + .14 * i, -.4, 4.7, .74 + .28 * i, PODLOGA - .02 - .17 * i + .4, M.granit); for (const x of [2.85, -2.65]) { b.klocek(x, 8.27, -.4, .75, 1.15, .96, M.kamien); b.klocek(x, 8.27, .56, .85, 1.25, .12, M.granit); }
  const a = -3.0, c = 3.3, TZ = y => -.3 * Math.max(0, (y - 8.6) / 6.4) + .02; b.wielokat([[a, 7.7, .02], [c, 7.7, .02], [c, 8.6, .02], [a, 8.6, .02]], M.bruk); b.wielokat([[a, 8.6, .02], [c, 8.6, .02], [c, 14.65, TZ(14.65)], [a, 14.65, TZ(14.65)]], M.bruk);
  for (const x of [a, c]) b.wielokat([[x, 7.7, -1.6], [x, 14.65, -1.6], [x, 14.65, TZ(14.65)], [x, 8.6, .02], [x, 7.7, .02]], M.granit, p => [p[1], p[2]]);
  for (let i = 0; i < 3; i++) { const x0 = a - .45 * i, x1 = c + .35 * i, y0 = i ? 12.5 : 14.6, y1 = 15 + .58 * i, z = -.27 - .16 * i; b.klocek((x0 + x1) / 2, (y0 + y1) / 2, -1.6, x1 - x0, y1 - y0, z + 1.6, M.granit); b.klocek((x0 + x1) / 2, y1 - .17, z - .05, x1 - x0 + .06, .42, .065, M.granit); }
  ziarno = 27; for (const x of [2.2, -1.9]) { b.klocek(x, 14.1, -.28, 1.6, .6, .5, M.granit); b.klocek(x, 14.1, .22, 1.44, .44, .015, M.ziemia); for (let i = 0; i < 7; i++) Z.klosy(x - .62 + i * .207, 14.1 + (los() - .5) * .16, .22, .42, .17, 11, i % 3 ? [10, 11, 12] : [13]); for (let i = 0; i < 5; i++) Z.zwis(x - .6 + i * .3, 14.4, .24, .34); }  
  for (const [x, y, k] of [[-6.9, 13.9, 1], [7.0, 13.5, -1]]) { const z = zGrunt(x, y); b.walec(x, y, z - .3, .2, .55, M.grafit, 10, .17); b.walec(x, y, z + .25, .15, .5, M.grafit, 10, .1); b.walec(x, y, z + .75, .12, .06, M.grafit, 10); b.walec(x, y, z + .81, .055, 3.9, M.grafit, 8, .035); b.walec(x, y, z + 2.2, .06, .08, M.grafit, 8); let p = [x, y, z + 4.7]; for (let i = 1; i <= 8; i++) { const f = Math.PI * i / 8, q = [x + k * (.45 - .45 * Math.cos(f)), y, z + 4.7 + .42 * Math.sin(f)]; rura(b, [p, q], .028); p = q; } b.walec(p[0], p[1], p[2] - .12, .1, .14, M.grafit, 10, .05); b.walec(p[0], p[1], p[2] - .3, .27, .18, M.grafit, 12, .1); b.walec(p[0], p[1], p[2] - .42, .1, .14, M.swiatlo, 10, .16); }
  {  
    const x = 13.1, y = 10.2, z = zGrunt(x, y), R = .8; b.walec(x, y, z - .3, R, 1.02, M.cegla, 20); b.walec(x, y, z + .72, R + .09, .12, M.kamien, 20); b.walec(x, y, z + .84, R - .16, .012, M.grafit, 18);
    for (let i = -3; i <= 3; i++) { const t = i * .17, d = Math.sqrt(.42 - t * t); b.belka([x - d, y + t, z + .875], [x + d, y + t, z + .875], .028, M.kamien); b.belka([x + t, y - d, z + .885], [x + t, y + d, z + .885], .028, M.kamien); }
    for (const k of [-1, 1]) { b.klocek(x + k * .74, y, z + .8, .11, .11, 1.42, M.braz2); for (const q of [-1, 1]) b.belka([x + k * .74, y + q * .72, z + 1.72], [x + k * .74, y, z + 2.24], .07, M.braz2); b.wielokat([[x - 1.02, y + k * .82, z + 1.7], [x + 1.02, y + k * .82, z + 1.7], [x + 1.02, y, z + 2.32], [x - 1.02, y, z + 2.32]], M.cynk); }
    b.belka([x - .74, y, z + 1.62], [x + .74, y, z + 1.62], .1, M.braz2); b.belka([x - 1.04, y, z + 2.33], [x + 1.04, y, z + 2.33], .07, M.cynk); }  
   
   
  for (const [x, y, sx, sy, sz, f] of [[-6.2, 15.75, 1.12, .86, .92, 1.3], [-4.75, 15.95, .5, .4, .42, 4.1]]) {
    const duzy = f < 2, z0 = zGrunt(x, y), g = new T.SphereGeometry(1, duzy ? 20 : 11, duzy ? 12 : 7).toNonIndexed(), p = g.attributes.position, C = new Float32Array(p.count * 3), baza = new T.Color('#aca594'), ciem = new T.Color('#7f7a6c'), por = new T.Color('#b9ad76'), mech = new T.Color('#71803f'), k = new T.Color();
    for (let i = 0; i < p.count; i++) {
      const a = p.getX(i), q = -p.getZ(i), c = p.getY(i), u = 1 + .1 * Math.sin(a * 2.3 + f) * Math.cos(q * 2.1 - f) + .08 * Math.sin(c * 3.7 + a * 3.2 + f) + .045 * Math.sin(q * 6 + a * 4.4) - .16 * Math.pow(Math.max(0, a * .62 - q * .45 + c * .64), 5), X = (Math.sign(a) * Math.pow(Math.abs(a), .84) + .1 * c) * u, Y = Math.sign(q) * Math.pow(Math.abs(q), .88) * u, h = .22 + c * (c > 0 ? .78 : 1) * (1 + .16 * Math.sin(a * 2.7 + f) + .07 * Math.sin(q * 4.3 + a)), ns = .5 + .25 * (Math.sin(a * 9 + q * 4 + f) + Math.sin(q * 11 - c * 7 + a * 3));
      p.setXYZ(i, x + X * sx, y + Y * sy, z0 + h * sz); k.copy(ciem).lerp(baza, gladko(-.3, .5, c)).multiplyScalar(.95 + .1 * ns); k.lerp(por, .62 * gladko(.6, .85, ns) * gladko(-.1, .4, c)); k.lerp(mech, .9 * (1 - gladko(.08, .42, h + .16 * (ns - .5)))); k.toArray(C, i * 3);
    }
    g.computeVertexNormals(); const n = g.attributes.normal, su = new Map(), kl = i => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 500)).join(); for (let i = 0; i < p.count; i++) { const v = su.get(kl(i)) || [0, 0, 0]; v[0] += n.getX(i); v[1] += n.getY(i); v[2] += n.getZ(i); su.set(kl(i), v); } for (let i = 0; i < p.count; i++) n.setXYZ(i, ...jed(su.get(kl(i))));  
    g.setAttribute('color', new T.BufferAttribute(C, 3)); b.dodaj(g, M.glaz);
  }
  ziarno = 19; for (let x = -9.6; x < 6.2;) { const l = .7 + los() * .8, c = x + l / 2, z = zGrunt(c, 17.1), dy = (los() - .5) * .06; b.klocek(c, 17.1 + dy, z - .3, l - .03, .3, .37 + los() * .03, M.granit); x += l; }  
}

 
const daleko = odDworu;
export function zGrunt(x, y) { if (odDworu(x, y) <= 10) return zPrzyDworze(x, y); const [X, Y] = naPlan(x, y); return wysokosc(X, Y) - Z0; }
export const gruntDworu = (X, Y) => { const [x, y] = doDworu(X, Y); return daleko(x, y) > 10 ? null : zGrunt(x, y) + Z0; };  
 
const gladko = (a, b, v) => { const u = Math.max(0, Math.min(1, (v - a) / (b - a))); return u * u * (3 - 2 * u); }, szum = (x, y) => (Math.sin(x * 1.9 + y * .7) + Math.sin(y * 2.3 - x * .9 + 2) + .8 * Math.sin(x * 4.1 + 1) * Math.sin(y * 3.7)) / 2.8;
function przedpole(b) {
  const RD = [-.35, .4, 1.1, 1.8, 2.5, 3.2, 3.9, 4.6, 5.3, 6, 6.7, 7.4, 8, 8.6, 9.2, 9.9], O = [], bok = (x0, y0, x1, y1, nx, ny, wst = []) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.round(L / 1.5), U = [...Array(n + 1).keys()].map(i => i / n).concat(wst).sort((p, q) => p - q); U.forEach((u, i) => { if (i && u - U[i - 1] < 1e-4) return; O.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, nx, ny]); }); }, rog = (x, y, a) => { for (let i = 1; i < 7; i++) { const f = a + Math.PI / 2 * i / 7; O.push([x, y, Math.cos(f), Math.sin(f)]); } };
  bok(XE, YS, XE, YF, 1, 0); rog(XE, YF, 0); bok(XE, YF, XW, YF, 0, 1, [-2.9, 3.2].map(x => (x - XE) / (XW - XE))); rog(XW, YF, Math.PI / 2); bok(XW, YF, XW, YS, -1, 0); rog(XW, YS, Math.PI); bok(XW, YS, XE, YS, 0, -1); rog(XE, YS, Math.PI * 1.5);
  const P = [], N = O.length; for (const [x, y, nx, ny] of O) for (const d of RD) P.push([x + nx * d, y + ny * d, d]);
  const T3 = [], q4 = (a, c, d, e) => T3.push(a, c, d, a, d, e); for (let i = 0; i < N; i++) for (let j = 0; j < RD.length - 1; j++) { const a = i * RD.length + j, c = ((i + 1) % N) * RD.length + j, S = [a, a + 1, c + 1, c]; if (S.every(k => P[k][0] > -2.95 && P[k][0] < 3.25 && P[k][1] > 6.4 && P[k][1] < 13.5)) continue; q4(...S); }
  for (const [x0, x1] of [[XW - .02, SW + .3], [SE - .3, XE + .02]]) { const n = 6, k0 = P.length; for (let i = 0; i <= n; i++) for (const y of [YS + .35, YS + .9, YP + .3]) P.push([x0 + (x1 - x0) * i / n, y, 0]); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const a = k0 + i * 3 + j; q4(a, a + 3, a + 4, a + 1); } }  
  const kraw = (x, y, d) => 1 - gladko(8.2, 9.8, d + .9 * szum(x * .7, y * .7)), front = (x, y) => gladko(-.3, .3, y - 5.4 + .15 * szum(x, y)) * (1 - gladko(-.4, .4, Math.abs(x) - 16.9 + .3 * szum(x + 3, y))), nw = (x, y) => gladko(-.3, .3, y + .4 + .2 * szum(x, y)) * (1 - gladko(-.4, .4, XW - 6.3 - x + .25 * szum(x, y))) * (x < XW + .2 ? 1 : 0);
  const AB = P.map(([x, y, d]) => (d < -.3 ? 1 : kraw(x, y, d)) * Math.max(front(x, y), nw(x, y)));
  const warstwa = (nazwa, dz, bierz, mat, kolory) => {
    const nr = new Map(), poz = [], uv = [], K = [], I = [], w = i => { if (!nr.has(i)) { const [x, y, d] = P[i]; nr.set(i, poz.length / 3); poz.push(x, y, zGrunt(x, y) + dz(d)); uv.push(x, y); K.push(1, 1, 1, AB[i]); } return nr.get(i); }; for (let i = 0; i < T3.length; i += 3) { const t = [T3[i], T3[i + 1], T3[i + 2]]; if (bierz(t)) I.push(...t.map(w)); }
    if (CADt) { const J = wytnijWykop(I, k => [poz[k * 3], poz[k * 3 + 1]], (a, c, t) => { for (const [L, n] of [[poz, 3], [uv, 2], [K, 4]]) for (let q = 0; q < n; q++) L.push(L[a * n + q] + (L[c * n + q] - L[a * n + q]) * t); return poz.length / 3 - 1; }); I.length = 0; for (const v of J) I.push(v); }  
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(poz, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); if (kolory) g.setAttribute('color', new T.Float32BufferAttribute(K, 4)); g.setIndex(I); g.applyMatrix4(b.M); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { g.setIndex(I.map((_, i) => I[i - i % 3 + [0, 2, 1][i % 3]])); g.computeVertexNormals(); }
    const o = new T.Mesh(g, mat); o.name = 'dwor_' + nazwa; o.receiveShadow = true; return o;
  };
   
  const tr = warstwa('trawa', d => -.13 * gladko(8.2, 9.8, d), t => t.some(i => AB[i] < .999), M.trawa ||= lam('trawa', {color: '#7d9c48'})); tr.userData.styl = false;
  tr.updateMatrixWorld = function (f) { T.Mesh.prototype.updateMatrixWorld.call(this, f); let s = this; while (s.parent) s = s.parent; const z = s.getObjectByName('ziemia'); if (z?.isMesh) { this.material = z.material; delete this.updateMatrixWorld; } };
  M.brukw ||= (() => { const m = new T.MeshLambertMaterial({map: M.bruk.map, vertexColors: true, transparent: true, depthWrite: false}); m.name = 'dwor_bruk_krawedz'; return m; })();
  const br = warstwa('bruk', () => .012, t => t.some(i => AB[i] > 0), M.brukw, 1); br.renderOrder = 2; return [tr, br];
}
 
let Z; const jed = v => { const l = Math.hypot(...v) || 1; return v.map(q => q / l); }, wyb = K => K[los() * K.length | 0], roz = (a, b) => a + (b - a) * los();
const KOM = {lisc: [0, 0], oliwka: [1, 0], bluszcz: [2, 0], hort: [3, 0], grono: [0, 1, 1, 2], lawenda: [1, 1], szalwia: [2, 1, 1, 2], trawa: [3, 1], piora: [3, 2], gesty: [1, 2], srebro: [0, 3], roza: [1, 3], galazka: [2, 3]};  
const pole = (n, m = 5) => { const [c, r, w = 1, h = 1] = KOM[n]; return [(c * 256 + m) / 1024, (r * 256 + m) / 1024, ((c + w) * 256 - m) / 1024, ((r + h) * 256 - m) / 1024]; };  
function atlasRoslin() {
  ziarno = 4711; const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d', {willReadFrequently: true}), {PI, sin, cos} = Math;
  const sz = (a, b) => { const v = roz(a, b) | 0; return `rgb(${v},${v},${v})`; };
  const lisc = (x, y, k, l, w, f) => { g.save(); g.translate(x, y); g.rotate(k); g.fillStyle = f; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .45, -w, l, 0); g.quadraticCurveTo(l * .45, w, 0, 0); g.fill(); g.strokeStyle = 'rgba(60,60,60,.28)'; g.lineWidth = 1; g.beginPath(); g.moveTo(l * .1, 0); g.lineTo(l * .85, 0); g.stroke(); g.restore(); };
  const w = (n, f) => { const [k, r, a = 1, b = 1] = KOM[n]; g.save(); g.beginPath(); g.rect(k * 256 + 3, r * 256 + 3, a * 256 - 6, b * 256 - 6); g.clip(); g.translate(k * 256, r * 256); f(a * 256, b * 256); g.restore(); };
  const kreska = (P, l, f) => { g.strokeStyle = f; g.lineWidth = l; g.lineCap = 'round'; g.beginPath(); g.moveTo(...P[0]); g.quadraticCurveTo(...P[1], ...P[2]); g.stroke(); };
  w('lisc', () => { for (let i = 0; i < 15; i++) { const a = i * 2.4, r = Math.sqrt(i / 15) * 62, x = 128 + cos(a) * r, y = 128 + sin(a) * r, b = a + roz(-.6, .6), L = roz(34, 54), t = roz(150, 240); for (let j = 0; j < 7; j++) for (const s of j === 6 ? [0] : [-1, 1]) lisc(x + cos(b) * (j / 6 - .4) * L, y + sin(b) * (j / 6 - .4) * L, b + s * 1.05, 25, 8.5, sz(t - 12, t + 15)); } });
  w('oliwka', () => { for (let i = 0; i < 11; i++) { const a = i / 11 * 6.28 + roz(-.2, .2), L = roz(78, 112), x = 128 + cos(a) * 10, y = 128 + sin(a) * 10, X = x + cos(a) * L, Y = y + sin(a) * L; kreska([[x, y], [(x + X) / 2 + roz(-10, 10), (y + Y) / 2], [X, Y]], 2, '#8a8a8a'); for (let j = 1; j < 8; j++) for (const s of [-1, 1]) lisc(x + (X - x) * j / 8, y + (Y - y) * j / 8, a + s * roz(.5, .9), roz(20, 31), 5, sz(150, 255)); } });
  w('bluszcz', () => { for (let i = 0; i < 34; i++) { const a = i * 2.4, r = Math.sqrt(i / 34) * 98, x = 128 + cos(a) * r, y = 128 + sin(a) * r, k = roz(0, 6.28), q = roz(17, 26); g.fillStyle = sz(140, 250); g.beginPath(); for (let j = 0; j < 5; j++) { const f = k + (j - 2), R = q * [.75, .95, 1.25, .95, .75][j]; g.lineTo(x + cos(f - .45) * q * .55, y + sin(f - .45) * q * .55); g.lineTo(x + cos(f) * R, y + sin(f) * R); } g.lineTo(x - cos(k) * q * .3, y - sin(k) * q * .3); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(k) * q, y + sin(k) * q); g.stroke(); } });
  w('hort', () => { for (let i = 0; i < 95; i++) { const a = i * 2.39996, R = Math.sqrt(1 - i / 95) * 104, x = 128 + cos(a) * R, y = 128 + sin(a) * R, r = 15, k = roz(0, 2); g.fillStyle = sz(185 + 45 * (1 - R / 104), 225 + 30 * (1 - R / 104)); for (let j = 0; j < 4; j++) { const f = k + j * PI / 2; g.beginPath(); g.ellipse(x + cos(f) * r * .5, y + sin(f) * r * .5, r * .58, r * .46, f, 0, 7); g.fill(); } g.fillStyle = 'rgb(170,170,160)'; g.beginPath(); g.arc(x, y, 2.3, 0, 7); g.fill(); } });
  w('grono', (W, H) => { kreska([[128, 4], [130, 200], [126, H - 40]], 4, '#999'); for (let j = 0; j < 46; j++) { const t = j / 45, s = 74 * Math.pow(sin(Math.min(1, t * 3.4 + .35) * PI / 2), 1.2) * Math.pow(1 - t, .62) + 6; for (let i = 0; i < 6; i++) { const x = 128 + roz(-s, s), y = 16 + t * (H - 42) + roz(-6, 6), r = 15 - 8 * t, v = roz(178, 255) | 0; g.fillStyle = `rgb(${v},${v * .97 | 0},${v})`; g.beginPath(); g.ellipse(x, y, r, r * .74, roz(-.7, .7), 0, 7); g.fill(); g.fillStyle = 'rgba(110,95,130,.4)'; g.beginPath(); g.ellipse(x + r * .15, y + r * .35, r * .5, r * .22, 0, 0, 7); g.fill(); } } });
  const klos = (x0, y0, x1, y1, r, od) => { kreska([[x0, y0], [x0 + (x1 - x0) * .25, (y0 + y1) / 2], [x1, y1]], 2.6, sz(150, 210)); const n = Math.round(Math.abs(y1 - y0) * (1 - od) / 6.5); for (let i = 0; i < n; i++) { const t = od + (1 - od) * i / n, q = r * Math.pow(sin(Math.min(1, (1 - i / n) * .8 + .2) * PI / 2), .8), X = x0 + (x1 - x0) * (t * t * .75 + t * .25), Y = y0 + (y1 - y0) * t; for (const s of [-1, 0, 1]) { g.fillStyle = sz(165, 255); g.beginPath(); g.ellipse(X + s * q * .62 + roz(-1, 1), Y + roz(-3, 2), q * .5, 4.6, s * .5, 0, 7); g.fill(); } } };
  w('lawenda', (W, H) => { for (let i = 0; i < 24; i++) lisc(128 + roz(-34, 34), H - 2, -PI / 2 + roz(-.65, .65), roz(70, 125), 5, sz(120, 200)); for (let i = 0; i < 19; i++) { const u = (i + .5) / 19 * 2 - 1; klos(128 + u * 34, H - 4, 128 + u * 108 + roz(-7, 7), 12 + 46 * u * u + roz(0, 34), 7.5, .56); } });
  w('szalwia', (W, H) => { for (let i = 0; i < 34; i++) lisc(128 + roz(-46, 46), H - 2 - roz(0, 90), -PI / 2 + roz(-1, 1), roz(60, 120), 12, sz(110, 200)); for (let i = 0; i < 11; i++) { const u = (i + .5) / 11 * 2 - 1; klos(128 + u * 34, H - 6, 128 + u * 100 + roz(-7, 7), 14 + 110 * u * u + roz(0, 70), 12, .46); } });
  w('trawa', (W, H) => { for (let i = 0; i < 62; i++) { const u = roz(-1, 1), a = 128 + u * 20, X = 128 + u * roz(60, 118), y = roz(8, 70) + 70 * Math.abs(u) * los(), l = roz(3, 6.4), k = y + roz(0, 60) * Math.abs(u); g.fillStyle = sz(135, 255); g.beginPath(); g.moveTo(a - l, H); g.quadraticCurveTo(a + (X - a) * .15 - l * .7, y + 30, X, k); g.quadraticCurveTo(a + (X - a) * .15 + l * .9, y + 42, a + l, H); g.fill(); } });
  w('piora', (W, H) => { for (let i = 0; i < 8; i++) { const u = (i + .5) / 8 * 2 - 1, x = 128 + u * 88 + roz(-8, 8), y = 14 + 40 * u * u + roz(0, 26); kreska([[128 + u * 14, H], [128 + u * 40, H * .6], [x, y]], 2.4, '#b8b8b8'); for (let j = 0; j < 46; j++) { const t = j / 46, q = 15 * sin(PI * Math.min(1, t * .85 + .12)); lisc(x - u * 34 * t * .9, y + t * 118, PI / 2 + roz(-.8, .8) + (los() < .5 ? .3 : -.3), roz(.8, 1.5) * q, 2.6, sz(175, 255)); } } });
  w('gesty', () => { g.fillStyle = '#6e6e6e'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 640; i++) { const t = i / 640; lisc(roz(-8, 264), roz(-8, 264), roz(0, 6.28), roz(13, 21), 7, sz(105 + 65 * t, 150 + 105 * t)); } });
  w('srebro', (W, H) => { for (let i = 0; i < 13; i++) { const u = i % 2 ? i / 6 - 1 : 1 - i / 6, k = -PI / 2 + u * 1.15, L = roz(135, 215) * (1 - .22 * u * u); for (let j = 1; j < 9; j++) for (const s of [-1, 1]) lisc(128 + cos(k) * L * j / 9, H - 6 + sin(k) * L * j / 9, k + s * .62, 40 * (1 - j / 13), 6.5, sz(190, 255)); lisc(128, H - 4, k, L, 9, sz(205, 255)); } });
  w('roza', () => { for (let i = 0; i < 20; i++) lisc(128 + roz(-70, 70), 128 + roz(-70, 70), roz(0, 6.28), 48, 16, 'rgb(92,120,80)'); for (const [x, y, R] of [[92, 98, 56], [168, 112, 50], [118, 176, 52], [184, 184, 36]]) for (let j = 0; j < 22; j++) { const t = j / 22, a = j * 2.4, r = R * (1 - t); g.fillStyle = sz(185 + 40 * (1 - t), 215 + 40 * (1 - t)); g.beginPath(); g.ellipse(x + cos(a) * r * .6, y + sin(a) * r * .6, R * .42 * (1 - t * .55), R * .32 * (1 - t * .5), a + 1.57, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,70,85,.35)'; g.lineWidth = 1.5; g.stroke(); } });
  w('galazka', () => { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, L = roz(75, 112), x = 128 + cos(a) * L, y = 128 + sin(a) * L; kreska([[128, 128], [(128 + x) / 2, (128 + y) / 2], [x, y]], 2, '#777'); for (let j = 2; j < 9; j++) for (const s of [-1, 1]) lisc(128 + (x - 128) * j / 9, 128 + (y - 128) * j / 9, a + s * .85, 25, 9, sz(140, 245)); } });
  const D = g.getImageData(0, 0, 1024, 1024).data; for (let i = 0; i < D.length; i += 4) if (D[i + 3] < 8) { D[i] = D[i + 1] = D[i + 2] = 190; D[i + 3] = 0; }  
  const t = new T.DataTexture(new Uint8Array(D), 1024, 1024); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const PK = PAL.map(k => new T.Color(k));
class Zielen {
  constructor() { this.v = []; this.t = []; this.n = []; this.c = []; }
  p(P, n, u, k, j = 1) { this.v.push(...P); this.n.push(...n); this.t.push(...u); this.c.push(k.r * j, k.g * j, k.b * j); }
  koniec(b) { if (!this.v.length) return; const g = new T.BufferGeometry(); for (const [a, q, n] of [['position', this.v, 3], ['normal', this.n, 3], ['uv', this.t, 2], ['color', this.c, 3]]) g.setAttribute(a, new T.Float32BufferAttribute(q, n)); b.dodaj(g, M.zielen); }
   
  karta(p, s, w, co, kd, kg, n, {v0 = 0, v1 = 1, jd = 1, jg = 1, odb = los() < .5} = {}) {
    const [a, g, c, d] = pole(co), P = (i, h) => [0, 1, 2].map(q => p[q] + s[q] * i + w[q] * h);
    for (const [i, h] of [[-1, v0], [1, v0], [1, v1], [-1, v0], [1, v1], [-1, v1]]) this.p(P(i, h), n, [(i < 0) !== odb ? a : c, d + (g - d) * h], h === v0 ? kd : kg, h === v0 ? jd : jg);
  }
   
  lisc(p, n, s, k, co = 'bluszcz', jas = 1, chaos = .9) {
    const N = jed(n), m = jed(n.map(q => q + (los() - .5) * chaos)), [u, w] = osie(m), f = los() * 6.28, c = Math.cos(f), d = Math.sin(f), A = [0, 1, 2].map(i => (u[i] * c + w[i] * d) * s / 2), W = [0, 1, 2].map(i => (w[i] * c - u[i] * d) * s), j = jas * roz(.88, 1.14);
    this.karta(p.map((v, i) => v - W[i] / 2), A, W, co, PK[k], PK[k], N, {jd: j, jg: j});
  }
  bukiet(x, y, z, h, r, n, f) { const o = los() * 3.14; for (let i = 0; i < n; i++) { const a = o + i * Math.PI / n, c = Math.cos(a), d = Math.sin(a), pr = (i % 2 ? 1 : -1) * roz(.05, .22) * h, s = r * roz(.9, 1.15); f([x - d * roz(-.15, .15) * r, y + c * roz(-.15, .15) * r, z - .02], [c * s, d * s, 0], [-d * pr, c * pr, h * roz(.88, 1.12)], jed([-d * .25, c * .25, 1])); } }
  kepa(x, y, z, h, r, n = 20, K = [4, 5, 6], w = 0, klos = 0) { const k = PK[wyb(K)]; this.bukiet(x, y, z, h * 1.05, r * 1.05, n > 18 ? 4 : 3, (P, s, w, N) => this.karta(P, s, w, 'trawa', k, k, N, {jd: .62, jg: 1.18})); if (klos) this.bukiet(x, y, z + h * .1, h * 1.45, r * .7, 2, (P, s, w, N) => this.karta(P, s, w, 'piora', PK[20], PK[20], N, {jd: .8, jg: 1.1})); }
  klosy(x, y, z, h, r, n = 16, F = [10, 12, 18, 10], K = [6, 9]) {  
    const co = h > .5 ? 'szalwia' : 'lawenda', t = h > .5 ? .5 : .52, z1 = PK[wyb(K)]; this.bukiet(x, y, z, h * 1.12, r * 1.25 + .05, n > 16 ? 4 : 3, (P, s, w, N) => { const k = PK[wyb(F)], odb = los() < .5, j = roz(.95, 1.15); const mie = u => new T.Color().copy(z1).lerp(k, u); this.karta(P, s, w, co, z1, mie(.3), N, {v1: t, jd: .6, jg: .95, odb}); this.karta(P, s, w, co, mie(.8), k, N, {v0: t, jd: j, jg: j * 1.15, odb}); });
  }
  srebro(x, y, z, r) { const o = los() * 6; for (let i = 0; i < 6; i++) { const a = o + i * 1.047, c = Math.cos(a), d = Math.sin(a), l = i % 2 ? .55 : .9; this.karta([x, y, z - .01], [-d * r * .72, c * r * .72, 0], [c * r * l, d * r * l, r * (i % 2 ? 1.05 : .62)], 'srebro', PK[9], PK[9], jed([c * .4, d * .4, 1]), {jd: .75, jg: 1.12}); } }
   
  kula(x, y, z, r, {K = [7, 8, 0], det = 1, sz = 1, jit = .05, kol = 8, spod = -.75, jas = 1} = {}) {
    const n = [7, 9, 14][det], m = [4, 5, 8][det], f0 = los() * 9, k = PK[wyb(K)], fm = Math.acos(Math.max(-1, spod)), N = (i, j) => { const a = i / n * 6.2832, b = fm * j / m; return [Math.cos(a) * Math.sin(b), Math.sin(a) * Math.sin(b), Math.cos(b)]; }, P = v => { const q = r * (1 + jit * Math.sin(v[0] * 5.1 + f0) * Math.cos(v[1] * 4.3 + v[2] * 3.7 + f0)); return [x + v[0] * q, y + v[1] * q, z + v[2] * q * sz]; }, [u0, v0, u1, v1] = pole('gesty', 8), du = Math.min(1, 6.28 * r / n / .42) * (u1 - u0), dv = Math.min(1, fm * r / m / .42) * (v1 - v0);
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = u0 + los() * (u1 - u0 - du), b = v0 + los() * (v1 - v0 - dv), Q = [[i, j, a, b], [i + 1, j, a + du, b], [i + 1, j + 1, a + du, b + dv], [i, j + 1, a, b + dv]]; for (const q of j ? [0, 1, 2, 0, 2, 3] : [0, 2, 3]) { const v = N(Q[q][0], Q[q][1]); this.p(P(v), v, Q[q].slice(2), k, jas * (.86 + .34 * v[2])); } }
    for (let i = 0; i < kol; i++) { const v = N(los() * n, (.15 + .8 * Math.sqrt(los())) * m); this.lisc(P(v.map(q => q * .97)), v, r * .62, wyb(K), 'galazka', jas * (.95 + .25 * v[2]), 1.3); }
  }
   
  glowka(p, n, r, k, co = 'hort', wyp = .55) {
    n = jed(n); const [u, w] = osie(n), [u0, v0, u1, v1] = pole(co, 3), o = los() * 6, m = 8, q = PK[k], j = roz(.95, 1.1), P = (R, f) => { const c = Math.cos(f), d = Math.sin(f), h = wyp * (1 - R * R); return [p.map((v, i) => v + (u[i] * c + w[i] * d) * R * r + n[i] * h * r), jed(n.map((v, i) => v * .8 + (u[i] * c + w[i] * d) * R)), [u0 + (u1 - u0) * (.5 + .5 * R * Math.cos(f + o)), v0 + (v1 - v0) * (.5 + .5 * R * Math.sin(f + o))]]; };
    for (let i = 0; i < m; i++) { const f = i / m * 6.2832, g = (i + 1) / m * 6.2832; for (const [R, F] of [[0, 0], [1, f], [1, g]]) { const [A, B, C] = P(R, F); this.p(A, B, C, q, j * (1.08 - .22 * R)); } }
  }
  hortensja(x, y, z, r, k = 13) { this.kula(x, y, z + r * .55, r * .9, {K: [0, 2], sz: .78, det: 0, kol: 9, spod: -.5}); for (let i = 0; i < 9; i++) { const f = i * 2.4 + los() * .6, e = i ? .3 + .62 * i / 9 : 0, c = Math.cos(f) * e, d = Math.sin(f) * e; this.glowka([x + c * r * 1.02, y + d * r * 1.02, z + r * (.55 + .8 * Math.sqrt(1 - e * e * .85))], [c, d, .95], r * roz(.34, .42), wyb([k, k, k === 13 ? 21 : 13])); } }
  zwis(x, y, z, l) { for (let i = 0; i < 3; i++) this.lisc([x + (los() - .5) * .16, y + .02 + los() * .04, z - l * (.15 + .3 * i)], [0, 1, .3], .2 - .03 * i, wyb([3, 1, 16]), 'bluszcz', 1, .5); }
  zywoplot(x0, x1, y0, y1, z, h) {  
    const dx = x1 - x0, dy = y1 - y0, nx = Math.max(1, Math.round(dx / .4)), ny = Math.max(1, Math.round(dy / .4)), nz = 2, [u0, v0, u1, v1] = pole('gesty', 8), k = PK[8], J = (X, Y, Q) => [X + .025 * Math.sin(Y * 9 + Q * 7), Y + .025 * Math.sin(X * 8 + Q * 5), Q + (Q > z + .01 ? .02 * Math.sin(X * 7 + Y * 6) : 0)];
    const sc = (P, a, c, n) => { for (let i = 0; i < a; i++) for (let j = 0; j < c; j++) { const s = .75 * (u1 - u0), U = u0 + los() * (u1 - u0 - s), V = v0 + los() * (v1 - v0 - s); for (const [p, q] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { const A = J(...P((i + p) / a, (j + q) / c)); this.p(A, n, [U + s * p, V + s * q], k, .72 + .45 * (A[2] - z) / h); } } };
    sc((u, v) => [x0 + dx * u, y0 + dy * v, z + h], nx, ny, [0, 0, 1]); for (const [Y, n] of [[y0, -1], [y1, 1]]) sc((u, v) => [x0 + dx * u, Y, z + h * v], nx, nz, jed([0, n, .3])); for (const [X, n] of [[x0, -1], [x1, 1]]) sc((u, v) => [X, y0 + dy * u, z + h * v], ny, nz, jed([n, 0, .3]));
    for (let i = 0; i < 22; i++) { const g = i % 2, Y = y0 + dy * los(), X = g ? x0 + dx * los() : los() < .5 ? x0 : x1; this.lisc([X, Y, z + h * (g ? 1 : roz(.35, 1))], [g ? 0 : X - (x0 + x1) / 2, 0, g ? 1 : .3], .2, wyb([7, 8]), 'galazka', 1.05); }
  }
  grono(x, y, z, l) {  
    const a = los() * 3.14, w = Math.min(.17, .06 + l * .15), g = PK[wyb([11, 11, 10])], d = PK[wyb([12, 18, 10])], j = roz(.95, 1.15); for (const o of [0, 1.57]) { const c = Math.cos(a + o), s = Math.sin(a + o); this.karta([x, y, z - l], [c * w, s * w, 0], [0, 0, l], 'grono', d, g, jed([-s * .4, c * .4 - .3, .8]), {jd: j, jg: j * 1.12}); }
  }
}
function osie(n) { const a = Math.abs(n[2]) > .9 ? [1, 0, 0] : [0, 0, 1], u = jed([a[1] * n[2] - a[2] * n[1], a[2] * n[0] - a[0] * n[2], a[0] * n[1] - a[1] * n[0]]); return [u, [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]]]; }  
function donica(b, x, y, z, r, h, m = M.grafit) {  
  const n = 11, K = (R, q) => Array.from({length: n + 1}, (_, i) => [x + R * Math.cos(i / n * 6.2832), y + R * Math.sin(i / n * 6.2832), q]), A = K(r * .74, z), B = K(r * .98, z + h - .06), C = K(r * 1.07, z + h - .06), D = K(r * 1.07, z + h + .02), E = K(r * .9, z + h + .02);
  for (const [P, Q] of [[A, B], [C, D], [D, E]]) for (let i = 0; i < n; i++) b.wielokat([P[i], P[i + 1], Q[i + 1], Q[i]], m, p => [Math.atan2(p[1] - y, p[0] - x) * r, p[2]]); b.wielokat(E.slice(0, n).map(p => [p[0], p[1], z + h - .015]), M.ziemia);
}
function drzewko(b, x, y, z, r = .27, h = .5, m = M.grafit, H = 1) {  
  donica(b, x, y, z, r, h, m); const zg = z + h, zk = zg + .72 * H; rura(b, [[x, y, zg - .02], [x + .03, y - .02, zg + .3 * H], [x - .02, y + .02, zk]], .028, M.braz2, .6, 5);
   
  for (const [u, v, w, q] of [[0, 0, .34, .17], [.15, .05, .16, .15], [-.13, .1, .2, .15], [-.02, -.15, .13, .15]]) { const c = [x + u * H, y + v * H, zk + w * H]; Z.kula(...c, q * H * .82, {K: [15], det: 0, jit: .2, kol: 0, spod: -.9, jas: .6}); for (let i = 0; i < 11; i++) { const f = i * 2.4 + los(), e = 1 - (i + .5) / 11 * 1.75, l = Math.sqrt(1 - e * e), n = [Math.cos(f) * l, Math.sin(f) * l, e]; Z.lisc(c.map((t, k) => t + n[k] * q * H * .92), [n[0], n[1], n[2] + .4], .23 * H, wyb([15, 9, 15]), 'oliwka', 1.02 + .16 * e, 1.5); } }
}
const topiar = (b, x, y, z, m = M.grafit, det = 1) => { donica(b, x, y, z, .3, .46, m); Z.kula(x, y, z + .8, .4, {det: Math.max(1, det), jit: .03, kol: 12}); };
function latarenka(b, x, y, z, s = .4) {  
  const w = s * .46; b.klocek(x, y, z, w + .03, w + .03, .025, M.grafit); b.klocek(x, y, z + .03, w * .42, w * .42, s * .42, M.swiatlo); for (const i of [-1, 1]) for (const j of [-1, 1]) { const X = x + i * w / 2, Y = y + j * w / 2, e = .012; b.wielokat([[X - e, Y - i * j * e, z + .02], [X + e, Y + i * j * e, z + .02], [X + e, Y + i * j * e, z + s * .69], [X - e, Y - i * j * e, z + s * .69]], M.grafit); } b.walec(x, y, z + s * .68, w * .82, s * .2, M.grafit, 4, w * .2); 
}
function kinkiet(b, x, y, z, ny) { b.klocek(x, y + ny * .03, z - .04, .1, .05, .2, M.grafit); b.klocek(x, y + ny * .12, z + .1, .13, .16, .03, M.grafit); b.klocek(x, y + ny * .13, z - .1, .085, .085, .2, M.swiatlo); b.klocek(x, y + ny * .13, z - .13, .12, .12, .03, M.grafit); }
function lawka(b, x, y, z, k = 1) { for (const i of [-.75, .75]) { b.klocek(x + i, y, z, .06, .42, .42, M.grafit); b.belka([x + i, y - k * .2, z + .42], [x + i, y - k * .3, z + .88], .05, M.grafit); } for (let i = 0; i < 4; i++) b.klocek(x, y - .165 + i * .11, z + .42, 1.7, .095, .035, M.taras); for (let i = 0; i < 2; i++) b.belka([x - .85, y - k * (.235 + i * .04), z + .6 + i * .17], [x + .85, y - k * (.235 + i * .04), z + .6 + i * .17], .035, M.taras, .12); }
function krzeslo(b, x, y, z, a) { const pr = (A, B, g, m) => rura(b, [A, B], g * .62, m, 0, 4), c = Math.cos(a), s = Math.sin(a), P = (u, v, h) => [x + u * c - v * s, y + u * s + v * c, z + h], o = a * 180 / Math.PI, K = (u, v, h, dx, dy, dz, m) => { const p = P(u, v, h); const g = new T.BoxGeometry(dx, dy, dz); g.rotateZ(a); g.translate(p[0], p[1], p[2] + dz / 2); b.dodaj(g, m); }; K(0, 0, .42, .46, .46, .05, M.grafit); K(0, 0, .47, .42, .42, .06, M.len); for (const u of [-.2, .2]) { pr(P(u, .21, 0), P(u, .26, .92), .032, M.grafit); pr(P(u, -.2, 0), P(u, -.2, .64), .032, M.grafit); pr(P(u, -.2, .64), P(u, .24, .66), .032, M.grafit); } for (const h of [.62, .74, .86]) pr(P(-.2, .245, h), P(.2, .245, h), .025, M.grafit); }
 
function klo(b, x, y, z, dx, dy, dz, m, st) { const g = new T.BoxGeometry(dx, dy, dz); g.rotateZ(st * Math.PI / 180); g.translate(x, y, z + dz / 2); b.dodaj(g, m); }
function kamyk(b, x, y, z, dx, dy, dz, f) {  
  const c = Math.cos(f), q = Math.sin(f), P = (u, v, h) => [x + u * dx / 2 * c - v * dy / 2 * q, y + u * dx / 2 * q + v * dy / 2 * c, z + h], uv = p => [p[0] + p[2], p[1] + p[2]]; for (const k of [-1, 1]) b.wielokat([P(-1, k, 0), P(1, k, 0), P(.94, k * .82, dz), P(-.94, k * .82, dz)], M.granit, uv); b.wielokat([P(-.94, -.82, dz), P(.94, -.82, dz), P(.94, .82, dz), P(-.94, .82, dz)], M.granit, uv);
}

 
const TX0 = -6.2, TX1 = 6.55, TY0 = -12.6, TY1 = YS - .06, TZ = .68, SX0 = -3.1, SX1 = 3.6, OX0 = .3, OX1 = 6.4, OY0 = -12.15, STOP = .33;
const dolSchodow = () => { let y = TY0 - 1.8; for (let i = 0; i < 4; i++) y = TY0 - STOP * Math.round((TZ - zGrunt(.2, y)) / .172 - 1); return {y, n: Math.round((TZ - zGrunt(.2, y)) / .172), z: zGrunt(.2, y)}; };
 
export const TARAS_DWORU = {obrys: [TX0, TY0, TX1, TY1], schody: [SX0, SX1, TY0], z: TZ, oranzeria: [OX0, OY0, OX1, TY1], wejscie: [1.17, 2.91], stol: [-3.1, -10.3, 1.1, .55]};
export function podlogaTarasu(X, Y) { const [x, y] = doDworu(X, Y); if (x > TX0 && x < TX1 && y > TY0 && y < YS) return TZ + Z0; if (x < SX0 || x > SX1 || y > TY0) return null; const d = dolSchodow(); return y < d.y ? null : TZ + Z0 - (Math.floor((TY0 - y) / STOP) + 1) * (TZ - d.z) / d.n; }  
function taras(b) {
  ziarno = 311; const g = M.grafit, kl = (x0, x1, y0, y1, z0, z1, m) => b.klocek((x0 + x1) / 2, (y0 + y1) / 2, z0, x1 - x0, y1 - y0, z1 - z0, m), zg = (x, y) => zGrunt(x, y);
  kl(TX0, TX1, TY0, TY1, TZ - .045, TZ, M.taras); for (const [x0, x1, y0, y1] of [[TX0, TX1, TY0 + .03, TY0 + .11], [TX0 + .02, TX0 + .1, TY0 + .11, TY1], [TX1 - .1, TX1 - .02, TY0 + .11, TY1]]) kl(x0, x1, y0, y1, TZ - .29, TZ - .046, g); for (const x of [-3.0, .2, 3.5]) kl(x - .05, x + .05, TY0 + .11, TY1, TZ - .22, TZ - .046, g);
  for (const x of [-6.1, -3.0, .2, 3.5, 6.45]) for (const y of [-12.4, -10.2]) kl(x - .06, x + .06, y - .06, y + .06, zg(x, y) - .2, TZ - .22, g);
   
  const osl = (x0, y0, x1, y1) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / .16), w = x1 !== x0; for (let i = 0; i < n; i++) { const u = (i + .5) / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, a = w ? .066 : 0, c = w ? 0 : .066, z0 = zg(x, y) - .1; b.wielokat([[x - a, y - c, z0], [x + a, y + c, z0], [x + a, y + c, TZ - .3], [x - a, y - c, TZ - .3]], M.taras, p => [p[2], (i % 8 + .5) * .145 + ((p[0] - x) + (p[1] - y)) * .9]); } }; osl(TX0 + .05, -12.44, SX0, -12.44); osl(SX1, -12.44, TX1 - .05, -12.44); osl(6.5, -12.4, 6.5, -8.4);
  { const d = dolSchodow(), h = (TZ - d.z) / d.n; for (let i = 1; i < d.n; i++) { const y1 = TY0 - STOP * (i - 1), z = TZ - h * i, yy = y1 - STOP; kl(SX0, SX1, yy - .03, y1 + .02, z - .05, z, M.taras); b.wielokat([[SX0 + .03, yy, z - h - .02], [SX1 - .03, yy, z - h - .02], [SX1 - .03, yy, z - .05], [SX0 + .03, yy, z - .05]], M.braz2); b.wielokat([[SX0 + .15, yy - .012, z - .07], [SX1 - .15, yy - .012, z - .078], [SX1 - .15, yy - .012, z - .054], [SX0 + .15, yy - .012, z - .054]], M.swiatlo); }
    b.wielokat([[SX0 + .03, TY0 - .004, TZ - h - .02], [SX1 - .03, TY0 - .004, TZ - h - .02], [SX1 - .03, TY0 - .004, TZ - .05], [SX0 + .03, TY0 - .004, TZ - .05]], M.braz2); for (const x of [SX0 - .03, SX1 + .03]) { const y = d.y + .05; b.wielokat([[x, TY0, TZ - .08], [x, y, d.z + h - .08], [x, y, d.z - .15], [x, TY0, d.z - .3]], M.braz2); b.belka([x, TY0, TZ - .16], [x, y, d.z + h - .16], .05, g, .2); }
    for (const [x, i] of [[SX0 + .3, 1], [SX1 - .3, 1], [SX0 + .32, 3], [SX1 - .32, 4]]) latarenka(b, x, TY0 - STOP * (i - .5), TZ - h * i, i > 1 ? .5 : .42); kl(SX0 - .2, SX1 + .2, d.y - .75, d.y + .02, d.z - .3, d.z + .05, M.granit); }
   
  for (const [x0, x1] of [[TX0 + .3, SX0 - .1], [SX1 + .15, TX1 - .3]]) { kl(x0, x1, -12.56, -12.24, TZ, TZ + .36, g); kl(x0 + .03, x1 - .03, -12.53, -12.27, TZ + .35, TZ + .375, M.ziemia); for (let x = x0 + .16; x < x1; x += .27) Z.klosy(x, -12.4, TZ + .36, .4, .15, 10, [10, 11, 12, 19]); for (let x = x0 + .1; x < x1; x += .13) Z.lisc([x + los() * .1, -12.585, TZ + .37 - los() * los() * .2], [0, -1, .3], .2, wyb([1, 3, 16]), 'bluszcz', 1, .5); }
   
  const G0 = 3.92, G1 = 4.1; for (const x of [TX0 + .06, .16, TX1 - .06]) kl(x - .06, x + .06, -12.46, -12.34, TZ, G0, g); kl(TX0, TX1, -12.46, -12.34, G0, G1, g); for (const x of [TX0 + .06, .16, TX1 - .06]) kl(x - .05, x + .05, -12.34, TY1, G0, G1 - .002, g); for (let i = 1; i < 9; i++) { const x = TX0 + .06 + i * (.1 - TX0) / 9; kl(x - .025, x + .025, -12.34, TY1, G0 + .06, G1 - .004, g); } kl(TX0, TX1, TY1 - .07, TY1 + .01, G0 + .03, G1 - .006, g);
   
  const tafla = (x0, y0, x1, y1, z0 = TZ + .06, z1 = 3.62) => b.wielokat([[x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1]], M.szklo), Y1 = TY1 - .08, n = 7, dx = (OX1 - OX0) / n, dy = (Y1 - OY0) / 4;
  for (let i = 0; i <= n; i++) { const x = OX0 + dx * i; if (i !== 2) kl(x - .03, x + .03, OY0 - .035, OY0 + .035, TZ, 3.62, g); if (i < n && i !== 1 && i !== 2) { tafla(x, OY0, x + dx, OY0); kl(x + .03, x + dx - .03, OY0 - .02, OY0 + .02, TZ, TZ + .12, g); } }  
  for (const [x, k] of [[OX0 + dx + .05, 1], [OX0 + 3 * dx - .05, -1]]) { tafla(x, OY0 + .06, x + k * .12, OY0 + dx); for (const u of [.06, dx]) { const X = x + (u > .1 ? k * .12 : 0); kl(X - .025, X + .025, OY0 + u - .025, OY0 + u + .025, TZ + .02, 3.6, g); } }  
  for (const x of [OX0, OX1]) { for (let i = 0; i < 4; i++) { const y = OY0 + dy * i; if (i) kl(x - .03, x + .03, y - .03, y + .03, TZ, 3.62, g); tafla(x, y, x, y + dy); } kl(x - .025, x + .025, OY0 + .035, Y1, TZ, TZ + .12, g); kl(x - .045, x + .045, OY0 + .05, Y1, 3.62, 3.9, g); }
  kl(OX0 - .05, OX1 + .05, OY0 - .05, OY0 + .05, 3.62, 3.9, g); for (let i = 1; i < n; i++) kl(OX0 + dx * i - .025, OX0 + dx * i + .025, OY0 + .05, Y1, 3.9, 3.97, g); b.wielokat([[OX0, OY0, 3.985], [OX1, OY0, 3.985], [OX1, Y1, 4.03], [OX0, Y1, 4.03]], M.szklo);
   
  const L = M.len, F = TZ; kl(3.0, 6.1, -11.3, -8.75, F + .006, F + .02, L); kl(3.4, 6.0, -9.25, -8.45, F + .14, F + .4, g); kl(3.45, 5.95, -9.27, -8.66, F + .4, F + .56, L); kl(3.4, 6.0, -8.66, -8.45, F + .4, F + .92, L); for (const x of [3.38, 5.87]) kl(x, x + .15, -9.25, -8.45, F + .4, F + .7, L); for (const [x, o, m, q] of [[3.8, 9, M.piasek, .44], [4.24, -7, M.terakota, .4], [5.05, 5, M.piasek, .42], [5.6, -9, M.terakota, .44]]) poduszka(b, x, -8.8, F + .76, q, m, o);
  for (const [x, a] of [[3.3, 145], [5.85, -145]]) { const y = -10.95, r = a * Math.PI / 180; klo(b, x, y, F + .14, .72, .7, .3, L, a); klo(b, x - Math.sin(r) * .33, y + Math.cos(r) * .33, F + .14, .74, .14, .72, L, a); }
  b.walec(4.6, -10.15, F + .34, .5, .045, M.taras, 16); for (let i = 0; i < 3; i++) b.walec(4.6 + .3 * Math.cos(i * 2.1), -10.15 + .3 * Math.sin(i * 2.1), F + .01, .02, .33, g, 5); b.walec(4.7, -10.1, F + .385, .05, .16, M.granit, 8, .07); Z.klosy(4.7, -10.1, F + .5, .3, .12, 9, [13, 14]);
  {  
    const q = new T.SphereGeometry(.24, 14, 8).toNonIndexed(), p = q.attributes.position, C = new Float32Array(p.count * 3), A = new T.Color('#fff3cf'), B = new T.Color('#c98a3c'), k = new T.Color(), zl = F + 1.68; for (let i = 0; i < p.count; i++) k.copy(A).lerp(B, Math.pow(p.getY(i) / .48 + .5, 1.5)).toArray(C, i * 3); q.setAttribute('color', new T.BufferAttribute(C, 3)); q.rotateX(Math.PI / 2); q.translate(4.6, -10.15, zl); b.dodaj(q, M.swiatlo);
    b.walec(4.6, -10.15, zl + .22, .06, .07, g, 8, .03); b.klocek(4.6, -10.15, zl + .28, .016, .016, 3.92 - zl - .28, M.przewod); } drzewko(b, 5.95, -11.75, F, .26, .46, M.granit, 1.1); drzewko(b, .75, -8.75, F, .22, .42, M.granit, .95);
   
  kl(-4.2, -2.0, -10.78, -9.82, F + .72, F + .77, M.taras); for (const x of [-4.0, -2.2]) { kl(x - .03, x + .03, -10.6, -10.0, F, F + .06, g); kl(x - .03, x + .03, -10.33, -10.27, F + .06, F + .72, g); } for (const x of [-3.75, -3.1, -2.45]) { krzeslo(b, x, -11.12, F, Math.PI); krzeslo(b, x, -9.48, F, 0); }
  b.walec(-3.1, -10.3, F + .77, .06, .2, M.granit, 9, .085); Z.klosy(-3.1, -10.3, F + .95, .32, .16, 14, [13, 14, 10]); latarenka(b, -3.75, -10.3, F + .77, .28); latarenka(b, -2.5, -10.3, F + .77, .28); for (const x of [-3.75, -3.1, -2.45]) for (const y of [-10.62, -9.98]) b.walec(x, y, F + .771, .11, .014, L, 10, .13);
  drzewko(b, -.35, -11.7, F, .3, .56, M.granit, 1.15); drzewko(b, -5.7, -8.75, F, .28, .5, g, 1.1); topiar(b, -5.75, -11.6, F); latarenka(b, -5.15, -11.85, F, .46); latarenka(b, -.45, -11.0, F, .36); topiar(b, 3.2, -12.2, F, M.granit, 2);
  for (const x of [-5.3, -2.48, -.1]) kinkiet(b, x, YS, 2.75, -1); for (const x of [-2.55, .03, 2.6]) kinkiet(b, x, YS, 6.2, -1);
   
  { const x0 = -2.85, x1 = 2.9, y0 = -9.6, z0 = 4.33, z1 = 4.5, r = .92; kl(x0, x1, y0, TY1, z0, z1, g); kl(x0 + .04, x1 - .04, y0 + .04, TY1, z1, z1 + .025, M.taras); for (const x of [x0 + .05, .16, x1 - .05]) kl(x - .05, x + .05, y0, y0 + .1, G1 - .02, z0, g); const por = (X0, Y0, X1, Y1) => { const N = Math.round(Math.hypot(X1 - X0, Y1 - Y0) / .17); b.belka([X0, Y0, z1 + r], [X1, Y1, z1 + r], .05, g, .035); b.belka([X0, Y0, z1 + .1], [X1, Y1, z1 + .1], .025, g); b.belka([X0, Y0, z1 + r - .13], [X1, Y1, z1 + r - .13], .02, g); for (let i = 0; i <= N; i++) { const u = i / N, w = i === 0 || i === N ? .04 : .016; const X = X0 + (X1 - X0) * u, Y = Y0 + (Y1 - Y0) * u, e = w * .7; if (w > .03) b.klocek(X, Y, z1, w, w, r, g); else b.wielokat([[X - e, Y - e, z1], [X + e, Y + e, z1], [X + e, Y + e, z1 + r], [X - e, Y - e, z1 + r]], g); } }; por(x0 + .03, y0 + .03, x1 - .03, y0 + .03); por(x0 + .03, y0 + .03, x0 + .03, TY1); por(x1 - .03, y0 + .03, x1 - .03, TY1); for (const x of [x0 + .42, x1 - .42]) drzewko(b, x, -9.15, z1 + .025, .2, .36, M.cynk, .8); }
   
  const lancuch = (A, B, n, zw) => { let p = A; for (let i = 1; i <= n; i++) { const u = i / n, q = [0, 1, 2].map(k => A[k] + (B[k] - A[k]) * u - (k === 2 ? 4 * zw * u * (1 - u) : 0)); rura(b, [p, q], .007, M.przewod, 0, 3); if (i < n) { const o = new T.OctahedronGeometry(.032); o.translate(q[0], q[1], q[2] - .035); b.dodaj(o, M.swiatlo); } p = q; } };
  for (const x of [-4.8, -3.4, -2.0, -.6]) lancuch([x, -12.3, 3.9], [x, TY1 - .02, 3.94], 9, .27); for (let i = 0; i < 3; i++) lancuch([OX0 + .1 + i * 1.97, OY0 + .25, 3.56], [OX0 + .1 + (i + 1) * 1.97, OY0 + .25, 3.56], 6, .14);
}

function poduszka(b, x, y, z, s, m, st) {  
  const g = new T.SphereGeometry(1, 14, 6).toNonIndexed(), p = g.attributes.position, N = []; for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], w = Math.max(Math.abs(v[0]), Math.abs(v[1])), l = Math.hypot(v[0], v[1]), k = w > .01 ? 1 + .72 * (l / w - 1) : 1; N.push(...jed([v[0] * .5, v[1] * .5, v[2] * 1.6])); p.setXYZ(i, v[0] * k * s * .53, v[1] * k * s * .53, v[2] * .085); }
  g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.rotateZ(st * Math.PI / 180); g.rotateX(Math.PI / 2 - .3); g.translate(x, y, z); b.dodaj(g, m);
}
 
const G_WLASNA = {x0: TX0, x1: TX1, yb: -12.42, zb: 4.1, ys: -12.4, yp: -12.68, zp: .3, slupy: [TX0 + .06, TX1 - .06], dol: [1.0, 1.6], boki: -9.0}, G_CAD = {x0: -5.35, x1: 6.63, yb: -12.29, zb: 4.56, ys: -11.42, yp: -11.42, zp: -9, slupy: [-5.28, 6.56], dol: [.9, 1.5], boki: 0};
function glicynia(b, {x0, x1, yb, zb, ys, yp, zp, slupy, dol, boki}) {
  ziarno = 929; const L = x1 - x0;
  for (const x of slupy) for (const o of [0, 2.6]) {
    const zd = zGrunt(x, yp) - .06, k = x < 0 ? 1 : -1, P = []; for (let i = 0; i <= 10; i++) { const z = zd + (zb - zd) * i / 10, f = i * 1.35 + o; P.push([x + .1 * Math.cos(f), (z > zp ? ys : yp) + .1 * Math.sin(f), z]); }
    if (Math.abs(ys - yb) > .3) P.push([x + k * .1, (ys + yb) / 2, zb + .05]); for (let i = 1; i < 5; i++) P.push([x + k * i * .75, yb + .05 * Math.sin(i * 2 + o), zb + .04 + .04 * Math.cos(i * 1.7 + o)]); for (let i = 0; i < P.length - 1; i++) rura(b, [P[i], P[i + 1]], (o ? .028 : .046) * (1 - .55 * i / P.length), M.braz2, .5, 4);
  }
  const KL = [16, 17, 17, 3, 5], li = (x, y, z, s, n = [0, -.6, .7]) => Z.lisc([x, y, z], n, s, wyb(KL), 'lisc', 1, 1.5);
   
  const KE = [[0, 1.15, 1], [.17, .55, .55], [.3, .8, .85], [.44, .4, .4], [.55, .7, .7], [.7, .45, .5], [.83, .75, .8], [1, 1.05, 1]], gest = x => Math.max(...KE.map(([u, w, s]) => s * Math.exp(-(((x - x0 - u * L) / w) ** 2)))), dlug = g => .25 + .65 * Math.pow(g, 1.3) * (.35 + .65 * los());
  for (let i = 0; i < 520; i++) { const x = x0 - .12 + (L + .24) * los(), g = gest(x); if (los() > .22 + .78 * g) continue; const a = los() * 6.28, q = Math.sqrt(los()); li(x, yb + Math.cos(a) * q * .24, zb + .06 + Math.sin(a) * q * (.14 + .12 * g), roz(.26, .42)); }
  for (let i = 0; i < 210; i++) { const x = x0 + L * los(), g = gest(x); if (los() > g * g + .06) continue; Z.grono(x, yb - .05 - los() * .17, zb + roz(-.1, .06), dlug(g)); }
  if (boki) for (const x of [x0 + .02, x1]) for (let i = 0; i < 48; i++) { const u = Math.pow(los(), 1.4), y = yb + (boki - yb) * u; li(x + roz(-.16, .16), y, zb + roz(-.04, .2), roz(.24, .36), [x < 0 ? -.6 : .6, 0, .7]); if (i % 3 === 0) Z.grono(x + roz(-.12, .12), y, zb - .04, .25 + .4 * (1 - u) * los()); }
  slupy.forEach((x, j) => { for (let i = 0; i < (j ? 105 : 130); i++) { const t = Math.pow(los(), 1.25), z = zb - (zb - dol[j]) * t, a = los() * 6.28, q = (.1 + .2 * los()) * (1 - .45 * t), X = x + Math.cos(a) * q, Y = ys + Math.sin(a) * q * .9 - .04; li(X, Y, z, roz(.22, .36) * (1 - .25 * t), [Math.cos(a), Math.sin(a) - .3, .5]); if (i % 5 < 2) Z.grono(X + Math.cos(a) * .05, Y - .03, z, roz(.25, .62) * (1 - .4 * t)); } });
}

 
const wOslCAD = (x, y) => (x > -7.1 && x < 7.3 && y > -15.9 && y < YS) || (x > 6.45 && x < 13.9 && y > -9.9 && y < YP) || (x > -2.05 && x < 2.3 && y > SCHODY.yf - .6 && y < YS), wOsl = (x, y) => CADt ? wOslCAD(x, y) : (x > TX0 - .15 && x < TX1 + .15 && y > -12.75 && y < TY1) || (x > SX0 - .3 && x < SX1 + .3 && y > TY0 - 2.7 && y < TY1);  
function rabata(b, P, C, posadz, gest = .5) {  
  const k = new T.CatmullRomCurve3(P.map(p => new T.Vector3(p[0], p[1], 0)), true, 'centripetal'), O = k.getSpacedPoints(Math.round(k.getLength() / .52)).slice(0, -1), N = O.length, S = [0, .35, .7, 1], pt = (i, u) => { const q = O[(i + N) % N], x = C[0] + (q.x - C[0]) * u, y = C[1] + (q.y - C[1]) * u; return [x, y, zGrunt(x, y) + .05 + .1 * (1 - u * u)]; };
  for (let i = 0; i < N; i++) { for (let j = 0; j < 3; j++) b.wielokat(j ? [pt(i, S[j]), pt(i, S[j + 1]), pt(i + 1, S[j + 1]), pt(i + 1, S[j])] : [pt(i, 0), pt(i, .35), pt(i + 1, .35)], M.ziemia); const a = O[i], c = O[(i + 1) % N], x = (a.x + c.x) / 2, y = (a.y + c.y) / 2; if (!wOsl(x, y)) kamyk(b, x, y, zGrunt(x, y) - .1, Math.hypot(c.x - a.x, c.y - a.y) - .02, .2 + los() * .05, .19 + los() * .03, Math.atan2(c.y - a.y, c.x - a.x)); }
  const w = (x, y) => { let r = false; for (let i = 0, j = N - 1; i < N; j = i++) if ((O[i].y > y) !== (O[j].y > y) && x < (O[j].x - O[i].x) * (y - O[i].y) / (O[j].y - O[i].y) + O[i].x) r = !r; return r; }, X = O.map(p => p.x), Y = O.map(p => p.y), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), J = [];
  for (let n = 0; n < 900; n++) { const x = x0 + los() * (x1 - x0), y = y0 + los() * (y1 - y0); if (!w(x, y) || wOsl(x, y)) continue; const d = Math.min(...O.map(p => Math.hypot(p.x - x, p.y - y))); if (d < .16 || J.some(q => Math.hypot(q[0] - x, q[1] - y) < gest * (d < .5 ? .68 : 1))) continue; J.push([x, y]); posadz(x, y, zGrunt(x, y) + .05, d, J.length); }
}
const mieszana = (x, y, z, d, n) => { if (d < .42) return n % 3 ? Z.srebro(x, y, z, .2 + los() * .08) : Z.klosy(x, y, z, .3, .17, 9, [10, 11]); const k = n % 7; if (k < 3) Z.kepa(x, y, z, .55 + los() * .3, .42, 20, [4, 5, 6], .024, k === 0); else if (k < 5) Z.klosy(x, y, z, .55 + los() * .15, .24, 16, k === 3 ? [10, 12, 11] : [18, 19, 12]); else if (k === 5) Z.kula(x, y, z + .2, .3, {det: 0, kol: 14}); else Z.hortensja(x, y, z, .36, n % 2 ? 13 : 14); };
const niska = (x, y, z, d, n) => { const k = n % 6; if (d < .3) Z.srebro(x, y, z, .19); else if (k < 3) Z.klosy(x, y, z, .4, .2, 13); else if (k < 5) Z.kepa(x, y, z, .38, .3, 18); else Z.kula(x, y, z + .16, .24); };
function ogrod(b) {
  ziarno = 733;
  if (!CADt) { rabata(b, [[-3.2, -12.6], [-3.35, -14.7], [-5.3, -15.0], [-7.6, -14.2], [-8.6, -12.2], [-8.3, -10.2], [-6.9, -9.7], [-5.9, -11]], [-5.9, -12.9], mieszana); rabata(b, [[3.7, -12.6], [3.85, -14.7], [5.8, -15.0], [8.2, -14.2], [9.3, -12.2], [9.0, -10.2], [7.4, -9.6], [6.2, -11]], [6.3, -12.9], mieszana); rabata(b, [[7.6, -6.7], [7.5, -7.9], [10.3, -8.1], [13.0, -7.9], [13.1, -6.7], [10.3, -6.65]], [10.3, -7.3], niska); }
  rabata(b, [[-12.9, -6.7], [-13.0, -7.7], [-10.6, -8.0], [-8.4, -7.7], [-8.3, -6.7], [-10.6, -6.65]], [-10.6, -7.25], niska);
  for (const [x, y, r] of CADt ? [[-7.35, -14.7, .3], [-7.6, -15.25, .2], [7.5, -15.3, .28]] : [[-7.7, -11.2, .3], [-8.0, -11.75, .2], [8.5, -11.3, .32]]) { const q = new T.SphereGeometry(r, 11, 7); q.rotateX(1.2); q.scale(1.2, .95, .7); q.translate(x, y, zGrunt(x, y) + r * .4); b.dodaj(q, M.glaz); }
  if (CADt) for (let i = 0; i < 13; i++) { const u = i + (-14.86 - SCHODY.yf + .84) / .8, y = -14.86 - u * .8, x = -.02 + .0145 * u * u; klo(b, x, y, zGrunt(x, y) - .12, 1.25 - .06 * (i % 3), .56, .16, M.granit, Math.atan(.036 * u) * 57.3); }  
  else { const d = dolSchodow(); for (let i = 0; i < 5; i++) { const y = d.y - 1.3 - i * .78, x = .25 + .18 * Math.sin(i * 1.3); klo(b, x, y, zGrunt(x, y) - .12, 1.25 - .06 * (i % 3), .56, .16, M.granit, 3 * Math.sin(i * 2.1)); } }  
   
  for (const [x0, x1, y0, y1, X] of [[-12.9, -3.75, 7.22, 8.3, [-11.57, -9.38, -6.48, -4.33]], [3.75, 12.9, 6.6, 8.1, [4.5, 6.63, 9.53, 11.65]]]) {
    const n = Math.round((x1 - x0) / 1.1), l = (x1 - x0) / n; for (let i = 0; i < n; i++) { const u = x0 + l * i, c = u + l / 2, z = (x, y) => zGrunt(x, y) + .1; b.wielokat([[u, y0, z(u, y0)], [u + l, y0, z(u + l, y0)], [u + l, y1, z(u + l, y1)], [u, y1, z(u, y1)]], M.ziemia); for (const y of x0 < 0 ? [y0, y1] : [y1]) b.klocek(c, y, zGrunt(c, y) - .15, l - .015, .13, .31, M.granit); } for (const x of [x0, x1]) b.klocek(x, (y0 + y1) / 2, zGrunt(x, y1) - .15, .13, y1 - y0 + .13, .312, M.granit);
    const z = x => zGrunt(x, y1) + .09, M2 = X.slice(1).map((x, i) => (x + X[i]) / 2), ym = (y0 + y1) / 2, sm = x0 < 0 ? .5 : .62; for (const x of M2) Z.hortensja(x, ym - .06, z(x), sm); for (const x of [x0 + .5, x1 - .5]) Z.kula(x, ym, z(x) + .3, .4, {jit: .03, kol: 10});
    for (let x = x0 + .3; x < x1 - .2; x += .44) { const przy = M2.some(m => Math.abs(m - x) < .5); if (x < x0 + 1 || x > x1 - 1) { Z.srebro(x, y1 - .22, z(x), .2); continue; } Z.klosy(x, y1 - .26, z(x),  .4, .21, 11); if (!przy && x0 > 0) Z.klosy(x + .15, ym - .1, z(x), .44, .2, 10, [18, 12, 10]); }
  }
  Z.zywoplot(-3.62, -3.14, 9.05, 12.2, -.12, .62); Z.zywoplot(3.44, 3.92, 9.05, 12.2, -.12, .62); for (const x of [-3.38, 3.68]) Z.kula(x, 12.3, .55, .36, {det: 2, jit: .03});
  for (const x of [2.85, -2.65]) topiar(b, x, 8.27, .68, M.granit, 2); for (const x of [-5.9, 6.0]) lawka(b, x, 9.05, zGrunt(x, 9.05), 1); for (const x of [-2.55, 2.85]) latarenka(b, x, 9.2, .02, .46);
  b.klocek(.095, 6.05, 3.72, .014, .014, .44, M.grafit); latarenka(b, .095, 6.05, 3.2, .56);  
  for (const [x, y, h] of [[-7.5, 15.4, .6], [-7.2, 16.3, .5], [-5.4, 15.1, .55], [-4.3, 15.5, .4], [-5.5, 16.5, .4], [-6.6, 14.95, .6]]) Z.kepa(x, y, zGrunt(x, y), h, .42, 24); for (const [x, y] of [[-6.4, 16.75], [-4.9, 16.5], [-7.7, 16.0]]) Z.klosy(x, y, zGrunt(x, y), .42, .22, 18);  
  for (const [x, y] of [[11.3, 9.4], [13.6, 8.85]]) topiar(b, x, y, zGrunt(x, y));  
   
  { const y = YP + 8.07; for (let i = 0; i < 5; i++) b.klocek(XE + .03, y - .5 + i * .25, .8, .014, .014, 2.75, M.grafit); for (let i = 0; i < 6; i++) b.klocek(XE + .035, y, 1.05 + i * .45, .014, 1.15, .014, M.grafit); rura(b, [[XE + .1, y, -.5], [XE + .06, y + .1, .8], [XE + .05, y - .1, 2]], .03, M.braz2, .6, 5); for (let i = 0; i < 150; i++) { const f = Math.pow(los(), .85), z = -.3 + f * 4.1, w = (.22 + .5 * Math.sin(f * Math.PI * .85)) * (.7 + .3 * Math.sin(z * 5)); Z.lisc([XE + .05 + los() * .14, y + (los() + los() - 1) * w, z], [1, 0, .4], .24, wyb([0, 1, 2, 3]), i % 3 ? 'galazka' : 'bluszcz', 1, .8); } for (let i = 0; i < 24; i++) { const z = .5 + los() * 3.2, w = .5 * Math.sin((z + .3) / 4.2 * 2.7); Z.glowka([XE + .17, y + (los() + los() - 1) * w, z], [1, roz(-.3, .3), .35], roz(.1, .15), wyb([14, 14, 13]), 'roza', .35); } }
  for (const y of [2.1, 4.0]) topiar(b, XW - 1.35, y, zGrunt(XW - 1.35, y));
}
function bluszcz() {  
  ziarno = 41; const KB = [0, 1, 2, 2, 0, 3, 16], cok = h => h < .8 ? .07 : 0, l = (p, n, s) => Z.lisc(p, n, s, wyb(KB), 'bluszcz', 1, .7), przod = (u, h, s) => l([RW + u, YR + .03 + cok(h) + los() * .07, h], [0, 1, .4], s), bok = (u, h, s) => l([RW - .03 - cok(h) - los() * .07, YR - u, h], [-1, 0, .4], s), kat = (u, h, s) => l([RW - u, YF + .04 + cok(h) + los() * .05, h], [0, 1, .4], s);
  for (let i = 0; i < 300; i++) { const f = Math.pow(los(), 1.15), h = .12 + f * (3.15 + .5 * los()), w = (.8 - .55 * Math.pow(f, .8)) * (1 + .22 * Math.sin(h * 3.1 + 1)), u = Math.pow(los(), 1.2) * w, s = .3 - .11 * f; if (i % 2) przod(Math.min(.58, u) - .03, Math.max(h, u < .1 ? .42 : .72), s); else bok(u, h, s); }
  for (let i = 0; i < 60; i++) kat(.08 + los() * los() * .95, .15 + los() * los() * 1.25, .26);
  const odn = (F, P, n) => { for (let i = 0; i < n; i++) { const t = i / n * (P.length - 1), j = Math.min(P.length - 2, t | 0), k = t - j; F(P[j][0] + (P[j + 1][0] - P[j][0]) * k + roz(-.05, .05), P[j][1] + (P[j + 1][1] - P[j][1]) * k + roz(-.05, .05), .23 - .08 * i / n); } };
  odn(bok, [[.3, 1.6], [.62, 2.6], [.55, 3.6], [.75, 4.45]], 24); odn(kat, [[.3, .9], [.42, 1.9], [.3, 2.9], [.4, 3.8]], 30); odn(bok, [[.1, 3.1], [.2, 3.9], [.12, 4.7], [.25, 5.3]], 20);
}

 
export const SCIANY_PARTERU = [  
  [-7.98, 3.87, -7.80, 5.93], [-12.77, 3.70, -7.62, 3.87], [-7.98, 1.05, -7.80, 3.70], [-6.72, 3.62, -2.87, 3.85], [-6.55, .25, -6.32, 3.62], [-6.55, 0, -2.87, .25], [-2.87, -.4, -2.45, 4.92], [-7.98, -.4, -7.72, .2], [2.63, .5, 3.06, 2.7], [2.63, 4.05, 3.06, 5.93], [2.63, .08, 3.95, .5], [-9.4, -2.0, -7.7, -1.73], [-7.7, -2.0, -4.52, -1.82], [-3.18, -2.18, -2.08, -1.78], [-2.87, -1.78, -2.5, -1.23], [-1.22, -2.18, 1.4, -1.78], [2.25, -2.18, 3.93, -1.78], [-11.7, -3.55, -9.15, -3.15], [-9.4, -3.15, -9.25, -2.0], [-12.77, -3.55, -12.55, -3.15], [-8.38, -3.55, -7.98, -3.28], [-7.98, -5.95, -7.6, -3.02], [-4.92, -7.78, -4.52, -2.0], [4.83, -6.5, 5.2, -5.02], [12.6, .08, 13.05, .5]];
function wnetrze(W) {
  const b = new Bud({nazwa: 'dwor_wnetrze', x: PX, y: PY, kat: KAT, z: Z0}), gr = .57, z1 = 4.15;
  for (const s of W) { if (s.zew) continue; const t = new Sciana(b, s.na(0, 0).slice(0, 2), s.na(s.dl, 0).slice(0, 2)), sh = ksztalt([[.02, PODLOGA], [s.dl - .02, PODLOGA], [s.dl - .02, z1], [.02, z1]]); for (const q of s.wew) { const K = obrysOtworu({...q, d: Math.max(q.d, PODLOGA + .01)}); sh.holes.push(sciezka(K)); t.oscieze(K, -.36, -gr, M.tynk); } t.plyta(sh, -gr, M.tynk); }
  for (const [x0, y0, x1, y1] of SCIANY_PARTERU) b.klocek((x0 + x1) / 2, (y0 + y1) / 2, PODLOGA, x1 - x0, y1 - y0, z1 - PODLOGA, M.tynk);
  const P = (x0, y0, x1, y1) => { for (const [z, m] of [[PODLOGA, M.deska], [z1, M.tynk]]) b.wielokat([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], m); }; P(XW + .5, YP + .5, XE - .5, 4.92); P(XW + .5, 4.92, RW + .01, YF - .5); P(RE - .01, 4.92, XE - .5, YF - .5); P(SW + .3, YS + .4, SE - .3, YP + .5);
  const g = b.siatka(); g.visible = false; return g;
}
