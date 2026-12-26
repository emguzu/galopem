 
 
 
import * as T from '../../lib/three.module.js';
import * as S from '../styl.js';
let MAT; const mat = () => MAT ||= new T.ShaderMaterial({name: 'nj_szklo', uniforms: S.U, transparent: true, depthWrite: false, side: T.DoubleSide,
  vertexShader: 'attribute float rodz; varying vec3 vP,vN; varying vec2 vU; varying float vR; void main(){ vU=uv; vR=rodz; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }',
  fragmentShader: `uniform sampler2D uPedzel; uniform vec3 uNGora,uNDol,uSwiatlo,uPolcien,uMgla,uOkna; varying vec3 vP,vN; varying vec2 vU; varying float vR;
void main(){ vec3 d=vP-cameraPosition, V; float od=length(d); V=d/od; float nv=abs(dot(normalize(vN),V)); vec3 c; float a;
 if(vR>.5){ a=1.-pow(.74,1./max(nv,.22)); vec2 g=abs(fract(vec2(vU.x+vU.y,vU.x-vU.y)*9.)-.5); a+=(.12-.2*smoothstep(.0,.16,min(g.x,g.y)))*smoothstep(14.,4.,od); c=mix(vec3(.012,.012,.018),uPolcien*.12,.5); }
 else { vec3 n=texture2D(uPedzel,vec2(vU.x*.09+vU.y*.05,vU.y*.21)).rgb-.5; float f=pow(1.-nv,3.), s=vU.x*.8+vU.y*.62+n.g*.10, q=fract(s*.42), sm=smoothstep(.30,.32,q)*smoothstep(.39,.37,q)+smoothstep(.45,.47,q)*smoothstep(.66,.64,q); sm*=smoothstep(-.22,.02,n.b+n.r*.4);
  float dal=smoothstep(26.,80.,od), noc=clamp(max(uOkna.r,uOkna.g)*1.2,0.,1.); vec3 r=reflect(V,normalize(vN)); c=mix(uNDol,uNGora,clamp(abs(r.y)*1.6,0.,1.))*.8+.05*uSwiatlo; c=mix(c,c+uSwiatlo*.22,sm); a=.13+.62*f+.30*sm*(1.-noc*.7)+.42*dal; c=mix(c,uOkna*1.1,noc*(.25+.6*dal)); a=mix(a,max(a*.7,.16+.7*dal),noc); }
 c=mix(c,uMgla,smoothstep(40.,150.,od)*.45); gl_FragColor=vec4(c,clamp(a,0.,.92));
#include <colorspace_fragment>
}`});
export class Szklo {
  constructor(nazwa) { this.nazwa = nazwa; this.p = []; this.n = []; this.u = []; this.r = []; }
  _q(z, L, rodz) {
    const W = L.map(q => z ? z.punkt(...q) : new T.Vector3(q[0], q[2], -q[1])), a = W[1].clone().sub(W[0]), b = W[3].clone().sub(W[0]), n = a.clone().cross(b).normalize(), lu = a.length(), lv = b.length(), U = [[0, 0], [lu, 0], [lu, lv], [0, lv]], o = this.nr = (this.nr || 0) + 1;
    for (const i of [0, 1, 2, 0, 2, 3]) { this.p.push(W[i].x, W[i].y, W[i].z); this.n.push(n.x, n.y, n.z); this.u.push(U[i][0] + (rodz ? 0 : o * 1.7), U[i][1]); this.r.push(rodz); } return this;
  }
  szyba(z, a, b, c, d) { return this._q(z, [a, b, c, d], 0); }
  siatka(z, a, b, c, d) { return this._q(z, [a, b, c, d], 1); }
  mesh(zasieg = 200) { const g = new T.BufferGeometry(); for (const [n, w, k] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.u, 2], ['rodz', this.r, 1]]) g.setAttribute(n, new T.Float32BufferAttribute(w, k)); g.computeBoundingSphere(); const m = new T.Mesh(g, mat()); m.name = this.nazwa; m.userData.styl = false; m.renderOrder = 3; m.zasieg = zasieg; return m; }
}
