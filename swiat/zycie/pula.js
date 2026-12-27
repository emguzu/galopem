 
 
import * as T from '../../lib/three.module.js'; import * as S from '../styl.js'; import {material} from '../../postacie/rdzen.js';
const TYPY = {Int16Array, Uint16Array, Int8Array, Uint8Array}, W_MAX = 42000, I_MAX = 90000, BOK = 64, K_MAX = BOK * BOK / 4;
let WZ = null;
 
const rozloz = (bin, od, ile, Ty, s) => { const B = new Uint8Array(bin, od, ile * 2), o = new Ty(ile); let j = 0; for (let d = 0; d < s; d++) { let v = 0; for (let i = d; i < ile; i += s, j++) o[i] = v = (v + B[j] + B[ile + j] * 256) & 65535; } return o; }, tablica = (bin, p0, H, k) => { const [o, n, t] = H.T[k]; return H.D?.[k] ? rozloz(bin, p0 + o, n, TYPY[t], H.D[k]) : new TYPY[t](bin, p0 + o, n); };
 
export async function wczytajWzory() {
  if (WZ) return WZ; const u = n => new URL(n, import.meta.url), [bin, tex] = await Promise.all([fetch(u('wzory.bin')).then(o => { if (!o.ok) throw new Error('wzory.bin ' + o.status); return o.arrayBuffer(); }), new T.TextureLoader().loadAsync(u('twarze.webp').href)]);
  const hl = new DataView(bin).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, hl))), p0 = Math.ceil((4 + hl) / 4) * 4, A = {}; for (const k in H.T) A[k] = tablica(bin, p0, H, k);
  tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4; for (const n in H.W) { const w = H.W[n]; w.nazwa = n; if (!w.tusz[0]) w.tusz = [0, 0, 0]; } return WZ = {W: H.W, A, role: H.role, tex};
}
 
export async function dolozWzory(wz, bin2, tex2) {
  if (wz.dolozone) return wz; const [bin, tx] = await Promise.all([fetch(bin2).then(o => { if (!o.ok) throw new Error(bin2 + ' ' + o.status); return o.arrayBuffer(); }), new T.TextureLoader().loadAsync(tex2)]);
  const hl = new DataView(bin).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, hl))), p0 = Math.ceil((4 + hl) / 4) * 4, nI = wz.A.i.length, nV = wz.A.ro.length, a = wz.tex.image, b = tx.image, c = document.createElement('canvas'); if (H.role.join() !== wz.role.join()) throw new Error('inne role barw: node gra/postacie/narzedzia/wypal_dzieci.mjs');
  c.width = a.width + b.width; c.height = Math.max(a.height, b.height); const g = c.getContext('2d'); g.drawImage(a, 0, 0, a.width, c.height); g.drawImage(b, a.width, 0, b.width, c.height); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const A = {};
  for (const k in H.T) { const [, n, ty] = H.T[k], d = tablica(bin, p0, H, k), s = wz.A[k], w = A[k] = new TYPY[ty](s.length + n); w.set(s); w.set(d, s.length); if (k === 'uv') for (let i = 0; i < w.length; i += 2) w[i] = Math.round(w[i] / 2 + (i < s.length ? 0 : 32767.5)); }
  for (const n in wz.W) for (const m of wz.W[n].miny || []) m[0] /= 2; for (const n in H.W) { const w = H.W[n]; w.nazwa = n; w.v0 += nV; for (const l of w.lod) l[0] += nI; for (const m of w.miny) m[0] /= 2; wz.W[n] = w; }
  wz.tex.dispose(); tx.dispose(); wz.A = A; wz.tex = t; wz.dolozone = true; return wz;
}
export class Pula {
  constructor(wz) {
    this.wz = wz; this.E = []; this.wolneW = [[0, W_MAX]]; this.wolneK = [[0, K_MAX]]; this.brudne = true; this.stat = {tr: 0, tusz: 0, cien: 0};
    const g = this.g = new T.BufferGeometry(), at = (n, Ty, k, nor = false) => { const a = new T.BufferAttribute(new Ty(W_MAX * k), k, nor); a.setUsage(T.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.a = {p: at('position', Float32Array, 3), n: at('normal', Int8Array, 4, true), c: at('color', Float32Array, 3), u: at('uv', Uint16Array, 2, true), wl: at('aWlos', Float32Array, 3), nk: at('nKontur', Int8Array, 4, true), si: at('skinIndex', Uint16Array, 4), sw: at('skinWeight', Uint8Array, 4, true)};
     
    const ix = () => { const i = new T.BufferAttribute(new Uint16Array(I_MAX), 1); i.setUsage(T.DynamicDrawUsage); return i; }; g.setIndex(ix()); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e6);
    const m = this.mat = material({mapa: wz.tex, rim: .5, skala: 1.9, sylw: .12}), st = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { st.call(m, s, r); s.vertexShader = s.vertexShader.replace('#include <skinning_vertex>', '#include <skinning_vertex>\nif(vMapUv.y<.95) vMapUv+=vec2(boneMatX[0][3],boneMatX[1][3]); // mina: przesuniecie w atlasie twarzy jedzie w wolnych polach macierzy kosci glowy'); s.fragmentShader = s.fragmentShader.replace('ndl+=dot(fQ,vLs)*fM;', 'if(vMapUv.y>.9935){ fQ*=.12; } ndl+=dot(fQ,vLs)*fM;')  .replace('vMapUv+vec2(b.g,b.r)*.004', 'vMapUv+vec2(b.g*.0005,b.r*.0002)')  .replace('mix(.5,1.,step(vMapUv.y,.9))', 'mix(.9,1.,step(vMapUv.y,.9))').replace('(uPolcien+uSwiatlo*.3)*vec3(.6,.51,.46)', '((uPolcien+uSwiatlo*.3)*vec3(.6,.51,.46)+vec3(.075,.08,.1))');   }; m.customProgramCacheKey = () => 'zycie3';
    const s = this.s = new T.SkinnedMesh(g, m); s.name = 'zycie'; s.frustumCulled = false; s.castShadow = s.receiveShadow = true; s.userData.styl = false; const sz = new T.Skeleton([]); this.km = new Float32Array(BOK * BOK * 4); sz.boneMatrices = this.km; sz.boneTexture = new T.DataTexture(this.km, BOK, BOK, T.RGBAFormat, T.FloatType); sz.boneTexture.needsUpdate = true; sz.update = () => {}; sz.computeBoneTexture = () => sz; this.sz = sz; s.bind(sz, new T.Matrix4()); s.boundingSphere = g.boundingSphere;
     
    const gl = s.customDepthMaterial = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking}); gl.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position-normalize(normal+vec3(1e-5))*.02;'); }; gl.customProgramCacheKey = () => 'zycie_cien';
    const q = this.kontur = S.kontur(s, {grubosc: .0115, przerwy: .02}), g2 = new T.BufferGeometry(); for (const n of ['position', 'normal', 'nKontur', 'skinIndex', 'skinWeight']) g2.setAttribute(n, g.attributes[n]); g2.setIndex(ix()); g2.boundingSphere = g.boundingSphere; q.geometry = this.g2 = g2; q.frustumCulled = false; q.boundingSphere = g.boundingSphere; q.castShadow = false; q.userData.styl = false;
    this.zakres = [0, 0]; s.onBeforeRender = () => g.setDrawRange(0, this.zakres[0]); s.onBeforeShadow = () => g.setDrawRange(this.zakres[0], this.zakres[1]); g.setDrawRange(0, 0); g2.setDrawRange(0, 0);
  }
  _wez(L, n) { for (let i = 0; i < L.length; i++) if (L[i][1] >= n) { const o = L[i][0]; L[i][0] += n; L[i][1] -= n; if (!L[i][1]) L.splice(i, 1); return o; } return -1; }
  _oddaj(L, o, n) { let i = 0; while (i < L.length && L[i][0] < o) i++; L.splice(i, 0, [o, n]); for (let j = L.length - 1; j > 0; j--) if (L[j - 1][0] + L[j - 1][1] === L[j][0]) { L[j - 1][1] += L[j][1]; L.splice(j, 1); } }
   
  wstaw(nazwa, kolory) { return this._wstaw(nazwa, kolory) || this.druga?._wstaw(nazwa, kolory) || null; }  
  _wstaw(nazwa, kolory) {
    const {W, A, role} = this.wz, w = W[nazwa]; if (!w) throw new Error('zycie: brak wzoru ' + nazwa); const o = this._wez(this.wolneW, w.nv); if (o < 0) return null; const nk = w.kosci.length, ko = this._wez(this.wolneK, nk); if (ko < 0) { this._oddaj(this.wolneW, o, w.nv); return null; }
    const {p, n, c, u, wl, nk: k2, si, sw} = this.a, s = w.v0, P = role.map(r => kolory?.[r]); for (let i = 0; i < w.nv; i++) {
      const a = o + i, b = s + i; for (let j = 0; j < 3; j++) { p.array[a * 3 + j] = A.p[b * 3 + j] / 3200; wl.array[a * 3 + j] = A.wl[b * 3 + j] / 2000; n.array[a * 4 + j] = A.n[b * 3 + j]; k2.array[a * 4 + j] = A.nk[b * 3 + j]; } u.array[a * 2] = A.uv[b * 2]; u.array[a * 2 + 1] = A.uv[b * 2 + 1];
      const r = A.ro[b], q = r && P[r - 1]; for (let j = 0; j < 3; j++) { const v = A.c[b * 3 + j] / 255, l = v * v * 2; c.array[a * 3 + j] = q ? Math.min(1, q[j] * l) : l; } for (let j = 0; j < 4; j++) { si.array[a * 4 + j] = A.si[b * 4 + j] + ko; sw.array[a * 4 + j] = A.sw[b * 4 + j]; } }
    for (const k in this.a) { const q = this.a[k]; q.addUpdateRange(o * q.itemSize, w.nv * q.itemSize); q.needsUpdate = true; } const e = {P: this, w, o, ko, nk, m: this.km.subarray(ko * 16, (ko + nk) * 16), lod: 2, wid: false}; e.m.fill(0); this.E.push(e); return e;
  }
  usun(e) { if (e.P !== this) return e.P.usun(e); const i = this.E.indexOf(e); if (i < 0) return; this.E.splice(i, 1); this._oddaj(this.wolneW, e.o, e.w.nv); this._oddaj(this.wolneK, e.ko, e.nk); if (e.wid) this.brudne = true; }
   
  ustaw(e, lod, wid, tusz, cien) { if (e.lod === lod && e.wid === wid && e.tusz === tusz && e.cien === cien) return; Object.assign(e, {lod, wid, tusz, cien}); e.P.brudne = true; }
   
  zloz(ruch = true) { this._zloz(ruch); const d = this.druga; if (d) { d._zloz(ruch); this.stat = {...this.stat0}; for (const k in this.stat) this.stat[k] += d.stat0?.[k] || 0; } }
  _zloz(ruch) {
    if (ruch) this.sz.boneTexture.needsUpdate = true; if (!this.brudne) return; this.brudne = false; const I = this.wz.A.i, a = this.g.index.array, b = this.g2.index.array; let n = 0, k = 0; const dopisz = (cel, j, od, ile, o) => { for (let i = 0; i < ile; i++) cel[j + i] = I[od + i] + o; return j + ile; };
    for (const e of this.E) if (e.wid) { const [od, ile] = e.w.lod[e.lod]; if (n + ile > I_MAX * .85) continue; n = dopisz(a, n, od, ile, e.o); if (e.tusz && e.w.tusz[e.lod] && k + e.w.tusz[e.lod] < I_MAX) k = dopisz(b, k, od, e.w.tusz[e.lod], e.o); } let c = n; for (const e of this.E) if (e.cien) { const [od, ile] = e.w.lod[2]; if (c + ile < I_MAX) c = dopisz(a, c, od, ile, e.o); }
    this.zakres = [n, c - n]; this.g.setDrawRange(0, n); this.g2.setDrawRange(0, k); this.g.index.clearUpdateRanges(); this.g2.index.clearUpdateRanges(); if (c) this.g.index.addUpdateRange(0, c); if (k) this.g2.index.addUpdateRange(0, k); this.g.index.needsUpdate = this.g2.index.needsUpdate = true; this.stat = this.stat0 = {tr: n / 3, tusz: k / 3, cien: (c - n) / 3}; this.s.visible = c > 0; this.kontur.visible = k > 0;
  }
  zniszcz() { this.g.dispose(); this.g2.dispose(); this.mat.dispose(); this.s.customDepthMaterial.dispose(); this.kontur.material.dispose(); this.sz.boneTexture.dispose(); }
}
