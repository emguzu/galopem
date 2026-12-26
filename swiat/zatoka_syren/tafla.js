 
 
import * as T from '../../lib/three.module.js';
import {U} from '../styl.js';
import {plansza} from './znaki.js';
const {sin, cos, PI, max, min} = Math, ILE = 84;
export const KRAG = 0, LUSTRO = 1, KROPLA = 2, ISKRA = 3, NUTA = 4, KOLKO = 5, ZNAK = 6, BLASK = 7;
const uni = (...n) => Object.fromEntries(n.map(k => [k, U[k]])), DEK = `uniform float uCzas,uCiepl; uniform vec3 uNGora,uNSrodek,uNDol,uPoswiata,uSlonce,uSwiatlo,uPolcien,uWodaP,uWodaG,uObrys; uniform sampler2D uPedzel,tZnaki;`;

export class Tafla {
  constructor(poziom) {
    this.y = poziom; this.L = []; this.S = []; this.lustro = {x: 0, z: 0, r: 6, a: 0}; const g = this.g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.B = ['iP', 'iQ', 'iK'].map(n => { const a = new T.InstancedBufferAttribute(new Float32Array(ILE * 4), 4); a.setUsage(T.DynamicDrawUsage); g.setAttribute(n, a); return a; }); g.instanceCount = 0;
    this.u = {...uni('uCzas', 'uNGora', 'uNSrodek', 'uNDol', 'uPoswiata', 'uSlonce', 'uSwiatlo', 'uPolcien', 'uWodaP', 'uWodaG', 'uObrys', 'uPedzel'), uCiepl: {value: 0}, tZnaki: {value: this.tex = new T.CanvasTexture(plansza())}}; this.tex.colorSpace = T.SRGBColorSpace; this.tex.anisotropy = 2; this.tex.premultiplyAlpha = true;
    const m = this.m = new T.ShaderMaterial({name: 'nixeTafla', uniforms: this.u, transparent: true, depthWrite: false, side: T.DoubleSide, vertexShader: `attribute vec4 iP,iQ,iK; varying vec2 q; varying vec4 vQ,vK; varying vec3 vSw;
void main(){ q=position.xy; vQ=iQ; vK=iK; vec3 w; if(iQ.x<1.5||iQ.x>6.5) w=iP.xyz+vec3(q.x,0.,q.y)*iP.w; else { float c=cos(iQ.z), s=sin(iQ.z); vec2 o=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*iP.w; w=iP.xyz+vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*o.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*o.y; } vSw=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader: `${DEK} varying vec2 q; varying vec4 vQ,vK; varying vec3 vSw;
void main(){ float r=length(q), t=vQ.x, a=0.; vec3 k=vK.rgb; vec4 b=texture2D(uPedzel,vSw.xz*.19)-.5;
  if(t<.5){ float g=vQ.w, d=abs(r-.82+b.g*.05), d2=abs(r-.55+b.r*.05); a=smoothstep(g+.03,g*.35,d)+.55*smoothstep(g+.025,g*.3,d2); a*=.55+.9*smoothstep(-.3,.2,b.g+b.b*.6); k*=.85+.3*smoothstep(.0,.05,.82-r); }
  else if(t<1.5){ vec3 V=normalize(cameraPosition-vSw), n=normalize(vec3(b.g*.012,1.,b.r*.012)), d=reflect(-V,n); float h=max(d.y,0.), f=pow(1.-max(V.y,0.),2.4); vec3 ni=mix(uNDol,uNSrodek,smoothstep(0.,.22,h)); ni=mix(ni,uNGora,smoothstep(.16,.75,h));
    k=mix(mix(uWodaG,uWodaP,.42)*.92,ni,clamp(.24+f*.72,0.,.92)); k+=uPoswiata*uCiepl*(.05+.24*pow(max(dot(d,normalize(vec3(uSlonce.x,abs(uSlonce.y)*.7,uSlonce.z))),0.),5.)); k*=1.+b.b*.035; a=smoothstep(1.,.66,r+b.b*.16+b.g*.05)*.94; }
  else if(t<2.5){ a=smoothstep(1.,.75,length(q*vec2(1.25,1.))); k=mix(k,vec3(1.),smoothstep(.5,.2,length(q-vec2(-.25,.3)))); }
  else if(t<3.5){ float s=max(0.,1.-(abs(q.x)*abs(q.y)*14.+r)); a=smoothstep(0.,.45,s)+.4*smoothstep(1.,.0,r)*smoothstep(1.,.0,r); }
  else if(t>6.5){ float z=1.-smoothstep(.0,1.,r+b.g*.12); a=z*z*(.8+b.b*.5); }
  else if(t>5.5){ float p=vQ.w; vec2 u=(q*.5+.5)*.97+.015; vec4 z=texture2D(tZnaki,(vec2(mod(p,4.),1.-floor(p/4.+.01))+u)*vec2(.25,.5)); a=z.a; k=z.rgb/max(z.a,.01)*mix(vec3(.8),uSwiatlo*.62,.25); }
  else if(t>4.5){ float f=vQ.w, br=smoothstep(.2,.1,abs(r-.78)), sr=smoothstep(.66,.58,r); vec2 g=(q-vec2(-.1,-.24))/vec2(.27,.2); float nu=max(smoothstep(1.1,.92,length(g)),step(abs(q.x-.13),.04)*step(-.24,q.y)*step(q.y,.42)); vec3 pel=f<-.01?vec3(.62,.13,.07):vec3(1.,.66,.09); vec3 kr=vec3(.022,.014,.036); a=max(br,sr*mix(.34,1.,abs(f))); k=mix(mix(vec3(.9,.97,.93),pel,min(1.,abs(f))),kr,max(br,nu*step(.5,abs(f)))); }
  else { vec2 g=q-vec2(-.25,-.55); g=vec2(g.x*.94+g.y*.34,-g.x*.34+g.y*.94); float gl=smoothstep(1.06,.94,length(g/vec2(.36,.26))), tr=step(abs(q.x-.07),.055)*step(-.5,q.y)*step(q.y,.82), ch=smoothstep(.13,.09,abs(q.y-.72+.75*(q.x-.07)*(1.3-q.x)))*step(.05,q.x)*step(q.x,.55); a=max(gl,max(tr,ch)); vec2 g2=g/vec2(.36,.26); }
  a*=vQ.y; if(a<.004) discard; gl_FragColor=vec4(k,a);
  #include <colorspace_fragment>
}`}); const s = this.siatka = new T.Mesh(g, m); s.name = 'nixe_tafla'; s.frustumCulled = false; s.renderOrder = 4;   s.userData.styl = false; s.castShadow = s.receiveShadow = false;
  }
   
  krag(x, z, r = 1, s = 2.2, a = .7, op = 0) { this.dodaj({typ: KRAG, x, y: this.y + .02, z, r, s, a, t: -op, k: [1, 1, .94]}); }
  plusk(x, z, ile = 10, sila = 1) { for (let i = 0; i < ile; i++) { const f = Math.random() * 6.283, v = (.4 + Math.random() * .9) * sila; this.dodaj({typ: KROPLA, x: x + cos(f) * .1, y: this.y + .05, z: z + sin(f) * .1, vx: cos(f) * v, vz: sin(f) * v, vy: (1.6 + Math.random() * 1.6) * sila, r: .02 + Math.random() * .03, s: .9, a: .95, k: [.86, .97, 1]}); } this.krag(x, z, 1.1 * sila, 1.9, .8); this.krag(x, z, .7 * sila, 1.5, .7, .25); }
  iskra(x, y, z, r = .06, s = 1.4, k = [1, .93, .6], vy = .15) { this.dodaj({typ: ISKRA, x, y, z, vx: (Math.random() - .5) * .15, vz: (Math.random() - .5) * .15, vy, g: 0, r, s, a: .9, k, o: Math.random() * 1.5}); }
  nuta(x, y, z, k = [.16, .3, .24]) { this.dodaj({typ: NUTA, x, y, z, vx: (Math.random() - .5) * .3, vz: (Math.random() - .5) * .2, vy: .32, g: 0, r: .1, s: 2.3, a: .9, k, faza: Math.random() * 6}); }
  dodaj(o) { if (this.L.length >= ILE - 24) this.L.shift(); this.L.push({t: 0, ...o}); }
   
  kolko(x, y, z, r, f, a = 1) { this.S.push([x, y, z, r, KOLKO, a, 0, f, [1, 1, 1]]); }
   
  znak(x, y, z, r, nr, a = 1, o = 0) { this.S.push([x, y, z, r, ZNAK, a, o, nr, [1, 1, 1]]); }
   
  blask(x, z, r, a, k) { this.S.unshift([x, this.y + .016, z, r, BLASK, a, 0, 0, k]); }
  obrecz(x, z, r, a, k = [1, 1, .94], g = .05) { this.S.unshift([x, this.y + .02, z, r, KRAG, a, 0, g, k]); }
  wyczysc() { this.L.length = this.S.length = 0; }
  tik(dt, spok) {
    const [P, Q, K] = this.B.map(b => b.array); let n = 0; const wpisz = (x, y, z, r, typ, a, o, w, k) => { if (n >= ILE) return; P.set([x, y, z, r], n * 4); Q.set([typ, a, o, w], n * 4); K.set([...k, 1], n * 4); n++; }, l = this.lustro; if (l.a > .01) wpisz(l.x, this.y + .012, l.z, l.r, LUSTRO, l.a, 0, 0, [1, 1, 1]);
    for (const q of this.S) if (q[4] === BLASK || q[4] === KRAG) wpisz(...q);
    this.L = this.L.filter(e => (e.t += dt) < e.s); for (const e of this.L) { if (e.t < 0) continue; const u = e.t / e.s; if (e.typ === KRAG) { const r = e.r * (.12 + .88 * (1 - (1 - u) ** 2)); wpisz(e.x, e.y, e.z, r, KRAG, e.a * (1 - u) * min(1, u * 8), 0, min(.3, .035 / r + .02), e.k); continue; } e.x += (e.vx || 0) * dt; e.z += (e.vz || 0) * dt; e.vy = (e.vy || 0) - (e.g ?? 7) * dt; e.y += e.vy * dt * (spok && e.g === 0 ? .4 : 1); if (e.typ === KROPLA && e.y < this.y) { e.t = 9; continue; } const mig = e.typ === ISKRA ? .6 + .4 * sin(e.t * 9 + e.x * 20) : 1; wpisz(e.x + (e.typ === NUTA ? sin(e.t * 2.2 + e.faza) * .05 : 0), e.y, e.z, e.r * (e.typ === NUTA ? min(1, u * 7) : 1), e.typ, e.a * mig * min(1, (1 - u) * 2.5) * min(1, u * 8), e.typ === NUTA ? sin(e.t * 1.8 + e.faza) * .2 : (e.o || 0), 0, e.k); }
    for (const q of this.S) if (q[4] === KOLKO || q[4] === ZNAK) wpisz(...q); this.S.length = 0;
    this.g.instanceCount = n; for (const b of this.B) { b.clearUpdateRanges?.(); b.addUpdateRange?.(0, max(4, n * 4)); b.needsUpdate = true; } this.siatka.visible = n > 0;
  }
  zniszcz() { this.g.dispose(); this.m.dispose(); this.tex.dispose(); }
}

 
export function odbicie(nixe, poziom, tex) {
  const u = {...uni('uCzas', 'uPolcien', 'uSwiatlo', 'uWodaP', 'uWodaG', 'uPedzel'), uY: {value: poziom}, uMoc: {value: 0}, uOdl: {value: 6}, tT: {value: tex}, uFala: {value: 1}};
  const m = new T.ShaderMaterial({name: 'nixeOdbicie', uniforms: u, transparent: true, depthWrite: true, side: T.DoubleSide, vertexColors: true, vertexShader: `#include <common>
#include <skinning_pars_vertex>
uniform float uY,uCzas,uOdl,uFala; varying float vH; varying vec3 vC; varying vec2 vU; varying vec3 vP;
void main(){ vec3 transformed=position; vC=color; vU=uv; vec3 objectNormal=vec3(0.,1.,0.);
#include <skinbase_vertex>
#include <skinning_vertex>
vec3 w=(modelMatrix*vec4(transformed,1.)).xyz; float h=w.y-uY; vH=h; vP=w; vec3 P=vec3(w.x+sin(h*17.-uCzas*2.1)*.012*uFala*(.3+h),uY-h,w.z+sin(h*13.+uCzas*1.7)*.012*uFala*(.3+h)), d=P-cameraPosition; float t=(uY+.02-cameraPosition.y)/min(d.y,-.05); vec3 Q=cameraPosition+d*t; gl_Position=projectionMatrix*viewMatrix*vec4(Q,1.); gl_Position.z+=gl_Position.w*(length(d)-uOdl)*.0009; }`,
    fragmentShader: `uniform sampler2D tT,uPedzel; uniform vec3 uPolcien,uSwiatlo,uWodaP,uWodaG; uniform float uMoc; varying float vH; varying vec3 vC; varying vec2 vU; varying vec3 vP;
void main(){ if(vH<.0) discard; vec3 k=vC*texture2D(tT,vU).rgb*(uPolcien*.5+uSwiatlo*.36); k=mix(k,mix(uWodaG,uWodaP,.62),.3+.4*smoothstep(0.,.8,vH)); float a=uMoc*.86*smoothstep(.95,.12,vH); if(a<.01) discard; gl_FragColor=vec4(k,a);
#include <colorspace_fragment>
}`});
  const s = nixe.siatka, k = new T.SkinnedMesh(nixe.geoOdb, m); k.bind(s.skeleton, s.bindMatrix); k.name = 'nixe_odbicie'; k.frustumCulled = false; k.renderOrder = 5; k.userData.styl = false; k.userData.kontur = true; k.castShadow = k.receiveShadow = false; k.visible = false; s.add(k); return {siatka: k, u, zniszcz() { m.dispose(); }};
}
