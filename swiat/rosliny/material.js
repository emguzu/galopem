 
import * as T from '../../lib/three.module.js';
import {malowany, glebia, U} from '../styl.js';
import {atlas} from './atlas.js';
import {LEKKO} from '../../gra/oszczedny.js';
 
export const uRozkwit = {value: new T.Vector4(0, 0, 1e6, 8)};
const zam = (s, a, b) => { if (!s.includes(a)) { console.warn('rosliny: styl.js zmienil sie, brak fragmentu: ' + a.slice(0, 60)); return s; } return s.replace(a, b); };
const SZARO = 'float rz=smoothstep(uRozkwit.z,uRozkwit.z-uRozkwit.w,distance(vSw.xz,uRozkwit.xy)); diffuseColor.rgb=mix(dot(diffuseColor.rgb,vec3(.3,.6,.1))*vec3(.82,.86,.95)*.8,diffuseColor.rgb,rz);';
function piksele(f) {
  f = zam(f, 'uniform float uRim;', 'uniform float uRim; uniform vec4 uRozkwit; varying vec3 vKol2; varying float vLis;');
  f = zam(f, 'uLisMoc); }', '0.); }');  
  return zam(f, 'k+=alb*uSwiatlo*PRZESWIT', 'k+=(vLis<3.5?min(vLis,1.):0.)*alb*uSwiatlo*PRZESWIT').replace('cc+=alb*uPolcien*.2;', 'cc+=alb*uPolcien*.2; { float a=min(alb.r,min(alb.g,alb.b)), b=max(alb.r,max(alb.g,alb.b)); cc=mix(cc,dot(cc,vec3(.33))*vec3(1.42,1.08,1.34),smoothstep(.55,.82,a/max(b,.01))*smoothstep(.3,.55,b)*.85); }');  
}
const latka = (m, klucz, f) => { const b = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { b(s, r); s.uniforms.uRozkwit = uRozkwit; f(s); }; m.customProgramCacheKey = () => klucz; return m; };

 
export const uRos = {value: null};
const G_ROS = `precision highp usampler2D; uniform highp usampler2D uRos; attribute vec4 aP,aT,aK,aL; vec3 rP,rN,rK,rQ; vec2 rU,rC;
vec3 bajty(uint v){ return vec3(float(v&255u),float((v>>8)&255u),float((v>>16)&255u))/255.; }
void roslina(){ int i=int(aP.w+.5)*48+int(position.x+.5); ivec2 t=ivec2((i&1023)*2,i>>10); uvec4 A=texelFetch(uRos,t,0), B=texelFetch(uRos,t+ivec2(1,0),0);
  rU=vec2(float(A.w&65535u),float(A.w>>16))/65535.; rC=vec2(float(B.x>>24)/200.,float(B.y>>24)/50.); rK=bajty(B.y); rK*=rK; rQ=bajty(B.z); rQ*=rQ;
  vec3 s=vec3(aT.y,aT.z,aT.y); float c=cos(aT.x), z=sin(aT.x); mat3 o=mat3(c,0.,-z,0.,1.,0.,z,0.,c); vec3 g=vec3(aK.w,sqrt(max(.05,1.-aK.w*aK.w-aL.w*aL.w)),aL.w);
  if(g.y<.9999){ float k=1./(1.+g.y); o=mat3(1.-g.x*g.x*k,-g.x,-g.x*g.z*k, g.x,g.y,g.z, -g.x*g.z*k,-g.z,1.-g.z*g.z*k)*o; }
  rP=aP.xyz+o*(uintBitsToFloat(A.xyz)*s); rN=normalize(o*((bajty(B.x)*2.-1.)/s)); }`;
const wierzch = v => zam(zam(zam(v, '#include <common>', '#include <common>\n' + G_ROS), '#include <uv_vertex>', 'roslina(); vMapUv=rU;'), '#include <begin_vertex>', 'vec3 transformed=rP;');
const wiatrRos = v => zam(zam(v, 'vec3 kotw=modelMatrix[3].xyz;', 'vec3 kotw=aP.xyz;'), 'float wg=smoothstep(WIATR_OD,WIATR_DO,position.y);', 'float wg=rC.x;');
 
export const PRZEN = .3;
const postep = t => `clamp((uCzas-(${t}))/${PRZEN.toFixed(2)},0.,1.)`;
const KROPKI = 'float kropki(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(.06711056,.00583715)))); }';
const F_TANI = f => zam(f, 'vec4 pedzel(vec3 p, vec3 n){\n#ifdef TANIO', 'vec4 pedzel(vec3 p, vec3 n){\n#if 1');  

let mR, mG;
export function materialRoslin() {
  return mR ||= latka(malowany({name: 'rosliny', map: atlas(), alphaTest: .42, vertexColors: true, side: T.DoubleSide, liscie: true, rim: .22, przeswit: .8, wind: {sila: .42, od: 0, do: 1}}), 'rosliny2', s => {
    s.uniforms.uRos = uRos; s.vertexShader = zam(wiatrRos(wierzch(s.vertexShader)), 'vec3 transformed=rP;', 'vec3 transformed=rP; vKol2=rQ*aL.rgb; vWys=rP.y-aP.y; vLis=rC.y; vZan=aT.w==0.?1.:aT.w>0.?1.-' + postep('aT.w') + ':-' + postep('-aT.w') + ';');
    s.vertexShader = zam(zam(zam(s.vertexShader, '#include <common>', '#include <common>\nvarying vec3 vKol2; varying float vLis; varying float vZan; varying float vWys;'), '#include <color_vertex>', 'vColor=rK*aK.rgb;'), '#include <beginnormal_vertex>', 'vec3 objectNormal=rN;');
    s.fragmentShader = zam(zam(zam(F_TANI(piksele(s.fragmentShader)), 'void main(){', KROPKI + `\nvarying float vZan; varying float vWys;\nvoid main(){ { float kr=kropki(gl_FragCoord.xy); if(vZan>=0.?kr>=vZan:kr<1.+vZan) discard; if(vWys>1.1&&vLis>.5&&vLis<3.5&&kr>=smoothstep(${LEKKO ? '2.2,5.' : '.75,2.4'},distance(cameraPosition,vSw))) discard; }`)  , 'diffuseColor*=tx;', 'diffuseColor.a*=tx.a;'), '#include <color_fragment>', `
    { if(vLis>3.5){ tx.g=smoothstep(.44,.56,vLis-4.+(tx.b-.5)*.95); tx.b=0.; } float l1=min(vLis,1.); vec3 kb=vColor; if(vLis>2.5&&vLis<3.5){ float cz=vColor.g; kb=mix(vec3(.25,.33,.085)*(.6+cz),uTrawa*(.62+cz*.9),min(uTrawaMoc*1.1,1.)); } vec3 kl=mix(kb,kb*vec3(1.45,1.02,.5),tx.b*.6*l1), kk=mix(vKol2,vec3(.88,.45,.035),tx.b*l1); { float a=min(kk.r,min(kk.g,kk.b)); kk*=mix(vec3(1.),vec3(.95,.96,1.17),smoothstep(.6,.85,a/max(max(kk.r,kk.g),.01))); } diffuseColor.rgb=mix(kl*(.2+1.12*tx.r),kk*(.12+.96*tx.r),tx.g);
      vec3 fn=normalize(cross(dFdx(vSw),dFdy(vSw))); if(vLis>.5&&vLis<1.5) diffuseColor.a*=smoothstep(.1,.4,abs(dot(fn,V))); ${SZARO} }`);
  });
}
export function glebiaRoslin() {
  if (mG) return mG; mG = glebia(materialRoslin()); const b = mG.onBeforeCompile; mG.onBeforeCompile = s => { b(s); s.uniforms.uRos = uRos; s.vertexShader = wiatrRos(wierzch(s.vertexShader)); }; mG.customProgramCacheKey = () => 'roslinyGlebia2'; return mG;
}
 
export function materialDali(tex, norm) {
  const m = malowany({name: 'rosliny_dal', map: tex, alphaTest: .4, side: T.DoubleSide, liscie: true, rim: .22, przeswit: .8, wind: {sila: .42, od: 0, do: 1}});
  return latka(m, 'roslinyDal2', s => {
    s.uniforms.uNorm = {value: norm};
    s.vertexShader = zam(zam(zam(zam(s.vertexShader, '#include <common>', '#include <common>\nattribute vec4 aPoz,aRect,aWym; attribute vec2 aSk; attribute vec3 aKol,aKw; varying vec3 vKol2,vKolI,vPr; varying float vLis,vZan;'), '#include <uv_vertex>', 'vMapUv=aRect.xy+vec2(aPoz.w>0.?uv.x:1.-uv.x,uv.y)*aRect.zw;'),
      'vec4 pSw=vec4(transformed,1.);', 'vec2 dk=normalize(cameraPosition.xz-aPoz.xz+1e-4); vPr=vec3(dk.y,0.,-dk.x); vec4 pSw=vec4(aPoz.xyz+vPr*position.x*aWym.x*aSk.x+vec3(0.,(aWym.y+position.y*aWym.z)*aSk.y,0.),1.); vKolI=aKol; vKol2=aKw; vPr*=sign(aPoz.w); vLis=1.; { float z=abs(aPoz.w); vZan=z<1.?1.:z<1e5?' + postep('z-1.') + ':' + postep('z-1e5') + '-1.; }'), 'vec3 kotw=modelMatrix[3].xyz;', 'vec3 kotw=aPoz.xyz;');
    s.vertexShader = zam(s.vertexShader, 'float wg=smoothstep(WIATR_OD,WIATR_DO,position.y);', 'float wg=position.y*aWym.w;').replace('vPed=pSw.xyz;', 'vPed=pSw.xyz;');
    s.fragmentShader = zam(zam(zam(zam(F_TANI(piksele(s.fragmentShader)), 'void main(){', KROPKI + '\nvoid main(){ if(vZan<1.){ float kr=kropki(gl_FragCoord.xy); if(vZan>=0.?1.-kr>vZan:kr>=-vZan) discard; }'), 'uniform float uRim;', 'uniform float uRim; uniform sampler2D uNorm; varying vec3 vKolI,vPr; varying float vZan;'), 'vec3 N=normalize(inverseTransformDirection(normal,viewMatrix)),', 'vec4 nt=texture2D(uNorm,vMapUv); vec2 nx=nt.rg*2.-1.; vec3 fr=vec3(-vPr.z,0.,vPr.x)*(dot(vec3(-vPr.z,0.,vPr.x),cameraPosition-vSw)<0.?-1.:1.); vec3 N=normalize(vPr*nx.x+vec3(0.,nx.y,0.)+fr*sqrt(max(.02,1.-dot(nx,nx)))),'), 'diffuseColor*=tx;', `diffuseColor.a*=tx.a; diffuseColor.rgb=tx.rgb*tx.rgb*mix(vKolI,vKol2,nt.b); ${SZARO}`);
  });
}
 
export function materialOpadu() {
  const m = malowany({name: 'rosliny_opad', map: atlas(), alphaTest: .42, side: T.DoubleSide, liscie: true, przeswit: 1});
  return latka(m, 'roslinyOpad', s => {
    s.vertexShader = zam(zam(zam(s.vertexShader, '#include <common>', `#include <common>
attribute vec4 aPoz,aRect,aRuch; attribute vec3 aKol; varying vec3 vKol2,vKolI; varying float vLis;
mat3 obr(vec3 a,float k){ float c=cos(k),s=sin(k),t=1.-c; return mat3(t*a.x*a.x+c,t*a.x*a.y+s*a.z,t*a.x*a.z-s*a.y,t*a.x*a.y-s*a.z,t*a.y*a.y+c,t*a.y*a.z+s*a.x,t*a.x*a.z+s*a.y,t*a.y*a.z-s*a.x,t*a.z*a.z+c); }`), '#include <uv_vertex>', 'vMapUv=aRect.xy+uv*aRect.zw;'),
      'vec4 pSw=vec4(transformed,1.);', 'float ft=fract(uCzas*(.62+aRuch.z*.4)/aPoz.w+aRuch.y), sp=aPoz.w*ft, fa=uCzas*1.7+aRuch.y*40.; vec3 os=normalize(vec3(sin(aRuch.y*50.),.35,cos(aRuch.y*70.))); vec4 pSw=vec4(aPoz.xyz-vec3(0.,sp,0.)+vec3(uWiatr.x*sp*.45+sin(fa)*.5,sin(fa*2.)*.09,uWiatr.y*sp*.45+cos(fa*.8)*.5)+obr(os,sin(fa)*1.3+aRuch.y*9.+ft*8.)*transformed*aRuch.x*smoothstep(0.,.04,ft)*smoothstep(1.,.97,ft),1.); vKolI=aKol; vKol2=aKol; vLis=1.;');
    s.fragmentShader = zam(zam(piksele(s.fragmentShader), 'uniform float uRim;', 'uniform float uRim; varying vec3 vKolI;'), 'diffuseColor*=tx;', `diffuseColor.a*=tx.a; diffuseColor.rgb=vKolI*(.25+tx.r); ${SZARO}`);
  });
}
 
export const materialPieczenia = tryb => new T.ShaderMaterial({side: T.DoubleSide, uniforms: {map: {value: atlas()}, uRos}, defines: {TRYB: tryb}, vertexShader: G_ROS + 'varying vec3 k,q,n; varying vec2 u; varying float l; void main(){ roslina(); k=rK; q=rQ; n=rN; u=rU; l=rC.y; gl_Position=projectionMatrix*viewMatrix*vec4(rP,1.); }',
  fragmentShader: 'uniform sampler2D map; varying vec3 k,q,n; varying vec2 u; varying float l; void main(){ vec4 t=texture2D(map,u,-.7); if(t.a<.4) discard; if(l>3.5){ t.g=smoothstep(.44,.56,l-4.+(t.b-.5)*.95); t.b=0.; } float l1=min(l,1.);\n#if TRYB==0\nvec3 a=mix(k,k*vec3(1.45,1.02,.5),t.b*.6*l1), b=mix(q,vec3(.88,.45,.035),t.b*l1); gl_FragColor=vec4(sqrt(max(vec3(0.),mix(a*(.2+1.12*t.r),b*(.12+.96*t.r),t.g))),1.);\n#else\nvec3 m=normalize(n); gl_FragColor=vec4(m.xy*.5+.5,t.g,1.);\n#endif\n}'});
 
export const materialKopii = tex => new T.ShaderMaterial({depthTest: false, depthWrite: false, blending: T.NoBlending, uniforms: {t: {value: tex}, uSk: {value: new T.Vector2(1, 1)}, uBrzeg: {value: new T.Vector2()}}, vertexShader: 'varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform sampler2D t; uniform vec2 uSk,uBrzeg; varying vec2 u; void main(){ vec2 q=(u-uBrzeg)/(1.-2.*uBrzeg); vec2 w=clamp(q,vec2(.004),vec2(.996)); vec4 c=texture2D(t,w*uSk); if(q!=clamp(q,0.,1.)) c.a=0.; gl_FragColor=c; }'});
export {U};
