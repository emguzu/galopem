 
 
import * as T from '../../lib/three.module.js'; import * as S from '../styl.js';
let G = null, MAT = null;
const zam = (s, a, b) => { if (!s.includes(a)) { console.warn('zycie: styl.js zmienil sie, drzewo bobrow bez fragmentu: ' + a.slice(0, 40)); return s; } return s.replace(a, b); };
async function przygotuj() {
  if (G) return G; const [R, A] = await Promise.all([import('../rosliny/index.js'), import('../rosliny/atlas.js')]); if (!await A.wczytajAtlas(1024)) A.atlas(1024); G = R.geometria('brzoza', 'lato', 1, 0);
  const m = MAT = S.malowany({name: 'drzewo_bobrow', map: A.atlas(), alphaTest: .42, vertexColors: true, side: T.DoubleSide, liscie: true, rim: .22, przeswit: .8}), b = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => { b?.call(m, s, r); s.vertexShader = zam(zam(s.vertexShader, '#include <common>', '#include <common>\nattribute vec3 kol2; attribute vec2 cecha; varying vec3 vKol2; varying float vLis;'), '#include <begin_vertex>', '#include <begin_vertex>\nvKol2=kol2; vLis=cecha.y;');
    s.fragmentShader = zam(zam(zam(s.fragmentShader, 'uniform float uRim;', 'uniform float uRim; varying vec3 vKol2; varying float vLis;'), 'uLisMoc); }', '0.); }'), 'k+=alb*uSwiatlo*PRZESWIT', 'k+=min(vLis,1.)*alb*uSwiatlo*PRZESWIT'); s.fragmentShader = zam(zam(s.fragmentShader, 'diffuseColor*=tx;', 'diffuseColor.a*=tx.a;'), '#include <color_fragment>', '{ float l1=min(vLis,1.); vec3 kl=mix(vColor,vColor*vec3(1.45,1.02,.5),tx.b*.6*l1), kk=mix(vKol2,vec3(.88,.45,.035),tx.b*l1); diffuseColor.rgb=mix(kl*(.2+1.12*tx.r),kk*(.12+.96*tx.r),tx.g); }'); }; m.customProgramCacheKey = () => 'zycie_drzewo'; return G;
}
 
export function drzewoBobrow(grupa) {
  const D = {m: null, koniec: false, p: null}; przygotuj().then(g => { if (D.koniec) return; const m = D.m = new T.Mesh(g, MAT); m.name = 'drzewo_bobrow'; m.castShadow = m.receiveShadow = true; m.userData.styl = false; m.rotation.order = 'YZX'; grupa.add(m); if (D.p) D.ustaw(...D.p); }).catch(e => console.warn('zycie: drzewo bobrow', e.message));
   
  D.ustaw = (x, y, z, kat, kl, sk = .5, gniot = 0, drzy = 0) => { D.p = [x, y, z, kat, kl, sk, gniot, drzy]; const m = D.m; if (!m) return; m.position.set(x, y, z); m.rotation.set(drzy, kat, -kl, 'YZX'); m.scale.set(sk * (1 - gniot * .42), sk, sk * (1 + gniot * .12)); };
  D.zdejmij = () => { D.koniec = true; D.m?.removeFromParent(); D.m = null; }; return D;
}
