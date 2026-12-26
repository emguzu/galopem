 
 
import * as T from '../../lib/three.module.js';
const {sin, hypot, PI} = Math, ZASIEG = 170; let PX = 1;
function gwiazda() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.translate(32, 32); g.lineJoin = 'round';
  const p = (r, q) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4 - PI / 2, d = i % 2 ? q : r; g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.closePath(); };
  g.fillStyle = 'rgba(255,230,120,.28)'; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill(); p(28, 7); g.fillStyle = '#ffd21f'; g.strokeStyle = '#2b2036'; g.lineWidth = 4.5; g.stroke(); g.fill(); p(15, 5); g.fillStyle = '#fff6b8'; g.fill();
  return new T.CanvasTexture(c);
}
export function stworzGwiazdki(scena, N = 10, {przezLiscie = false} = {}) {
  const poz = new Float32Array(N * 3).fill(-500), kol = new Float32Array(N * 3).fill(0), g = new T.BufferGeometry(), tex = gwiazda(), baza = new Float32Array(N * 3), wl = new Array(N).fill(null);
  g.setAttribute('position', new T.BufferAttribute(poz, 3)); g.setAttribute('color', new T.BufferAttribute(kol, 3));
  const mat = new T.PointsMaterial({size: 34, map: tex, vertexColors: true, transparent: true, depthWrite: false, depthTest: !przezLiscie, sizeAttenuation: false, fog: false}), P = new T.Points(g, mat); P.frustumCulled = false; P.visible = false; P.renderOrder = 6; P.name = 'siwobrody_gwiazdki'; scena.add(P); let t = 0, n = 0, ost = 99;
  return {pts: P, mat, ustawPx(r) { PX = Math.min(2.5, r.getPixelRatio?.() || 1); mat.size = PX * 42; },
     
    async rozgrzej(r, kam, scena) { const v = P.visible, i0 = n; PX = Math.min(2.5, r.getPixelRatio?.() || 1); mat.size = PX * 42; const tmp = n === 0; if (tmp) { poz.set([kam.position.x, kam.position.y, kam.position.z - 3], 0); kol.set([1, 1, 1], 0); } try { P.visible = true; P.geometry.setDrawRange(0, Math.max(1, n)); if (r.compileAsync) await r.compileAsync(scena, kam); } finally { P.visible = v; P.geometry.setDrawRange(0, Infinity); if (tmp) kol.set([0, 0, 0], 0); } },
     
    dodaj(x, y, z, {rozmiar = 1, ile = 2} = {}) { const q = {i: [], widac: true,   przesun(p) { q.i.forEach((i, k) => { const s = wl[i]; if (!s) return; s.x = p ? p[0] : 0; s.z = p ? p[2] : 0; s.y = p ? p[1] + .25 + k * .55 : -500; poz.set([s.x, s.y, s.z], i * 3); }); if (!p !== !q.jest) ost = 99; q.jest = !!p; g.attributes.position.needsUpdate = true; }, wyl() { q.widac = false; for (const i of q.i) { wl[i] = null; kol[i * 3] = kol[i * 3 + 1] = kol[i * 3 + 2] = 0; } g.attributes.color.needsUpdate = true; }}; for (let k = 0; k < ile && n < N; k++) { const i = n++; q.i.push(i); const a = k * 2.4 + 1; wl[i] = {x: x + Math.cos(a) * .55 * (k ? 1 : 0), y: y + .25 + k * .55, z: z + Math.sin(a) * .55 * (k ? 1 : 0), f: k * 1.7, r: rozmiar}; poz.set([wl[i].x, wl[i].y, wl[i].z], i * 3); baza[i * 3] = baza[i * 3 + 1] = baza[i * 3 + 2] = 1; } g.attributes.position.needsUpdate = true; return q; },
     
    krok(dt, px, pz) {
      if (!n) { P.visible = false; return false; } if ((ost += dt) < .25 && P.visible) return true; ost = 0; let blisko = false, zyje = false;
      for (let i = 0; i < n; i++) { const s = wl[i]; if (!s) continue; zyje = true; if (hypot(s.x - px, s.z - pz) < ZASIEG) blisko = true; }
      P.visible = zyje && blisko; return P.visible;
    },
     
    mig(dt) { if (!P.visible) return; t += dt; for (let i = 0; i < n; i++) { const s = wl[i]; if (!s) continue; const a = .82 + .18 * sin(t * 3.1 + s.f * 2), b = .5 * sin(t * 1.7 + s.f); kol[i * 3] = kol[i * 3 + 1] = kol[i * 3 + 2] = a; poz[i * 3 + 1] = s.y + b * .12; } g.attributes.color.needsUpdate = g.attributes.position.needsUpdate = true; mat.size = PX * (42 + 6 * sin(t * 2.3)); },
    zniszcz() { P.removeFromParent(); g.dispose(); mat.dispose(); tex.dispose(); }};
}
