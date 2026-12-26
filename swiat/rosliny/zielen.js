 
 
 
 
 
import * as T from '../../lib/three.module.js';
import {Kreator, zListy} from './kreator.js'; import {GATUNKI, WARIANTY, barwy} from './gatunki.js'; import {UV, losy, atlas} from './atlas.js';
import {materialRoslin, glebiaRoslin, materialDali, materialOpadu, materialPieczenia, materialKopii, uRos, PRZEN, U} from './material.js';
import {LEKKO} from '../../gra/oszczedny.js';  
const KOM = 16, {max, min, sqrt, floor, ceil, abs} = Math, CZW = 12, WK = CZW * 4, TK = CZW * 2, SZT = 1024;  
 
export const ZASIEG = {drzewo: [20, 50, 900], krzew: [11, 26, 170], bylina: [6.5, 15, 60], trawa: [8, 17, 70], woda: [10, 22, 190], dywan: [9, 40, 0], glaz: [14, 34, 160]};
const WLASNY = {trawa: [8, 17, 46], mech: [8, 22, 0], grzybien: [16, 46, 0], luskiewnik: [6, 14, 0], sosna_formowana: [22, 60, 900], trawa_wysoka: [8, 16, 80], glicynia_pergola: [20, 60, 300]};
 
export const BUDZET = {tr: 60000, cien: 14000};
const GEO = new Map();
 
export function geometria(id, pora, lod = 0, w = 0) { const k = `${id}|${pora}|${lod}|${w}`; if (GEO.has(k)) return GEO.get(k); let h = 7 + w * 131; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 9973; const K = new Kreator(h, barwy(id, pora), lod); GATUNKI[id].buduj(K, pora, lod); const g = K.geometria(); g.userData = {trojkaty: K.trojkaty}; GEO.set(k, g); return g; }

 
class Magazyn {
  constructor() { this.n = 0; this.u = new Uint32Array(SZT * 64 * 8); this.f = new Float32Array(this.u.buffer); }
   
  dodaj(g) {
    const A = n => g.attributes[n].array, P = A('position'), N = A('normal'), U = A('uv'), C = A('color'), Q = A('kol2'), X = A('cecha'), I = g.index.array, Cz = [];
    for (let i = 0; i < I.length; i += 3) { const a = I[i], b = I[i + 1], c = I[i + 2], d = I[i + 3], e = I[i + 4]; if (i + 5 < I.length && d === a && e === c) { Cz.push(a, b, c, I[i + 5]); i += 3; } else if (i + 5 < I.length && d === c && e === b) { Cz.push(c, a, b, I[i + 5]); i += 3; } else Cz.push(a, b, c, c); }
    const od = this.n, ile = ceil(Cz.length / WK); while (Cz.length < ile * WK) Cz.push(Cz[0], Cz[0], Cz[0], Cz[0]); const potrz = ceil((od + ile) * WK / SZT) * SZT * 8; if (potrz > this.u.length) { const n = new Uint32Array(max(potrz, ceil(this.u.length * 1.5 / SZT / 8) * SZT * 8)); n.set(this.u); this.u = n; this.f = new Float32Array(n.buffer); }
    const {u, f} = this, z = (v, s) => max(0, min(255, Math.round(v * s))), kw = v => z(sqrt(max(0, v)), 255), zn = v => z(v * .5 + .5, 255); let q = od * WK * 8;
    for (const i of Cz) { f[q] = P[i * 3]; f[q + 1] = P[i * 3 + 1]; f[q + 2] = P[i * 3 + 2]; u[q + 3] = (Math.round(U[i * 2] * 65535) | Math.round(U[i * 2 + 1] * 65535) << 16) >>> 0; u[q + 4] = (zn(N[i * 3]) | zn(N[i * 3 + 1]) << 8 | zn(N[i * 3 + 2]) << 16 | z(X[i * 2], 200) << 24) >>> 0; u[q + 5] = (kw(C[i * 3]) | kw(C[i * 3 + 1]) << 8 | kw(C[i * 3 + 2]) << 16 | z(X[i * 2 + 1], 50) << 24) >>> 0; u[q + 6] = (kw(Q[i * 3]) | kw(Q[i * 3 + 1]) << 8 | kw(Q[i * 3 + 2]) << 16) >>> 0; q += 8; }
    this.n += ile; return [od, ile];
  }
  tekstura() { const h = max(1, ceil(this.n * WK / SZT)), t = new T.DataTexture(this.u.slice(0, SZT * h * 8), SZT * 2, h, T.RGBAIntegerFormat, T.UnsignedIntType); t.internalFormat = 'RGBA32UI'; t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; this.u = this.f = null; return t; }
}
 
function siatkaKawalkow(ile, mat, nazwa) {
  const g = new T.InstancedBufferGeometry(), b = new T.InstancedInterleavedBuffer(new Float32Array(ile * 16), 16).setUsage(T.DynamicDrawUsage), p = [], I = []; for (let i = 0; i < WK; i++) p.push(i, 0, 0); for (let i = 0; i < WK; i += 4) I.push(i, i + 1, i + 2, i, i + 2, i + 3);
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(I); ['aP', 'aT', 'aK', 'aL'].forEach((n, i) => g.setAttribute(n, new T.InterleavedBufferAttribute(b, 4, i * 4))); g.instanceCount = 0; const m = new T.Mesh(g, mat); m.frustumCulled = false; m.userData.styl = false; m.name = nazwa; m.matrixAutoUpdate = false; return {m, g, b, A: b.array, poj: ile, n: 0};
}
const wyslij = (a, n) => { a.clearUpdateRanges(); a.addUpdateRange(0, n); a.needsUpdate = true; };

export class Zielen {
  constructor({atlasRozm = 2048, jakosc = 1, cienZasieg = 62, opad = 220, budzet} = {}) { this.jakosc = jakosc; this.budzet = {...BUDZET, ...budzet}; this.atlasRozm = atlasRozm; atlas(atlasRozm); this.cienZasieg = cienZasieg; this.ileOpadu = opad; this.typy = new Map(); this.grupa = new T.Group(); this.grupa.name = 'zielen'; this.grupa.userData.styl = false; this.ost = null; this.stan = {}; this.zw = 1; }
   
  dodaj(id, x, y, z, {s = 1, sy = s, a = 0, pora = 'lato', kol, kw, norm, w} = {}) {
    if (!GATUNKI[id]) throw new Error('Nie ma gatunku: ' + id); w ??= abs(floor(x * 7.3) * 31 + floor(z * 5.1) * 17) % (WARIANTY[id] || 1); const k = id + '|' + pora + (w ? '|' + w : ''); let t = this.typy.get(k); if (!t) this.typy.set(k, t = {id, pora, w, k, l: []}); t.l.push({x, y, z, s, sy, a, kol, kw, norm}); return this;
  }
  get ile() { let n = 0; for (const t of this.typy.values()) n += t.l ? t.l.length : t.M.length / 16; return n; }
   
  zbuduj(renderer) { for (const _ of this.kroki(renderer)); return this.grupa; }
   
  async zbudujPowoli(renderer, postep, ms = 12) { let t = performance.now(); for (const u of this.kroki(renderer)) if (performance.now() - t > ms) { postep?.(u); await new Promise(f => setTimeout(f)); t = performance.now(); } postep?.(1); return this.grupa; }
  *kroki(renderer) {
    for (const u of atlas.kroki(this.atlasRozm)) yield .12 * u; const g = this.grupa, mag = new Magazyn(); let nr = 0; this.T = []; this.komorki = new Map();
    for (const t of this.typy.values()) {
      const G = GATUNKI[t.id], n = t.l.length, z = [...(WLASNY[t.id] || ZASIEG[G.typ])]; t.nr = nr++; t.zas = z; t.typ = G.typ; const jeden = LEKKO && z[1] > 0; if (jeden) z[0] = 0; const g0 = geometria(t.id, t.pora, jeden ? 1 : 0, t.w); if (z[1]) yield .12 + .6 * nr / this.typy.size; const g1 = z[1] && !jeden ? geometria(t.id, t.pora, 1, t.w) : null, b = g0.boundingBox; t.wys = b.max.y; t.szer = 2 * max(-b.min.x, b.max.x, -b.min.z, b.max.z); t.y0 = max(b.min.y, G.typ === 'woda' ? -.3 : -.1); t.g1 = !!g1;
      t.cien = (G.typ === 'drzewo' || G.typ === 'krzew' && t.wys > .7) ? 1 : 0; t.kaw = [mag.dodaj(g0), g1 ? mag.dodaj(g1) : [0, 0], t.cien && !(LEKKO && G.typ === 'krzew') ? mag.dodaj(geometria(t.id, t.pora, 2, t.w)) : [0, 0]]; if (t.cien) GEO.delete(`${t.id}|${t.pora}|2|${t.w}`); GEO.delete(`${t.id}|${t.pora}|0|${t.w}`); GEO.delete(`${t.id}|${t.pora}|1|${t.w}`); if (jeden) { t.kaw[1] = t.kaw[0]; t.g1 = true; }
      t.S = new Uint8Array(n).fill(9); t.Sp = new Uint8Array(n); t.C = new Float32Array(n).fill(-1); t.W = new Int32Array(n).fill(-9); t.M = new Float32Array(n * 16); t.F = new Float32Array(n * 11); t.l.sort((a, b) => (floor(a.x / KOM) - floor(b.x / KOM)) || (floor(a.z / KOM) - floor(b.z / KOM))); const zz = max(...z); let kl = null, zak = null, m = null, K = null;
      t.l.forEach((o, i) => {  
        const c = Math.cos(o.a), s = Math.sin(o.a), k = o.kol, w = o.kw; t.M.set([c * o.s, 0, -s * o.s, 0, 0, o.sy, 0, 0, s * o.s, 0, c * o.s, 0, o.x, o.y, o.z, 1], i * 16); t.F.set([k ? k[0] : 1, k ? k[1] : 1, k ? k[2] : 1, w ? w[0] : 1, w ? w[1] : 1, w ? w[2] : 1, o.s, o.sy, o.a, o.norm?.x || 0, o.norm?.z || 0], i * 11);
        const I = floor(o.x / KOM), J = floor(o.z / KOM); m = I * 4096 + J; if (m !== kl) { kl = m; K = this.komorki.get(m); if (!K) this.komorki.set(m, K = {x: (I + .5) * KOM, z: (J + .5) * KOM, y0: 1e9, y1: -1e9, w: [], zas: 0, r: 0}); K.w.push(zak = {t, od: i, do: i}); K.zas = max(K.zas, zz); }
        zak.do = i + 1; K.y0 = min(K.y0, o.y); K.y1 = max(K.y1, o.y + t.wys * o.sy); K.r = max(K.r, KOM * .71 + t.szer * o.s * .5);
      });
      this.T.push(t); t.l = null; yield .12 + .6 * nr / this.typy.size;
    }
    this.lista = [...this.komorki.values()]; this.tex = uRos.value = mag.tekstura(); this.stan.wierzcholki_MB = +(this.tex.image.data.byteLength / 1048576).toFixed(1); yield .74;
    const J = this.poj = ceil(this.budzet.tr * 1.4 / TK); this.bl = siatkaKawalkow(J, materialRoslin(), 'zielen_blisko'); this.bl.m.receiveShadow = true; this.bl.m.renderOrder = -2; g.add(this.bl.m);
    const c = this.ci = siatkaKawalkow(ceil(this.budzet.cien * 1.3 / TK), materialRoslin(), 'zielen_cien'); c.m.castShadow = true; c.m.customDepthMaterial = glebiaRoslin(); c.m.onBeforeShadow = () => { c.g.instanceCount = c.n; }; c.m.onAfterShadow = () => { c.g.instanceCount = 0; }; g.add(c.m);  
    for (const u of this.piecz(renderer)) yield .75 + .23 * u; this.zbudujDal(); this.zbudujOpad();
    if (!this.sluchacz) { const pl = renderer.domElement; pl.addEventListener('webglcontextrestored', this.sluchacz = () => this.odtworz(renderer)); } yield 1;
  }
   
  odtworz(renderer) { if (!this.T) return; for (const _ of this.piecz(renderer)); this.ost = null; }
   
  ulozDal() {
    const W = this.atlasRozm; for (let sk = 1; ; sk *= .94) {
      const L = this.T.filter(t => t.zas[2]).map(t => { const h = 8 * Math.round((t.typ === 'drzewo' ? 256 : t.typ === 'krzew' || t.typ === 'glaz' ? 128 : 104) * sk / 8), w = min(320, max(32, ceil(h * t.szer * 1.02 / (t.wys - t.y0) / 8) * 8)); return {t, h, w}; }).sort((a, b) => b.h - a.h || b.w - a.w); let x = 0, y = 0, rz = 0;
      for (const o of L) { if (x + o.w > W) { x = 0; y += rz; rz = 0; } o.x = x; o.y = y; x += o.w; rz = max(rz, o.h); } const H = ceil((y + rz) / 64) * 64 || 64; if (H <= W || sk < .2) return {L, W, H, sk};
    }
  }
   
  *piecz(r) {
    const {L, W, H, sk} = this.ukl ||= this.ulozDal(), MW = 320, MH = 256; this.stan.dal = [W, H]; const cel = (w, h) => { const t = new T.WebGLRenderTarget(w, h, {samples: 0, depthBuffer: false, generateMipmaps: false, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, type: T.UnsignedByteType}); t.texture.colorSpace = T.NoColorSpace; t.texture.anisotropy = 2; return t; };
    const A = this.dalA ||= cel(W, H), B = this.dalB ||= cel(W / 2, H / 2), maly = new T.WebGLRenderTarget(MW, MH, {samples: 4, type: T.UnsignedByteType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false}); A.texture.generateMipmaps = B.texture.generateMipmaps = false; this.stan.dal_MB = +((W * H * 1.25 * 4 * 1.34 + MW * MH * 36) / 1048576).toFixed(1);
    const ile = max(1, ...L.map(o => o.t.kaw[0][1])), ob = siatkaKawalkow(ile, null, 'pieczenie'), sc = new T.Scene(), sk2 = new T.Scene(), k = new T.OrthographicCamera(-1, 1, 1, -1, -50, 50), kop = new T.Mesh(new T.PlaneGeometry(2, 2), materialKopii(maly.texture)); kop.frustumCulled = false; sk2.add(kop); sc.add(ob.m); const M = [materialPieczenia(0), materialPieczenia(1)];
    const tlo = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({depthTest: false, depthWrite: false, blending: T.NoBlending, uniforms: {k: {value: new T.Color()}}, vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform vec3 k; void main(){ gl_FragColor=vec4(k,0.); }'})); tlo.frustumCulled = false; tlo.renderOrder = -1; sc.add(tlo);  
    const p = 2, stan = () => ({st: r.getRenderTarget(), kol: r.getClearColor(new T.Color()), al: r.getClearAlpha(), ac: r.autoClear, tm: r.toneMapping, au: r.shadowMap.autoUpdate}), wroc = s => { r.setRenderTarget(s.st); r.setClearColor(s.kol, s.al); r.autoClear = s.ac; r.toneMapping = s.tm; r.shadowMap.autoUpdate = s.au; };
    for (let nr = 0; nr < L.length; nr++) {
      const o = L[nr], {t} = o, [od, n] = t.kaw[0], s = zListy(barwy(t.id, t.pora).lisc || '#777', .4), u = stan(); r.shadowMap.autoUpdate = false; r.autoClear = false; r.toneMapping = T.NoToneMapping; r.setClearColor(0, 0);
      for (let i = 0; i < n; i++) ob.A.set([0, 0, 0, od + i, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0], i * 16); wyslij(ob.b, n * 16); ob.g.instanceCount = n; k.left = -t.szer / 2; k.right = t.szer / 2; k.bottom = t.y0; k.top = t.wys; k.updateProjectionMatrix();
      for (const tryb of [0, 1]) {
        const c = tryb ? B : A, d = tryb ? 2 : 1; ob.m.material = M[tryb]; tryb ? tlo.material.uniforms.k.value.setRGB(.5, .6, 0, T.LinearSRGBColorSpace) : tlo.material.uniforms.k.value.setRGB(sqrt(s.r * .6), sqrt(s.g * .6), sqrt(s.b * .6), T.LinearSRGBColorSpace);
        maly.viewport.set(0, 0, o.w - 2 * p, o.h - 2 * p); maly.scissor.set(0, 0, MW, MH); r.setRenderTarget(maly); r.clear(); r.render(sc, k); kop.material.uniforms.uSk.value.set((o.w - 2 * p) / MW, (o.h - 2 * p) / MH);
        c.viewport.set(o.x / d, o.y / d, o.w / d, o.h / d); c.scissor.copy(c.viewport); c.scissorTest = true; kop.material.uniforms.uBrzeg.value.set(p / o.w, p / o.h); r.setRenderTarget(c); if (nr === L.length - 1) c.texture.generateMipmaps = true; r.render(sk2, k);  
      }
      t.rect = [(o.x + p) / W, (o.y + p) / H, (o.w - 2 * p) / W, (o.h - 2 * p) / H]; wroc(u); if (nr % 2) yield nr / L.length;
    }
    maly.dispose(); ob.g.dispose(); M.forEach(m => m.dispose()); kop.material.dispose(); kop.geometry.dispose(); tlo.material.dispose(); tlo.geometry.dispose();
  }
  zbudujDal() {
    const ile = this.T.reduce((n, t) => n + (t.zas[2] ? t.M.length / 16 : 0), 0), poj = this.dalPoj = min(ile, 9000) || 1, b = this.dalBuf = new T.InstancedInterleavedBuffer(new Float32Array(poj * 20), 20).setUsage(T.DynamicDrawUsage), g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    [['aPoz', 4, 0], ['aRect', 4, 4], ['aWym', 4, 8], ['aSk', 2, 12], ['aKol', 3, 14], ['aKw', 3, 17]].forEach(([n, i, o]) => g.setAttribute(n, new T.InterleavedBufferAttribute(b, i, o))); g.instanceCount = 0; const m = this.dal = new T.Mesh(g, materialDali(this.dalA.texture, this.dalB.texture)); m.frustumCulled = false; m.receiveShadow = false; m.renderOrder = 1; m.userData.styl = false; m.name = 'zielen_dal'; this.grupa.add(m);
  }
  zbudujOpad() {
    const n = this.ileOpadu; if (!n) return; const b = this.opBuf = new T.InstancedInterleavedBuffer(new Float32Array(n * 15), 15).setUsage(T.DynamicDrawUsage), g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, -.5, .5, 0, -.5, .5, .12, .5, -.5, .12, .5], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    [['aPoz', 4, 0], ['aRect', 4, 4], ['aRuch', 4, 8], ['aKol', 3, 12]].forEach(([q, i, o]) => g.setAttribute(q, new T.InterleavedBufferAttribute(b, i, o))); g.instanceCount = 0; const m = this.opad = new T.Mesh(g, materialOpadu()); m.frustumCulled = false; m.userData.styl = false; m.name = 'zielen_opad'; this.grupa.add(m);
  }
   
  wazne(test, m) { for (const t of this.T || []) { let W = null; for (let i = 0, n = t.M.length / 16; i < n; i++) if (test(t.id, t.M[i * 16 + 12], t.M[i * 16 + 14])) (W ||= new Float32Array(n))[i] = m; t.wazny = W; } this.ost = null; }
  zerujPlynnosc() { this.zw = 1; this.ost = null; }
   
  aktualizuj(k, wymus = false) {
    k.updateMatrixWorld(); const e = k.matrixWorld.elements, x = e[12], y = e[13], z = e[14], fx = -e[8], fy = -e[9], fz = -e[10], o = this.ost; if (!wymus && o && (x - o[0]) ** 2 + (z - o[2]) ** 2 + (y - o[1]) ** 2 < 1.4 && fx * o[3] + fy * o[4] + fz * o[5] > .9975 && !(this.konczy && U.uCzas.value > this.konczy)) return false; this.konczy = 0; const teraz = U.uCzas.value + .001, nrP = this.nrP = (this.nrP || 0) + 1; if (wymus || !o) this.zw = 1; this.ost = [x, y, z, fx, fy, fz];
    const kb = this.kb ||= k.clone(); kb.copy(k); kb.fov = min(150, k.fov + 12); kb.aspect = k.aspect * 1.08; kb.updateProjectionMatrix(); const fr = this.fr ||= new T.Frustum(), pm = this.pm ||= new T.Matrix4(); fr.setFromProjectionMatrix(pm.multiplyMatrices(kb.projectionMatrix, k.matrixWorldInverse)); const kula = this.kula ||= new T.Sphere(), PL = fr.planes, J = this.jakosc, JB = .4 + .6 * min(1, J), cz2 = this.cienZasieg ** 2;
     
    const Q = this.listy ||= {bt: new Uint16Array(12000), bi: new Uint32Array(12000), br: new Float32Array(12000), dt: new Uint16Array(24000), di: new Uint32Array(24000), dr: new Float32Array(24000), ct: new Uint16Array(3000), ci: new Uint32Array(3000), cr: new Float32Array(3000), kosz: new Uint32Array(257), por: new Uint32Array(24000), kb: new Float64Array(65), kc: new Float64Array(65)}, KB = Q.kb.fill(0), KC = Q.kc.fill(0); let nb = 0, nd = 0, nc = 0; const op = [];
    for (const K of this.lista) {
      const dx = K.x - x, dz = K.z - z, d = sqrt(dx * dx + dz * dz) - K.r; if (d > K.zas) continue; kula.center.set(K.x, (K.y0 + K.y1) / 2, K.z); kula.radius = Math.hypot(K.r, (K.y1 - K.y0) / 2); const wid = fr.intersectsSphere(kula), cien = d < this.cienZasieg; if (!wid && !cien) continue;
      for (const w of K.w) {
        const {t} = w, M = t.M, F = t.F, z0 = t.zas[0] * J, z1 = t.zas[1] * J, z2 = t.zas[2], zB = max(z0, z1), b2 = zB * zB, c2 = z2 * z2, zC = t.typ === 'krzew' ? 900 : cz2; if (d > max(zB, z2) || !wid && !t.cien) continue; const T0 = t.kaw[0][1] * TK, T1 = t.kaw[1][1] * TK, TC = t.kaw[2][1] * TK, promien = Math.hypot(t.szer, t.wys) / 2;
        for (let i = w.od; i < w.do; i++) {
          const m = i * 16, px = M[m + 12] - x, pz = M[m + 14] - z, r2 = px * px + pz * pz; if (t.cien && r2 < zC && nc < 3000) { Q.ct[nc] = t.nr; Q.ci[nc] = i; Q.cr[nc++] = r2; KC[min(64, ceil(sqrt(r2 / zC) * 64))] += TC; }
          if (!wid) continue; if (r2 >= b2 && !(t.S[i] < 2 && t.W[i] === nrP - 1) && !(t.C[i] > teraz - PRZEN) && !(t.wazny?.[i] && r2 < t.wazny[i] * t.wazny[i])) { t.S[i] = 2; t.W[i] = nrP; if (r2 < c2 && nd < 24000) { Q.dt[nd] = t.nr; Q.di[nd] = i; Q.dr[nd++] = r2; } continue; }
          const s = F[i * 11 + 6], cy = M[m + 13] + t.wys * .5 * F[i * 11 + 7], R = promien * s + .3; let poza = false; for (let q = 0; q < 6; q++) { const P = PL[q], n = P.normal; if (n.x * M[m + 12] + n.y * cy + n.z * M[m + 14] + P.constant < -R) { poza = true; break; } } if (poza || nb >= 12000) continue;
          Q.bt[nb] = t.nr; Q.bi[nb] = i; Q.br[nb++] = r2; const r = sqrt(r2); if (z1) { KB[min(64, ceil(r / z1 * 64))] += T1; KB[min(64, ceil(r / z0 * 64))] += r < z0 ? T0 - T1 * (r < z0 * .91 ? 1 : 0) : 0; } else KB[min(64, ceil(r / z0 * 64))] += T0;
          if (t.typ === 'drzewo' && r2 < 1600 && OPAD[t.id]?.[t.pora]) op.push({t, m, r2});
        }
      }
    }
     
    const zmiesci = (K, lim) => { let s = 0, i = 0; for (; i <= 64; i++) if ((s += K[i]) > lim) break; return max(.22, min(1, (i - 1) / 64)); }, cel = zmiesci(KB, this.budzet.tr * JB), zw = this.zw = cel < this.zw ? cel : min(cel, this.zw + .03), zwC = zmiesci(KC, this.budzet.cien * JB);
     
    const uloz = (R, n, zas) => { const H = Q.kosz.fill(0), P = Q.por, s = 256 / zas; for (let i = 0; i < n; i++) H[min(255, sqrt(R[i]) * s | 0) + 1]++; for (let i = 0; i < 256; i++) H[i + 1] += H[i]; for (let i = 0; i < n; i++) P[H[min(255, sqrt(R[i]) * s | 0)]++] = i; return P; };
    const bl = this.bl, A = bl.A; let n = 0; const wstaw = (S, t, i, lod, zan, n) => { const [od, ile] = t.kaw[lod], m = i * 16, f = i * 11, {M, F} = t, A = S.A; for (let j = 0; j < ile && n < S.poj; j++) { const q = n++ * 16; A[q] = M[m + 12]; A[q + 1] = M[m + 13]; A[q + 2] = M[m + 14]; A[q + 3] = od + j; A[q + 4] = F[f + 8]; A[q + 5] = F[f + 6]; A[q + 6] = F[f + 7]; A[q + 7] = zan; A[q + 8] = F[f]; A[q + 9] = F[f + 1]; A[q + 10] = F[f + 2]; A[q + 11] = F[f + 9]; A[q + 12] = F[f + 3]; A[q + 13] = F[f + 4]; A[q + 14] = F[f + 5]; A[q + 15] = F[f + 10]; } return n; };
     
    let por = uloz(Q.br, nb, 60); for (let q = 0; q < nb; q++) { const c = por[q], t = this.T[Q.bt[c]], i = Q.bi[c], r = sqrt(Q.br[c]), z0 = t.zas[0] * J * zw, z1 = t.zas[1] * J * zw, zk = z1 || z0; let zo = zk; if (t.wazny?.[i]) zo = max(zo, t.wazny[i]); const st = t.S[i], ciag = t.W[i] === nrP - 1 && st < 9, cel = r < z0 * (ciag && st > 0 ? .92 : 1) ? 0 : r < zo * (ciag && st > 1 ? .92 : 1) && z1 ? 1 : 2; t.W[i] = nrP; if (cel !== st) { if (ciag && !wymus) { t.Sp[i] = st; t.C[i] = teraz; } else t.C[i] = -1; t.S[i] = cel; }
      const mija = t.C[i] > teraz - PRZEN; if (mija) this.konczy = max(this.konczy || 0, t.C[i] + PRZEN + .02); if (cel < 2) n = wstaw(bl, t, i, cel, mija ? -t.C[i] : 0, n); if (mija && t.Sp[i] < 2) n = wstaw(bl, t, i, t.Sp[i], t.C[i], n); if ((cel === 2 || mija && t.Sp[i] === 2) && t.zas[2] && nd < 24000) { Q.dt[nd] = Q.bt[c]; Q.di[nd] = i; Q.dr[nd++] = Q.br[c]; } }
    bl.n = bl.g.instanceCount = n; bl.m.visible = n > 0; if (n) wyslij(bl.b, n * 16);
    const D = this.dalBuf.array; let m2 = 0; por = uloz(Q.dr, nd, 420); for (let u = 0; u < nd && m2 < this.dalPoj; u++) { const c = por[u], t = this.T[Q.dt[c]], i = Q.di[c], m = i * 16, f = i * 11, {M, F} = t, z2 = t.zas[2], g = min(1, (z2 - sqrt(Q.dr[c])) / (z2 * .3)), q = m2++ * 20, R = t.rect, mi = t.C[i] > teraz - PRZEN, zk = !mi ? .5 : t.S[i] === 2 ? 1 + t.C[i] : 1e5 + t.C[i]; D[q] = M[m + 12]; D[q + 1] = M[m + 13]; D[q + 2] = M[m + 14]; D[q + 3] = (i * 7 % 13) < 6 ? zk : -zk; D[q + 4] = R[0]; D[q + 5] = R[1]; D[q + 6] = R[2]; D[q + 7] = R[3]; D[q + 8] = t.szer; D[q + 9] = t.y0; D[q + 10] = t.wys - t.y0; D[q + 11] = t.typ === 'drzewo' ? .5 : .3; D[q + 12] = F[f + 6] * g; D[q + 13] = F[f + 7] * g; for (let j = 0; j < 6; j++) D[q + 14 + j] = F[f + j]; }
    this.dal.geometry.instanceCount = m2; this.dal.visible = m2 > 0; if (m2) wyslij(this.dalBuf, m2 * 20);
    const C = this.ci; let nn = 0; for (let q = 0; q < nc; q++) { const t = this.T[Q.ct[q]], R = (t.typ === 'krzew' ? 900 : cz2) * zwC * zwC; if (Q.cr[q] < R) nn = wstaw(C, t, Q.ci[q], 2, 0, nn); } C.n = nn; C.g.instanceCount = 0; C.m.visible = nn > 0 && !C.m.userData.tylkoCien; if (nn) wyslij(C.b, nn * 16);
    this.stan = {...this.stan, tr: n * TK + m2 * 2, trCien: nn * TK, wyw: 2 + (this.opad?.visible ? 1 : 0), dalekich: m2, zw: +zw.toFixed(2), sztuk: nb}; if (this.opad) this.ustawOpad(op); return true;
  }
   
  zuzycie() { const o = new Map(), A = this.bl.A, W = []; for (const t of this.T) t.kaw.forEach(([a, n], l) => n && W.push([a, a + n, t.k + ' lod' + l])); W.sort((a, b) => a[0] - b[0]); for (let i = 0; i < this.bl.n; i++) { const c = A[i * 16 + 3]; let l = 0, h = W.length - 1; while (l < h) { const m = (l + h + 1) >> 1; W[m][0] <= c ? l = m : h = m - 1; } const q = o.get(W[l][2]) || [W[l][2], 0, 0]; q[2] += TK; if (c === W[l][0]) q[1]++; o.set(W[l][2], q); } return [...o.values()].sort((a, b) => b[2] - a[2]); }
  ustawOpad(op) {
    op.sort((a, b) => a.r2 - b.r2); op.length = min(op.length, 14); const n = op.length ? this.ileOpadu : 0, A = this.opBuf.array, kl = op.map(o => o.t.nr + ':' + o.m).sort().join(); if (kl === this.opKl) return; this.opKl = kl; op.sort((a, b) => a.t.nr - b.t.nr || a.m - b.m);
    for (let i = 0; i < n; i++) { const {t, m} = op[i % op.length], M = t.M, los = losy(i * 7919 + 17 + (m + t.nr * 31) % 5003); los(); los(); const [rys, roz] = OPAD[t.id][t.pora], a = los() * 6.28, r = sqrt(los()) * t.szer * .42, sy = M[m + 5], h = t.wys * sy * (.4 + los() * .45), q = i * 15, B = barwy(t.id, t.pora), c = zListy(rys === 'platki1' ? B.kwiat : B.lisc, .3 + los() * .7), R = UV[rys === 'platki1' ? 'lisc_owal' : rys]; A.set([M[m + 12] + Math.cos(a) * r, M[m + 13] + h, M[m + 14] + Math.sin(a) * r, h, R[0], R[1], R[2] - R[0], R[3] - R[1], roz * (.8 + los() * .5), los(), los(), 0, c.r, c.g, c.b], q); }
    this.opad.geometry.instanceCount = n; this.opad.visible = n > 0; if (n) { this.opBuf.clearUpdateRanges(); this.opBuf.addUpdateRange(0, n * 15); this.opBuf.needsUpdate = true; }
  }
}
const j = (r, s = .3) => ({jesien: [r, s]});
 
export const OPAD = {klon_palmowy_zielony: j('lisc_palmowy', .22), klon_zwyczajny: j('lisc_klon', .34), klon_czerwony: j('lisc_klon', .3), klon_ginnala: j('lisc_klon', .24), klon_palmowy: {...j('lisc_palmowy', .22), wiosna: ['lisc_palmowy', .18]}, klon_shirasawy: j('lisc_palmowy', .24), milorzab: j('lisc_milorzab', .26), tulipanowiec: j('lisc_klon', .3), ambrowiec: j('lisc_klon', .28), grujecznik: j('lisc_owal', .2), parocja: j('lisc_owal', .24), dab_czerwony: j('lisc_owal', .3), brzoza_doorenbos: j('lisc_owal', .17), brzoza: j('lisc_owal', .17), kasztanowiec: j('lisc_kasztan', .4), lipa: j('lisc_owal', .22), lipa_wielka: j('lisc_owal', .24), buk: j('lisc_owal', .2), wisnia_placzaca: {wiosna: ['platki1', .09], ...j('lisc_owal', .18)}, magnolia: {wiosna: ['platki1', .16]}, swidosliwa: {wiosna: ['platki1', .07], ...j('lisc_owal', .18)}, mirabelka: {wiosna: ['platki1', .07]}, sumak: j('lisc_owal', .2), jarzab: j('lisc_owal', .16)};
