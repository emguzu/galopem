


import * as T from '../../lib/three.module.js';
import {Budynek, obrysOtworu, swiat} from '../kit.js';
import {wysokosc} from './teren.js';
import {zLod, dom2, sciana, polac} from './lod.js';


const los = (() => { let s = 4711; return () => (s = Math.imul(s, 48271) % 2147483647, (s & 0x7fffffff) / 2147483647); })();
const rgb = (c, d = 0) => `rgb(${c.map(v => Math.round(Math.max(0, Math.min(255, v * (1 + d)))))})`;
const wybierz = (L, w) => { let r = los() * w.reduce((a, b) => a + b); for (let i = 0; i < L.length; i++) if ((r -= w[i]) < 0) return L[i]; return L[0]; };
function tekstura(w, h, sw, sh, f, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.repeat.set(1 / sw, 1 / sh);
  return new T.MeshLambertMaterial({map: t, side: T.DoubleSide, vertexColors: true, ...o});
}

const rysCegla = (kol, wagi, fuga) => (g, w, h) => {
  g.fillStyle = rgb(fuga); g.fillRect(0, 0, w, h); const N = 20, bh = h / N;
  for (let j = 0; j < N; j++) {
    const gl = j % 2, n = gl ? 24 : 12, bw = w / n, d = gl ? bw / 2 : (j % 4 ? w / 24 : 0);
    for (let i = 0; i < n; i++) {
      const k = rgb(wybierz(kol, wagi), (los() - .5) * .11);
      for (const x of [i * bw + d, i * bw + d - w]) { g.fillStyle = k; g.fillRect(x + 1.5, j * bh + 1.5, bw - 3, bh - 3); g.fillStyle = 'rgba(255,235,215,.13)'; g.fillRect(x + 1.5, j * bh + 1.5, bw - 3, 3); g.fillStyle = 'rgba(30,10,5,.16)'; g.fillRect(x + 1.5, j * bh + bh - 5, bw - 3, 3.5); }
    }
  }
};
const CEGLA7 = tekstura(1024, 512, 3, 1.54, rysCegla([[172, 97, 69], [184, 107, 76], [160, 87, 62], [194, 119, 86], [142, 77, 59], [112, 74, 66]], [38, 27, 20, 11, 3.5, .5], [186, 169, 147]));
const CEGLA6 = tekstura(1024, 512, 3, 1.54, rysCegla([[190, 114, 80], [201, 127, 90], [179, 103, 72], [210, 143, 104], [163, 93, 68], [138, 88, 72]], [38, 27, 20, 11, 3.5, .5], [186, 172, 150]));
const RAB = tekstura(512, 128, 1.232, .27, (g, w, h) => {
  g.fillStyle = rgb([158, 145, 130]); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) { g.fillStyle = rgb(wybierz([[178, 100, 72], [160, 88, 64], [192, 114, 84], [140, 74, 56]], [4, 4, 2, 2]), (los() - .5) * .12); g.fillRect(i * w / 16 + 2, 2, w / 16 - 4, h - 4); }
});
const KAMIEN = tekstura(512, 256, 2.8, 1.4, (g, w, h) => {
  const nx = 8, ny = 4, P = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) P.push([(i + .5 + (j % 2) * .5 + (los() - .5) * .6) * w / nx, (j + .5 + (los() - .5) * .45) * h / ny, wybierz([[98, 100, 105], [142, 112, 102], [66, 69, 76], [128, 123, 116], [82, 87, 95]], [4, 2, 4, 2, 4]), 1 + los() * .3]);
  const im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let a = 1e9, b = 1e9, q; for (const p of P) { let dx = Math.abs(x - p[0]) % w, dy = Math.abs(y - p[1]) % h; if (dx > w / 2) dx = w - dx; if (dy > h / 2) dy = h - dy; const d = Math.hypot(dx, dy) / p[3]; if (d < a) { b = a; a = d; q = p; } else if (d < b) b = d; }
    const e = b - a, f = e < 4.5, sz = (((x * 7919 + y * 104729) % 97) / 97 - .5) * 14, c = f ? [172, 167, 153] : q[2], u = f ? 1 : .82 + Math.min(.3, e * .012), k = 4 * (y * w + x);
    for (let i = 0; i < 3; i++) im.data[k + i] = c[i] * u + sz; im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
});
const DACH = tekstura(512, 512, 2.2, 1.4, (g, w, h) => {
  const n = 12, r = 4; for (let x = 0; x < w; x++) { g.fillStyle = rgb([176, 76, 62], Math.sin(x / w * n * 2 * Math.PI) * .2); g.fillRect(x, 0, 1, h); }
  for (let j = 0; j < r; j++) { const y = j * h / r, q = g.createLinearGradient(0, y, 0, y + h / r); q.addColorStop(0, 'rgba(255,190,180,.16)'); q.addColorStop(.72, 'rgba(0,0,0,0)'); q.addColorStop(.9, 'rgba(30,0,5,.22)'); q.addColorStop(1, 'rgba(30,0,5,.55)'); g.fillStyle = q; g.fillRect(0, y, w, h / r); }
});
const DACHOWKA = tekstura(256, 256, 1.6, 1.6, (g, w, h) => {
  for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const y = j * h / 6, x = i * w / 8; g.fillStyle = rgb(wybierz([[166, 98, 66], [152, 88, 60], [178, 110, 76], [128, 108, 62]], [6, 5, 3, 1]), (los() - .5) * .14); g.fillRect(x, y, w / 8, h / 6); g.fillStyle = 'rgba(20,12,5,.45)'; g.fillRect(x, y, 3, h / 6); g.fillRect(x, y + h / 6 - 5, w / 8, 5); }
});
const DESKI = tekstura(512, 256, 1.2, 2.4, (g, w, h) => {
  for (let i = 0; i < 8; i++) { const c = 205 + los() * 40; g.fillStyle = rgb([c, c, c]); g.fillRect(i * w / 8, 0, w / 8, h); for (let k = 0; k < 9; k++) { g.fillStyle = `rgba(40,25,15,${.05 + los() * .12})`; g.fillRect((i + los()) * w / 8, 0, 1 + los() * 2, h); } g.fillStyle = 'rgba(15,10,8,.75)'; g.fillRect(i * w / 8, 0, 3, h); }
});

const SZKLO = tekstura(1024, 256, 1, 1, (g, W, h) => {
  const w = W / 4, firana = (x, s, k) => { for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(${k},${.62 + .3 * (i % 2)})`; g.beginPath(); g.moveTo(x + s * i * 7, 0); g.lineTo(x + s * (i + 1) * 7, 0); g.quadraticCurveTo(x + s * (i + 1) * 6.4, h * .6, x + s * (i + 1) * 4.6, h); g.lineTo(x + s * i * 4.6, h); g.quadraticCurveTo(x + s * i * 6.4, h * .6, x + s * i * 7, 0); g.fill(); } };
  for (let v = 0; v < 4; v++) {
    g.save(); g.beginPath(); g.rect(v * w, 0, w, h); g.clip(); g.translate(v * w, 0);
    const q = g.createLinearGradient(0, 0, 0, h); (v === 3 ? [[0, '#f2b45e'], [.45, '#ffd58c'], [1, '#c47a38']] : [[0, '#8fb0c2'], [.4, '#566f7c'], [1, '#2c3a40']]).forEach(k => q.addColorStop(...k)); g.fillStyle = q; g.fillRect(0, 0, w, h);
    if (v < 3) { g.fillStyle = 'rgba(214,232,240,.09)'; for (const [a, b] of [[.2, .16], [.52, .07]]) { g.beginPath(); g.moveTo(w * a, h); g.lineTo(w * (a + b), h); g.lineTo(w * (a + b + .42), 0); g.lineTo(w * (a + .42), 0); g.fill(); } }
    else { g.fillStyle = 'rgba(120,62,24,.55)'; g.fillRect(w * .3, h * .66, w * .4, h * .34); g.fillStyle = '#fff0c4'; g.beginPath(); g.moveTo(w * .42, h * .4); g.lineTo(w * .58, h * .4); g.lineTo(w * .64, h * .56); g.lineTo(w * .36, h * .56); g.fill(); g.fillStyle = 'rgba(90,50,20,.8)'; g.fillRect(w * .485, h * .56, w * .03, h * .12); }
    if (v === 1 || v === 3) { const k = v === 1 ? '236,233,222' : '255,226,172'; firana(0, 1, k); firana(w, -1, k); }
    if (v === 2) { for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(238,235,226,${i % 2 ? .9 : .68})`; g.fillRect(i * w / 26, h * .5, w / 26 + 1, h * .3 + 8 * Math.abs(Math.sin(i * .8))); } g.fillStyle = '#4c7a3c'; for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse(w * .5 + Math.cos(i * 2.4) * 26, h * .84 + Math.sin(i * 2.4) * 16, 11, 7, i, 0, 7); g.fill(); } g.fillStyle = '#d8605a'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(w * .5 + Math.cos(i * 1.9) * 22, h * .8 + Math.sin(i * 1.9) * 12, 6, 0, 7); g.fill(); } }
    g.restore();
  }
}, {emissive: '#0c1216'});
const SZKLO_C = SZKLO.clone(); SZKLO_C.emissive.set('#5c3512'); SZKLO_C.name = 'okno_swiatlo'; SZKLO.name = 'okno'; // nazwa bez 'szyb' i 'szklo': inaczej przemaluj() zaslania firanki odbiciem
const KOL = new T.MeshLambertMaterial({side: T.DoubleSide, vertexColors: true});
const DYM = new T.MeshLambertMaterial({side: T.DoubleSide, vertexColors: true, transparent: true, opacity: .8, depthWrite: false});
const SWIATLO = new T.MeshLambertMaterial({color: '#ffdf9f', emissive: '#ff9f3c', emissiveIntensity: .9, side: T.DoubleSide}); SWIATLO.name = 'lampa';
const JASNY = new T.MeshLambertMaterial({side: T.DoubleSide, vertexColors: true, transparent: true, opacity: .45, depthWrite: false});

const KRATA = tekstura(512, 512, 1, 1, (g, w, h) => {
  const Z = v => h * (1 - v), l = (...p) => { g.beginPath(); p.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo'](x * w, Z(z))); g.stroke(); };
  g.clearRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 13;
  l([0, .87], [1, .87]); l([0, .985], [1, .985]); l([0, .32], [1, .32]); l([0, .14], [1, .14]); g.lineWidth = 8;
  for (let i = 0; i < 8; i++) { const a = i / 8, d = 1 / 8; l([a, .895], [a + d * .78, .895], [a + d * .78, .955], [a + d * .3, .955], [a + d * .3, .925], [a + d * .55, .925]); l([a, .895], [a, .965]); }
  for (let i = 0; i < 8; i++) {
    const x = (i + .5) / 8; g.lineWidth = 17; g.beginPath(); g.moveTo(x * w, Z(.87)); g.bezierCurveTo((x + .035) * w, Z(.72), (x - .035) * w, Z(.5), x * w, Z(.32)); g.stroke(); g.beginPath(); g.ellipse(x * w, Z(.62), 13, 24, 0, 0, 7); g.fill();
    g.lineWidth = 9; g.beginPath(); g.ellipse(x * w, Z(.23), 22, 36, 0, 0, 7); g.stroke();
  }
  for (let i = 0; i < 4; i++) for (const s of [-1, 0, 1]) { g.beginPath(); g.ellipse(((i + .5) / 4 + s * .035) * w, Z(.075), 9, 26, s * .6, 0, 7); g.fill(); }
}, {alphaTest: .3});
const F = (m, k = '#ffffff') => { const c = new T.Color(k); return {m, c: [c.r, c.g, c.b]}; }, kol = k => F(KOL, k), dr = k => F(DESKI, k);
const C7 = F(CEGLA7), C6 = F(CEGLA6), RA = F(RAB), RA6 = F(RAB, '#fff6ea'), TLO6 = {m: CEGLA6, c: [.52, .44, .42]}, ZAB6 = {m: CEGLA6, c: [1.04, 1.06, 1.06]}, WAPNO = {m: CEGLA6, c: [1.3, 2.5, 3.6]}, PAS6 = {m: CEGLA6, c: [1.12, 1.45, 1.7]}, PAS7 = {m: CEGLA6, c: [.9, .8, .82]}, ZEB = {m: CEGLA6, c: [.86, .74, .74]}, CIEN = F(KOL, '#40241c'), KA = F(KAMIEN), KA6 = {m: KAMIEN, c: [1.75, 1.6, 1.45]}, DA = F(DACH), SZ = F(SZKLO);
const BIEL = kol('#ebeef0'), OCYNK = kol('#a2a5a6'), WIATR = kol('#7e2a28'), BRAZ = kol('#7d5532'), PODB = dr('#6a4a38'), PODB6 = dr('#c9b08c'), GRAFIT = kol('#4b4e4c'), STAL = kol('#b6bdc3'), ZELAZO = kol('#26241f'), TYNK = kol('#f6e2bd'), KLINK = {m: CEGLA6, c: [.1, .3, .6]}, KLRAB = {m: RAB, c: [.17, .42, .72]}, KRAW = {m: RAB, c: [.78, .9, .88]}, KLOP = {m: CEGLA6, c: [.62, .82, .9]}, WNEKA = {m: CEGLA7, c: [.66, .62, .62]}, FUGA = kol('#b9b3a2'), CZOLO = kol('#4a3029');
const DAB = dr('#c08a55'), DAB2 = dr('#a8743f'), ZIEL = dr('#5f7d66'), LAMPA = F(SWIATLO), KAMDON = kol('#c9bda6');

function atlasLisci(N = 512) {
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', {willReadFrequently: true}), h = N / 2, pole = (i, f) => { g.save(); g.beginPath(); g.rect(i % 2 * h, (i >> 1) * h, h, h); g.clip(); g.translate(i % 2 * h + h / 2, (i >> 1) * h + h / 2); f(); g.restore(); }, sz = v => `rgb(${v | 0},${v | 0},${v | 0})`;
  pole(0, () => { for (let i = 0; i < 74; i++) { const a = los() * 6.283, r = Math.sqrt(los()) * h * .36, L = 19 + los() * 13, W = 11 + los() * 8; g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); g.rotate(a + (los() - .5) * 2); g.fillStyle = sz(150 + i * .7 + los() * 45); g.beginPath(); g.moveTo(-L * .8, 0); g.quadraticCurveTo(-L * .2, -W, L, 0); g.quadraticCurveTo(-L * .2, W, -L * .8, 0); g.fill(); g.strokeStyle = 'rgba(70,70,70,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-L * .8, 0); g.lineTo(L * .8, 0); g.stroke(); g.restore(); } });
  pole(1, () => { g.lineCap = 'round'; for (let i = 0; i < 170; i++) { const a = los() * 6.283, r = h * (.27 + los() * .2), b = h * los() * .16; g.strokeStyle = sz(130 + los() * 115); g.lineWidth = 4 + los() * 3; g.beginPath(); g.moveTo(Math.cos(a) * b, Math.sin(a) * b); g.lineTo(Math.cos(a + .14) * r, Math.sin(a + .14) * r); g.stroke(); } });
  pole(2, () => { for (let i = 0; i < 26; i++) { const a = los() * 6.283, r = Math.sqrt(los()) * h * .36, R = 15 + los() * 9; g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); for (let j = 0; j < 6; j++) { g.fillStyle = sz(205 + los() * 50); g.beginPath(); g.ellipse(Math.cos(j * 1.047) * R * .5, Math.sin(j * 1.047) * R * .5, R * .52, R * .42, j * 1.047, 0, 7); g.fill(); } g.fillStyle = sz(165); g.beginPath(); g.arc(0, 0, R * .26, 0, 7); g.fill(); g.restore(); } });
  pole(3, () => { g.lineCap = 'round'; for (let i = 0; i < 230; i++) { const t = los(), y = (t - .5) * h * .9, W = h * .19 * Math.sin(Math.PI * Math.min(1, t * .8 + .16)) * (los() < .5 ? -1 : 1); g.strokeStyle = sz(165 + los() * 90); g.lineWidth = 4; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(W * .5, y + 6, W * (.5 + los() * .5), y + 24); g.stroke(); } });
  const d = g.getImageData(0, 0, N, N).data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 8) d[i] = d[i + 1] = d[i + 2] = 200;
  const t = new T.DataTexture(new Uint8Array(d.buffer), N, N, T.RGBAFormat); t.colorSpace = T.SRGBColorSpace; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const LISC = new T.MeshLambertMaterial({map: atlasLisci(), side: T.DoubleSide, vertexColors: true, alphaTest: .42}); LISC.name = 'liscie'; LISC.userData.styl = {wind: {sila: .06, od: -1, do: 6}};
const TRAWY = new T.MeshLambertMaterial({side: T.DoubleSide, vertexColors: true}); TRAWY.name = 'trawy'; TRAWY.userData.styl = {wind: {sila: .22, od: -.4, do: 1.8}};
const TRAWY_K = LISC.clone(); TRAWY_K.name = 'rosliny_rabat'; TRAWY_K.userData.styl = {wind: {sila: .22, od: -.4, do: 1.8}};
for (const m of [LISC, TRAWY, TRAWY_K]) m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;'); };
const odcien = (k, d = .12) => { const c = new T.Color(k), q = 1 + (los() - .5) * 2 * d; return [c.r * q, c.g * q * (1 + (los() - .5) * d * .5), c.b * q]; };
class Zielen {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
  tr(P, U, N, C) { for (let i = 0; i < 3; i++) { this.p.push(...P[i]); this.u.push(...U[i]); this.n.push(...N); this.c.push(...(Array.isArray(C[0]) ? C[i] : C)); } }
  karta(o, a, b, t, k, n) { const e = .008, x = t % 2 / 2 + e, y = (t >> 1) / 2 + e, d = .5 - 2 * e, P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [0, 1, 2].map(m => o[m] + a[m] * i + b[m] * j)), V = [[x, y], [x + d, y], [x + d, y + d], [x, y + d]]; for (const I of [[0, 1, 2], [0, 2, 3]]) this.tr(I.map(i => P[i]), I.map(i => V[i]), n, k); }

  kepka(o, r, n, t, k, tilt = .5) { const N = new T.Vector3(...n).add(new T.Vector3(los() - .5, los() - .5, los() - .5).multiplyScalar(2 * tilt)).normalize(), A = new T.Vector3(los() - .5, los() - .5, los() - .5).cross(N).normalize(), B = N.clone().cross(A); this.karta(o, A.multiplyScalar(r).toArray(), B.multiplyScalar(r).toArray(), t, k, n); }
  zrzut(b, m) { if (!this.p.length) return; const g = new T.BufferGeometry(); for (const [a, L, s] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.u, 2], ['color', this.c, 3]]) g.setAttribute(a, new T.Float32BufferAttribute(L, s)); if (!b.w.has(m)) b.w.set(m, []); b.w.get(m).push(g); this.p = []; this.n = []; this.u = []; this.c = []; }
}
const ZI = new Zielen();
const odwroc = g => { const q = g.index ? g.toNonIndexed() : g; for (const a of Object.values(q.attributes)) for (let i = 0; i < a.count; i += 3) for (let k = 0; k < a.itemSize; k++) { const t = a.getComponent(i, k); a.setComponent(i, k, a.getComponent(i + 1, k)); a.setComponent(i + 1, k, t); } return q; };


class Dom extends Budynek {
  dodaj(g, f) {
    g = g.index ? g.toNonIndexed() : g; if (!g.attributes.normal) g.computeVertexNormals();
    const n = g.attributes.position.count, c = new Float32Array(n * 3), k = f.c || [1, 1, 1], m = f.m || f; for (let i = 0; i < n; i++) c.set(k, i * 3);
    const q = new T.BufferGeometry(); for (const a of ['position', 'normal', 'uv']) q.setAttribute(a, g.attributes[a]); q.setAttribute('color', new T.BufferAttribute(c, 3));
    if (!this.w.has(m)) this.w.set(m, []); this.w.get(m).push(q); return this;
  }
  siatka() { const g = super.siatka(); for (const q of g.children) if (q.material === DYM || q.material === JASNY) { q.castShadow = false; q.renderOrder = 2; } return g; }
  czworo(P, t, m) { const g = new T.BufferGeometry(), I = [0, 1, 2, 0, 2, 3]; g.setAttribute('position', new T.Float32BufferAttribute(I.flatMap(j => P[j]), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(I.flatMap(j => t[j]), 2)); return this.dodaj(g, m); }
  rura(a, b, r, m, n = 7) { const p = new T.Vector3(...a), q = new T.Vector3(...b), d = q.clone().sub(p), g = new T.CylinderGeometry(r, r, d.length(), n, 1, r < .05); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())); g.translate(...p.add(q).multiplyScalar(.5).toArray()); return this.dodaj(g, m); }
  lamana(P, r, m, n) { for (let i = 1; i < P.length; i++) this.rura(P[i - 1], P[i], r, m, n); return this; }
  kula(x, y, z, r, m, sz = 1, d = 1) { const g = new T.IcosahedronGeometry(r, d); g.scale(1, 1, sz); g.translate(x, y, z); return this.dodaj(g, m); }
  bryla(x0, x1, y0, y1, z0, z1, m) { return this.klocek((x0 + x1) / 2, (y0 + y1) / 2, z0, x1 - x0, y1 - y0, z1 - z0, m); }
  plyta(P, z0, z1, m, bok = m) {
    const g = new T.ShapeGeometry(new T.Shape(P.map(p => new T.Vector2(...p)))), d = odwroc(g.clone()); g.translate(0, 0, z1); d.translate(0, 0, z0); d.computeVertexNormals(); this.dodaj(g, m); this.dodaj(d, bok);
    P.forEach((a, i) => { const b = P[(i + 1) % P.length]; this.wielokat([[...a, z0], [...b, z0], [...b, z1], [...a, z1]], bok, p => [p[0] + p[1], p[2]]); }); return this;
  }

  uklad(a, b) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [d[1], -d[0]], f = (s, z, w = 0) => [a[0] + d[0] * s + n[0] * w, a[1] + d[1] * s + n[1] * w, z]; f.l = l; f.n = n; f.uv = p => [Math.abs(d[0]) > .5 ? p[0] : p[1], p[2]]; return f; }
  plat(na, P, w, m, uv) { return this.wielokat(P.map(([s, z]) => na(s, z, w)), m, uv || na.uv); }
  pudlo(na, s0, s1, z0, z1, w0, w1, m, bezGory = 0) {
    this.pudlo0(na, s0, s1, z0, z1, w0, w1, m); if (w0 > 0) return this; const L = this.w.get(m.m || m), g = L.at(-1), n = g.attributes.normal, z = []; for (let i = 0; i < n.count; i += 3) if (n.getX(i) * na.n[0] + n.getY(i) * na.n[1] > -.7 && !(bezGory && n.getZ(i) > .7)) z.push(i, i + 1, i + 2);
    const q = new T.BufferGeometry(); for (const [k, a] of Object.entries(g.attributes)) q.setAttribute(k, new T.Float32BufferAttribute(z.flatMap(i => Array.from({length: a.itemSize}, (_, j) => a.getComponent(i, j))), a.itemSize)); L[L.length - 1] = q; return this; }
  pudlo0(na, s0, s1, z0, z1, w0, w1, m) { const p = na(s0, z0, w0), q = na(s1, z1, w1); return this.klocek((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z0, Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]), z1 - z0, m); }

  belkaD(na, s0, s1, z0, z1, w0, w1, m, nr = 0) {
    const D = [s1 - s0, z1 - z0, w1 - w0], poz = D[0] > D[1], dl = poz ? 0 : 1, c = nr * .15 + .012, k = .126, P = (i, t) => { const q = [i & 1 ? s1 : s0, i & 2 ? z1 : z0, i & 4 ? w1 : w0]; return [na(...q), [c + k * t, q[dl] + nr * .37]]; };
    for (const S of [[4, 5, 7, 6], [0, 1, 3, 2], [0, 4, 6, 2], [1, 5, 7, 3], [2, 3, 7, 6], [0, 1, 5, 4]]) { const o = [0, 1, 2].filter(b => b !== dl).find(b => S.some(i => (i >> b & 1) !== (S[0] >> b & 1))), W = S.map(i => P(i, o == null ? (i >> 2 & 1) : (i >> o & 1))); this.czworo(W.map(q => q[0]), W.map(q => q[1]), m); }
    return this;
  }
  mur(na0, {m, gora, dol = 0, od = 0, do: dk = na0.l, w = 0, otwory = []}) {
    const na = w ? Object.assign((s, z, v = 0) => na0(s, z, v + w), {l: na0.l, n: na0.n, uv: na0.uv}) : na0, G = Array.isArray(gora) ? gora : [[od, gora], [dk, gora]], sh = new T.Shape(); sh.moveTo(od, dol); sh.lineTo(dk, dol); for (const [s, z] of [...G].reverse()) sh.lineTo(s, z); sh.closePath();
    for (const q of otwory) { const K = q.K || obrysOtworu(q), h = new T.Path(); K.forEach(([a, b], i) => i ? h.lineTo(a, b) : h.moveTo(a, b)); h.closePath(); sh.holes.push(h); this.dziura(na, q, K, q.oscieze || m); }
    return this.tafla(na, sh, 0, m, (s, z) => na.uv(na(s, z)));
  }
  tafla(na, sh, w, m, uv) { const g = new T.ShapeGeometry(sh), p = g.attributes.position, u = g.attributes.uv, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const s = p.getX(i), z = p.getY(i); u.setXY(i, ...uv(s, z)); p.setXYZ(i, ...na(s, z, w)); n.setXYZ(i, na.n[0], na.n[1], 0); } return this.dodaj(g, m); }
  dziura(na, q, K, m) {
    const gl = q.gl ?? .13, x0 = q.s - q.sz / 2, x1 = q.s + q.sz / 2, h = q.g - q.d, okr = q.typ === 'okr', sh = new T.Shape(K.map(p => new T.Vector2(...p)));
    for (let i = 0; i < K.length; i++) { const a = K[i], b = K[(i + 1) % K.length]; this.wielokat([na(...a), na(...b), na(...b, -gl), na(...a, -gl)], m, p => [p[0] + p[1], p[2]]); }
    const lis = (a, b, c, d, w, mm) => this.plat(na, [[a, b], [c, b], [c, d], [a, d]], w, mm), o = q.los ?? los(), wz = q.szk ?? (q.co === 'drzwi' ? 0 : q.sz < .7 ? 0 : 1 + (o * 2 | 0)), SZY = wz === 3 ? F(SZKLO_C) : SZ, szyba = (s, z) => [(wz + .03 + (s - x0) / q.sz * .94) / 4, .02 + (z - q.d) / h * .96];
    const obwod = (r, w, mm) => { const cz = q.d + h / 2, K2 = K.map(([s, z]) => okr ? [q.s + (s - q.s) * (1 - 2 * r / q.sz), cz + (z - cz) * (1 - 2 * r / q.sz)] : [q.s + (s - q.s) * (1 - 2 * r / q.sz), q.d + r + (z - q.d) * (h - 2 * r) / h]); K.forEach((a, i) => { const j = (i + 1) % K.length; this.plat(na, [a, K[j], K2[j], K2[i]], w, mm); this.wielokat([na(...K2[i], w), na(...K2[j], w), na(...K2[j], w - .05), na(...K2[i], w - .05)], mm); }); };
    if (q.co === 'mur') this.tafla(na, sh, -gl, q.wyp || m, (s, z) => na.uv(na(s, z)));
    else if (q.co === 'plyta') this.tafla(na, sh, -gl, q.wyp, (s, z) => [s, z]);
    else if (q.co === 'wrota') {
      if (q.deski) this.deski(na, q, x0, x1, -gl); else this.tafla(na, sh, -gl, q.kolor, q.poz ? (s, z) => [z, s] : (s, z) => [s, z]); const zw = q.zawias || kol('#3a332c'), dz = q.jedno ? q.sz * .75 : .9;
      if (!q.jedno) lis(q.s - .02, q.d, q.s + .02, q.g - .02, -gl + .012, ZELAZO);
      for (const z of [q.d + h * .17, q.g - h * .24]) for (const k of q.jedno ? [-1] : [-1, 1]) { const a = q.s + k * q.sz / 2, b = a - k * dz; this.pudlo(na, Math.min(a, b), Math.max(a, b), z, z + .07, -gl, -gl + .06, zw); }
      if (q.deski) for (const k of [-1, 1]) { const a = Math.min(q.s + k * .05, q.s + k * (q.sz / 2 - .04)), c = Math.max(q.s + k * .05, q.s + k * (q.sz / 2 - .04)), w = [-gl, -gl + .04, DAB2], zt = q.g - (q.strz || 0) - .22; for (const z of [q.d + .06, q.d + h * .44, zt]) this.pudlo(na, a, c, z, z + .15, ...w); for (const s of [a, c - .13]) this.pudlo(na, s, s + .13, q.d + .21, zt, ...w); this.pudlo(na, q.s + k * .14 - .025, q.s + k * .14 + .025, q.d + 1.0, q.d + 1.22, -gl + .04, -gl + .075, ZELAZO); }
      if (q.poz) for (const s of [x0 + .06, q.s - .08, q.s + .08, x1 - .06]) this.pudlo(na, s - .05, s + .05, q.d + .03, q.g - .03, -gl, -gl + .035, q.kolor);
    } else if (q.co === 'drzwi') {
      const zn = q.nasw || q.g, R = q.rama || q.kolor; this.tafla(na, sh, -gl, SZ, szyba); obwod(.07, -gl + .05, R); this.pudlo(na, x0 + .05, x1 - .05, q.d, zn, -gl, -gl + .04, q.kolor);
      if (q.nasw) this.pudlo(na, x0, x1, zn - .03, zn + .05, -gl, -gl + .07, R);
      for (const [a, b, c, d] of q.szyba || []) this.plat(na, [[x0 + a, q.d + b], [x0 + c, q.d + b], [x0 + c, q.d + d], [x0 + a, q.d + d]], -gl + .055, SZ, p => [.03, .1 + p[2] * .2]);
    } else if (q.co !== 'otwarte') {
      const r = q.r ?? .075, w = -gl + .05, R = q.rama || BIEL, [pi, po] = q.szpros || [0, 0], c = q.grs ?? .035, pel = q.typ === 'pelny', pol = s => pel ? Math.sqrt(Math.max(0, (q.sz / 2) ** 2 - (s - q.s) ** 2)) - q.sz / 2 : 0;
      this.tafla(na, sh, -gl, SZY, szyba); obwod(r, w, R);
      for (let i = 1; i <= pi; i++) { const s = x0 + q.sz * i / (pi + 1); lis(s - c / 2, q.d + .02, s + c / 2, q.g + pol(s) - .02, w - .01, R); }
      for (let i = 1; i <= po; i++) { const z = q.d + h * i / (po + 1), e = Math.max(0, z - (q.g - q.sz / 2)), t = pel ? Math.sqrt(Math.max(0, (q.sz / 2) ** 2 - e * e)) : q.sz / 2; lis(q.s - t + .02, z - c / 2, q.s + t - .02, z + c / 2, w - .014, R); }
      for (const [a, b, e, d] of q.zaslep || []) lis(x0 + a, q.d + b, x0 + e, q.d + d, w + .004, kol('#cfc6a4'));
    }
    if (q.parapet) this.pudlo(na, x0 - .07, x1 + .07, q.d - .09, q.d + .02, -gl, .08, q.parapet);
    if (q.podok) this.pudlo(na, x0 - .1, x1 + .1, q.d - (q.parapet ? .22 : .12), q.d - (q.parapet ? .09 : 0), -.02, .05, q.podok);
    if (q.nad) this.luk(na, q, K, q.nad, q.hn ?? .27);
    if (q.zeby) for (const k of [-1, 1]) for (let z = q.d - .15, i = 0; z < q.g - .1; z += .154, i++) { const a = q.s + k * q.sz / 2, t = i % 2 ? .25 : .125, g = Math.min(z + .154, q.g + .04); this.plat(na, [[Math.min(a, a + k * t), z], [Math.max(a, a + k * t), z], [Math.max(a, a + k * t), g], [Math.min(a, a + k * t), g]], .015, q.zeby); }
    if (q.skrzynka) { this.pudlo(na, x0 + .02, x1 - .02, q.d - .02, q.d + .15, .09, .29, DAB2); kwiaty(na, x0 + .08, x1 - .08, q.d + .15, .19, 16, ['#d8413c', '#e8705f', '#f0d9c8']); }
  }
  deski(na, q, x0, x1, w) {
    const top = s => q.g - (q.typ === 'luk' ? (q.strz ?? q.sz * .12) * (2 * (s - x0) / q.sz - 1) ** 2 : 0), zg = q.d + .55, od = (k, e) => ({m: q.kolor.m, c: q.kolor.c.map((v, i) => v * k * (1 + e * (i - 1)))});
    for (let i = Math.floor(x0 / .15); i * .15 < x1; i++) { const a = Math.max(x0, i * .15), c = Math.min(x1, (i + 1) * .15); if (c - a < .004) continue; const k = .92 + los() * .15, e = (los() - .5) * .05;
      for (const [z0, za, zb, f0, f1] of [[q.d, zg, zg, .8, 1], [zg, top(a), top(c), 1, .94]]) { const g = new T.BufferGeometry(), I = [0, 1, 2, 0, 2, 3], P = [[a, z0], [c, z0], [c, zb], [a, za]], O = [f0, f0, f1, f1]; g.setAttribute('position', new T.Float32BufferAttribute(I.flatMap(j => na(...P[j], w)), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(I.flatMap(j => P[j]), 2)); this.dodaj(g, od(k, e)); const C = this.w.get(q.kolor.m).at(-1).attributes.color; I.forEach((j, n) => { for (let u = 0; u < 3; u++) C.setComponent(n, u, C.getComponent(n, u) * O[j]); }); } }
  }
  luk(na, q, K, m, h) {
    const okr = q.typ === 'okr', r = q.sz / 2, W = .03, cz = okr ? (q.d + q.g) / 2 : q.g - r, zew = ([s, z]) => okr || q.typ === 'pelny' ? [q.s + (s - q.s) * (r + h) / r, cz + (z - cz) * (r + h) / r] : [q.s + (s - q.s) * (1 + .22 / q.sz), z + h];
    let G = okr ? [...K, K[0]] : K.slice(2), u = 0; if (!okr && G.length < 3) G = [0, 1, 2, 3, 4].map(i => [q.s + r - q.sz * i / 4, q.g]);
    for (let i = 1; i < G.length; i++) {
      const a = G[i - 1], b = G[i], A = zew(a), B = zew(b), l = Math.hypot(B[0] - A[0], B[1] - A[1]);
      this.czworo([na(...b, W), na(...a, W), na(...A, W), na(...B, W)], [[u + l, 0], [u, 0], [u, .27], [u + l, .27]], m); u += l;
      this.wielokat([na(...A, W), na(...B, W), na(...B, -.01), na(...A, -.01)], m); this.wielokat([na(...a, W), na(...b, W), na(...b, -.01), na(...a, -.01)], m);
    }
  }
  listwa(na, a, c, z, g, w, m) { this.pudlo(na, a, c, z, g, -.02, w, m); this.plat(na, [[a, z - .045], [c, z - .045], [c, z], [a, z]], .008, CIEN); }

  fryz(na, z, {od = 0, do: dk = na.l, przerwy = [], pas = PAS7, zab = pas === C6 ? null : PAS7, co = .25, hz = .085, wys = .05, hp = .155, tlo = CIEN} = {}) {
    const C = []; let a = od; for (const [p, k] of [...przerwy].sort((p, q) => p[0] - q[0])) { if (p > a) C.push([a, p]); a = k; } if (a < dk) C.push([a, dk]);
    for (const [p, k] of C) { this.pudlo(na, p, k, z + hz, z + hz + hp, -.02, wys + .02, zab ? pas : PAS6); this.plat(na, [[p, z - .02], [k, z - .02], [k, z + hz], [p, z + hz]], .008, tlo); const n = Math.max(1, Math.round((k - p) / co)); for (let i = 0; i < n; i++) { const s = p + (k - p) * (i + .5) / n; this.pudlo(na, s - co * .25, s + co * .25, z, z + hz, -.02, wys + .01, zab || (los() < .72 ? WAPNO : PAS6), 1); } }
  }

  polac(x0, x1, e, k, {m = DA, gr = .14, spod = PODB, czolo = CZOLO, wiatr = [1, 1], wk = WIATR, uv0 = 0} = {}) {
    const U = p => [p[0], uv0 + Math.hypot(p[1] - e[0], p[2] - e[1])], d = ([y, z]) => [y, z - gr]; this.wielokat([[x0, ...e], [x1, ...e], [x1, ...k], [x0, ...k]], m, U); this.wielokat([[x0, ...d(e)], [x1, ...d(e)], [x1, ...d(k)], [x0, ...d(k)]], spod, p => [p[1], p[0]]);
    if (czolo) this.wielokat([[x0, ...d(e)], [x1, ...d(e)], [x1, ...e], [x0, ...e]], czolo);
    wiatr.forEach((q, i) => { if (!q) return; const x = i ? x1 : x0, o = i ? .045 : -.045, a = .07, b = -gr - .07, X = x + o, Y = x - o * 2, P = (X, [y, z], dz) => [X, y, z + dz], w = (...L) => this.wielokat(L, wk); w(P(X, e, b), P(X, k, b), P(X, k, a), P(X, e, a)); w(P(X, e, a), P(X, k, a), P(Y, k, a), P(Y, e, a)); w(P(Y, e, a), P(Y, k, a), P(Y, k, -.02), P(Y, e, -.02)); w(P(X, e, b), P(X, k, b), P(x, k, b), P(x, e, b)); w(P(X, e, b), P(x, e, b), P(x, e, a), P(X, e, a)); });
  }
  rynna2(na, s0, s1, z, w, m, rury = [], zd = -.05, r = .065) { this.rura(na(s0, z, w), na(s1, z, w), r + .01, m, 8); for (const s of rury) this.lamana([na(s, z, w), na(s, z - .2, w), na(s, z - .2 - w * .75, .09), na(s, zd, .09)], r * .8, m, 7); }
}


const L7 = 13.9, S7 = 10.34, KAL = 5.2, ZK = 11.45, SP = .81, z7 = y => ZK - SP * Math.abs(y - KAL);
function dom(b) {
  const okno = (l, d, g, o = {}) => ({s: l + .55, sz: 1.1, d, g, typ: 'luk', strz: .1, nad: RA, zeby: ZEB, parapet: BIEL, podok: RA, ...o}), GD = [4.85, 6.4], PD = [1.67, 3.22], zOgrod = -1.7;
  const SE = b.uklad([0, 0], [L7, 0]), NW = b.uklad([L7, S7], [0, S7]), SW = b.uklad([0, S7], [0, 0]), NE = b.uklad([L7, 0], [L7, S7]);

  b.mur(SE, {m: C7, dol: -.3, gora: 7.1, otwory: [...[1.6, 3.8, 9, 11.2].map(l => okno(l, ...PD, {skrzynka: 1, szk: l === 9 ? 3 : 1})), ...[1.6, 3.8, 6.4, 9, 11.2].map(l => okno(l, ...GD, {szk: l === 3.8 ? 3 : l === 9 ? 2 : 1})), {s: 6.95, sz: 1.1, d: .7, g: 3.1, typ: 'luk', strz: .1, co: 'drzwi', kolor: dr('#a0683c'), rama: kol('#7a4c2a'), nasw: 2.72, gl: .2, nad: RA, zeby: ZEB, szyba: [[.44, .5, .66, 1.75]]}]});
  for (const [p, k] of [[0, 6.1], [7.8, L7]]) { b.mur(SE, {m: KA, dol: -.3, gora: .5, od: p, do: k, w: .045}); b.pudlo(SE, p, k, .49, .53, -.02, .055, FUGA); }
  for (let i = 0; i < 3; i++) b.pudlo(SE, 6.1 - i * .12, 7.8 + i * .12, -.2, .68 - i * .23, 0, .45 + i * .32, i === 1 ? RA : KA);
  b.fryz(SE, 3.72); b.pudlo(SE, 0, 13.7, -.1, .09, .05, .8, RA);
  { const N = 8, P = t => [5.3 + 2.5 * t, 3.3 + .36 * Math.sin(Math.PI * t)];
    for (let i = 0; i < N; i++) { const a = P(i / N), c = P((i + 1) / N); b.wielokat([SE(...a, .02), SE(...c, .02), SE(...c, .92), SE(...a, .92)], F(DYM, '#4a3226')); for (const w of [.05, .92]) b.rura(SE(...a, w), SE(...c, w), .022, ZELAZO, 5); }
    for (const l of [5.35, 7.75]) { b.lamana([SE(l, 3.3, .9), SE(l, 3.3, .03), SE(l, 2.75, .03)], .018, ZELAZO, 5); b.rura(SE(l, 2.8, .04), SE(l, 3.28, .7), .016, ZELAZO, 5); } }
  b.pudlo(SE, 7.99, 8.11, 2.02, 2.22, 0, .02, kol('#b08a3e')); b.kula(...SE(8.05, 2.1, .025), .028, kol('#e0bd6a'), 1); kinkiet(b, SE, 8.05, 3.1);
  donica(b, SE(11, 0, .75), 1.5, .5, 1); donica(b, SE(.75, 0, .75), 1.3, .5, 2); for (const l of [5.75, 8.2]) { const p = SE(l, 0, .55); b.walec(p[0], p[1], -.05, .17, .4, kol('#b5653f'), 10, .24); krzew(b, p[0], p[1], .62, .3, 26); }

  const wN = [1.6, 3.8, 9.1, 11.2].flatMap(l => [okno(l, ...PD, {szk: l === 3.8 ? 3 : 1}), okno(l, ...GD, {szk: l === 9.1 ? 2 : 1})]);
  b.mur(NW, {m: C7, dol: .4, gora: 7.1, do: 6.1, otwory: wN.filter(q => q.s < 6)}); b.mur(NW, {m: C7, dol: .4, gora: 7.1, od: 7.7, otwory: wN.filter(q => q.s > 7)});
  b.mur(NW, {m: C7, dol: zOgrod, gora: 7.1, od: 6.1, do: 7.7, otwory: [{s: 6.865, sz: 1, d: -.32, g: 2, typ: 'luk', strz: .1, co: 'drzwi', kolor: dr('#94593a'), rama: kol('#6b4029'), nasw: 1.68, gl: .28, nad: RA, szyba: [[.42, .75, .6, 1.8]]}, {s: 6.875, sz: .97, d: 3.14, g: 4.75, typ: 'luk', strz: .09, nad: RA, zeby: ZEB, parapet: BIEL, podok: RA}, {s: 6.9, sz: .58, d: 5.8, g: 6.38, typ: 'okr', nad: RA, hn: .2, r: .05}]});
  for (const [p, k, W] of [[0, 6.1, [2.2, 4.25]], [7.7, L7, [9.55, 11.75]]]) { b.mur(NW, {m: KA, dol: zOgrod, gora: .55, od: p, do: k, w: .05, otwory: W.map(s => ({s, sz: .7, d: -.45, g: .02, typ: 'luk', strz: .12, nad: RA, hn: .24, r: .05, gl: .2, oscieze: C7, zeby: ZEB}))}); b.pudlo(NW, p, k, .53, .58, -.02, .06, FUGA); }
  b.fryz(NW, 3.72, {przerwy: [[6.1, 7.65]]}); for (const [r, z] of [[1.6, -.48], [1.2, -.4], [.82, -.32]]) { const p = NW(6.865, 0, 0); b.walec(p[0], p[1], z - .9, r, .9, RA, 28); }
  b.bryla(.1, 12.6, S7 + .02, S7 + 1.35, -1.7, -.565, KLOP); b.bryla(.1, 12.6, S7 + 1.12, S7 + 1.38, -1.7, -.55, KRAW); b.bryla(.08, .34, S7 + .02, S7 + 1.38, -1.7, -.55, KRAW);

  b.mur(SW, {m: C7, dol: zOgrod, gora: [[0, z7(S7) - .14], [S7 - KAL, ZK - .14], [S7, z7(0) - .14]], otwory: [4.44, 5.86].flatMap(s => [{s, sz: .82, d: 7.97, g: 9.25, typ: 'pelny', nad: RA, hn: .25, podok: RA, r: .07, szk: s < 5 ? 3 : 1}, {s, sz: .82, d: 4.03, g: 6.15, co: 'drzwi', kolor: kol('#6d4a30'), rama: kol('#6d4a30'), gl: .12, nad: RA, hn: .27, szyba: [[.13, .25, .69, 1.98]]}])});
  b.mur(SW, {m: KA, dol: zOgrod, gora: .5, w: .045}); b.pudlo(SW, 0, S7, .49, .53, -.02, .055, FUGA); b.fryz(SW, 3.72, {przerwy: [[2.25, 8.1]]});
  b.mur(NE, {m: C7, dol: 4.5, gora: [[0, z7(0) - .14], [KAL, ZK - .14], [S7, z7(S7) - .14]], otwory: [KAL - 2.15, KAL + 2.15].map(s => ({s, sz: .58, d: 7.99, g: 8.57, typ: 'okr', nad: RA, hn: .2, r: .05}))});
  for (const [na, sr, zz, dl] of [[SW, S7 - KAL, 9.62, 2.05], [NE, KAL, 8.86, 2.9]]) { b.listwa(na, .05, S7 - .05, 6.98, 7.13, .05, PAS7); b.listwa(na, sr - dl, sr + dl, zz, zz + .1, .035, PAS7); for (const k of [-1, 1]) for (let i = 0; i < 10; i++) { const z = 7.3 + i * .4, d = (ZK - z) / SP - .45, a = sr + k * d; if (d < .3) break; b.pudlo(na, Math.min(a, a - k * .32), Math.max(a, a - k * .32), z, z + .08, -.02, .035, PAS7); } }
  for (const [x, o] of [[0, -.42], [L7, .42]]) for (const d of [5.0, 2.6]) for (const k of [-1, 1]) b.bryla(Math.min(x, x + o), Math.max(x, x + o), KAL + k * d - .09, KAL + k * d + .09, ZK - SP * d - .36, ZK - SP * d - .15, kol('#3d2b24'));
  for (const na of [SE, NW, SW]) for (const [s, k] of [[0, 1], [na.l, -1]]) { if (na === SE && s || na === NW && !s) continue; for (let z = .6, i = 0; z < 6.9; z += .154, i++) if (Math.abs(z - 3.8) > .22) { const t = s + k * (i % 2 ? .38 : .25); b.plat(na, [[Math.min(s, t), z], [Math.max(s, t), z], [Math.max(s, t), z + .154], [Math.min(s, t), z + .154]], .015, ZEB); } }

  const o = .58, u0 = -.5, u1 = L7 + .42; b.polac(u0, u1, [-o, z7(-o)], [KAL, ZK]); b.polac(u0, u1, [S7 + o, z7(S7 + o)], [KAL, ZK], {}); b.rura([u0 - .03, KAL, ZK + .02], [u1 + .03, KAL, ZK + .02], .13, WIATR, 8);
  b.rynna2(SE, -.45, L7 + .35, z7(-o) - .1, .66, kol('#5e6163'), [.2], .1); b.rynna2(NW, 1.0, L7 + .45, z7(-o) - .1, .66, OCYNK, [13.65], -.6); b.lamana([NW(1.15, 6.5, .66), NW(1.15, 6.2, .6), NW(1.32, 5.6, .1), NW(1.32, 5.0, .1)], .05, OCYNK);
  for (const [s, d] of [[.9, 1.1], [9, .7], [12.75, 1.6]]) { b.klocek(s, KAL, 10.9, d, .62, 1.32, kol('#d3c8b4')); b.klocek(s, KAL, 12.22, d + .22, .84, .09, kol('#7b7770')); b.klocek(s, KAL, 11.02, d + .1, .74, .28, WIATR); }

  b.bryla(12.7, 14.1, S7 - .05, 11.24, 1.7, 5.9, C7); b.bryla(12.75, 14.05, S7 - .05, 11.16, 5.9, 6.25, C7); b.bryla(12.66, 14.14, S7 - .05, 11.29, 5.84, 5.94, RA); b.bryla(12.85, 13.95, S7 - .05, 11.1, 6.25, 6.6, C7);
  b.bryla(12.97, 13.83, 10.3, 11.06, 6.6, 10.12, F(CEGLA7, '#e8d8d0')); b.bryla(12.9, 13.9, 10.23, 11.13, 9.86, 9.98, F(CEGLA7, '#b9a79f')); b.bryla(12.9, 13.9, 10.23, 11.13, 10.12, 10.3, kol('#4a4442')); for (const x of [13.1, 13.7]) for (const y of [10.42, 10.94]) b.rura([x, y, 10.28], [x, y, 10.66], .015, ZELAZO, 4); b.klocek(13.4, 10.68, 10.66, .85, .75, .03, ZELAZO);
  balkon(b, SW); brama(b); piec(b);

  pnacze(b, SE, [[[5.3, 0], [5.2, 1.6], [5.15, 3.3], [5.5, 4.0], [6.6, 4.3], [7.7, 4.15], [8.6, 4.3]], [[5.05, 0], [5.3, 1.3], [5.1, 2.6], [5.2, 3.8]], [[5.2, 3.3], [5.35, 4.4], [5.55, 5.3], [5.45, 6]]], {n: 170, sz: .36, om: [[3.6, 5.0, 1.4, 3.5], [5.95, 7.65, 0, 3.7], [6.2, 7.7, 4.66, 7], [3.6, 5, 4.66, 6.8]], kw: ['#f3b7ae', '#e98d8c'], ile: .3});
  pnacze(b, SW, [[[9.5, -.6], [9.45, 1.8], [9.65, 3.6], [9.3, 5.2], [9.45, 6.9]], [[9.15, -.6], [8.85, 1.6], [8.6, 3.2], [8.75, 4.6], [8.4, 5.8]], [[9.9, -.6], [9.95, 1.8], [9.85, 3.4], [10, 4.6]], [[9.6, 3.6], [8.9, 5.3], [8.75, 6.5], [8.0, 7.0]], [[9.4, 5.6], [9.85, 6.3]]], {n: 310, sz: .46, om: [[2, 8.12, 3.7, 5.2]], kol: LIS_W});
  pnacze(b, NW, [[[8.3, -.6], [8.35, 2], [8.2, 4.4], [8.3, 6.6]], [[8.65, -.6], [8.6, 1.6], [8.6, 3.7], [9.7, 4.15], [11, 3.95], [12.3, 4.25], [13.2, 4.0]], [[8, -.6], [8.0, 1.2], [8.05, 2.8]], [[9.9, 4.1], [10.65, 4.9], [10.75, 6.0]], [[8.5, 4.3], [8.7, 5.4]]], {n: 300, sz: .4, om: [[8.98, 12.42, 1.4, 3.5], [8.98, 10.32, 4.62, 6.75], [11.05, 12.45, 4.62, 6.75], [5.95, 7.72, -1, 7]], kol: LIS_W});
}
const LIS_Z = ['#4f7a35', '#5f8c3c', '#6f9a45', '#476e33'], LIS_W = ['#4f7a35', '#5f8c3c', '#74994a', '#476e33', '#8a8f3e', '#a8653c', '#b98a45'];
const LAMPY = [];
function kinkiet(b, na, s, z) {
  b.pudlo(na, s - .05, s + .05, z - .22, z + .2, 0, .03, ZELAZO); b.lamana([na(s, z + .14, .02), na(s, z + .26, .12), na(s, z + .22, .24)], .016, ZELAZO, 5); const p = na(s, z, .24); LAMPY.push(p);
  b.walec(p[0], p[1], z - .16, .07, .28, LAMPA, 6, .105); b.walec(p[0], p[1], z - .19, .085, .035, ZELAZO, 6); b.walec(p[0], p[1], z + .12, .15, .11, ZELAZO, 6, .025); for (let i = 0; i < 3; i++) { const a = i * 2.094, c = Math.cos(a), q = Math.sin(a); b.rura([p[0] + c * .075, p[1] + q * .075, z - .16], [p[0] + c * .11, p[1] + q * .11, z + .12], .01, ZELAZO, 3); }
}
function kwiaty(na, s0, s1, z, w, n, kw) { const N = [na.n[0] * .6, na.n[1] * .6, .8]; for (let i = 0; i < n; i++) { const t = (i + los()) / n, zw = los() < .35, k = i % 2; ZI.kepka(na(s0 + (s1 - s0) * t, z + (zw ? -.08 : .05 + los() * .12) + k * .04, w + (zw ? .13 : (los() - .5) * .14)), .13 + los() * .05, N, k ? 2 : 0, odcien(k ? kw[i % kw.length] : LIS_Z[i % 4]), .7); } }
function donica(b, p, dl, sz, wz) {
  b.klocek(p[0], p[1], -.05, dl, sz, .45, KAMDON); b.klocek(p[0], p[1], .38, dl + .08, sz + .08, .08, KAMDON); b.klocek(p[0], p[1], .45, dl - .1, sz - .1, .03, kol('#4b3a2c'));
  const K = [['#d8413c', '#f0d9c8'], ['#e6a0b4', '#f4e6d2']][wz - 1]; for (let i = 0; i < 24; i++) { const t = (i + .5) / 24; ZI.kepka([p[0] + (t - .5) * (dl - .1), p[1] + (los() - .5) * (sz - .05), .55 + los() * .2], .15 + los() * .06, [0, -.5, .85], i % 2 ? 2 : 0, odcien(i % 2 ? K[i % 4 >> 1] : LIS_Z[i % 4]), .7); }
}
function krzew(b, x, y, z, r, n, k = LIS_Z, t = 0) { b.kula(x, y, z, r * .8, kol('#3c5a2c'), 1, 0); for (let i = 0; i < n; i++) { const c = 1 - 1.75 * (i + .5) / n, a = i * 2.4, q = Math.sqrt(1 - c * c), v = [Math.cos(a) * q, Math.sin(a) * q, c]; ZI.kepka([x + v[0] * r * .9, y + v[1] * r * .9, z + v[2] * r * .9], r * .5, v, t, odcien(k[i % k.length]), .35); } }

function pnacze(b, na, P, {n = 150, sz = .4, om = [], kol: KL = LIS_Z, kw, ile = 0, w0 = .09}) {
  const br = kol('#5b4330'), O = []; let L = 0;
  P.forEach((q, j) => { for (let i = 1; i < q.length; i++) { const [a, c] = [q[i - 1], q[i]], l = Math.hypot(c[0] - a[0], c[1] - a[1]); O.push([a, c, l]); L += l; b.rura(na(...a, .06), na(...c, .06), j ? .014 : .024 - i * .002, br, 4); } });
  const zz = P.flat().map(p => p[1]), z0 = Math.min(...zz), zr = Math.max(...zz) - z0;
  for (const [a, c, l] of O) for (let i = 0, m = Math.round(n * l / L); i < m; i++) {
    const t = (i + los()) / m, hz = (a[1] + (c[1] - a[1]) * t - z0) / zr, szp = sz * (1.45 - .85 * hz) * (.75 + .35 * Math.sin(a[0] * 5 + hz * 13)), r = (los() + los() + los() - 1.5) / 1.5 * szp * (los() < .22 ? 1.9 : 1), dx = (c[1] - a[1]) / l, dz = -(c[0] - a[0]) / l, s = a[0] + (c[0] - a[0]) * t + dx * r, z = a[1] + (c[1] - a[1]) * t + dz * r, br2 = Math.min(1.3, Math.abs(r) / szp), R = (.23 + los() * .08) * (1 - .4 * br2); if (om.some(q => s > q[0] - R * .55 && s < q[1] + R * .55 && z > q[2] - R * .55 && z < q[3] + R * .55)) continue;
    const f = kw && los() < ile, gr = w0 + los() * .13 * (1.3 - br2); ZI.kepka(na(s, z, gr + (f ? .07 : 0)), f ? R * .65 : R, [na.n[0] * .85, na.n[1] * .85, .5], f ? 2 : 0, odcien(f ? kw[i % kw.length] : KL === LIS_W && Math.sin(s * 2.1 + z * 1.3) + Math.sin(z * 2.3 - s) > .95 + los() * .7 ? LIS_W[4 + i % 3] : LIS_Z[los() * 4 | 0], .16), .3);
  }
}

function glicynia(b, a, c, n, grona) { const br = kol('#5b4330'), d = c.map((v, i) => v - a[i]), l = Math.hypot(...d), pion = Math.abs(d[2]) > l * .7; b.rura(a.map((v, i) => v + (i < 2 ? .1 : 0)), c.map((v, i) => v + (i < 2 ? .1 : 0)), .022, br, 4);
  for (let i = 0; i < n; i++) { const t = (i + los()) / n, k = i * 2.4, r = .1 + los() * (pion ? .16 : .2), p = [0, 1, 2].map(j => a[j] + d[j] * t); const o = pion ? [Math.cos(k), Math.sin(k), .25] : [Math.cos(k) * .7, 0, Math.sin(k) * .8]; ZI.kepka(p.map((v, j) => v + o[j] * r), .17 + los() * .08, [o[0] * .7, o[1] * .7, .7], 0, odcien(LIS_Z[i % 4]), .4); }
  for (let i = 0; i < grona; i++) { const t = (i + .3 + los() * .4) / grona, k = los() * 3.14, p = [0, 1, 2].map(j => a[j] + d[j] * t), h = .17 + los() * .08; p[2] -= h * .9; p[0] += (los() - .5) * .3; for (const g of [0, 1.57]) ZI.karta(p, [Math.cos(k + g) * .1, Math.sin(k + g) * .1, 0], [0, 0, -h], 3, odcien(['#a88fd0', '#bda6de', '#9279c2'][i % 3]), [.3, .3, .9]); } }
function balkon(b, SW) {
  const O = [[2.32, 0], [2.32, 2.1], [3.32, 2.1], [3.51, 2.44], [3.76, 2.73], [4.07, 2.97], [4.41, 3.15], [4.78, 3.26], [5.17, 3.3], [5.55, 3.26], [5.93, 3.15], [6.27, 2.97], [6.57, 2.73], [6.83, 2.44], [7.02, 2.1], [8.02, 2.1], [8.02, 0]], N = O.length - 1, CI = kol('#3f4345');
  b.plyta(O.map(([l, d]) => SW(l, 0, d).slice(0, 2)), 3.9, 4.0, kol('#6f716c'), kol('#3e4141')); for (let i = 1; i <= N; i++) b.belka(SW(O[i - 1][0], 3.88, O[i - 1][1]), SW(O[i][0], 3.88, O[i][1]), .06, STAL, .06), b.czworo([SW(O[i - 1][0], 3.75, O[i - 1][1] + .03), SW(O[i][0], 3.75, O[i][1] + .03), SW(O[i][0], 4.01, O[i][1] + .03), SW(O[i - 1][0], 4.01, O[i - 1][1] + .03)], [[0, 0], [1, 0], [1, 1], [0, 1]], kol('#62686a'));
  for (const l of [2.32, 8.02]) b.pudlo(SW, l - .03, l + .03, 3.75, 4.01, 0, 2.12, kol('#62686a'));
  for (const l of [2.5, 4, 5.8, 7.4, 7.85]) b.pudlo(SW, l - .06, l + .06, 3.68, 3.9, 0, l > 3.4 && l < 7 ? 2.7 : 2.0, CI); b.pudlo(SW, 2.4, 7.95, 3.62, 3.78, 2.2, 2.36, CI);
  for (const l of [3.95, 7.55]) { const w = 2.28, q = (r, z0, z1, m) => b.pudlo(SW, l - r, l + r, z0, z1, w - r, w + r, m); q(.225, -1.7, 2.62, C7); q(.26, 2.62, 2.72, RA); q(.3, 2.72, 2.82, RA); q(.25, 2.82, 2.92, RA); q(.1, 2.92, 3.66, STAL); }

  const pr = [[0, .02], [.14, .03], [.32, .05], [.55, .1], [.75, .05], [.87, .01], [1, 0]], nrm = i => { if (!i) return [-1, 0]; if (i === N) return [1, 0]; const a = O[i - 1], c = O[i + 1], l = Math.hypot(c[0] - a[0], c[1] - a[1]); return [-(c[1] - a[1]) / l, (c[0] - a[0]) / l]; }, pk = (i, z, w) => { const n = nrm(i); return SW(O[i][0] + n[0] * (w - .06), 4.02 + z, O[i][1] + n[1] * (w - .06)); };
  let u = 0; for (let i = 1; i <= N; i++) { const l = Math.hypot(O[i][0] - O[i - 1][0], O[i][1] - O[i - 1][1]); for (let j = 1; j < pr.length; j++) { const [z0, w0] = pr[j - 1], [z1, w1] = pr[j]; b.czworo([pk(i - 1, z0, w0), pk(i, z0, w0), pk(i, z1, w1), pk(i - 1, z1, w1)], [[u, z0], [u + l, z0], [u + l, z1], [u, z1]], F(KRATA, '#6e7271')); } b.rura(pk(i - 1, 1.02, 0), pk(i, 1.02, 0), .035, GRAFIT, 6); b.rura(pk(i - 1, .05, .02), pk(i, .05, .02), .02, GRAFIT, 5); u += l; }
  for (const i of [0, 1, 2, 5, 8, 11, 14, 15, 16]) { const p = pk(i, 0, 0); b.walec(p[0], p[1], 4, .04, 1.05, GRAFIT, 8); b.walec(p[0], p[1], 5.05, .06, .05, GRAFIT, 8); b.kula(p[0], p[1], 5.19, .07, GRAFIT, 1.5, 0); }
  for (const [i, j] of [[1, 2], [14, 15]]) for (const t of [.3, .7]) { const a = pk(i, .6, .1), c = pk(j, .6, .1), g = new T.TorusGeometry(.11, .025, 5, 12); g.rotateY(Math.PI / 2); g.translate(...a.map((v, k) => v + (c[k] - v) * t)); b.dodaj(g, kol('#7d817f')); }

  for (let i = 0; i < 5; i++) { const a = 2.9 + i * 1.06, c = a + 1.03; b.wielokat([SW(a, 6.88, .02), SW(c, 6.88, .02), SW(c, 6.62, 1), SW(a, 6.62, 1)], kol('#5f594f')); } b.rura(SW(2.9, 6.62, 1), SW(8.2, 6.62, 1), .02, STAL, 5); b.rura(SW(2.9, 6.88, .03), SW(8.2, 6.88, .03), .025, ZELAZO, 5);
  for (let i = 0; i < 6; i++) { const l = 2.92 + i * 1.052; b.rura(SW(l, 6.86, .03), SW(l, 6.6, .98), .018, ZELAZO, 4); b.lamana([SW(l, 6.4, .02), SW(l, 6.5, .3), SW(l, 6.68, .62)], .016, ZELAZO, 4); } kinkiet(b, SW, 5.15, 6.2);
  for (const i of [4, 5, 6, 7, 8, 9, 10, 11]) { const a = pk(i - 1, .72, .17), c = pk(i, .72, .17), l = Math.hypot(c[0] - a[0], c[1] - a[1]), n = [(c[1] - a[1]) / l, -(c[0] - a[0]) / l], na = Object.assign((s, z, w = 0) => [a[0] + (c[0] - a[0]) * s / l + n[0] * w, a[1] + (c[1] - a[1]) * s / l + n[1] * w, z], {n}); b.belka([a[0], a[1], 4.76], [c[0], c[1], 4.76], .16, DAB2, .15); kwiaty(na, 0, l, 4.86, 0, 9, ['#d8413c', '#ec7a68', '#f6e6da']); }

  const zp = Math.max(...[2.5, 5.2, 7.9].flatMap(l => [.3, 1.6, 2.5].map(d => grunt(...SW(l, 0, d).slice(0, 2))))) + .11, pl = (a, c, d0, d1, z, m) => { const p = SW(a, 0, d0), q = SW(c, 0, d1); b.bryla(q[0], p[0], q[1], p[1], -1.7, z, m); };
  pl(2.02, 8.32, .03, 2.62, zp, KLOP); pl(1.9, 8.44, 2.62, 2.8, zp + .015, KRAW); pl(1.9, 2.02, .03, 2.62, zp + .015, KRAW); pl(8.32, 8.44, .03, 2.62, zp + .015, KRAW);
  for (const w of [.42, .58, .74]) b.pudlo(SW, 5.75, 7.25, zp + .43, zp + .48, w, w + .13, DAB); for (const z of [.66, .83]) b.pudlo(SW, 5.75, 7.25, zp + z, zp + z + .12, .34, .38, DAB); for (const l of [5.85, 7.07]) { b.pudlo(SW, l, l + .08, zp, zp + .96, .3, .345, GRAFIT); b.pudlo(SW, l, l + .08, zp, zp + .43, .76, .84, GRAFIT); }
  for (const w of [.16, .44]) b.pudlo(SW, 4.18, 5.58, zp, zp + .09, w - .04, w + .04, DAB2);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 8 - j % 2; i++) { const p = SW(4.3 + i * .165 + (j % 2) * .08, zp + .17 + j * .142, .3), k = kol(['#c9a878', '#b8946a', '#d6b98c'][(i * 3 + j) % 3]), g = new T.CylinderGeometry(.08, .08, .46, 6, 1, true), c = new T.CircleGeometry(.08, 6); g.rotateZ(Math.PI / 2); g.translate(...p); b.dodaj(g, kol('#7b5c40')); c.rotateY(-Math.PI / 2); c.translate(p[0] - .23, p[1], p[2]); b.dodaj(c, k); }
}


const BR = {y: 8.95, gr: .38, p0: .95, p1: 2.0, p2: 3.98, b0: 4.25, b1: 5.95, by0: 8.59, by1: 10.79, g: -1.7, zm: 2.7};
function brama(b) {
  const {y, gr, p0, p1, p2, b0, b1, by0, by1, g, zm} = BR, dach = F(DACHOWKA), yA = y - gr / 2, yB = y + gr / 2, DK = {m: dach, gr: .05, wiatr: [0, 0], czolo: kol('#7b5a40')};
  for (const odw of [0, 1]) {
    const na = odw ? b.uklad([-b0, yA], [0, yA]) : b.uklad([0, yB], [-b0, yB]), X = s => odw ? b0 - s : s, luk = (a, c, zg, h) => ({s: X((a + c) / 2), sz: c - a, d: g + .01, g: zg, typ: 'luk', strz: h, co: 'otwarte', gl: gr / 2, nad: RA, hn: .25});

    const pol = Array.from({length: 9}, (_, i) => { const q = i / 8; return [X(p0 + (.02 - p0) * q), 2.3 - .32 * q * q]; }), K = [[X(.02), g + .01], [X(p0), g + .01]]; if (odw) K.reverse(); K.push(...(odw ? pol.reverse() : pol));
    b.mur(na, {m: C7, dol: g, gora: zm, otwory: [{...luk(.02, p0, 2.3, .32), K}, luk(p1, p2, 2.12, .34), {s: X((p0 + p1) / 2), sz: .5, d: -.25, g: 1.85, co: 'mur', gl: .1, wyp: WNEKA}]}); b.pudlo(na, 0, b0, 2.5, 2.62, -.02, .05, C7);
  }
  b.bryla(-.32, 0, yA, yB, 1.6, 2.0, C7); b.bryla(-.18, 0, yA, yB, 1.35, 1.6, C7);
  for (const e of [yA - .14, yB + .14]) b.polac(-b0, 0, [e, zm - .06], [y, zm + .3], DK); b.rura([-b0, y, zm + .3], [0, y, zm + .3], .08, kol('#8a5c40'), 6);

  const cy = 9.43, zn = 2.05, zs = 2.65, zk = 3.36, ok = .16, sn = (zk - zn) / (by1 - cy), ss = (zk - zs) / (cy - by0), N = b.uklad([-b0, by1], [-b1, by1]), W = b.uklad([-b1, by1], [-b1, by0]), S = b.uklad([-b1, by0], [-b0, by0]), E = b.uklad([-b0, by0], [-b0, by1]);
  b.mur(N, {m: C7, dol: g, gora: zn}); b.mur(W, {m: C7, dol: g, gora: [[0, zn], [by1 - cy, zk], [W.l, zs]]}); b.mur(S, {m: C7, dol: g, gora: zs, otwory: [{s: .85, sz: 1.2, d: -.25, g: 1.85, co: 'mur', gl: .1, wyp: WNEKA}]}); b.pudlo(S, 0, S.l, 2.44, 2.54, -.02, .05, C7); b.mur(E, {m: C7, dol: g, gora: [[0, zs], [cy - by0, zk], [E.l, zn]], otwory: [{s: 1.57, sz: .9, d: -.62, g: 1.48, co: 'wrota', jedno: 1, kolor: ZIEL, nad: RA, hn: .24}]});
  b.listwa(E, .56, E.l, 1.76, 1.84, .035, PAS7);
  { const a = .7, c = 1.3, d = 1.9, h = 2.42, tl = kol('#5f5a52'), re = kol('#7d776b'); b.pudlo(E, a, c, d, h, -.02, .035, tl); for (const [p, q, u, v] of [[a, c, d, d + .05], [a, c, h - .05, h], [a, a + .05, d, h], [c - .05, c, d, h]]) b.pudlo(E, p, q, u, v, 0, .06, re); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) b.kula(...E(a + .13 + j * .127, d + .13 + i * .13, .035), .045, re, .8, 0); }
  b.listwa(W, 0, W.l, 1.96, 2.05, .035, PAS7); b.pudlo(W, 0, W.l, -1.7, -.9, -.02, .04, C7);
  b.polac(-b1 - .07, -b0 + .07, [by1 + ok, zn - sn * ok + .06], [cy, zk + .06], DK); b.polac(-b1 - .07, -b0 + .07, [by0 - ok, zs - ss * ok + .06], [cy, zk + .06], DK); b.rura([-b1 - .08, cy, zk + .07], [-b0 + .08, cy, zk + .07], .08, kol('#8a5c40'), 6);
  { const P = b.uklad([-b0, yA], [0, yA]), X = s => b0 - s, hs = [p1 + .04, p2 - .04];
    for (const h of hs) { const zf = Math.max(grunt(-h, yA - .5), grunt(-h, yA - .05)) + .08; for (let i = 0; i < 7; i++) { const t = i * .138; b.bryla(-h - .015, -h + .015, yA - .93 + t, yA - .84 + t, zf, zf + 1.05 + .28 * Math.sin((i + 1.5) / 8 * Math.PI / 2 + .1), DAB); } for (const z of [.2, .85]) b.bryla(-h + .015, -h + .05, yA - .94, yA, zf + z, zf + z + .09, DAB2); }
    kinkiet(b, P, X(p0 + .1 + (p1 - p0) / 2), 2.02);
    pnacze(b, P, [[[X(p2), -.9], [X(p2) + .02, 1.2], [X(p2) + .2, 2.35], [X(3), 2.72], [X(p1), 2.5], [X(p0), 2.55]]], {n: 130, sz: .3, om: [[X(p2 - .22), X(p1 + .1), -2, 2.12]], kw: ['#f6c3bd', '#ea9a9c', '#fbe6dc'], ile: .36}); }
  b.rynna2(N, -.02, 2.1, zn - sn * ok - .02, ok + .05, OCYNK, [1.9], -1, .055);
}

function piec(b) {
  const zg = -1.7, c = {m: CEGLA6, c: [1.16, 1.22, 1.2]}, ck = {m: CEGLA6, c: [.94, .88, .85]}, okr = {m: RAB, c: [1.18, 1.22, 1.15]}, x0 = 12.45, x1 = 13.58, yf = 12.2;
  b.bryla(12.62, 14.12, S7 - .05, 11.36, zg, 1.74, F(CEGLA7, '#d8cac6')); b.bryla(12.58, 14.14, S7 - .05, 11.4, 1.74, 1.8, RA);
  const G = b.uklad([x1, yf], [x0, yf]), l = x1 - x0; b.mur(G, {m: c, dol: zg, gora: 1.1, otwory: [{s: l / 2, sz: .62, d: -.72, g: -.16, typ: 'pelny', co: 'mur', wyp: ck, gl: .4, nad: RA, hn: .14}, {s: l / 2, sz: .78, d: .1, g: .86, typ: 'pelny', co: 'plyta', wyp: ZELAZO, gl: .5, nad: RA, hn: .17}]});
  for (const [p, k] of [[[x0, yf], [x0, 11.3]], [[x1, 11.3], [x1, yf]]]) b.mur(b.uklad(p, k), {m: c, dol: zg, gora: 1.1}); b.bryla(x0 - .09, x1 + .05, 11.3, yf + .1, -.03, .08, RA); for (const z of [.34, .52]) b.rura([x0 + .2, yf - .2, z], [x1 - .2, yf - .2, z], .012, kol('#77746c'), 4);
  for (let i = 0; i < 7; i++) b.bryla(x0 - .04 + i * .034, x1 + .04 - i * .068, 11.3, yf + .05 - i * .1, 1.1 + i * .1, 1.185 + i * .1, i % 2 ? c : okr), b.bryla(x0 - .02 + i * .034, x1 + .02 - i * .068, 11.3, yf + .03 - i * .1, 1.185 + i * .1, 1.2 + i * .1, CIEN);
  const w0 = 13.59, w1 = 14.4, wy = 11.92, W = b.uklad([w1, wy], [w0, wy]); b.bryla(w0, w1, 10.9, wy, zg, 1.52, c); b.bryla(w0, w1 + .05, 10.9, wy + .05, 1.52, 1.59, RA);
  { const A = [[w1, 10.9, 1.59], [w1, wy, 1.59], [w0, wy, 1.59]], B = [[w1 - .07, 10.9, 2.36], [w1 - .07, 11.32, 2.36], [w0, 11.32, 2.36]], u = p => [p[0], p[2]]; b.wielokat([A[1], A[2], B[2], B[1]], c, u); b.wielokat([A[0], A[1], B[1], B[0]], c, p => [p[1], p[2]]); b.wielokat([A[2], [w0, 10.9, 1.59], [w0, 10.9, 2.36], B[2]], c, p => [p[1], p[2]]); b.bryla(w0, w1 - .05, 10.9, 11.36, 2.36, 2.42, RA); }
  b.pudlo(W, .09, .71, .26, .98, 0, .015, kol('#4a4742')); for (const s of [.11, .41]) b.pudlo(W, s, s + .28, .28, .96, 0, .045, ZELAZO); for (const s of [.36, .44]) b.pudlo(W, s - .012, s + .012, .5, .74, .045, .07, kol('#6b6a66')); b.pudlo(W, .04, .77, .98, 1.1, 0, .02, RA);
  b.kula(...W(.4, 1.25, .02), .12, kol('#c9c3b2'), 1); for (const k of [-1, 1]) { b.kula(...W(.4 + k * .13, 1.2, .015), .075, kol('#c9c3b2'), .9, 0); b.kula(...W(.4 + k * .24, 1.16, .01), .045, kol('#c9c3b2'), .8, 0); }
  b.bryla(14.4, 16.4, 10.95, 11.85, zg, -.05, c); b.bryla(14.4, 15.75, 10.95, 11.9, -.05, .02, kol('#55595a')); b.bryla(15.75, 16.45, 10.95, 11.92, -.05, .03, RA); const A = b.uklad([16.4, 11.85], [14.4, 11.85]); for (const [s, h] of [[.38, .5], [.92, .42], [1.35, .34], [1.72, .42]]) { b.pudlo(A, s - .15, s + .15, -.68, -.62 + h, 0, .02, kol('#3d3b37')); b.pudlo(A, s - .12, s + .12, -.65, -.65 + h, 0, .035, ZELAZO); }
}


const K6 = 5.1, Z6 = 7.65, S6 = .444, z6 = y => Z6 - S6 * Math.abs(y - K6), E6 = 50.95, YN = 10.94, yB = -.71, yC = -2.58, zc = y => 4.5 + .3 * (y + 3.33);
function szosty(b) {
  const sr = (a, c, d, g, o = {}) => ({s: (a + c) / 2, sz: c - a, d, g, ...o}), br = o => ({rama: BRAZ, r: .06, nad: RA6, podok: RA6, hn: .26, ...o}), stry = (a, c, d, g) => br(sr(a, c, d, g, {nad: 0, podok: 0, r: .045, gl: .18})), os = (q, x0) => q.map(o => ({...o, s: o.s - x0})), dk = z => z - .15;
  const szare = ZIEL, szareP = DAB, zaw = kol('#2d2823'), rdza = zaw;

  const A = b.uklad([L7, 0], [25.5, 0]), wr = (a, c, k) => sr(a, c, -.02, 2.85, {typ: 'luk', strz: .27, co: 'wrota', kolor: dr(k), deski: 1, nad: RA6, gl: .22, zawias: zaw});
  b.mur(A, {m: C6, dol: -.4, gora: dk(z6(0)), otwory: os([wr(14.4, 17.3, '#c08a55'), wr(17.8, 20.5, '#bb8650'), wr(21.1, 23.8, '#c08a55'), br(sr(24.3, 24.8, 1.85, 2.6)), stry(15.6, 16, 4, 4.6), br(sr(18.7, 19.6, 3.36, 4.75, {typ: 'luk', strz: .1, szpros: [0, 6], grs: .05})), stry(22.1, 22.5, 4, 4.6)], L7)});
  b.fryz(A, 3.0, {pas: C6, co: .24});

  const B = b.uklad([25.5, yB], [37.5, yB]), P = s => s - 25.5; b.mur(b.uklad([25.5, 0], [25.5, yB]), {m: C6, dol: -.4, gora: [[0, dk(z6(0))], [.71, dk(z6(yB))]]});
  b.mur(B, {m: C6, dol: -.4, gora: dk(z6(yB)), otwory: os([sr(25.85, 26.9, .08, 1.9, {typ: 'luk', strz: .13, co: 'wrota', jedno: 1, kolor: szare, nad: RA6}), br(sr(25.7, 26.75, 3.27, 4.02, {typ: 'luk', strz: .1, podok: 0, parapet: RA6, skrzynka: 1})), sr(27.1, 27.7, 2.1, 2.55, {typ: 'luk', strz: .08, co: 'mur', gl: .07, nad: RA6}), br(sr(28.25, 29.35, .6, 1.9)), br(sr(28.3, 29.2, 2.9, 4.1, {typ: 'luk', strz: .1})), sr(27.1, 27.6, -.1, .3, {typ: 'luk', strz: .12, co: 'plyta', wyp: F(SZKLO, '#4c5054'), nad: RA6, hn: .14}), sr(31.05, 33.8, -.05, 2.5, {co: 'wrota', kolor: DAB, deski: 1, gl: .3, zawias: zaw}), stry(30.9, 31.35, 3.8, 4.45), br(sr(33.3, 34.2, 3.27, 4.4, {typ: 'luk', strz: .1, podok: 0, parapet: RA6})), stry(35.45, 35.85, 3.8, 4.4), sr(34.9, 37.4, -.02, 2.6, {co: 'wrota', poz: 1, kolor: szareP, gl: .12, zawias: rdza})], 25.5)});
  b.fryz(B, 2.92, {pas: C6, przerwy: [[2.65, 3.85]], co: .24}); b.belkaD(B, 9.28, 11.99, 2.6, 2.74, -.1, .04, dr('#a08a70'), 3);
  { const cd = dr('#6f4a2c'), okienko = (a, c, d, g, w) => { b.plat(B, [[P(a), d], [P(c), d], [P(c), g], [P(a), g]], w, F(SZKLO_C), p => [.8 + (p[0] % 1) * .02, .5]); for (const [e, f, h, k] of [[a - .05, c + .05, g, g + .05], [a - .05, c + .05, d - .05, d], [a - .05, a, d, g], [c, c + .05, d, g], [(a + c) / 2 - .015, (a + c) / 2 + .015, d, g], [a, c, (d + g) / 2 - .015, (d + g) / 2 + .015]]) b.plat(B, [[P(e), h], [P(f), h], [P(f), k], [P(e), k]], w + .012, cd); };
    b.pudlo(B, P(32.62), P(33.5), .06, 1.98, -.3, -.245, DAB); for (const [a, c, d, g] of [[32.55, 32.63, .05, 2.04], [33.49, 33.57, .05, 2.04], [32.63, 33.49, 1.96, 2.04]]) b.pudlo(B, P(a), P(c), d, g, -.3, -.215, cd); for (const z of [.35, 1.12]) b.pudlo(B, P(32.95), P(33.5), z, z + .06, -.245, -.22, ZELAZO); b.pudlo(B, P(32.69), P(32.73), .95, 1.13, -.245, -.19, ZELAZO);
    okienko(32.83, 33.29, 1.36, 1.78, -.235); okienko(31.5, 31.96, 1.36, 1.78, -.235); b.pudlo(B, P(31.05), P(33.8), -.3, .05, -.3, .12, KLINK); }
  { const bl = dr('#cfa066'), ob = dr('#b98d58');
    b.belkaD(B, P(30.45), P(30.77), -.1, 2.44, 0, .3, bl, 0); b.belkaD(B, P(33.86), P(34.18), -.1, 2.44, 0, .3, bl, 4); b.belkaD(B, P(30.77), P(31.06), -.1, 2.44, -.1, .1, ob, 2); b.belkaD(B, P(33.78), P(33.86), -.1, 2.44, -.1, .1, ob, 6);
    b.belkaD(B, P(30.42), P(34.21), 2.44, 2.65, 0, .33, dr('#c4965e'), 1); b.pudlo(B, P(30.44), P(34.19), 2.65, 2.675, 0, .29, kol('#3a2a1c')); b.belkaD(B, P(30.13), P(34.5), 2.675, 2.9, 0, .42, dr('#dcb078'), 5); }
  { const s = 1.85; for (let i = -2; i <= 2; i++) b.rura(B(s + i * .095, -.1, -.03), B(s + i * .095, .3 - Math.abs(i) * .02, -.03), .012, ZELAZO, 3); for (const z of [.04, .2]) b.rura(B(s - .25, z, -.025), B(s + .25, z, -.025), .012, ZELAZO, 3); }
  kinkiet(b, A, 17.55 - L7, 2.15); kinkiet(b, A, 20.8 - L7, 2.15); kinkiet(b, B, P(34.55), 2.15); pnacze(b, A, [[[10.16, 0], [10.12, 1.6], [10.16, 3.2], [9.5, 3.55], [8.4, 3.5], [7.2, 3.6], [6.2, 3.45]], [[10.2, 0], [10.22, 1.7], [10.1, 3]], [[10.1, 3.1], [9.75, 4.1], [9.2, 4.75]], [[10.16, 3.1], [10.5, 4], [10.95, 4.7]], [[9.4, 3.55], [8.95, 4.4]]], {n: 250, sz: .34, om: [[7.1, 9.98, 0, 2.95], [10.33, 11, 1.65, 2.8], [8.12, 8.66, 3.9, 4.65], [4.7, 5.78, 3.2, 5]], kol: LIS_W}); donica(b, [26.95, -1.45], 1.1, .55, 2); krzew(b, 26.95, -1.45, .95, .46, 44, ['#46683c', '#54784a']); donica(b, [29.6, -1.45], 1.3, .55, 1); lampa(b, B, 1.8, 4.2);

  const C = b.uklad([37.5, yC], [42.75, yC]), CL = b.uklad([37.5, yB], [37.5, yC]), CP = b.uklad([42.75, yC], [42.75, yB]), stal = kol('#8f938e'), R = s => s - 37.5;
  b.mur(CL, {m: C6, dol: -.4, gora: [[0, dk(zc(yB))], [1.87, dk(zc(yC))]]}); b.mur(CP, {m: C6, dol: -.4, gora: [[0, dk(zc(yC))], [1.87, dk(zc(yB))]]});
  const ark = (a, po) => sr(a, a + .72, 1.25, 2.55, {typ: 'pelny', rama: stal, r: .04, szpros: po, grs: .028, nad: RA6, hn: .26, podok: RA6});
  b.mur(C, {m: C6, dol: -.4, gora: dk(zc(yC)), otwory: os([ark(38.28, [2, 5]), ark(41.3, [0, 3]), sr(39.6, 40.7, .15, 2.45, {typ: 'luk', strz: .15, rama: stal, r: .05, szpros: [3, 0], nad: RA6, hn: .3, gl: .14}), sr(39.52, 40.66, 3.44, 4.0, {co: 'mur', gl: .1, wyp: {m: CEGLA6, c: [.92, .94, .96]}})], 37.5)});
  b.pudlo(C, R(39.62), R(40.68), .15, 2.0, -.12, -.07, szare); b.pudlo(C, R(39.5), R(40.8), 2.0, 2.08, -.1, .03, kol('#d9d6cc')); for (const z of [.45, 1.65]) b.pudlo(C, R(39.62), R(40.68), z, z + .06, -.07, -.05, kol('#5b4038'));
  for (const [a, c, d, g] of [[39.43, 40.75, 3.35, 3.44], [39.43, 40.75, 4.0, 4.09], [39.43, 39.52, 3.44, 4.0], [40.66, 40.75, 3.44, 4.0]]) { b.pudlo(C, R(a), R(c), d, g, -.02, .055, {m: CEGLA6, c: [.8, .66, .62]}); } b.pudlo(C, R(39.44), R(40.74), 3.31, 3.35, -.02, .006, kol('#6d4436'));
  { const cy = (x, s) => { for (const [x0, z0, x1, z1] of s) b.belka(C(R(x + x0), 3.52 + z0 * 1.12, -.05), C(R(x + x1), 3.52 + z1 * 1.12, -.05), .036, ZELAZO, .036); }, j = [[.09, 0, .09, .36], [.01, .26, .09, .36]]; cy(39.61, j); cy(39.87, [[.16, 0, .16, .36], [0, .36, .16, .36], [0, .36, 0, .19], [0, .19, .16, .19], [0, 0, .16, 0]]); cy(40.15, [[0, 0, 0, .36], [.16, 0, .16, .36], [0, .36, .16, .36], [0, 0, .16, 0]]); cy(40.42, j); }
  for (const [a, c, g, w] of [[38.75, 39.62, .11, .78], [39.62, 40.95, .15, .42]]) { b.pudlo(C, R(a), R(c), -.3, g - .012, 0, w - .012, KLINK); b.pudlo(C, R(a), R(c), g - .1, g, 0, w, KLRAB); } b.pudlo(C, R(38.95), R(39.6), .11, .15, .1, .45, kol('#9d978a'));
  for (const [a, c] of [[40.95, 41.45], [42.35, 43.1]]) { b.pudlo(C, R(a), R(c), -.1, .72, .15, 1.5, KLINK); b.pudlo(C, R(a) + .06, R(c) - .06, .72, .75, .22, 1.43, kol('#4b3a2c')); } b.pudlo(C, R(41.45), R(42.35), -.1, .01, .2, 1.4, ZELAZO); b.pudlo(C, R(41.45), R(42.35), -.1, .5, .12, .2, KLINK);
  pnacze(b, C, [[[4.95, .7], [4.9, 1.6], [4.95, 2.8]], [[4.95, .8], [5.12, 1.8], [5.0, 3.3]]], {n: 110, sz: .26, om: [[3.7, 4.62, 1, 3]], kw: ['#d2414e', '#e2626a'], ile: .34}); b.walec(38.2, yC - .6, -.1, .19, .5, kol('#b5653f'), 10, .26); krzew(b, 38.2, yC - .6, .68, .32, 26); krzew(b, 42.7, yC - .75, 1, .34, 26); kinkiet(b, C, R(39.28), 2.75);
  for (const q of [CL, C, CP]) b.fryz(q, 3.0, {pas: C6, co: .24});

  const D = b.uklad([42.75, yB], [E6, yB]), Q = s => s - 42.75; b.mur(D, {m: C6, dol: -.4, gora: dk(z6(yB)), otwory: os([sr(43.1, 45.8, -.02, 2.6, {co: 'wrota', poz: 1, kolor: szareP, gl: .12, zawias: rdza}), sr(46.9, 49.9, -.02, 2.6, {co: 'wrota', poz: 1, kolor: DAB, gl: .12, zawias: rdza}), stry(43.75, 44.2, 3.75, 4.3), br(sr(46.1, 47, 3.27, 4.2, {typ: 'luk', strz: .1, podok: 0, parapet: RA6})), stry(49.2, 49.6, 3.65, 4.2)], 42.75)});
  for (const [a, c] of [[43, 45.9], [46.8, 50]]) b.belkaD(D, Q(a), Q(c), 2.6, 2.74, -.1, .04, dr('#a08a70'), a < 45 ? 5 : 1); b.pudlo(D, Q(48.7), Q(49.55), .15, 1.95, -.1, -.06, DAB2); pnacze(b, D, [[[3.5, 0], [3.55, 1.5], [3.5, 2.9], [2.9, 3.4], [2.6, 4.1], [2.2, 4.7]], [[3.75, 0], [3.7, 1.4], [3.75, 2.9], [4.6, 3.1], [5.6, 3.3], [6.2, 3.2]], [[2.9, 3.3], [1.8, 3.35], [.6, 3.3]], [[4.5, 3.1], [4.6, 4], [4.9, 4.5]]], {n: 210, sz: .33, om: [[.2, 3.12, 0, 2.78], [4.08, 7.3, 0, 2.78], [3.27, 4.35, 3.2, 4.3], [.95, 1.5, 3.7, 4.35]], kol: LIS_W}); for (const [a, c, z, g] of [[48.65, 48.72, .1, 2], [49.53, 49.6, .1, 2], [48.65, 49.6, 1.95, 2.02]]) b.pudlo(D, Q(a), Q(c), z, g, -.1, -.05, kol('#6b6456')); b.fryz(D, 2.92, {pas: C6, co: .24}); lampa(b, D, 5.15, 4.4);

  const N = b.uklad([E6, YN], [L7, YN]), Ln = s => E6 - s, on = (s0, s1, d, g, o = {}) => br(sr(Ln(s0), Ln(s1), d, g, {typ: 'luk', strz: .1, ...o})), pl = {rama: kol('#c9ccc6'), szpros: [1, 2], r: .05, grs: .035}, u5 = Ln(25.5);
  b.mur(N, {m: C6, dol: -.6, gora: dk(z6(YN)), otwory: [on(49.5, 48.7, .9, 2.3, pl), on(47.4, 46.4, .1, 2, {co: 'mur', gl: .1, podok: 0}), on(43.9, 43, .9, 2.3, pl), on(40.6, 39.6, .85, 2.35, pl), on(37.2, 36.3, 1.6, 2.3, {rama: kol('#c9ccc6'), szpros: [2, 2], r: .04, grs: .03}), sr(Ln(33.8), Ln(32.9), -.25, 2, {typ: 'luk', strz: .1, co: 'drzwi', kolor: dr('#c2a47c'), rama: kol('#a58660'), nad: RA6, gl: .16, szyba: [[.12, 1.35, .42, 1.95], [.48, 1.35, .78, 1.95]]}), on(31.3, 30.5, 1.5, 2.2), on(27, 26.2, .95, 1.7), on(27, 26.2, 2.98, 3.65), on(23.6, 22.9, 1.9, 2.85), on(20.2, 19.4, 2, 2.8), on(16.8, 16.1, 1.95, 2.85), ...[49, 43.7, 40.3, 36.9, 31, 23.2, 19.8, 16.4].map(s => stry(Ln(s) - .18, Ln(s) + .18, 3.95, 4.5))]});
  b.fryz(N, 2.68, {pas: C6, zab: ZAB6, tlo: TLO6, do: u5, przerwy: [[Ln(27.1), Ln(26.1)]], co: .24}); b.fryz(N, 3.1, {pas: C6, zab: ZAB6, tlo: TLO6, od: u5, co: .24});
  for (const [p, k, g] of [[0, u5, -.45], [u5, N.l, .05]]) { b.mur(N, {m: KA6, dol: -1.9, gora: g, od: p, do: k, w: .06}); b.pudlo(N, p, k, g - .02, g + .03, -.02, .07, FUGA); } b.pudlo(N, u5 - .02, u5, -.45, .05, 0, .06, FUGA);
  { const y1 = YN + .05, y2 = y1 + 1.13, zp = -.28, st = DAB, STAL = GRAFIT; b.bryla(32.9, 35, y1, y1 + 1.2, zp - .1, zp, st);
    for (const x of [33, 34.9]) for (const y of [y1 + .1, y1 + 1.1]) b.rura([x, y, -1.8], [x, y, zp - .05], .04, STAL, 6); for (let i = 0; i < 5; i++) b.bryla(35 + i * .28, 35.27 + i * .28, y1 + .05, y1 + 1.1, zp - .2 - i * .16, zp - .16 - i * .16, st); for (const y of [y1 + .03, y2]) b.belka([35, y, zp - .15], [36.5, y, zp - 1], .05, STAL, .2);
    for (const h of [.55, 1.05]) { b.lamana([[32.95, y1 + .05, zp + h], [32.95, y2, zp + h], [35, y2, zp + h], [36.5, y2, zp + h - .85]], .024, STAL, 6); b.rura([35.1, y1 + .06, zp + h], [36.5, y1 + .06, zp + h - .85], .024, STAL, 6); } for (const [x, z] of [[32.95, 0], [33.9, 0], [34.95, 0], [35.75, -.45], [36.5, -.85]]) b.rura([x, y2, zp + z - .1], [x, y2, zp + z + 1.05], .024, STAL, 6); b.rura([36.5, y1 + .06, zp - 1], [36.5, y1 + .06, zp + .2], .024, STAL, 6); }
  pnacze(b, N, [[[26.2, -.9], [26.1, 1.5], [26.3, 3.2], [26.0, 4.7]], [[26.6, -.9], [26.7, 1.4], [27.0, 3.0], [27.4, 3.5], [28.5, 3.45], [29.4, 3.55]], [[25.6, -.9], [25.5, 1.2], [25.3, 2.8], [25.2, 4.1]], [[26.5, 2.6], [26.8, 4.1], [27.1, 4.7]]], {n: 270, sz: .46, om: [[27.3, 28.1, 1.8, 3.15], [23.9, 24.8, .8, 3.9], [27.5, 28, 3.85, 4.6]], kol: LIS_W});
  pnacze(b, N, [[[9.2, -.9], [9.15, 1.5], [9.3, 3.2], [9.1, 4.6]], [[8.9, -.9], [8.75, 1.4], [8.5, 2.9], [8.4, 4]], [[9.5, -.9], [9.65, 1.3], [9.8, 2.9], [10, 4.2]]], {n: 200, sz: .42, om: [[10.3, 11.4, .8, 2.6], [7, 8, .8, 2.5], [10.45, 10.9, 3.8, 4.6]]});

  const E = b.uklad([E6, yB], [E6, YN]), Y = y => y - yB, zE = y => dk(z6(y)), pa = .35, pb = 9.85; b.mur(E, {m: C6, dol: -1, gora: [[0, zE(yB)], [Y(pa), zE(pa)]], do: Y(pa)}); b.mur(E, {m: C6, dol: -1, gora: [[Y(pb), zE(pb)], [E.l, zE(YN)]], od: Y(pb)}); b.mur(E, {m: C6, dol: -1, gora: .35, od: Y(pa), do: Y(pb)});
  b.mur(E, {m: TYNK, dol: .35, gora: [[Y(pa), zE(pa)], [Y(K6), zE(K6)], [Y(pb), zE(pb)]], od: Y(pa), do: Y(pb), w: .02, otwory: [{s: Y(5), sz: 1.05, d: 2.96, g: 5.0, co: 'wrota', jedno: 1, kolor: ZIEL, gl: .15, nad: RA6, zeby: C6}, sr(Y(6.6), Y(8.3), 1.05, 2.15, {co: 'mur', wyp: C6, gl: .03, nad: RA6, podok: RA6, zeby: C6})]}); b.pudlo(E, Y(6.85), Y(8.05), 1.3, 1.9, -.02, .02, kol('#3f3a35')); for (let i = 0; i < 3; i++) { const a = Y(6.9 + i * .39); b.plat(E, [[a, 1.36], [a + .32, 1.36], [a + .32, 1.84], [a, 1.84]], .03, SZ, p => [.03 + .05 * i, p[2] * .4]); }

  const p6 = (x0, x1, y0, y1, o) => b.polac(x0, x1, [y0, z6(y0)], [y1, z6(y1)], {spod: PODB6, ...o}), nal = DA, u1 = E6 + .35, wiatr6 = (a, c) => { const w = (x, dz) => y => [x, y, z6(y) + dz], q = (f, g) => b.wielokat([f(a), f(c), g(c), g(a)], WIATR); q(w(u1 + .045, -.21), w(u1 + .045, .07)); q(w(u1 + .045, .07), w(u1 - .05, .07)); q(w(u1 + .045, -.21), w(u1, -.21)); };
  p6(L7, u1, -.75, K6, {wiatr: [0, 0], czolo: 0, uv0: .8}); wiatr6(-.75, 1.95); p6(25.2, 37.3, -1.46, -.75, {wiatr: [1, 0], m: nal}); p6(43, u1, -1.46, -.75, {wiatr: [0, 1]}); p6(L7, u1, YN + .75, K6, {wiatr: [0, 0], spod: PODB}); wiatr6(YN + .75, 9.35); { const z = z6(-.75); b.wielokat([[L7, -.75, z], [25.2, -.75, z], [25.2, -.75, z - .14], [L7, -.75, z - .14]], CZOLO); }
  b.polac(37.15, 43.1, [-3.33, zc(-3.33)], [.8, zc(.8) + .01], {spod: PODB6, uv0: .3}); b.rura([L7, K6, Z6 + .02], [47, K6, Z6 + .02], .12, WIATR, 8);
  for (const [a, c] of [[-.55, K6], [YN - .7, K6]]) b.belka([L7 + .05, a, z6(a) + .07], [L7 + .05, c, Z6 + .07], .05, kol('#b3a49c'), .07);
  const kr = (x, y0, y1, z) => b.belka([x, y0, z(y0) - .21], [x, y1, z(y1) - .21], .1, kol('#b59a78'), .14); for (let x = 14.35; x < 25.3; x += .9) kr(x, .1, -.72, z6); for (let x = 25.9; x < 37.2; x += .9) kr(x, -.6, -1.42, z6); for (let x = 43.4; x < 51; x += .9) kr(x, -.6, -1.42, z6); for (let x = 37.7; x < 42.7; x += .85) kr(x, -2.4, -3.28, zc);
  const rc = kol('#3f3b38'); b.rynna2(A, .35, 11.25, z6(-.75) - .1, .83, rc); { const a = z6(-.75); b.lamana([A(11.2, a - .15, .83), A(11.2, 4.6, .8), A(11.75, 4.1, .82), A(11.75, -.05, .82)], .055, rc); } b.rynna2(B, -.25, 11.7, z6(-1.46) - .1, .83, rc); b.rynna2(C, -.35, 5.55, zc(-3.33) - .1, .83, rc, [.12]); b.rynna2(D, .3, D.l + .35, z6(-1.46) - .1, .83, rc, [Q(50.7)]); b.rynna2(N, -.35, N.l - .3, z6(YN + .75) - .1, .83, OCYNK, [Ln(37.7), Ln(21.5)], -.9);

  for (const s of [22, 35.6]) {
    for (const k of [-1, 1]) b.wielokat([[s - .95, K6 + k * 1.05, z6(K6 + 1.05) + .05], [s + .95, K6 + k * 1.05, z6(K6 + 1.05) + .05], [s + .95, K6, Z6 + .1], [s - .95, K6, Z6 + .1]], kol('#8f9496'));
    for (const [z, h, r, r2, k] of [[0, .4, .4, .4, '#a3a8aa'], [.3, .05, .5, .5, '#8b8f90'], [.4, .34, .44, .44, '#8d9294'], [.5, .05, .55, .52, '#a9adae'], [.72, .09, .52, .6, '#9a9fa1'], [.81, .07, .6, .58, '#b0b4b5'], [.88, .1, .5, .2, '#8b8f90']]) b.walec(s, K6, Z6 + z * .85, r, h * .85, kol(k), 18, r2); }
  for (const [s, k] of [[34.45, '#4a2a28'], [36.6, '#a03234']]) { b.walec(s, 3.8, z6(3.8) - .1, .1, .45, kol(k), 10); b.walec(s, 3.8, z6(3.8) + .35, .15, .1, kol(k), 10, .13); } { const z = z6(2.2); b.klocek(39.9, 2.2, z - .3, .34, .34, 1.6, kol('#c3c7ca')); b.klocek(39.9, 2.2, z + 1.36, .46, .46, .05, kol('#8b8f90')); b.klocek(39.9, 2.2, z + .02, .5, .5, .06, kol('#a9adae')); }
}
function lampa(b, na, s, z) {
  b.pudlo(na, s - .035, s + .035, z - 1.35, z + .1, 0, .05, ZELAZO); const P = []; for (let i = 0; i <= 6; i++) { const t = i / 6; P.push(na(s - .05 * t, z - .35 + .42 * Math.sin(t * 2.4), .05 + 1.15 * t)); } b.lamana(P, .025, ZELAZO, 5); b.lamana([na(s, z - 1, .05), na(s, z - .55, .35), na(s, z - .12, .4)], .018, ZELAZO, 4);
  const p = P[6], e = [p[0], p[1], p[2] - .12]; b.rura(p, e, .02, ZELAZO, 5); b.walec(e[0], e[1], e[2] - .22, .13, .22, kol('#3c4a45'), 12, .07); b.walec(e[0], e[1], e[2] - .34, .34, .12, kol('#3f5048'), 16, .13); b.kula(e[0], e[1], e[2] - .4, .12, LAMPA, 1.2); LAMPY.push([e[0], e[1], e[2] - .45]);
}

function przejscie(b) {
  const x0 = E6 + .03, x1 = 54.2, y0 = .1, y1 = 10.5, zp = 2.95, zk = y => z6(y) + .24, zg = -.15, gA = .65, kr = dr('#b98a5a'), STAL = GRAFIT;

  b.polac(46.9, x1, [1.95, zk(1.95)], [K6, zk(K6)], {spod: kol('#a9adae'), gr: .08}); b.polac(46.9, x1, [9.35, zk(9.35)], [K6, zk(K6)], {spod: kol('#a9adae'), gr: .08, wk: STAL}); b.rura([46.9, K6, zk(K6) + .02], [x1 + .05, K6, zk(K6) + .02], .12, WIATR, 8);
  b.wielokat([[48.2, gA, zk(gA) - .02], [x1, gA, zk(gA) - .02], [x1, 1.95, zk(1.95) - .02], [48.2, 1.95, zk(1.95) - .02]], F(JASNY, '#cfdbe0')); for (const y of [gA, 1.95]) b.belka([48.2, y, zk(y) - .04], [x1, y, zk(y) - .04], .08, STAL); for (let i = 0; i <= 5; i++) { const x = 48.2 + i * (x1 - 48.2) / 5; b.belka([x, gA, zk(gA) - .04], [x, 1.95, zk(1.95) - .04], .05, STAL); }
  const xk = 54.05, zd = zk(.9) - .12; b.belka([xk, .9, zd], [xk, 9.2, zd], .1, STAL); for (const a of [.65, 9.35]) b.belka([xk, a, zk(a) - .13], [xk, K6, zk(K6) - .13], .1, STAL); for (const y of [2.3, 3.7, K6, 6.5, 7.9]) b.belka([xk, y, zd], [xk, y, zk(y) - .15], .06, STAL); for (const [a, c] of [[2.3, 3.7], [3.7, K6], [6.5, K6], [7.9, 6.5]]) b.belka([xk, a, zd], [xk, c, zk(c) - .15], .05, STAL);
  for (const y of [.9, 9.2]) { b.klocek(53.75, y, zg, .2, .2, zk(y) - zg - .1, STAL); b.klocek(53.75, y, zg - .02, .36, .36, .17, STAL); b.belka([51.05, y, zd], [54.05, y, zd], .1, STAL); b.klocek(51.12, y, zg, .1, .1, zd - zg, STAL); }

  for (const [a, c, d, e] of [[x0, x1, y0, 1.35], [x0, 52.5, 1.35, 4.9], [53.62, x1, 1.35, 4.9], [x0, x1, 4.9, y1]]) b.bryla(a, c, d, e, zp - .05, zp, kr); for (const [a, c] of [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[52.5, 1.35], [52.5, 4.9]], [[53.62, 1.35], [53.62, 4.9]]]) b.belka([...a, zp - .15], [...c, zp - .15], .16, STAL, .16); for (const y of [6.2, 7.9, 9.5]) b.belka([x0, y, zp - .13], [x1, y, zp - .13], .1, kr);
  const bal = (P, co = .13) => { for (let i = 1; i < P.length; i++) { const a = P[i - 1], c = P[i], n = Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / co); for (const h of [.1, 1.1]) b.rura([a[0], a[1], a[2] + h], [c[0], c[1], c[2] + h], h > 1 ? .026 : .016, STAL, 5); for (let j = 0; j <= n; j++) { const p = [0, 1, 2].map(k => a[k] + (c[k] - a[k]) * j / n); j % 9 ? b.rura([p[0], p[1], p[2] + .1], [p[0], p[1], p[2] + 1.1], .011, STAL, 3) : b.belka([p[0], p[1], p[2] - .1], [p[0], p[1], p[2] + 1.1], .04, STAL); } } };
  bal([[x0 + .05, y0, zp], [x1 - .02, y0, zp], [x1 - .02, y1, zp], [x0 + .05, y1, zp]]); bal([[52.5, 1.4, zp], [52.5, 4.9, zp], [53.62, 4.9, zp], [53.62, 1.4, zp]]);

  const bieg = (xa, xb, ya, za, yb, zb) => { const n = Math.round(Math.abs(za - zb) / .18); for (let i = 1; i <= n; i++) { const y = ya + (yb - ya) * (i - .5) / n, z = za - (za - zb) * i / n; b.bryla(xa + .05, xb - .05, y - .13, y + .13, z, z + .04, kr); } for (const x of [xa, xb]) b.belka([x, ya, za - .1], [x, yb, zb - .1], .05, STAL, .22); };
  bieg(52.6, 53.52, 1.4, zp, 4.7, 1.32); b.bryla(51.5, 53.55, 4.7, 5.75, 1.24, 1.3, kr); for (const x of [51.55, 53.5]) for (const y of [4.75, 5.7]) b.klocek(x, y, zg, .08, .08, 1.38, STAL); bieg(51.5, 52.42, 4.7, 1.3, 2.1, zg + .05);
  const por = (x, ya, za, yb, zb) => { for (const h of [.55, 1.0]) b.rura([x, ya, za + h], [x, yb, zb + h], .022, STAL, 5); for (const t of [0, .33, .66, 1]) b.rura([x, ya + (yb - ya) * t, za + (zb - za) * t], [x, ya + (yb - ya) * t, za + (zb - za) * t + 1], .022, STAL, 5); }; por(53.55, 1.4, zp, 4.7, 1.32); por(52.5, 4.7, 1.3, 2.1, zg); por(51.47, 4.7, 1.3, 2.1, zg); bal([[53.55, 4.75, 1.3], [53.55, 5.75, 1.3], [51.5, 5.75, 1.3]], .14);
  for (const y of [.9, 9.2]) glicynia(b, [53.75, y, -.1], [53.75, y, zk(y) - .3], 46, 0); glicynia(b, [54.1, .9, zd], [54.1, 9.2, zd], 66, 18);
  for (const y of [2.6]) { b.klocek(56.6, y, -.05, .55, 1.4, .45, KAMDON); b.klocek(56.6, y, .38, .63, 1.48, .08, KAMDON); b.klocek(56.6, y, .45, .45, 1.3, .03, kol('#4b3a2c')); for (let i = 0; i < 22; i++) ZI.kepka([56.6 + (los() - .5) * .5, y + ((i + .5) / 22 - .5) * 1.35, .55 + los() * .2], .15 + los() * .06, [.5, 0, .85], i % 2 ? 2 : 0, odcien(i % 2 ? ['#b79ad6', '#f4e6d2', '#8f78c4'][i % 3] : LIS_Z[i % 4]), .7); }
  b.bryla(E6, 57.3, .1, 10.6, zg - .2, .035, {m: CEGLA6, c: [.62, .72, 1.05]}); b.bryla(E6, 57.3, -.45, .1, zg - .2, .04, KLINK);
}


const UKL = {nazwa: 'dom', x: 125.75, y: 173.28, kat: 42.7, L: L7, S: S7}, KAT7 = UKL.kat * Math.PI / 180, naPlan = (x, y) => [UKL.x + x * Math.cos(KAT7) - y * Math.sin(KAT7), UKL.y + x * Math.sin(KAT7) + y * Math.cos(KAT7)];
function grunt(x, y) { return wysokosc(...naPlan(x, y)); }
const RABATY = [{L: 3.2, d: 4.45, a: 1.42, g: 2.55, lus: 1}, {L: 8.55, d: 4.45, a: 1.6, g: 2.45, lus: -1}];
const GATUNKI = {
  trzcinnik: [[-.4, .2, .6, 1.5], [.28, .17, .57, 1.4]], rozplenica: [[-.08, .46, .48, .85], [.42, .42, .38, .75]], kosodrzewina: [[-.66, .4, .44, .55], [.68, .32, .35, .42]], jalowiec: [[.02, .78, .66, .26]], trzmielina: [[-.5, .68, .32, .32], [.5, .67, .3, .3]],
  glaz: [[-.27, .66, .34, .36], [.3, .63, .25, .26], [-.8, .16, .24, .24]], lampka: [[-.76, .6], [.78, .52], [.14, .62]]};
function rabaty() {
  const K = new Dom({...UKL, nazwa: 'dom_rabaty_kamien'}), R = new Dom({...UKL, nazwa: 'dom_rabaty_rosliny'}), Zk = new Zielen(), Zt = new Zielen(), spis = [], lampy = [], O3 = [[0, 0], [0, 0], [0, 0]];
  const kam = ['#a39684', '#8f8676', '#b3a18c', '#9a8f86', '#ac9484', '#857f76'];
  const kamien = (x, y, z, sx, sy, sz, a, g, k) => {
    const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], q = 1 + .13 * Math.sin(v[0] * 3.1 + x * 7) * Math.cos(v[1] * 2.7 + y * 5) + .07 * Math.sin(v[2] * 5 + x * 3), l = Math.hypot(...v); p.setXYZ(i, ...v.map((t, j) => { const e = Math.sign(t) * Math.abs(t / l) ** .78 * q; return j === 2 ? Math.min(.82 + .1 * Math.sin(v[0] * 4 + x), e) : e; })); n.setXYZ(i, v[0] / l, v[1] / l, v[2] / l); }
    g.scale(sx, sy, sz); g.rotateZ(a); g.translate(x, y, z); K.dodaj(g, {m: KOL, c: odcien(k, .1)});
  };
  for (const B of RABATY) {
    const na = (u, v) => [-(B.d + v * B.g), S7 - (B.L + u * B.a * B.lus)], obr = [];
    for (let i = 0; i <= 30; i++) { const t = Math.PI * i / 30; obr.push(na(-Math.cos(t), Math.sin(t))); } for (let i = 1; i < 14; i++) { const t = i / 14; obr.push(na(1 - 2 * t, -.1 * Math.sin(Math.PI * t))); }
    const zs = na(0, .42), ob = obr.map((p, i) => { const q = obr[(i + 1) % obr.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }), D = ob.reduce((a, c) => a + c), zr = Math.max(...obr.map(p => grunt(...p))), zK = p => grunt(...p) * .35 + zr * .65;
    const dl = []; for (let q = 0; q < D - .14;) { const l = .28 + los() * .22; dl.push(l); q += l; } const sk = D / dl.reduce((a, c) => a + c);
    let i = 0, s = 0, m = 0;
    for (const l0 of dl) {
      const l = l0 * sk, c = m + l / 2; m += l; while (s + ob[i] < c) s += ob[i++]; const p = obr[i], q = obr[(i + 1) % obr.length], t = (c - s) / ob[i], x = p[0] + (q[0] - p[0]) * t + (los() - .5) * .05, y = p[1] + (q[1] - p[1]) * t + (los() - .5) * .05, g = grunt(x, y), top = Math.max(zK([x, y]) + .15, g + .17) + los() * .06, bryl = new T.DodecahedronGeometry(1); bryl.rotateX(los() * 6); bryl.rotateY(los() * 6); bryl.rotateZ(los() * 6);
      kamien(x, y, (top + g - .14) / 2, l * .51, .13 + los() * .04, (top - g + .14) / 2 * 1.1, Math.atan2(q[1] - p[1], q[0] - p[0]) + (los() - .5) * .16, bryl, kam[los() * 6 | 0]);
    }
    const kop = f => .08 + .22 * Math.max(0, 1 - f * f), ziem = (u, v) => { const p = na(u, v); return zK(p) + kop(Math.min(1, Math.hypot(p[0] - zs[0], p[1] - zs[1]) / (B.a * 1.05))); };
    const pier = f => obr.map(p => { const x = zs[0] + (p[0] - zs[0]) * f, y = zs[1] + (p[1] - zs[1]) * f; return [x, y, zK([x, y]) + kop(f)]; }), P = [pier(1), pier(.62), pier(.28)], ko = ['#574030', '#5c4433', '#523b2c'];
    for (let r = 0; r < 2; r++) for (let i = 0; i < obr.length; i++) { const j = (i + 1) % obr.length; K.wielokat([P[r][i], P[r][j], P[r + 1][j], P[r + 1][i]], {m: KOL, c: odcien(ko[(i + r) % 3], .03)}); } K.wielokat(P[2], kol(ko[0]));
    for (const [gat, L] of Object.entries(GATUNKI)) for (const [u, v, r = .1, h = .3] of L) {
      const [x, y] = na(u, v), z0 = ziem(u, v), pl = naPlan(x, y);
      if (gat === 'glaz') { kamien(x, y, z0 + h * .22, r * 1.1, r * .75, h * .58, .4 + u, new T.IcosahedronGeometry(1, 1), kam[los() * 3 | 0]); continue; }
      if (gat === 'lampka') { K.walec(x, y, z0 - .05, .022, .2, GRAFIT, 5); K.walec(x, y, z0 + .15, .028, .055, LAMPA, 6); K.walec(x, y, z0 + .205, .034, .018, GRAFIT, 6); lampy.push([x, y, z0 + .19]); continue; }
      spis.push({gatunek: gat, x: pl[0], y: pl[1], z: z0, r, h, obrot: los() * 6.283});
      if (gat === 'trzcinnik' || gat === 'rozplenica') {
        const T1 = gat === 'trzcinnik', nz = T1 ? 84 : 72, nk = T1 ? 50 : 46, C = T1 ? ['#5c7a34', '#7d9440', '#a89a4c'] : ['#5d8040', '#789a4c', '#93a85a'], KW = T1 ? ['#dcb469', '#e8c882', '#cfa055'] : ['#ecd6bb', '#f3e4cd', '#dcbb9b'], dz = T1 ? .66 : .72, wy = T1 ? .6 : .9;
        for (let i = 0; i < nz; i++) {
          const a = i * 2.4, q = Math.sqrt((i + .5) / nz), c = Math.cos(a), e = Math.sin(a), b0 = r * .3 * q, H = h * dz * (.75 + los() * .4) * (1 - (T1 ? .22 : .3) * q), W = r * (.35 + wy * q * 1.1), sz = .011 + los() * .007, pk = [[b0, 0], [b0 + W * .4, H * .72], [b0 + W, H * (T1 ? 1 : .8)]].map(([d, z]) => [x + c * d, y + e * d, z0 + z]), N = [c * .4, e * .4, .82], k0 = odcien(C[0], .1).map(v => v * .62), k1 = odcien(C[1 + (i % 3 === 0)], .12), bok = (p, w) => [p[0] - e * w, p[1] + c * w, p[2]];
          Zt.tr([bok(pk[0], sz), bok(pk[0], -sz), bok(pk[1], sz)], O3, N, [k0, k0, k1]); Zt.tr([bok(pk[1], sz), bok(pk[0], -sz), bok(pk[1], -sz)], O3, N, [k1, k0, k1]); Zt.tr([bok(pk[1], sz), bok(pk[1], -sz), pk[2]], O3, N, k1);
        }
        for (let i = 0; i < nk; i++) {
          const a = i * 2.4 + 1, q = Math.sqrt((i + .5) / nk), c = Math.cos(a), e = Math.sin(a), od = r * (T1 ? 1 : 1.12) * q, zt = z0 + h * (T1 ? .84 + los() * .16 - .2 * q * q : .7 + (1 - q * q) * .3 - los() * .1), poch = (T1 ? .4 : 1.15) * q, dl = T1 ? .2 + los() * .07 : .095 + los() * .03, sz = T1 ? .055 : .066, k = odcien(KW[i % 3], .08), N = [c * .45, e * .45, .77], o = [x + c * od, y + e * od, zt], os = [c * Math.sin(poch) * dl, e * Math.sin(poch) * dl, Math.cos(poch) * dl], f = los() * 3.14;
          for (const g of [0, 1.57]) Zk.karta(o, [Math.cos(f + g) * sz, Math.sin(f + g) * sz, 0], os, 3, k, N); const b0 = [x + c * od * .3, y + e * od * .3, z0 + h * .2], w = .006; Zt.tr([[b0[0] - e * w, b0[1] + c * w, b0[2]], [b0[0] + e * w, b0[1] - c * w, b0[2]], o], O3, N, odcien(C[2], .08));
        }
      } else if (gat === 'kosodrzewina') {
        const nn = 58, C = ['#3f6b35', '#4d7d3c', '#5d8d45', '#35602f']; R.kula(x, y, z0 + h * .35, r * .74, kol('#2c4a26'), h / r * .6);
        for (let i = 0; i < nn; i++) { const c = 1 - 1.3 * (i + .5) / nn, a = i * 2.4, q = Math.sqrt(Math.max(0, 1 - c * c)), nr = 1 + .2 * Math.sin(a * 3 + u * 9) * q + .1 * Math.sin(a * 5), v = [Math.cos(a) * q * nr, Math.sin(a) * q * nr, c]; Zk.kepka([x + v[0] * r * .84, y + v[1] * r * .84, z0 + h * (.36 + v[2] * .5 * nr)], r * (.3 + los() * .09), v, 1, odcien(C[i % 4]).map(t => t * (.72 + .4 * Math.max(0, c))), .4); }
        for (let i = 0; i < 16; i++) { const q = Math.sqrt((i + .5) / 16) * .72, a = i * 2.4 + 1, g = los() * 3; Zk.karta([x + Math.cos(a) * q * r, y + Math.sin(a) * q * r, z0 + h * (.36 + .52 * Math.sqrt(1 - q * q)) + .04], [Math.cos(g) * .035, Math.sin(g) * .035, 0], [Math.cos(a) * q * .03, Math.sin(a) * q * .03, .075], 3, odcien('#a9c26a'), [0, 0, 1]); }
      } else {
        const J = gat === 'jalowiec', nn = J ? 60 : 34, C = J ? ['#5f8f86', '#6fa096', '#4f7d76', '#86b0a2'] : ['#d9cc3e', '#e6dc5c', '#b8bd3c', '#8fae3f'];
        for (let i = 0; i < nn; i++) { const q = Math.sqrt((i + .5) / nn), a = i * 2.4, c = Math.cos(a), e = Math.sin(a); Zk.kepka([x + c * r * q * (J ? .8 : 1), y + e * r * q * (J ? 1.15 : 1), z0 + h * (J ? .25 + .4 * (1 - q) + los() * .3 : .2 + .7 * Math.sqrt(1 - q * q * .9)) - (J ? .05 * q : 0)], J ? .17 : .13, [c * .45 * q, e * .45 * q, .9], J ? 1 : 0, odcien(C[i % 4]), J ? .42 : .5); }
      }
    }
  }
  Zk.zrzut(R, TRAWY_K); Zt.zrzut(R, TRAWY); const k = K.siatka(), r = R.siatka(); r.userData.rosliny = spis; return [k, r, lampy];
}

const ZWIR = tekstura(512, 512, 2, 2, (g, w, h) => { g.fillStyle = '#b3aa9b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const x = los() * w, y = los() * h, r = 1.6 + los() * los() * 4.4, k = rgb(wybierz([[194, 186, 172], [168, 160, 149], [214, 206, 190], [138, 131, 124], [188, 168, 146]], [5, 5, 3, 3, 2]), (los() - .5) * .14); for (const a of [0, x < 8 ? w : x > w - 8 ? -w : 0]) for (const c of [0, y < 8 ? h : y > h - 8 ? -h : 0]) { g.fillStyle = 'rgba(60,55,52,.4)'; g.beginPath(); g.ellipse(x + a + 1, y + c + 1.4, r, r * .78, i, 0, 7); g.fill(); g.fillStyle = k; g.beginPath(); g.ellipse(x + a, y + c, r * .95, r * .72, i, 0, 7); g.fill(); } } }); ZWIR.name = 'zwir';
function plac() {
  const K = new Dom({...UKL, nazwa: 'dom_plac'}), n = [11, 18], X = i => -11 + i, Y = j => -5.4 + j * .97, kr = (x, y) => {
      const a = Math.atan2(y - 3.4, x + 4.4), r = (Math.abs((x + 4.4) / 5.6) ** 3 + Math.abs((y - 3.4) / 7.4) ** 3) ** (1 / 3); return (1 - r) * 5.8 + .3 * Math.sin(a * 4 + 1) + .1 * Math.sin(a * 9); },
    P = (i, j) => { const x = Math.min(X(i), .02), y = Y(j), k = kr(x, y); return [x, y, grunt(x, y) + (k > .6 ? .085 : Math.max(-.2, .085 - (.6 - k) * .3))]; };
  for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) { const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]; if (q.every(([x, y]) => kr(x, y) < -.05)) continue; K.czworo(q, q.map(p => [p[0], p[1]]), ZWIR); }
  const g = K.siatka(); for (const m of g.children) { m.castShadow = false; m.geometry.computeVertexNormals(); } return g;
}
/* Zwraca Budynek (jak dotad); siatka() to grupa 'dom' z siatkami scian oraz podgrupami:
   'dom_rabaty_kamien'  obrzeza, ziemia, glazy, lampki (zostaja zawsze)
   'dom_plac'           zwirowy plac przed szczytem z balkonem
   'dom_rabaty_rosliny' proste rosliny; biblioteka roslin czyta userData.rosliny [{gatunek, x, y, z, r, h, obrot}] (x, y = plan w m, z = poziom ziemi) i chowa grupe (visible = false)
   userData.lampy grupy 'dom' = punkty cieplych lamp w swiecie gry (Vector3) dla lampa() ze styl.js */

const BAL_DALEKO = () => { const P = [[2.32, 0], [2.32, 2.1], [3.32, 2.1], [4.07, 2.97], [5.17, 3.3], [6.27, 2.97], [7.02, 2.1], [8.02, 2.1], [8.02, 0]], w = ([l, d], z) => [-d, S7 - l, z]; return P.slice(1).map((q, i) => { const p = P[i], o = w(p, 3.72), e = w(q, 3.72); return {o, a: [e[0] - o[0], e[1] - o[1], 0], b: [0, 0, 1.44], przod: .22, tyl: .2, gest: 3.2, krata: '#5d625f', wzm: 1.15, azur: true, okna: false}; }); };

const DALEKO = () => { const w = {uklad: UKL, surowe: .95}, a6 = -.75, b6 = -1.46, c6 = YN + .75, zp = y => z6(y) + .24, K = KAT7, b = BR;
  return [{...w, nazwa: 'dom', waga: (dx, h, dz) => dx > .15 && dx < .33 && dz > .15 && dz < .33 && h > .7 && h < .8 ? .96 : undefined , gdzie: (x, y) => (x - UKL.x) * Math.cos(K) + (y - UKL.y) * Math.sin(K) < L7 + .06, wnetrze: [[.1, L7 - .1, .1, S7 - .1, -2, 10.6]], sciany: [...dom2({u1: L7, S: S7, dol: -1.7, vk: KAL, zk: ZK, zA: z7(0), zB: z7(S7), ok: .58, sz: .5}),
      sciana('A', b.y - .19, -b.b0, 0, b.g, 2.95, {przod: .6, tyl: .15}), sciana('B', b.y + .19, -b.b0, 0, b.g, 2.95, {przod: .6, tyl: .15}), sciana('A', b.by0, -b.b1, -b.b0, b.g, 3.4, {tyl: .3}), sciana('B', b.by1, -b.b1, -b.b0, b.g, 3.4, {tyl: .3}), sciana('K', -b.b1, b.by0, b.by1, b.g, 3.4, {tyl: .3}), polac(-b.b1 - .07, -b.b0 + .07, b.by1 + .16, 1.95, 9.43, 3.42), polac(-b.b1 - .07, -b.b0 + .07, b.by0 - .16, 2.57, 9.43, 3.42), ...BAL_DALEKO()]},
    {...w, nazwa: 'b6', surowe: .5, pomin: (u, v, z, dx, h, dz) => z < 7.4 && Math.max(dx, h, dz) < 1.5, wnetrze: [[L7, E6 - .1, .1, YN - .1, -1, 7.3]], sciany: [sciana('A', 0, L7, 25.5, -.4, 5.5), sciana('A', yB, 25.5, 37.5, -.4, 5.2), sciana('A', yC, 37.5, 42.75, -.4, 4.8), sciana('A', yB, 42.75, E6, -.4, 5.2), sciana('K', 37.5, yC, yB, -.4, 5.2, {tyl: .3}), sciana('P', 42.75, yC, yB, -.4, 5.2, {tyl: .3}), sciana('P', E6, yB, YN, -.4, Z6), sciana('B', YN, L7, E6, -1.9, 5.15),
      polac(L7, 25.2, a6, z6(a6) + .15, K6, Z6 + .15, {przod: .22}), polac(25.2, E6 + .35, b6, z6(b6) + .15, K6, Z6 + .15, {przod: .22}), polac(37.15, 43.1, -3.33, zc(-3.33) + .15, .8, zc(.8) + .15, {tyl: .3}), polac(L7, E6 + .35, c6, z6(c6) + .15, K6, Z6 + .15, {przod: .22}), polac(E6 + .35, 54.25, .65, zp(.65) + .08, K6, zp(K6) + .08), polac(E6 + .35, 54.25, 9.35, zp(9.35) + .08, K6, zp(K6) + .08)]}]; };
export default () => {
  LAMPY.length = 0; const b = new Dom(UKL); dom(b); szosty(b); przejscie(b); ZI.zrzut(b, LISC);
  const siatka = b.siatka.bind(b); b.siatka = () => { const g0 = siatka(), [k, r, l] = rabaty(), p = plac(); g0.add(p, k); const g = zLod(g0, {czesci: DALEKO(), dodatki: [{nazwa: 'dom_kamien_blisko', co: /^dom_rabaty_kamien$/, odl: 45, zDala: true}, {nazwa: 'dom_plac_blisko', co: /^dom_plac$/, odl: 120, zDala: true}]}); g.add(r); g.userData.lampy = [...LAMPY, ...l].map(([x, y, z]) => swiat(...naPlan(x, y), z)); return g; }; return b;
};
