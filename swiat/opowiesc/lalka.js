



import * as T from '../../lib/three.module.js';
import * as S from '../styl.js';
import {materialy} from '../miejsca/baza.js';
import {naSiatke} from '../miejsca/kuznia.js';
let MAT = null;
export const zwolnijMaterial = () => { MAT?.dispose(); MAT = null; };
/** jak 'miejsca' (ten sam arkusz faktur), ale smugi pedzla jada razem z rzecza */
function material() {
  if (MAT) return MAT; const m = MAT = S.malowany({name: 'miejsca_opowiesc', vertexColors: true, map: materialy().bryla.map, rim: .4, przestrzen: 'obiekt'}), st = m.onBeforeCompile;
  m.onBeforeCompile = s => { st(s); s.fragmentShader = s.fragmentShader.replace('vec2 uv=vMapUv+vec2(b.g,b.r)*.012;', 'vec2 uv=vMapUv+vec2(b.g*.012,b.r*.0035);').replace('texture2D(map,uv,4.5)', 'texture2D(map,uv,2.6)'); }; m.customProgramCacheKey = () => 'malowany-miejsca-opowiesc'; return m;
}
export function lalka(cz, {jasno = 1.2, tusz = 0, R = 2, cien = true, nazwa = 'lalka'} = {}) {
  const N = Object.keys(cz), A = {p: [], n: [], u: [], c: [], si: [], sw: [], i: []}, K = {}, kosci = [], sr = {};
  N.forEach((n, k) => {
    const q = cz[n], b = K[n] = new T.Bone(), p = q.p || [0, 0, 0], o = q.r ? sr[q.r] : [0, 0, 0]; b.name = n; b.position.set(p[0], p[2], -p[1]); sr[n] = [o[0] + p[0], o[1] + p[2], o[2] - p[1]]; kosci.push(b); if (q.r) K[q.r].add(b);
    if (!q.f) return; const g = naSiatke(q.f).geometry, P = g.attributes.position, od = A.p.length / 3; for (let i = 0; i < P.count; i++) { A.p.push(P.getX(i) + sr[n][0], P.getY(i) + sr[n][1], P.getZ(i) + sr[n][2]); A.si.push(k, 0, 0, 0); A.sw.push(1, 0, 0, 0); }
    for (const v of g.attributes.normal.array) A.n.push(v); for (const v of g.attributes.uv.array) A.u.push(v); for (const v of g.attributes.color.array) A.c.push(v * (q.jasno ?? jasno)); for (const v of g.index.array) A.i.push(v + od); g.dispose();
  });
  const g = new T.BufferGeometry(), f = (a, n) => new T.Float32BufferAttribute(a, n); g.setAttribute('position', f(A.p, 3)); g.setAttribute('normal', f(A.n, 3)); g.setAttribute('uv', f(A.u, 2)); g.setAttribute('color', f(A.c, 3)); g.setAttribute('skinIndex', new T.Uint8BufferAttribute(A.si, 4)); g.setAttribute('skinWeight', f(A.sw, 4)); g.setIndex(A.i);
  const m = new T.SkinnedMesh(g, material()); for (const n of N) if (!cz[n].r) m.add(K[n]); m.updateMatrixWorld(true); const sz = new T.Skeleton(kosci); m.bind(sz); m.boundingSphere = g.boundingSphere = new T.Sphere(new T.Vector3(0, R * .4, 0), R); m.boundingBox = new T.Box3(new T.Vector3(-R, -R, -R), new T.Vector3(R, R, R)); m.castShadow = cien; m.receiveShadow = true; m.userData.styl = false; m.name = nazwa;
  const ko = tusz ? S.kontur(m, {grubosc: tusz}) : null; if (ko) { ko.boundingSphere = m.boundingSphere; ko.castShadow = false; }
  return {g: m, K, kontur: ko, tr: A.i.length / 3, zniszcz() { m.removeFromParent(); g.dispose(); sz.dispose(); ko?.material.dispose(); }};
}

export const kula = (z, x, y, h, a, b, c, o, n = 10, m = 6) => z.tocz(x, y, h, Array.from({length: m + 1}, (_, i) => { const t = -Math.PI / 2 + i / m * Math.PI; return [Math.max(0, Math.cos(t)) * a, Math.sin(t) * c]; }), n, {j: .05, ...o, sp: [1, b / a]});
export const naPlan = (m, x, y, z, OX, OY) => m.position.set(x - OX, z, OY - y);
