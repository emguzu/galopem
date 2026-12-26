 
 
 
 
 
import * as T from '../lib/three.module.js';
import {OX, OY} from '../swiat/kit.js';
import {M, odlegloscWielokata} from '../swiat/mapa.js';
 
{ const org = T.Material.prototype.clone; T.Material.prototype.clone = function () { const k = org.call(this); if (this.userData.malowany && Object.hasOwn(this, 'onBeforeCompile')) { k.onBeforeCompile = this.onBeforeCompile; k.customProgramCacheKey = this.customProgramCacheKey; } return k; }; }
const {max, min, floor, abs} = Math, v = new T.Vector3(), n3 = new T.Matrix3(), kol = new T.Color();
const srodki = M.budynki.map(b => ({id: b.id, W: b.obrys}));
const PROBKI = new Map(), NP = 32;
 
function probka(tex) {
  if (PROBKI.has(tex)) return PROBKI.get(tex); let w = null; try { const c = document.createElement('canvas'); const s = tex.image; c.width = c.height = NP; const x = c.getContext('2d'); x.imageSmoothingQuality = 'medium'; x.drawImage(s, 0, 0, NP, NP); const D = x.getImageData(0, 0, NP, NP).data; w = new Float32Array(NP * NP * 4); let r = 0, g = 0, b = 0, a = 0; for (let i = 0; i < NP * NP; i++) { kol.setRGB(D[i * 4] / 255, D[i * 4 + 1] / 255, D[i * 4 + 2] / 255, T.SRGBColorSpace); const q = w[i * 4 + 3] = D[i * 4 + 3] / 255; w[i * 4] = kol.r; w[i * 4 + 1] = kol.g; w[i * 4 + 2] = kol.b; r += kol.r * q; g += kol.g * q; b += kol.b * q; a += q; } w.sr = a > 0 ? [r / a, g / a, b / a] : [.5, .5, .5]; } catch {   }
  PROBKI.set(tex, w); return w;
}
 
class Rosnie { constructor(K = Float32Array) { this.K = K; this.a = new K(768); this.length = 0; } push(x, y, z) { const n = this.length; if (n + 3 > this.a.length) { const b = new this.K(this.a.length * 2); b.set(this.a); this.a = b; } this.a[n] = x; if (y === undefined) { this.length = n + 1; return; } this.a[n + 1] = y; if (z === undefined) { this.length = n + 2; return; } this.a[n + 2] = z; this.length = n + 3; } daj() { return this.a.slice(0, this.length); } }
class Kosz {  
  constructor(mat, uv, cien, nazwa) { Object.assign(this, {mat, uvJest: uv, cien, nazwa, p: new Rosnie(), n: new Rosnie(), u: new Rosnie(), c: new Rosnie(), i: new Rosnie(Uint32Array), barwa: []}); }
  siatka() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p.daj(), 3)); g.setAttribute('normal', new T.BufferAttribute(this.n.daj(), 3)); if (this.uvJest) g.setAttribute('uv', new T.BufferAttribute(this.u.daj(), 2)); g.setAttribute('color', new T.BufferAttribute(this.c.daj(), 3)); { const I = this.i.daj(); g.setIndex(new T.BufferAttribute(this.p.length / 3 > 65535 ? I : Uint16Array.from(I), 1)); this.p = this.n = this.u = this.c = this.i = null; } g.computeBoundingSphere(); const m = new T.Mesh(g, this.mat); m.name = this.nazwa; m.castShadow = this.cien; m.receiveShadow = true; m.matrixAutoUpdate = false; return m; }
}
const MD = new T.MeshLambertMaterial({name: 'zlacz_dal', vertexColors: true, side: T.DoubleSide}), WSP = new Map();
const nadaje = m => m.isMesh && !m.isSkinnedMesh && !m.isInstancedMesh && m.visible && !Array.isArray(m.material) && !m.material.transparent && m.material.isMaterial && !m.material.isShaderMaterial && m.userData.styl !== false && !m.userData.styl?.wind && !m.userData.ruchome && !Object.hasOwn(m, 'updateMatrixWorld') && m.geometry.drawRange.count === Infinity;
export class Zlacz {
  constructor() { this.D = []; this.mapaMat = new Map(); this.i = 0; }
  modul(gr) {
    if (gr.userData.rosliny || !gr.visible) return gr; gr.updateMatrixWorld(true); const odw = gr.matrixWorld.clone().invert(), Mt = new T.Matrix4(), DOM = new Map(), usun = []; const chodz = q => { if (!q.visible) return; if (nadaje(q)) usun.push(q); for (const c of q.children) chodz(c); }; chodz(gr); if (!usun.length) return gr;
    for (const m of usun) {
      const g = m.geometry, A = g.attributes, I = g.index?.array, nt = (I ? I.length : A.position.count) / 3, mt = m.material, map = mt.map || null, swieci = mt.emissive && (mt.emissive.r + mt.emissive.g + mt.emissive.b) * (mt.emissiveIntensity ?? 1) > .002, inny = map || swieci || mt.alphaTest || /szk[lł]o|szyb/i.test(mt.name) || Object.keys(mt.userData.styl || {}).length || mt.isMeshBasicMaterial || mt.polygonOffset || mt.flatShading; Mt.multiplyMatrices(odw, m.matrixWorld); n3.getNormalMatrix(Mt); const odwr = Mt.determinant() < 0;
       
      let klucz, mat; if (inny) { klucz = mt.uuid; if (!WSP.has(klucz)) { const k = mt.clone(); k.vertexColors = true; k.color.set('#fff'); k.name = mt.name; k.userData = {...mt.userData}; WSP.set(klucz, k); } mat = WSP.get(klucz); } else { klucz = 'kolor' + mt.type + mt.side; if (!WSP.has(klucz)) WSP.set(klucz, new T.MeshLambertMaterial({name: 'zlacz_kolor', vertexColors: true, side: mt.side})); mat = WSP.get(klucz); } klucz += m.castShadow ? 'c' : '';
      const N = A.position.count, P = new Float32Array(N * 3), Q = new Float32Array(N * 3); for (let i = 0; i < N; i++) { v.fromBufferAttribute(A.position, i).applyMatrix4(Mt); P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z; if (A.normal) { v.fromBufferAttribute(A.normal, i).applyMatrix3(n3).normalize(); Q[i * 3] = v.x; Q[i * 3 + 1] = v.y; Q[i * 3 + 2] = v.z; } else Q[i * 3 + 1] = 1; }
      const cz = mt.vertexColors && A.color, mk = mt.color || kol.set('#fff'), C = new Float32Array(N * 3), pr = !!(map && A.uv), UV = map ? new Float32Array(N * 2) : null, nowe = new Map(); if (map) map.updateMatrix(); const um = map?.matrix.elements, lisc = !!mt.alphaTest, ogien = swieci && !map ? .1 : 0, tx = gr.matrixWorld.elements[12], tz = gr.matrixWorld.elements[14], prog2 = .34 ** 4;
      for (let i = 0; i < N; i++) { C[i * 3] = mk.r * (cz ? cz.getX(i) : 1); C[i * 3 + 1] = mk.g * (cz ? cz.getY(i) : 1); C[i * 3 + 2] = mk.b * (cz ? cz.getZ(i) : 1); if (UV && A.uv) { UV[i * 2] = A.uv.getX(i); UV[i * 2 + 1] = A.uv.getY(i); } }
      let id0 = null, d = null, k = null, ns = null; const w = [0, 0, 0];
      for (let t = 0; t < nt; t++) {
        for (let e = 0; e < 3; e++) w[odwr ? 2 - e : e] = I ? I[t * 3 + e] : t * 3 + e; const a = w[0] * 3, b = w[1] * 3, c = w[2] * 3, id = this.czyj((P[a] + P[b] + P[c]) / 3 + tx + OX, OY - (P[a + 2] + P[b + 2] + P[c + 2]) / 3 - tz);
        if (id !== id0) { id0 = id; d = DOM.get(id); if (!d) DOM.set(id, d = {K: new Map(), dal: new Kosz(MD, false, false, 'dal')}); k = d.K.get(klucz); if (!k) d.K.set(klucz, k = new Kosz(mat, !!map, m.castShadow, mt.name || mat.name)); ns = nowe.get(k); if (!ns) nowe.set(k, ns = new Int32Array(N).fill(-1)); }
        for (let e = 0; e < 3; e++) { const i = w[e], j = i * 3; if (ns[i] < 0) { ns[i] = k.p.length / 3; k.p.push(P[j], P[j + 1], P[j + 2]); k.n.push(Q[j], Q[j + 1], Q[j + 2]); if (UV) k.u.push(UV[i * 2], UV[i * 2 + 1]); k.c.push(C[j], C[j + 1], C[j + 2]); } k.i.push(ns[i]); }
         
        if (lisc && t % 2) continue; const bx = max(P[a], P[b], P[c]) - min(P[a], P[b], P[c]), by = max(P[a + 1], P[b + 1], P[c + 1]) - min(P[a + 1], P[b + 1], P[c + 1]), bz = max(P[a + 2], P[b + 2], P[c + 2]) - min(P[a + 2], P[b + 2], P[c + 2]), naj = max(bx * by, by * bz, bx * bz); if (naj * naj < prog2) continue;
        let U = -1, V = 0; if (pr && !lisc) { const u0 = UV[w[0] * 2], u1 = UV[w[1] * 2], u2 = UV[w[2] * 2], v0 = UV[w[0] * 2 + 1], v1 = UV[w[1] * 2 + 1], v2 = UV[w[2] * 2 + 1], uu = (u0 + u1 + u2) / 3, vv = (v0 + v1 + v2) / 3; if ((max(u0, u1, u2) - min(u0, u1, u2)) * abs(um[0]) + (max(v0, v1, v2) - min(v0, v1, v2)) * abs(um[4]) <= 1.2) { U = uu * um[0] + vv * um[3] + um[6]; U -= floor(U); V = uu * um[1] + vv * um[4] + um[7]; V -= floor(V); if (map.flipY) V = 1 - V; } }
        const D = d.dal, o = D.p.length / 3; if (pr) D.barwa.push(o * 3, map, U, V); for (let e = 0; e < 3; e++) { const j = w[e] * 3; D.p.push(P[j], P[j + 1], P[j + 2]); D.n.push(Q[j], Q[j + 1], Q[j + 2]); D.c.push(C[j] + ogien, C[j + 1] + ogien, C[j + 2]); } D.i.push(o, o + 1, o + 2);
      }
    }
    for (const m of usun) if (m.parent && !m.children.length) m.removeFromParent(); else m.geometry = new T.BufferGeometry();  
    for (const [id, d] of DOM) { const G = new T.Group(); G.name = gr.name + '_' + id; const bl = [...d.K.values()].map(k => k.siatka()), dalB = d.dal.barwa, dal = d.dal.i.length ? d.dal.siatka() : null; if (dal) dal.userData.barwa = dalB; for (const m of bl) G.add(m); if (dal) { dal.visible = false; dal.userData.dal = true; G.add(dal); } const box = new T.Box3(); for (const m of bl) { m.geometry.computeBoundingBox(); box.union(m.geometry.boundingBox); } box.applyMatrix4(gr.matrixWorld); gr.add(G); this.D.push({G, bl, dal, box, daleko: false}); }
    return gr;
  }
   
  async dokoncz(oddech = () => 0) { for (const q of this.D) { const B = q.dal?.userData.barwa; if (!B) continue; const c = q.dal.geometry.attributes.color, a = c.array; for (let i = 0; i < B.length; i += 4) { const p = probka(B[i + 1]); if (!p) continue; const o = B[i], U = B[i + 2]; let j = 0, L = p.sr; if (U >= 0) { L = p; j = (min(NP - 1, floor(B[i + 3] * NP)) * NP + min(NP - 1, floor(U * NP))) * 4; } for (let e = 0; e < 9; e++) a[o + e] *= L[j + e % 3]; } c.needsUpdate = true; delete q.dal.userData.barwa; q.gotowe = true; await oddech(); } }
  czyj(x, y) { const k = floor(x / 2) * 100003 + floor(y / 2); let r = this.mapaMat.get(k); if (r === undefined) { let n = 1e9; const a = floor(x / 2) * 2 + 1, b = floor(y / 2) * 2 + 1; for (const q of srodki) { const d = odlegloscWielokata(a, b, q.W); if (d < n) { n = d; r = q.id; } } this.mapaMat.set(k, r); } return r; }
  aktualizuj(kam, odl) { kam.getWorldPosition(v); let zm = false; for (const q of this.D) { if (!q.gotowe) continue; const d = q.box.distanceToPoint(v), f = d > odl * (q.daleko ? .92 : 1); if (f !== q.daleko || q.nowy === undefined) { q.nowy = 0; q.daleko = f; q.dal.visible = f; for (const m of q.bl) m.visible = !f; zm = true; } } return zm; }
}
