 
 
import * as T from '../../lib/three.module.js';
import * as S from '../styl.js';
import {OX, OY} from '../kit.js';
import {losy, mix} from '../miejsca/baza.js';
import {O, C, S as SI, ZT, ZW, ZD, ZL, BASEN as B, DACH as D, SZER, SZK, naPlan, naSzk} from './uklad.js';
import {zDachu, TAFLE_NE, TAFLE_NW} from './taras.js';

const f = x => (Math.round(x * 1e4) / 1e4).toFixed(4), KON = '\n#include <colorspace_fragment>\n}';
export const UO = {uOgrod: {value: new T.Vector4(0, 1, 0, 0)},   uFaleO: {value: Array.from({length: 4}, () => new T.Vector4(0, 0, 99, 0))},   uPluskO: {value: new T.Vector3(0, -99, 0)}};
const uni = () => ({...S.U, ...UO}), sw = (u, v, z) => { const [x, y] = naPlan(u, v); return [x - OX, z, OY - y]; };
const WSP = `uniform vec4 uOgrod, uFaleO[4];
vec3 lok(vec3 P){ float a=P.x+${f(OX - O[0])}, b=${f(OY - O[1])}-P.z; return vec3(a*${f(C)}+b*${f(SI)},b*${f(C)}-a*${f(SI)},P.y); }
vec3 lokK(vec3 d){ return vec3(d.x*${f(C)}-d.z*${f(SI)},-d.x*${f(SI)}-d.z*${f(C)},d.y); }`;
 
const SIEC = `float linie(vec2 p, float t){ float a=texture2D(uPedzel,p*.19+vec2(t*.021,-t*.013)).a, b=texture2D(uPedzel,p*.23+vec2(-t*.017,t*.019)+.37).a, c=texture2D(uPedzel,p*.31+vec2(t*.01,t*.024)+.71).b;
  float k=1.-abs(a-b)*3.2, m=1.-abs(b-c)*3.; return smoothstep(.62,.98,k)*.75+smoothstep(.7,1.,m)*.5; }`;

export function woda() {
  const glowa = S.malowanaWoda().fragmentShader, G = glowa.slice(0, glowa.indexOf('void main()'));  
  const P = [], M = [], I = [], cz = (L, m) => { const n = P.length / 3; for (const q of L) { P.push(...q); M.push(m); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); };
  cz([sw(B.u0, B.v0, ZW), sw(B.u1, B.v0, ZW), sw(B.u1, B.v1, ZW), sw(B.u0, B.v1, ZW)], 0); cz([sw(6.12, SZER + .1, -1.78), sw(4.88, SZER + .1, -1.78), sw(4.88, SZER + .1, -1.22), sw(6.12, SZER + .1, -1.22)], 1);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('aM', new T.Float32BufferAttribute(M, 1)); g.setIndex(I); g.computeBoundingSphere();
  const pl = [.27, .5, .73].map(q => mix(D.v0, D.v1, q)).concat([D.vA, D.vB]);
  const m = new T.ShaderMaterial({name: 'ogrod_woda', userData: {malowany: true}, uniforms: uni(), side: T.DoubleSide, vertexShader: 'attribute float aM; varying float vM; varying vec3 vSw; void main(){ vM=aM; vec4 p=modelMatrix*vec4(position,1.); vSw=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `varying float vM; ${G}\n${WSP}\n${SIEC}
float ramy(vec2 q){ float a=1.; ${D.slupy.map(u => `a=min(a,abs(q.x-${f(u)})-.05);`).join('')} ${pl.map(v => `a=min(a,abs(q.y-${f(v)})-.035);`).join('')} return smoothstep(.02,-.01,a); }
void main(){
  vec3 d=vSw-cameraPosition; float od=length(d); vec3 V=d/od, p=lok(vSw); bool okno=vM>.5; float t=uCzas, blisko=1.-smoothstep(10.,45.,od);
  vec4 a=texture2D(uPedzel,p.xy*vec2(.11,.19)+vec2(t*.013,t*.009)), b=texture2D(uPedzel,p.yx*vec2(.21,.13)-vec2(t*.011,t*.017)); vec2 fala=(vec2(a.b,b.b)-.5)*.11+(vec2(b.g,a.g)-.5)*.05*blisko; float krag=0.;
  for(int i=0;i<4;i++){ vec4 w=uFaleO[i]; vec2 e=p.xy-w.xy; float r=length(e)+1e-3, c=r-w.z*.85, s=exp(-c*c*26.)*w.w*exp(-w.z*.9); fala+=e/r*sin(c*20.)*s*.34; krag+=s*smoothstep(.2,.8,cos(c*20.)); }
  vec3 N=okno?vec3(0.,1.,0.):normalize(vec3(fala,1.)); vec3 l=lokK(V), r=okno?normalize(vec3(l.x*.75,-abs(l.y),l.z*.75)):refract(l,N,.7519);

  float z0=${f(ZD)}, tt=1e3, nr=0.; vec3 n=vec3(0.,0.,1.); if(r.z<-1e-3) tt=(z0-p.z)/r.z;
  float tx=((r.x>0.?${f(B.u1)}:${f(B.u0)})-p.x)/r.x, ty=((r.y>0.?${f(B.v1 + .8)}:${f(B.v0)})-p.y)/r.y; if(!okno&&r.y>0.) ty=(${f(B.v1)}-p.y)/r.y; if(tx>0.&&tx<tt){ tt=tx; n=vec3(-sign(r.x),0.,0.); nr=1.; } if(ty>0.&&ty<tt){ tt=ty; n=vec3(0.,-sign(r.y),0.); nr=2.; }
  for(int i=0;i<3;i++){ float zi=${f(ZT)}-${f(B.hs)}*float(i+1), ui=${f(B.u0)}+${f(B.stopien)}*float(i+1), q=(zi-p.z)/r.z, w=(ui-p.x)/r.x; if(q>0.&&q<tt&&p.x+r.x*q<ui){ tt=q; n=vec3(0.,0.,1.); nr=3.; } if(r.x<0.&&w>0.&&w<tt&&p.z+r.z*w<zi){ tt=w; n=vec3(1.,0.,0.); nr=1.; } }
  vec3 q=p+r*tt; vec2 m=nr==1.?q.yz:nr==2.?q.xz:q.xy; float gl0=${f(ZW)}-q.z;
  vec2 k0=m*16., kf=fract(k0), kd=fwidth(k0); float ost=1.-smoothstep(.25,.9,max(kd.x,kd.y)), fuga=max(smoothstep(.12,.04,kf.x)+smoothstep(.88,.96,kf.x),smoothstep(.12,.04,kf.y)+smoothstep(.88,.96,kf.y)); vec4 h=texture2D(uPedzel,(floor(k0)+.5)*.0437), sr=texture2D(uPedzel,m*.21);
  float los=mix(.5,h.r,ost); vec3 moz=mix(vec3(.026,.075,.115),vec3(.05,.155,.2),los); moz=mix(moz,vec3(.16,.36,.4),smoothstep(.86,.97,los)*ost); moz=mix(moz,moz*.55,fuga*ost*.7); moz*=.8+.5*sr.b;
  float nos=0.; if(nr==3.){ float e=mod(q.x-${f(B.u0)},${f(B.stopien)}); nos=smoothstep(${f(B.stopien - .1)},${f(B.stopien - .07)},e); } if(nr==1.||nr==2.) nos=smoothstep(.2,.17,gl0); moz=mix(moz,vec3(.33,.52,.52),nos*.75);
  vec3 sl=lokK(uSlonce); float lam=max(dot(n,normalize(vec3(sl.xy*.75,sl.z))),0.), sie=linie(q.xy*1.5+sl.xy*gl0,t*1.6)*(nr==1.||nr==2.?.6:1.); vec3 sw=uPolcien*1.15+uSwiatlo*lam*(.72+sie*1.9);
  vec2 L1=vec2(3.6,${f(B.v1 - .05)}), L2=vec2(7.6,${f(B.v1 - .05)}); float g1=1./(.22+dot(q-vec3(L1,-1.25),q-vec3(L1,-1.25))), g2=1./(.22+dot(q-vec3(L2,-1.25),q-vec3(L2,-1.25))); vec3 ciep=vec3(1.,.62,.27)*uOgrod.z; sw=sw+ciep*(g1+g2)*(5.+sie*4.)+vec3(.12,1.5,1.35)*uOgrod.z*(1.1+sie*1.3);
  float dr=min(tt,6.); vec3 pod=moz*sw*exp(-dr*vec3(.42,.12,.08)); vec3 mgl=vec3(.018,.11,.15)*(uPolcien+uSwiatlo*.55)+vec3(.0,.2,.19)*uOgrod.z+vec3(.55,.3,.09)*uOgrod.z*.16*(g1+g2); pod=mix(pod,mgl,1.-exp(-dr*.23)); if(okno) pod=pod*1.5+mgl*.5;

  vec3 rl=reflect(l,N); rl.z=abs(rl.z)+.01; vec3 rs=reflect(V,normalize(vec3(fala.x*${f(C)}-fala.y*${f(SI)},1.,-(fala.x*${f(SI)}+fala.y*${f(C)})))); rs.y=abs(rs.y)+.01; vec3 ng=nieboGrad(normalize(rs)); float az=atan(rs.z,rs.x); vec4 dz=texture2D(uPedzel,vec2(az*.6,rs.y*.8)); ng=mix(mix(uCienG*vec3(.3,.42,.24),uSwiatlo*vec3(.16,.2,.07),dz.g*.6)*.9,ng,smoothstep(.2,.3,rs.y+(dz.b-.5)*.28));
  float nach=${f((D.z1 - D.z0) / (D.v1 - D.v0))}, td=(${f(ZT + D.z0)}+(p.y-${f(D.v0)})*nach-p.z)/(rl.z-rl.y*nach); vec2 h2=p.xy+rl.xy*td; if(td>0.&&h2.x>${f(D.u0)}&&h2.x<${f(D.u1)}&&h2.y>${f(D.v0)}&&h2.y<${f(D.v1)}){ ng=ng*.86+vec3(.02,.05,.045); ng=mix(ng,uCienD*.35+ciep*.12,ramy(h2)); ng+=ciep*linie(h2*1.2,t*1.3)*.2; }
  float F=okno?.12:.03+.97*pow(1.-clamp(-l.z*N.z-dot(l.xy,N.xy),0.,1.),4.2); if(okno) ng=nieboGrad(vec3(.2,.4,.3))*.6; vec3 k=mix(pod,ng,clamp(F,0.,.93)*(1.-uOgrod.z*.35));
  k+=(uSwiatlo*.5+ciep*.6)*krag*.55+uSwiatlo*smoothstep(.96,1.02,a.r*.55+b.r*.5)*.3*blisko*(okno?0.:1.); if(!okno){ float br=min(min(p.x-${f(B.u0)},${f(B.u1)}-p.x),min(p.y-${f(B.v0)},${f(B.v1)}-p.y)); k=mix(k,k*.5,smoothstep(.07,.0,br)); k+=(uSwiatlo*.22+ciep*.2)*smoothstep(.035,.0,abs(br-.085-(a.g-.5)*.05))*.6; }
  gl_FragColor=vec4(winieta(zamglij(nasyc(k),vSw)),1.);${KON}`});
  const q = new T.Mesh(g, m); q.name = 'ogrod_woda'; q.userData.styl = false; q.renderOrder = 2; return q;
}

export function szklo() {
  const P = [], N = [], U = [], M = [], I = [], cz = (L, m, w, h, seg = 1) => {  
    const a = new T.Vector3(...L[0]), b = new T.Vector3(...L[1]), d = new T.Vector3(...L[3]), n = b.clone().sub(a).cross(d.clone().sub(a)).normalize(), o = P.length / 3; for (const [i, q] of L.entries()) { P.push(...q); N.push(n.x, n.y, n.z); U.push(i === 1 || i === 2 ? w : 0, i > 1 ? h : 0); M.push(m, w, h); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
   
  const n = 9, w = (D.u1 - D.u0) / n, zs = v => zDachu(v) + .035; for (let i = 0; i < n; i++) { const a = D.u0 + i * w + .012, b = a + w - .024; cz([sw(a, D.v0 - .1, zs(D.v0 - .1)), sw(b, D.v0 - .1, zs(D.v0 - .1)), sw(b, D.v1 + .06, zs(D.v1 + .06)), sw(a, D.v1 + .06, zs(D.v1 + .06))], 0, w - .024, D.v1 - D.v0 + .16); }
  for (const u of D.slupy) cz([sw(u - .032, D.v0, zDachu(D.v0) - .18), sw(u + .032, D.v0, zDachu(D.v0) - .18), sw(u + .032, D.v1, zDachu(D.v1) - .18), sw(u - .032, D.v1, zDachu(D.v1) - .18)], 2, .07, 4.5);
  const g = v => zDachu(v) - .26; for (const [a, b, c] of TAFLE_NE) cz([sw(10.74 - c, a, ZT + .05), sw(10.74 - c, b, ZT + .05), sw(10.74 - c, b, g(b)), sw(10.74 - c, a, g(a))], 1, b - a, 2.3); for (const [a, b, c] of TAFLE_NW) cz([sw(b, 8.2 - c, ZT + .05), sw(a, 8.2 - c, ZT + .05), sw(a, 8.2 - c, g(8.2)), sw(b, 8.2 - c, g(8.2))], 1, b - a, 2.2);
   
  { const s = SZK, h = s.dl / 2, b = s.szer / 2, d = s.drzwi, c0 = s.coko + .02, wS = (a, c, z) => { const [x, y] = naSzk(a, c); return [x - OX, s.z + z, OY - y]; }, da = s.dl / s.pol, zD = s.kal - (s.kal - s.okap) * d / b; for (let i = 0; i < s.pol; i++) { const a0 = -h + i * da + .012, a1 = a0 + da - .024; for (const e of [-1, 1]) { cz([wS(a0, e * b, c0), wS(a1, e * b, c0), wS(a1, e * b, s.okap), wS(a0, e * b, s.okap)], 3, da, s.okap - c0); cz([wS(a0, e * (b + .02), s.okap), wS(a1, e * (b + .02), s.okap), wS(a1, e * .02, s.kal), wS(a0, e * .02, s.kal)], 3, da, 1.5); } }
    for (const a of [-h, h]) for (const e of [-1, 1]) cz([wS(a, e * d, c0), wS(a, e * b, c0), wS(a, e * b, s.okap), wS(a, e * d, zD)], 3, b - d, 1.5); cz([wS(h, -d, c0), wS(h, d, c0), wS(h, d, zD), wS(h, -d, zD)], 3, d * 2, 2); for (const a of [-h, h]) for (const e of [-1, 1]) cz([wS(a, 0, zD), wS(a, e * d, zD), wS(a, e * .01, s.kal), wS(a, 0, s.kal)], 3, d, .4);
    cz([wS(-h - .06, d + .04, .1), wS(-h - .06, d * 3 - .04, .1), wS(-h - .06, d * 3 - .04, 1.84), wS(-h - .06, d + .04, 1.84)], 3, d * 2, 1.74); }
  const gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); gg.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); gg.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); gg.setAttribute('aM', new T.Float32BufferAttribute(M, 3)); gg.setIndex(I); gg.computeBoundingSphere();
  const glowa = S.malowanaWoda().fragmentShader, G = glowa.slice(0, glowa.indexOf('void main()'));
  const m = new T.ShaderMaterial({name: 'ogrod_szklo', userData: {malowany: true}, uniforms: uni(), side: T.DoubleSide, transparent: true, depthWrite: false, vertexShader: 'attribute vec3 aM; varying vec3 vM, vSw, vN; varying vec2 vU; void main(){ vM=aM; vU=uv; vN=normal; vec4 p=modelMatrix*vec4(position,1.); vSw=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `varying vec3 vM, vN; varying vec2 vU; ${G}\n${WSP}\n${SIEC}
void main(){
  vec3 V=normalize(vSw-cameraPosition), N=normalize(vN); if(dot(N,V)>0.) N=-N; float c=-dot(N,V), F=.04+.96*pow(1.-c,4.); vec3 R=reflect(V,N); bool dol=vM.x<2.5&&cameraPosition.y<vSw.y; R.y=abs(R.y)*.9+.05; vec3 p=lok(vSw), sky=nieboGrad(normalize(R)), k=sky*1.02; vec4 pd=texture2D(uPedzel,vSw.xz*.11+vSw.y*.05);
  float kr=min(min(vU.x,vM.y-vU.x),min(vU.y,vM.z-vU.y)), a=.09+F*.62; k=mix(k,vec3(.2,.42,.35)*(uPolcien+uSwiatlo*.4),smoothstep(.03,.0,kr)*.7); a+=smoothstep(.03,.0,kr)*.3;
  float sm=vU.x*.8+vU.y*.55+vSw.x*.23, pas=smoothstep(.08,.0,abs(fract(sm*.42+.2)-.5)-.075-(pd.g-.5)*.05); k=mix(k,uSwiatlo*.55+sky*.6,pas*.5); a+=pas*(vM.x>2.5?.12:.075);
  if(vM.x<.5){ vec2 cel=floor(p.xy/.62), lf=fract(p.xy/.62)-.5; float h=fract(sin(dot(cel,vec2(12.98,78.23)))*43758.5), an=h*41.; vec2 q=mat2(cos(an),sin(an),-sin(an),cos(an))*(lf-vec2(h-.5,fract(h*7.)-.5)*.5); float li=smoothstep(.012,.0,length(q*vec2(1.,2.1+q.x*3.))-.075)*step(h,.17); k=mix(k,mix(vec3(.42,.3,.07),vec3(.2,.27,.06),fract(h*13.))*(dol?uSwiatlo*.75+.1:uSwiatlo+uPolcien*.4),li); a=max(a,li*.95); }
  if(vM.x<.5||vM.x>1.5&&vM.x<2.5){ vec2 e=max(vec2(${f(B.u0)},${f(B.v0)})-p.xy,p.xy-vec2(${f(B.u1)},${f(B.v1)})); float od=length(max(e,0.)), wd=linie(p.xy*vec2(.95,1.25),uCzas*1.35)*exp(-od*od*.55);
    float t=uCzas*.9, a1=texture2D(uPedzel,p.xy*vec2(.12,.15)+vec2(t*.02,-t*.013),3.2).a, b1=texture2D(uPedzel,p.xy*vec2(.15,.19)+vec2(-t*.016,t*.018)+.37,3.2).a, wn=smoothstep(.35,1.,1.-abs(a1-b1)*2.5), brz=smoothstep(0.,1.1,min(min(p.x-${f(D.u0)},${f(D.u1)}-p.x),min(p.y-${f(D.v0)},${f(D.v1)}-p.y)));
    wn=(wn*.42+.26)*exp(-od*od*1.5)*(vM.x>1.?.55:brz); vec3 sw=mix(uSwiatlo*smoothstep(.02,.3,uSlonce.y)*1.25*uOgrod.y,vec3(.95,.6,.27),uOgrod.z); float il=mix(wd*(vM.x>1.?1.2:dol?.95:.3),wn*(dol?.8:.4),uOgrod.z); k=mix(k,sw,clamp(il*1.3,0.,1.)); a=vM.x>1.?il:max(a,il*.8); }
  if(vM.x>.5&&vM.x<1.5||vM.x>2.5) k+=vec3(1.,.6,.25)*uOgrod.z*(vM.x>2.5?.38:.16);
  if(vM.x>2.5){ float ros=smoothstep(.55,.95,pd.b+(1.-vU.y/vM.z)*.35)*uOgrod.x; k=mix(k,vec3(.85,.9,.9)*(uPolcien+uSwiatlo*.3),ros*.6); a+=ros*.22; }
  gl_FragColor=vec4(winieta(zamglij(nasyc(k),vSw)),clamp(a,0.,.96));${KON}`});
  const q = new T.Mesh(gg, m); q.name = 'ogrod_szklo'; q.userData.styl = false; q.renderOrder = 6; return q;
}

export const ZRASZACZ = [118.5, 209.5];  
 
const ULE = [[125.2, 198.4, .8], [128.8, 203.4, 1.05], [111.6, 190.2, .7], [136.4, 208.1, 1.05], [140.6, 210, 1.2]];
export function powietrze(H) {
  const l = losy(77), I = [], W = (x, y, z) => [x - OX, z, OY - y];
  for (let i = 0; i < 18; i++) { const [x, y, z] = sw(mix(B.u0 + .5, B.u1 - .5, l()), mix(B.v0 + .4, B.v1 - .3, l()), ZW); I.push({g: [x, y, z, l()], w: [0, .5 + l() * .5, l()]}); }
  { const [x, y] = ZRASZACZ, z = H(x, y) + .25; for (let i = 0; i < 90; i++) I.push({g: [...W(x, y, z), l()], w: [1, l(), i / 90]}); }
  for (let i = 0; i < 22; i++) { const [x, y, z] = ULE[i % ULE.length]; I.push({g: [...W(x + (l() - .5) * 2, y + (l() - .5) * 1.4, H(x, y) + z + l() * .3), l()], w: [2, l(), l()]}); }
  for (let i = 0; i < 16; i++) { const x = mix(104, 126, l()), y = mix(197, 212, l()); I.push({g: [...W(x, y, H(x, y) + .3 + l() * 1.1), l()], w: [3, l(), l()]}); }
  for (let i = 0; i < 26; i++) I.push({g: [0, 0, 0, l()], w: [5, l(), i / 26]});
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('gdzie', new T.InstancedBufferAttribute(new Float32Array(I.flatMap(q => q.g)), 4)); g.setAttribute('wym', new T.InstancedBufferAttribute(new Float32Array(I.flatMap(q => q.w)), 3)); g.instanceCount = I.length; { const [x, y] = [118, 202]; g.boundingSphere = new T.Sphere(new T.Vector3(...W(x, y, 0)), 30); }
  const m = new T.ShaderMaterial({name: 'ogrod_powietrze', userData: {malowany: true}, uniforms: uni(), transparent: true, depthWrite: false, vertexShader: `attribute vec4 gdzie; attribute vec3 wym; uniform float uCzas; uniform vec3 uWiatr, uPluskO; uniform vec4 uOgrod; varying vec2 vU; varying vec4 vA; varying vec3 vSw;
void main(){ float ro=wym.x, l=gdzie.w, t=uCzas; vU=position.xy; vec3 P=gdzie.xyz; vec2 s=vec2(0.); float al=0.; vec2 os=vec2(1.,0.);
 if(ro<.5){ float f=fract(t*.07+l); P+=vec3(sin(f*4.+l*30.)*.35*f+uWiatr.x*f*f*.7,f*1.5,cos(f*3.+l*20.)*.3*f+uWiatr.y*f*f*.7); s=vec2(.8+f*1.3,.5+f*1.1)*(.6+wym.y); al=smoothstep(0.,.25,f)*smoothstep(1.,.45,f)*uOgrod.x*.27; }
 else if(ro<1.5){ float f=fract(t*.62+l), kat=t*1.1+floor(wym.z*3.)*2.094, r=(1.6+wym.y*3.1)*f; kat-=f*.34; P+=vec3(cos(kat)*r,(2.6+wym.y*.8)*f-(3.05+wym.y*.8)*f*f,sin(kat)*r); s=vec2(.007+.009*f,.09+.1*f); al=uOgrod.y*(1.-f*.5)*.55; vec4 a=viewMatrix*vec4(cos(kat),2.6-6.1*f,sin(kat),0.); os=normalize(a.xy+1e-4); }
 else if(ro<2.5){ float a=t*(1.3+wym.y)+l*40.; P+=vec3(sin(a)*.55+sin(a*2.7)*.2,sin(a*1.9)*.16+sin(t*9.+l*30.)*.02,cos(a*1.2)*.5); s=vec2(.045); al=uOgrod.y; }
 else if(ro<3.5){ float a=t*.35+l*40.; P+=vec3(sin(a)*1.4,sin(a*1.7)*.4,cos(a*1.3)*1.2); s=vec2(.15); al=uOgrod.z*smoothstep(.1,.9,sin(t*1.7+l*50.)); }
 else { float f=uOgrod.w-wym.y*.05, a=wym.z*6.283, v=.7+l*1.1; P=uPluskO+vec3(cos(a)*v*f,(1.6+wym.y*2.1)*f-4.9*f*f,sin(a)*v*f); s=vec2(.05+.03*l,.09); al=step(0.,f)*step(f,1.)*step(min(uPluskO.y,-.55)-.05,P.y)*.95; }
 vec4 q=viewMatrix*vec4(P,1.); float od=-q.z; if(ro>.5) al*=smoothstep(ro<2.5&&ro>1.5?16.:42.,ro<2.5&&ro>1.5?11.:30.,od); else al*=smoothstep(1.2,3.2,od)*smoothstep(60.,40.,od); if(al<.004) s=vec2(0.); vec2 e=position.xy*s; q.xy+=ro<.5||ro>1.5&&ro<3.5?e:vec2(os.y,-os.x)*e.x+os*e.y; vA=vec4(ro,al,l,0.); vSw=P; gl_Position=projectionMatrix*q; }`,
    fragmentShader: `uniform sampler2D uPedzel; uniform float uCzas; uniform vec3 uSwiatlo, uPolcien, uMgla; varying vec2 vU; varying vec4 vA; varying vec3 vSw; void main(){ float d=length(vU)*2.; vec3 k; float a=vA.y;
 if(vA.x<.5){ float n=texture2D(uPedzel,vU*.3+vA.z*3.+uCzas*.006).b-.5; a*=smoothstep(1.,.35,d+n*.7); k=mix(uPolcien,uSwiatlo,.45)*.9; k=mix(k,uMgla,.3); } else if(vA.x<1.5||vA.x>4.){ if(d>1.) discard; k=mix(uPolcien,uSwiatlo,.6)*1.05+.06; } else if(vA.x<2.5){ if(abs(vU.y)>.3) discard; k=abs(vU.x)<.16?vec3(.95,.62,.08):vec3(.1,.05,.03); if(vU.y>.12) k=vec3(.8,.85,.9); } else { a*=pow(max(1.-d,0.),1.6)*1.4; k=vec3(.85,1.,.35); }
 if(a<.01) discard; gl_FragColor=vec4(k,min(a,1.));${KON}`});
  const q = new T.Mesh(g, m); q.name = 'ogrod_powietrze'; q.userData.styl = false; q.renderOrder = 15; return q;
}
