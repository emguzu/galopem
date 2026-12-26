 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
import {plomienie, kleby} from '../miejsca/ogien.js';
import {losy, TAU, sin, cos, min, max, hypot, ogr} from '../miejsca/baza.js';
const NA = 23, MOC = 1.5;  
 
export function ognie(L, para = []) {
  const P = (x, y, z) => new T.Vector3(x - OX, z, OY - y), ILE = 6, lampy = L.map(o => ({p: P(o.x, o.y, o.z + .8 * o.sk + .2), kolor: '#ff8a34', r: o.sr, moc: MOC, moc0: MOC, ogien: true, co: o.id})), stan = L.map(() => ({m: 1, reka: null, w: -1}));
  const pl = plomienie(L.map(o => ({p: P(o.x, o.y, o.z + .1), sk: o.sk}))), dy = kleby([...L.map(o => ({p: P(o.x, o.y, o.z + 1.3 * o.sk), sk: .5, ile: ILE, wys: 7, siny: .5})), ...para.map(q => ({p: P(...q), sk: .55, ile: 5, wys: 2.3, siny: .02}))]); pl.name = 'nj_plomienie'; dy.name = 'nj_dym';
  const w0 = pl.geometry.attributes.wym.array.slice(), d0 = dy.geometry.attributes.wym.array.slice();
   
  const l = losy(17), po = [], no = [], kt = [], fa = [], b = new T.OctahedronGeometry(1.1, 0).attributes.position; L.forEach((o, k) => { for (let i = 0; i < 16; i++) { const a = i * 2.4, q = o.r * Math.sqrt((i + .3) / 16), s = .07 + l() * .06, f = l(), x = o.x + cos(a) * q, y = o.y + sin(a) * q, t = l() * TAU; for (let j = 0; j < b.count; j++) { const X = b.getX(j), Y = b.getY(j), Z = b.getZ(j), c = cos(t), d = sin(t); po.push(x - OX + (X * c - Z * d) * s * 1.3, o.z + .02 + Y * s * .7, OY - y + (X * d + Z * c) * s); no.push(X * c - Z * d, Y, X * d + Z * c); kt.push(k); fa.push(f); } } });
  const g = new T.BufferGeometry(); for (const [n, w, k] of [['position', po, 3], ['normal', no, 3], ['kto', kt, 1], ['faza', fa, 1]]) g.setAttribute(n, new T.Float32BufferAttribute(w, k)); const uM = {value: new T.Vector2(1, 1)};
  const za = new T.Mesh(g, new T.ShaderMaterial({name: 'nj_zar', uniforms: {...S.U, uM}, vertexShader: 'attribute float kto,faza; uniform vec2 uM; uniform float uCzas; varying float vG,vY; varying vec3 vN; void main(){ float m=kto<.5?uM.x:uM.y; vG=clamp(m*(.62+.38*sin(uCzas*1.7+faza*19.)*sin(uCzas*.9+faza*7.)),0.,1.2)*smoothstep(0.,.12,m); vN=normal; vY=faza; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform vec3 uSlonce,uSwiatlo,uPolcien; varying float vG,vY; varying vec3 vN; void main(){ vec3 n=normalize(vN); vec3 w=mix(vec3(.045,.038,.045),vec3(.16,.14,.14),step(.72,vY))*(uPolcien+uSwiatlo*step(.25,dot(n,uSlonce))), z=mix(vec3(.75,.07,.01),vec3(1.,.38,.06),smoothstep(.25,.7,vG)); z=mix(z,vec3(1.,.76,.32),smoothstep(.6,1.,vG-n.y*.18)); gl_FragColor=vec4(mix(w,z,smoothstep(.02,.35,vG)),1.);\n#include <colorspace_fragment>\n}'})); za.name = 'nj_zar'; za.userData.styl = false; g.computeBoundingSphere(); za.frustumCulled = false;
  const O = {siatki: [za, pl, dy], lampy, ustaw(id, moc) { const i = L.findIndex(o => o.id === id); if (i < 0) return false; stan[i].reka = moc == null ? null : ogr(moc, 0, 1.4); if (moc == null) lampy[i].moc = MOC; return true; }, moc: id => { const i = L.findIndex(o => o.id === id); return i < 0 ? null : stan[i].m; },
    aktualizuj(dt, x, y) {
      let bl = 1e9; L.forEach((o, i) => { bl = min(bl, hypot(x - o.x, y - o.y)); const s = stan[i], cel = s.reka ?? ogr(lampy[i].moc / MOC, 0, 1.4); if (s.reka != null) lampy[i].moc = MOC * s.reka; s.m += (cel - s.m) * min(1, dt * (cel > s.m ? 5 : 10)); if (Math.abs(cel - s.m) < .004) s.m = cel; uM.value.setComponent(i, s.m);
        if (Math.abs(s.w - s.m) > .004 || s.w !== s.m && s.m === cel) { s.w = s.m; const A = pl.geometry.attributes.wym, D = dy.geometry.attributes.wym, m = s.m; for (let k = i * NA; k < (i + 1) * NA; k++) { const isk = w0[k * 3 + 2] > .5; A.array[k * 3] = w0[k * 3] * (m < .03 ? 0 : isk ? (m > .5 ? 1 : 0) : min(1.3, .35 + m * .65)); A.array[k * 3 + 1] = w0[k * 3 + 1] * m; } for (let k = i * ILE; k < (i + 1) * ILE; k++) { const q = m < .03 ? 0 : min(1.2, .4 + m * .6); D.array[k * 3] = d0[k * 3] * q; D.array[k * 3 + 1] = d0[k * 3 + 1] * q; } A.needsUpdate = D.needsUpdate = true; } });
      za.visible = bl < 60; dy.visible = bl < 110; pl.visible = bl < 180 && stan.some(s => s.m > .03);
    }};
  return O;
}
