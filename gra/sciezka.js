 
import * as T from '../lib/three.module.js';
import {OX, OY} from '../swiat/kit.js';
const {cos, sin, max, min} = Math;
const MAT = new T.MeshBasicMaterial({vertexColors: true, transparent: true, opacity: .95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4});  
export class Sciezka {
  static wzor() { return new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(9, 3)).setAttribute('color', new T.Float32BufferAttribute(9, 3)), MAT); }
  constructor(scena, sw) { this.scena = scena; this.sw = sw; this.m = null; this.id = null; }
  pokaz(tr) {
    if (this.id === tr?.id) return; this.id = tr?.id || null; if (this.m) { this.m.removeFromParent(); this.m.geometry.dispose(); this.m = null; } if (!tr?.splajn) return;
    const sp = tr.splajn, P = [], I = [], K = [], KROK = 2.2, n = Math.floor(sp.dl / KROK), z = (x, y) => this.sw.grunt(x, y) + .07;
    const wst = (Q, k) => { const o = P.length / 3; for (const [x, y] of Q) { P.push(x - OX, z(x, y), OY - y); K.push(...k); } for (let i = 1; i < Q.length - 1; i++) I.push(o, o + i, o + i + 1, o, o + i + 1, o + i); };
    for (let i = 0; i < n; i++) { const q = sp.w(i * KROK), c = cos(q.kat), s = sin(q.kat), p = (u, v) => [q.x + c * u - s * v, q.y + s * u + c * v], k = i % 2 ? [1, .74, .12] : [1, .93, .6];
      for (const b of [1, -1]) wst([p(1.1, 0), p(.45, 0), p(-.6, 1.05 * b), p(.05, 1.05 * b)], k);  
      for (const b of [1.5, -1.5]) wst([p(-.8, b - .07), p(-.8, b + .07), p(.8, b + .07), p(.8, b - .07)], [1, .97, .88]); }  
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeBoundingSphere();
    this.m = new T.Mesh(g, MAT); this.m.renderOrder = 2; this.m.name = 'sciezka_na_ziemi'; this.scena.add(this.m);
  }
}
