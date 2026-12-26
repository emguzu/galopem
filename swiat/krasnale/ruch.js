 
import * as T from '../../lib/three.module.js';
const {sin, cos, abs, exp, min, max, PI} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v;
export const dogon = (a, b, k, dt) => a + (b - a) * (1 - exp(-k * dt));
const ZERO = {tp: 0, tr: 0, gp: 0, lz: .05, lx: .08, pz: .05, px: -.08, nl: 0, np: 0, hop: 0, cw: 0, bz: 0};
 
export function celPozy(p, t, f = 0, lean = 0) {
  const o = {...ZERO}, o2 = (a) => Object.assign(o, a);
  switch (p) {
    case 'wyglada': o2({tr: lean * .3, tp: -.05 + .02 * sin(t * 2.1), lz: .5, pz: .55, lx: .1, px: -.1, cw: .12 * sin(t * 2.6), gp: -.04}); break;
    case 'bieg': { const s = sin(f); o2({tp: -.24, nl: s * 1.05, np: -s * 1.05, lz: -s * .9 + .25, pz: s * .9 + .25, lx: .2, px: -.2, hop: abs(s) * .022, cw: .35 * sin(f * 2 + 1), bz: .1}); break; }
    case 'zmeczony': o2({tp: -.62, gp: -.2, lz: .42, pz: .42, lx: .15, px: -.15, nl: .12, np: .12, cw: .08 * sin(t * 5), hop: -.01}); break;
    case 'prosi': o2({tp: -.08, lz: 1.15, pz: 1.15, lx: -.32, px: .32, np: .95 + .08 * sin(t * 6), hop: abs(sin(t * 5.5)) * .045, cw: .3 * sin(t * 5.5), gp: .08}); break;
    case 'wskazuje': o2({tp: -.05, lz: -.1, lx: .55, pz: 1.45, px: -.05, np: .15 * sin(t * 4), cw: .2 * sin(t * 3), hop: abs(sin(t * 4)) * .012}); break;
    case 'lapie': o2({tp: .12, lz: 2.8, pz: 2.8, lx: .35, px: -.35, nl: .3, np: -.3, hop: .08 * sin(min(1, t * 2.4) * PI), cw: .5}); break;
    case 'zaskoczony': o2({tp: .12, lz: .95, pz: .95, lx: .85, px: -.85, nl: .25, np: -.25, hop: .13 * max(0, 1 - t * 3.2), cw: .6 * sin(t * 14) * exp(-t * 2)}); break;
    case 'macha': o2({tp: -.03, pz: 2.4 + .45 * sin(t * 9), px: -.5, lz: .1, cw: .25 * sin(t * 4)}); break;
    default: o2({tp: .01 * sin(t * 2.3), cw: .08 * sin(t * 1.7), lz: .06 + .02 * sin(t * 2), pz: .06 - .02 * sin(t * 2)});
  }
  return o;
}
 
export function nalozPoze(K, cur, cel, dt, szybko = 14) { for (const k in cel) cur[k] = dogon(cur[k] ?? cel[k], cel[k], szybko, dt); K.tulow.rotation.z = cur.tp; K.tulow.rotation.x = cur.tr; K.glowa.rotation.z = cur.gp; K.rL.rotation.z = cur.lz; K.rL.rotation.x = cur.lx; K.rP.rotation.z = cur.pz; K.rP.rotation.x = cur.px; K.nL.rotation.z = cur.nl; K.nP.rotation.z = cur.np; K.czapka2.rotation.z = cur.cw; K.czapka2.rotation.x = cur.cw * .45; K.czapka.rotation.z = cur.cw * .3; K.korzen.position.y = cur.hop; K.broda.rotation.z = cur.bz + sin(performance.now() * .003) * .035; }

 
export function stworzIskry(scena, N = 80) {
  const poz = new Float32Array(N * 3), kol = new Float32Array(N * 3), v = new Float32Array(N * 3), zy = new Float32Array(N), baza = new Float32Array(N * 3), g = new T.BufferGeometry(), c = document.createElement('canvas'); c.width = c.height = 32;
  const x = c.getContext('2d'), q = x.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(.35, '#fffbe8'); q.addColorStop(1, '#fff0'); x.fillStyle = q; x.fillRect(0, 0, 32, 32);
  g.setAttribute('position', new T.BufferAttribute(poz, 3)); g.setAttribute('color', new T.BufferAttribute(kol, 3)); const tex = new T.CanvasTexture(c), mat = new T.PointsMaterial({size: .075, map: tex, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, sizeAttenuation: true, fog: false});
  const P = new T.Points(g, mat); P.frustumCulled = false; P.visible = false; P.renderOrder = 5; P.name = 'krasnale_iskry'; scena.add(P); let n = 0, zyje = 0; const KOL = [[1, .86, .42], [1, .96, .78], [.62, 1, .8], [1, .7, .35]];
  return {pts: P, get zyje() { return zyje; },
     
    burst(X, Y, Z, ile = 24, {v: sz = 1.5, w = 1, zycie = 1.1} = {}) { for (let i = 0; i < ile; i++) { const j = n++ % N, a = Math.random() * PI * 2, e = Math.random() * 1.2 - .1, s = sz * (.35 + Math.random() * .65); poz[j * 3] = X; poz[j * 3 + 1] = Y; poz[j * 3 + 2] = Z; v[j * 3] = cos(a) * s * (1 - e * .4); v[j * 3 + 1] = (.5 + e) * s * (w || 1) + .4; v[j * 3 + 2] = sin(a) * s * (1 - e * .4); zy[j] = zycie * (.6 + Math.random() * .6); const k = KOL[i % 4]; baza[j * 3] = k[0]; baza[j * 3 + 1] = k[1]; baza[j * 3 + 2] = k[2]; } P.visible = true; },
    krok(dt) { if (!P.visible) return; let zz = 0; for (let i = 0; i < N; i++) { if (zy[i] <= 0) { kol[i * 3] = kol[i * 3 + 1] = kol[i * 3 + 2] = 0; continue; } zy[i] -= dt; zz++; v[i * 3 + 1] -= 2.6 * dt; v[i * 3] *= 1 - 1.4 * dt; v[i * 3 + 2] *= 1 - 1.4 * dt; poz[i * 3] += v[i * 3] * dt; poz[i * 3 + 1] += v[i * 3 + 1] * dt; poz[i * 3 + 2] += v[i * 3 + 2] * dt; const a = kl(zy[i] * 1.8, 0, 1); kol[i * 3] = baza[i * 3] * a; kol[i * 3 + 1] = baza[i * 3 + 1] * a; kol[i * 3 + 2] = baza[i * 3 + 2] * a; } zyje = zz; g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; if (!zz) P.visible = false; },
    zniszcz() { P.removeFromParent(); g.dispose(); mat.dispose(); tex.dispose(); }};
}
