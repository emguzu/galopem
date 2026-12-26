 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
import './w_node.js';
import {atlas, UV} from '../rosliny/atlas.js';
import {losy, kolor, TAU, PI, sin, cos, mix, gl} from '../miejsca/baza.js';
let MAT; const mat = () => { if (MAT) return MAT; const m = MAT = S.malowany({name: 'nj_liscie', map: atlas(), alphaTest: .42, vertexColors: true, side: T.DoubleSide, rim: .22, przeswit: .75, wind: {sila: .42, od: 0, do: 1}}), b = m.onBeforeCompile; m.onBeforeCompile = s => { b(s);
  s.vertexShader = s.vertexShader.replace('#include <common>', 'attribute float falowanie;\n#include <common>').replace('smoothstep(WIATR_OD,WIATR_DO,position.y)', 'falowanie');  
  s.fragmentShader = s.fragmentShader.replace('vec2 uv=vMapUv+vec2(b.g,b.r)*.012; vec4 tx=mix(texture2D(map,uv),texture2D(map,uv,4.5),clamp(smoothstep(-.12,.3,b.b)*.85+.1,0.,1.)*uDetal);', 'vec4 tx=texture2D(map,vMapUv);').replace('diffuseColor*=tx;', 'diffuseColor.a*=tx.a; diffuseColor.rgb=mix(vec3(.2+1.12*tx.r),vec3(1.9,.78,1.25)*(.12+.96*tx.r),tx.g);'); }; m.customProgramCacheKey = () => 'nj-liscie'; return m; };
export class Liscie {
  constructor(nazwa, ziarno = 5) { this.nazwa = nazwa; this.l = losy(ziarno); this.p = []; this.n = []; this.u = []; this.c = []; this.f = []; this.i = []; }
  los(a = 0, b = 1) { return a + (b - a) * this.l(); }
   
  karta(rys, s, a, b, {c = '#7aa050', cd = .6, cg = 1.05, fal = [0, 1], sr, n = 1, gnie, lustro = this.l() < .5} = {}) {
    const [u0, v0, u1, v1] = UV[rys], k = kolor(c), o = this.p.length / 3, nz = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    for (let j = 0; j <= n; j++) for (const e of [-1, 1]) { const t = j / n, w = t * 2 - 1, g = gnie ? t * t : 0, q = [0, 1, 2].map(i => s[i] + a[i] * e + b[i] * w + (gnie ? gnie[i] * g : 0)); let m = sr ? [q[0] - sr[0], q[1] - sr[1], (q[2] - sr[2]) * .9 + sr[3] * .3] : [nz[0] * .2 + a[0] * e * .5, nz[1] * .2 + a[1] * e * .5, .8]; const d = Math.hypot(...m) || 1; m = m.map(v => v / d);
      this.p.push(q[0] - OX, q[2], OY - q[1]); this.n.push(m[0], m[2], -m[1]); this.u.push((e < 0) !== lustro ? u0 : u1, mix(v0, v1, t)); const y = mix(cd, cg, t); this.c.push(k[0] * y, k[1] * y, k[2] * y); this.f.push(mix(fal[0], fal[1], t * t)); }
    for (let j = 0; j < n; j++) { const q = o + j * 2; this.i.push(q, q + 1, q + 3, q, q + 3, q + 2); } return this;
  }
   
  krzyz(rys, x, y, z, w, h, n, o = {}) { const f = this.los(0, PI); for (let i = 0; i < n; i++) { const a = f + i / n * PI, p = this.los(-.2, .2), g = this.los(.05, .22) * h, q = this.los(0, TAU); this.karta(rys, [x, y, z + h / 2], [cos(a) * w / 2, sin(a) * w / 2, 0], [-sin(a) * p, cos(a) * p, h / 2], {n: 2, fal: [0, .55], gnie: [cos(q) * g, sin(q) * g, -g * .3], ...o}); } return this; }
   
  kula(rys, x, y, z, r, n, {c, sr, plasko = 0, fal = .5} = {}) { const h = gl((z - sr[2]) / sr[3] * .5 + .6); for (let i = 0; i < n; i++) { const t = this.los(0, TAU), u = [cos(t), sin(t), this.los(-.25, .25)], v = plasko ? [-sin(t) * .8, cos(t) * .8, this.los(.35, .7)] : [-sin(t) * this.los(-.5, .5), cos(t) * this.los(-.5, .5), 1]; const s = r * this.los(.85, 1.15); this.karta(rys, [x + this.los(-.2, .2) * r, y + this.los(-.2, .2) * r, z + this.los(-.15, .15) * r], u.map(q => q * s), v.map(q => q * s * (plasko ? .85 : 1)), {c: Array.isArray(c) ? c[this.l() * c.length | 0] : c, cd: mix(.55, .85, h), cg: mix(.8, 1.15, h), sr, fal: [fal * .7, fal]}); } return this; }
  mesh(zasieg = 190) { const g = new T.BufferGeometry(); for (const [n, w, k] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.u, 2], ['color', this.c, 3], ['falowanie', this.f, 1]]) g.setAttribute(n, new T.Float32BufferAttribute(w, k)); g.setIndex(this.i); g.computeBoundingSphere(); g.boundingSphere.radius += .6; const m = new T.Mesh(g, document.body ? mat() : undefined); m.name = this.nazwa; m.userData.styl = false; m.receiveShadow = true; m.castShadow = false; m.zasieg = zasieg; return m; }
}
