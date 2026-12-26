 
 
 
 
import * as T from '../../lib/three.module.js';
import * as S from '../styl.js';
export const TYP = {poswiata: 0, plomien: 1, odbicie: 2, plamka: 3, krag: 4, zar: 5, dym: 6};
const MAX = 190, CZ = 96, KAPIE = -7;
const VS = `attribute vec3 gdzie; attribute vec4 wym; attribute vec4 kol; uniform float uCzas; uniform vec3 uWiatr; varying vec2 vU; varying vec4 vK; varying float vT, vF; varying vec3 vQ;
void main(){ vT=wym.z; vF=wym.w; vK=kol; vU=position.xy; vQ=vec3(0.); vec3 P=gdzie; vec3 cP=cameraPosition; vec4 q;
 if(vT>1.5&&vT<2.5){
  vec2 k=cP.xz-P.xz; float D=max(length(k),.1), hc=max(cP.y-P.y,.4), a0=hc/max(D-wym.y,1.), s0=wym.y, s1=max(s0+3.,D-hc/(a0+.17+.5*wym.x/D)), s=mix(s0,s1,position.y), w=.04*(D-s)+.3; vec2 d=k/D, b=vec2(-d.y,d.x);
  P.xz+=d*s+b*position.x*w; vQ=vec3(D-s,hc,position.x*w); P=mix(P,cP,.004); q=viewMatrix*vec4(P,1.); }
 else if(vT>3.5&&vT<5.5){ P.xz+=(position.xy-vec2(0.,.5))*wym.x; P=mix(P,cP,.006); vU=position.xy-vec2(0.,.5); q=viewMatrix*vec4(P,1.); }
 else { q=viewMatrix*vec4(P,1.); float od=-q.z; vec2 c=position.xy-vec2(0.,vT>.5&&vT<1.5?0.:.5); if(vT<.5||vT>2.5) vU=c;
  if(vT>.5&&vT<1.5){ float y=position.y; c.x*=1.35; c.x+=y*y*(sin(uCzas*3.9+vF*3.)*.12+uWiatr.x*uWiatr.z*.12); c.y*=1.06+.16*sin(uCzas*7.+vF*5.); }
  if(vT>5.5){ float a=vF; c=mat2(cos(a),sin(a),-sin(a),cos(a))*c; }
  q.xy+=c*wym.xy; if(vT<1.5) q.xyz*=1.-min(.5,(.12+(vT<.5?wym.x*.55:wym.x*.3))/max(od,.5)); }
 gl_Position=projectionMatrix*q; }`;
const FS = `uniform sampler2D uPedzel; uniform float uCzas; varying vec2 vU; varying vec4 vK; varying float vT, vF; varying vec3 vQ;
void main(){ vec4 c;
 if(vT<.5){ float d=length(vU)*2.; if(d>1.) discard; float n=texture2D(uPedzel,vU*.3+vF).g-.5; vec3 e=vK.rgb*(pow(1.-d,1.7)*.62+smoothstep(.42,.0,d+n*.16)*.42)*vK.a; c=vec4(e*e,0.); }
 else if(vT<1.5){ float y=vU.y, n=texture2D(uPedzel,vec2(vU.x*.08+vF*.31,y*.09-uCzas*.22+vF)).b-.5, w=.42*pow(max(1.-y,0.),.8)*(.4+.6*smoothstep(-.03,.26,y)), k=w-abs(vU.x+n*.4*y); if(k<0.) discard;
  vec3 e=mix(vec3(.92,.2,.03),vec3(1.,.5,.07),step(.03,k)); e=mix(e,vec3(1.,.8,.24),step(.09+y*.12,k)); e=mix(e,vec3(1.,.97,.76),step(.18+y*.26,k)); c=vec4(e*vK.a*1.15,vK.a); }
 else if(vT<2.5){ float u=vQ.z/(.04*vQ.x+.3), f=vQ.y/vQ.x*92., g=vU.y; vec4 p1=texture2D(uPedzel,vec2(u*.06+vF,f*.023-uCzas*.02))-.5, p2=texture2D(uPedzel,vec2(u*.05-uCzas*.01,f*.061+vF))-.5;
  float fa=sin(f*1.15+uCzas*1.6+p1.b*7.+u*2.), pas=smoothstep(-.05,.22,fa*.5+p1.g*.7+p2.b*.6+.45*(1.-g)), sr=smoothstep(1.,.25,abs(u)*2.*(.62+.5*g)+p2.g*1.1), k=pas*sr*(1.-g*g)*(1.-.35*g); if(k<.01) discard; vec3 e=mix(vK.rgb,vec3(1.,.84,.45),sr*sr*(1.-g)*.8)*k*vK.a; c=vec4(e*e,min(1.,k*vK.a)*.45); }
 else if(vT<3.5){ float d=length(vU)*2.; if(d>1.) discard; c=vec4(vK.rgb*abs(vK.a),vK.a<0.?0.:vK.a); if(vK.a<0.) c.rgb*=smoothstep(1.,.3,d)*c.rgb; }
 else if(vT<4.5){ float d=length(vU)*2., n=texture2D(uPedzel,vU*.4+vF).g-.5, k=smoothstep(.16,.04,abs(d-.8+n*.12)); if(k<.02) discard; c=vec4(vK.rgb*k*vK.a,k*vK.a*.6); }
 else if(vT<5.5){ float d=length(vU)*2.; if(d>1.) discard; vec2 g=vU*7.+vF, i=floor(g), o=fract(g)-.5; float h=fract(sin(dot(i,vec2(12.98,78.2)))*43758.5), m=texture2D(uPedzel,vU*.5+h).g, bry=smoothstep(.5,.34,max(abs(o.x),abs(o.y))+(m-.5)*.25);
  float v=vK.a, pul=.8+.2*sin(uCzas*(2.+h*3.)+h*20.), g1=clamp(v*1.35-h*.6+(m-.5)*.5,0.,1.)*pul; vec3 e=mix(vec3(.13,.05,.05),vec3(.95,.2,.04),smoothstep(.0,.35,g1)); e=mix(e,vec3(1.,.62,.12),smoothstep(.3,.65,g1)); e=mix(e,vec3(1.,.95,.62),smoothstep(.65,1.,g1)); e=mix(vec3(1.,.36,.05)*(.15+v*.9),e,bry); c=vec4(e,1.)*smoothstep(1.,.9,d); }
 else { float d=length(vU)*2.+(texture2D(uPedzel,vU*.35+vF).g-.5)*.7, k=smoothstep(.9,.45,d)*vK.a; if(k<.01) discard; c=vec4(vK.rgb*k,k); }
 gl_FragColor=c;
 #include <colorspace_fragment>
}`;
export class Swiatla {
  constructor(scena) {
    const g = this.g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.A = ['gdzie', 'wym', 'kol'].map((n, i) => { const a = new T.InstancedBufferAttribute(new Float32Array(MAX * (i ? 4 : 3)), i ? 4 : 3); a.setUsage(T.DynamicDrawUsage); g.setAttribute(n, a); return a; }); g.instanceCount = 0;
    const m = this.m = new T.Mesh(g, new T.ShaderMaterial({name: 'swiatla_opowiesci', uniforms: S.U, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor}));
    m.frustumCulled = false; m.renderOrder = 13; m.userData.styl = false; m.name = 'swiatla_opowiesci'; m.visible = false; scena.add(m); this.n = 0; this.C = new Float32Array(CZ * 12); this.cn = 0; this.kk = new T.Color(); this.pam = new Map(); this.kam = new T.Vector3(); this.prz = new T.Vector3(); this.skala = 1; this.zyje = 0;
  }
  od(kam) { this.n = 0; kam.getWorldPosition(this.kam); kam.getWorldDirection(this.prz); }
   
  widac(x, y, z, r) { const a = x - this.kam.x, b = y - this.kam.y, c = z - this.kam.z; return a * this.prz.x + b * this.prz.y + c * this.prz.z > -r; }
  dodaj(t, x, y, z, w, h, r, g, b, a, f = 0) { const i = this.n; if (i >= MAX) return; this.n++; const [G, W, K] = this.A, j = i * 4, u = i * 3; G.array[u] = x; G.array[u + 1] = y; G.array[u + 2] = z; W.array[j] = w; W.array[j + 1] = h; W.array[j + 2] = t; W.array[j + 3] = f; K.array[j] = r; K.array[j + 1] = g; K.array[j + 2] = b; K.array[j + 3] = a; }
  kolor(hex) { let k = this.pam.get(hex); if (!k) { this.kk.set(hex); this.pam.set(hex, k = [this.kk.r, this.kk.g, this.kk.b]); } return k; }
  czastka(x, y, z, vx, vy, vz, zycie, w, hex, rodzaj = 0) { const C = this.C, i = (this.cn = (this.cn + 1) % CZ) * 12, k = this.kolor(hex); C[i] = x; C[i + 1] = y; C[i + 2] = z; C[i + 3] = vx; C[i + 4] = vy; C[i + 5] = vz; C[i + 6] = C[i + 7] = zycie; C[i + 8] = w; C[i + 9] = rodzaj; C[i + 10] = this.nrKoloru(k); }
  nrKoloru(k) { const L = this.KL ||= []; let n = L.indexOf(k); if (n < 0) n = L.push(k) - 1; return n; }
  ruch(dt) {
    const C = this.C, wi = S.U.uWiatr.value, L = this.KL; this.zyje = 0; if (L) for (let i = 0; i < CZ * 12; i += 12) {
      if (C[i + 6] <= 0) continue; C[i + 6] -= dt; const u = Math.max(0, C[i + 6] / C[i + 7]), t = C[i + 9], k = L[C[i + 10]], w = C[i + 8]; this.zyje++;
      if (t === 0) { C[i + 3] += (wi.x * wi.z * 1.2 - C[i + 3]) * dt; C[i + 5] += (wi.y * wi.z * 1.2 - C[i + 5]) * dt; C[i + 4] += (.5 - C[i + 4]) * dt; } else if (t === 3) { C[i + 3] += wi.x * wi.z * dt * .6; C[i + 5] += wi.y * wi.z * dt * .6; } else C[i + 4] += KAPIE * dt;
      C[i] += C[i + 3] * dt; C[i + 1] += C[i + 4] * dt; C[i + 2] += C[i + 5] * dt; if (!this.widac(C[i], C[i + 1], C[i + 2], -1.1)) continue;  
      if (t === 3) this.dodaj(TYP.dym, C[i], C[i + 1], C[i + 2], w * (2.2 - u * 1.4), w * (2.2 - u * 1.4), k[0], k[1], k[2], Math.min(1, u * 1.6) * Math.min(1, (1 - u) * 6) * .5, i + u * 1.2); else if (t === 0) this.dodaj(TYP.plamka, C[i], C[i + 1], C[i + 2], w * (.4 + u), w * (.4 + u), k[0], k[1], k[2], -Math.min(1, u * 2.4) * 1.3); else this.dodaj(TYP.plamka, C[i], C[i + 1], C[i + 2], w * (t === 1 ? 1.5 : 1), w * (t === 1 ? .7 : 1.3), k[0], k[1], k[2], Math.min(1, u * 4));
    }
  }
  koniec() { const n = this.n; this.g.instanceCount = n; this.m.visible = n > 0; if (n) for (const a of this.A) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } }
  gasCzastki() { this.C.fill(0); }
  zniszcz() { this.m.removeFromParent(); this.g.dispose(); this.m.material.dispose(); }
}
