 
import * as T from '../../lib/three.module.js';
import * as S from '../styl.js';
import {losy, TAU} from './baza.js';

const KON = '\n#include <colorspace_fragment>\n}', SZUM = 'uniform sampler2D uPedzel; uniform float uCzas; uniform vec3 uWiatr;';
const siatka = (inst, atr, m) => { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (const [n, w] of Object.entries(atr)) g.setAttribute(n, new T.InstancedBufferAttribute(new Float32Array(inst.flatMap(q => q[n])), w)); g.instanceCount = inst.length; const q = new T.Mesh(g, m); q.frustumCulled = false; q.userData.styl = false; return q; };

 
export function plomienie(ognie) {
  const l = losy(31), I = []; for (const o of ognie) { const s = o.sk || 1;
    for (let i = 0; i < 9; i++) { const a = l() * TAU, r = i < 3 ? .06 : .16 + l() * .2, w = i < 3; I.push({gdzie: [o.p.x + Math.cos(a) * r * s, o.p.y, o.p.z + Math.sin(a) * r * s, l() * 20], wym: [(w ? .5 : .3 + l() * .16) * s, (w ? .85 + l() * .25 : .4 + l() * .32) * s, 0]}); }
    for (let i = 0; i < 14; i++) I.push({gdzie: [o.p.x + (l() - .5) * .5 * s, o.p.y + .3 * s, o.p.z + (l() - .5) * .5 * s, l() * 20], wym: [.016 * (s + .4), 2.2 * s, 1]}); }
  const m = new T.ShaderMaterial({name: 'plomienie', uniforms: S.U, transparent: true, depthWrite: false, side: T.DoubleSide,
    vertexShader: `attribute vec4 gdzie; attribute vec3 wym; ${SZUM} varying vec2 vU; varying float vF, vI, vZ; void main(){ vF=gdzie.w; vI=wym.z; vU=position.xy; vec3 b=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])), P=gdzie.xyz; vec4 q;
 if(vI>.5){ float f=fract(uCzas*.42+gdzie.w*.137), a=gdzie.w*7.+uCzas*2.; vZ=1.-f; P+=vec3(sin(a+f*5.)*.22*f*2.+uWiatr.x*uWiatr.z*f*.9,f*wym.y,cos(a*1.3+f*4.)*.2*f*2.+uWiatr.y*uWiatr.z*f*.9); q=viewMatrix*vec4(P,1.); q.xy+=(position.xy-vec2(0.,.5))*wym.x*(.5+vZ); }
 else { float y=position.y, d=sin(uCzas*3.7+gdzie.w*3.)*.5+sin(uCzas*7.9+gdzie.w)*.25; vZ=1.; P+=b*position.x*wym.x*1.5+vec3(0.,y*wym.y*(1.12+.16*sin(uCzas*6.+gdzie.w*5.)),0.); P.xz+=y*y*(vec2(d,-d)*.07+uWiatr.xy*uWiatr.z*.16)*wym.y; q=viewMatrix*vec4(P,1.); }
 gl_Position=projectionMatrix*q; }`,
    fragmentShader: `${SZUM} varying vec2 vU; varying float vF, vI, vZ; void main(){
 if(vI>.5){ float d=length(vU-vec2(0.,.5)); if(d>.5*vZ+.12) discard; gl_FragColor=vec4(mix(vec3(1.,.28,.05),vec3(1.,.85,.4),vZ),smoothstep(0.,.25,vZ));
#include <colorspace_fragment>
 return; }
 float n=texture2D(uPedzel,vec2(vU.x*.07+vF*.31,vU.y*.075-uCzas*.2+vF)).b-.5, n2=texture2D(uPedzel,vec2(vU.x*.2+vF*.7,vU.y*.14-uCzas*.34)).g-.5, y=vU.y;
 float w=.43*pow(max(1.-y,0.),.85)*(.45+.55*smoothstep(-.03,.24,y))*(1.+.18*sin(y*9.-uCzas*7.+vF*5.)), x=abs(vU.x+n*.42*y+sin(y*5.-uCzas*4.6+vF*3.)*.07*y), k=(w-x)+n2*.10*(.25+y); if(k<0.) discard;
 vec3 c=mix(vec3(.88,.16,.03),vec3(1.,.44,.06),step(.03,k)); c=mix(c,vec3(1.,.76,.2),step(.09+y*.12,k)); c=mix(c,vec3(1.,.95,.7),step(.18+y*.26,k)); gl_FragColor=vec4(c*1.12,.94);${KON}`});
  const q = siatka(I, {gdzie: 4, wym: 3}, m); q.name = 'plomienie'; q.renderOrder = 12; return q;
}

 
export function kleby(dymy) {
  const l = losy(47), I = []; for (const o of dymy) { const n = o.ile ?? 7; for (let i = 0; i < n; i++) I.push({gdzie: [o.p.x, o.p.y, o.p.z, (i + l() * .5) / n], wym: [o.sk ?? 1, o.wys ?? 5, o.siny ?? .4]}); }
  const m = new T.ShaderMaterial({name: 'dym', uniforms: S.U, transparent: true, depthWrite: false,
    vertexShader: `attribute vec4 gdzie; attribute vec3 wym; ${SZUM} varying vec2 vU; varying float vF, vS, vL; varying vec3 vSw; void main(){ float f=fract(uCzas*.085+gdzie.w); vF=f; vS=wym.z; vL=gdzie.w; vU=position.xy-vec2(0.,.5); vec3 P=gdzie.xyz+vec3(uWiatr.x*uWiatr.z,0.,uWiatr.y*uWiatr.z)*f*f*wym.y*.55+vec3(sin(f*5.+gdzie.w*30.)*.3*f,f*wym.y,cos(f*4.+gdzie.w*20.)*.3*f)*vec3(wym.x,1.,wym.x);
 float a=gdzie.w*40.+f*1.2, r=wym.x*(.75+f*2.9); vec2 c=mat2(cos(a),sin(a),-sin(a),cos(a))*vU*r; vec4 q=viewMatrix*vec4(P,1.); vSw=P; float od=-q.z; vF=f; vL=smoothstep(140.,90.,od)*smoothstep(.6,2.5,od); q.xy+=c; gl_Position=projectionMatrix*q; }`,
    fragmentShader: `${SZUM} uniform vec3 uSwiatlo, uCienG, uMgla; varying vec2 vU; varying float vF, vS, vL; varying vec3 vSw; void main(){ float n=texture2D(uPedzel,vU*.33+vF*.1).g-.5, d=length(vU)*2.+n*.55; float a=smoothstep(.92,.62,d)*smoothstep(0.,.12,vF)*smoothstep(1.,.35,vF)*vL*.5; if(a<.01) discard;
 vec3 b=mix(vec3(.93,.92,.9),vec3(.58,.6,.68),vS); float s=smoothstep(-.18,.22,vU.y+vU.x*.4+n*.4); vec3 c=b*mix(uCienG*1.1,uSwiatlo*.75,s*.75); gl_FragColor=vec4(mix(c,uMgla,.25),a);${KON}`});
  const q = siatka(I, {gdzie: 4, wym: 3}, m); q.name = 'dym'; q.renderOrder = 14; return q;
}
