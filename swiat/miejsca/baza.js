


import {ZASLONY} from '../zaslony.js';
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
import {materialNapisow} from './napisy.js';

export const {PI, sin, cos, min, max, abs, hypot, sqrt, floor, ceil, round, atan2} = Math, TAU = PI * 2, RAD = PI / 180;
export const losy = s => { s = (abs(s | 0) * 7919 + 12345) % 2147483647 || 1; return () => (s = Math.imul(s, 48271) & 0x7fffffff, s % 100003 / 100003); };
export const ziarnoZ = t => { let h = 7; for (const c of String(t)) h = (Math.imul(h, 31) + c.charCodeAt(0)) & 0x7fffffff; return h % 1000003; };
export const mix = (a, b, t) => a + (b - a) * t, ogr = (v, a = 0, b = 1) => max(a, min(b, v)), gl = t => (t = ogr(t), t * t * (3 - 2 * t));


export const P = {gladkie: 0, belka: 1, deski: 2, kora: 3, trzcina: 4, dachowka: 5, glina: 6, kamien: 7, mur: 8, metal: 9, rdza: 10, plecionka: 11, opona: 12, slama: 13, beton: 14, otoczaki: 15};
const NAT = {deski: .62, trzcina: .7, dachowka: .34, glina: .95, kamien: .95, mur: .5, metal: 1.2, rdza: 1, plecionka: .55, slama: .6, beton: 1.2, otoczaki: .8, kora: 1.2};
let ark;
export function arkusz() {
  if (ark) return ark; const N = 1024, h = 64, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', {willReadFrequently: true}), l = losy(99), sz = (v, a = 1) => `rgba(${v | 0},${v | 0},${v | 0},${a})`;
  const pas = (nr, tlo, f) => { g.save(); g.beginPath(); g.rect(0, nr * h, N, h); g.clip(); g.translate(0, nr * h); g.fillStyle = sz(tlo); g.fillRect(0, 0, N, h); f(); g.restore(); };
  const kr = (x, y, d, w, v, a) => { const o1 = (l() - .5) * 5, o2 = (l() - .5) * 5, o3 = (l() - .5) * 3; for (const o of [0, -N]) { g.strokeStyle = sz(v, a); g.lineWidth = w; g.beginPath(); g.moveTo(x + o, y); g.bezierCurveTo(x + o + d * .3, y + o1, x + o + d * .7, y + o2, x + o + d, y + o3); g.stroke(); } };
  const pl = (x, y, r, e, v, a) => { for (const o of [0, -N, N]) { g.fillStyle = sz(v, a); g.beginPath(); g.ellipse(x + o, y, r, r * e, 0, 0, 7); g.fill(); } };
  const slady = (n, v0, v1, a = .35) => { for (let i = 0; i < n; i++) kr(l() * N, l() * h, 60 + l() * 260, 1 + l() * 4, mix(v0, v1, l()), a); };
  pas(0, 206, () => slady(40, 180, 232, .22));
  pas(1, 196, () => { slady(90, 140, 225, .4); for (let i = 0; i < 9; i++) { const x = l() * N, y = 16 + l() * 32; pl(x, y, 9, .5, 140, .6); pl(x, y, 5, .5, 105, .8); } for (let i = 0; i < 16; i++) kr(l() * N, 8 + l() * 48, 80 + l() * 160, 1.6, 95, .6); for (const [y, d, v, a] of [[0, 9, 78, .8], [h - 9, 9, 78, .8], [9, 7, 252, .85], [h - 16, 7, 252, .85]]) { g.fillStyle = sz(v, a); g.fillRect(0, y, N, d); } for (let i = 0; i < 40; i++) pl(l() * N, l() < .5 ? 11 : h - 11, 8 + l() * 16, .22, 240, .6); });
  pas(2, 198, () => { for (let r = 0; r < 4; r++) { let x = 0; while (x < N) { let d = 190 + l() * 260; if (N - x - d < 120) d = N - x; const v = 172 + l() * 56; g.fillStyle = sz(v); g.fillRect(x, r * 16, d, 16); for (let i = 0; i < 7; i++) { g.strokeStyle = sz(v - 30, .4); g.lineWidth = 1; const y = r * 16 + 2 + l() * 12; g.beginPath(); g.moveTo(x + l() * d * .4, y); g.lineTo(x + d * (.6 + l() * .4), y + (l() - .5) * 3); g.stroke(); } g.fillStyle = sz(238, .6); g.fillRect(x, r * 16 + 1.5, d, 2); g.fillStyle = sz(84, .9); g.fillRect(x + d - 1.5, r * 16, 2, 16); g.fillStyle = sz(62, .95); g.fillRect(x, r * 16 + 13, d, 3); x += d; } } });
  pas(3, 188, () => { for (let i = 0; i < 230; i++) kr(l() * N, l() * h, 30 + l() * 120, 2 + l() * 4, l() < .5 ? 130 + l() * 25 : 214 + l() * 24, .55); for (let i = 0; i < 26; i++) kr(l() * N, l() * h, 50 + l() * 90, 2, 90, .6); });
  pas(4, 188, () => { for (let i = 0; i < 1500; i++) { const x = l() * N, v = 128 + l() * 118, y = l() * h * .7 - 8; g.strokeStyle = sz(v, .75); g.lineWidth = 1.2 + l() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (l() - .5) * 9, y + 20 + l() * 34); g.stroke(); } const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, sz(60, .5)); q.addColorStop(.3, sz(120, 0)); q.addColorStop(.86, sz(255, .12)); q.addColorStop(1, sz(70, .55)); g.fillStyle = q; g.fillRect(0, 0, N, h); });
  pas(5, 190, () => { for (let i = 0; i < 16; i++) { const x = i * 64, v = 178 + l() * 40, q = g.createLinearGradient(x, 0, x + 64, 0); q.addColorStop(0, sz(v * .55)); q.addColorStop(.25, sz(v)); q.addColorStop(.45, sz(v * 1.2)); q.addColorStop(.75, sz(v * .92)); q.addColorStop(1, sz(v * .5)); g.fillStyle = q; g.fillRect(x, 0, 64, h); } const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, sz(40, .6)); q.addColorStop(.25, sz(120, 0)); q.addColorStop(.9, sz(255, .15)); q.addColorStop(1, sz(40, .7)); g.fillStyle = q; g.fillRect(0, 0, N, h); });
  pas(6, 206, () => { for (let i = 0; i < 120; i++) pl(l() * N, l() * h, 8 + l() * 26, .5, 185 + l() * 50, .3); for (let i = 0; i < 130; i++) { const x = l() * N, y = l() * h; g.strokeStyle = sz(l() < .6 ? 238 : 150, .55); g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (l() - .5) * 18, y + (l() - .5) * 8); g.stroke(); } for (let i = 0; i < 12; i++) kr(l() * N, l() * h, 40 + l() * 60, 1.3, 110, .6); });
  pas(7, 196, () => { for (let i = 0; i < 150; i++) pl(l() * N, l() * h, 5 + l() * 24, .6, 160 + l() * 76, .3); for (let i = 0; i < 260; i++) pl(l() * N, l() * h, 1 + l() * 2.2, 1, l() < .5 ? 120 : 236, .5); });
  pas(8, 128, () => { for (let r = 0; r < 2; r++) { let x = 0; while (x < N) { let d = 60 + l() * 70; if (N - x - d < 60) d = N - x; const v = 178 + l() * 58; g.fillStyle = sz(v); g.beginPath(); g.roundRect(x + 2, r * 32 + 2, d - 4, 28, 6); g.fill(); g.fillStyle = sz(245, .4); g.fillRect(x + 6, r * 32 + 4, d - 12, 3); x += d; } } });
  pas(9, 208, () => { slady(26, 180, 236, .3); for (const y of [2, h - 2]) { g.fillStyle = sz(250, .6); g.fillRect(0, y - 2, N, 4); } for (let i = 0; i < 50; i++) pl(l() * N, l() < .5 ? l() * 8 : h - l() * 8, 3 + l() * 7, .4, 120, .5); });
  pas(10, 190, () => { for (let i = 0; i < 240; i++) pl(l() * N, l() * h, 4 + l() * 20, .7, 140 + l() * 100, .35); for (let i = 0; i < 60; i++) { const x = l() * N; g.fillStyle = sz(130, .35); g.fillRect(x, 0, 2 + l() * 4, h * (.3 + l() * .7)); } });
  pas(11, 120, () => { for (let r = 0; r < 5; r++) for (let i = 0; i < 26; i++) { const x = i * N / 26, y = r * 12.8, f = (i + r) % 2; g.fillStyle = sz(f ? 218 + l() * 24 : 165 + l() * 25); g.beginPath(); g.roundRect(x - 3, y + 1.5, N / 26 + 5, 9.8, 5); g.fill(); g.fillStyle = sz(90, .35); g.fillRect(x - 3, y + 8.5, N / 26 + 5, 2.5); } });
  pas(12, 120, () => { for (let i = 0; i < 64; i++) { const x = i * 16; g.fillStyle = sz(226); g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 8, 0); g.lineTo(x + 14, 30); g.lineTo(x + 6, 30); g.fill(); g.beginPath(); g.moveTo(x + 14, 34); g.lineTo(x + 22, 34); g.lineTo(x + 16, 64); g.lineTo(x + 8, 64); g.fill(); } });
  pas(13, 186, () => { for (let i = 0; i < 1300; i++) { const x = l() * N, y = l() * h, a = (l() - .5) * 1.1, d = 10 + l() * 26, v = 120 + l() * 130; g.strokeStyle = sz(v, .7); g.lineWidth = 1 + l() * 1.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(a) * d, y + sin(a) * d); g.stroke(); } });
  pas(14, 202, () => { for (let i = 0; i < 90; i++) pl(l() * N, l() * h, 6 + l() * 26, .6, 180 + l() * 46, .3); for (let i = 0; i < 28; i++) { const x = l() * N; g.fillStyle = sz(140, .28); g.fillRect(x, 0, 3 + l() * 7, h * (.4 + l() * .6)); } for (let i = 0; i < 160; i++) pl(l() * N, l() * h, 1.4, 1, 130, .5); });
  pas(15, 96, () => { for (let i = 0; i < 420; i++) { const x = l() * N, y = l() * h, r = 7 + l() * 13, v = 160 + l() * 76; pl(x + 1, y + 2, r, .75, 70, .8); pl(x, y, r * .92, .75, v, 1); pl(x - r * .2, y - r * .25, r * .45, .6, v + 26, .5); } });
  const t = new T.CanvasTexture(c); t.flipY = false; t.wrapS = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return ark = t;
}



const latka = (m, klucz, L) => { const st = m.onBeforeCompile; m.onBeforeCompile = s => { st(s); for (const [w, a, b] of L) s[w] = s[w].replace(a, b); }; m.customProgramCacheKey = () => 'malowany-' + klucz; return m; }, DRG = 'vec2 uv=vMapUv+vec2(b.g,b.r)*.012;';
let GRUNT = () => 0; export const ustawGrunt = f => { GRUNT = f; };
const cienie = () => new T.ShaderMaterial({name: 'miejsca_cien', uniforms: S.U, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: 'attribute vec3 color; varying vec2 vU; varying vec3 vC, vP; void main(){ vU=uv; vC=color; vP=position; vec4 q=modelViewMatrix*vec4(position,1.); q.xyz*=1.-min(.03,.25/max(-q.z,1.)); gl_Position=projectionMatrix*q; }',
  fragmentShader: `uniform sampler2D uPedzel; uniform vec3 uCienD,uMgla; varying vec2 vU; varying vec3 vC, vP; void main(){ vec2 a=max(abs(vU)*1.25-.55,0.)/.62; float n=texture2D(uPedzel,vP.xz*.125).g-.5, d=length(a)+n*.55, od=distance(cameraPosition,vP), k=clamp((1.-d)*1.7,0.,1.)*vC.x*clamp((34.-od)/18.,0.,1.); gl_FragColor=vec4(uCienD*.22,k*.8);\n#include <colorspace_fragment>\n}`});
let MT;
export function materialy() {
  if (MT) return MT; const map = arkusz(), w = {vertexColors: true, map};
  const tk = S.malowany({name: 'miejsca_tkanina', vertexColors: true, side: T.DoubleSide, wind: {sila: .5, od: 0, do: 1}, przeswit: .5}) ;
  latka(tk, 'miejsca-tkanina', [['vertexShader', '#include <common>', 'attribute float falowanie;\n#include <common>'], ['vertexShader', 'smoothstep(WIATR_OD,WIATR_DO,position.y)', 'falowanie']]);
  return MT = {plama: cienie(), bryla: latka(S.malowany({name: 'miejsca', ...w, rim: .22}), 'miejsca', [['fragmentShader', DRG, 'vec2 uv=vMapUv+vec2(b.g*.012,b.r*.0035);'], ['fragmentShader', 'texture2D(map,uv,4.5)', 'texture2D(map,uv,2.6)']]), tkanina: tk, szyba: S.malowany({name: 'miejsca_szyba', vertexColors: true, szklo: true, side: T.DoubleSide}), zar: S.malowany({name: 'miejsca_zar', vertexColors: true, emissive: '#ff9a3c', emissiveIntensity: .5, side: T.DoubleSide}), napis: latka(materialNapisow(), 'miejsca-napis', [['fragmentShader', DRG, 'vec2 uv=vMapUv;'], ['fragmentShader', 'texture2D(map,uv,4.5)', 'texture2D(map,uv)']])};
}


const KAM = [[], [], []];
function ksztalt(nr, d) {
  const kd = d < 0 ? 2 : d; if (KAM[kd][nr]) return KAM[kd][nr]; const l = losy(nr * 37 + 5), g = d < 0 ? new T.OctahedronGeometry(1.12, 0).rotateY(nr) : new T.IcosahedronGeometry(1, d), p = g.attributes.position, v = new T.Vector3(), PL = Array.from({length: 11}, () => { const h = l() * 2 - 1, f = l() * TAU, q = sqrt(1 - h * h); return [cos(f) * q, sin(f) * q, h, .62 + l() * .26]; }); PL.push([0, 0, 1, .74]);
  const O = [], Nn = [], M = new Map(), a = new T.Vector3(), b = new T.Vector3(), kl = i => [0, 1, 2].map(q => round(O[i + q] * 500)).join();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); for (const [x, y, z, r] of PL) { const q = v.x * x + v.y * y + v.z * z; if (q > r) { v.x -= x * (q - r); v.y -= y * (q - r); v.z -= z * (q - r); } } O.push(v.x, v.y, v.z); }
  for (let i = 0; i < O.length; i += 9) { a.set(O[i + 3] - O[i], O[i + 4] - O[i + 1], O[i + 5] - O[i + 2]); b.set(O[i + 6] - O[i], O[i + 7] - O[i + 1], O[i + 8] - O[i + 2]); a.cross(b); const s = a.length(); a.normalize(); for (let k = 0; k < 3; k++) { Nn.push(a.x, a.y, a.z); const q = kl(i + k * 3), w = M.get(q) || M.set(q, [0, 0, 0]).get(q); w[0] += a.x * s; w[1] += a.y * s; w[2] += a.z * s; } }
  for (let i = 0; i < O.length; i += 3) { const w = M.get(kl(i)), s = hypot(...w) || 1; v.set(Nn[i] * .6 + w[0] / s * .55, Nn[i + 1] * .6 + w[1] / s * .55, Nn[i + 2] * .6 + w[2] / s * .55).normalize(); Nn[i] = v.x; Nn[i + 1] = v.y; Nn[i + 2] = v.z; }
  return KAM[kd][nr] = {O, Nn};
}


const nowy = () => ({p: [], n: [], u: [], c: [], i: [], w: []}), KOL = new Map();
export const kolor = c => { if (Array.isArray(c)) return c; let k = KOL.get(c); if (!k) { const q = new T.Color(c); KOL.set(c, k = [q.r, q.g, q.b]); } return k; };
const _a = new T.Vector3(), _b = new T.Vector3(), _c = new T.Vector3(), _d = new T.Vector3(), _e = new T.Vector3();
export class Zbior {
  
  constructor(nazwa, {zasieg = 280, bliz = 48, prog = 26, ziarno = ziarnoZ(nazwa)} = {}) { Object.assign(this, {nazwa, zasieg, bliz, prog, l: losy(ziarno), K: {baza: nowy()}, k: 'baza', M: new T.Matrix4(), ao: null, lampy: [], ognie: [], dymy: [], kolizje: []}); }
  
  kol(x, y, r) { const [a, b] = this.plan(x, y); this.kolizje.push({x: a, y: b, r, co: this.nazwa}); return this; }
  los(a = 0, b = 1) { return a + (b - a) * this.l(); }
  z(...L) { return L[floor(this.l() * L.length) % L.length]; }
  
  w(x, y, z, kat, f, {rx = 0, ry = 0, sk = 1} = {}) { const st = this.M; this.M = st.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx * RAD, ry * RAD, kat * RAD, 'ZXY')), Array.isArray(sk) ? new T.Vector3(...sk) : new T.Vector3(sk, sk, sk))); f(this); this.M = st; return this; }
  do_(kosz, f) { const s = this.k; this.k = kosz; this.K[kosz] ||= nowy(); f(this); this.k = s; return this; }
  blisko(f) { return this.do_('blisko', f); }
  
  daleko(f) { return this.do_('baza', f); }
  
  grunt(z, wys = .8, ile = .5) { this.ao = z == null ? null : [z, wys, ile]; return this; }
  punkt(x, y, z) { _e.set(x, y, z).applyMatrix4(this.M); if (this.kr) { const [p, q] = this.kr(_e.x, _e.y); _e.x = p; _e.y = q; } return new T.Vector3(_e.x - OX, _e.z, OY - _e.y); }
  plan(x, y, z = 0) { _e.set(x, y, z).applyMatrix4(this.M); return [_e.x, _e.y, _e.z]; }

  v(x, y, z, nx, ny, nz, u, f, pas, k, j = 1, fal = 0) {
    const b = this.K[this.k], e = this.M.elements, Z = e[2] * x + e[6] * y + e[10] * z + e[14], d = e[2] * nx + e[6] * ny + e[10] * nz; let X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], a = e[0] * nx + e[4] * ny + e[8] * nz, c = e[1] * nx + e[5] * ny + e[9] * nz; if (this.kr) { const [p, q, w] = this.kr(X, Y), C = cos(w), S = sin(w), a1 = a * C - c * S; c = a * S + c * C; a = a1; X = p; Y = q; }
    const s = 1 / (sqrt(a * a + c * c + d * d) || 1);
    b.p.push(X - OX, Z, OY - Y); b.n.push(a * s, d * s, -c * s); b.u.push(u / 4, (pas + .08 + .84 * f) / 16); if (this.ao) j *= mix(this.ao[2], 1, gl((Z - this.ao[0]) / this.ao[1])); b.c.push(k[0] * j, k[1] * j, k[2] * j); if (this.k === 'tkanina') b.w.push(fal); return b.p.length / 3 - 1;
  }
  
  wzdluz(sp, f) { const st = this.kr; this.kr = (s, y) => { const q = sp.w(ogr(s, 0, sp.dl)), d = s < 0 ? s : s > sp.dl ? s - sp.dl : 0, c = cos(q.kat), i = sin(q.kat); return [q.x + c * d - i * y, q.y + i * d + c * y, q.kat]; }; f(this); this.kr = st; return this; }
  tr(a, b, c) { this.K[this.k].i.push(a, b, c); }
  ton(o) { if (this.gruby) return this._t ?? 1; const v = 1 + (this.l() - .5) * (o.j ?? .16); this._t ??= v; return v; }
  
  osobno(f, g) { if (this.k !== 'baza' || this.gl) { (this.gruby ? g : f)?.(this); return this; } this.gl = 1; f(this); if (g) this._prosto(() => g(this)); this.gl = 0; return this; }
  _prosto(g) { const l = this.l, k = this.k; this.l = losy(7); this.k = 'zdala'; this.K.zdala ||= nowy(); this.gruby = 1; g(); this.gruby = 0; this.k = k; this.l = l; }
  
  quad(a, b, c, d, o = {}) {
    const t = o.t || 'gladkie', pas = P[t], k = kolor(o.c || '#ccc'), j = o.ton ?? this.ton(o); _a.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); _b.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]); let lu = _a.length(); const lv = _b.length(); if (lu < 1e-4) { _a.set(c[0] - d[0], c[1] - d[1], c[2] - d[2]); lu = _a.length(); } _c.crossVectors(_a, _b).normalize();
    const obr = o.obr ?? (lv > lu * 1.3 && !NAT[t]), rz = this.gruby ? 1 : o.rz || (NAT[t] ? max(1, round((obr ? lu : lv) / NAT[t])) : 1), [n0, m0] = this.gruby ? [1, 1] : o.n || [1, 1], nu = obr ? max(n0, rz) : n0, nv = obr ? m0 : max(m0, rz), u0 = this.l() * 4, X = _c.x, Y = _c.y, Z = _c.z, [cd, cg] = o.ciem || [1, 1];
    for (const s of o.dwa ? [1, -1] : [1]) for (let q = 0; q < nv; q++) for (let i = 0; i < nu; i++) {
      const xm = (i + .5) / nu, ym = (q + .5) / nv, I = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([e, g]) => { const x = (i + e) / nu, y = (q + g) / nv, p = z => mix(mix(a[z], b[z], x), mix(d[z], c[z], x), y), u = u0 + (obr ? y * lv : x * lu), f = obr ? x * rz - floor(xm * rz) : 1 - (y * rz - floor(ym * rz)); return this.v(p(0), p(1), p(2), X * s, Y * s, Z * s, u, f, pas, k, j * mix(cd, cg, y), o.fal ? o.fal(x, y) : 0); });
      if (s > 0) { this.tr(I[0], I[1], I[2]); this.tr(I[0], I[2], I[3]); } else { this.tr(I[0], I[2], I[1]); this.tr(I[0], I[3], I[2]); }
    } return this;
  }
  
  wiel(L, o = {}) {
    const k = kolor(o.c || '#ccc'), pas = P[o.t || 'gladkie'], j = o.ton ?? this.ton(o); _a.set(L[1][0] - L[0][0], L[1][1] - L[0][1], L[1][2] - L[0][2]); let n = null; for (let i = 2; i < L.length; i++) { _b.set(L[i][0] - L[0][0], L[i][1] - L[0][1], L[i][2] - L[0][2]); _c.crossVectors(_a, _b); if (_c.lengthSq() > 1e-12) { _c.normalize(); n = [_c.x, _c.y, _c.z]; break; } } if (!n) return this;
    const pl = abs(n[2]) > .7, zs = L.map(p => pl ? p[1] : p[2]), z0 = min(...zs), zr = max(1e-3, max(...zs) - z0); for (const s of o.dwa ? [1, -1] : [1]) { const I = L.map((p, i) => this.v(...p, n[0] * s, n[1] * s, n[2] * s, pl ? p[0] : p[0] + p[1], 1 - (zs[i] - z0) / max(zr, .3), pas, k, j)); for (let i = 1; i < I.length - 1; i++) s > 0 ? this.tr(I[0], I[i], I[i + 1]) : this.tr(I[0], I[i + 1], I[i]); } return this;
  }
  /** Prostopadloscian: srodek podstawy, wymiary. o.spod z dolem; o.rz,rx,ry obroty; o.zw=[kx,ky] zwezenie gory; o.pom='prtlg' pominiete sciany (przod -y, prawa +x, tyl +y, lewa -x, gora); o.gora opcje wierzchu */
  box(x, y, z, dx, dy, dz, o = {}) {
    if (o.rz || o.rx || o.ry) { const {rz = 0, rx = 0, ry = 0, ...r} = o; return this.w(x, y, z, rz, () => this.box(0, 0, 0, dx, dy, dz, r), {rx, ry}); }
    const a = dx / 2, b = dy / 2, [kx, ky] = o.zw || [1, 1], A = a * kx, B = b * ky, h = z + dz, p = o.pom || '', q = {...o, ton: o.ton ?? this.ton(o)}, D = [[x - a, y - b, z], [x + a, y - b, z], [x + a, y + b, z], [x - a, y + b, z]], G = [[x - A, y - B, h], [x + A, y - B, h], [x + A, y + B, h], [x - A, y + B, h]];
    if (!p.includes('p')) this.quad(D[0], D[1], G[1], G[0], q); if (!p.includes('r')) this.quad(D[1], D[2], G[2], G[1], q); if (!p.includes('t')) this.quad(D[2], D[3], G[3], G[2], q); if (!p.includes('l')) this.quad(D[3], D[0], G[0], G[3], q); if (!p.includes('g')) this.quad(G[0], G[1], G[2], G[3], {...q, ...(o.gora || {})}); if (o.spod) this.quad(D[3], D[2], D[1], D[0], {...q, ciem: [.6, .6]}); return this;
  }
  
  fbox(x, y, z, dx, dy, dz, f, o = {}) {
    if (o.rz || o.rx || o.ry) { const {rz = 0, rx = 0, ry = 0, ...r} = o; return this.w(x, y, z, rz, () => this.fbox(0, 0, 0, dx, dy, dz, f, r), {rx, ry}); }
    const a = dx / 2, b = dy / 2, h = dz, t0 = this.ton(o), q = {...o, ton: t0}, kr = {...q, t: 'gladkie', ton: t0 * 1.16}, V = (sx, sy, sz, os) => [x + sx * (a - (os === 0 ? 0 : f)), y + sy * (b - (os === 1 ? 0 : f)), z + h / 2 + sz * (h / 2 - (os === 2 ? 0 : f))];
    const sc = (os, s) => { const [i, j] = [[1, 2], [2, 0], [0, 1]][os], K = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, w]) => { const e = [0, 0, 0]; e[os] = s; e[i] = u; e[j] = w; return V(...e, os); }); s > 0 ? this.quad(K[0], K[1], K[2], K[3], q) : this.quad(K[1], K[0], K[3], K[2], q); };
    for (const os of [0, 1, 2]) for (const s of [1, -1]) if (!(os === 2 && s < 0 && !o.spod)) sc(os, s);
    const e4 = (A, B, C, D, sr) => { _a.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); _b.set(D[0] - A[0], D[1] - A[1], D[2] - A[2]); _c.crossVectors(_a, _b); _c.x * sr[0] + _c.y * sr[1] + _c.z * sr[2] > 0 ? this.quad(A, B, C, D, kr) : this.quad(B, A, D, C, kr); };
    for (const [i, j, k] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of [1, -1]) for (const t of [1, -1]) { if (!o.spod && ((i === 2 && s < 0) || (j === 2 && t < 0))) continue; const pt = (os, w) => { const e = [0, 0, 0]; e[i] = s; e[j] = t; e[k] = w; return V(...e, os); }, sr = [0, 0, 0]; sr[i] = s; sr[j] = t; e4(pt(i, -1), pt(i, 1), pt(j, 1), pt(j, -1), sr); }
    for (const s of [1, -1]) for (const t of [1, -1]) for (const u of [1, -1]) { if (u < 0 && !o.spod) continue; const A = V(s, t, u, 0), B = V(s, t, u, 1), C = V(s, t, u, 2); s * t * u > 0 ? this.wiel([A, B, C], kr) : this.wiel([A, C, B], kr); } return this;
  }
  
  profil(L, y0, y1, o = {}) {
    const q = {...o, ton: this.ton(o)}, n = L.length, sc = o.sciecie || 0, sr = L.reduce((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0]), W = L.map(p => sc ? [p[0] + Math.sign(sr[0] - p[0]) * min(sc, abs(sr[0] - p[0])), p[1] + Math.sign(sr[1] - p[1]) * min(sc, abs(sr[1] - p[1]))] : p), trz = T.ShapeUtils.triangulateShape(L.map(p => new T.Vector2(p[0], p[1])), []), k = kolor(o.c || '#ccc'), pas = P[o.tb || o.t || 'gladkie'];
    for (const [y, s] of [[y0, -1], [y1, 1]]) { const I = W.map(p => this.v(p[0], y, p[1], 0, s, 0, p[0], ogr(.5 - (p[1] - sr[1]) * .6), pas, k, q.ton)); for (const [a, b, c] of trz) s < 0 ? this.tr(I[a], I[b], I[c]) : this.tr(I[a], I[c], I[b]); }
    const a0 = y0 + sc, a1 = y1 - sc; for (let i = 0; i < n; i++) { const A = L[i], B = L[(i + 1) % n], C = W[i], D = W[(i + 1) % n], e = o.krawedzie?.[i] ? {...q, ...o.krawedzie[i]} : q; if (e.brak) continue; this.quad([A[0], a0, A[1]], [A[0], a1, A[1]], [B[0], a1, B[1]], [B[0], a0, B[1]], {...e, obr: e.obr ?? false}); if (sc) { const kr = {...q, t: 'gladkie', ton: q.ton * 1.14}; this.quad([D[0], y0, D[1]], [C[0], y0, C[1]], [A[0], a0, A[1]], [B[0], a0, B[1]], kr); this.quad([C[0], y1, C[1]], [D[0], y1, D[1]], [B[0], a1, B[1]], [A[0], a1, A[1]], kr); } } return this;
  }
  /** Belka o przekroju g x g2 od a do b; pasek 'belka' daje przetarte krawedzie. o.kon kolor czola, o.bezk bez czol */
  belka(a, b, g, o = {}, g2 = g) {
    _a.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const L = _a.length(); if (L < 1e-3) return this; _a.divideScalar(L); _b.set(0, 0, 1); if (abs(_a.z) > .92) _b.set(cos((o.bok || 0) * RAD), sin((o.bok || 0) * RAD), 0); _c.crossVectors(_b, _a).normalize(); _b.crossVectors(_a, _c).normalize();
    const p = (e, i, j) => [e[0] + _c.x * i * g / 2 + _b.x * j * g2 / 2, e[1] + _c.y * i * g / 2 + _b.y * j * g2 / 2, e[2] + _c.z * i * g / 2 + _b.z * j * g2 / 2], K = [[1, -1], [1, 1], [-1, 1], [-1, -1]].map(([i, j]) => [p(a, i, j), p(b, i, j)]), q = {t: 'belka', ...o, ton: this.ton(o), obr: false, rz: 1};
    for (let i = 0; i < 4; i++) { const [A, B] = K[i], [D, C] = K[(i + 1) % 4]; this.quad(B, A, D, C, q); } if (!o.bezk) { const kon = {...q, t: 'gladkie', ton: q.ton * 1.12, c: o.kon || o.c}; this.quad(K[0][0], K[3][0], K[2][0], K[1][0], kon); this.quad(K[3][1], K[0][1], K[1][1], K[2][1], kon); } return this;
  }
  
  rura(L, r, n = 7, o = {}) {
    const R = typeof r === 'function' ? r : Array.isArray(r) ? t => { const i = min(r.length - 2, floor(t * (r.length - 1))), f = t * (r.length - 1) - i; return mix(r[i], r[i + 1], f); } : () => r, pas = P[o.t || 'gladkie'], k = kolor(o.c || '#888'), j = this.ton(o), m = L.length, u0 = this.l() * 4, V = L.map(p => new T.Vector3(...p)), t = new T.Vector3(), N = new T.Vector3(), B = new T.Vector3(), I = [], fz = o.faza || 0; let W = null, s = 0;
    for (let i = 0; i < m; i++) {
      t.copy(V[min(m - 1, i + 1)]).sub(V[max(0, i - 1)]).normalize(); if (!W) W = abs(t.z) > .9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 0, 1); N.copy(W).addScaledVector(t, -W.dot(t)).normalize(); W = N.clone(); B.crossVectors(t, N); if (i) s += V[i].distanceTo(V[i - 1]);
      const ra = R(i / (m - 1)), w = [], pt = (q, r) => { const a = (q + fz) / n * TAU, c = cos(a), d = sin(a); return [N.x * c + B.x * d, N.y * c + B.y * d, N.z * c + B.z * d, r]; }; for (let q = 0; q <= n; q++) { const [x, y, z] = pt(q); w.push(this.v(V[i].x + x * ra, V[i].y + y * ra, V[i].z + z * ra, x, y, z, u0 + s, abs(q / n * 2 - 1), pas, k, j)); } I.push(w);
      if (i) for (let q = 0; q < n; q++) { const a = I[i - 1][q], b = I[i - 1][q + 1], c = I[i][q + 1], d = I[i][q]; this.tr(a, b, c); this.tr(a, c, d); }
      if (!o.bezk && (i === 0 || i === m - 1) && ra > .004) { const z = i ? 1 : -1, kk = kolor(o.kon || o.c || '#888'), sr = this.v(V[i].x, V[i].y, V[i].z, t.x * z, t.y * z, t.z * z, 0, .5, 0, kk, j * .92), O = []; for (let q = 0; q < n; q++) { const [x, y, e] = pt(q); O.push(this.v(V[i].x + x * ra, V[i].y + y * ra, V[i].z + e * ra, t.x * z, t.y * z, t.z * z, q, .8, 0, kk, j * 1.06)); } for (let q = 0; q < n; q++) z > 0 ? this.tr(sr, O[q], O[(q + 1) % n]) : this.tr(sr, O[(q + 1) % n], O[q]); }
    } return this;
  }
  bal(a, b, r, o = {}, r2 = r, n = 7) { return this.rura([a, b], [r, r2], n, {t: 'kora', kon: '#d8b27c', ...o}); }
  
  tocz(x, y, z, L, n = 12, o = {}) {
    const k = kolor(o.c || '#ccc'), pas = P[o.t || 'gladkie'], j0 = this.ton(o), fz = (o.faza || 0) * RAD, [sx, sy] = o.sp || [1, 1], O = q => { const a = q / n * TAU + fz; return [cos(a), sin(a)]; }, nn = q => { const u = L[q], v = L[q + 1]; if (!u || !v) return null; const h = hypot(v[1] - u[1], v[0] - u[0]) || 1; return [(v[1] - u[1]) / h, (u[0] - v[0]) / h]; };
    for (let i = 0; i < L.length - 1; i++) {
      const [r0, z0, c0] = L[i], [r1, z1] = L[i + 1], kk = c0 ? kolor(c0) : k; if (r0 < 1e-4 && r1 < 1e-4) continue;
      if (o.plaskie) { for (let q = 0; q < n; q++) { const [a, b] = O(q), [c, e] = O(q + 1), D = [[a * r0 * sx + x, b * r0 * sy + y, z + z0], [c * r0 * sx + x, e * r0 * sy + y, z + z0], [c * r1 * sx + x, e * r1 * sy + y, z + z1], [a * r1 * sx + x, b * r1 * sy + y, z + z1]], w = {...o, c: kk, ton: j0 * (1 + ((q * 7) % 3 - 1) * .03)}; if (r1 < 1e-4) this.wiel([D[0], D[1], D[2]], w); else if (r0 < 1e-4) this.wiel([D[0], D[2], D[3]], w); else this.quad(...D, w); } continue; }
      const m1 = nn(i), usr = m => { if (!m || m[0] * m1[0] + m[1] * m1[1] < .6) return m1; const r = [m[0] + m1[0], m[1] + m1[1]], s = hypot(...r) || 1; return [r[0] / s, r[1] / s]; }, n0 = usr(nn(i - 1)), n1 = usr(nn(i + 1)), W = [];
      for (let q = 0; q <= n; q++) { const [a, b] = O(q), u = q / n * TAU * max(r0, r1); W.push([this.v(a * r0 * sx + x, b * r0 * sy + y, z + z0, a * n0[0] / sx, b * n0[0] / sy, n0[1], u, 1, pas, kk, j0), this.v(a * r1 * sx + x, b * r1 * sy + y, z + z1, a * n1[0] / sx, b * n1[0] / sy, n1[1], u, 0, pas, kk, j0)]); }
      for (let q = 0; q < n; q++) { if (r0 > 1e-4) this.tr(W[q][0], W[q + 1][0], W[q + 1][1]); if (r1 > 1e-4) this.tr(W[q][0], W[q + 1][1], W[q][1]); }
    } return this;
  }
  walec(x, y, z, r, h, n = 12, o = {}, r2 = r) { this.tocz(x, y, z, [[r, 0], [r2, h]], n, o); return this.tocz(x, y, z, [[r2, h], [0, h]], n, {...o, t: 'gladkie', ...(o.gora ? {c: o.gora} : {})}); }
  
  os(x, y, z, L, n, o = {}) { return this.w(x, y, z, 0, () => this.tocz(0, 0, 0, L, n, o), {rx: -90}); }
  
  glaz(x, y, z, rx, ry = rx, rz = rx * .75, o = {}) {
    if (o.lod) { const q = {...o, lod: 0, kat: o.kat ?? this.l() * 360, c: o.c || this.z('#9a958c', '#8d8a86', '#a89f92', '#7f8486', '#a3907f'), nr: floor(this.l() * 10) % 10}; this.blisko(() => this.glaz(x, y, z, rx, ry, rz, {...q, d: 1})); return this.daleko(() => this.glaz(x, y, z - rz * .02, rx * .93, ry * .93, rz * .93, {...q, d: 0})); }
    if (!this.gruby) this._k = [o.nr, o.kat]; const {O, Nn} = ksztalt(o.nr ?? floor(this.l() * 10) % 10, o.d ?? 1), a = (o.kat ?? this.l() * 360) * RAD, c = cos(a), s = sin(a), k = kolor(o.c || this.z('#9a958c', '#8d8a86', '#a89f92', '#7f8486', '#a3907f')), m = kolor(o.cm || '#64803a'), j = this.ton({j: o.j ?? .22}), pas = P[o.t || 'kamien'], q = [0, 0, 0];
    for (let i = 0; i < O.length; i += 3) { const X = O[i] * rx, Y = O[i + 1] * ry, nx = Nn[i] / rx, ny = Nn[i + 1] / ry, nz = Nn[i + 2] / rz, d = hypot(nx, ny, nz), h = O[i + 2], f = o.mech ? gl((nz / d - .2 + O[i] * O[i + 1] * .8) / .45) * o.mech : 0; for (let e = 0; e < 3; e++) q[e] = mix(k[e], m[e], f); this.v(x + X * c - Y * s, y + X * s + Y * c, z + h * rz, nx * c - ny * s, nx * s + ny * c, nz, (O[i] + O[i + 1] * .5) * rx + 3, h * .5 + .5, pas, q, j * mix(.72, 1.06, gl(h * .5 + .5))); if (i % 9 === 6) { const n = this.K[this.k].p.length / 3; this.tr(n - 3, n - 2, n - 1); } } return this;
  }
  
  lico(a, b, z0, h, w = .42, o = {}) {
    const L = hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = uy, ny = -ux, H = typeof h === 'function' ? h : () => h, K = o.kol || ['#a39b8e', '#8f8b86', '#b0a490', '#868a8a', '#a58d78', '#978f7c'], hm = max(...Array.from({length: 25}, (_, i) => H(L * i / 24))), G = o.gr ?? .09, pasek = P[o.t || 'kamien'], mch = kolor('#64803a');
    for (let z = z0, r = 0; z < z0 + hm; r++) {
      const hr = w * this.los(.62, .9); let s = r % 2 ? -w * .4 : 0; while (s < L) {
        const d = w * this.los(.7, 1.55), s0 = max(0, s + .02), s1 = min(L, s + d - .02), g = H((s0 + s1) / 2); s += d; if (s1 - s0 < .09 || z + hr * .55 > z0 + g || o.bez?.((s0 + s1) / 2, z - z0 + hr / 2)) continue;
        const q0 = w * (o.dziko ? .17 : .09), jx = () => this.los(-.5, .5) * q0, zz = min(z + hr, z0 + g + .04), zm = (z + zz) / 2, wy = this.los(.02, .07), R = o.dziko ? [[s0 + .05 + jx(), z + jx() * .7], [s1 - .05 + jx(), z + jx() * .7], [s1 + wy, zm + jx()], [s1 - .07 + jx(), zz + jx() * .7], [s0 + .07 + jx(), zz + jx() * .7], [s0 - wy, zm + jx()]] : [[s0 + jx(), z + .015 + jx() * .5], [s1 + jx(), z + .015 + jx() * .5], [s1 + jx(), zz - .015 + jx() * .5], [s0 + jx(), zz - .015 + jx() * .5]], m = R.length, cs = (s0 + s1) / 2, cz = zm, f = o.dziko ? .55 : .62, gb = G * this.los(.6, 1.35), kk = kolor(K[floor(this.l() * K.length) % K.length]), md = o.mech && this.l() < o.mech ? this.los(.3, .8) : 0, j = this.ton({j: .3}), t = [0, 1, 2].map(e => mix(kk[e], mch[e], md)), pt = (q, wy) => [a[0] + ux * q[0] + nx * wy, a[1] + uy * q[0] + ny * wy, q[1]], O = [], I = [];
        R.forEach(q => { const si = ogr((q[0] - cs) / (s1 - s0) * 2.2, -1, 1), sj = ogr((q[1] - cz) / hr * 2.2, -1, 1); O.push(this.v(...pt(q, 0), nx * .55 + ux * si * .6, ny * .55 + uy * si * .6, sj * .6, q[0], .5 - sj * .45, pasek, t, j * .55)); I.push(this.v(...pt([cs + (q[0] - cs) * f, cz + (q[1] - cz) * f], gb), nx + ux * si * .3, ny + uy * si * .3, sj * .3, q[0], .5 - sj * .25, pasek, t, j * (1 + sj * .07))); });
        for (let i = 1; i < m - 1; i++) this.tr(I[0], I[i], I[i + 1]); for (let i = 0; i < m; i++) { const e = (i + 1) % m; this.tr(O[i], O[e], I[e]); this.tr(O[i], I[e], I[i]); }
      } z += hr;
    } return this;
  }
  
  poklad(sp, w, f, o = {}) {
    const {krok = .19, gr = .05, c = '#a5815a', od = 0, do: ko = sp.dl} = o; this.blisko(() => { for (let s = od + krok / 2; s < ko; s += krok) { const p = sp.w(s), n = atan2(f(min(ko, s + .1)) - f(max(od, s - .1)), min(ko, s + .1) - max(od, s - .1)); this.w(p.x, p.y, f(s) + this.los(-.004, .006), p.kat / RAD + this.los(-.7, .7), () => this.box(0, this.los(-.03, .03), -gr, krok - .022, w + this.los(-.07, .05), gr, {t: 'belka', c, j: .3, obr: true, rz: 1}), {ry: -n / RAD}); } });
    this.daleko(() => this.wstega(sp, w, s => f(s) - .035, {c, t: 'deski', od, do: ko})); return this;
  }
  
  wstega(sp, w, f, o = {}) { const od = o.od || 0, ko = o.do ?? sp.dl, n = max(1, ceil((ko - od) / (o.krok || 3))), Q = Array.from({length: n + 1}, (_, i) => { const s = od + (ko - od) * i / n, p = sp.w(s), z = f(s), a = sin(p.kat) * w / 2, b = cos(p.kat) * w / 2; return [[p.x + a, p.y - b, z], [p.x - a, p.y + b, z]]; }), g = o.gr || .12, dn = p => [p[0], p[1], p[2] - g]; for (let i = 0; i < n; i++) { const [a, d] = Q[i], [b, c] = Q[i + 1]; this.quad(a, b, c, d, o); this.quad(dn(a), dn(b), b, a, {...o, rz: 1}); this.quad(dn(c), dn(d), d, c, {...o, rz: 1}); } return this; }
  
  strzecha(a, b, c, d, o = {}) {
    const n = o.warstwy || 4, k = kolor(o.c || '#b99a5c'), gr = o.gr || .13, seg = o.seg || max(3, round(hypot(b[0] - a[0], b[1] - a[1]) / .7)), dn = _d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(_e.set(d[0] - a[0], d[1] - a[1], d[2] - a[2])).normalize().toArray(), pt = (x, y, w) => [0, 1, 2].map(e => mix(mix(a[e], b[e], x), mix(d[e], c[e], x), y) + dn[e] * w);
    for (let i = 0; i < n; i++) { const y0 = i / n, y1 = min(1, (i + 1) / n + .06), sz = this.los(.88, 1.06), kol = k.map((v, e) => v * sz * [1, 1 - .05 * (i % 2), .9][e]), E = Array.from({length: seg + 1}, (_, q) => [q / seg, y0 + this.los(-.03, .025)]); for (let q = 0; q < seg; q++) { const [x0, e0] = E[q], [x1, e1] = E[q + 1]; this.quad(pt(x0, e0, gr), pt(x1, e1, gr), pt(x1, y1, .03), pt(x0, y1, .03), {t: 'trzcina', c: kol, rz: 1, obr: false, j: .1}); const w = i ? .02 : -.04; this.quad(pt(x0, e0 + .012, w), pt(x1, e1 + .012, w), pt(x1, e1, gr), pt(x0, e0, gr), {t: 'trzcina', c: kol, rz: 1, obr: false, ciem: [.42, .7]}); } }
    return this.quad(pt(1, 0, -.04), pt(0, 0, -.04), pt(0, 1, -.04), pt(1, 1, -.04), {c: '#8f7344', t: 'trzcina', rz: 2}).quad(pt(1, 1, -.04), pt(0, 1, -.04), pt(0, 1, .07), pt(1, 1, .07), {c: k, t: 'trzcina', rz: 1});
  }
  
  plotno(a, b, c, d, o = {}) { return this.do_('tkanina', () => this.quad(a, b, c, d, {t: 'gladkie', n: [o.nu || 4, o.nv || 2], obr: false, fal: x => x, ...o})); }
  szyba(a, b, c, d, o = {}) { return this.do_('szyba', () => this.quad(a, b, c, d, {c: '#5d7480', ...o})); }
  
  obraz(a, b, c, d, r, o = {}) { return this.do_('napis', () => { const e = this.K.napis, n = e.p.length / 3; this.quad(a, b, c, d, {c: '#fff', j: .04, ...o}); [[r[0], r[3]], [r[2], r[3]], [r[2], r[1]], [r[0], r[1]]].forEach(([u, v], i) => { for (let q = n; q < e.p.length / 3; q += 4) { e.u[(q + i) * 2] = u; e.u[(q + i) * 2 + 1] = v; } }); }); }
  
  zar(f, x, y, z, o = {}) { this.do_('zar', f); if (x != null) this.lampy.push({p: this.punkt(x, y, z), kolor: '#ffb45e', r: 6, moc: 1, ...o}); return this; }
  ogien(x, y, z, sk = 1, o = {}) { this.ognie.push({p: this.punkt(x, y, z), sk, ...o}); return this; }
  dym(x, y, z, sk = 1, o = {}) { if (o.ile !== 0) this.dymy.push({p: this.punkt(x, y, z), sk, ...o}); return this; }
  
  plama(x, y, rx, ry, kat = 0, moc = .75) { const n = 4, I = [], [cx, cy] = this.plan(x, y), e = this.M.elements, w = atan2(e[1], e[0]) + kat * RAD, c = cos(w), s = sin(w); this.do_('plama', () => { const b = this.K.plama; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, v = j / n * 2 - 1, X = cx + (u * rx * c - v * ry * s) * 1.25, Y = cy + (u * rx * s + v * ry * c) * 1.25; b.p.push(X - OX, GRUNT(X, Y) + .025, OY - Y); b.n.push(0, 1, 0); b.u.push(u, v); b.c.push(moc, min(rx, ry), 0); I.push(b.p.length / 3 - 1); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = I[j * (n + 1) + i], d = I[j * (n + 1) + i + 1], f = I[(j + 1) * (n + 1) + i], g = I[(j + 1) * (n + 1) + i + 1]; b.i.push(a, d, g, a, g, f); } }); return this; }
}

const uprosc = (L, tol) => { const dl = L.length; if (dl < 3) return L; const A = L[0], B = L[dl - 1], x = B[0] - A[0], y = B[1] - A[1], l = hypot(x, y); let k = 0, m = -1; for (let i = 1; i < dl - 1; i++) { const p = L[i], d = l < 1e-6 ? hypot(p[0] - A[0], p[1] - A[1]) : abs((p[0] - A[0]) * y - (p[1] - A[1]) * x) / l; if (d > m) { m = d; k = i; } } return m <= tol ? [A, B] : [...uprosc(L.slice(0, k + 1), tol), ...uprosc(L.slice(k), tol).slice(1)]; };
const roz = (a, b) => hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
const PROSTO = {
  quad(f, a, b, c, d, o) { return max(roz(a, b), roz(c, d)) * max(roz(a, d), roz(b, c)) > .035 && f.call(this, a, b, c, d, o); },
  wiel(f, L, o) { return L.some(p => roz(p, L[0]) > .3) && f.call(this, L, o); },
  box(f, x, y, z, a, b, c, o = {}) { const [p, q] = [a, b, c].sort((i, j) => j - i); return p > .2 && p * q > .04 && f.call(this, x, y, z, a, b, c, {...o, spod: o.spod && a * b > .8}); },
  fbox(f, x, y, z, a, b, c, _, o = {}) { const [p, q] = [a, b, c].sort((i, j) => j - i); return p > .2 && p * q > .04 && this.box(x, y, z, a, b, c, {...o, spod: o.spod && a * b > .8}); },
  profil(f, L, a, b, o = {}) { const Q = o.krawedzie ? L : uprosc([...L, L[0]], .05).slice(0, -1), q = Q.length > 2 ? Q : L, s = q.map(p => p[0]), t = q.map(p => p[1]); return max(max(...s) - min(...s), max(...t) - min(...t)) > .3 && f.call(this, q, a, b, {...o, sciecie: 0}); },
  belka(f, a, b, g, o = {}, g2 = g) { const w = max(g, g2), l = roz(a, b); return w > .04 && w * l > .055 && (w < .1 ? this.rura([a, b], w * .56, 3, {...o, t: o.t || 'belka', bezk: 1}) : f.call(this, a, b, g, {...o, bezk: w * w < .05}, g2)); },
  rura(f, L, r, n = 7, o = {}) { const m = L.length, R = typeof r === 'function' ? r : Array.isArray(r) ? t => { const i = min(r.length - 2, floor(t * (r.length - 1))); return mix(r[i], r[i + 1], t * (r.length - 1) - i); } : () => r, rm = max(...L.map((_, i) => R(i / (m - 1)))); let l = 0; for (let i = 1; i < m; i++) l += roz(L[i], L[i - 1]); if (rm < .028 || rm * l < .03) return false; const prosta = m === 3 && hypot((L[0][0] + L[2][0]) / 2 - L[1][0], (L[0][1] + L[2][1]) / 2 - L[1][1], (L[0][2] + L[2][2]) / 2 - L[1][2]) < .12, ile = prosta ? 2 : min(m, m > 8 ? 5 : m > 4 ? 4 : m), W = Array.from({length: ile}, (_, i) => round(i * (m - 1) / (ile - 1))); return f.call(this, W.map(i => L[i]), W.map(i => R(i / (m - 1))), min(n, rm > .25 ? 7 : rm > .13 ? 5 : rm > .06 ? 4 : 3), {...o, bezk: o.bezk || rm < .12}); },
  tocz(f, x, y, z, L, n = 12, o = {}) { const rm = max(...L.map(p => p[0])), h = max(...L.map(p => p[1])) - min(...L.map(p => p[1])); if (rm < .07 || (rm < .16 && h < .1)) return false; const barwne = L.some(p => p[2]), Q = barwne ? L : uprosc(L, max(.02, rm * .13)); return f.call(this, x, y, z, Q, o.plaskie ? n : min(n, rm > 1.2 ? 12 : rm > .5 ? 8 : rm > .2 ? 7 : 5), o); },
  glaz(f, x, y, z, a, b = a, c = a * .75, o = {}) { return max(a, b, c) > .27 && f.call(this, x, y, z - (o.lod ? c * .02 : 0), a * .95, b * .95, c * .95, {...o, lod: 0, d: -1, c: o.c || '#938d84', nr: this._k?.[0], kat: this._k?.[1] ?? o.kat}); },
  wstega(f, sp, w, g, o = {}) { return f.call(this, sp, w, g, {...o, krok: max(o.krok || 3, 6)}); },
  strzecha(f, a, b, c, d, o = {}) { const n = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(new T.Vector3(d[0] - a[0], d[1] - a[1], d[2] - a[2])).normalize().multiplyScalar(.1), u = p => [p[0] + n.x, p[1] + n.y, p[2] + n.z], q = {t: 'trzcina', c: o.c || '#b99a5c', ton: .98}; this.quad(u(a), u(b), u(c), u(d), {...q, dwa: 1}); return this.quad([a[0], a[1], a[2] - .05], [b[0], b[1], b[2] - .05], u(b), u(a), {...q, ton: .62}); },
};
for (const [n, g] of Object.entries(PROSTO)) { const f = Zbior.prototype[n]; Zbior.prototype[n] = function (...a) { if (this.k !== 'baza' || this.gl) { if (this.gruby && n !== 'quad' && n !== 'wiel') { g.call(this, f, ...a); return this; } return f.apply(this, a); } this.gl = 1; this._t = this._k = null; f.apply(this, a); this._prosto(() => g.call(this, f, ...a)); this.gl = 0; return this; }; }


const BOK = 16, CIEN = 40, DALPLAM = 36, wsp = new T.Vector3(), _p = new T.Matrix4(), _f = new T.Frustum(), _ku = new T.Sphere(), _kier = new T.Vector3();

export class Widok {
  constructor(L) {
    this.g = new T.Group(); this.g.name = 'miejsca_widok'; this.S = {}; this.kaw = []; this.nowe = true; this.k0 = new T.Vector3(1e9, 0, 0); this.d0 = new T.Vector3(); this.licz = 0; this.skala = 1; const D = {};
    const ile = {}; for (const z of L) for (const [n, b] of Object.entries(z.K)) if (b.i.length) ile[n] = (ile[n] || 0) + b.p.length / 3;
    for (const n in ile) D[n] = {p: new Float32Array(ile[n] * 3), n: new Int8Array(ile[n] * 4), u: new Float32Array(ile[n] * 2), c: new Float32Array(ile[n] * 3), w: n === 'tkanina' ? new Float32Array(ile[n]) : null, o: 0};
    for (const z of L) {
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const b of Object.values(z.K)) for (let i = 0; i < b.p.length; i += 3) { const x = b.p[i], y = b.p[i + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (x1 < x0) continue; const duzy = max(x1 - x0, y1 - y0) > BOK * 1.45, M = new Map(), daj = k => { let q = M.get(k); if (!q) M.set(k, q = {nazwa: z.nazwa, box: new T.Box3(), zasieg: z.zasieg, bliz: z.bliz, prog: min(z.prog, z.zasieg), I: {}}); return q; };
      for (const [n, b] of Object.entries(z.K)) { if (!b.i.length) continue; const d = D[n], o = d.o, nv = b.p.length / 3; d.p.set(b.p, o * 3); d.u.set(b.u, o * 2); d.c.set(b.c, o * 3); if (d.w) d.w.set(b.w, o); for (let i = 0; i < nv; i++) for (let e = 0; e < 3; e++) d.n[(o + i) * 4 + e] = round(b.n[i * 3 + e] * 127); d.o += nv;
        if (!duzy) { const q = daj(0), l = Uint32Array.from(b.i); for (let i = 0; i < l.length; i++) l[i] += o; q.I[n] = l; for (let i = 0; i < b.p.length; i += 3) q.box.expandByPoint(wsp.set(b.p[i], b.p[i + 1], b.p[i + 2])); continue; }
        for (let t = 0; t < b.i.length; t += 3) { const i = b.i[t] * 3, j = b.i[t + 1] * 3, k = b.i[t + 2] * 3, q = daj(floor((b.p[i] + b.p[j] + b.p[k]) / 3 / BOK) * 4099 + floor((b.p[i + 2] + b.p[j + 2] + b.p[k + 2]) / 3 / BOK)), l = q.I[n] ||= []; for (const e of [i, j, k]) { l.push(e / 3 + o); q.box.expandByPoint(wsp.set(b.p[e], b.p[e + 1], b.p[e + 2])); } } }
      for (const q of M.values()) { q.ku = q.box.getBoundingSphere(new T.Sphere()); for (const n in q.I) if (Array.isArray(q.I[n])) q.I[n] = Uint32Array.from(q.I[n]); this.kaw.push(q); } z.K = {baza: nowy()};
    }
    if (D.zdala) D.cien = D.zdala; const Mt = materialy(); for (const [n, b] of Object.entries(D)) {
      let g; if (n === 'cien') { g = new T.BufferGeometry(); g.setAttribute('position', this.S.zdala.g.attributes.position); } else { g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(b.p, 3)); if (n !== 'plama') g.setAttribute('normal', new T.BufferAttribute(b.n, 4, true)); g.setAttribute('uv', new T.BufferAttribute(b.u, 2)); g.setAttribute('color', new T.BufferAttribute(b.c, 3)); if (b.w) g.setAttribute('falowanie', new T.BufferAttribute(b.w, 1)); }
      const I = new T.BufferAttribute(new Uint32Array(this.kaw.reduce((s, q) => s + (q.I[n === 'cien' ? 'zdala' : n]?.length || 0), 0)), 1); I.setUsage(T.DynamicDrawUsage); g.setIndex(I); g.setDrawRange(0, 0); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e4);
      const m = new T.Mesh(g, n === 'cien' ? new T.MeshBasicMaterial({colorWrite: false, depthWrite: false}) : Mt[n] || Mt.bryla); m.name = n === 'zdala' ? 'baza_zdala' : n === 'cien' ? 'miejsca_cien' : n; m.userData.styl = false; m.frustumCulled = false; m.matrixAutoUpdate = false; m.renderOrder = n === 'plama' ? 1 : 0; m.receiveShadow = n !== 'plama' && n !== 'cien'; const s = this.S[n] = {n, m, g, I, ile: 0, lista: []};
      if (n === 'cien') { m.castShadow = true; m.onBeforeShadow = () => g.setDrawRange(0, s.ile); m.onAfterShadow = () => g.setDrawRange(0, 0); } this.g.add(m);
    }
  }
  sklad(s, L) {
    const k = s.n === 'cien' ? 'zdala' : s.n; if (L.length === s.lista.length && L.every((q, i) => q === s.lista[i]) && !this.nowe) return; s.lista = L; let o = 0; for (const q of L) { s.I.array.set(q.I[k], o); o += q.I[k].length; } s.ile = o; s.I.clearUpdateRanges(); if (o) { s.I.addUpdateRange(0, o); s.I.needsUpdate = true; } if (s.n !== 'cien') { s.g.setDrawRange(0, o); s.m.visible = o > 0; }
  }
  
  aktualizuj(kam, wymus) {
    kam.getWorldPosition(wsp); kam.getWorldDirection(_kier); if (!wymus && !this.nowe && this.licz++ < 40 && wsp.distanceToSquared(this.k0) < 1 && _kier.dot(this.d0) > .9975) return; this.licz = 0; this.k0.copy(wsp); this.d0.copy(_kier); _f.setFromProjectionMatrix(_p.multiplyMatrices(kam.projectionMatrix, _p.copy(kam.matrixWorld).invert())); const W = {}; for (const n in this.S) W[n] = [];
    for (const q of this.kaw) { const d = q.box.distanceToPoint(wsp); if (d > q.zasieg) { q.wl = q.sz = false; continue; } q.wl = d < q.prog * this.skala + (q.wl ? 2 : 0); q.sz = d < q.bliz * this.skala + (q.sz ? 2 : 0); if (q.I.zdala && d < CIEN * (.3 + .7 * this.skala)) W.cien.push(q); _ku.copy(q.ku); _ku.radius += 1.5 + d * .09; if (!_f.intersectsSphere(_ku)) continue; if (d > 4 && ZASLONY.pudlo(q.box)) continue;  if (this.skala < 1 && !q.wl && q.ku.radius < d * .014) continue;  for (const n in q.I) if (n === 'baza' ? q.wl : n === 'zdala' ? !q.wl : n === 'blisko' ? q.sz : n === 'plama' ? d < DALPLAM : n === 'zar' ? d < max(34, 95 * this.skala) : true) W[n].push(q); }
    for (const n in this.S) this.sklad(this.S[n], W[n]); this.nowe = false;
  }
  
  wszystko() { for (const n in this.S) this.sklad(this.S[n], n === 'zdala' || n === 'cien' ? [] : this.kaw.filter(q => q.I[n])); this.nowe = true; }
  stan() { return Object.fromEntries(Object.values(this.S).map(s => [s.n, [s.ile / 3, s.I.count / 3]])); }
}


export const spakuj = z => { for (const b of Object.values(z.K)) { for (const k of ['p', 'n', 'u', 'c', 'w']) b[k] = Float32Array.from(b[k]); b.i = Uint32Array.from(b.i); } };
export const okrag = (n, f) => { for (let i = 0; i < n; i++) f(i / n * TAU, i); };
