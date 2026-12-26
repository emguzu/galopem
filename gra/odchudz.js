 
 
 
 
import * as T from '../lib/three.module.js';
import {ZASLONY} from '../swiat/zaslony.js';
const {floor, hypot, min, max, sqrt, imul} = Math, v3 = new T.Vector3(), M4 = new T.Matrix4(), box = new T.Box3();

 
function zlep(P, kom) {
  const n = P.length / 3; let N = 1024; while (N < n * 2) N *= 2; const tab = new Int32Array(N).fill(-1), nr = new Int32Array(n), K = new Int32Array(n * 3), q = 1 / kom; let ile = 0;
  for (let i = 0; i < n; i++) { const x = floor(P[i * 3] * q + .5), y = floor(P[i * 3 + 1] * q + .5), z = floor(P[i * 3 + 2] * q + .5); let h = (imul(x, 73856093) ^ imul(y, 19349663) ^ imul(z, 83492791)) & (N - 1); for (;;) { const k = tab[h]; if (k < 0) { tab[h] = ile; K[ile * 3] = x; K[ile * 3 + 1] = y; K[ile * 3 + 2] = z; nr[i] = ile++; break; } if (K[k * 3] === x && K[k * 3 + 1] === y && K[k * 3 + 2] === z) { nr[i] = k; break; } h = (h + 1) & (N - 1); } }
  return {nr, ile};
}
const plaskie = a => { if (a.array instanceof Float32Array && !a.isInterleavedBufferAttribute && !a.normalized) return a.array; const o = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { o[i * 3] = a.getX(i); o[i * 3 + 1] = a.getY(i); o[i * 3 + 2] = a.getZ(i); } return o; };
const zwykla = m => m.isMesh && !m.isInstancedMesh && !m.isSkinnedMesh && !Array.isArray(m.material) && m.geometry.attributes.position && !m.geometry.isInstancedBufferGeometry;

export class Detale {
  constructor(grupy = []) { this.L = []; this.i = 0; this.px = 0; for (const g of grupy) this.dodaj(g); }
   
  dodaj(gr) {
    gr.updateMatrixWorld(true); gr.traverse(m => {
      if (!zwykla(m)) return; const g = m.geometry, P = plaskie(g.attributes.position), I = g.index ? g.index.array : null, nt = (I ? I.length : P.length / 3) / 3; if (nt < 60 || g.drawRange.count !== Infinity || g.groups.length > 1) return;
      const {nr, ile} = zlep(P, .004), oj = new Int32Array(ile).map((_, i) => i), kor = i => { while (oj[i] !== i) { oj[i] = oj[oj[i]]; i = oj[i]; } return i; }, w = i => I ? I[i] : i;
      for (let t = 0; t < nt; t++) { const a = kor(nr[w(t * 3)]), b = kor(nr[w(t * 3 + 1)]), c = kor(nr[w(t * 3 + 2)]); oj[b] = a; oj[kor(c)] = a; }
      const B = new Float32Array(ile * 6); for (let i = 0; i < ile; i++) { B[i * 6] = B[i * 6 + 1] = B[i * 6 + 2] = 1e9; B[i * 6 + 3] = B[i * 6 + 4] = B[i * 6 + 5] = -1e9; } const kt = new Int32Array(nt);
      for (let t = 0; t < nt; t++) { const k = kt[t] = kor(nr[w(t * 3)]) * 6; for (let e = 0; e < 3; e++) { const i = w(t * 3 + e) * 3; for (let d = 0; d < 3; d++) { const v = P[i + d]; if (v < B[k + d]) B[k + d] = v; if (v > B[k + 3 + d]) B[k + 3 + d] = v; } } }
      const roz = Float32Array.from(kt, k => { const x = B[k + 3] - B[k], y = B[k + 4] - B[k + 1], z = B[k + 5] - B[k + 2]; return sqrt(max(x * y, y * z, x * z)); }), kol = Uint32Array.from({length: nt}, (_, i) => i).sort((a, b) => roz[b] - roz[a] || kt[a] - kt[b] || a - b);
      const J = new (P.length / 3 > 65535 ? Uint32Array : Uint16Array)(nt * 3), R = new Float32Array(nt); for (let t = 0; t < nt; t++) { const s = kol[t]; J[t * 3] = w(s * 3); J[t * 3 + 1] = w(s * 3 + 1); J[t * 3 + 2] = w(s * 3 + 2); R[t] = roz[s]; }
      if (R[0] < R[nt - 1] * 1.01) return; g.setIndex(new T.BufferAttribute(J, 1)); g.computeBoundingBox(); this.L.push({m, g, R, nt, box: g.boundingBox.clone().applyMatrix4(m.matrixWorld), ma: nt});
    });
  }
   
  ustaw(kam, px, wszystkie = false) { const L = this.L, f = innerHeight / 2 / Math.tan(kam.fov * Math.PI / 360), n = wszystkie ? L.length : min(L.length, Math.ceil(L.length / 10)); kam.getWorldPosition(v3); for (let j = 0; j < n; j++) { const q = L[this.i = (this.i + 1) % L.length], r = px * (q.m.userData.dal ? 1.7 : 1) * max(0, q.box.distanceToPoint(v3) - 4) / f, R = q.R; let a = 0, b = q.nt; while (a < b) { const s = (a + b) >> 1; if (R[s] >= r) a = s + 1; else b = s; } if (a !== q.ma) { q.ma = a; q.g.setDrawRange(0, a * 3); } } }
}

 
export function bryla(gr, kom = .5, najm = .55) {
  const V = [], F = []; gr.updateMatrixWorld(true); gr.traverse(m => { if (!m.castShadow || !zwykla(m) || !m.visible) return; const p = plaskie(m.geometry.attributes.position), o = V.length / 3, I = m.geometry.index?.array, n = p.length / 3; for (let i = 0; i < n; i++) { v3.set(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]).applyMatrix4(m.matrixWorld); V.push(v3.x, v3.y, v3.z); } if (I) for (let i = 0; i < I.length; i++) F.push(I[i] + o); else for (let i = 0; i < n; i++) F.push(i + o); });
  if (!F.length) return null; const {nr, ile} = zlep(V, kom), S = new Float64Array(ile * 4), jest = new Set(), J = []; for (let i = 0; i < nr.length; i++) { const k = nr[i] * 4; S[k] += V[i * 3]; S[k + 1] += V[i * 3 + 1]; S[k + 2] += V[i * 3 + 2]; S[k + 3]++; }
  const P = new Float32Array(ile * 3); for (let i = 0; i < ile; i++) for (let d = 0; d < 3; d++) P[i * 3 + d] = S[i * 4 + d] / S[i * 4 + 3];
  for (let i = 0; i < F.length; i += 3) { const a = nr[F[i]], b = nr[F[i + 1]], c = nr[F[i + 2]]; if (a === b || b === c || a === c) continue; const q = [a, b, c].sort((x, y) => x - y), k = (q[0] * ile + q[1]) * ile + q[2]; if (jest.has(k)) continue; jest.add(k); const d = (x, y) => hypot(P[x * 3] - P[y * 3], P[x * 3 + 1] - P[y * 3 + 1], P[x * 3 + 2] - P[y * 3 + 2]); if (max(d(a, b), d(b, c), d(a, c)) < najm) continue; J.push(a, b, c); }
  if (!J.length) return null; const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setIndex(J); g.computeBoundingSphere(); return g;
}

const _kier = new T.Vector3(), _pt = new T.Vector3(), FR = new T.Frustum(), PM = new T.Matrix4(), kula = new T.Sphere();
export class Cienie {
  constructor(r, slonce) {
    this.r = r; this.sl = slonce; this.wl = true; this.S = []; this.ruchome = () => []; this.tr = this.wyw = 0; this.mat = new T.MeshBasicMaterial({side: T.DoubleSide}); this.pamiec = false; this.akt = this.bud = null; const z = this.z = new T.Group(), org = r.shadowMap.render;
    r.shadowMap.render = (L, s, k) => { if (!this.wl) return org.call(r.shadowMap, L, s, k); if (!L.length || !(slonce.shadow.needsUpdate || slonce.shadow.autoUpdate)) return; if (this.pamiec && !this.wszystko && !this.nieda) { if (this.P || this.lampy()) return this.zPamieci(org, s, k); } this.akt = this.bud = null; const i = r.info.render, a = i.triangles, b = i.calls, D = this.ruchome().filter(Boolean), ukryte = D.filter(q => q.userData.tylkoCien); for (const q of ukryte) q.visible = true; const pt = slonce.target.position, kc = slonce.shadow.camera, zas = Math.max(kc.right, kc.top) * (this.oszczedny ? (this.widok ? .72 : .8) : 1.1), dx = slonce.position.x - pt.x, dz = slonce.position.z - pt.z, tg = Math.max(.12, (slonce.position.y - pt.y) / (Math.hypot(dx, dz) || 1));
       
      const Fk = this.widok ? FR.setFromProjectionMatrix(PM.multiplyMatrices(this.widok.projectionMatrix, this.widok.matrixWorldInverse)) : null;  
      const siega = m => { if (this.wszystko || !m.geometry) return true; let b = m.userData.pudloC; if (!b) { const g = m.geometry; if (m.isInstancedMesh) { const q = g.boundingSphere || m.boundingSphere; if (!q || q.radius > 9e3) return true; b = new T.Box3().setFromCenterAndSize(q.center, new T.Vector3(q.radius * 2, 3, q.radius * 2)); } else { g.boundingBox || g.computeBoundingBox(); b = g.boundingBox.clone().applyMatrix4(m.matrixWorld); } m.userData.pudloC = b; } const cx = (b.min.x + b.max.x) / 2 - pt.x, cz = (b.min.z + b.max.z) / 2 - pt.z, rb = Math.hypot(b.max.x - b.min.x, b.max.z - b.min.z) / 2, dl = Math.min(75, Math.max(0, b.max.y - Math.max(b.min.y, pt.y - 3)) / tg), h = Math.hypot(dx, dz) || 1, ux = -dx / h, uz = -dz / h, t = Math.max(0, Math.min(dl, -(cx * ux + cz * uz))); if (Math.hypot(cx + ux * t, cz + uz * t) - rb >= zas) return false; if (!Fk) return true; kula.center.set(b.min.x + (b.max.x - b.min.x) / 2 + ux * dl / 2, pt.y + 1, b.min.z + (b.max.z - b.min.z) / 2 + uz * dl / 2); kula.radius = dl / 2 + rb + 6; return Fk.intersectsSphere(kula); };
      const odl = []; for (const q of D) { if (q.name === 'cien_gruntu') for (const m of q.children) if (m.isMesh && m.visible && !siega(m)) { m.visible = false; odl.push(m); } if (q.name === 'dragi' && !siega(q)) { D.splice(D.indexOf(q), 1); break; } }
      z.children = [...this.razem(this.S.filter(siega)), ...D]; for (const q of D) if (!q.userData.glebie) this.glebie(q); org.call(r.shadowMap, L, z, k); for (const m of odl) m.visible = true; z.children = []; for (const q of ukryte) q.visible = false; this.tr = i.triangles - a; this.wyw = i.calls - b; };
  }
  odNowa() { this.akt = this.bud = null; }
   
  lampy() {
    const w = this.sl.shadow.mapSize.x; if (this.P?.w === w) return this.P; for (const l of this.P?.L || []) l.shadow.map.dispose(); this.P?.gl.dispose(); this.akt = this.bud = null; const gl = new T.DepthTexture(w, w), par = {minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false}, kc = this.sl.shadow.camera;
    const L = [0, 1].map(i => { const l = new T.DirectionalLight(), q = l.shadow; l.name = 'cien_stojacych_' + i; q.mapSize.set(w, w); Object.assign(q.camera, {left: kc.left, right: kc.right, top: kc.top, bottom: kc.bottom, near: kc.near, far: kc.far}); q.camera.updateProjectionMatrix(); q.autoUpdate = false; q.map = new T.WebGLRenderTarget(w, w, {...par, depthTexture: gl}); return l; });
    const kop = this.kop ||= (() => { const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({name: 'kopia_cienia', uniforms: {t: {value: null}}, depthFunc: T.AlwaysDepth, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform highp sampler2D t; varying vec2 u;\n#include <packing>\nvoid main(){ vec4 k=texture2D(t,u); gl_FragColor=k; gl_FragDepth=unpackRGBAToDepth(k); }'})); m.frustumCulled = false; const sc = new T.Scene(); sc.add(m); sc.matrixWorldAutoUpdate = false; return {m, sc, k: new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)}; })(); this.P = {w, L, gl, kop};
    { const st = this.r.getRenderTarget(), g = this.r.getContext(); this.r.setRenderTarget(L[0].shadow.map); if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) { console.warn('cien: karta nie przyjela pamieci cienia, caly rysuje sie co klatke'); this.nieda = true; } this.r.setRenderTarget(st); } return this.nieda ? null : this.P;
  }
  zPamieci(org, scena, kam) {
    const {r, sl, z} = this, i = r.info.render, a0 = i.triangles, b0 = i.calls, P = this.lampy(), pt = sl.target.position, kier = _kier.subVectors(sl.position, pt).normalize(), D = this.ruchome().filter(Boolean), stoi = D.filter(q => q.userData.cienStoi), rusza = D.filter(q => !q.userData.cienStoi), KL = r.clear, kc = sl.shadow.camera;
    const daj = (lampa, dzieci, czysc) => { for (const q of dzieci) if (!q.userData.glebie && q !== this.W?.m) this.glebie(q); z.children = dzieci; lampa.shadow.needsUpdate = true; if (!czysc) r.clear = () => {}; try { org.call(r.shadowMap, [lampa], z, kam); } finally { r.clear = KL; z.children = []; } };
     
    const N = this.akt || null, skok = !N || this.zS !== this.S || Math.hypot(N.pt.x - pt.x, N.pt.z - pt.z) > 45 || N.kier.dot(kier) < .97; this.zS = this.S; if (skok) this.akt = this.bud = null; const daleko = skok || Math.hypot(N.pt.x - pt.x, N.pt.y - pt.y, N.pt.z - pt.z) > 11 || N.kier.dot(kier) < .999995 || this.brudny;   if (daleko && !this.bud) { this.brudny = false; this.bud = {l: P.L[N?.l === P.L[0] ? 1 : 0], pt: pt.clone(), poz: sl.position.clone(), kier: kier.clone(), krok: 0}; }
    const B = this.bud; if (B) {
      const l = B.l; l.position.copy(B.poz); l.target.position.copy(B.pt); l.updateMatrixWorld(); l.target.updateMatrixWorld(); const wiatr = this.bezWiatru?.(true);
      const siega = this.siega(B.pt, B.poz, this.oszczedny ? 62 : 77), pol = k => { const A = this.S.filter(siega), ile = m => m.geometry?.index?.count || 0; let s = A.reduce((a, m) => a + ile(m), 0) / 2; return A.filter(m => { const pierwsza = s > 0; s -= ile(m); return pierwsza === !k; }); },   GR = [() => this.razem(pol(0)), () => this.razem(pol(1)), () => stoi.filter((q, j) => j < 3 && siega(q)), () => stoi.filter((q, j) => j >= 3 && siega(q))];
      do { const L = GR[B.krok](), uk = L.filter(q => q.userData.tylkoCien); for (const q of uk) q.visible = true; const odl = []; for (const q of L) if (q.name === 'cien_gruntu') for (const m of q.children) if (m.isMesh && m.visible && !siega(m)) { m.visible = false; odl.push(m); } daj(l, L, B.krok === 0); for (const q of uk) q.visible = false; for (const m of odl) m.visible = true; B.krok++; } while (!this.akt && B.krok < GR.length);
      this.bezWiatru?.(false, wiatr); if (B.krok >= GR.length) { this.akt = B; this.bud = null; }
    }
     
    const A = this.akt, tx = sl.position.clone(), tt = pt.clone(), mapa = sl.shadow.map ||= new T.WebGLRenderTarget(P.w, P.w, {minFilter: T.NearestFilter, magFilter: T.NearestFilter}), st = r.getRenderTarget(), ac = r.autoClear; if (mapa.width !== P.w) mapa.setSize(P.w, P.w);
    P.kop.m.material.uniforms.t.value = A.l.shadow.map.texture;  
    const caly = rusza.some(q => !this.przyGraczu?.has(q)), nowa = this.skopiowana !== A || this.bylCaly || caly, gr = this.gracz || pt; this.skopiowana = A; this.bylCaly = caly; let R = null; if (!nowa) { _pt.copy(gr).applyMatrix4(A.l.shadow.matrix); const m = 36 / (kc.right - kc.left), a = [Math.floor(Math.max(0, _pt.x - m) * P.w), Math.floor(Math.max(0, _pt.y - m) * P.w), Math.ceil(Math.min(1, _pt.x + m) * P.w), Math.ceil(Math.min(1, _pt.y + m) * P.w)], b = this.kwad || a; this.kwad = a; R = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]; } else this.kwad = null;
    mapa.scissorTest = !!R; if (R) mapa.scissor.set(R[0], R[1], Math.max(1, R[2] - R[0]), Math.max(1, R[3] - R[1])); r.autoClear = false; r.setRenderTarget(mapa); r.render(P.kop.sc, P.kop.k); r.autoClear = ac;
    sl.position.copy(A.poz); pt.copy(A.pt); sl.updateMatrixWorld(); sl.target.updateMatrixWorld(); const uk = rusza.filter(q => q.userData.tylkoCien); for (const q of uk) q.visible = true; daj(sl, rusza, false); r.setRenderTarget(st); for (const q of uk) q.visible = false; sl.position.copy(tx); pt.copy(tt); sl.updateMatrixWorld(); sl.target.updateMatrixWorld(); this.tr = i.triangles - a0; this.wyw = i.calls - b0;
  }
   
  siega(pt, poz, zas) { const dx = poz.x - pt.x, dz = poz.z - pt.z, h = Math.hypot(dx, dz) || 1, tg = Math.max(.12, (poz.y - pt.y) / h), ux = -dx / h, uz = -dz / h; return m => { if (!m.geometry) return true; let b = m.userData.pudloC; if (!b) { const g = m.geometry; if (m.isInstancedMesh || g.isInstancedBufferGeometry) { const q = g.boundingSphere || m.boundingSphere; if (!q || q.radius > 9e3 || g.isInstancedBufferGeometry) return true; b = new T.Box3().setFromCenterAndSize(q.center, new T.Vector3(q.radius * 2, 3, q.radius * 2)); } else { g.boundingBox || g.computeBoundingBox(); b = g.boundingBox.clone().applyMatrix4(m.matrixWorld); } m.userData.pudloC = b; } const cx = (b.min.x + b.max.x) / 2 - pt.x, cz = (b.min.z + b.max.z) / 2 - pt.z, rb = Math.hypot(b.max.x - b.min.x, b.max.z - b.min.z) / 2, dl = Math.min(75, Math.max(0, b.max.y - Math.max(b.min.y, pt.y - 3)) / tg), t = Math.max(0, Math.min(dl, -(cx * ux + cz * uz))); return Math.hypot(cx + ux * t, cz + uz * t) - rb < zas; }; }
   
  glebie(o) { o.userData.glebie = true; const M = Cienie.M ||= {}, daj = k => M[k] ||= new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking}); o.traverse(q => { if (!q.isMesh || q.customDepthMaterial || Array.isArray(q.material) || q.material?.alphaTest > 0 || q.morphTargetInfluences?.length) return; if (q.isSkinnedMesh) q.customDepthMaterial = daj('kosci'); else if (q.isInstancedMesh) q.customDepthMaterial = daj(q.instanceColor ? 'egzKolor' : 'egz'); }); }
   
  razem(A) {
    if (A.length < 3 || A.some(m => !m.isMesh || m.isInstancedMesh || !m.geometry?.index || m.material !== A[0].material && m.material?.type !== 'MeshBasicMaterial')) return A; let W = this.W; if (!W || A.some(m => !W.gdzie.has(m))) { W?.m.geometry.dispose(); const L = this.S.filter(m => m.isMesh && m.geometry?.index), gdzie = new Map(); let nv = 0, ni = 0; for (const m of L) { gdzie.set(m, {v: nv}); nv += m.geometry.attributes.position.count; ni += m.geometry.index.count; } const P = new Float32Array(nv * 3); for (const m of L) { const p = m.geometry.attributes.position, o = gdzie.get(m).v; m.updateMatrixWorld(); for (let i = 0; i < p.count; i++) v3.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).toArray(P, (o + i) * 3); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setIndex(new T.BufferAttribute(new Uint32Array(ni), 1).setUsage(T.DynamicDrawUsage)); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e4); const m = new T.Mesh(g, this.mat); m.castShadow = true; m.frustumCulled = false; m.name = 'cien_domow'; m.matrixAutoUpdate = false; W = this.W = {m, gdzie, klucz: ''}; }
    let k = ''; for (const m of A) k += W.gdzie.get(m).v + ','; if (k !== W.klucz) { W.klucz = k; const I = W.m.geometry.index; let n = 0; for (const m of A) { const q = m.geometry.index.array, o = W.gdzie.get(m).v, r = m.geometry.drawRange, a = r.start, b = Math.min(q.length, r.start + r.count); for (let i = a; i < b; i++) I.array[n++] = q[i] + o; } I.clearUpdateRanges(); I.addUpdateRange(0, n); I.needsUpdate = true; W.m.geometry.setDrawRange(0, n); } return [W.m];
  }
  stale(grupy, kom, najm) { let n = 0; for (const gr of grupy) { const g = bryla(gr, kom, najm); if (!g) continue; const m = new T.Mesh(g, this.mat); m.castShadow = true; m.matrixAutoUpdate = false; m.name = 'cien_' + gr.name; this.S.push(m); n += g.index.count / 3; } return n; }
}



export class Grunt {
  constructor(scena, kam) {
    const L = []; scena.traverse(o => { if (o.isLOD && /^ziemia_/.test(o.name) && o.levels?.length) L.push(o); }); if (!L.length) return; let nv = 0, ni = 0; for (const o of L) for (const {object: m} of o.levels) { nv += m.geometry.attributes.position.count; ni += m.geometry.index.count; }
    const P = new Float32Array(nv * 3), N = new Int8Array(nv * 4), W = nv > 65535 ? Uint32Array : Uint16Array; this.K = []; this.klucz = ''; let v = 0; const wzor = L[0].levels[0].object;
    for (const lod of L) { lod.updateWorldMatrix(true, true); const po = [], calosc = new T.Box3(); for (const {object: m} of lod.levels) {
      const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, J = g.index.array, C = new Map(); for (let i = 0; i < p.count; i++) { v3.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).toArray(P, (v + i) * 3); N.set([n.getX(i) * 127, n.getY(i) * 127, n.getZ(i) * 127].map(Math.round), (v + i) * 4); }
      for (let t = 0; t < J.length; t += 3) { const [a, b, c] = [J[t] + v, J[t + 1] + v, J[t + 2] + v], k = floor((P[a * 3] + P[b * 3] + P[c * 3]) / 48) * 4096 + floor((P[a * 3 + 2] + P[b * 3 + 2] + P[c * 3 + 2]) / 48); let q = C.get(k); if (!q) C.set(k, q = {i: [], b: new T.Box3()}); q.i.push(a, b, c); for (const i of [a, b, c]) q.b.expandByPoint(v3.fromArray(P, i * 3)); }
      const pola = [...C.values()].map(q => ({i: new W(q.i), b: q.b, s: q.b.getBoundingSphere(new T.Sphere())})); for (const q of pola) calosc.union(q.b); po.push(pola); v += p.count; } this.K.push({lod, po, s: calosc.getBoundingSphere(new T.Sphere())}); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(N, 4), 3, 0, true)); g.setIndex(new T.BufferAttribute(new W(ni), 1).setUsage(T.DynamicDrawUsage)); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e4); g.setDrawRange(0, 0);
    const m = this.m = new T.Mesh(g, wzor.material); m.name = 'ziemia'; m.receiveShadow = wzor.receiveShadow; m.renderOrder = wzor.renderOrder; m.userData.styl = false; m.frustumCulled = false; m.matrixAutoUpdate = false; scena.add(m);
    const pusta = new T.BufferGeometry(); pusta.setAttribute('position', new T.BufferAttribute(new Float32Array(3), 3)); for (const {lod} of this.K) { lod.visible = false; for (const {object: q} of lod.levels) { q.geometry.dispose(); q.geometry = pusta; } }  
    const org = scena.onBeforeRender; scena.onBeforeRender = (r, s, k, ...a) => { org?.call(scena, r, s, k, ...a); if (m.visible) this.wybierz(k, k === kam); };
  }
  wybierz(k, zaslony) {
    FR.setFromProjectionMatrix(PM.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse)); const A = []; let kl = ''; for (const [i, q] of this.K.entries()) { q.lod.update(k); if (!FR.intersectsSphere(q.s)) continue; const l = q.lod.getCurrentLevel(), L = q.po[l]; for (let j = 0; j < L.length; j++) { const p = L[j]; if (FR.intersectsSphere(p.s) && FR.intersectsBox(p.b) && !(zaslony && ZASLONY.pudlo(p.b))) { A.push(p.i); kl += String.fromCharCode(i * 1024 + l * 256 + j); } } }
    if (kl === this.klucz) return; this.klucz = kl; const I = this.m.geometry.index; let n = 0; for (const p of A) { I.array.set(p, n); n += p.length; } I.clearUpdateRanges(); if (n) I.addUpdateRange(0, n); I.needsUpdate = true; this.m.geometry.setDrawRange(0, n);
  }
}
 
export class ZaDomem {
  constructor() { this.L = []; this.i = 0; }
  dodaj(gr, wzor) { gr?.updateMatrixWorld(true); for (const o of gr?.children || []) if (wzor.test(o.name)) { const b = new T.Box3(), S = []; o.traverse(m => { if (!m.isMesh) return; S.push(m); const g = m.geometry; if (m.isInstancedMesh) { m.boundingBox || m.computeBoundingBox(); box.copy(m.boundingBox); } else { g.boundingBox || g.computeBoundingBox(); box.copy(g.boundingBox); } b.union(box.applyMatrix4(m.matrixWorld)); }); if (S.length && b.max.x > b.min.x) this.L.push({b: b.expandByScalar(.3), S, z: false}); } return this; }
   
  ustaw() { const n = this.L.length; for (let j = Math.ceil(n / 6); j-- > 0;) { const q = this.L[this.i = (this.i + 1) % n], was = q.z, z = ZASLONY.trzymaj(q, ZASLONY.pudlo(q.b)); if (z !== was) { for (const m of q.S) m.layers[z ? 'disable' : 'enable'](0); } } }
}

 
export class Plama {
  constructor(scena) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 4, 32, 32, 31); q.addColorStop(0, 'rgba(34,24,40,.66)'); q.addColorStop(.62, 'rgba(34,24,40,.55)'); q.addColorStop(.8, 'rgba(34,24,40,.2)'); q.addColorStop(1, 'rgba(34,24,40,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; this.m = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3})); this.m.name = 'plama'; this.m.userData.styl = false; this.m.renderOrder = 2; this.m.visible = false; scena.add(this.m); this.n = new T.Vector3(); this.q = new T.Quaternion(); this.g = new T.Vector3(0, 1, 0); }
  ustaw(sw, a, dl, sz, OX, OY) { const h = sw.grunt(a.x, a.y, a.z + .3), l = max(0, a.z - h), k = max(.3, 1 - l * .28), G = (x, y) => sw.grunt(x, y, a.z + .3); this.n.set(G(a.x - .8, a.y) - G(a.x + .8, a.y), 1.6, G(a.x, a.y + .8) - G(a.x, a.y - .8)).normalize(); this.m.position.set(a.x - OX, h + .05, OY - a.y); this.m.quaternion.setFromUnitVectors(this.g, this.n).multiply(this.q.setFromAxisAngle(this.g, a.kat)); this.m.scale.set(dl * k, 1, sz * k); this.m.material.opacity = k; }
}

 
const RECE = /^(ra|pr|dl|pa|pb|kc|pl|ud|ly|st|cz)[LP]?\d*$/;
export function zOczu(gr, tak) { if (gr.userData.zOczu === !!tak) return; gr.userData.zOczu = !!tak; gr.traverse(m => { if (!m.isSkinnedMesh) return; const g = m.geometry; if (!g.userData.caly) { const I = g.index.array, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, B = m.skeleton.bones, dobra = i => { let n = 0, w = -1; for (let k = 0; k < 4; k++) { const v = sw.getComponent(i, k); if (v > w) { w = v; n = si.getComponent(i, k); } } return RECE.test(B[n].name); }, J = []; for (let i = 0; i < I.length; i += 3) if (dobra(I[i]) && dobra(I[i + 1]) && dobra(I[i + 2])) J.push(I[i], I[i + 1], I[i + 2]); g.userData.caly = g.index; g.userData.rece = new T.BufferAttribute(new I.constructor(J), 1); } g.setIndex(tak ? g.userData.rece : g.userData.caly); }); }
