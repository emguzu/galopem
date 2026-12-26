 
 
 
 
const NIE = /pierzeje|lisc|trawa|kwiat|roslin|zboza|zdziebl|krzew|kita|igl|zielen|cien|zastepcz|plomien|dym|kurz|woda|odbicie|swiatl|blask|zapach|powietrze|kleby|drobinki|kontur|^ziemia|^grunt|dalek|zdala|^dal|baza|ptaki|niebo|chmur|mgl|rabaty_grunt/i, KOM = 3, MAXT = 9000;
export class GeoKamery {
  constructor(T, scena, {OX = 0, OY = 0, wyklucz = null} = {}) {
    Object.assign(this, {T, scena, OX, OY, wyklucz, t: 9, zrobione: new WeakMap(), M: [], cap: 4096, n: 0, tri: new Float32Array(4096 * 9), mid: new Int32Array(4096), stamp: new Int32Array(4096), nr: 0, siatka: new Map(), o: new T.Vector3()});
  }
   
  wpisz(o) {
    const g = o.geometry, p = g.attributes.position, ix = g.index, n = (ix?.count ?? p.count) / 3, E = o.matrixWorld.elements, id = this.M.length, v = new Float64Array(9); this.M.push({o, wid: true, s: 0});
    if (this.n + n > this.cap) { let c = this.cap; while (c < this.n + n) c *= 2; const t = new Float32Array(c * 9); t.set(this.tri.subarray(0, this.n * 9)); const m = new Int32Array(c); m.set(this.mid.subarray(0, this.n)); this.tri = t; this.mid = m; this.stamp = new Int32Array(c); this.cap = c; }
    for (let i = 0; i < n; i++) {
      let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
      for (let k = 0; k < 3; k++) { const j = ix ? ix.getX(i * 3 + k) : i * 3 + k, x = p.getX(j), y = p.getY(j), z = p.getZ(j); v[k * 3] = E[0] * x + E[4] * y + E[8] * z + E[12]; v[k * 3 + 1] = E[1] * x + E[5] * y + E[9] * z + E[13]; v[k * 3 + 2] = E[2] * x + E[6] * y + E[10] * z + E[14]; const wx = v[k * 3], wz = v[k * 3 + 2]; if (wx < x0) x0 = wx; if (wx > x1) x1 = wx; if (wz < z0) z0 = wz; if (wz > z1) z1 = wz; }
      if (x1 - x0 > 60 || z1 - z0 > 60) continue;   const q = this.n++; this.tri.set(v, q * 9); this.mid[q] = id;
      for (let a = Math.floor(x0 / KOM); a <= Math.floor(x1 / KOM); a++) for (let b = Math.floor(z0 / KOM); b <= Math.floor(z1 / KOM); b++) { const k = a * 65536 + b; let L = this.siatka.get(k); if (!L) this.siatka.set(k, L = []); L.push(q); }
    } return id;
  }
  odswiez() {
    this.t = 0; this.scena.updateMatrixWorld();
    this.scena.traverse(o => {
      if (!o.isMesh || !o.geometry || o.isInstancedMesh || o.isSkinnedMesh) return; let z = this.zrobione.get(o);
      if (z === undefined) {
        const m0 = [o.material].flat()[0], g = o.geometry, n = (g.index?.count ?? g.attributes.position?.count ?? 0) / 3; this.zrobione.set(o, -1); if (!n || n > MAXT || !m0 || m0.colorWrite === false) return;
        for (let q = o; q; q = q.parent) if (q.visible === false) { this.zrobione.delete(o); return; }  
        if (NIE.test(o.name + ' ' + (m0.name || '') + ' ' + (o.parent?.name || '') + ' ' + (o.parent?.parent?.name || ''))) return; for (let q = o; q; q = q.parent) if (this.wyklucz?.(q)) return;
        const e = o.matrixWorld.elements; z = this.wpisz(o); this.M[z].s = e[12] + e[13] * 7 + e[14] * 13; this.zrobione.set(o, z);
      }
      if (z >= 0) { const M = this.M[z], e = o.matrixWorld.elements, s = e[12] + e[13] * 7 + e[14] * 13; if (Math.abs(s - M.s) > 1e-3) M.ruch = true; let w = !M.ruch; for (let q = o; q && w; q = q.parent) if (q.visible === false) w = false; M.wid = w; }
    });
  }
  klatka(dt) { if ((this.t += dt) > .5) this.odswiez(); }
   
  prom(x, y, z, dx, dy, dz, L) {
    const ox = x - this.OX, oy = z, oz = this.OY - y, ux = dx, uy = dz, uz = -dy, tri = this.tri, mid = this.mid, st = this.stamp, M = this.M, nr = ++this.nr; let naj = Infinity;
    const krok = KOM * .35, N = Math.ceil(L / krok); let ost = -1;
    for (let i = 0; i <= N; i++) {
      const t = Math.min(L, i * krok), k = Math.floor((ox + ux * t) / KOM) * 65536 + Math.floor((oz + uz * t) / KOM); if (k === ost) continue; ost = k; const C = this.siatka.get(k); if (!C) continue;
      for (const q of C) {
        if (st[q] === nr) continue; st[q] = nr; if (!M[mid[q]].wid) continue; const b = q * 9, ax = tri[b], ay = tri[b + 1], az = tri[b + 2], e1x = tri[b + 3] - ax, e1y = tri[b + 4] - ay, e1z = tri[b + 5] - az, e2x = tri[b + 6] - ax, e2y = tri[b + 7] - ay, e2z = tri[b + 8] - az;
        const px = uy * e2z - uz * e2y, py = uz * e2x - ux * e2z, pz = ux * e2y - uy * e2x, det = e1x * px + e1y * py + e1z * pz; if (det > -1e-9 && det < 1e-9) continue; const id = 1 / det, sx = ox - ax, sy = oy - ay, sz = oz - az, u = (sx * px + sy * py + sz * pz) * id; if (u < 0 || u > 1) continue;
        const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x, v = (ux * qx + uy * qy + uz * qz) * id; if (v < 0 || u + v > 1) continue; const d = (e2x * qx + e2y * qy + e2z * qz) * id; if (d > 0 && d < naj && d <= L) naj = d;
      } if (naj <= t + krok) break;
    } return naj;
  }
}
