 
import * as T from '../../../lib/three.module.js';
import {konczyna} from '../../../postacie/rdzen.js';
import {doSwiata} from './plan.js';
const {min, max, abs, atan, tan, hypot, PI} = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), NB = 7;

 
export function zabrudz(kon, ziarno = 1) {
  const m = kon.model.siatka.material; if (m.userData.brud) return m.userData.brud; const H = kon.wymiary.sk, y0 = kon.wymiary.klab / H - .36; let s = ziarno * 7919 % 2147483647 || 7; const l = () => (s = s * 48271 % 2147483647) / 2147483647;
  const U = {uBrud: {value: []}, uKurz: {value: 0}, uLsni: {value: 0}}, plamy = [[-.72, .1], [-.5, -.06], [-.3, .16], [-.1, -.1], [.08, .1], [.28, -.04], [-.56, .2]].map(([x, y]) => ({d: (x + (l() - .5) * .08) * H, h: (y0 + y + (l() - .5) * .06) * H, r: (.13 + l() * .05) * H, w: 1})); U.uBrud.value = plamy.map(() => new T.Vector4());
  const stare = m.onBeforeCompile, klucz = m.customProgramCacheKey(); m.onBeforeCompile = (q, r) => { stare(q, r); Object.assign(q.uniforms, U); q.fragmentShader = q.fragmentShader.replace('void main(){', `uniform vec4 uBrud[${NB}]; uniform float uKurz, uLsni;\nvoid main(){`).replace('vec3 alb=diffuseColor.rgb;', `{ vec3 ps=vPed/PED_OBIEKT; float q=0.; for(int i=0;i<${NB};i++){ vec4 e=uBrud[i]; float o=length((ps.xy-e.xy)*vec2(.78,1.2))/e.z+b.r*.55+b.g*.45; q=max(q,smoothstep(e.w,e.w-.16,o)*step(.02,e.w)); }
  float lu=dot(diffuseColor.rgb,vec3(.3,.6,.1)); vec3 blo=mix(vec3(.47,.33,.19),vec3(.2,.115,.06),smoothstep(.1,.34,lu))*(1.+b.b*.7); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(lu),vec3(.3,.24,.18),.55),uKurz*.42*smoothstep(-.3,.25,b.g+b.b)); diffuseColor.rgb=mix(diffuseColor.rgb,blo,q*.86); diffuseColor.rgb*=1.+uLsni*(.1+.35*smoothstep(.16,.2,b.g+b.r*.5)); }
  vec3 alb=diffuseColor.rgb;`); }; m.customProgramCacheKey = () => klucz + 'Brud'; m.needsUpdate = true;
  const B = {plamy, pokaz(lsni = 0) { let su = 0; plamy.forEach((p, i) => { su += p.w; U.uBrud.value[i].set(p.d / H, p.h / H, p.r / H, p.w); }); U.uKurz.value = su / NB; U.uLsni.value = lsni; m.userData.rim.value = .55 + lsni * .5; return 1 - su / NB; }, od_nowa() { for (const p of plamy) p.w = 1; B.pokaz(0); }}; m.userData.brud = B; B.pokaz(0); return B;
}

const mI = new T.Matrix4(), c1 = V(), c2 = V(), qa = new T.Quaternion(), qb = new T.Quaternion(), kosci = new WeakMap();
 
export function reka(J, cel, waga = 1, sciska = .8) {
  if (!J?.model || waga <= 0) return; const {K, R} = J.model; let k = kosci.get(J); if (!k) { const v = (a, b) => V(...R.get(b)).sub(c1.set(...R.get(a))); k = {r1: v('raP', 'prP'), r2: v('prP', 'dlP'), p: V(-1, 0, 0)}; k.L1 = k.r1.length(); k.L2 = k.r2.length(); kosci.set(J, k); }
  K.piers.updateWorldMatrix(true, false); mI.copy(K.piers.matrixWorld).invert(); c1.copy(cel).applyMatrix4(mI); c2.set(-.5, -.75, .5); qa.copy(K.raP.quaternion); qb.copy(K.prP.quaternion); konczyna(K.raP, K.prP, k, c1, c2); const a = K.raP.quaternion.clone(), b = K.prP.quaternion.clone(); K.raP.quaternion.copy(qa).slerp(a, waga); K.prP.quaternion.copy(qb).slerp(b, waga);
  K.dlP.quaternion.slerp(qa.identity(), waga); K.paP.rotation.x += (.95 * sciska - K.paP.rotation.x) * waga; K.pbP.rotation.x += (.85 * sciska - K.pbP.rotation.x) * waga;
}

const os = V(), pr = V(), go = V(), q0 = V(), GORA = V(0, 1, 0);
 
export function obejmij(p, punkty, asp, {od = 34, doo = 78, dol = 0, zapas = 1.07} = {}) {
  const P = doSwiata(...p), Q = punkty.map(q => doSwiata(...q)), cel = V(); for (const q of Q) cel.add(q); cel.divideScalar(Q.length); let tx = 0, ty = 0;
  for (let n = 0; n < 5; n++) { os.copy(cel).sub(P).normalize(); pr.crossVectors(os, GORA).normalize(); go.crossVectors(pr, os); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const q of Q) { q0.copy(q).sub(P); const z = max(.25, q0.dot(os)), x = q0.dot(pr) / z, y = q0.dot(go) / z; x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); } y0 -= (y1 - y0) * dol; tx = (x1 - x0) / 2; ty = (y1 - y0) / 2; const d = cel.distanceTo(P); cel.addScaledVector(pr, (x0 + x1) / 2 * d).addScaledVector(go, (y0 + y1) / 2 * d); }
  const f = 2 * atan(max(ty, tx / asp) * zapas) * 180 / PI; return {p: P, cel, fov: max(od, min(doo, f)), chce: f};
}
void abs; void tan; void hypot;
