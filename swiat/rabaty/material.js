 
import * as T from '../../lib/three.module.js';
import * as STYL from '../styl.js';
import {atlas} from './atlas.js';
const zam = (s, a, b) => { if (!s.includes(a)) { console.warn('rabaty: styl.js zmienil sie, brak fragmentu: ' + a.slice(0, 60)); return s; } return s.replace(a, b); };
const latka = (m, klucz, f) => { const b = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { b.call(m, s, r); f(s); }; m.customProgramCacheKey = () => klucz; return m; };
const NAGL = 'attribute vec4 cecha; attribute vec3 ton,kw,sr; varying vec3 vL,vK,vS; varying float vLis;\n#ifdef USE_INSTANCING\nattribute vec3 aKl,aKw;\n#endif';
const POZ = `pSw=modelMatrix*pSw; { vec2 of=cecha.zw; if(of.x!=0.){ float sk=1.;
#ifdef USE_INSTANCING
sk=length(instanceMatrix[1].xyz);
#endif
vec3 pr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), go=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); pSw.xyz+=(pr*of.x+go*of.y)*sk+normalize(cameraPosition-pSw.xyz)*abs(of.y)*.95*sk; } } vLos=`;
const KOL = `#ifdef USE_INSTANCING
vL=ton*aKl; vK=kw*aKw;
#else
vL=ton; vK=kw;
#endif
vS=sr; vLis=cecha.y;`;
const F_NAGL = 'float gBiel=0.; uniform float uRim; varying vec3 vL,vK,vS; varying float vLis;';
 
const biel = f => zam(f, '#ifdef LISCIE\n  cc+=alb*uPolcien*.2;', 'cc=mix(cc,alb*dot(tc,vec3(.2126,.7152,.0722))*vec3(1.9,1.8,1.55)+alb*uSwiatlo*vec3(.1,.085,.055),.62*gBiel);\n  #ifdef LISCIE\n  cc+=alb*uPolcien*.2;');
const przeswit = f => zam(zam(f, 'uLisMoc); }', '0.); }'), 'k+=alb*uSwiatlo*PRZESWIT', 'k+=min(vLis,1.)*alb*uSwiatlo*PRZESWIT');
let mR, mG, mD, mC; const uN = {value: null};
 
export const materialGruntu = (S = STYL) => mG ||= zrobRabat(S);
export const materialRabat = (S = STYL) => mR ||= zrobRabat(S);
function zrobRabat(S) {
  return latka(S.malowany({name: 'rabaty', map: atlas(), alphaTest: .42, side: T.DoubleSide, liscie: true, rim: .16, przeswit: .7, wind: {sila: .4, od: 0, do: 1}}), 'rabaty', s => {
    s.vertexShader = zam(zam(zam(zam(zam(s.vertexShader, '#include <common>', '#include <common>\n' + NAGL), 'float wg=smoothstep(WIATR_OD,WIATR_DO,position.y);', 'float wg=cecha.x;'), 'pSw=modelMatrix*pSw; vLos=', POZ), '#include <begin_vertex>', '#include <begin_vertex>\n' + KOL), '#include <normal_vertex>', '#include <normal_vertex>\nif(cecha.z!=0.) vNormal=normalize(vec3(sign(cecha.zw)*.8,.75)+mat3(viewMatrix)*vec3(0.,.25,0.));');
    s.fragmentShader = zam(zam(zam(biel(przeswit(s.fragmentShader)), 'uniform float uRim;', F_NAGL), 'diffuseColor*=tx;', 'diffuseColor.a*=tx.a;'), '#include <color_fragment>', `
    { vec3 kl=vL*(.18+1.1*tx.r+.22*tx.b*(1.-tx.g)), kk=mix(vK,vS,tx.b)*(.1+.95*tx.r); diffuseColor.rgb=mix(kl,kk,tx.g); gBiel=tx.g*max(.42,max(smoothstep(.22,.55,min(vK.r,min(vK.g,vK.b*1.3))),.7*smoothstep(.25,.55,dot(vK,vec3(.3,.6,.1)))));
      vec3 fn=normalize(cross(dFdx(vSw),dFdy(vSw))); if(vLis>.5&&vLis<1.5) diffuseColor.a*=smoothstep(.08,.36,abs(dot(fn,V))); }`);
  });
}
 
export function materialDali(tex, norm, S = STYL) {
  uN.value = norm; if (mD) { mD.map = tex; return mD; }  
  mD = S.malowany({name: 'rabaty_dal', map: tex, alphaTest: .36, side: T.DoubleSide, liscie: true, rim: .16, przeswit: .7, wind: {sila: .4, od: 0, do: 1}});
  return latka(mD, 'rabatyDal', s => {
    s.uniforms.uNorm = uN;
    s.vertexShader = zam(zam(zam(zam(s.vertexShader, '#include <common>', '#include <common>\nattribute vec4 aPoz,aRect,aWym; attribute vec2 aSk; attribute vec3 aKl,aKw; varying vec3 vL,vK,vPr;'), '#include <uv_vertex>', 'vMapUv=aRect.xy+vec2(aPoz.w>0.?uv.x:1.-uv.x,uv.y)*aRect.zw;'),
      'vec4 pSw=vec4(transformed,1.);', 'vec2 dk=normalize(cameraPosition.xz-aPoz.xz+1e-4); vPr=vec3(dk.y,0.,-dk.x); vec4 pSw=vec4(aPoz.xyz+vPr*position.x*aWym.x*aSk.x+vec3(0.,(aWym.y+position.y*aWym.z)*aSk.y,0.),1.); vL=aKl; vK=aKw; vPr*=sign(aPoz.w);'), 'vec3 kotw=modelMatrix[3].xyz;', 'vec3 kotw=aPoz.xyz;');
    s.vertexShader = zam(s.vertexShader, 'float wg=smoothstep(WIATR_OD,WIATR_DO,position.y);', 'float wg=position.y*aWym.w;');
    s.fragmentShader = zam(zam(zam(biel(s.fragmentShader).replace('uLisMoc); }', '0.); }'), 'uniform float uRim;', 'float gBiel=0.; uniform float uRim; uniform sampler2D uNorm; varying vec3 vL,vK,vPr;'),
      'vec3 N=normalize(inverseTransformDirection(normal,viewMatrix)),', 'vec4 nt=texture2D(uNorm,vMapUv); nt.rgb/=max(nt.a,.05); vec2 nx=nt.rg*2.-1.; vec3 fr=vec3(-vPr.z,0.,vPr.x); if(dot(fr,cameraPosition-vSw)<0.) fr=-fr; vec3 N=normalize(vPr*nx.x+vec3(0.,nx.y,0.)+fr*sqrt(max(.02,1.-dot(nx,nx)))),'), 'diffuseColor*=tx;', 'diffuseColor.a*=tx.a; tx.rgb/=max(tx.a,.05); diffuseColor.rgb=mix(vL,vK,nt.b)*tx.rgb*tx.rgb; gBiel=nt.b*max(.42,max(smoothstep(.22,.55,min(vK.r,min(vK.g,vK.b*1.3))),.7*smoothstep(.25,.55,dot(vK,vec3(.3,.6,.1)))));');
  });
}
 
export const materialPieczenia = tryb => new T.ShaderMaterial({side: T.DoubleSide, uniforms: {map: {value: atlas()}}, defines: {TRYB: tryb},
  vertexShader: 'attribute vec4 cecha; attribute vec3 ton,kw,sr; varying vec3 k,q,z,n; varying vec2 u; void main(){ k=ton; q=kw; z=sr; n=normal; u=uv; vec4 p=modelViewMatrix*vec4(position,1.); if(cecha.z!=0.){ p.xy+=cecha.zw; p.z+=abs(cecha.w)*.95; n=normalize(vec3(sign(cecha.zw)*.8,.75)); } gl_Position=projectionMatrix*p; }',
  fragmentShader: `uniform sampler2D map; varying vec3 k,q,z,n; varying vec2 u; void main(){ vec4 t=texture2D(map,u,-.6); if(t.a<.42) discard; float r=t.g<.5?0.:t.b>.6?1.:.5;
#if TRYB==0
vec3 a=r<.25?k*(.18+1.1*t.r):r>.75?z*(.1+.95*t.r):q*(.1+.95*t.r); gl_FragColor=vec4(sqrt(min(a,vec3(1.))),1.);
#else
vec3 m=normalize(n); gl_FragColor=vec4(m.xy*.5+.5,step(.25,r),1.);
#endif
}`});
 
export const materialCienia = (S = STYL) => mC ||= S.malowany({name: 'rabaty_cien', color: '#446633'});
