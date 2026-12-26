 
 
 
 
 
 
 
 
 
 
 
 
 
import {ZASLONY} from '../zaslony.js';
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {malowany} from '../styl.js';
import {LEKKO} from '../../gra/oszczedny.js';
const {floor, ceil, hypot, min, max, sqrt, imul, abs, round, tan, PI} = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), _k = V(), _o = V(), _q = V(), _bx = new T.Box3();
export const LOD = {dal: 36, px: 4.5, pelne: false, histereza: .92, przenikanie: 320, trzymaj: +(new URLSearchParams(globalThis.location?.search).get('hist') ?? 900)  , sr: 14, reczne: false, px0: 0};  
export function ustawLod(o = {}) { if (o.px !== undefined && o.pxOd === undefined) LOD.px0 = o.px;   Object.assign(LOD, o); for (const c of CZESCI) c.brudne = true; }
const CZESCI = [], AT = LEKKO ? 1024 : 2048, AH = LEKKO ? 1024 : 1664, GEST = LEKKO ? 6.5 : 13, RAMKA = 3;

 
let rt = null, tmp = null, REN = null, wypieka = false, klatek = 0; const POLKI = []; let polY = 12, probek = 1; const PROBKI = new Map();
const cel = () => { if (rt) return rt; rt = new T.WebGLRenderTarget(AT, AH, {depthBuffer: false, generateMipmaps: false, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, colorSpace: T.SRGBColorSpace, anisotropy: 4}); rt.texture.name = 'domy_z_daleka'; return rt; };
function miejsce(w, h) {  
  const W = w + 2 * RAMKA, H = h + 2 * RAMKA; let q = null; for (const p of POLKI) if (p.h >= H && p.h <= H * 1.35 + 6 && p.x + W <= AT && (!q || p.h < q.h)) q = p; if (!q) { if (polY + H > AH) for (const p of POLKI) if (p.h >= H && p.x + W <= AT && (!q || p.h < q.h)) q = p; if (!q) { if (polY + H > AH) return null; POLKI.push(q = {x: 0, y: polY, h: H}); polY += H; } } const r = [q.x + RAMKA, q.y + RAMKA, w, h]; q.x += W; return r;
}
const ZAR = AT / 8 - 2;  
 
const okienko = map => { if (!map) return 0; let n = PROBKI.get(map); if (!n) PROBKI.set(map, n = min(probek++, ZAR - 2)); return n; }, uvOkienka = n => [(n * 8 + 4) / AT, 4 / AH];
 
const materialDal = () => { const m = malowany({name: 'dom_z_daleka', map: null, vertexColors: true, side: T.DoubleSide, alphaTest: .5, rim: .2, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2}), P = m.userData.przen = {value: 1}, stare = m.onBeforeCompile; m.onBeforeCompile = s => { stare(s); s.uniforms.uPrzen = P; s.fragmentShader = s.fragmentShader.replace('vec2(b.g,b.r)*.012', 'vec2(b.g,b.r)*.0007').replace('texture2D(map,uv,4.5)', 'texture2D(map,uv,1.5)')
   
  .replace('diffuseColor*=tx;', 'float swi=clamp((1.-tx.a)*4.,0.,1.)*step(.995,vColor.r)*smoothstep(.66,.74,texture2D(map,vMapUv,2.5).a);  diffuseColor*=tx;').replace('k+=emissive;', 'k+=swi*(alb*.27+uOkna*.5);')
   
  .replace('uniform float uRim;', 'uniform float uRim; uniform float uPrzen;').replace('vec3 alb=diffuseColor.rgb;', 'if(uPrzen<1.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>uPrzen) discard; vec3 alb=diffuseColor.rgb;'); }; m.customProgramCacheKey = () => 'malowanyDal'; m.map = cel().texture; return m; }, MD = materialDal(), PULA = [0, 1, 2, 3].map(materialDal);  

 
 
export const sciana = (st, c, s0, s1, z0, z1, o = {}) => ({o: {A: [s0, c, z0], B: [s1, c, z0], P: [c, s0, z0], K: [c, s1, z0]}[st], a: {A: [s1 - s0, 0, 0], B: [s0 - s1, 0, 0], P: [0, s1 - s0, 0], K: [0, s0 - s1, 0]}[st], b: [0, 0, z1 - z0], przod: .9, tyl: .75, ...o});
 
export const polac = (u0, u1, ve, ze, vk, zk, o = {}) => ({o: [ve < vk ? u0 : u1, ve, ze], a: [ve < vk ? u1 - u0 : u0 - u1, 0, 0], b: [0, vk - ve, zk - ze], przod: .5, tyl: .6, gest: .6, ...o});
 
export const polacV = (v0, v1, ue, ze, uk, zk, o = {}) => ({o: [ue, ue < uk ? v1 : v0, ze], a: [0, ue < uk ? v0 - v1 : v1 - v0, 0], b: [uk - ue, 0, zk - ze], przod: .5, tyl: .6, gest: .6, ...o});
 
export const dom2 = ({u0 = 0, u1, S, dol = -.5, vk, zk, zA, zB = zA, ok = .6, okB = ok, sz = .4, bez = '', o = {}}) => { const sA = (zk - zA) / vk, sB = (zk - zB) / (S - vk), F = []; if (!bez.includes('A')) F.push(sciana('A', 0, u0, u1, dol, zA, o)); if (!bez.includes('B')) F.push(sciana('B', S, u0, u1, dol, zB, o)); if (!bez.includes('K')) F.push(sciana('K', u0, 0, S, dol, zk, o)); if (!bez.includes('P')) F.push(sciana('P', u1, 0, S, dol, zk, o)); const a = bez.includes('K') ? u0 : u0 - sz, b = bez.includes('P') ? u1 : u1 + sz; F.push(polac(a, b, -ok, zA - sA * ok + .15, vk, zk + .15), polac(a, b, S + okB, zB - sB * okB + .15, vk, zk + .15)); return F; };
const macierz = ({x, y, kat = 0, z = 0}) => { const a = kat * PI / 180, c = Math.cos(a), s = Math.sin(a); return new T.Matrix4().set(c, -s, 0, x - OX, 0, 0, 1, z, -s, -c, 0, OY - y, 0, 0, 0, 1); };

 
 
const zwykla = m => m.isMesh && !m.isSkinnedMesh && !m.isInstancedMesh && !Array.isArray(m.material) && !m.material.transparent && !m.material.isShaderMaterial && !Object.hasOwn(m, 'updateMatrixWorld') && m.userData.styl !== false;
const swieci = m => m.emissive ? (m.emissive.r + m.emissive.g + m.emissive.b) * (m.emissiveIntensity ?? 1) : 0, WSP = new Map(), KOLORY = new Map();
const gladki = m => !m.map && !m.alphaTest && !m.flatShading && !m.polygonOffset && m.isMeshLambertMaterial && swieci(m) < .002 && !/szk[lł]o|szyb/i.test(m.name) && !m.userData.styl && (!m.name || /^kolor/.test(m.name));
const BIEL = new T.Color(1, 1, 1), wlasny = m => m.userData?.malowany && m.vertexColors;  
function matBlisko(m) {
  if (wlasny(m)) return m;  
  if (gladki(m)) { if (!KOLORY.has(m.side)) KOLORY.set(m.side, new T.MeshLambertMaterial({name: 'dom_kolory', vertexColors: true, side: m.side})); return KOLORY.get(m.side); }
  const kl = m.map ? [m.map.uuid, m.name.replace(/#.*/, ''), m.alphaTest, m.side, swieci(m) > .002 ? m.uuid : '', JSON.stringify(m.userData.styl || 0)].join() : m.uuid; if (!WSP.has(kl)) { const k = m.userData.malowany ? malowany({...m.userData.opcje}) : m.clone(); k.vertexColors = true; k.color.set('#fff'); k.name = m.name; if (!m.userData.malowany) k.userData = {...m.userData}; WSP.set(kl, k); } return WSP.get(kl);
}
 
function wielkosci(P, I, waga) {
  const n = P.length / 3; let N = 1024; while (N < n * 2) N *= 2; const tab = new Int32Array(N).fill(-1), nr = new Int32Array(n), oj = new Int32Array(n), K = new Int32Array(n * 3); let ile = 0; const kor = i => { while (oj[i] !== i) i = oj[i] = oj[oj[i]]; return i; };
  for (let i = 0; i < n; i++) { const x = floor(P[i * 3] * 250 + .5), y = floor(P[i * 3 + 1] * 250 + .5), z = floor(P[i * 3 + 2] * 250 + .5); let h = (imul(x, 73856093) ^ imul(y, 19349663) ^ imul(z, 83492791)) & (N - 1); for (;;) { const k = tab[h]; if (k < 0) { tab[h] = ile; K[ile * 3] = x; K[ile * 3 + 1] = y; K[ile * 3 + 2] = z; oj[ile] = ile; nr[i] = ile++; break; } if (K[k * 3] === x && K[k * 3 + 1] === y && K[k * 3 + 2] === z) { nr[i] = k; break; } h = (h + 1) & (N - 1); } }
  for (let t = 0; t < I.length; t += 3) { const a = kor(nr[I[t]]); oj[kor(nr[I[t + 1]])] = a; oj[kor(nr[I[t + 2]])] = a; }
  const B = new Float32Array(ile * 6); for (let i = 0; i < ile; i++) { B[i * 6] = B[i * 6 + 1] = B[i * 6 + 2] = 1e9; B[i * 6 + 3] = B[i * 6 + 4] = B[i * 6 + 5] = -1e9; } const kt = new Int32Array(n);
  for (let i = 0; i < n; i++) { const k = (kt[i] = kor(nr[i])) * 6; for (let d = 0; d < 3; d++) { const v = P[i * 3 + d]; if (v < B[k + d]) B[k + d] = v; if (v > B[k + 3 + d]) B[k + 3 + d] = v; } }
  const w = new Float32Array(n); for (let i = 0; i < n; i++) { const k = kt[i] * 6, x = B[k + 3] - B[k], y = B[k + 4] - B[k + 1], z = B[k + 5] - B[k + 2]; w[i] = waga?.(x, y, z) ?? sqrt(max(x * y, y * z, x * z)); } return {w, kt, B};
}
class Kosz { constructor(m, wz) { Object.assign(this, {m, wz, p: [], n: [], u: [], c: [], i: []}); } }
const _n3 = new T.Matrix3(), _M = new T.Matrix4();
function dorzuc(koszDla, m, odw) {  
  const g = m.geometry, A = g.attributes, I = g.index?.array, nt = (I ? I.length : A.position.count) / 3, mt = m.material, C = mt.vertexColors && A.color, k = wlasny(mt) ? BIEL : mt.color; _M.multiplyMatrices(odw, m.matrixWorld); _n3.getNormalMatrix(_M);
  for (let t = 0; t < nt; t++) {
    const w = [0, 1, 2].map(e => { const i = I ? I[t * 3 + e] : t * 3 + e, p = _o.fromBufferAttribute(A.position, i).applyMatrix4(_M), r = [i, p.x, p.y, p.z]; return r; }), q = koszDla((w[0][1] + w[1][1] + w[2][1]) / 3 + OX, OY - (w[0][3] + w[1][3] + w[2][3]) / 3); if (!q) continue;
    for (const [i, x, y, z] of w) {
      const n = _o.fromBufferAttribute(A.normal, i).applyMatrix3(_n3).normalize(), r = k.r * (C ? C.getX(i) : 1), G = k.g * (C ? C.getY(i) : 1), b = k.b * (C ? C.getZ(i) : 1), u = A.uv ? A.uv.getX(i) : 0, v = A.uv ? A.uv.getY(i) : 0, N = q.p.length / 3; let j = -1;
      for (let s = N - 1; s >= 0 && s >= N - 6; s--) if (abs(q.p[s * 3] - x) < 1e-5 && abs(q.p[s * 3 + 1] - y) < 1e-5 && abs(q.p[s * 3 + 2] - z) < 1e-5 && abs(q.n[s * 3] - n.x) + abs(q.n[s * 3 + 1] - n.y) + abs(q.n[s * 3 + 2] - n.z) < 1e-3 && abs(q.u[s * 2] - u) + abs(q.u[s * 2 + 1] - v) < 1e-5 && abs(q.c[s * 3] - r) + abs(q.c[s * 3 + 1] - G) + abs(q.c[s * 3 + 2] - b) < 1e-3) { j = s; break; }
      if (j < 0) { j = N; q.p.push(x, y, z); q.n.push(n.x, n.y, n.z); q.u.push(u, v); q.c.push(r, G, b); } q.i.push(j);
    }
  }
}

 
class Czesc extends T.Object3D {
   
  tylem() { let s = ''; const T0 = this.tyl ||= []; this.F.forEach((f, i) => { const d = f.krata || f.azur || f.odSpodu ? 9 : _o.copy(_k).applyMatrix4(this.odwSw || (this.odwSw = this.matrixWorld.clone().invert())).sub(f.o).dot(f.n); T0[i] = d < (T0[i] ? -.8 : -1.4) ? 1 : 0; s += T0[i]; }); return s; }
   
  pelnePudlo() { const b = new T.Box3().setFromObject(this); b.union(_bx.copy(this.box).applyMatrix4(this.matrixWorld)); return b; }
  koniecPrz() { this.tZ = performance.now();   if (this.fm) { this.fm.userData.zajety = false; this.fm = null; } if (this.dal) this.dal.material = MD; }
  constructor(nazwa) { super(); this.name = nazwa; this.isLOD = true; this.autoUpdate = true; this.bl = []; this.dal = null; this.dodatki = []; this.box = new T.Box3(); this.daleko = false; this.brudne = true; this.gotowe = false; this.userData.ruchome = true; }
  update(kam) {
    _k.setFromMatrixPosition(kam.matrixWorld); _q.copy(_k).applyMatrix4(this.odwMU); const d = this.boxL.distanceToPoint(_q), hv = globalThis.innerHeight || 800, f = kam.isPerspectiveCamera ? hv / 2 / tan(kam.fov * PI / 360) * kam.zoom : 1e3, lupa = max(.7, f / 794);  
    const teraz = performance.now(), skok = abs(d - (this.d0 ?? 1e9)) > 6;  
    let daleko = !LOD.pelne && this.gotowe && d / lupa > LOD.dal * (this.daleko ? LOD.histereza : 1); if (daleko !== this.daleko && !skok && !LOD.pelne && this.gotowe && this.bylo !== undefined && teraz - (this.tZ || 0) < LOD.trzymaj) daleko = this.daleko;
    const px = LOD.pelne ? 0 : (LOD.pxOd && d < LOD.pxOd ? min(LOD.px, LOD.px0 || LOD.px) : LOD.px) * max(0, d - 4) / max(f, 560);  
    const za = !LOD.pelne && this.gotowe && d > 6 && ZASLONY.L.length ? ZASLONY.trzymaj(this.zh ||= {}, ZASLONY.pudlo(this.pudloS || (this.pudloS = this.pelnePudlo())), teraz) : (this.zh && (this.zh.z = false), false); if (za) { if (!this.zaDomem) { this.zaDomem = true; this.koniecPrz(); for (const q of this.children) q.visible = false; } this.daleko = d / lupa > LOD.dal; return; } this.zaDomem = false;  
     
    this.d0 = d;
    if (daleko !== this.daleko) { this.daleko = daleko; this.tZ = teraz; const m = skok || LOD.pelne || !(LOD.przenikanie > 0) || this.bylo === undefined ? null : this.fm || PULA.find(m => !m.userData.zajety); if (m) { if (!this.fm) { this.prz = daleko ? 0 : 1; m.userData.zajety = true; this.fm = m; } this.tP = teraz; } else this.koniecPrz(); }
    this.bylo = 1; if (this.fm) { if (skok) this.koniecPrz(); else { const k = min(100, teraz - this.tP) / LOD.przenikanie; this.tP = teraz; this.prz += daleko ? k : -k; if (daleko ? this.prz >= 1 : this.prz <= 0) this.koniecPrz(); else { this.fm.userData.przen.value = this.prz; this.dal.material = this.fm; } } }
    const oba = !!this.fm; if (this.dal) this.dal.visible = daleko || oba; const chowaj = daleko && !oba, sr = this.sr; if (sr) { const n = !chowaj && !LOD.pelne && d / lupa > LOD.sr * (this.srWl ? LOD.histereza : 1); if (n !== this.srWl && !chowaj && !skok && !LOD.pelne && teraz - (this.tS || 0) < LOD.trzymaj) {   } else { if (n !== this.srWl) this.tS = teraz; this.srWl = n; } } else this.srWl = false; if (sr) { sr.m.visible = this.srWl; if (this.srWl) zakres(sr, px); }
    for (const q of this.dodatki) { const n = LOD.pelne || (q.B ? min(...q.B.map(b => b.distanceToPoint(_k))) : d) / lupa < (q.odl ?? 1e9) * (q.wl ? 1 / LOD.histereza : 1) && (q.zDala || !chowaj) || !!q.otwarte?.(); if (n !== q.wl && q.wl !== undefined && !skok && !LOD.pelne && !q.otwarte?.() && teraz - (q.tW || 0) < LOD.trzymaj) {   } else { if (n !== q.wl) q.tW = teraz; q.wl = n; } q.G.visible = q.wl && !(q.tylkoGdyNie?.wl); }
    const maska = chowaj || LOD.pelne || !this.gotowe ? null : this.tylem();
    for (const q of this.bl) { const m = q.m; if (chowaj || q.gdy && q.gdy.wl || q.maly && this.srWl) { m.visible = false; continue; } odwrocone(this, q, maska); zakres(q, px); }
  }
}
 
let GL = null;  
const zeSladem = a => { a.onUploadCallback = function () { this.wgrany = true; if (GL) this.bufGL = GL.getParameter(GL.ELEMENT_ARRAY_BUFFER_BINDING); }; return a; }, oddaj = a => { if (a.bufGL && GL) GL.deleteBuffer(a.bufGL); a.bufGL = null; };
function odwrocone(c, q, maska) {
  const g = q.m.geometry; if (g.index !== q.idx && g.index !== q.war?.idx) { przelicz(q); q.nrS = q.warianty = q.war = null; } if (q.pelR === undefined || !q.warianty) { q.pelR = q.R; q.pelI = q.idx; q.warianty = new Map(); }
  if (!maska || !maska.includes('1') || q.gdy || q.pelR.length < 250) { if (g.index !== q.pelI) { g.setIndex(q.pelI); q.idx = q.pelI; q.R = q.pelR; q.ma = -1; q.war = null; } return; }
  if (q.war?.maska === maska) return; let w = q.warianty.get(maska);
  if (!w) {
    const J = q.pelI.array, nt = J.length / 3; if (!q.nrS) { const A = g.attributes.position; q.nrS = new Int8Array(nt).fill(-1); for (let t = 0; t < nt; t++) { for (let e = 0; e < 3; e++) _w[e].fromBufferAttribute(A, J[t * 3 + e]); q.nrS[t] = c.F.findIndex(f => { if (f.krata || f.azur) return false; const pr = abs(f.n.y) > .3 ? .12 : f.przod + .1; for (const v of _w) { _q.copy(v).sub(f.o); const d = _q.dot(f.n), u = _q.dot(f.a) / f.a.lengthSq(), h = _q.dot(f.b) / f.b.lengthSq(); if (d > pr || d < -.32 || u < -.02 || u > 1.02 || h < -.06 || h > 1.01) return false; } return true; }); } }
    let n = 0; for (let t = 0; t < nt; t++) if (q.nrS[t] < 0 || maska[q.nrS[t]] !== '1') n++; const I = new J.constructor(n * 3), R = new Float32Array(n); n = 0; for (let t = 0; t < nt; t++) if (q.nrS[t] < 0 || maska[q.nrS[t]] !== '1') { I[n * 3] = J[t * 3]; I[n * 3 + 1] = J[t * 3 + 1]; I[n * 3 + 2] = J[t * 3 + 2]; R[n++] = q.pelR[t]; }
    w = {maska, idx: zeSladem(new T.BufferAttribute(I, 1)), R}; if (q.warianty.size > 5) { const [k, s] = q.warianty.entries().next().value; q.warianty.delete(k); oddaj(s.idx); } q.warianty.set(maska, w);
  }
  q.war = w; g.setIndex(w.idx); q.idx = w.idx; q.R = w.R; q.ma = -1;
}
 
const pelneIndeksy = L => { for (const c of L) for (const q of c.bl) if (q.pelI && q.m.geometry.index !== q.pelI) { q.m.geometry.setIndex(q.pelI); q.idx = q.pelI; q.R = q.pelR; q.ma = -1; q.war = null; } };
 
function zakres(q, px) { const m = q.m; if (px > 0) { const pe = q.pe ?? px; q.pe = px < pe || px > pe * 1.12 ? px : pe; px = q.pe; } else q.pe = undefined;   if (m.geometry.index !== q.idx) przelicz(q); const R = q.R; let a = 0, b = R.length; if (px <= 0) a = b; else while (a < b) { const s = (a + b) >> 1; if (R[s] >= px) a = s + 1; else b = s; } m.visible = a > 0; if (a !== q.ma) { q.ma = a; m.geometry.setDrawRange(0, a * 3); } }
function przelicz(q) { const I = q.m.geometry.index.array, R = new Float32Array(I.length / 3); for (let t = 0; t < R.length; t++) R[t] = q.w[I[t * 3]]; q.R = R; q.idx = q.m.geometry.index; q.ma = -1; }  
function zKosza(q, c) {
  const P = new Float32Array(q.p), {w, kt, B} = wielkosci(P, q.i, c.o.waga), nt = q.i.length / 3, kol = Uint32Array.from({length: nt}, (_, i) => i).sort((a, b) => w[q.i[b * 3]] - w[q.i[a * 3]] || kt[q.i[a * 3]] - kt[q.i[b * 3]] || a - b), J = new (P.length / 3 > 65535 ? Uint32Array : Uint16Array)(nt * 3); for (let t = 0; t < nt; t++) for (let e = 0; e < 3; e++) J[t * 3 + e] = q.i[kol[t] * 3 + e];
  const g = new T.BufferGeometry(), F = (a, n) => new T.BufferAttribute(a, n), B8 = a => new T.BufferAttribute(Int8Array.from(a, v => round(v * 127)), 3, true); g.setAttribute('position', F(P, 3)); g.setAttribute('normal', B8(q.n)); if (q.m.map) g.setAttribute('uv', F(new Float32Array(q.u), 2)); g.setAttribute('color', F(new Float32Array(q.c), 3)); g.setIndex(F(J, 1)); g.computeBoundingSphere(); g.computeBoundingBox(); g.setDrawRange(0, nt * 3);
  const m = new T.Mesh(g, q.m), z = q.wz; m.name = z.name || q.m.name || 'dom'; m.castShadow = z.castShadow; m.receiveShadow = z.receiveShadow; m.renderOrder = z.renderOrder; m.userData = {...z.userData, ruchome: true}; if (z.customDepthMaterial) m.customDepthMaterial = z.customDepthMaterial; m.matrixAutoUpdate = false; m.onBeforeRender = przyRysowaniu; const r = {m, w, kt, B, ma: nt}; przelicz(r); c.bl.push(r); c.add(m); c.box.union(g.boundingBox); for (let i = 0; i < P.length; i += 3) c.boxL.expandByPoint(_o.set(P[i], P[i + 1], P[i + 2]).applyMatrix4(c.odwMU)); return r;
}



export function zLod(gr, {czesci = [{nazwa: gr.name, sciany: []}], dodatki = [], zostaw = null} = {}) {
  gr.updateMatrixWorld(true); const odw = gr.matrixWorld.clone().invert(), W = new T.Group(); W.name = gr.name; W.userData = {...gr.userData}; const zrodla = [], inne = [];
  const chodz = q => { for (const c of [...q.children]) { const d = dodatki.find(d => d.co instanceof RegExp ? d.co.test(c.name) : d.co === c); if (d) { (d.L ||= []).push(c); continue; } if (!c.visible || c.userData.rosliny || c.userData.drzwi || zostaw?.test(c.name)) { inne.push(c); continue; } if (c.isMesh) { if (zwykla(c)) zrodla.push(c); else inne.push(c); } else chodz(c); } }; chodz(gr);
  const C = czesci.map(o => { const c = new Czesc((o.nazwa || gr.name) + '_lod'); c.o = o; c.MU = o.M || (o.uklad ? macierz(o.uklad) : new T.Matrix4()); c.K = new Map(); c.odwMU = c.MU.clone().invert(); c.boxL = new T.Box3(); return c; }), PAM = new Map(), gdzie = (x, y) => { if (C.length === 1) return C[0]; const k = floor(x * 2) * 65536 + floor(y * 2); let r = PAM.get(k); if (!r) PAM.set(k, r = C.find(c => !c.o.gdzie || c.o.gdzie(floor(x * 2) / 2 + .25, floor(y * 2) / 2 + .25)) || C[C.length - 1]); return r; };
  for (const m of zrodla) { const mb = matBlisko(m.material), kl = mb.uuid + m.castShadow + m.receiveShadow + m.renderOrder + JSON.stringify(m.userData.styl || 0); dorzuc((x, y) => { const c = gdzie(x, y); let q = c.K.get(kl); if (!q) c.K.set(kl, q = new Kosz(mb, m)); return q; }, m, odw); }
  for (const c of C) { for (const q of c.K.values()) zKosza(q, c); delete c.K; W.add(c); }
  for (const d of dodatki) {  
    if (!d.L) continue; const c = C[d.czesc || 0], G = new T.Group(); G.name = (d.nazwa || gr.name + '_blisko'); G.userData.ruchome = true; const wpis = {G, odl: d.odl, zDala: d.zDala}; for (const o of d.L) { G.add(o); o.traverse(m => { if (m.isMesh) { m.userData.ruchome = true; } }); } c.dodatki.push(wpis); c.add(G);
    if (d.stale) { const S = new Map(); for (const o of d.L) { o.updateMatrixWorld(true); o.traverse(m => { if (!zwykla(m)) return; const wz = {name: 'nieruchome', castShadow: false, receiveShadow: true, renderOrder: 0, userData: {}}, kl = 'x'; if (!S.has(kl)) S.set(kl, new Kosz(matBlisko(new T.MeshLambertMaterial({side: T.DoubleSide})), wz)); const zast = m.material.map ? {geometry: m.geometry, matrixWorld: m.matrixWorld, material: {color: new T.Color(d.szyba || '#868d89')}} : m; dorzuc(() => S.get(kl), zast, odw); }); } for (const q of S.values()) zKosza(q, c).gdy = wpis; const kat0 = d.L.map(o => o.rotation.y); wpis.B = d.L.map(o => new T.Box3().setFromObject(o)); wpis.otwarte = () => d.L.some((o, i) => abs(o.rotation.y - kat0[i]) > .02); }
  }
   
  for (const o of inne) { if (o.userData.rosliny || !o.visible || zostaw?.test(o.name)) { W.add(o); continue; } const c = C[0]; (c.reszta ||= (() => { const G = new T.Group(); G.name = gr.name + '_reszta'; c.dodatki.push({G, odl: 1e9}); c.add(G); return G; })()).add(o); }
  for (const c of C) { c.rodzina = C; planuj(c, W); CZESCI.push(c); } W.userData.lod = C; return W;
}
const pusta = () => { const g = new T.BufferGeometry(); for (const [n, k] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) g.setAttribute(n, new T.BufferAttribute(new Float32Array(3 * k), k)); g.setIndex([0, 1, 2]); g.setDrawRange(0, 0); return g; };
 
export function polaczLod(nazwa, L) { const G = new T.Group(); G.name = nazwa; G.userData.lod = []; for (const W of L) { for (const c of W.userData.lod) { c.W = G; G.userData.lod.push(c); } for (const q of [...W.children]) G.add(q); } return G; }
function planuj(c, W) {  
  const m = c.dal = new T.Mesh(pusta(), MD); m.name = 'dal_' + c.name; m.visible = false; m.receiveShadow = true; m.castShadow = false; m.matrixAutoUpdate = false; m.userData.ruchome = true; m.onBeforeRender = przyRysowaniu; c.add(m);
  c.W = W; c.F = []; for (const s of c.o.sciany || []) { const o = V(...s.o).applyMatrix4(c.MU), a = V(...s.a).transformDirection(c.MU).multiplyScalar(hypot(...s.a)), b = V(...s.b).transformDirection(c.MU).multiplyScalar(hypot(...s.b)), n = V().crossVectors(a, b).normalize(), ge = GEST * (s.gest || 1) * (LEKKO && s.krata ? 2 : 1), w = max(8, min(AT - 8, round(a.length() * ge))), h = max(6, round(b.length() * ge)), r = miejsce(w, h); if (!r) { console.warn('lod: brak miejsca w atlasie', c.name); continue; } c.F.push({...s, o, a, b, n, r}); }
  if (c.F.length > 7) { c.boxL.makeEmpty(); for (const f of c.F) for (const i of [0, 1]) for (const j of [0, 1]) c.boxL.expandByPoint(_o.copy(f.o).addScaledVector(f.a, i).addScaledVector(f.b, j).applyMatrix4(c.odwMU)); }  
}
 
const przed = (q, f) => { const A = q.m.geometry.attributes.position.array, W = new Float32Array(A.length / 3).fill(-1e9), c = f.o.dot(f.n); for (let i = 0; i < q.kt.length; i++) { const d = A[i * 3] * f.n.x + A[i * 3 + 1] * f.n.y + A[i * 3 + 2] * f.n.z - c, k = q.kt[i]; if (d > W[k]) W[k] = d; } return W; };
const pokryte = (c, q, k) => { const B = q.B, e = k * 6, s = V((B[e] + B[e + 3]) / 2, (B[e + 1] + B[e + 4]) / 2, (B[e + 2] + B[e + 5]) / 2); return c.F.some((f, i) => { if (f.krata) return false; const w = s.clone().sub(f.o), d = w.dot(f.n), u = w.dot(f.a) / f.a.lengthSq(), v = w.dot(f.b) / f.b.lengthSq(); return d > -f.tyl - .3 && (abs(f.b.y) < f.b.length() * .99 || B[e + 4] < max(f.o.y, f.o.y + f.b.y) + .25) && u > -.02 && u < 1.02 && v > -.06 && v < 1.06 && ((q.przed ||= [])[i] ||= przed(q, f))[k] < f.przod + .12; }); };
 
const _w = [V(), V(), V()], _s = V(); function pokrytyTr(c, A, J, t, odwM) {
  _s.set(0, 0, 0); for (let e = 0; e < 3; e++) { _w[e].fromBufferAttribute(A.position, J[t + e]); _s.addScaledVector(_w[e], 1 / 3); }
  for (const f of c.F) { if (f.krata) continue; let ok = true; for (const w of _w) { const d = _q.copy(w).sub(f.o).dot(f.n); if (d > f.przod + .1 || d < -f.tyl - .1) { ok = false; break; } } if (!ok) continue; _q.copy(_s).sub(f.o); const u = _q.dot(f.a) / f.a.lengthSq(), v = _q.dot(f.b) / f.b.lengthSq(); if (u > -.03 && u < 1.03 && v > -.06 && v < 1.06) return true; }
  if (c.o.wnetrze) { _s.applyMatrix4(odwM); return c.o.wnetrze.some(w => _s.x > w[0] && _s.x < w[1] && _s.y > w[2] && _s.y < w[3] && _s.z > w[4] && _s.z < w[5]); } return false;
}
function zbudujDal(c) {
  const p = [], n = [], u = [], k = [], I = [], R = [], sur = c.o.surowe ?? 1, odwM = c.MU.clone().invert();
  for (const f of c.F) { const o = p.length / 3, [x, y, w, h] = f.r; for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push(f.o.x + f.a.x * s + f.b.x * t, f.o.y + f.a.y * s + f.b.y * t, f.o.z + f.a.z * s + f.b.z * t); n.push(f.n.x, f.n.y, f.n.z); u.push((x + w * s) / AT, (y + h * t) / AH); const j = f.okna ?? !(f.krata || f.azur || abs(f.b.y) < f.b.length() * .99) ? 1 : .99; k.push(j, j, j); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  c.sciany = I.length / 3;
  for (const q of c.bl) { if (q.gdy || q.m.material.alphaTest && !c.o.liscie) continue; const g = q.m.geometry, A = g.attributes, J = g.index.array, KT = new Map(), nowe = new Map(), mt = q.m.material, em = mt.emissive ? mt.emissive.clone().multiplyScalar(mt.emissiveIntensity ?? 1) : null, [U, W] = uvOkienka(okienko(mt.map));
    for (let t = 0; t < J.length; t += 3) { if (q.w[J[t]] < sur) break; const kk = q.kt[J[t]]; let ok = KT.get(kk); if (ok === undefined) { const e = kk * 6, B = q.B; ok = !pokryte(c, q, kk); if (ok && (c.o.wnetrze || c.o.pomin)) { _o.set((B[e] + B[e + 3]) / 2, (B[e + 1] + B[e + 4]) / 2, (B[e + 2] + B[e + 5]) / 2).applyMatrix4(odwM); if (c.o.wnetrze?.some(w => _o.x > w[0] && _o.x < w[1] && _o.y > w[2] && _o.y < w[3] && _o.z > w[4] && _o.z + (B[e + 4] - B[e + 1]) / 2 < w[5]) || c.o.pomin?.(_o.x, _o.y, _o.z, B[e + 3] - B[e], B[e + 4] - B[e + 1], B[e + 5] - B[e + 2])) ok = false; } KT.set(kk, ok); } if (!ok || c.F.length && q.w[J[t]] > 4 && pokrytyTr(c, A, J, t, odwM)) continue;
      for (let e = 0; e < 3; e++) { const i = J[t + e]; let j = nowe.get(i); if (j === undefined) { nowe.set(i, j = p.length / 3); p.push(A.position.getX(i), A.position.getY(i), A.position.getZ(i)); n.push(A.normal.getX(i), A.normal.getY(i), A.normal.getZ(i)); u.push(U, W); k.push(A.color.getX(i) + (em ? em.r : 0), A.color.getY(i) + (em ? em.g : 0), A.color.getZ(i) + (em ? em.b : 0)); } I.push(j); } R.push(q.w[J[t]]); } }
  for (const q of c.bl) q.przed = null; if (!I.length) return null; { const od = c.sciany * 3, kol = R.map((_, i) => i).sort((a, b) => R[b] - R[a] || a - b), S = I.slice(od); kol.forEach((t, i) => { for (let e = 0; e < 3; e++) I[od + i * 3 + e] = S[t * 3 + e]; }); R.sort((a, b) => b - a); }   const g = new T.BufferGeometry(), F = (a, s) => new T.BufferAttribute(new Float32Array(a), s); g.setAttribute('position', F(p, 3)); g.setAttribute('normal', F(n, 3)); g.setAttribute('uv', F(u, 2)); g.setAttribute('color', F(k, 3)); g.setIndex(I); g.computeBoundingSphere(); g.userData.R = R;   return g;
}

 
const MALY = 140;  
function zbudujSrodek(c) {
  if (c.sr) { c.remove(c.sr.m); c.sr.m.geometry.dispose(); c.sr = null; } for (const q of c.bl) q.maly = false; if (!c.F.length) return;
  const L = c.bl.filter(q => { const m = q.m.material, g = q.m.geometry, A = g.attributes.position, I = g.index.array; if (q.gdy || m.alphaTest || wlasny(m) && !m.userData.opcje || I.length > 9000 || /^dom_kolory$|^kolor$|gladkie/.test(m.name)) return false; let S = 0; for (let t = 0; t < I.length; t += 3) { _w[0].fromBufferAttribute(A, I[t]); _w[1].fromBufferAttribute(A, I[t + 1]).sub(_w[0]); _w[2].fromBufferAttribute(A, I[t + 2]).sub(_w[0]); S += _w[1].cross(_w[2]).length() / 2; } return S < MALY; }); if (L.length < 2) return;
  const p = [], n = [], u = [], k = [], w = [], T3 = [], _n = V();
  for (const q of L) { const g = q.m.geometry, A = g.attributes, J = g.index.array, mt = q.m.material, em = mt.emissive ? mt.emissive.clone().multiplyScalar(mt.emissiveIntensity ?? 1) : null, [U, W] = uvOkienka(okienko(mt.map)), nowe = new Map();
    for (let t = 0; t < J.length; t += 3) {
      let naj = -1, nd = 1e9; _n.set(0, 0, 0); for (let e = 0; e < 3; e++) { _w[e].fromBufferAttribute(A.position, J[t + e]); _n.add(_o.fromBufferAttribute(A.normal, J[t + e])); } _n.normalize();
      c.F.forEach((f, i) => { if (f.krata || f.azur || _n.dot(f.n) < .7) return; let gl = 0; for (const v of _w) { _q.copy(v).sub(f.o); const d = _q.dot(f.n), s = _q.dot(f.a) / f.a.lengthSq(), h = _q.dot(f.b) / f.b.lengthSq(); if (d > f.przod || d < -f.tyl || s < 0 || s > 1 || h < 0 || h > 1) return; gl = max(gl, abs(d)); } if (gl < nd) { nd = gl; naj = i; } });
      const tr = [q.w[J[t]]]; for (let e = 0; e < 3; e++) { const i = J[t + e], kl = i * 64 + naj + 1; let j = nowe.get(kl); if (j === undefined) { nowe.set(kl, j = p.length / 3); p.push(A.position.getX(i), A.position.getY(i), A.position.getZ(i)); n.push(A.normal.getX(i), A.normal.getY(i), A.normal.getZ(i)); w.push(q.w[i]); if (naj < 0 && em && !mt.map && swieci(mt) > .2) { u.push(...uvOkienka(ZAR)); const l = 1.34 / max(.01, A.color.getX(i)); k.push(1.34, A.color.getY(i) * l, A.color.getZ(i) * l); } else if (naj < 0) { u.push(U, W); k.push(A.color.getX(i) + (em ? em.r : 0), A.color.getY(i) + (em ? em.g : 0), A.color.getZ(i) + (em ? em.b : 0)); } else { const f = c.F[naj], [x, y, a, b] = f.r; _q.copy(_w[e]).sub(f.o); u.push((x + a * _q.dot(f.a) / f.a.lengthSq()) / AT, (y + b * _q.dot(f.b) / f.b.lengthSq()) / AH); k.push(1, 1, 1); } } tr.push(j); } T3.push(tr);
    } q.maly = true; }
  T3.sort((a, b) => b[0] - a[0]); const g = new T.BufferGeometry(), F = (a, s) => new T.BufferAttribute(new Float32Array(a), s); g.setAttribute('position', F(p, 3)); g.setAttribute('normal', new T.BufferAttribute(Int8Array.from(n, v => round(v * 127)), 3, true)); g.setAttribute('uv', F(u, 2)); g.setAttribute('color', F(k, 3)); g.setIndex(T3.flatMap(t => t.slice(1))); g.computeBoundingSphere();
  const m = new T.Mesh(g, MD); m.name = 'srodek_' + c.name; m.visible = false; m.castShadow = false; m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData.ruchome = true; c.add(m); c.sr = {m, w}; przelicz(c.sr);
}

 
const kam = new T.OrthographicCamera(), sc = new T.Scene(), scK = new T.Scene(), kamK = new T.OrthographicCamera(0, 1, 1, 0, -1, 1), _kol = new T.Color(); sc.matrixWorldAutoUpdate = false;
const KOP = new T.ShaderMaterial({uniforms: {t: {value: null}, wzm: {value: 1}, tlo: {value: new T.Color()}, r: {value: new T.Vector4()}}, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy*2.,0.,1.); }', fragmentShader: 'uniform sampler2D t; uniform vec4 r; uniform float wzm; uniform vec3 tlo; varying vec2 u; void main(){ gl_FragColor=texture2D(t,clamp(mix(vec2(0.)-r.zw,r.xy+r.zw,u),r.zw*.34,r.xy-r.zw*.34)); vec4 c=gl_FragColor; if(wzm>1.||c.a<.74) c.rgb=c.a>.02?c.rgb/c.a:tlo; gl_FragColor=c;  if(wzm>1.) gl_FragColor.a=min(1.,gl_FragColor.a*wzm); }', blending: T.NoBlending}); scK.add(new T.Mesh(new T.PlaneGeometry(1, 1), KOP)); scK.children[0].frustumCulled = false;
const wMat = new Map(), matWypieku = m => { let w = wMat.get(m); if (!w) { wMat.set(m, w = new T.MeshBasicMaterial({map: m.map, vertexColors: m.vertexColors, alphaTest: m.alphaTest * .4, side: T.DoubleSide, toneMapped: false})); const szk = /szk[lł]o|szyb/i.test(m.name), al = szk || swieci(m) > .002 ? '.75' : '1.'; w.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `gl_FragColor=vec4(outgoingLight${szk ? '*.8+vec3(.045,.06,.075)' : ''},${al});`); }; w.customProgramCacheKey = () => 'wypiek' + szk + al; w.color.copy(m.color); if (swieci(m) > .002) { w.color.r += m.emissive.r * (m.emissiveIntensity ?? 1); w.color.g += m.emissive.g * (m.emissiveIntensity ?? 1); w.color.b += m.emissive.b * (m.emissiveIntensity ?? 1); } } return w; };
function wypiecz(r, L) {
  if (wypieka || !L.length) return; wypieka = true; pelneIndeksy(CZESCI); const st = {c: r.getRenderTarget(), auto: r.autoClear, al: r.getClearAlpha(), tm: r.toneMapping, cie: r.shadowMap.autoUpdate, nu: r.shadowMap.needsUpdate, xr: r.xr.enabled}; r.getClearColor(_kol); const kc = _kol.clone(), i0 = {...r.info.render};
  try {
    r.autoClear = false; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false; r.xr.enabled = false; const A = cel(), nowy = !wypiecz.pr; tmp ||= new T.WebGLRenderTarget(2048, 768, {generateMipmaps: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, colorSpace: T.SRGBColorSpace}); tmp.scissorTest = true; A.scissorTest = true;
    if (nowy) { A.viewport.set(0, 0, AT, AH); A.scissor.set(0, 0, AT, AH); r.setRenderTarget(A); r.setClearColor('#ffffff', 1); r.clear(); wypiecz.pr = new Set(); A.scissor.set((ZAR - 1) * 8, 0, 24, 8); r.setClearColor('#ffffff', .75); r.clear(); }
    for (const c of L) {
      for (const m of c.rodzina) for (const q of m.bl) if (!q.gdy) { const b = new T.Mesh(q.m.geometry, matWypieku(q.m.material)); b.matrixWorld.copy(c.W.matrixWorld); b.frustumCulled = false; b.zakres = q.m.geometry.drawRange.count; q.m.geometry.drawRange.count = Infinity; sc.add(b); }
      for (const q of c.dodatki) if (q.otwarte) q.G.traverse(m => { if (!m.isMesh || !zwykla(m)) return; m.updateWorldMatrix(true, false); const b = new T.Mesh(m.geometry, matWypieku(m.material)); b.matrixWorld.copy(m.matrixWorld); b.frustumCulled = false; b.zakres = m.geometry.drawRange.count; sc.add(b); });
      for (const f of c.F) {
        const la = f.a.length(), lb = f.b.length(), [x, y, w, h] = f.r, sw = min(2048, w * 2), sh = min(768, h * 2); kam.left = -la / 2; kam.right = la / 2; kam.top = lb / 2; kam.bottom = -lb / 2; kam.near = 0; kam.far = f.przod + f.tyl; kam.updateProjectionMatrix();
        kam.matrixAutoUpdate = false; kam.matrixWorldAutoUpdate = false; kam.matrixWorld.makeBasis(f.a.clone().normalize(), f.b.clone().normalize(), f.n).setPosition(f.o.clone().addScaledVector(f.a, .5).addScaledVector(f.b, .5).addScaledVector(f.n, f.przod).applyMatrix4(c.W.matrixWorld)); kam.matrixWorldInverse.copy(kam.matrixWorld).invert();
        tmp.viewport.set(0, 0, sw, sh); tmp.scissor.set(0, 0, sw, sh); r.setRenderTarget(tmp); r.setClearColor(f.krata || f.tlo || c.o.tlo || '#4a2f28', f.pelna ? 1 : 0); r.clear(); r.render(sc, kam);
        KOP.uniforms.t.value = tmp.texture; KOP.uniforms.wzm.value = f.wzm ?? (f.krata ? 2.3 : 1); KOP.uniforms.tlo.value.set(f.krata || f.tlo || c.o.tlo || '#4a2f28'); KOP.uniforms.r.value.set(sw / 2048, sh / 768, RAMKA * sw / w / 2048, RAMKA * sh / h / 768); A.viewport.set(x - RAMKA, y - RAMKA, w + 2 * RAMKA, h + 2 * RAMKA); A.scissor.copy(A.viewport); r.setRenderTarget(A); r.render(scK, kamK);
      }
      for (const b of sc.children) b.geometry.drawRange.count = b.zakres; sc.clear();
      if (!obrazJest(r, A, c)) { console.warn('lod: pusty obrazek', c.name); PUSTE.push(c.name); c.gotowe = false; c.brudne = false; continue; }  
      const g = zbudujDal(c); if (g) { c.dal.geometry.dispose(); c.dal.geometry = g; g.setDrawRange(0, g.index.count); }
      zbudujSrodek(c); c.gotowe = !!g; c.brudne = false;
    }
    for (const [map, n] of PROBKI) if (!wypiecz.pr.has(n)) { wypiecz.pr.add(n); map.updateMatrix?.(); const g = new T.PlaneGeometry(1, 1), uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i) * 8 / (map.repeat.x || 1), uv.getY(i) * 8 / (map.repeat.y || 1)); const m = new T.Mesh(g, new T.MeshBasicMaterial({map, side: T.DoubleSide, toneMapped: false})); m.position.set(.5, .5, 0); m.frustumCulled = false; const s = new T.Scene(); s.add(m); A.viewport.set(n * 8, 0, 8, 8); A.scissor.copy(A.viewport); r.setRenderTarget(A); r.render(s, kamK); g.dispose(); m.material.dispose(); }
     
    A.texture.generateMipmaps = true; A.viewport.set(0, 0, 1, 1); A.scissor.set(0, 0, 0, 0); r.setRenderTarget(A); r.render(new T.Scene(), kamK); A.texture.generateMipmaps = false;
  } finally { r.setRenderTarget(st.c); r.autoClear = st.auto; r.setClearColor(kc, st.al); r.shadowMap.autoUpdate = st.cie; r.shadowMap.needsUpdate = st.nu; r.xr.enabled = st.xr; for (const k of ['calls', 'triangles', 'points', 'lines']) r.info.render[k] = i0[k]; wypieka = false; }
  if (!CZESCI.some(c => !c.gotowe && c.W.parent) && tmp) { tmp.dispose(); tmp = null; for (const m of wMat.values()) m.dispose(); wMat.clear(); KOP.dispose(); }  
}
const wSwiecie = c => { let q = c.W; while (q.parent) q = q.parent; return q.isScene; }, czeka = () => CZESCI.filter(c => !c.gotowe && !c.probowane && wSwiecie(c));
function przyRysowaniu(r, s, k) { if (LOD.reczne || wypieka || !k.isPerspectiveCamera) return; if (REN !== r) { REN = r; r.domElement?.addEventListener?.('webglcontextrestored', () => { wypiecz.pr = null; for (const c of CZESCI) c.gotowe = c.probowane = false; }); } const f = r.info.render.frame; if (f === klatek || f % 4) return; klatek = f; if (f < 30) return; const L = czeka(); if (L.length) { L[0].probowane = true; wypiecz(r, [L[0]]); } }
export const PUSTE = [];
 
function obrazJest(r, A, c) { const L = c.F.filter(f => !f.krata && !f.azur).sort((a, b) => b.r[2] * b.r[3] - a.r[2] * a.r[3]).slice(0, 4); if (!L.length) return true; const b = new Uint8Array(64); let jest = 0; try { for (const f of L) { const [x, y, w, h] = f.r; b.fill(0); r.readRenderTargetPixels(A, floor(x + w / 2) - 2, floor(y + h * .4) - 2, 4, 4, b); let s = 0; for (let i = 3; i < 64; i += 4) s += b[i]; if (s > 16 * 60) jest++; } } catch { return true; } return jest > 0; }
 
export async function wypalDal(r, oddech = () => new Promise(f => setTimeout(f))) { GL = r.getContext(); for (const c of czeka()) { c.probowane = true; wypiecz(r, [c]); await oddech(); } return stanLod(); }

 
const MC = new T.MeshBasicMaterial({side: T.DoubleSide});
export function cienieDomow(grupy, najm = 0  ) { const W = []; for (const g of grupy) for (const c of g.userData.lod || []) { const zr = c.gotowe ? c.dal.geometry : zbudujDal(c); if (!zr) continue; const q = new T.BufferGeometry(), P = zr.attributes.position.array.slice(); c.F.forEach((f, i) => { for (let j = 0; j < 4; j++) { P[i * 12 + j * 3] -= f.n.x * .28; P[i * 12 + j * 3 + 1] -= f.n.y * .28; P[i * 12 + j * 3 + 2] -= f.n.z * .28; } }); const J = Array.from(zr.index.array); c.F.forEach((f, i) => { if (f.krata || f.azur) for (let j = 0; j < 6; j++) J[i * 6 + j] = 0; }); if (najm) { const od = c.sciany * 3, R = zr.userData.R; let n = od; for (let t = 0; t < R.length; t++) if (R[t] >= najm) for (let e = 0; e < 3; e++) J[n++] = J[od + t * 3 + e]; J.length = n; } let PP = P; if (c.o.cien) { const D = []; for (const [a, b, e, f, h, k] of c.o.cien) { const g = new T.BoxGeometry(b - a, f - e, k - h).translate((a + b) / 2, (e + f) / 2, (h + k) / 2).applyMatrix4(c.MU), n = (P.length + D.length) / 3; D.push(...g.attributes.position.array); for (const i of g.index.array) J.push(i + n); } PP = new Float32Array([...P, ...D]); } q.setAttribute('position', new T.BufferAttribute(PP, 3)); q.setIndex(J); q.computeBoundingSphere();  
   const m = new T.Mesh(q, MC); m.name = 'cien_' + c.name; m.castShadow = true; m.matrixAutoUpdate = false; W.push(m); } return W; }


let ZL = null; const _fr = new T.Frustum(), _pm = new T.Matrix4(), _ku = new T.Sphere();
export function zlaczDalekie(kam) {
  if (!ZL) { const m = new T.Mesh(pusta(), MD); m.name = 'domy_dalekie'; m.frustumCulled = false; m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData.ruchome = true; m.userData.styl = false; ZL = {m, gdzie: new Map(), klucz: null, ile: -1}; }
  const widac = c => { let q = c; while (q) { if (!q.visible) return false; q = q.parent; } return true; }, L = CZESCI.filter(c => c.gotowe && c.dal?.geometry.index);
  _fr.setFromProjectionMatrix(_pm.multiplyMatrices(kam.projectionMatrix, kam.matrixWorldInverse)); const A = []; for (const c of CZESCI) { c.autoUpdate = false; if (!widac(c)) continue; c.update(kam); if (LOD.pelne || !c.gotowe || !c.dal.visible || c.dal.material !== MD) continue; c.dal.visible = false; _ku.copy(c.dal.geometry.boundingSphere).applyMatrix4(c.dal.matrixWorld); _ku.radius += 2; if (_fr.intersectsSphere(_ku)) A.push(c); }
  if (L.length !== ZL.ile || A.some(c => ZL.gdzie.get(c)?.g !== c.dal.geometry)) {  
    let nv = 0, ni = 0; ZL.gdzie.clear(); for (const c of L) { const g = c.dal.geometry; ZL.gdzie.set(c, {g, v: nv}); nv += g.attributes.position.count; ni += g.index.count; } const G = new T.BufferGeometry(), T4 = {position: 3, normal: 3, uv: 2, color: 3}; for (const n in T4) { const k = T4[n], a = new Float32Array(nv * k); for (const c of L) { const q = c.dal.geometry.attributes[n], o = ZL.gdzie.get(c).v * k; a.set(q.array.subarray(0, q.count * k), o); if (k === 3 && n !== 'color') for (let i = o; i < o + q.count * 3; i += 3) { _o.fromArray(a, i); n === 'position' ? _o.applyMatrix4(c.dal.matrixWorld) : _o.transformDirection(c.dal.matrixWorld); _o.toArray(a, i); } } G.setAttribute(n, new T.BufferAttribute(a, k)); }
    G.setIndex(new T.BufferAttribute(new (nv > 65535 ? Uint32Array : Uint16Array)(ni), 1).setUsage(T.DynamicDrawUsage)); G.boundingSphere = new T.Sphere(new T.Vector3(), 1e4); ZL.m.geometry.dispose(); ZL.m.geometry = G; ZL.ile = L.length; ZL.klucz = null;
  }
    const fo = (globalThis.innerHeight || 800) / 2 / tan(kam.fov * PI / 360) * kam.zoom, ileDal = c => { const R = c.dal.geometry.userData.R, pelne = c.dal.geometry.index.count; if (!R?.length || LOD.pelne) return pelne; const l = Math.log(max(.05, LOD.px * .35 * c.d0 / fo)) / Math.log(1.2); if (!(abs(l - (c.stDal ?? 1e9)) < .8)) c.stDal = round(l); const r = 1.2 ** c.stDal; let a = 0, b = R.length; while (a < b) { const s = (a + b) >> 1; if (R[s] >= r) a = s + 1; else b = s; } return (c.sciany + a) * 3; };
  for (const c of A) c.ileDal = ileDal(c); const kl = A.map(c => ZL.gdzie.get(c).v + ':' + c.ileDal).join(); if (kl !== ZL.klucz) { ZL.klucz = kl; const I = ZL.m.geometry.index; let n = 0; if (I.array.length > 3 || A.length) for (const c of A) { const {g, v} = ZL.gdzie.get(c), J = g.index.array; for (let i = 0; i < c.ileDal; i++) I.array[n++] = J[i] + v; } I.clearUpdateRanges(); I.addUpdateRange(0, n); I.needsUpdate = true; ZL.m.geometry.setDrawRange(0, n); ZL.m.visible = n > 0; }
  return ZL.m;
}
export const stanLod = () => ({domy: CZESCI.map(c => ({nazwa: c.name, stan: c.daleko ? 'daleko' : c.gotowe ? 'blisko' : 'bez obrazka', bliskoTr: c.bl.reduce((a, q) => a + q.R.length, 0), siatek: c.bl.length, siatekSr: c.bl.filter(q => !q.maly).length + (c.sr ? 1 : 0), dalTr: c.gotowe ? c.dal.geometry.index.count / 3 : 0, scianyTr: c.sciany})), atlas: round(polY / AH * 100)});
