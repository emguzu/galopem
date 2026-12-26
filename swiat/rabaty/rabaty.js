 
 
 
 
import * as T from '../../lib/three.module.js';
import * as STYL from '../styl.js';
import {M as MAPA, rzutNaLinie, wWielokacie, odlegloscWielokata} from '../mapa.js';
import {UV, losy, atlas} from './atlas.js'; import {LEKKO} from '../../gra/oszczedny.js'; import {bezGlebi} from '../../gra/dieta.js';
import {GAT, geometria, barwy} from './gatunki.js';
import {Uklad, rozsadz, rozwin, hasz} from './uklad.js';
import {materialRabat, materialGruntu, materialDali, materialPieczenia, materialCienia} from './material.js';
export {rozsadz};
const {PI, sin, cos, sqrt, max, min, abs, hypot, floor, ceil, round} = Math, OX = 205, OY = 195, KOM = 6, ZASIEG = 1.3;
export const DANE = await (await fetch(new URL('rabaty.json', import.meta.url))).json();
const lin = (() => { const m = new Map(); return h => { let k = m.get(h); if (!k) m.set(h, k = new T.Color(h)); return k; }; })();

 
const KOLOR_ZIEMI = {ziemia: '#5d4636', kora: '#7a5238', zwir: '#a89a86', mech: '#66763a'}, OBRZ = {kostka: {w: .14, h: .1, uv: 'kostka', k: '#a9a39b'}, cegla: {w: .12, h: .07, uv: 'cegla', k: '#b9a898', k2: '#a4523c'}, stal: {w: .03, h: .11, uv: 'kamien', k: '#7a4a32'}, plyty: {w: .32, h: .09, uv: 'kamien', k: '#b1aaa0'}, klinkier: {w: .24, h: .42, uv: 'cegla', k: '#77757a', k2: '#4d4c55'}, beton: {w: .09, h: .06, uv: 'kamien', k: '#b9b4aa'}};
function siatkaStala(dane, UK, wys) {
  const P = [], N = [], U = [], C = [], K = [], S = [], X = [], I = [], w = (x, y, z, n, u, v, c, k = [1, 1, 1]) => { P.push(x - OX, z, -(y - OY)); N.push(...n); U.push(u, v); C.push(...c); K.push(...k); S.push(1, 1, 1); X.push(0, 0, 0, 0); return P.length / 3 - 1; };
  const tnij = (W, a, zn, os) => { const o = []; for (let i = 0; i < W.length; i++) { const p = W[i], q = W[(i + 1) % W.length], dp = (p[os] - a) * zn, dq = (q[os] - a) * zn; if (dp >= 0) o.push(p); if (dp * dq < 0) { const t = dp / (dp - dq); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } return o; };
  for (const r of dane.rabaty) {
    const u = UK.get(r.id); if (!u) continue; const O = u.O, los = losy(hasz(r.id) + 5), wz = r.wzniesienie || 0;
    if (r.gleba !== 'brak') {  
      const kz = lin(KOLOR_ZIEMI[r.gleba || 'kora']), [u0, v0, u1, v1] = UV.kora, kr = .6, x0 = floor(min(...O.map(p => p[0])) / kr), x1 = ceil(max(...O.map(p => p[0])) / kr), y0 = floor(min(...O.map(p => p[1])) / kr), y1 = ceil(max(...O.map(p => p[1])) / kr);
      for (let i = x0; i < x1; i++) for (let j = y0; j < y1; j++) {
        let W = tnij(O, i * kr, 1, 0); W = tnij(W, (i + 1) * kr, -1, 0); W = tnij(W, j * kr, 1, 1); W = tnij(W, (j + 1) * kr, -1, 1); if (W.length < 3) continue; const ob = (i * 7 + j * 13) & 3, J = [];
        for (const [x, y] of W) { const d = rzutNaLinie(x, y, O, true).d, f = min(1, d / .45), z = wys(x, y) + wz + .03 + (r.gora ?? .07) * f * (2 - f), a = (x / kr - i) * .96 + .02, b = (y / kr - j) * .96 + .02, [p, q] = [[a, b], [b, 1 - a], [1 - a, 1 - b], [1 - b, a]][ob], t = (.62 + .3 * f) * (.9 + .2 * abs(sin(x * 2.1 + y * 3.3))); J.push(w(x, y, z, [0, 1, 0], u0 + (u1 - u0) * p, v0 + (v1 - v0) * q, [kz.r * t, kz.g * t, kz.b * t])); }
        let pole = 0; for (let k = 1; k < W.length - 1; k++) pole += (W[k][0] - W[0][0]) * (W[k + 1][1] - W[0][1]) - (W[k + 1][0] - W[0][0]) * (W[k][1] - W[0][1]); for (let k = 1; k < J.length - 1; k++) pole > 0 ? I.push(J[0], J[k], J[k + 1]) : I.push(J[0], J[k + 1], J[k]);
      }
    }
    for (const o of r.obrzeze || []) {
      const B = OBRZ[o.typ]; if (!B) continue; const f = new Uklad({...r, przod: o.gdzie === 'cale' ? undefined : r.przod}), n = max(1, round(f.L / .8)), [u0, v0, u1, v1] = UV[B.uv], k1 = lin(B.k), k2 = lin(B.k2 || '#ffffff'), h = (o.h || B.h) + (o.typ === 'plyty' ? 0 : wz * .9), sz = o.w || B.w;
      for (let i = 0; i < n; i++) {
        const a = f.przod(i / n * f.L), b = f.przod((i + 1) / n * f.L), za = max(wys(...a.p), wys(a.p[0] + a.n[0] * sz, a.p[1] + a.n[1] * sz)) + h, zb = max(wys(...b.p), wys(b.p[0] + b.n[0] * sz, b.p[1] + b.n[1] * sz)) + h, nz = [-a.n[0], 0, a.n[1]], t = .86 + los() * .28, c = [k1.r * t, k1.g * t, k1.b * t], kk = [k2.r * t, k2.g * t, k2.b * t], v = (q, s, z, nn, uu, vv, m = 1) => w(q.p[0] + q.n[0] * s, q.p[1] + q.n[1] * s, z, nn, uu, vv, c.map(e => e * m), kk.map(e => e * m));
        const ua = o.typ === 'plyty' ? u0 + los() * .02 : u0, pr = o.typ === 'plyty' ? .03 : 0, q4 = (A, Bb, Cc, Dd) => I.push(A, Bb, Cc, A, Cc, Dd), g = [0, 1, 0], r2 = o.typ === 'plyty' ? (los() - .5) * .025 : 0; void pr;
        q4(v(a, 0, za - h - .12, nz, ua, v0, .7), v(b, 0, zb - h - .12, nz, u1, v0, .7), v(b, 0, zb + r2, nz, u1, v1, .82), v(a, 0, za + r2, nz, ua, v1, .82)); q4(v(a, 0, za + r2, g, ua, v0, 1.08), v(b, 0, zb + r2, g, u1, v0, 1.08), v(b, sz, zb + r2, g, u1, v1, 1.08), v(a, sz, za + r2, g, ua, v1, 1.08)); if (h > .05) q4(v(b, sz, zb - h, nz.map(e => -e), u1, v0, .6), v(a, sz, za - h, nz.map(e => -e), ua, v0, .6), v(a, sz, za + r2, nz.map(e => -e), ua, v1, .7), v(b, sz, zb + r2, nz.map(e => -e), u1, v1, .7));
      }
    }
  }
  const g = new T.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new T.Float32BufferAttribute(a, k)); f('position', P, 3); f('normal', N, 3); f('uv', U, 2); f('ton', C, 3); f('kw', K, 3); f('sr', S, 3); f('cecha', X, 4); g.setIndex(I); return g;
}
 
function podziel(g, bok = 100) { const p = g.attributes.position, I = g.index.array, W = new Map(); for (let i = 0; i < I.length; i += 3) { const k = floor(p.getX(I[i]) / bok) + ',' + floor(p.getZ(I[i]) / bok); if (!W.has(k)) W.set(k, []); W.get(k).push(I[i], I[i + 1], I[i + 2]); }
  return [...W.values()].map(L => { const m = new Map(), J = L.map(i => { if (!m.has(i)) m.set(i, m.size); return m.get(i); }), o = new T.BufferGeometry(); for (const [n, a] of Object.entries(g.attributes)) { const q = new Float32Array(m.size * a.itemSize); for (const [s, d] of m) for (let k = 0; k < a.itemSize; k++) q[d * a.itemSize + k] = a.array[s * a.itemSize + k]; o.setAttribute(n, new T.BufferAttribute(q, a.itemSize)); } o.setIndex(J); o.computeBoundingSphere(); return o; }); }

 
export function createRabaty({mapa = MAPA, wysokosc = () => 0, sezon = 'lato', mat = STYL, jakosc = 1, budzet = jakosc < .8 ? 20000 : 40000, limit = jakosc < .8 ? 12 : 24, pomin = [], dane = DANE, renderer = null} = {}) {
  dane = rozwin(dane, mapa); atlas(); const gr = new T.Group(); gr.name = 'rabaty'; gr.userData.styl = false; const {E, ODRZ, UK} = rozsadz({mapa, dane, pomin}), WZ = Object.fromEntries(dane.rabaty.map(r => [r.id, r])), MR = materialRabat(mat);
  for (const g of podziel(siatkaStala(dane, UK, wysokosc))) { const m = new T.Mesh(g, materialGruntu(mat)); m.receiveShadow = true; m.userData.styl = false; m.name = 'rabaty_grunt'; gr.add(m); }
  const M4 = new T.Matrix4(), Q = new T.Quaternion(), v = new T.Vector3(), sk = new T.Vector3(), O = new T.Vector3(0, 1, 0), fr = new T.Frustum(), kula = new T.Sphere(), KM = new Map(), TY = new Map(); let r = renderer, dal = null, nor = null, stare = null, k = 1, czas = 0, wymus = true;
   
  for (const e of E) {
    const w = WZ[e.r], kam = ['gazon', 'otoczak', 'glaz', 'lawka_deska'].includes(e.g), z = wysokosc(e.x, e.y) + (kam ? (e.g === 'glaz' ? -.04 : -.02) : (w.wzniesienie || 0) + (w.gleba === 'brak' ? 0 : .07)); e.X = e.x - OX; e.Y = z; e.Z = -(e.y - OY); e.M = M4.compose(v.set(e.X, e.Y, e.Z), Q.setFromAxisAngle(O, e.a), sk.set(e.s, e.sy, e.s)).toArray();
    const n = floor(e.X / KOM) + ',' + floor(e.Z / KOM); let c = KM.get(n); if (!c) KM.set(n, c = {x: (floor(e.X / KOM) + .5) * KOM, z: (floor(e.Z / KOM) + .5) * KOM, y: z, l: []}); c.l.push(e); c.y = max(c.y, z);
    if (!TY.has(e.g)) TY.set(e.g, {id: e.g, n: 0}); TY.get(e.g).n++;
  }
  const CI = E.filter(e => GAT[e.g].cien), kom = [...KM.values()], siatki = [];
   
  const HIST_MS = +(new URLSearchParams(globalThis.location?.search).get('hist') ?? 800);
  const poziom = (e, d, z, z3, teraz) => { const l = e.lv, w = (i) => l === undefined ? 1 : l <= i ? 1.1 : .92; let n = d < z * w(0) ? 0 : d < z * 2.1 * w(1) ? 1 : d < z3 * w(2) ? 2 : 3; if (l !== undefined && n > l && teraz - e.tl < HIST_MS) n = l; if (n !== l) { e.lv = n; e.tl = teraz; } return n; };
  const inst = (g0, mt, poj) => { const g = new T.BufferGeometry(); for (const [n, a] of Object.entries(g0.attributes)) g.setAttribute(n, a); g.setIndex(g0.index); g.setAttribute('aKl', new T.InstancedBufferAttribute(new Float32Array(poj * 3), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('aKw', new T.InstancedBufferAttribute(new Float32Array(poj * 3), 3).setUsage(T.DynamicDrawUsage)); const m = new T.InstancedMesh(g, mt, poj); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.count = 0; m.visible = false; m.frustumCulled = false; m.receiveShadow = true; m.userData.styl = false; return m; };
   
  let cien = null; if (CI.length) {
    const g = new T.OctahedronGeometry(1, 1); g.translate(0, .55, 0); cien = new T.InstancedMesh(g, materialCienia(mat), CI.length); cien.name = 'rabaty_cien'; cien.frustumCulled = false; cien.castShadow = true; cien.userData.styl = false; cien.count = 0; cien.onBeforeShadow = () => { cien.count = cien.userData.n || 0; }; cien.onAfterShadow = () => { cien.count = 0; }; gr.add(cien);
  }
   
  const gd = new T.InstancedBufferGeometry(); gd.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); gd.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); gd.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); gd.setIndex([0, 1, 2, 0, 2, 3]);
  const DA = {}; for (const [n, q] of [['aPoz', 4], ['aRect', 4], ['aWym', 4], ['aSk', 2], ['aKl', 3], ['aKw', 3]]) { DA[n] = new T.InstancedBufferAttribute(new Float32Array(E.length * q), q).setUsage(T.DynamicDrawUsage); gd.setAttribute(n, DA[n]); } gd.instanceCount = 0;
  let md = null; const czujka = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0, -500, 0, 0, -500, 0, 0, -500, 0], 3)), new T.MeshBasicMaterial({colorWrite: false, depthWrite: false})); czujka.frustumCulled = false; czujka.userData.styl = false; czujka.onBeforeRender = q => { r ||= q; }; if (!r) gr.add(czujka);  
  gr.stan = {pelne: 0, srednie: 0, karty: 0, trojkaty: 0, wywolania: 0}; gr.odrzucone = ODRZ; gr.rosliny = E; gr.sezon = null;

  function piecz() {  
    const L = [...TY.values()].filter(t => t.g0), n = ceil(sqrt(L.length)), N = LEKKO ? 512 : 1024, b = floor(N / n); for (const t of [dal, nor]) t?.dispose(); const cel = () => { const c = new T.WebGLRenderTarget(N, N, {generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, anisotropy: 2}); c.texture.colorSpace = T.NoColorSpace; return c; }; dal = cel(); nor = cel();
    const sc = new T.Scene(), ms = new T.Mesh(), stC = r.getClearColor(new T.Color()), stA = r.getClearAlpha(), stR = r.getRenderTarget(), stAu = r.autoClear, xr = r.xr.enabled, sh = r.shadowMap.autoUpdate, tm = r.toneMapping; ms.frustumCulled = false; sc.add(ms); r.autoClear = false; r.xr.enabled = false; r.shadowMap.autoUpdate = false; r.toneMapping = T.NoToneMapping;
    [dal, nor].forEach((c, tr) => { r.setRenderTarget(c); r.setClearColor('#000', 0); c.scissorTest = false; c.viewport.set(0, 0, N, N); r.clear(); ms.material = materialPieczenia(tr); L.forEach((t, i) => { const q = t.g0.userData, x = i % n * b, y = floor(i / n) * b, cam = new T.OrthographicCamera(-q.R, q.R, q.y1, q.y0, -20, 20); cam.position.set(0, 0, 0); c.viewport.set(x + 2, y + 2, b - 4, b - 4); r.setRenderTarget(c); ms.geometry = t.g0; r.render(sc, cam); t.rect = [(x + 2) / N, (y + 2) / N, (b - 4) / N, (b - 4) / N]; t.wym = [2 * q.R, q.y0, q.y1 - q.y0, min(.3, .12 * q.y1)]; }); ms.material.dispose(); });
    for (const c of [dal, nor]) bezGlebi(r, c); r.setRenderTarget(stR); r.setClearColor(stC, stA); r.autoClear = stAu; r.xr.enabled = xr; r.shadowMap.autoUpdate = sh; r.toneMapping = tm;
    const m = materialDali(dal.texture, nor.texture, mat); if (!md) { md = new T.Mesh(gd, m); md.name = 'rabaty_dal'; md.frustumCulled = false; md.receiveShadow = true; md.userData.styl = false; gr.add(md); } m.needsUpdate = true; r.info?.reset && r.info.autoReset === false && r.info.reset(); wymus = true;
  }
   
  const bud0 = budzet, lim0 = limit; gr.ustawBudzet = f => { budzet = bud0 * f; limit = max(4, Math.round(lim0 * f)); wymus = true; };
  gr.ustawSezon = s => {
    if (s === gr.sezon) return gr; gr.sezon = s; for (const m of siatki) { gr.remove(m); m.geometry.dispose(); m.dispose(); } siatki.length = 0;
    for (const t of TY.values()) { const G = GAT[t.id]; t.widac = !G.sezon || G.sezon.includes(s); t.g0 = null; if (!t.widac) continue; t.g0 = geometria(t.id, s, 0); t.g1 = geometria(t.id, s, 1); const poj = min(t.n, t.id === 'otoczak' ? 700 : 260); t.poj = poj; t.m0 = inst(t.g0, MR, poj); t.m1 = inst(t.g1, MR, poj); t.m0.name = 'rabaty_' + t.id; t.m1.name = 'rabaty_' + t.id + '_1'; siatki.push(t.m0, t.m1); gr.add(t.m0, t.m1); }
    for (const e of E) { const B = barwy(e.g, e.odm, s), h = abs(sin(e.x * 91.7 + e.y * 47.3)) , f = (L, q) => { const i = q * (L.length - 1), a = lin(L[floor(i)]), b = lin(L[min(L.length - 1, floor(i) + 1)]); return [a.r + (b.r - a.r) * (i % 1), a.g + (b.g - a.g) * (i % 1), a.b + (b.b - a.b) * (i % 1)]; }; e.kl = f(B.lisc, h); e.kw = f(B.kwiat, (h * 7.3) % 1); }
    dal && (r ? piecz() : 0); wymus = true; return gr;
  };
  const pos = new T.Vector3(), PM = new T.Matrix4(), IC = new T.Matrix4();
   
  const pisz = (A, i, B, n) => { for (let k = 0; k < n; k++) A[i + k] = B[k]; }, kopiuj = (m, i, e) => { pisz(m.instanceMatrix.array, i * 16, e.M, 16); const a = m.geometry.attributes; pisz(a.aKl.array, i * 3, e.kl, 3); pisz(a.aKw.array, i * 3, e.kw, 3); };
  let nd = 0; const karta = (t, e) => { const i = nd++, P = DA.aPoz.array, S = DA.aSk.array; P[i * 4] = e.X; P[i * 4 + 1] = e.Y; P[i * 4 + 2] = e.Z; P[i * 4 + 3] = sin(e.a) < 0 ? -1 : 1; pisz(DA.aRect.array, i * 4, t.rect, 4); pisz(DA.aWym.array, i * 4, t.wym, 4); S[i * 2] = e.s; S[i * 2 + 1] = e.sy; pisz(DA.aKl.array, i * 3, e.kl, 3); pisz(DA.aKw.array, i * 3, e.kw, 3); };
  const T0 = [...TY.values()], G1 = [], blizej = (a, b) => a.d - b.d, wiekszy = (a, b) => b.l1.length * b.g1.userData.R - a.l1.length * a.g1.userData.R, szer = new T.PerspectiveCamera(); for (const t of T0) t.l1 = [];
  const wyslij = (a, n) => { a.clearUpdateRanges?.(); a.addUpdateRange?.(0, n * a.itemSize); a.needsUpdate = true; };
   
  gr.update = (dt, cam) => {
    czas += dt || 0; if (!cam) return; if (!dal && r) piecz(); cam.updateMatrixWorld(); IC.copy(cam.matrixWorld).invert(); cam.getWorldPosition(pos); const ew = cam.matrixWorld.elements;
    if (!wymus && stare && hypot(stare[0] - pos.x, stare[1] - pos.y, stare[2] - pos.z) < .6 && stare[3] * ew[8] + stare[4] * ew[9] + stare[5] * ew[10] > .99905 && abs(stare[6] - cam.projectionMatrix.elements[0]) < .03) return;
    const S7 = stare ||= new Float64Array(7); S7[0] = pos.x; S7[1] = pos.y; S7[2] = pos.z; S7[3] = ew[8]; S7[4] = ew[9]; S7[5] = ew[10]; S7[6] = cam.projectionMatrix.elements[0]; wymus = false; if (cam.isPerspectiveCamera) { szer.fov = min(150, cam.fov + 7); szer.aspect = cam.aspect * 1.04; szer.near = cam.near; szer.far = cam.far; szer.updateProjectionMatrix(); } else szer.projectionMatrix.copy(cam.projectionMatrix); fr.setFromProjectionMatrix(PM.multiplyMatrices(szer.projectionMatrix, IC)); for (const t of T0) { t.i0 = t.i1 = 0; t.l1.length = 0; } nd = 0; let tr = 0, nc = 0; const K = k * jakosc * ZASIEG, teraz = performance.now();
    for (const c of kom) c.d = sqrt((c.x - pos.x) ** 2 + (c.z - pos.z) ** 2); kom.sort(blizej);
    for (const c of kom) {
      if (c.d > 175) break; kula.center.set(c.x, c.y + .8, c.z); kula.radius = 5.6; const wid = fr.intersectsSphere(kula); if (!wid && c.d > 60) continue;
      for (const e of c.l) {
        const t = e.T ||= TY.get(e.g); if (!t.widac) continue; const G = GAT[e.g], d = sqrt((e.X - pos.x) ** 2 + (e.Z - pos.z) ** 2), h = t.g0.userData.y1 * e.sy;
        if (G.cien && cien && d < 22 + 48 * jakosc * jakosc) { M4.fromArray(e.M).scale(sk.set(G.R * .82, h * .62, e.g === 'roza_pnaca' || e.g === 'winobluszcz' ? .12 : G.R * .82)); cien.setMatrixAt(nc++, M4); }
        if (!wid) continue; kula.center.set(e.X, e.Y + h / 2, e.Z); kula.radius = max(h / 2, t.g0.userData.R * e.s) + .15; if (!fr.intersectsSphere(kula)) continue;
        const z = G.zas * K * (.75 + .25 * e.s);
        const lv = poziom(e, d, z, 34 + h * 95, teraz);  
        if (lv === 0 && t.i0 < t.poj) { kopiuj(t.m0, t.i0++, e); tr += t.g0.userData.tr; } else if (lv <= 1 && t.i1 < t.poj || !dal) t.l1.push(e);
        else if (lv <= 2) { karta(t, e); tr += 2; }
      }
    }
     
    let pel = 0; G1.length = 0; for (const t of T0) { if (t.i0) pel++; if (t.l1.length) G1.push(t); } G1.sort(wiekszy); let wol = max(3, limit - pel);
    for (const t of G1) if (!dal || (t.l1.length > 2 && t.l1.length * t.g1.userData.tr > (jakosc < .8 ? 300 : 0)   && wol-- > 0)) for (let i = 0, n = min(t.l1.length, t.poj); i < n; i++) { kopiuj(t.m1, t.i1++, t.l1[i]); tr += t.g1.userData.tr; } else for (const e of t.l1) { karta(t, e); tr += 2; }
    let wy = 0;
    for (const t of T0) if (t.widac) for (let q = 0; q < 2; q++) { const m = q ? t.m1 : t.m0, n = q ? t.i1 : t.i0; m.count = n; m.visible = n > 0; if (n) { wy++; wyslij(m.instanceMatrix, n); wyslij(m.geometry.attributes.aKl, n); wyslij(m.geometry.attributes.aKw, n); } }
    if (cien) { cien.userData.n = nc; if (nc) wyslij(cien.instanceMatrix, nc); } gd.instanceCount = nd; if (md) md.visible = nd > 0; if (nd) { wy++; for (const n in DA) wyslij(DA[n], nd); }
    let a = 0, b = 0; for (const t of T0) { a += t.i0; b += t.i1; } gr.stan = {pelne: a, srednie: b, karty: nd, trojkaty: tr, wywolania: wy, skala: +k.toFixed(2)};
    const nk = tr > budzet ? max(.35, k * max(.7, (budzet / tr) ** .7)) : tr < budzet * .8 ? min(1, k * 1.06) : k; if (abs(nk - k) > .004) { k = nk; wymus = true; }  
  };
   
  gr.wRabacie = (x, y, z = .3) => wRabacie(x, y, z, dane); gr.dane = dane;
   
  gr.wypiel = korzen => wypiel(korzen, dane.obce);
  return gr.ustawSezon(sezon);
}
const RAM = new WeakMap();
let ROZW; export function wRabacie(x, y, z = .3, dane = ROZW ||= rozwin(DANE)) { let L = RAM.get(dane); if (!L) RAM.set(dane, L = dane.rabaty.map(r => { const O = new Uklad(r).O; return {id: r.id, O, r: [min(...O.map(p => p[0])), min(...O.map(p => p[1])), max(...O.map(p => p[0])), max(...O.map(p => p[1]))]}; })); const q = L.find(q => x > q.r[0] - z && x < q.r[2] + z && y > q.r[1] - z && y < q.r[3] + z && odlegloscWielokata(x, y, q.O) < z); return q ? q.id : null; }
 
export function wypiel(korzen, L = DANE.obce) {
  let ile = 0; if (!L) return 0; korzen.updateMatrixWorld(true); const v = new T.Vector3();
  for (const o of L) for (const g of korzen.children) if (g.name === o.grupa) g.traverse(m => {
    if (!m.isMesh || m.isInstancedMesh || !o.materialy.includes(m.material?.name)) return;
    const q = m.geometry, I = q.index?.array, n = I ? I.length : q.attributes.position.count, Z = [];
    for (let i = 0; i < n; i += 3) { let w = 1; for (let k = 0; k < 3 && w; k++) { v.fromBufferAttribute(q.attributes.position, I ? I[i + k] : i + k).applyMatrix4(m.matrixWorld); if (v.y < o.z[0] || v.y > o.z[1] || !wWielokacie(v.x + OX, OY - v.z, o.obrys)) w = 0; } if (w) ile++; else for (let k = 0; k < 3; k++) Z.push(I ? I[i + k] : i + k); }
    if (Z.length === n) return; if (I || Z.length > 6e4) { q.setIndex(Z); return; }
    const c = new T.BufferGeometry(); for (const [k, a] of Object.entries(q.attributes)) { const s = a.itemSize, t = new a.array.constructor(Z.length * s); Z.forEach((x, i) => { for (let e = 0; e < s; e++) t[i * s + e] = a.array[x * s + e]; }); c.setAttribute(k, new T.BufferAttribute(t, s, a.normalized)); } m.geometry = c; q.dispose();
  });
  return ile;
}
export default createRabaty;
