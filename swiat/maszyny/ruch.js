 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {ZASLONY} from '../zaslony.js';
import * as S from '../styl.js';
import {Bajka, farba} from './bajka.js';
import {Zbior, arkusz, materialy, sin, cos, min, max, hypot, sqrt, atan2, round, TAU, P as PAS} from '../miejsca/baza.js';

const E = new T.Euler(0, 0, 0, 'YZX'), Q = new T.Quaternion(), V = new T.Vector3(), SK = new T.Vector3(), L = new T.Matrix4(), PRZES = new T.Matrix4().makeTranslation(OX, OY, 0), RODZ = {szyba: 1, zar: 2};
 
class Kosc {
  constructor(i, r, [x, y, z]) { Object.assign(this, {i, r, x, y, z, rx: 0, ry: 0, rz: 0, sk: 1, sz: 1, sw: 0, M: new T.Matrix4()}); }
  licz(buf) { E.set(this.rx, this.rz, -this.ry); Q.setFromEuler(E); L.compose(V.set(this.x, this.z, -this.y), Q, SK.set(this.sk, this.sk * this.sz, this.sk)); if (this.r) this.M.multiplyMatrices(this.r.M, L); else this.M.copy(L); const e = this.M.elements, o = this.i * 16; for (let q = 0; q < 16; q++) buf[o + q] = e[q]; buf[o + 3] = this.sw; }
   
  punkt(x, y, z, v = new T.Vector3()) { return v.set(x, z, -y).applyMatrix4(this.M); }
}
 
export class Rzecz {
  constructor(R, nazwa, {prog = 22, srednio = prog * 1.6, zasieg = 150, r = 5, stoi = 0, ziarno, waga = 1, krzywy = null} = {}) { Object.assign(this, {R, nazwa, prog, srednio, zasieg, r, stoi, waga, krzywy, K: [], lod: 0, wl: true, zb: new Bajka(nazwa, {ziarno: ziarno ?? 7})}); this.zb.M = PRZES.clone(); this.kor = this.kosc(null, [0, 0, 0]); }
   
  kosc(r, p, f) { const cialo = r && !p[0] && !p[1] && !p[2] && (r === this.kor), q = this.krzywy && r?.gnie ? this.krzywy(...p) : p, k = new Kosc(this.R.ile++, r, q); k.gnie = !!this.krzywy && cialo; k.h = (r?.h || 0) + q[2]; this.K.push(k); if (f) this.czesc(k, f); return k; }
  czesc(k, f) { const od = {}; for (const n in this.zb.K) od[n] = this.zb.K[n].p.length; f(this.zb); for (const [n, b] of Object.entries(this.zb.K)) { for (let i = od[n] || 0; i < b.p.length; i += 3) { if (k.gnie || (this.stoi && this.krzywy)) { const q = this.krzywy(b.p[i], -b.p[i + 2], b.p[i + 1]); b.p[i] = q[0]; b.p[i + 1] = q[2]; b.p[i + 2] = -q[1]; } if (this.farba !== 0 && n !== 'zar' && n !== 'szyba') farba(b.c, i, k.h + b.p[i + 1]); } b.kosc ||= []; while (b.kosc.length < b.p.length / 3) b.kosc.push(k.i); } return k; }
   
  ustaw(x, y, z, kat, ry = 0, rx = 0) { const k = this.kor; k.x = x - OX; k.y = y - OY; k.z = z; k.rz = kat; k.ry = ry; k.rx = rx; }
  licz(buf) { for (const k of this.K) k.licz(buf); }
}
 
const duze = (I, p, ile) => {
  const n = I.length / 3, O = Array.from({length: n}, (_, i) => i), sz = i => { while (O[i] !== i) i = O[i] = O[O[i]]; return i; }, M = new Map(), P = new Float64Array(n), v = i => [p[I[i] * 3], p[I[i] * 3 + 1], p[I[i] * 3 + 2]]; let s = 0;
  for (let t = 0; t < n; t++) { const w = [v(t * 3), v(t * 3 + 1), v(t * 3 + 2)]; for (const q of w) { const k = q.map(e => round(e * 200)).join(); if (M.has(k)) O[sz(t)] = sz(M.get(k)); else M.set(k, t); } const [a, b, c] = w, x = b.map((q, i) => q - a[i]), y = c.map((q, i) => q - a[i]); s += P[t] = hypot(x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]); }
  const C = new Map(); for (let t = 0; t < n; t++) { const c = sz(t); if (!C.has(c)) C.set(c, {a: 0, T: []}); const q = C.get(c); q.a += P[t]; q.T.push(t); } let suma = 0; const W = new Uint8Array(n); for (const q of [...C.values()].sort((a, b) => b.a / b.T.length ** .7 - a.a / a.T.length ** .7)) { if (suma > s * ile) break; suma += q.a; for (const t of q.T) W[t] = 1; }
  const R = []; for (let t = 0; t < n; t++) if (W[t]) R.push(I[t * 3], I[t * 3 + 1], I[t * 3 + 2]); return Uint32Array.from(R);
};
const GL_K = 'uniform highp sampler2D uKosci; attribute vec2 aDane; mat4 kosc(){ int j=int(aDane.x+.5); return mat4(vec4(texelFetch(uKosci,ivec2(0,j),0).xyz,0.),vec4(texelFetch(uKosci,ivec2(1,j),0).xyz,0.),vec4(texelFetch(uKosci,ivec2(2,j),0).xyz,0.),vec4(texelFetch(uKosci,ivec2(3,j),0).xyz,1.)); }';
export class Ruch {
  constructor() { this.ile = 0; this.rz = []; this.klucz = ''; }
  nowa(nazwa, o) { const q = new Rzecz(this, nazwa, o); this.rz.push(q); return q; }
  zbuduj() {
    let nv = 0; for (const q of this.rz) for (const b of Object.values(q.zb.K)) nv += b.p.length / 3; const p = new Float32Array(nv * 3), n = new Int8Array(nv * 4), u = new Float32Array(nv * 2), c = new Float32Array(nv * 3), d = new Float32Array(nv * 2); let o = 0, mb = 0, md = 0;
    for (const q of this.rz) { const B = [], D = [], G = []; for (const [k, b] of Object.entries(q.zb.K)) { const m = b.p.length / 3, r = RODZ[k] || 0; p.set(b.p, o * 3); u.set(b.u, o * 2); c.set(b.c, o * 3); for (let i = 0; i < m; i++) { for (let e = 0; e < 3; e++) n[(o + i) * 4 + e] = round(b.n[i * 3 + e] * 127); d[(o + i) * 2] = b.kosc[i]; d[(o + i) * 2 + 1] = r; } for (const i of b.i) { if (k !== 'zdala') B.push(i + o); if (k !== 'zdala' && k !== 'blisko') G.push(i + o); if (k === 'zdala' || r) D.push(i + o); } o += m; } q.I = [Uint32Array.from(B), Uint32Array.from(D), Uint32Array.from(G)]; q.I.push(q.cala ? q.I[1] : duze(q.I[1], p, .86)); q.T = q.I.map(i => i.length / 3);   mb += B.length; md += D.length; q.zb = null; }
    const atr = {position: new T.BufferAttribute(p, 3), normal: new T.BufferAttribute(n, 4, true), uv: new T.BufferAttribute(u, 2), color: new T.BufferAttribute(c, 3), aDane: new T.BufferAttribute(d, 2)}, geo = ile => { const g = new T.BufferGeometry(); for (const k in atr) g.setAttribute(k, atr[k]); const I = new T.BufferAttribute(new Uint32Array(ile), 1); I.setUsage(T.DynamicDrawUsage); g.setIndex(I); g.setDrawRange(0, 0); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e4); return g; };
    this.buf = new Float32Array(this.ile * 16); const tx = this.tx = new T.DataTexture(this.buf, 4, this.ile, T.RGBAFormat, T.FloatType); tx.needsUpdate = true; const uK = {value: tx};
    const m = S.malowany({name: 'miejsca_ruch', vertexColors: true, map: arkusz(), rim: .22}), st = m.onBeforeCompile; m.onBeforeCompile = s => { st(s); s.uniforms.uKosci = uK;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + GL_K + ' varying vec2 vDane;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nmat4 kM=kosc(); objectNormal=mat3(kM)*objectNormal;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=(kM*vec4(transformed,1.)).xyz; vDane=vec2(aDane.y,texelFetch(uKosci,ivec2(0,int(aDane.x+.5)),0).w);').replace('vPed=pSw.xyz;', 'vPed=position;');
      s.fragmentShader = 'varying vec2 vDane;\n' + s.fragmentShader.replace('vec2 uv=vMapUv+vec2(b.g,b.r)*.012;', 'vec2 uv=vMapUv+vec2(b.g*.012,b.r*.0035);').replace('texture2D(map,uv,4.5)', 'texture2D(map,uv,2.6)').replace('k+=emissive;', 'if(vDane.x>1.5) k=mix(k,alb*1.15,.35)+alb*vDane.y*1.7; else if(vDane.x>.5){ vec3 r=reflect(-V,N), ng=nieboGrad(normalize(vec3(r.x,abs(r.y)+.05,r.z))); k=mix(k*.75,ng,(.16+.6*pow(1.-ndv,3.))*(prog(b.b+b.g*.5+.12,0.,.05)*.3+.7)); }'); }; m.customProgramCacheKey = () => 'maszyny-ruch';
    const gl = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking, side: T.DoubleSide}); gl.onBeforeCompile = s => { s.uniforms.uKosci = uK; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + GL_K).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=(kosc()*vec4(transformed,1.)).xyz;'); }; gl.customProgramCacheKey = () => 'maszyny-ruch-cien';
    const zrob = (g, mat, n) => { const q = new T.Mesh(g, mat); q.name = n; q.userData.styl = false; q.userData.ruchome = true; q.frustumCulled = false; q.matrixAutoUpdate = false; return q; };
    this.m = zrob(geo(mb + md), m, 'maszyny_ruch'); this.m.receiveShadow = true; const c0 = this.c = zrob(geo(md), new T.MeshBasicMaterial({colorWrite: false, depthWrite: false}), 'maszyny_ruch_cien'); c0.castShadow = true; c0.customDepthMaterial = gl; c0.onBeforeShadow = () => c0.geometry.setDrawRange(0, this.ileC || 0); c0.onAfterShadow = () => c0.geometry.setDrawRange(0, 0);
    this.trojkaty = Object.fromEntries(this.rz.map(q => [q.nazwa, q.I.map(i => i.length / 3)])); return [this.m, c0];
  }
  

  aktualizuj(k, fr, skala = 1, budzet = 9000, cien = 6000) {
    const A = this.A ||= []; A.length = 0; let ruszone = false;
    for (const q of this.rz) {
      const e = q.kor, d = q.d = hypot(e.x - k.x, e.z - k.y, -e.y - k.z); if (!q.wl || d > q.zasieg * (.5 + .5 * skala)) { q.lod = 0; continue; }
      if (q.stoi ? !q.raz : d < 80 || !q.raz || q.licz_ > 3) { q.licz(this.buf); q.raz = 1; q.licz_ = 0; ruszone = true; } else q.licz_ = (q.licz_ || 0) + 1;
      KU.center.set(e.x, e.z + 1, -e.y); KU.radius = q.r + 1; let w = !fr || fr.intersectsSphere(KU); if (w && d > q.r + 4) { PU.min.set(e.x - q.r * .8, e.z, -e.y - q.r * .8); PU.max.set(e.x + q.r * .8, e.z + min(3, q.r), -e.y + q.r * .8); if (ZASLONY.pudlo(PU)) w = false; }  
      q.w = w; q.dd = max(0, d - q.r * .6) / q.waga - (q.lod === 1 ? 1.5 : q.lod === 3 ? .8 : 0); if (!w) q.lod = 2; A.push(q);
    }
    A.sort((a, b) => a.dd - b.dd); let suma = 0, pelne = 0; for (const q of A) if (q.w) { q.dal = q.dd > 26 * skala + (q.dal === 3 ? -2 : 0) ? 3 : 1; suma += q.T[q.dal]; } for (let i = A.length - 1; i >= 0 && suma > budzet; i--) { const q = A[i]; if (q.w && q.dal === 1) { q.dal = 3; suma += q.T[3] - q.T[1]; } }
    for (const q of A) { if (!q.w) continue; const [t0, , t2] = q.T, t1 = q.T[q.dal], duza = t0 > 1500; q.lod = 2; if (q.dd < q.prog * skala && !(duza && pelne > 2) && suma + t0 - t1 <= budzet) { q.lod = 1; suma += t0 - t1; if (duza) pelne++; } else if (q.dd < q.srednio * skala && suma + t2 - t1 <= budzet) { q.lod = 3; suma += t2 - t1; } }
    let kl = '', c = 0; const W = this.W_ ||= [], C = this.C_ ||= []; W.length = C.length = 0; for (const q of A) { if (q.w) { W.push(q.I[q.lod === 1 ? 0 : q.lod === 3 ? 2 : q.dal]); kl += q.K[0].i + ':' + q.lod + q.dal + ','; } if (q.d < 42 * (.3 + .7 * skala) && c + q.T[1] <= cien) { c += q.T[1]; C.push(q.I[1]); kl += 'c' + q.K[0].i; } }
    this.suma = suma; this.m.visible = W.length > 0; if (ruszone) this.tx.needsUpdate = true; if (kl === this.klucz) return; this.klucz = kl; const wpisz = (g, L) => { const I = g.index; let o = 0; for (const i of L) { I.array.set(i, o); o += i.length; } I.clearUpdateRanges(); if (o) { I.addUpdateRange(0, o); I.needsUpdate = true; } return o; }; this.m.geometry.setDrawRange(0, wpisz(this.m.geometry, W)); this.ileC = wpisz(this.c.geometry, C);
  }
}
const PU = new T.Box3();
const KU = new T.Sphere();

 
function geoKlocka() {
  const P = [[-.55, -.4], [.55, -.4], [0, .6]], p = [], n = [], u = [], c = [], I = [], pas = q => (PAS[q] + .5) / 16; const sc = (V, N, k, t) => { const o = p.length / 3; V.forEach((v, i) => { p.push(v[0], v[2], -v[1]); n.push(N[0], N[2], -N[1]); u.push(v[0] * .12 + V.length * .1, pas(t) + (i > 1 ? .02 : -.02)); c.push(k, k, k); }); for (let i = 1; i < V.length - 1; i++) I.push(o, o + i, o + i + 1); };
  for (let i = 0; i < 3; i++) { const A = P[i], B = P[(i + 1) % 3], N = [0, (B[1] - A[1]), -(B[0] - A[0])], l = hypot(N[1], N[2]); sc([[-.5, B[0], B[1]], [-.5, A[0], A[1]], [.5, A[0], A[1]], [.5, B[0], B[1]]], [0, N[1] / l, N[2] / l], i === 1 ? .72 : i ? 1.12 : .95, 'belka'); } sc(P.map(q => [.5, ...q]), [1, 0, 0], 1.18, 'gladkie'); sc([...P].reverse().map(q => [-.5, ...q]), [-1, 0, 0], 1.18, 'gladkie');
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(I); return g;
}
const o3 = new T.Object3D(), kolT = new T.Color(); o3.rotation.order = 'YZX';
export class Klocki {
  constructor(ile, nazwa) { const m = this.m = new T.InstancedMesh(geoKlocka(), materialy().bryla, ile); m.name = nazwa; m.count = 0; m.frustumCulled = false; m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData.styl = false; m.userData.ruchome = true; m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.setColorAt(0, kolT.set('#fff')); this.n = 0; this.max = ile; }
  zacznij() { this.n = 0; }
   
  dodaj(x, y, z, rz, ry, rx, dl, g, c) { if (this.n >= this.max) return; o3.position.set(x, y, z); o3.rotation.set(rx, rz, -ry); o3.scale.set(dl, g, g); o3.updateMatrix(); this.m.setMatrixAt(this.n, o3.matrix); this.m.setColorAt(this.n++, c); }
  macierz(M, c) { if (this.n >= this.max) return; this.m.setMatrixAt(this.n, M); this.m.setColorAt(this.n++, c); }
  koniec() { const m = this.m; m.count = this.n; m.visible = this.n > 0; for (const [a, w] of [[m.instanceMatrix, 16], [m.instanceColor, 3]]) { a.clearUpdateRanges(); if (this.n) { a.addUpdateRange(0, this.n * w); a.needsUpdate = true; } } }
}

 
export class Tasma {
  constructor(K, krok = .2) {
    const n = K.length, N = K.map((a, i) => { const b = K[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], d = hypot(dx, dz), e = (a[2] - b[2]) / d, f = sqrt(1 - e * e); return [dx / d * e + dz / d * f, dz / d * e - dx / d * f]; }), P = [];  
    K.forEach((k, i) => { const a = N[(i + n - 1) % n], b = N[i], a0 = atan2(a[1], a[0]); let da = atan2(b[1], b[0]) - a0; while (da < 0) da += TAU; const m = max(1, Math.ceil(da / .5)); for (let q = 0; q <= m; q++) { const w = a0 + da * q / m; P.push([k[0] + cos(w) * k[2], k[1] + sin(w) * k[2]]); } });
    this.P = P; this.S = [0]; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; this.S.push(this.S[i] + hypot(q[0] - p[0], q[1] - p[1])); }); this.dl = this.S[P.length]; this.n = round(this.dl / krok); this.krok = this.dl / this.n;
  }
  w(s, v) { s = ((s % this.dl) + this.dl) % this.dl; let i = 0; while (this.S[i + 1] < s) i++; const a = this.P[i], b = this.P[(i + 1) % this.P.length], l = this.S[i + 1] - this.S[i] || 1, f = (s - this.S[i]) / l; v[0] = a[0] + (b[0] - a[0]) * f; v[1] = a[1] + (b[1] - a[1]) * f; v[2] = atan2(b[1] - a[1], b[0] - a[0]); return v; }
   
  rysuj(z, y0, y1, c = '#2f2e34') { const n = this.P.length, g = .07, W = this.P.map((p, i) => { const a = this.P[(i + n - 1) % n], b = this.P[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = hypot(dx, dz) || 1; return [p[0] - dz / l * g, p[1] + dx / l * g]; }); for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = this.P[i], B = this.P[j], C = W[i], D = W[j]; if (hypot(B[0] - A[0], B[1] - A[1]) < .01) continue; z.quad([A[0], y1, A[1]], [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], {c, t: 'opona', rz: 1, obr: true, ton: 1}); z.quad([C[0], y0, C[1]], [C[0], y1, C[1]], [D[0], y1, D[1]], [D[0], y0, D[1]], {c, ton: .6}); z.quad([A[0], y0, A[1]], [C[0], y0, C[1]], [D[0], y0, D[1]], [B[0], y0, B[1]], {c, ton: 1.15}); z.quad([C[0], y1, C[1]], [A[0], y1, A[1]], [B[0], y1, B[1]], [D[0], y1, D[1]], {c, ton: 1.15}); } }
}

 
export class Kurz {
  constructor(ile = 44, plam = 9) {
    this.ile = ile; this.plam = plam; this.L = Array.from({length: ile}, () => ({t: 9, T: 1})); this.nast = 0; const n = ile + plam, g = this.g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (const [k, w] of [['aP', 4], ['aB', 4], ['aD', 4]]) { const a = new T.InstancedBufferAttribute(new Float32Array(n * w), w); a.setUsage(T.DynamicDrawUsage); g.setAttribute(k, a); } g.instanceCount = n;
    const m = this.m = new T.Mesh(g, new T.ShaderMaterial({name: 'maszyny_kurz', uniforms: S.U, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: 'attribute vec4 aP, aB, aD; varying vec2 vU; varying vec4 vB; varying float vR; void main(){ vU=position.xy; vB=aB; vR=aD.z; vec4 q; if(aD.z>.5){ float c=cos(aD.w), s=sin(aD.w); vec2 e=position.xy*aD.xy*1.25; q=viewMatrix*vec4(aP.xyz+vec3(e.x*c-e.y*s,0.,-(e.x*s+e.y*c)),1.); q.xyz*=1.-min(.03,.25/max(-q.z,1.)); } else { float c=cos(aD.w), s=sin(aD.w); q=viewMatrix*vec4(aP.xyz,1.); q.xy+=vec2(position.x*c-position.y*s,position.x*s+position.y*c)*aP.w; } gl_Position=projectionMatrix*q; }',
      fragmentShader: 'uniform sampler2D uPedzel; uniform vec3 uCienD,uSwiatlo,uCienG; varying vec2 vU; varying vec4 vB; varying float vR; void main(){ float n=texture2D(uPedzel,vU*.22+vB.w*3.1).g-.5; if(vR>.5){ vec2 a=max(abs(vU)*1.25-.55,0.)/.62; float d=length(a)+n*.55, k=clamp((1.-d)*1.7,0.,1.)*vB.a; if(k<.01) discard; gl_FragColor=vec4(uCienD*.22,k*.8); } else { float d=length(vU)+n*.8, k=smoothstep(.95,.45,d)*vB.a; if(k<.01) discard; float s=smoothstep(-.3,.4,vU.y+vU.x*.4+n); gl_FragColor=vec4(vB.rgb*mix(uCienG*1.15,uSwiatlo*.8,s*.7),k); }\n#include <colorspace_fragment>\n}'})); m.name = 'maszyny_kurz'; m.frustumCulled = false; m.matrixAutoUpdate = false; m.userData.styl = false; m.userData.ruchome = true; m.renderOrder = 13;
  }
   
  dodaj(p, {c = KURZ, r = .9, T: t = 1.8, vy = .35, a = .4, roz = .3} = {}) { const q = this.L[this.nast++ % this.ile]; Object.assign(q, {x: p.x + (Math.random() - .5) * roz, y: p.y, z: p.z + (Math.random() - .5) * roz, c, r, T: t, t: 0, vy, a, o: Math.random() * 6}); }
   
  plama(i, p, rx, ry, kat, moc) { const j = this.ile + i, A = this.g.attributes; A.aP.setXYZW(j, p.x, p.y + .03, p.z, 0); A.aB.setXYZW(j, 0, 0, 0, moc); A.aD.setXYZW(j, rx, ry, 1, kat); }
  aktualizuj(dt, wiatr = S.U.uWiatr.value) { const A = this.g.attributes; let zywe = 0; for (let i = 0; i < this.ile; i++) { const q = this.L[i]; q.t += dt; if (q.t >= q.T) { if (q.byl) { A.aB.setW(i, 0); q.byl = 0; } continue; } zywe++; q.byl = 1; const f = q.t / q.T; q.x += wiatr.x * wiatr.z * .5 * f * dt; q.z += wiatr.y * wiatr.z * .5 * f * dt; q.y += q.vy * dt * (1 - f * .5); A.aP.setXYZW(i, q.x, q.y + q.r * f * .4, q.z, q.r * (.3 + .7 * sqrt(f))); A.aB.setXYZW(i, q.c[0], q.c[1], q.c[2], q.a * min(1, f * 6) * (1 - f)); A.aD.setXYZW(i, 1, 1, 0, q.o + f); } for (const k in A) if (k[0] === 'a') A[k].needsUpdate = true; return zywe; }
}
export const KURZ = [.86, .74, .58], SPALINY = [.5, .5, .56], TROCINY = [.95, .78, .52];
