 
import * as T from '../../lib/three.module.js';
const {PI, random: los, cos, sin} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v;
export function stworzCzastki(scena, N = 64) {
  const poz = new Float32Array(N * 3), kol = new Float32Array(N * 3), v = new Float32Array(N * 3), zy = new Float32Array(N), baza = new Float32Array(N * 3), g = new T.BufferGeometry(), c = document.createElement('canvas'); c.width = c.height = 32;
  const x = c.getContext('2d'), q = x.createRadialGradient(16, 16, 0, 16, 16, 15); q.addColorStop(0, '#fff'); q.addColorStop(.7, '#fff'); q.addColorStop(1, '#fff0'); x.fillStyle = q; x.fillRect(0, 0, 32, 32);
  g.setAttribute('position', new T.BufferAttribute(poz, 3)); g.setAttribute('color', new T.BufferAttribute(kol, 3)); const tex = new T.CanvasTexture(c), mat = new T.PointsMaterial({size: .17, map: tex, vertexColors: true, transparent: true, depthWrite: false, sizeAttenuation: true, fog: false});
  const P = new T.Points(g, mat); P.frustumCulled = false; P.visible = false; P.renderOrder = 5; P.name = 'siwobrody_czastki'; scena.add(P); let n = 0, zyje = 0; const ZIEMIA = [[.42, .29, .18], [.36, .24, .15], [.5, .36, .22]], ZLOTO = [[1, .86, .3], [1, .95, .6], [1, .7, .2]];
  return {pts: P, get zyje() { return zyje; },
    burst(X, Y, Z, ile = 14, {v: sz = 2, w = 1, zycie = 1, k = 'ziemia', r = .15} = {}) { const KK = k === 'ziemia' ? ZIEMIA : ZLOTO; for (let i = 0; i < ile; i++) { const j = n++ % N, a = los() * PI * 2, e = los(), s = sz * (.35 + los() * .65); poz[j * 3] = X + (los() - .5) * r; poz[j * 3 + 1] = Y; poz[j * 3 + 2] = Z + (los() - .5) * r; v[j * 3] = cos(a) * s * .6; v[j * 3 + 1] = (1 + e) * s * w; v[j * 3 + 2] = sin(a) * s * .6; zy[j] = zycie * (.6 + los() * .6); const q2 = KK[i % 3]; baza[j * 3] = q2[0]; baza[j * 3 + 1] = q2[1]; baza[j * 3 + 2] = q2[2]; } P.visible = true; },
    krok(dt) { if (!P.visible) return; let zz = 0; for (let i = 0; i < N; i++) { if (zy[i] <= 0) { kol[i * 3] = kol[i * 3 + 1] = kol[i * 3 + 2] = 0; continue; } zy[i] -= dt; zz++; v[i * 3 + 1] -= 6.5 * dt; poz[i * 3] += v[i * 3] * dt; poz[i * 3 + 1] += v[i * 3 + 1] * dt; poz[i * 3 + 2] += v[i * 3 + 2] * dt; const a = kl(zy[i] * 2.5, 0, 1); kol[i * 3] = baza[i * 3] * a; kol[i * 3 + 1] = baza[i * 3 + 1] * a; kol[i * 3 + 2] = baza[i * 3 + 2] * a; } zyje = zz; g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; if (!zz) P.visible = false; },
    zniszcz() { P.removeFromParent(); g.dispose(); mat.dispose(); tex.dispose(); }};
}
