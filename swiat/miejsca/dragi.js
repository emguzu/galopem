 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {materialy} from './baza.js';
import {Kreska} from './bajka.js';

const G = -9.81, v = new T.Vector3(), n = new T.Vector3(), q = new T.Quaternion(), os = new T.Vector3(), r1 = new T.Vector3();
export class Dragi {
  constructor(H) { this.H = H; this.z = new Kreska('dragi', {ziarno: 4}); this.L = []; this.wRuchu = new Set(); }
   
  dodaj(x, y, z, kat, poch, r, dl, rysuj) { const b = this.z.K.baza, a = b.p.length / 3; this.z.w(OX, OY, 0, 0, () => rysuj(this.z)); const p0 = new T.Vector3(x - OX, z, OY - y), q0 = new T.Quaternion().setFromEuler(new T.Euler(0, kat * Math.PI / 180, poch * Math.PI / 180, 'YZX')); this.L.push({a, b: b.p.length / 3, p0, q0, p: p0.clone(), q: q0.clone(), v: new T.Vector3(), w: new T.Vector3(), r, dl, spadl: false, t: 0}); return this.L.length - 1; }
  siatka() {
    const b = this.z.K.baza, g = new T.BufferGeometry(); this.P = Float32Array.from(b.p); this.N = Float32Array.from(b.n); for (const [k, a, w] of [['position', b.p, 3], ['normal', b.n, 3], ['uv', b.u, 2], ['color', b.c, 3]]) g.setAttribute(k, new T.Float32BufferAttribute(a, w)); g.setIndex(b.i); g.attributes.position.setUsage(T.DynamicDrawUsage); g.attributes.normal.setUsage(T.DynamicDrawUsage);
    this.m = new T.Mesh(g, materialy().bryla); this.m.name = 'dragi'; this.m.castShadow = this.m.receiveShadow = true; this.m.userData.styl = false; for (const d of this.L) this.zapisz(d); g.computeBoundingSphere(); g.boundingSphere.radius += 8; return this.m;
  }
  zapisz(d) { const p = this.m.geometry.attributes.position, k = this.m.geometry.attributes.normal; for (let i = d.a; i < d.b; i++) { v.fromArray(this.P, i * 3).applyQuaternion(d.q).add(d.p); p.setXYZ(i, v.x, v.y, v.z); n.fromArray(this.N, i * 3).applyQuaternion(d.q); k.setXYZ(i, n.x, n.y, n.z); } p.needsUpdate = k.needsUpdate = true; }
  strac(i, pr = {x: 0, y: 1, z: 0}, gdzie = 0) { const d = this.L[i]; if (!d || d.spadl) return false; d.spadl = true; d.t = 0; d.v.set(pr.x * .45, Math.max(.6, (pr.y || 0) * .4 + .9), pr.z * .45); os.set(1, 0, 0).applyQuaternion(d.q0); d.w.set((Math.random() - .5) * 2, 0, 0).applyQuaternion(d.q0).addScaledVector(os, 4 + Math.random() * 3); d.w.y += -gdzie * 2.4 + (Math.random() - .5) * .8; v.set(0, 0, 1).applyQuaternion(d.q0); d.w.addScaledVector(v, gdzie * 1.8 + (Math.random() - .5)); this.wRuchu.add(d); return true; }
  odstaw(ids) { for (const d of ids ? ids.map(i => this.L[i]) : this.L) { d.p.copy(d.p0); d.q.copy(d.q0); d.v.set(0, 0, 0); d.w.set(0, 0, 0); d.spadl = false; this.wRuchu.delete(d); this.zapisz(d); } }
  aktualizuj(dt) {
    if (!this.wRuchu.size) return; const kr = Math.max(1, Math.ceil(Math.min(dt, .1) / .012)), h = Math.min(dt, .1) / kr;
    for (const d of this.wRuchu) {
      for (let k = 0; k < kr; k++) {
        d.t += h; d.v.y += G * h; d.p.addScaledVector(d.v, h); const w = d.w.length(); if (w > 1e-4) d.q.premultiply(q.setFromAxisAngle(os.copy(d.w).divideScalar(w), w * h)).normalize(); let dol = 0;
        for (const s of [-1, 1]) { r1.set(s * d.dl / 2, 0, 0).applyQuaternion(d.q); const x = d.p.x + r1.x, z = d.p.z + r1.z, gr = this.H(x + OX, OY - z) + d.r, za = gr - (d.p.y + r1.y); if (za > 0) { dol++; d.p.y += za * .55; v.crossVectors(d.w, r1).add(d.v); if (v.y < 0) { const J = -v.y * (Math.abs(v.y) > .7 ? 1.32 : 1) * .5; d.v.y += J; n.set(0, J, 0); os.crossVectors(r1, n).multiplyScalar(6 / (d.dl * d.dl)); d.w.add(os); } const t = Math.exp(-3.4 * h); d.v.x *= t; d.v.z *= t; d.w.multiplyScalar(Math.exp(-2.6 * h)); } }
        if (dol === 2) d.w.multiplyScalar(Math.exp(-3 * h));
      }
      if ((d.t > .8 && d.v.lengthSq() < .02 && d.w.lengthSq() < .06) || d.t > 6) this.wRuchu.delete(d); this.zapisz(d);
    }
  }
}
