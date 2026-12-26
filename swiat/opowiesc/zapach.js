 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
const N = 44, SM = 3, PK = 20, KROK = 1.7;  
export class Zapach {
  constructor(scena) {
    const g = this.g = new T.BufferGeometry(), n = N * 2 * SM + 24 * 4, a = new Float32Array(n * 3), I = []; for (let s = 0; s < SM; s++) for (let i = 0; i < N; i++) for (let j = 0; j < 2; j++) { const k = (s * N + i) * 2 + j; a.set([i / (N - 1), j, s], k * 3); if (i && j) I.push(k - 3, k - 2, k - 1, k - 1, k - 2, k); }
    for (let i = 0; i < 24; i++) for (let j = 0; j < 4; j++) { const k = N * 2 * SM + i * 4 + j; a.set([i / 24, j, 3], k * 3); if (j === 3) I.push(k - 3, k - 2, k - 1, k - 3, k - 1, k); }
    g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setIndex(I); this.P = Array.from({length: PK}, () => new T.Vector3()); this.C = Array.from({length: PK}, () => new T.Vector3()); this.u = {P: {value: this.P}, t: {value: 0}, moc: {value: 0}, uPedzel: S.U.uPedzel, noc: {value: 0}};
    const m = this.m = new T.Mesh(g, new T.ShaderMaterial({name: 'zapach', transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: this.u,
      vertexShader: `uniform vec3 P[${PK}]; uniform float t; varying vec3 w; varying float o;
vec3 dr(float u){ float q=clamp(u,0.,.9999)*float(${PK - 1}); int i=int(q); float f=q-float(i); vec3 a=P[max(i-1,0)],b=P[i],c=P[min(i+1,${PK - 1})],d=P[min(i+2,${PK - 1})]; return .5*((2.*b)+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-a-3.*c+d)*f*f*f); }
vec3 sm(float u,float s){ vec3 p=dr(u), k=dr(min(1.,u+.02))-dr(max(0.,u-.02)); k=normalize(k+vec3(1e-4)); vec3 b=vec3(-k.z,0.,k.x); float f=u*11.-t*1.5+s*2.1, r=(.12+.95*smoothstep(0.,.16,u)+1.3*u)*(1.-.3*s*.5);
 float e=smoothstep(.86,1.,u); return p+b*(sin(f)*r+(s-1.)*.26*smoothstep(0.,.2,u))+vec3(0.,(cos(f*.83+s)*.42+.42)*smoothstep(0.,.14,u)+s*.13+u*2.6,0.)+(b*cos(e*6.+s*2.)+vec3(0.,sin(e*6.+s*2.),0.))*e*.55; }
void main(){ w=position; vec4 q; if(position.z<2.5){ float u=position.x; vec3 p=sm(u,position.z), d=sm(min(1.,u+.015),position.z)-sm(max(0.,u-.015),position.z), c=normalize(cameraPosition-p), b=normalize(cross(d,c)+vec3(1e-4)); float sz=(.17+.07*sin(u*17.-t*2.+position.z))*smoothstep(0.,.08,u)*smoothstep(1.,.8,u)*(1.+2.*u)+.02; p+=b*(position.y-.5)*2.*sz; q=viewMatrix*vec4(p,1.); o=-q.z; }
 else { float h=position.x, u=fract(h*7.31-t*.055*(1.+h)), a=t*2.+h*40.; vec3 p=sm(u,mod(floor(h*24.),3.))+vec3(sin(a),cos(a*1.3),sin(a*.7))*.16; q=viewMatrix*vec4(p,1.); int j=int(position.y+.5); vec2 c=vec2(j==1||j==2?1.:-1.,j>1?1.:-1.); w.xy=c; q.xy+=c*(.026+.03*fract(h*91.))*smoothstep(0.,.15,u)*smoothstep(1.,.8,u); o=-q.z; } gl_Position=projectionMatrix*q; }`,
      fragmentShader: `uniform float t,moc,noc; uniform sampler2D uPedzel; varying vec3 w; varying float o; void main(){ float bl=smoothstep(2.,5.,o); if(w.z>2.5){ float d=length(w.xy); if(d>1.) discard; float a=moc*bl*smoothstep(1.,.7,d); gl_FragColor=vec4(mix(vec3(.95,.6,.22),vec3(1.,.9,.6),step(d,.55))*a,a*.8);
#include <colorspace_fragment>
return; } float x=abs(w.y*2.-1.), n=texture2D(uPedzel,vec2(w.x*1.6-t*.13+w.z*.3,w.y*.13+w.z*.37)).g-.5, k=1.-x+n*.9; float a=smoothstep(.12,.3,k)*smoothstep(0.,.1,w.x)*smoothstep(1.,.86,w.x)*moc*bl; if(a<.02) discard;
 float r=smoothstep(.3,.75,k), br=smoothstep(.12,.17,k)*(1.-smoothstep(.2,.32,k)); vec3 c=mix(vec3(.62,.23,.045),vec3(.94,.55,.15),r); c=mix(c,vec3(1.,.83,.45),smoothstep(.78,1.02,k)); c=mix(c,vec3(.26,.08,.03),br*.6); float al=a*(.5+.42*r)*(.72+.28*sin(w.x*30.-t*3.+w.z*2.)); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*al,al*.92);
}`})); m.frustumCulled = false; m.userData.styl = false; m.renderOrder = 13; m.visible = false; m.name = 'zapach'; scena.add(m); this.t = 0; this.moc = 0; this.cz = 0; this.par = null;
  }
   
  klatka(dt, d, a, sw, widac) {
    const D = d?.P, m = this.m; this.moc += ((widac && D ? 1 : 0) - this.moc) * (1 - Math.exp(-dt * 2.2)); m.visible = this.moc > .03 && !!D; if (!m.visible) { this.par = null; return; } this.t += dt; this.u.t.value = this.t; this.u.moc.value = this.moc;
    if ((this.cz -= dt) < 0) { this.cz = .12; this.licz(d, a, sw); } const o = this.par === D ? 1 - Math.exp(-dt * 7) : 1; for (let i = 0; i < PK; i++) this.P[i].lerp(this.C[i], o); this.par = D;
  }
  licz(d, a, sw) { const {W, S} = d.P, s0 = S[d.i], n = W.length; let j = d.i; for (let i = 0; i < PK; i++) { const cel = i * KROK + 1.3; while (j < n - 1 && s0 - S[j] < cel) j++; let x = 0, y = 0, q = 0; for (let k = -2; k <= 2; k++) { const v = W[Math.max(d.i, Math.min(n - 1, j + k))]; x += v[0]; y += v[1]; q++; } x /= q; y /= q; const u = Math.min(1, i / 3.5), nx = a.x + Math.cos(a.kat) * (1.55 + i * .9), ny = a.y + Math.sin(a.kat) * (1.55 + i * .9); x = nx + (x - nx) * u; y = ny + (y - ny) * u; this.C[i].set(x - OX, sw.grunt(x, y, 99) + 1.25 + .25 * Math.sin(i * .9), OY - y); } }
  zniszcz() { this.m.removeFromParent(); this.g.dispose(); this.m.material.dispose(); }
}
