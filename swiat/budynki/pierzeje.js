 
 
 
 
import * as T from '../../lib/three.module.js';
import {mergeGeometries} from '../../lib/BufferGeometryUtils.js';
import {Budynek, obrysOtworu} from '../kit.js';
import {zLod, polaczLod, dom2, sciana, polac as pol} from './lod.js';

export const B45 = {x: 190.6, y: 165.0, kat: 41.5, L: 66.7, S: 12.9, z: .3}, B1 = {x: 254.0, y: 214.0, kat: 32, L: 38, S: 13.6, z: .5}, B2 = {x: 237.6, y: 282.8, kat: -45, L: 41.5, S: 15.2, z: .45}, B3 = {x: 168.2, y: 212.2, kat: 44, L: 46.8, S: 9.7, z: .2};
 
export const PRZEJAZD1 = (() => { const a = B1.kat * Math.PI / 180, p = (u, v) => [B1.x + u * Math.cos(a) - v * Math.sin(a), B1.y + u * Math.sin(a) + v * Math.cos(a)]; return {od: p(-3, 11.2), do: p(B1.L + 3, 11.2), szer: 3.4, wys: 3.9, obrys: [p(0, 9.35), p(B1.L, 9.35), p(B1.L, 13.1), p(0, 13.1)]}; })();
 
export const PAS_HORTENSJI = {bud: B45, sciana: 'B', od: .2, szer: 1.4, odcinki: [[.6, 29.1], [31.0, 64.5]]};
 
export function korektaTerenu(x, y) {
  const a = B1.kat * Math.PI / 180, dx = x - B1.x, dy = y - B1.y, u = dx * Math.cos(a) + dy * Math.sin(a), v = -dx * Math.sin(a) + dy * Math.cos(a);
  const g = (a, b, t) => { t = Math.max(0, Math.min(1, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
  return -2.0 * g(9.5, 2.5, v) * g(-34, -14, v) * g(-16, -4, u) * g(72, 52, u);
}

 
let ziarno = 5; const los = () => (ziarno = Math.imul(ziarno, 48271) % 2147483647, (ziarno & 0x7fffffff) / 2147483647);
const rgb = (c, k = 1) => `rgb(${c.map(v => Math.round(Math.max(0, Math.min(255, v * k)))).join()})`;
function tekstura(w, h, sw, sh, rys) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; rys(c.getContext('2d', {willReadFrequently: true}), w, h);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.repeat.set(1 / sw, 1 / sh); return t;
}
const M = {}, lam = (map, kolor = '#ffffff', moc = 1) => { const m = new T.MeshLambertMaterial({map, side: T.DoubleSide}); m.color.set(kolor).multiplyScalar(moc); return m; };
function plamy(g, w, h, n, r0, r1, kol, al) {
  for (let i = 0; i < n; i++) {
    const x = los() * w, y = los() * h, r = r0 + los() * (r1 - r0), q = r * (.5 + los() * .6), o = los() * 3; g.fillStyle = kol[los() * kol.length | 0]; g.globalAlpha = al * (.4 + los() * .6);
    for (const a of [-w, 0, w]) for (const b of [-h, 0, h]) { if (x + a + r < 0 || x + a - r > w || y + b + r < 0 || y + b - r > h) continue; g.beginPath(); g.ellipse(x + a, y + b, r, q, o, 0, 7); g.fill(); }
  } g.globalAlpha = 1;
}
function watek(g, w, h, kol, fuga, rozrzut, n = 24, il0 = 12) {  
  const bh = h / n, B = w / il0; g.fillStyle = rgb(fuga); g.fillRect(0, 0, w, h);
  for (let j = 0; j < n; j++) {
    const gl = j % 2, bw = gl ? B / 2 : B, d = gl ? B / 4 : (j % 4 ? B / 2 : 0), il = Math.round(w / bw), W = Array.from({length: il}, () => [kol[los() * kol.length | 0], 1 + (los() - .5) * rozrzut]);
    for (let i = -1; i <= il; i++) { const [c, k] = W[(i + il) % il], x = i * bw + d; g.fillStyle = rgb(c, k); g.fillRect(x + 1.5, j * bh + 1.5, bw - 3, bh - 3); g.fillStyle = rgb(c, k * .84); g.fillRect(x + 1.5, j * bh + bh - 4, bw - 3, 2.5); }
  }
}
 
function rozsyp(g, w, h, n, il0, kol, szansa, al = .9) {
  const bh = h / n, b = w / il0 / 2;
  for (let j = 0; j < n; j++) { const z = (n - 1 - j) * .077; for (let i = 0; i < il0 * 2; i++) { const f = .5 + .3 * Math.sin(i / il0 * 9.42 + j * .21) + .3 * Math.sin(i / il0 * 21.99 - j * .33 + 2); if (los() < szansa(z) * f * 1.6) { g.globalAlpha = al * (.55 + los() * .45); g.fillStyle = rgb(kol[los() * kol.length | 0], .93 + los() * .14); g.fillRect(i * b + 1, j * bh + 1, b - 1.5, bh - 2); } } } g.globalAlpha = 1;
}
function materialy() {
  if (M.cegla) return; const CEG = [[204, 136, 100], [198, 129, 94], [210, 144, 106], [190, 121, 90], [202, 132, 94], [182, 114, 88], [212, 149, 112]];
  const mur = tekstura(1024, 608, 3.12, 1.848, (g, w, h) => { watek(g, w, h, CEG, [196, 172, 150], .08); plamy(g, w, h, 22, 60, 150, ['#8a5440', '#ecc09c'], .05); });
  M.cegla = lam(mur, '#fff0ea'); M.ciemna = lam(mur, '#efe2de', 1.04); M.nowa = lam(mur, '#f6ecec', 1.2); M.slepa = lam(mur, '#fff2e6', 1.42); M.stara = lam(mur, '#ffdcd0', 1.05); M.stara1 = lam(mur, '#ffe6da', 1.1); M.blada = lam(mur, '#e4e4ec', 1.12); M.rolka = lam(null, '#8e5344'); M.rolkaC = lam(null, '#7e4c40');
  const WAP = [[232, 224, 206], [226, 217, 197], [237, 230, 214], [221, 210, 188]], RUDE = [[178, 104, 78], [168, 94, 72], [188, 118, 90]], g01 = (a, b, t) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  M.biel = lam(tekstura(1536, 912, 6.24, 3.696, (g, w, h) => {  
    watek(g, w, h, WAP, [196, 184, 162], .05, 48, 24); plamy(g, w, h, 40, 30, 130, ['#f6f0e2', '#cdb98f', '#d8cdb8'], .2); rozsyp(g, w, h, 48, 24, RUDE, z => .012 + .06 * g01(.6, .1, z), .55);
  }), '#fffaf2', 1.3);
  const bc = tekstura(768, 1368, 3.12, 5.544, (g, w, h) => {  
    watek(g, w, h, [[224, 220, 212], [217, 212, 204], [230, 226, 219], [211, 205, 197]], [168, 160, 152], .05, 72, 12); rozsyp(g, w, h, 72, 12, [[206, 190, 176], [214, 176, 154]], () => .03, .5);
  });
  M.bialaCegla = lam(bc, '#fbfbff', 1.1); M.slepaB = lam(bc, '#e8d6cc', 1.0);
  const kam = tekstura(1024, 1024, 5, 5, (g, w, h) => {  
    g.fillStyle = '#a9a8a2'; g.fillRect(0, 0, w, h); plamy(g, w, h, 160, 6, 40, ['#bcbab2', '#94938e'], .3);
    const K = [[118, 124, 130], [106, 113, 121], [134, 138, 141], [98, 104, 113], [128, 130, 129], [146, 147, 145], [138, 124, 122], [122, 106, 108], [148, 137, 132], [112, 117, 120]];
    const bryla = (x, y, a, b) => {  
      const c = K[los() * K.length | 0], k = .88 + los() * .24, d = () => (los() - .5) * 12, R = [[-a + d(), -b + d()], [a + d(), -b + d()], [a + d(), b + d()], [-a + d(), b + d()]], P = [];
      R.forEach((p, i) => { const q = R[(i + 3) % 4], n = R[(i + 1) % 4], e = .1 + los() * .16, f = .1 + los() * .16; P.push([p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e, p], [p[0] + (n[0] - p[0]) * f, p[1] + (n[1] - p[1]) * f]); });
      const o = (X, Y, s) => { g.beginPath(); P.forEach((p, i) => { if (i % 2) g.quadraticCurveTo(X + P[i - 1][2][0] * s * .97, Y + P[i - 1][2][1] * s * .97, X + p[0] * s, Y + p[1] * s); else g.lineTo(X + p[0] * s, Y + p[1] * s); }); g.closePath(); }, pl = Array.from({length: 5}, () => [(los() - .5) * a * 1.1, (los() - .5) * b * 1.1, a * (.15 + los() * .35), b * (.12 + los() * .3), los() < .5 ? 1.13 : .86]);
      for (const X of [-w, 0, w]) for (const Y of [-h, 0, h]) { if (x + X + a * 1.3 < 0 || x + X - a * 1.3 > w || y + Y + b * 1.3 < 0 || y + Y - b * 1.3 > h) continue; g.fillStyle = rgb(c, k * .7); o(x + X, y + Y + 2, 1); g.fill(); g.fillStyle = rgb(c, k); o(x + X, y + Y - 1, .97); g.fill(); g.globalAlpha = .4; for (const [u, v, r, q, j] of pl) { g.fillStyle = rgb(c, k * j); g.beginPath(); g.ellipse(x + X + u, y + Y + v, r, q, u, 0, 7); g.fill(); } g.globalAlpha = 1; }
    };
    const H = [104, 88, 112, 96, 118, 90, 108, 98, 114, 96]; let y = 0; for (const hr of H) { let x = los() * 60; const x1 = x + w; while (x < x1 - 1) { let d = 78 + los() * 78; if (x1 - x - d < 60) d = x1 - x; if (los() < .16 && d < 120) { bryla(x + d / 2, y + hr * .26, d / 2 - 4, hr * .26 - 3); bryla(x + d / 2, y + hr * .76, d / 2 - 4, hr * .24 - 3); } else bryla(x + d / 2, y + hr / 2 + (los() - .5) * 5, d / 2 - 4, hr / 2 - 3 - los() * 3); x += d; } y += hr; }
    plamy(g, w, h, 500, 2, 7, ['#d0cfc8', '#4c4f55'], .16);
  });
  M.kamien = lam(kam, '#fbf6ee', 1.28); M.kamien2 = lam(kam, '#fff6ec', 1.45);
  M.kamienL = lam(kam, '#f4f2ee', 1.3);
  const tynk = tekstura(512, 512, 6, 6, (g, w, h) => { g.fillStyle = '#e8e6e0'; g.fillRect(0, 0, w, h); plamy(g, w, h, 120, 10, 60, ['#ffffff', '#c9c4b6', '#d8d2c4'], .22); plamy(g, w, h, 160, 2, 7, ['#ffffff', '#a59e90'], .3); });
  M.tynkS = lam(tynk, '#ecdcb8', 1.02); M.tynkB = lam(tynk, '#f4f3ee', 1.06); M.beton = lam(tynk, '#a9a69e'); M.brud = lam(tynk, '#8b857a'); M.ciosy = lam(tynk, '#b2b1ad'); M.tynkP = lam(tynk, '#dcd8cf'); M.tynkJ = lam(tynk, '#ffffff', 1.1); M.podbitka = lam(tynk, '#a89c8a'); M.zwir = lam(tynk, '#b4a48c'); M.plyty = lam(tynk, '#b4aea2');
  const dach = tekstura(512, 448, 1.6, 1.4, (g, w, h) => {  
    const c = [206, 206, 206], lw = w / 8, rh = h / 4;
    for (let i = 0; i < w; i++) {
      const f = (i % lw) / lw, k = .8 + .32 * Math.pow(Math.sin(f * Math.PI), 1.3), zab = 7 * Math.cos(f * 2 * Math.PI);
      for (let j = -1; j <= 4; j++) { const y = j * rh + zab, q = g.createLinearGradient(0, y, 0, y + rh); q.addColorStop(0, rgb(c, k * 1.02)); q.addColorStop(.86, rgb(c, k * 1.12)); q.addColorStop(.861, rgb(c, .5)); q.addColorStop(1, rgb(c, .62)); g.fillStyle = q; g.fillRect(i, y, 1, rh + 1); }
    }
  });
  M.dach = lam(dach, '#bc5e64', 1.1); M.dach2 = lam(dach, '#bc5c60', 1.1);
  M.dach.userData.odc = u => [1 + .05 * Math.sin(u * .23), 1, 1 + .06 * Math.sin(u * .17 + 1)]; M.dach2.userData.odc = u => [1 + .05 * Math.sin(u * .31), 1, 1];
  const dw = tekstura(512, 512, 2.2, 2.8, (g, w, h) => {  
    const n = 8, m = 8, a = w / n, b = h / m; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = .9 + los() * .2, x = i * a, y = j * b; for (let p = 0; p < a; p += 2) { const f = p / a, q = k * (.72 + .5 * Math.sin(Math.min(1, f * 1.25) * 3.1416)), y1 = y + 5 * Math.sin(f * 6.283); g.fillStyle = rgb([206, 200, 194], q); g.fillRect(x + p, y1, 2, b); g.fillStyle = rgb([206, 200, 194], q * 1.16); g.fillRect(x + p, y1 + b - 13, 2, 6); g.fillStyle = 'rgb(66,56,54)'; g.fillRect(x + p, y1 + b - 6, 2, 6); } }
  });
  M.dach1 = lam(dw, '#8a6250', 1.02); M.dach3 = lam(dw, '#d0714c', 1.06);
  M.poziome = lam(tekstura(512, 512, 5, 4, (g, w, h) => {  
    const n = 20, bh = h / n; for (let j = 0; j < n; j++) { const c = [[150, 108, 74], [138, 98, 66], [160, 118, 82], [146, 104, 70], [132, 92, 62]][los() * 5 | 0], f = los() * 6; for (let x = 0; x < w; x += 4) { const y = j * bh + .7 * Math.sin(x / w * 6.283 * 2 + f), q = g.createLinearGradient(0, y, 0, y + bh); q.addColorStop(0, rgb(c, .42)); q.addColorStop(.14, rgb(c, .9)); q.addColorStop(1, rgb(c, 1.12)); g.fillStyle = q; g.fillRect(x, y, 4, bh + 3); } }
  }));
  M.wnetrze = lam(M.poziome.map, '#ffd9a0', 1.2);
  const pion = tekstura(512, 256, 2.4, 2, (g, w, h) => { const n = 16; for (let i = 0; i < n; i++) { const c = 190 + los() * 50; g.fillStyle = rgb([c, c, c]); g.fillRect(i * w / n, 0, w / n, h); for (let q = 0; q < 5; q++) { g.fillStyle = 'rgba(40,30,20,.14)'; g.fillRect(i * w / n + los() * w / n, 0, 1.5, h); } g.fillStyle = 'rgb(48,44,42)'; g.fillRect(i * w / n, 0, 2.5, h); } });
  M.deski = lam(pion, '#b07c4e'); M.deskiC = lam(pion, '#6a4a34'); M.deskiN = lam(pion, '#96663e'); M.deskiB = lam(pion, '#9c6440'); M.deskiT = lam(pion, '#b58450'); M.deskiZ = lam(pion, '#5c8a6a'); M.polki = lam(pion, '#8a6446', .8);
  M.brama = lam(tekstura(256, 256, 3, 1.2, (g, w, h) => { for (let r = 0; r < 4; r++) { const y = r * h / 4; g.fillStyle = '#e6e0da'; g.fillRect(0, y, w, h / 4); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${los() < .5 ? '90,60,40' : '255,250,240'},.13)`; g.fillRect(0, y + los() * h / 4, w, 1.5); } g.fillStyle = 'rgba(30,18,12,.75)'; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(30,18,12,.28)'; g.fillRect(0, y + h / 8, w, 2); } }), '#b8784e');
  M.zabki = lam(tekstura(64, 64, .3, .3, (g, w, h) => { g.fillStyle = '#c08058'; g.fillRect(0, 0, w, h); g.fillStyle = '#4a2c22'; g.fillRect(0, h * .56, w / 2, h * .3); g.fillStyle = '#8a563e'; g.fillRect(0, h * .3, w, 3); g.fillRect(0, h * .52, w, 3); g.fillRect(w * .5, h * .56, 3, h * .3); }), '#fff4ec', 1.05); M.zabki.map.offset.y = .5;
  const trap = tekstura(64, 8, .5, 1, (g, w, h) => { for (let x = 0; x < w; x++) { const k = Math.sin(x / w * 12.566); g.fillStyle = rgb([200, 200, 200], k > .3 ? 1.12 : k < -.3 ? .8 : .95); g.fillRect(x, 0, 1, h); } });
  M.trapez = lam(trap, '#8fa0ae'); M.trapezC = lam(trap, '#a04a58'); M.trapezP = lam(trap, '#6e7378'); M.trapezJ = lam(trap, '#d2d1c8'); M.trapezN = lam(trap, '#7087a4');
  for (const [n, k] of Object.entries({grafit: '#3b3f47', rynna: '#6b1f29', rynnaB: '#6a3a30', ciemne: '#2a1c16', czern: '#1f1e1d', belka: '#8b8e90', belkaC: '#474c52', drewno: '#6e4b33', drewnoC: '#573c2b', stal: '#a8b0b6', rdza: '#4a5a4c', panele: '#66707e', blacha: '#8b9298', mosiadz: '#c99a4a', slomaC: '#c9a24e', gniazdo: '#9a8468', ziel: '#5c8a6a', blawy: '#f6efe0', kwC: '#c6543c', gasior: '#5e2630', szare: '#8f938f', skrzynka: '#9a9d9d', rama: '#54382c'})) M[n] = lam(null, k);
  M.sloma = lam(tynk, '#f0b540', 1.25);
  M.szklo = new T.MeshLambertMaterial({color: '#5a6b76', emissive: '#151d24', side: T.DoubleSide}); M.szkloC = new T.MeshLambertMaterial({color: '#d99a4c', side: T.DoubleSide}); M.szkloC.userData.siatka = 'blask';
  M.blask = new T.MeshLambertMaterial({color: '#ffb850', side: T.DoubleSide}); M.blask.userData.siatka = 'blask';
   
  const lis = tekstura(512, 256, 1, 1, (g, w, h) => {
    const li = (x, y, a, L, W, k) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = k; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(-L * .2, -W * 1.7, L, 0); g.quadraticCurveTo(-L * .2, W * 1.7, -L, 0); g.fill(); g.restore(); };
    for (const x0 of [0, 256]) for (let i = 0; i < 150; i++) { const f = i / 150, a = los() * 6.283, R = Math.sqrt(los()) * 104 * (1.1 - f * .2), j = 120 + f * 90 + los() * 34 | 0; li(x0 + 128 + Math.cos(a) * R, 128 + Math.sin(a) * R, a + (los() - .5) * 2, 13 + los() * 9, 7 + los() * 5, x0 ? `rgb(${j * .5 | 0},${j * .74 | 0},${j * .4 | 0})` : `rgb(${j},${j},${j})`); }
    for (let i = 0; i < 26; i++) { const a = los() * 6.283, R = Math.sqrt(los()) * 92, x = 384 + Math.cos(a) * R, y = 128 + Math.sin(a) * R, q = 11 + los() * 6; for (let p = 0; p < 5; p++) { const b = p * 1.257 + a; g.fillStyle = p % 2 ? '#ffffff' : '#ece4e4'; g.beginPath(); g.arc(x + Math.cos(b) * q * .55, y + Math.sin(b) * q * .55, q * .6, 0, 7); g.fill(); } g.fillStyle = '#d8b0a0'; g.beginPath(); g.arc(x, y, q * .28, 0, 7); g.fill(); }
    const im = g.getImageData(0, 0, w, h), D = im.data; for (let i = 0; i < D.length; i += 4) if (D[i + 3] < 8) { D[i] = 110; D[i + 1] = 130; D[i + 2] = 90; } g.putImageData(im, 0, 0);
  }); lis.repeat.set(1, 1); lis.wrapS = lis.wrapT = T.ClampToEdgeWrapping;
  for (const [n, k] of Object.entries({lZ: '#6f9a3c', lZ2: '#8fb048', lC: '#c8432c', lB: '#e0812f', kR: '#ff9fb4', kB: '#fff6e8', kC: '#ff6a4e', kF: '#c0a0f4'})) { const m = new T.MeshLambertMaterial({map: lis, alphaTest: .45, side: T.DoubleSide}); m.color.set(k).multiplyScalar(n[0] === 'l' ? 1.35 : 1.1); m.userData.siatka = 'liscie'; M[n] = m; }
}

 
const na = (b, st, s, z, w = 0, cof = 0) => { const p = b.rama(st, 0, cof)(s), [nx, ny] = b.norm(st); return [p[0] + nx * w, p[1] + ny * w, z]; };
 
const plyta = (b, st, s0, s1, z0, z1, wys, m, cof = 0, w0 = 0) => {  
  const a = Math.min(w0, wys), c = Math.max(w0, wys), P = (s, z, w) => na(b, st, s, z, w, cof), f = (q, uv) => b.wielokat(q, m, uv), sz = p => [p[0] + p[1], p[2]], pl = p => [p[0], p[1]];
  f([P(s0, z0, c), P(s1, z0, c), P(s1, z1, c), P(s0, z1, c)], b.norm(st)[1] ? p => [p[0], p[2]] : p => [p[1], p[2]]); if (c - a < .035) return;
  f([P(s0, z1, a), P(s0, z1, c), P(s1, z1, c), P(s1, z1, a)], pl); f([P(s0, z0, a), P(s1, z0, a), P(s1, z0, c), P(s0, z0, c)], pl); for (const s of [s0, s1]) f([P(s, z0, a), P(s, z0, c), P(s, z1, c), P(s, z1, a)], sz);
};
class Bud extends Budynek { belka(a, b, gr, m, gr2 = gr) { if (Math.max(gr, gr2) > .15) return super.belka(a, b, gr, m, gr2);  
  const p = new T.Vector3(...a), q = new T.Vector3(...b), d = q.clone().sub(p), g = new T.CylinderGeometry(.7071, .7071, d.length(), 4, 1, true); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 4); g.scale(gr, gr2, 1); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), d.clone().normalize())); g.translate(...p.add(q).multiplyScalar(.5).toArray()); return this.dodaj(g, m); } }
function plat(b, st, P, dziury, w, m, cof = 0) { const sh = new T.Shape(P.map(p => new T.Vector2(...p))); for (const D of dziury || []) sh.holes.push(new T.Path(D.map(p => new T.Vector2(...p)))); const g = new T.ShapeGeometry(sh), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...na(b, st, p.getX(i), p.getY(i), w, cof)); g.deleteAttribute('normal'); b.dodaj(g, m); }
 
function opaska(b, st, q, l, gr, dol, m, cof = 0) {
  const K = obrysOtworu(q), x0 = q.s - q.sz / 2, x1 = q.s + q.sz / 2;
  if (dol > 0) plat(b, st, [[x0 - l, q.d - dol], [x1 + l, q.d - dol], [x1 + l, q.g + gr], [x0 - l, q.g + gr]], [K], .035, m, cof); else plat(b, st, [[x0 - l, q.d], [x0 - l, q.g + gr], [x1 + l, q.g + gr], [x1 + l, q.d], ...K.slice(1), K[0]], null, .035, m, cof);
}
function rolka(b, st, q, cof, m, h = .24) {
  const N = Math.max(4, Math.round(q.sz / .1)), l = q.typ === 'luk' ? q.strz ?? q.sz * .12 : 0, x0 = q.s - q.sz / 2 - .06, d = q.sz + .12;
  for (let i = 0; i < N; i++) { const t = (i + .5) / N, s = x0 + d * t, z = q.g - l * (2 * t - 1) ** 2 + .01, r = d / N * .42, a = l * -4 * (2 * t - 1) / d * h * .8; b.wielokat([na(b, st, s - r, z, .022, cof), na(b, st, s + r, z, .022, cof), na(b, st, s + r - a, z + h, .022, cof), na(b, st, s - r - a, z + h, .022, cof)], m); }
}
const okno = (x0, x1, d, g, e = {}) => ({s: (x0 + x1) / 2, sz: x1 - x0, d, g, typ: 'luk', co: 'okno', rama: '#4a3028', szkl: Math.sin(x0 * 7.3 + d * 3.1) > -.05 ? '#f3b860' : '#6c8696', szpros: [0, 0], parapet: M.rolka, gl: .13, rol: M.rolka, ...e});  
const slepe = (x0, x1, d, g, wyp, e = {}) => ({s: (x0 + x1) / 2, sz: x1 - x0, d, g, typ: 'luk', co: 'nisza', wyp, gl: .12, rol: M.rolka, ...e});
 
function sc(b, st, s0, s1, dol, gora, m, otw = [], cof = 0) {
  const G = typeof gora === 'number' ? gora : gora.map(([s, z]) => [s - s0, z]); b.sciana(st, {od: s0, dl: s1 - s0, dol, gora: G, mat: m, cof, otwory: otw.map(q => ({...q, s: q.s - s0}))});
  for (const q of otw) { if (q.rol) rolka(b, st, q, cof, q.rol); if (q.po) q.po(q, cof); }
}
 
function mur(b, st, s0, odc, dol, gora, otw) {
  let a = s0, pc = null;
  for (const [s1, cof, m] of odc) { sc(b, st, a, s1, dol, gora, m, otw.filter(q => q.s >= a && q.s < s1), cof); if (pc !== null && pc !== cof) b.wielokat([na(b, st, a, dol, 0, pc), na(b, st, a, dol, 0, cof), na(b, st, a, gora, 0, cof), na(b, st, a, gora, 0, pc)], m, p => [p[0] + p[1], p[2]]); a = s1; pc = cof; }
}
function polac(b, {u0, u1, vk, zk, ve, ze, gr = .14, m, pod, n = 1, fk = () => 0, fe = () => 0, bok = pod}) {
  const D = Math.hypot(ve - vk, zk - ze), uv = p => [p[0], D * (p[1] - ve) / (vk - ve)];
  for (let i = 0; i < n; i++) {
    const a = u0 + (u1 - u0) * i / n, c = u0 + (u1 - u0) * (i + 1) / n, E = (u, g) => [u, ve, ze + fe(u) + g], K = (u, g) => [u, vk, zk + fk(u) + g];
    if (m.userData.odc) { const kk = 6, G = (u, t) => { const p = E(u, gr), q = K(u, gr); return p.map((z, i) => z + (q[i] - z) * t); }; for (let j = 0; j < kk; j++) b.wielokat([G(a, j / kk), G(c, j / kk), G(c, (j + 1) / kk), G(a, (j + 1) / kk)], m, uv); } else b.wielokat([E(a, gr), E(c, gr), K(c, gr), K(a, gr)], m, uv); b.wielokat([E(a, 0), E(c, 0), K(c, 0), K(a, 0)], pod, p => [p[1], p[0]]); b.wielokat([E(a, 0), E(c, 0), E(c, gr), E(a, gr)], bok);
    if (!i) b.wielokat([E(a, 0), K(a, 0), K(a, gr), E(a, gr)], bok); if (i === n - 1) b.wielokat([E(c, 0), K(c, 0), K(c, gr), E(c, gr)], bok);
  }
}
function rura(b, P, r, m, n = 8) { for (let i = 0; i < P.length - 1; i++) { const p = new T.Vector3(...P[i]), q = new T.Vector3(...P[i + 1]), d = q.clone().sub(p), g = new T.CylinderGeometry(r, r, d.length() + r * .5, n, 1, true); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())); g.translate(...p.add(q).multiplyScalar(.5).toArray()); b.dodaj(g, m); } }
function rynna(b, u0, u1, v, z, m, r = .085) { const g = new T.CylinderGeometry(r, r, u1 - u0, 8, 1, true, 0, Math.PI); g.rotateZ(-Math.PI / 2); g.rotateX(Math.PI / 2); g.translate((u0 + u1) / 2, v, z); b.dodaj(g, m); }
function spust(b, st, s, zr, wr, zd, m, cof = 0) { rura(b, [na(b, st, s, zr, wr, cof), na(b, st, s, zr - .12, wr, cof), na(b, st, s, zr - .55, .1, cof), na(b, st, s, zd, .1, cof)], .058, m); }
const LAMPY = [];  
function kinkiet(b, st, s, z, cof = 0) { plyta(b, st, s - .05, s + .05, z - .1, z + .2, .03, M.czern, cof); b.belka(na(b, st, s, z + .18, .02, cof), na(b, st, s, z + .18, .27, cof), .035, M.czern); latarnia(b, na(b, st, s, z + .16, .26, cof)); }
function latarnia(b, [x, y, z], k = 1) { const w = (z0, z1, r0, r1, m) => { const g = new T.CylinderGeometry(r1, r0, z1 - z0, 4, 1, true); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 4); g.translate(x, y, (z0 + z1) / 2); b.dodaj(g, m); }; w(z - .34 * k, z - .08 * k, .08 * k, .115 * k, M.blask); w(z - .08 * k, z + .05 * k, .17 * k, .015, M.czern); LAMPY.push([b, x, y, z - .2 * k]); }
 
function krokiew(b, u, v0, z0, v1, z1, sz = .1, h = .13) { const a = u - sz / 2, c = u + sz / 2; b.wielokat([[a, v0, z0], [c, v0, z0], [c, v1, z1], [a, v1, z1]], M.drewnoC); for (const q of [a, c]) b.wielokat([[q, v0, z0], [q, v1, z1], [q, v1, z1 + h], [q, v0, z0 + h]], M.drewnoC); b.wielokat([[a, v1, z1], [c, v1, z1], [c, v1, z1 + h], [a, v1, z1 + h]], M.drewnoC); }
 
function kepa(b, p, d, m, n, pl = .7) {
  const kw = m === M.kR || m === M.kB || m === M.kC || m === M.kF, N = new T.Vector3(n[0] + (los() - .5) * pl, n[1] + (los() - .5) * pl, (n[2] || 0) + los() * pl * .9).normalize(), g = new T.PlaneGeometry(d, d), u = g.attributes.uv, f = los() < .5; for (let i = 0; i < 4; i++) u.setXY(i, ((f ? 1 - u.getX(i) : u.getX(i)) + (kw ? 1 : 0)) / 2, u.getY(i));
  g.rotateZ(los() * 6.28); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), N)); g.translate(...p); const q = g.attributes.normal; for (let i = 0; i < 4; i++) q.setXYZ(i, N.x, N.y, N.z + .35); b.dodaj(g, m);
}
 
function pnacze(b, st, P, {r = .5, gest = 5, L, cof = 0, d = .75, r1 = r} = {}) {
  const nn = b.norm(st), dol = .1 + Math.min(0, P[0][1]), N = P.length - 1, faza = los() * 6; let dr = 0; const all = P.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
  for (let i = 0; i < N; i++) { const a = P[i], c = P[i + 1], dl = Math.hypot(c[0] - a[0], c[1] - a[1]), dx = (c[0] - a[0]) / dl, dz = (c[1] - a[1]) / dl; rura(b, [na(b, st, a[0], a[1], .05, cof), na(b, st, c[0], c[1], .05, cof)], .04 * (1.3 - (i + 1) / N), M.drewnoC, 3); const n = Math.round(dl * gest * 1.12);
    for (let j = 0; j < n; j++) { const f = (j + los()) / n, t = (dr + f * dl) / all, w = (r + (r1 - r) * t) * (1 + .55 * Math.sin(t * 17 + faza)), ped = los() < .22, o = (los() * 2 - 1) * w * (ped ? 1.9 : 1.05), sp = ped && dx * dx > .5 ? -Math.abs(o) * Math.sign(dx) : o;  
      kepa(b, na(b, st, a[0] + dx * f * dl - dz * sp, Math.max(dol, a[1] + dz * f * dl + dx * sp), .06 + los() * .14, cof), d * (ped ? .42 + los() * .25 : .5 + los() * .62) * (1.1 - .3 * t), L[los() * L.length | 0], nn, .55); } dr += dl; }
}
function donica(b, x, y, z, r, L) { b.walec(x, y, z, r * .8, r * 1.15, M.deskiB, 8, r); b.walec(x, y, z + r * .7, r * .97, .05, M.czern, 8, r * .98); for (let i = 0; i < 5; i++) { const a = i * 1.257 + los(); kepa(b, [x + Math.cos(a) * r * .45, y + Math.sin(a) * r * .45, z + r * 1.45 + los() * r * .4], r * 2, L[i % L.length], [Math.cos(a), Math.sin(a), .5]); } }
function skrzynka(b, st, s, z, sz, L, cof = 0) { plyta(b, st, s - sz / 2, s + sz / 2, z - .2, z, .2, M.deskiB, cof, .02); const n = Math.max(3, Math.round(sz / .3)); for (let i = 0; i < n; i++) kepa(b, na(b, st, s - sz / 2 + (i + .5) * sz / n, z + .06, .16, cof), .5, L[i % L.length], b.norm(st), .5); }
 
function skrzydlo(b, st, s0, s1, z0, z1, w, m, cof = 0, lustro = 0) {
  const X = (P, e, mm) => b.wielokat(P.map(([x, z]) => na(b, st, x, z, w + e, cof)), mm, p => [p[0] + p[1], p[2]]), p = (a, c, d, g, e, mm) => X([[a, d], [c, d], [c, g], [a, g]], e, mm), q = .15; plyta(b, st, s0, s1, z0, z1, w + .03, m, cof, w - .03);
  for (const [a, c, d, g] of [[s0, s1, z0, z0 + q], [s0, s1, z1 - q, z1], [s0, s0 + q, z0 + q, z1 - q], [s1 - q, s1, z0 + q, z1 - q]]) p(a, c, d, g, .045, M.drewnoC);
  const k = .1, A = lustro ? [s1 - q, z0 + q] : [s0 + q, z0 + q], C = lustro ? [s0 + q, z1 - q] : [s1 - q, z1 - q], u = lustro ? -k : k; X([[A[0], A[1]], [A[0] + u, A[1]], [C[0], C[1] - k], [C[0], C[1]], [C[0] - u, C[1]], [A[0], A[1] + k]], .042, M.drewnoC); for (const z of [z0 + .42, z1 - .48]) lustro ? p(s1 - (s1 - s0) * .62, s1, z, z + .07, .055, M.czern) : p(s0, s0 + (s1 - s0) * .62, z, z + .07, .055, M.czern);
}
function podkowa(b, st, s, z, r, m, cof = 0) { const P = []; for (let i = 0; i <= 9; i++) { const a = (-60 + i * 300 / 9) * Math.PI / 180; P.push(na(b, st, s + r * .85 * Math.cos(a), z + r * Math.sin(a), .07, cof)); } rura(b, P, r * .15, m, 5); }
function jaskolki(b, st, L, z, w, cof = 0) { for (const s of L) { const g = new T.SphereGeometry(.13, 6, 4, 0, 6.283, Math.PI / 2, Math.PI / 2); g.rotateX(Math.PI / 2); g.translate(...na(b, st, s, z, w, cof)); b.dodaj(g, M.gniazdo); } }
function kotwa(b, st, s, z, krzyz, cof = 0) { if (krzyz) { plyta(b, st, s - .11, s + .11, z - .025, z + .025, .045, M.czern, cof); plyta(b, st, s - .025, s + .025, z - .11, z + .11, .05, M.czern, cof); } else plyta(b, st, s - .025, s + .025, z - .23, z + .23, .05, M.czern, cof); }
 
function ramaLuk(b, st, l = .085) { return (q, cof) => plat(b, st, obrysOtworu(q), [obrysOtworu({...q, sz: q.sz - 2 * l, d: q.d + l, g: q.g - l})], -q.gl + .035, M.rama, cof); }
 
function lataCegly(b, st, s0, s1, z0, z1, m, {w = .03, a = .16, l = .52} = {}) {
  const D = [], T0 = [], k = Math.max(2, Math.round((s1 - s0) / l)); for (let i = 0; i < k; i++) { const x = s0 + (s1 - s0) * i / k, y = s0 + (s1 - s0) * (i + 1) / k, d = z0 + Math.round((los() - .5) * a * 2 / .077) * .077, g = z1 + Math.round((los() - .5) * a * 2 / .077) * .077; D.push([x, d], [y, d]); T0.push([x, g], [y, g]); } plat(b, st, [...D, ...T0.reverse()], null, w, m);
}
 
function plama(b, st, s, z, rs, rz, m, w = .015) { const f = los() * 6, P = []; for (let i = 0; i < 14; i++) { const t = i / 14 * 6.2832, q = 1 + .2 * Math.sin(2 * t + f) + .16 * Math.sin(5 * t + f * 2); P.push([s + rs * q * Math.cos(t), z + rz * q * Math.sin(t)]); } plat(b, st, P, null, w, m); }
function naroznik(b, st, strona, zd, zg) { const S = b.S, L = st === 'A' || st === 'B' ? b.L : S; let i = strona ? 1 : 0; for (let z = zd; z < zg - .2; z += .52, i++) { const d = i % 2 ? .95 : .6, h = Math.min(.5, zg - z); strona ? plyta(b, st, L - d, L + .03, z, z + h, .03, M.ciosy) : plyta(b, st, -.03, d, z, z + h, .03, M.ciosy); } }
function drzwiSzklone(b, st) {
  return (q, cof) => { const x0 = q.s - q.sz / 2, x1 = q.s + q.sz / 2, h = q.g - q.d, w = -q.gl + .03, P = (a, c, d, g) => [[a, d], [c, d], [c, g], [a, g]];
    plat(b, st, P(x0 + .16, x1 - .16, q.d + h * .5, q.g - .26), null, w, M.szkloC, cof); plat(b, st, P(x0 + .16, x1 - .16, q.d + .15, q.d + h * .42), null, w, M.deskiC, cof); plat(b, st, P(x1 - .13, x1 - .06, q.d + h * .46, q.d + h * .54), null, w + .02, M.stal, cof); };
}
function schodki(b, st, s, zg, zd, sz, cof = 0) { const n = Math.max(2, Math.round((zg - zd) / .22)); for (let i = 0; i < n; i++) plyta(b, st, s - sz / 2, s + sz / 2, zg - .06 - i * (zg - zd) / n, zg - .02 - i * (zg - zd) / n, .3 + i * .27, M.stal, cof, .03 + i * .27); for (const q of [-sz / 2, sz / 2]) b.belka(na(b, st, s + q, zg - .1, .03, cof), na(b, st, s + q, zd - .05, .03 + n * .27, cof), .03, M.belkaC, .16); }
 
function podjazd(b, st, s0, s1, z0, zd, d, m, r = 1.8) {
  const A = na(b, st, s0, z0, .02), B = na(b, st, s1, z0, .02), Am = na(b, st, s0 - .1, z0 - .04, 1.4), Bm = na(b, st, s1 + .1, z0 - .04, 1.4), C = na(b, st, s1 + r * .6, zd, d), D = na(b, st, s0 - r * .6, zd, d), E = na(b, st, s0 - r, zd, .02), F = na(b, st, s1 + r, zd, .02);
  for (const P of [[A, B, Bm, Am], [Am, Bm, C, D], [A, Am, D, E], [B, F, C, Bm]]) for (const t of [[P[0], P[1], P[2]], [P[0], P[2], P[3]]]) b.wielokat(t, m);
}

 
function b45() {
  const b = new Bud({nazwa: '4+5', ...B45}), {L, S} = b, VK = 6.45, ZK = 9.3, t = .512, zd = v => ZK - t * Math.abs(v - VK), G = -1, C4 = -.2, C5 = .3, U = 30.1;
   
  const S1 = (a, c) => slepe(a, c, 0, 2.9, M.slepa), P = {typ: 'prost'}, W = (a, c, g, e) => okno(a, c, .95, g, {wit: 1, szkl: '#ffc870', szpros: [c - a > 1.5 ? 3 : 2, 3], ...e}), nw = [  
    S1(2.5, 3.9), S1(6, 7), okno(9.1, 10.2, 4, 5.6), okno(9.1, 10, 2, 2.9), W(13, 14.4, 2.9), okno(17.4, 18.4, 2, 3), okno(18.9, 20, 4, 5.6), W(21.3, 22.9, 2.9), okno(25.8, 26.9, 4, 5.7), okno(25.9, 26.9, 2, 3), slepe(29.6, 30.5, .7, 2.8, M.deskiB, {gl: .14, po: drzwiSzklone(b, 'B')}),
    okno(31.9, 32.9, 1.55, 2.65), slepe(33.5, 34.7, 0, 2.7, M.slepa), okno(35.3, 36.3, 1.55, 2.65), okno(33.5, 34.8, 4.25, 5.3),
    okno(38.1, 39, 1.8, 3, P), W(40.6, 42.5, 3, P), okno(43.8, 44.7, 1.8, 3, P), slepe(46.7, 48.4, 0, 3, M.slepa, P), okno(47.1, 48.2, 4.7, 5.7, P), okno(50.9, 51.8, 1.8, 3, P), W(53.1, 54.7, 3, P), okno(56.3, 57.2, 1.8, 3, P),
    ...[60.4, 62.7, 64.9].map(s => okno(s, s + .67, 3.8, 4.4, P)), slepe(62.3, 63.6, 0, 3.1, M.slepa, P)];
  for (const q of nw) if (q.co === 'okno') { if (q.typ === 'luk') q.strz = q.sz * .2; q.gr = q.wit ? .045 : .004; q.po = ramaLuk(b, 'B'); } else if (q.typ === 'luk') q.strz = q.sz * .17;
  mur(b, 'B', 0, [[31.7, .04, M.ciemna], [36.6, 0, M.nowa], [45.6, .12, M.cegla], [49.6, 0, M.nowa], [58.8, .04, M.cegla], [L, .2, M.cegla]], G, zd(S), nw);
  plyta(b, 'B', -.06, 29.3, G, 0, .06, M.beton); plyta(b, 'B', 30.8, L + .06, G, 0, .06, M.beton); plyta(b, 'B', 29.3, 30.8, G, -.1, .05, M.beton); schodki(b, 'B', 30.05, .7, -.25, 1.1, .04);
  let a = 0; for (const [c, d] of [[9.0, 10.3], [18.8, 20.1], [25.7, 27], [31.7, 0]]) { plyta(b, 'B', a, c, 3.76, 4.03, .07, M.zabki, .04); a = d; }  
  for (const s of [.12, 14.8, 31.7, 49.6, 66.45]) spust(b, 'B', s, zd(S + .85) + .08, .93, .1, M.rynna, s > 60 ? .2 : .04);
  rynna(b, -.35, L + .35, S + .93, zd(S + .85) + .12, M.rynna);
  for (const [s, z] of [[13.7, 3.3], [30.3, 3.25], [41.5, 3.45], [53.6, 3.45]]) kinkiet(b, 'B', s, z, .05);
  for (const s of [3.1, 17.9, 30.2]) kotwa(b, 'B', s, 5.3, false, .04); for (const s of [7.6, 12.4, 22.8, 28.4]) kotwa(b, 'B', s, 5.42, true, .04); for (const s of [38.5, 43, 52.3, 57.6]) kotwa(b, 'B', s, 5.1, false, .1);
  jaskolki(b, 'B', [16.2, 16.55, 24.1, 24.4, 24.75, 44.9], 5.62, .06, .05);  
   
  pnacze(b, 'B', [[.5, -.2], [.6, 2.2], [1.2, 3.6], [2.6, 4.7], [5.2, 5.0]], {r: .55, r1: .3, gest: 9, L: [M.lC, M.lB, M.lC, M.lZ2], cof: .04}); pnacze(b, 'B', [[1.0, 3.2], [1.7, 1.9], [1.9, .9]], {r: .3, r1: .15, gest: 6, L: [M.lC, M.lB], cof: .04});
  pnacze(b, 'B', [[28.7, -.2], [28.85, 2.2], [29.4, 3.25], [31.2, 3.2]], {r: .3, r1: .25, gest: 9, L: [M.kR, M.kB, M.lZ, M.kR], cof: .04, d: .6});
  pnacze(b, 'B', [[66.0, -.2], [65.9, 2.4], [65.1, 3.4], [61.5, 3.5], [58.9, 4.2]], {r: .55, r1: .3, gest: 9, L: [M.lC, M.lB, M.lZ2, M.lC], cof: .2});
   
  const d = .4, kz = s => zd(S - s), PR = {typ: 'prost', rol: null}, br = slepe(4.9, 11.5, d, d + 4.2, M.deskiN, {...PR, gl: .4}), ds = slepe(2.6, 3.7, d - .05, d + 2, M.deskiB, {...PR, gl: .2, po: drzwiSzklone(b, 'K')}), ok = okno(6.1, 7.2, d + 5.1, d + 6.2, {...PR, gl: .16, parapet: 0});
  sc(b, 'K', .2, S - C4, G, [[.2, kz(.2)], [S - VK, ZK], [S - C4, kz(S - C4)]], M.cegla, [br, ds, ok, slepe(2.6, 3.35, d + 2.9, d + 3.75, M.cegla, {...PR, gl: .06})]);
  plat(b, 'K', [[1.05, d + 4.6], [S - 1.0, d + 4.6], [S - 1.0, kz(S - 1.0) - .34], [S - VK, ZK - .36], [1.05, kz(1.05) - .34]], [[[5.85, d + 4.68], [7.45, d + 4.68], [7.45, d + 6.45], [5.85, d + 6.45]]], .035, M.tynkS); opaska(b, 'K', ok, .25, .25, .42, M.nowa);
  plyta(b, 'K', 6.5, 6.8, d + 4.84, d + 5.0, .07, M.belkaC); plyta(b, 'K', 4.4, 12.2, d + 4.36, d + 4.76, .2, M.drewnoC); plyta(b, 'K', 2.3, 4.0, d + 2.05, d + 2.28, .08, M.drewnoC);
  for (const [x, y] of [[4.42, 4.9], [11.5, 12.1]]) plyta(b, 'K', x, y, G, d + 4.42, .12, M.cegla);  
  for (let i = 0; i < 4; i++) skrzydlo(b, 'K', 4.93 + i * 1.64, 6.54 + i * 1.64, d + .04, d + 2.95, -.38, M.deskiN, 0, i % 2);  
  for (let i = 0; i < 8; i++) { const x = 5.0 + i * .815; plat(b, 'K', [[x, d + 3.1], [x + .7, d + 3.1], [x + .7, d + 4.05], [x, d + 4.05]], null, -.36, M.szkloC); }
  {  
    const s0 = S - VK, z0 = 7.72, P = (R, a, w) => na(b, 'K', s0 + R * Math.sin(a), z0 + R * Math.cos(a), w), tar = (R, w, m, n = 20) => b.wielokat(Array.from({length: n}, (_, i) => P(R, -i / n * 6.2832, w)), m);
    tar(.8, .06, M.drewnoC); tar(.68, .08, M.blawy); for (let i = 0; i < 12; i++) b.belka(P(i % 3 ? .55 : .48, i * .5236, .09), P(.63, i * .5236, .09), i % 3 ? .035 : .06, M.czern, .02); b.belka(P(-.08, 1.05, .1), P(.36, 1.05, .1), .06, M.czern, .02); b.belka(P(-.1, 6.0, .11), P(.55, 6.0, .11), .045, M.czern, .02); 
  }
  for (const s of [4.7, 11.8]) kinkiet(b, 'K', s, d + 3.6, .12); { const p = na(b, 'K', 4.2, 0, .55), q = na(b, 'K', 12.35, 0, .55); donica(b, p[0], p[1], .3, .36, [M.kC, M.lZ, M.kB]); donica(b, q[0], q[1], .26, .36, [M.kC, M.lZ, M.kB]); }
  pnacze(b, 'K', [[.9, -.3], [.95, 2.6], [1.3, 4.4], [2.2, 5.3]], {r: .5, r1: .3, gest: 8, L: [M.lC, M.lB, M.lZ2, M.lC]});
  plyta(b, 'K', .15, 2.6, G, d - .2, .07, M.kamienL); kinkiet(b, 'K', 3.15, d + 2.62); podjazd(b, 'K', 2.2, 12.2, d - .02, -.55, 6, M.zwir, 2.2);
  { const p = na(b, 'K', .5, 5.0, .02), q = na(b, 'K', .5, 5.15, 2.6); rura(b, [p, q], .04, M.czern); latarnia(b, [q[0] + .15, q[1], 5.1], 1.9); }  
   
  const e = -.25, W4 = {typ: 'prost', rol: M.rolkaC}, se = [1.6, 4.2, 6.6].map(s => okno(s - .43, s + .43, 1.7 + e, 4.3 + e, {...W4, szpros: [0, 3]})).concat([10.2, 12.8, 15.5, 18.5, 22.6, 25.2, 28].map(s => okno(s - .43, s + .43, 1.7 + e, 3.1 + e, W4)));
  const okK = [40.1, 48.4, 52.7, 56.6, 63.4].map(s => okno(s - .48, s + .48, 2.15 + e, 3 + e, {rol: null, gl: .2, parapet: 0})), dk = slepe(43.7, 44.6, .8 + e, 2.85 + e, M.deskiB, {gl: .2, rol: null, po: drzwiSzklone(b, 'A')});
  se.push(slepe(31, 33.9, .7 + e, 3.3 + e, M.deskiN, {strz: .42, gl: .12}), okno(31.9, 32.8, 4.5 + e, 5.45 + e));
  mur(b, 'A', 0, [[8.2, 0, M.ciemna], [U, C4, M.ciemna], [34.9, C5, M.nowa]], G, 5.8, se); sc(b, 'A', 0, 8.2, 5.8, zd(0), M.ciemna); sc(b, 'A', 8.2, U, 5.8, zd(C4), M.ciemna, [], C4); sc(b, 'A', U, 34.9, 5.8, zd(C5), M.nowa, [], C5);
  b.wielokat([[U, C5, 5.4], [U, C4, 5.4], [U, C4, zd(C4)], [U, C5, zd(C5)]], M.ciemna, p => [p[1], p[2]]);
  sc(b, 'A', 34.9, L, G, 3.72 + e, M.kamienL, [...okK, dk], C5); sc(b, 'A', 34.9, L, 3.72 + e, zd(C5), M.cegla, [], C5); plyta(b, 'A', 34.9, L, 3.68 + e, 3.98 + e, .07, M.zabki, C5);
  plyta(b, 'A', 8.2, U, G, .45 + e, .05, M.kamien2, C4); plyta(b, 'A', U + .1, 31, G, .45 + e, .05, M.kamien2, C5); plyta(b, 'A', 33.9, 34.9, G, .45 + e, .05, M.kamien2, C5);
  for (const q of okK) opaska(b, 'A', q, .22, .24, .26, M.cegla, C5);
  plat(b, 'A', [[43.25, G], [43.25, 3.0], [45.05, 3.0], [45.05, G], [44.6, G], ...obrysOtworu(dk).slice(1), [43.7, dk.d], [43.7, G]], null, .035, M.nowa, C5);  
  plyta(b, 'A', 31, 33.9, G, .7 + e, .06, M.beton, C5); for (const [x, y, l] of [[31.05, 32.43, 0], [32.47, 33.85, 1]]) skrzydlo(b, 'A', x, y, .74 + e, 2.72 + e, -.11, M.deskiN, C5, l); schodki(b, 'A', 44.15, .8 + e, -.2, 1.1, C5);
  kinkiet(b, 'A', 32.45, 3.75 + e, C5); kinkiet(b, 'A', 44.15, 3.42 + e, C5); for (const s of [38, 46.5, 54.8, 62]) kotwa(b, 'A', s, 5.3 + e, false, C5); for (const s of [42.2, 50.9, 58.5]) kotwa(b, 'A', s, 5.35 + e, true, C5);
  rynna(b, -.35, U, C4 - .93, zd(C4 - .85) + .12, M.rynna); rynna(b, U, L + .35, C5 - .93, zd(C5 - .85) + .12, M.rynna); spust(b, 'A', .35, zd(C4 - .85) + .08, 1.13, .1, M.rynna); spust(b, 'A', 29.8, zd(C4 - .85) + .08, .93, 0, M.rynna, C4); for (const s of [30.35, 49.8, 66.5]) spust(b, 'A', s, zd(C5 - .85) + .08, .93, 0, M.rynna, C5);
  pnacze(b, 'A', [[43.0, -.5], [42.95, 2.3], [43.6, 3.2], [45.4, 3.2]], {r: .32, r1: .28, gest: 10, L: [M.kR, M.kB, M.lZ, M.kR], cof: C5, d: .6}); pnacze(b, 'A', [[66.0, -.6], [65.9, 3.0], [64.6, 4.6], [60.5, 5.0]], {r: .6, r1: .3, gest: 8, L: [M.lC, M.lB, M.lZ2, M.lC], cof: C5});
 for (const s of [30.75, 34.3, 45.6]) { const p = na(b, 'A', s, 0, .5, C5); donica(b, p[0], p[1], -.3, .34, [M.kC, M.lZ, M.kB]); }
   
  const g5 = slepe(5.5, 11.9, 0, 4.3, M.deskiN, {...PR, gl: .4}), male = [[5.4, 5.9], [7, 7.5]].map(([x, y]) => slepe(x, y, 4.9, 5.35, M.ciemna, {gl: .12})), w5 = slepe(1.1, 3.8, -.5, 1.7, M.slepa, {strz: .4});
  sc(b, 'P', C5, S - .04, G, [[C5, zd(C5)], [VK, ZK], [S - .04, zd(S - .04)]], M.cegla, [g5, ...male, w5]);
  plat(b, 'P', [[C5, 2.0], [5.0, 2.0], [5.0, 3.05], [C5, 3.05]], null, .03, M.kamienL); plyta(b, 'P', C5, C5 + .5, G, 2.0, .03, M.kamienL); plyta(b, 'P', C5, 5.1, 3.05, 3.32, .07, M.zabki); plyta(b, 'P', 12.5, S, 3.05, 3.32, .07, M.zabki);
  plyta(b, 'P', 5.05, 12.55, 4.5, 4.86, .16, M.drewnoC); for (const [x, y] of [[5.1, 5.5], [11.9, 12.3]]) plyta(b, 'P', x, y, G, 4.58, .1, M.cegla); plyta(b, 'P', 8.45, 8.95, 5.1, 5.3, .06, M.belkaC); podjazd(b, 'P', 4.9, 12.4, -.03, -.55, 5, M.zwir); for (let i = 0; i < 4; i++) skrzydlo(b, 'P', 5.54 + i * 1.59, 7.1 + i * 1.59, .04, 4.24, -.38, M.deskiN, 0, i % 2); for (const s of [5.3, 12.1]) kinkiet(b, 'P', s, 3.5, .1);
  pnacze(b, 'P', [[.9, -.6], [.75, 2.6], [1.2, 4.2], [1.9, 5.0]], {r: .5, r1: .3, gest: 8, L: [M.lC, M.lB, M.lZ2, M.lC]}); podkowa(b, 'P', 8.7, 6.35, .42, M.mosiadz);
   
  const dp = {vk: VK, zk: ZK, m: M.dach, pod: M.podbitka, bok: M.rynna, n: 12}; polac(b, {...dp, u0: -.45, u1: L + .45, ve: S + .85, ze: zd(S + .85)}); polac(b, {...dp, u0: -.45, u1: U, ve: C4 - .85, ze: zd(C4 - .85)}); polac(b, {...dp, u0: U, u1: L + .45, ve: C5 - .85, ze: zd(C5 - .85)});
  b.belka([-.47, VK, ZK + .17], [L + .47, VK, ZK + .17], .3, M.gasior, .1);
  for (let u = .3; u < L; u += 1.2) { const k = (v0, v1) => krokiew(b, u, v0, zd(v0) - .145, v1, zd(v1) - .145); k(S - .1, S + .78); u < U ? k(C4 + .1, C4 - .78) : k(C5 + .1, C5 - .78); }
  for (const u of [-.3, L + .3]) for (const v of [1.6, 4, 8.9, 11.3]) b.klocek(u, v, zd(v) - .16, .36, .12, .14, M.drewnoC);
   
   
  const zw = v => 5.25 + .09 * (v + .2), V1 = -9.8, VS = -6.0;
  for (let i = 0; i < 6; i++) { const u = 1.35 + i * 5.65; b.klocek(u, VS, -.9, .7, .7, .85, M.beton); b.klocek(u, VS, -.1, .24, .32, 2.55, M.grafit); for (const q of [2.0, -2.0]) b.belka([u, VS, 2.3], [u, VS + q, zw(VS + q) - .28], .2, M.grafit, .24); b.belka([u, C4, zw(C4) - .17], [u, V1, zw(V1) - .17], .16, M.grafit, .26); }
  for (const v of [-1.2, -2.7, -4.2, -5.7, -7.2, -8.7]) b.belka([1, v, zw(v) - .06], [29.8, v, zw(v) - .06], .07, M.belkaC, .1);
   
  for (let i = 0; i < 5; i++) { const a = 1.35 + i * 5.65, P = Array.from({length: 7}, (_, j) => [a + j * 5.65 / 6, VS + .14, 4.12 - .62 * (1 - (j / 3 - 1) ** 2)]); rura(b, P, .012, M.czern, 3); for (const q of i ? [P[6]] : [P[0], P[6]]) b.belka([q[0], q[1], q[2] - .03], [q[0], q[1], zw(q[1]) - .02], .02, M.czern);   for (let j = 1; j < 6; j++) b.klocek(P[j][0], P[j][1], P[j][2] - .17, .11, .11, .16, M.blask, 45); }
  for (let i = 0; i < 6; i += 1) { const u = 1.35 + i * 5.65, z = zw(VS - 1.75) - .95; b.belka([u, VS - 1.75, z], [u, VS - 1.75, z + .9], .02, M.czern); b.walec(u, VS - 1.75, z - .3, .16, .3, M.deskiB, 7, .3); for (let j = 0; j < 5; j++) kepa(b, [u + .22 * Math.cos(j * 1.26), VS - 1.75 + .22 * Math.sin(j * 1.26), z + .02 - (j % 2) * .16], .62, [M.kR, M.lZ, M.kF, M.kR, M.lZ2][j], [Math.cos(j * 1.26), Math.sin(j * 1.26), .3]); }
  const w0 = 1.0, w1 = 29.85; for (const [h, m] of [[.06, M.trapezC], [0, M.trapezP]]) b.wielokat([[w0, C4, zw(C4) + h], [w1, C4, zw(C4) + h], [w1, V1, zw(V1) + h], [w0, V1, zw(V1) + h]], m, p => [p[0], p[1]]);
  b.belka([w0, V1, zw(V1) - .08], [w1, V1, zw(V1) - .08], .08, M.grafit, .3); for (const u of [w0, w1]) b.belka([u, C4, zw(C4) - .06], [u, V1, zw(V1) - .06], .06, M.grafit, .26); rynna(b, w0, w1, V1 - .12, zw(V1) + .02, M.rynna);
  rura(b, [[w1 - .1, V1 - .12, zw(V1) - .05], [w1 - .1, V1 + .1, zw(V1) - .25], [w1 - .1, VS - .25, 3.2], [w1 - .1, VS - .25, -.4]], .055, M.rynna);
  return b;
}

 
function b1() {
  const b = new Bud({nazwa: '1', ...B1}), {L, S} = b, VK = 6.8, ZK = 11, t = .985, zd = v => ZK - t * Math.abs(v - VK), G = -2.9, PR = {typ: 'prost', rol: null}, cm = (x0, x1, d, g, e = {}) => slepe(x0, x1, d, g, M.ciemne, {...PR, gl: .35, ...e});
  const sag = u => -.1 * Math.sin(u / 38 * Math.PI), sagE = () => 0;  
  const slup = (st, s, z0, z1, sz = .17) => plyta(b, st, s - sz / 2, s + sz / 2, z0, z1, .05, M.drewno);
  const rygiel = (st, z, s0, s1, otw, h = .15) => { let a = s0; for (const q of otw.filter(q => q.d < z + h && q.g > z).sort((p, r) => p.s - r.s)) { const x = q.s - q.sz / 2; if (x > a) plyta(b, st, a, x, z, z + h, .04, M.drewno); a = Math.max(a, q.s + q.sz / 2); } if (s1 > a) plyta(b, st, a, s1, z, z + h, .04, M.drewno); };
   
   
  const sz = {rama: '#e9dcc0', szkl: '#ffc870', szpros: [1, 0], parapet: 0, ...PR, gl: .1}, DZ = 1.28, st2 = [[7.3, 8.6], [12.1, 13.5], [16.7, 17.8], [28.5, 29.6], [32.1, 33.2]];
  const otw = [slepe(2.1, 3.5, 0, 2.45, M.deskiZ, {...PR, gl: .1}), slepe(3.8, 5.2, 0, .6, M.deskiC, {...PR, gl: .08}), slepe(8.8, 10.1, 0, .7, M.deskiC, {...PR, gl: .08}), ...st2.map(([x, y]) => ({s: (x + y) / 2, sz: y - x, d: DZ, g: 2.45, typ: 'prost', co: 'przelot', gl: .3})), slepe(20.7, 21.9, 0, 2.2, M.deskiZ, {...PR, gl: .06}), okno(24.7, 25.8, .05, 3.3, {...sz, szpros: [1, 4]}), okno(35.6, 36.6, .1, 3.2, {...sz, szpros: [1, 3]})];
  for (const [x, y] of st2) { skrzydlo(b, 'B', x, y, .03, DZ - .02, .02, M.deskiZ); plyta(b, 'B', x - .04, y + .04, DZ - .04, DZ + .03, .1, M.drewnoC); const sz2 = y - x; skrzydlo(b, 'B', y + .08, y + .08 + sz2 * .96, DZ + .05, 2.42, .08, M.deskiZ, 0, 0); }
  skrzydlo(b, 'B', 2.12, 3.48, .03, 2.42, -.09, M.deskiZ); skrzydlo(b, 'B', 20.72, 21.88, .03, 2.18, -.05, M.deskiZ);
  for (const [x, y, g] of [[2.1, 3.5, 2.6], [7.3, 8.6, 2.6], [12.1, 13.5, 2.6], [16.7, 17.8, 2.6], [20.7, 21.9, 2.35], [28.5, 29.6, 2.6], [32.1, 33.2, 2.45]]) otw.push(okno(x, y, g, 3.28, sz));
  sc(b, 'B', 0, L, G, zd(S), M.blada, otw);
  const sl = [.95, 2, 6.2, 11.1, 14.6, 15.7, 19.3, 23.3, 27.1, 31, 34.4, 36.85]; for (const q of otw) if (q.g > 2 && q.d < 1) sl.push(q.s - q.sz / 2 - .09, q.s + q.sz / 2 + .09);
  for (const s of sl) if (s > 2.05 || s === .95) slup('B', s, 0, 3.6); for (const z of [1, 2.1]) rygiel('B', z, 2, 36.7, otw); plyta(b, 'B', 2, 36.7, -.16, 0, .06, M.drewnoC); plyta(b, 'B', 2, 36.7, 3.32, 3.5, .04, M.drewno); plyta(b, 'B', 0, L, G, -.16, .05, M.kamien2);
  for (const s of [6.4, 11.3, 19.2, 27.0, 34.2]) kinkiet(b, 'B', s, 2.75, .05); pnacze(b, 'B', [[37.5, -.3], [37.4, 2.3], [36.2, 3.4], [33.4, 3.45]], {r: .4, r1: .2, gest: 8, L: [M.lZ, M.lZ2, M.lC, M.lB]}); pnacze(b, 'B', [[.35, -.3], [.4, 2.2], [1.4, 3.35], [4.4, 3.45]], {r: .35, r1: .18, gest: 9, L: [M.kB, M.lZ, M.kR, M.lZ2], d: .6});
   
  b.klocek(L - 21.3, S - 1.1, 3.55, 1.2, 2.3, 2.15, M.poziome); for (const [x, y, l] of [[20.84, 21.28, 0], [21.32, 21.76, 1]]) skrzydlo(b, 'B', x, y, 3.75, 5.42, .07, M.deskiZ, 0, l); { const p = na(b, 'B', 21.3, 5.6, .1), q = na(b, 'B', 21.3, 5.6, 1.5), w = na(b, 'B', 21.3, 0, 1.4); b.belka(p, q, .14, M.drewnoC, .16); b.belka([w[0], w[1], 4.55], [w[0], w[1], 5.55], .025, M.czern); b.walec(w[0], w[1], 5.36, .12, .1, M.czern, 7); b.klocek(w[0], w[1], 4.0, .85, .5, .5, M.sloma, 12); b.klocek(w[0], w[1], 3.99, .06, .53, .53, M.drewno, 12); }  
  for (const s of [20.74, 21.86]) plyta(b, 'B', s - .07, s + .07, 3.4, 5.7, .11, M.drewnoC); b.klocek(L - 21.3, S - .9, 5.7, 1.6, 2.7, .1, M.drewnoC);
   
  const br = {s: 2.4, sz: 3.6, d: 0, g: 4, typ: 'prost', co: 'przelot', gl: .4}, piw = slepe(10.6, 12.2, -2.2, -.35, M.deski, {strz: .28, gl: .3, rol: null}), kz = s => zd(S - s);
  sc(b, 'K', 0, S, 0, 4.32, M.stara1, [{...br, d: .001}]); sc(b, 'K', 0, 4.5, G, 0, M.stara1); sc(b, 'K', 4.5, S, G, 0, M.kamien2, [piw]); opaska(b, 'K', piw, .3, .3, 0, M.stara1); plyta(b, 'K', 11.38, 11.42, -2.2, -.4, -.24, M.ciemne, 0, -.29);
  plat(b, 'K', [[-.1, 4.32], [S + .1, 4.32], [S + .1, kz(S)], [S - VK, ZK + sag(0) - .02], [-.1, kz(0)]], null, .09, M.poziome); b.wielokat([na(b, 'K', -.1, 4.32), na(b, 'K', S + .1, 4.32), na(b, 'K', S + .1, 4.32, .09), na(b, 'K', -.1, 4.32, .09)], M.ciemne); plyta(b, 'K', 6.84, 6.98, 4.32, 8.5, .13, M.drewnoC);
  skrzydlo(b, 'K', 3.3, 3.98, 4.45, 6.1, .11, M.deskiZ); skrzydlo(b, 'K', 4.02, 4.7, 4.45, 6.1, .11, M.deskiZ, 0, 1);
  {  
    const s0 = 6.8, P = (s, z, w) => na(b, 'K', s0 + s, z, w); b.wielokat([P(-.62, 8.55, .14), P(.62, 8.55, .14), P(0, 9.75, .14)], M.drewnoC); b.wielokat([P(-.44, 8.66, .16), P(.44, 8.66, .16), P(0, 9.5, .16)], M.ciemne); plyta(b, 'K', s0 - .55, s0 + .55, 8.5, 8.58, .42, M.drewnoC);
    const [x, y] = P(.02, 0, .27); b.walec(x, y, 8.58, .13, .24, M.gniazdo, 7, .17); b.walec(x, y, 8.8, .17, .16, M.gniazdo, 7, .13); for (const q of [-.07, .07]) { const e = P(.02 + q, 8.87, .43); b.klocek(e[0], e[1], 8.84, .02, .075, .075, M.blask); b.belka(P(.02 + q, 8.95, .28), P(.02 + q * 1.5, 9.05, .28), .05, M.gniazdo); } b.belka(P(.02, 8.86, .42), P(.02, 8.79, .47), .035, M.mosiadz);
  }
  podkowa(b, 'K', 8.6, 5.55, .6, M.mosiadz); kinkiet(b, 'K', 6.35, 3.1); kinkiet(b, 'K', 10.2, -.1); for (const [s, z] of [[9.9, -1.95], [12.9, -2.25]]) { const p = na(b, 'K', s, 0, .5); donica(b, p[0], p[1], z, .34, [M.kC, M.lZ, M.kB]); }
  pnacze(b, 'K', [[13.2, -2.2], [13.1, .8], [12.6, 2.9], [11.4, 3.7]], {r: .5, r1: .25, gest: 8, L: [M.lC, M.lB, M.lZ2, M.lC]}); for (const s of [4.7, 8.8]) kotwa(b, 'K', s, 4.0, false); plyta(b, 'K', .45, 4.35, 4.0, 4.25, .06, M.drewnoC);
  {  
    const vS = 9.3, vZ = S - .06, H1 = 4.12, F = [[0, -.13], [9.5, -.13], [19, -.12], [28.5, -.03], [38, .1]], zf = u => { let i = 0; while (i < 3 && u > F[i + 1][0]) i++; return F[i][1] + (F[i + 1][1] - F[i][1]) * (u - F[i][0]) / 9.5; }, m2 = p => [p[1], p[0]];
    for (let i = 0; i < 4; i++) { const [a, p] = F[i], [c, q] = F[i + 1]; b.wielokat([[a, vS, p], [c, vS, q], [c, vZ, q], [a, vZ, p]], M.polki, m2); }
    b.wielokat([[0, vS, H1], [L, vS, H1], [L, vZ, H1], [0, vZ, H1]], M.deskiC, m2); b.wielokat([[0, vZ, -.2], [L, vZ, -.2], [L, vZ, DZ], [0, vZ, DZ]], M.poziome, p => [p[0], p[2]]);
    b.wielokat([[0, vS, -.2], [L, vS, -.2], [L, vS, 1.35], [0, vS, 1.35]], M.deskiZ, p => [p[0], p[2]]); b.wielokat([[0, vS - .02, 1.35], [L, vS - .02, 1.35], [L, vS - .02, H1], [0, vS - .02, H1]], M.wnetrze);  
    for (let u = .3; u < L; u += 3.74) { b.klocek(u, vS + .06, -.2, .2, .2, H1 + .2, M.drewnoC); b.klocek(u, (vS + vZ) / 2, H1 - .24, .18, vZ - vS, .24, M.drewnoC); b.belka([u, vS + .1, 3.1], [u, vS + .95, 3.95], .12, M.drewnoC); } b.klocek(L / 2, vS + .05, 1.33, L, .16, .09, M.drewnoC); b.klocek(L / 2, vS + .04, 2.7, L, .1, .1, M.drewnoC);
    for (let i = 0; i < 5; i++) { const u = 4.0 + i * 7.48; b.belka([u, 11.2, 3.5], [u, 11.2, 4.1], .03, M.czern); latarnia(b, [u, 11.2, 3.66], 1.2); }
    for (const [u, z, k] of [[8.6, 0, 3], [9.55, 0, -4], [9.0, .48, 6], [23.4, 0, 2], [24.3, 0, -5]]) { b.klocek(u, vS + .4, zf(u) + z, .9, .5, .47, M.sloma, k); b.klocek(u, vS + .4, zf(u) + z, .05, .53, .49, M.drewno, k); }  
    const sk = (st, x0, x1, l) => skrzydlo(b, st, x0, x1, .05, 3.9, .1, M.deskiZ, 0, l); sk('K', 4.3, 6.05, 0); sk('P', 7.55, 9.3, 1);  
    for (const [st, u] of [['K', -.88], ['P', L + .88]]) { b.klocek(u, 13.1, .05, 1.72, .07, 3.85, M.deskiZ); for (const z of [.25, 2, 3.7]) b.klocek(u, 13.1, z, 1.7, .13, .14, M.drewnoC); }
  }
   
  const wn = [], pw = []; for (let i = 0; i < 12; i++) wn.push(okno(1.35 + i * 3.1, 2.3 + i * 3.1, 2.4, 3.4, {...sz, rama: '#e9dcc0', szkl: i % 3 === 1 ? '#6c8696' : '#ffc870'})); for (let i = 0; i < 9; i++) pw.push(cm(3.6 + i * 4, 4.1 + i * 4, -1.5, -.7, {gl: .3, wyp: i % 3 ? M.ciemne : M.szkloC}));
  sc(b, 'A', 0, L, 0, zd(0), M.stara1, wn); sc(b, 'A', 0, L, G, 0, M.kamien2, pw); for (const q of pw) opaska(b, 'A', q, .16, .16, .12, M.stara1);
  for (let i = 0; i < 12; i++) for (const s of [1.26, 2.39, 3.4]) if (s + i * 3.1 < 37) slup('A', s + i * 3.1, 0, 3.6, .15); for (const z of [.02, 1.2, 2.24]) rygiel('A', z, 1.2, 37, wn, .13); plyta(b, 'A', 1.2, 37, 3.42, 3.56, .04, M.drewno);
   
  const zp = 1.75; for (let i = 0; i <= 16; i++) { const u = 2.6 + i * 2.75; for (const v of [-1.3, -7.2]) b.belka([u, v, G], [u, v, zp], .09, M.rdza); b.belka([u, -1.3, zp], [u, -7.2, zp], .06, M.rdza); if (i < 16) b.belka([u + 1.375, -1.3, zp], [u + 1.375, -7.2, zp], .035, M.rdza); }
  for (const v of [-1.3, -2.8, -4.25, -5.7, -7.2]) b.belka([2.6, v, zp + .04], [46.6, v, zp + .04], v === -1.3 || v === -7.2 ? .08 : .04, M.rdza);
   
  for (let i = 0; i < 118; i++) { const u = 2.8 + los() * 32, v = -1.4 - los() * 5.7; kepa(b, [u, v, zp + .1 + los() * .16], 1.25 + los() * .6, [M.lZ, M.lZ2, M.lZ, M.lB][i % 4], [0, -.3, 1.4], .8); } for (let i = 0; i < 44; i++) kepa(b, [3 + los() * 31.5, i % 3 ? -7.2 - los() * .2 : -1.4 - los() * 5, zp - .25 - los() * .3], .8, M.kF, [0, -1, 0], .5); for (let i = 0; i < 12; i += 2) rura(b, [[2.6 + i * 2.75, -7.27, G], [2.68 + i * 2.75, -7.3, -.6], [2.55 + i * 2.75, -7.27, zp]], .05, M.drewnoC, 4);
   
  sc(b, 'P', 0, 4.5, G, 0, M.kamien2); sc(b, 'P', 4.5, S, G, 0, M.stara1); sc(b, 'P', 0, S, 0, 4.36, M.stara1, [{s: 11.2, sz: 3.6, d: .001, g: 4, typ: 'prost', co: 'przelot', gl: .4}, okno(2.2, 3.3, 1.2, 2.6, {...sz, szpros: [1, 1]}), okno(5.0, 6.1, 1.2, 2.6, {...sz, szpros: [1, 1]})]); plyta(b, 'P', 9.25, 13.15, 4.0, 4.25, .06, M.drewnoC);
  plat(b, 'P', [[-.1, 4.32], [S + .1, 4.32], [S + .1, zd(S)], [VK, ZK - .02], [-.1, zd(0)]], null, .09, M.poziome); b.wielokat([na(b, 'P', -.1, 4.32), na(b, 'P', S + .1, 4.32), na(b, 'P', S + .1, 4.32, .09), na(b, 'P', -.1, 4.32, .09)], M.ciemne); skrzydlo(b, 'P', 6.1, 6.78, 5.6, 7.4, .11, M.deskiZ); skrzydlo(b, 'P', 6.82, 7.5, 5.6, 7.4, .11, M.deskiZ, 0, 1); kinkiet(b, 'P', 8.4, 4.75, .1); podkowa(b, 'P', 6.8, 8.35, .5, M.mosiadz);
  pnacze(b, 'P', [[.5, -1.8], [.6, 1.8], [1.2, 3.6], [4.0, 3.9]], {r: .5, r1: .3, gest: 7, L: [M.lZ, M.lZ2, M.lZ, M.lB]});
   
  const dp = {vk: VK, zk: ZK, m: M.dach1, pod: M.drewnoC, n: 6, fk: sag, fe: sagE, gr: .07, u0: -.45, u1: L + .4}; polac(b, {...dp, ve: -.65, ze: zd(-.65)}); polac(b, {...dp, ve: S + .65, ze: zd(S + .65)});
  for (let i = 0; i < 8; i++) { const u = -.46 + i * 4.86; b.belka([u, VK, ZK + sag(u) + .08], [u + 4.86, VK, ZK + sag(u + 4.86) + .08], .34, M.dach1, .1); }
  for (let u = .4; u < L; u += 1.3) { krokiew(b, u, S - .1, zd(S - .1) - .155, S + .58, zd(S + .58) - .135); krokiew(b, u, .1, zd(.1) - .155, -.58, zd(-.58) - .135); }
  return b;
}

 
function b2() {
  const b = new Bud({nazwa: '2', ...B2}), {L, S} = b, VK = 7.6, ZK = 9.6, t = .724, zd = v => ZK - t * Math.abs(v - VK), G = -.9, PR = {typ: 'prost', rol: null}, sl = (x0, x1, d, g, e = {}) => slepe(x0, x1, d, g, M.tynkB, {gl: .06, rol: null, ...e});
   
  const n = s => sl(s - .55, s + .55, 1.3, 2.8);
  sc(b, 'A', 0, L, G, zd(0), M.tynkB, [sl(1.3, 2.6, 0, 2.9), n(3.6), n(5.15), n(7.0), slepe(8.6, 10.9, 0, 2.9, M.deskiN, {strz: .35, gl: .25, rol: null}), ...[13.2, 15.4, 24, 26, 28.3, 34.2, 37.5].map(n), okno(30.6, 31.4, 2.2, 2.8, {...PR, szkl: '#ffc870', gr: .05, szpros: [1, 0], parapet: 0})]);
  plyta(b, 'A', 0, 8.6, G, .35, .04, M.kamien2); plyta(b, 'A', 10.9, L, G, .35, .04, M.kamien2); for (const [x, y, l] of [[8.63, 9.73, 0], [9.77, 10.87, 1]]) skrzydlo(b, 'A', x, y, .04, 2.5, -.24, M.deskiN, 0, l); for (const s of [8.1, 11.4]) kinkiet(b, 'A', s, 2.6); for (const k of [0, 1]) naroznik(b, 'A', k, G, 3.5); for (const [s, L2] of [[3.6, [M.lZ, M.lZ2, M.kB]], [5.15, [M.lZ, M.lZ2, M.lZ, M.kR]], [7.0, [M.lZ, M.lZ2, M.kB]], [13.2, [M.lZ, M.lZ2, M.lZ, M.kR]], [15.4, [M.lZ2, M.lZ, M.lZ, M.kB]]]) { for (const z of [1.65, 2.1, 2.55]) plyta(b, 'A', s - .52, s + .52, z, z + .04, .03, M.drewno, 0, -.03); pnacze(b, 'A', [[s, -.1], [s + .05, 1.6], [s, 2.75]], {r: .16, r1: .5, gest: 6, L: L2, d: .6}); }  
  for (const s of [12.6, 22.8]) spust(b, 'A', s, zd(-.8) + .05, .86, 0, M.rynnaB);
   
  const ok = [3.65, 11.95].map(s => okno(s - .45, s + .45, 1.9, 2.9, {szpros: [1, 1], rol: null, parapet: 0, gl: .22, rama: '#5a3c2e'})), wr = slepe(6.2, 9.4, 0, 3.1, M.deskiN, {...PR, gl: .16}), went = [6.6, 9].map(s => okno(s - .57, s + .57, 4.03, 5.17, {typ: 'okr', gl: .18, rol: null, szkl: '#ffc870', szpros: [1, 1], gr: .09, parapet: 0}));
  sc(b, 'P', 0, S, G, 3.6, M.kamien2, [...ok, wr]); sc(b, 'P', 0, S, 3.6, 3.96, M.stara); sc(b, 'P', 0, S, 3.96, [[0, zd(0)], [VK, ZK], [S, zd(S)]], M.bialaCegla, went); for (const q of ok) opaska(b, 'P', q, .33, .33, .3, M.stara);
  plat(b, 'P', [[5.6, G], [5.6, 3.6], [10, 3.6], [10, G], [9.4, G], [9.4, 3.1], [6.2, 3.1], [6.2, G]], null, .035, M.stara); plyta(b, 'P', 5.9, 9.7, 3.08, 3.34, .08, M.drewnoC); skrzydlo(b, 'P', 6.23, 7.78, .12, 3.06, -.13, M.deskiN); skrzydlo(b, 'P', 7.82, 9.37, .12, 3.06, -.13, M.deskiN, 0, 1); for (const s of [5.3, 10.3]) kinkiet(b, 'P', s, 2.75, .03); for (const q of ok) skrzynka(b, 'P', q.s, 1.62, 1.1, [M.kC, M.lZ, M.kB, M.lZ2]);
  plyta(b, 'P', 6.0, 9.6, G, .1, .4, M.beton);
  for (const k of [0, 1]) naroznik(b, 'P', k, G, 3.6); for (const s of [6.6, 9]) { const c = 4.6, n = 14; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, q = (i + 1) / n * 6.2832, P = (R, t) => na(b, 'P', s + R * Math.cos(t), c + R * Math.sin(t), .03); b.wielokat([P(.57, a), P(.8, a), P(.8, q), P(.57, q)], i % 2 ? M.rolka : M.rolkaC); } }  
  pnacze(b, 'P', [[14.6, -.5], [14.5, 2.2], [13.8, 3.8], [12.4, 4.6]], {r: .5, r1: .3, gest: 8, L: [M.lC, M.lB, M.lC, M.lZ2]});
   
  const W = [[2.8, 2.6], [5.8, 5.75], [9.9, 9.5], [12.7, 12.1]], wg = ([s, e], z, w) => na(b, 'P', s + (e - s) * w / 4.8, z, w), hg = w => 5.62 - .02 * w, hd = w => 4.12 + 1.28 * Math.min(1, w / 4.6);
  for (const q of W) { b.belka(wg(q, 4.08, .05), wg(q, 5.66, .05), .08, M.stal); b.belka(wg(q, hg(0), .05), wg(q, hg(4.8), 4.8), .07, M.stal); b.belka(wg(q, hd(0), .05), wg(q, hd(4.6), 4.8), .07, M.stal); for (const [x, y] of [[1.2, 1.2], [.05, 1.2], [2.5, 2.5], [1.2, 2.5], [3.75, 3.75], [2.5, 3.75]]) b.belka(wg(q, hg(x), x), wg(q, hd(y), y), .035, M.stal); }
  for (const w of [1.2, 2.5, 3.75, 4.75]) b.belka(na(b, 'P', 1.9, hg(w) + .055, w), na(b, 'P', 13.1, hg(w) + .055, w), .04, M.stal);
  for (let i = 0; i < 3; i++) { const A = wg(W[i], hg(4.7), 4.75), B = wg(W[i + 1], hg(4.7), 4.75), P = Array.from({length: 7}, (_, j) => A.map((v, k) => v + (B[k] - v) * j / 6 - (k === 2 ? .1 + .55 * (1 - (j / 3 - 1) ** 2) : 0))); rura(b, P, .012, M.czern, 3); for (let j = 0; j < 7; j++) if (j || !i) b.klocek(P[j][0], P[j][1], P[j][2] - .17, .12, .12, .16, M.blask, 45); }  
  rura(b, [na(b, 'P', 7.7, 5.4, .05), na(b, 'P', 7.7, 7.6, .05), na(b, 'P', 7.7, 7.75, .5), na(b, 'P', 7.7, 7.5, .8)], .03, M.czern, 6); { const p = na(b, 'P', 7.7, 0, .8); b.walec(p[0], p[1], 7.12, .3, .16, M.czern, 10, .1); b.walec(p[0], p[1], 7.0, .06, .14, M.blask, 6); LAMPY.push([b, p[0], p[1], 7.0]); b.walec(p[0], p[1], 7.28, .1, .25, M.czern, 8); }
   
  const zam = (s, w = .95, d = 1.6, g = 2.9) => slepe(s - w / 2, s + w / 2, d, g, M.slepaB, {gl: .05, rol: null}), nz = [zam(10.6), zam(16.4, .7, 1.7, 2.95), zam(32, 1, 1.3, 2.7), zam(34.5, 1, 1.3, 2.7), zam(37.5, 1, 1.3, 2.7)];
  sc(b, 'B', 0, L, G, zd(S), M.kamien, [slepe(4.5, 5.8, 0, 2.8, M.deskiZ, {...PR, gl: .1}), ...nz]); for (const q of nz) q.s > 30 ? opaska(b, 'B', q, .12, .13, .02, M.blada) : opaska(b, 'B', q, .22, .24, .1, M.stara);
  naroznik(b, 'B', 0, G, 3.7); naroznik(b, 'B', 1, G, 3.7); plat(b, 'B', [[4.1, G], [4.1, 3.3], [6.2, 3.3], [6.2, G], [5.8, G], [5.8, 2.8], [4.5, 2.8], [4.5, G]], null, .035, M.stara); skrzydlo(b, 'B', 4.53, 5.77, .04, 2.76, -.08, M.deskiZ); kinkiet(b, 'B', 6.6, 2.7); pnacze(b, 'B', [[8.0, -.4], [8.1, 2.0], [8.9, 3.2], [12.6, 3.3], [15.6, 3.35]], {r: .45, r1: .22, gest: 8, L: [M.lZ, M.lZ2, M.kB, M.lZ]}); plyta(b, 'B', 4.25, 6.05, 2.8, 3.0, .06, M.drewnoC);
  spust(b, 'B', 28.4, zd(S + .8) + .05, .86, 0, M.rynnaB); spust(b, 'B', 39, zd(S + .8) + .05, .86, 0, M.rynnaB);
  { const g = (s, z, w) => na(b, 'B', s, z, w); const a = 20.8, c = 27.9; b.wielokat([g(a, 3.2, .05), g(c, 3.2, .05), g(c, .35, 3.3), g(a, .35, 3.3)], M.deskiB, p => [p[0], p[1]]); for (const s of [a, c]) b.wielokat([g(s, -.6, .05), g(s, 3.2, .05), g(s, .35, 3.3), g(s, -.6, 3.3)], M.kamien2, p => [p[1], p[2]]); b.wielokat([g(a, -.6, 3.2), g(c, -.6, 3.2), g(c, .43, 3.2), g(a, .43, 3.2)], M.ciemne); }
  {  
    const g = (s, z, w) => na(b, 'B', s, z, w), WS = 2.8, ZW = 6.45, W0 = -1.75, W1 = 7.6, zt = w => w < WS ? ZW + .075 * (WS - w) : ZW + .1 * (w - WS), h = w => w < WS ? .14 + 1.01 * (w - W0) / (WS - W0) : 1.15 - 1.0 * (w - WS) / (W1 - WS);
     
    for (const s of [16.6, 30.4]) { b.belka(g(s, G, WS), g(s, ZW + .06, WS), .32, M.stal, .26); const p = g(s, 0, WS); b.klocek(p[0], p[1], G, .6, .6, .95, M.beton); }
    for (const z of [ZW - 1.15, ZW]) b.belka(g(16.6, z, WS), g(30.4, z, WS), .13, M.stal); for (let i = 0; i < 20; i++) b.belka(g(16.6 + i * .69, i % 2 ? ZW : ZW - 1.15, WS), g(17.29 + i * .69, i % 2 ? ZW - 1.15 : ZW, WS), .05, M.stal);
    for (const s of [16.6, 21.2, 25.8, 30.4]) for (const [w0, w1, N] of [[WS, W0, 4], [WS, W1, 5]]) { const D = w => zt(w) - h(w), q = i => w0 + (w1 - w0) * i / N; b.belka(g(s, zt(w0), w0), g(s, zt(w1), w1), .09, M.stal, .11); b.belka(g(s, D(w0), w0), g(s, D(w1), w1), .09, M.stal, .13); for (let i = 1; i < N; i++) { b.belka(g(s, zt(q(i)), q(i)), g(s, D(q(i)), q(i)), .05, M.stal); b.belka(g(s, D(q(i - 1)), q(i - 1)), g(s, zt(q(i)), q(i)), .045, M.stal); } }
    for (const w of [-1.65, -.2, 1.3, 4.1, 5.3, 6.4, 7.5]) b.belka(g(16.1, zt(w) + .1, w), g(32.4, zt(w) + .1, w), .08, M.stal);
    for (const [w0, w1, s0, s1, m] of [[W0 - .1, WS, 16, 23.4, M.trapezJ], [W0 - .1, WS, 23.4, 32.6, M.trapezN], [WS, W1 + .1, 16, 32.6, M.trapezN]]) b.wielokat([g(s0, zt(w0) + .15, w0), g(s1, zt(w0) + .15, w0), g(s1, zt(w1) + .15, w1), g(s0, zt(w1) + .15, w1)], m, p => [p[0], p[1]]);
  }
   
  const kn = [okno(4, 5.2, 1.5, 2.8, {szpros: [1, 1], gl: .2}), slepe(7.55, 10.7, 0, 3.15, M.deskiN, {...PR, gl: .28, po: () => { skrzydlo(b, 'K', 7.58, 9.1, .04, 3.1, -.26, M.deskiN); skrzydlo(b, 'K', 9.15, 10.67, .04, 3.1, -.26, M.deskiN, 0, 1); }}), okno(12.6, 13.4, 1.7, 2.8, {szpros: [1, 1], gl: .2})], kg = [slepe(8.4, 9.4, 4.2, 6.2, M.deskiZ, {...PR, gl: .08}), okno(9.95, 10.95, 4.5, 5.5, {typ: 'okr', gl: .18, rol: null, szkl: '#ffc870', szpros: [1, 1], gr: .09, parapet: 0})], kz = s => zd(S - s);
  sc(b, 'K', 0, S, G, 4, M.tynkB, kn); sc(b, 'K', 0, S, 4, [[0, kz(0)], [S - VK, ZK], [S, kz(S)]], M.bialaCegla, kg); plyta(b, 'K', 7.3, 10.95, 3.15, 3.42, .1, M.drewnoC); plyta(b, 'K', 8.2, 9.6, 6.2, 6.4, .06, M.drewnoC); for (const s of [6.9, 11.35]) kinkiet(b, 'K', s, 2.7);
   
  for (const [x, y, d, g] of [[.05, S - .05, 4.0, 4.31], [2.75, 8.4, 5.55, 5.86], [9.4, 12.45, 5.55, 5.86]]) plyta(b, 'K', x, y, d, g, .03, M.stara); plyta(b, 'K', 0, 7.55, G, .4, .04, M.kamien2); plyta(b, 'K', 10.7, S, G, .4, .04, M.kamien2);
  for (const q of [kn[0], kn[2]]) { opaska(b, 'K', q, .2, .22, .24, M.stara); skrzynka(b, 'K', q.s, q.d - .06, q.sz + .2, [M.kC, M.lZ, M.kB, M.lZ2]); }
  rura(b, [na(b, 'K', 9.2, 6.7, .04), na(b, 'K', 9.2, 7.1, .9)], .03, M.belkaC, 6); { const p = na(b, 'K', 9.2, 0, .95); b.klocek(p[0], p[1], 7.02, .35, .16, .12, M.belkaC); }
   
  const dp = {vk: VK, zk: ZK, m: M.dach2, pod: M.podbitka, bok: M.gasior, n: 10, u0: -.4, u1: L + .4}; polac(b, {...dp, ve: -.8, ze: zd(-.8)}); polac(b, {...dp, ve: S + .8, ze: zd(S + .8)}); b.belka([-.42, VK, ZK + .17], [L + .42, VK, ZK + .17], .28, M.dach2, .1);
  rynna(b, -.3, L + .3, -.87, zd(-.8) + .1, M.rynnaB); rynna(b, -.3, L + .3, S + .87, zd(S + .8) + .1, M.rynnaB); 
  for (let u = .4; u < L; u += 1.2) { krokiew(b, u, S, zd(S) - .145, S + .72, zd(S + .72) - .145); krokiew(b, u, 0, zd(0) - .145, -.72, zd(-.72) - .145); }
  return b;
}

 
function b3() {
  const b = new Bud({nazwa: '3', ...B3}), {L, S} = b, VK = 4.85, ZK = 6.3, t = .73, zd = v => ZK - t * Math.abs(v - VK), G = -.8, w3 = {typ: 'prost', rama: '#fbf3e2', szpros: [1, 0], rol: null, gl: .14, parapet: M.rolka};
   
  const se = [40.1, 42, 43.9]; for (let i = 0; i < 10; i++) for (const d of [-.72, .72]) se.push(4.25 + i * 3.62 + d);
  sc(b, 'A', 0, .42, G, zd(0), M.stara); sc(b, 'A', .42, L, G, zd(0), M.biel, se.map(s => okno(s - .375, s + .375, 1.5, 2.2, w3))); plyta(b, 'A', 0, L, G, .2, .04, M.kamien2); for (let i = 0; i < 10; i += 2) skrzynka(b, 'A', 4.25 + i * 3.62, 1.44, 2.1, [M.kC, M.lZ, M.kB, M.lZ2, M.kR]); for (let i = 1; i < 11; i += 2) if (i !== 9) kinkiet(b, 'A', 2.44 + i * 3.62 + 1.81, 2.2);
  pnacze(b, 'A', [[.55, -.1], [.6, 1.3], [1.3, 2.25], [2.6, 2.3]], {r: .3, r1: .15, gest: 8, L: [M.kR, M.lZ, M.kB, M.kR], d: .55}); pnacze(b, 'A', [[46.3, -.1], [46.2, 1.4], [45.4, 2.25], [42.4, 2.35]], {r: .35, r1: .15, gest: 8, L: [M.lC, M.lB, M.lZ2], d: .6});
   
  const nw = []; for (let i = 0; i < 11; i++) for (const d of [-.6, .6]) nw.push(okno(5.2 + i * 3.6 + d - .275, 5.2 + i * 3.6 + d + .275, 1.2, 2.2, w3)); sc(b, 'B', 0, 2.4, G, zd(S), M.stara); sc(b, 'B', 2.4, L, G, zd(S), M.biel, nw); plyta(b, 'B', 0, L, G, .2, .04, M.kamien2); pnacze(b, 'B', [[.6, -.1], [.7, 1.3], [1.6, 2.2], [4.2, 2.35]], {r: .4, r1: .2, gest: 8, L: [M.lZ, M.lZ2, M.lB], d: .65}); pnacze(b, 'B', [[24.2, -.1], [24.2, 1.6], [23.2, 2.35], [20.5, 2.4]], {r: .3, r1: .15, gest: 7, L: [M.kB, M.lZ, M.lZ2], d: .6});
   
  const kz = s => zd(S - s), T3 = {typ: 'prost', gl: .12, rol: null}, wro = (st, L3) => { for (const [x0, x1, g] of L3) { plyta(b, st, x0 - .1, x1 + .15, g, g + .2, .05, M.drewnoC); const dw = x1 - x0 > 1.6; if (dw) plyta(b, st, (x0 + x1) / 2 - .02, (x0 + x1) / 2 + .02, 0, g, -.06, M.ciemne, 0, -.11); for (const z of [.4, g - .5]) for (const [p, q] of dw ? [[x0, x0 + .85], [x1 - .85, x1]] : [[x0, x0 + .9]]) plyta(b, st, p, q, z, z + .06, -.07, M.czern, 0, -.11); } };
  const WK = [[.12, 1.5, 2.1], [2.3, 4.9, 2.8], [5.9, 7.9, 2.3]]; sc(b, 'K', 0, S, G, [[0, kz(0)], [S - VK, ZK], [S, kz(S)]], M.cegla, [...WK.map(([a, c, g]) => slepe(a, c, 0, g, M.deskiZ, T3)), okno(3.45, 4.35, 3.1, 4.0, {typ: 'okr', gl: .16, rol: null, szkl: '#ffc870', szpros: [1, 1], gr: .08, parapet: 0}), slepe(8.9, 9.3, 1.3, 1.8, M.biel, T3)]); wro('K', WK); for (const s of [1.9, 5.4]) kinkiet(b, 'K', s, 2.35); podkowa(b, 'K', 3.9, 4.75, .3, M.mosiadz);
  pnacze(b, 'K', [[8.6, -.2], [8.6, 1.9], [7.8, 2.9], [5.6, 3.15]], {r: .4, r1: .2, gest: 9, L: [M.kR, M.lZ, M.kB, M.lZ2], d: .6}); { const p = na(b, 'K', 5.35, 0, .45); donica(b, p[0], p[1], -.35, .32, [M.kC, M.lZ, M.kB]); }
  const p = (r, f) => na(b, 'K', 3.9 + r * Math.cos(f), 3.55 + r * Math.sin(f), .03); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, c = (i + 1) / 16 * 6.283; b.wielokat([p(.45, a), p(.68, a), p(.68, c), p(.45, c)], M.rolka); }
  sc(b, 'P', 0, S, G, [[0, zd(0)], [VK, ZK], [S, zd(S)]], M.stara, [slepe(1.3, 3.5, 0, 2.4, M.deskiZ, T3), slepe(5.2, 7.4, 0, 2.6, M.deskiZ, T3), okno(4.4, 5.3, 3.4, 4.3, {typ: 'okr', gl: .16, rol: null, szkl: '#ffc870', szpros: [1, 1], gr: .08, parapet: 0})]); wro('P', [[1.3, 3.5, 2.4], [5.2, 7.4, 2.6]]); kinkiet(b, 'P', 4.35, 2.4);
   
  const dp = {vk: VK, zk: ZK, pod: M.drewnoC, gr: .1, n: 1, u0: -.3, u1: L + .3}; polac(b, {...dp, m: M.dach3, ve: -.45, ze: zd(-.45)}); polac(b, {...dp, m: M.dach3, ve: S + .45, ze: zd(S + .45)});
  b.belka([-.33, VK, ZK + .1], [L + .33, VK, ZK + .1], .34, M.dach3, .1);
  {  
    const u = 22.5, z = ZK + 1.15, K = [[-1, .15], [-.72, .42], [-.45, .38], [.1, .36], [.42, .62], [.5, .86], [.6, .74], [.92, .52], [.88, .4], [.62, .46], [.52, .16], [.95, .02], [.9, -.12], [.42, -.02], [.36, -.06], [.7, -.42], [.58, -.46], [.2, -.08], [-.32, -.04], [-.78, -.46], [-.86, -.36], [-.52, .04], [-1.02, -.14], [-1.06, -.02], [-.62, .2]], sh = new T.ShapeGeometry(new T.Shape(K.map(p => new T.Vector2(p[0] * .95, p[1] * .95)))); sh.rotateX(Math.PI / 2); sh.translate(u, VK, z + .5); b.dodaj(sh, M.czern);
    b.belka([u, VK, ZK], [u, VK, z + .5], .06, M.czern); b.belka([u - .8, VK, z - .1], [u + .8, VK, z - .1], .045, M.czern); b.wielokat([[u + .75, VK, z + .06], [u + 1.1, VK, z - .1], [u + .75, VK, z - .26]], M.mosiadz); b.klocek(u, VK, z - .52, .16, .16, .16, M.mosiadz, 45);
  }
  for (const u of [-.32, L + .32]) for (const s of [-1, 1]) b.belka([u, VK, ZK - .06], [u, VK + s * (VK + .42), zd(-.42) - .06], .04, M.drewno, .2);
  for (let u = .5; u < L; u += 1.2) for (const [v0, v1] of [[.05, -.4], [S - .05, S + .4]]) krokiew(b, u, v0, zd(v0) - .13, v1, zd(v1) - .12, .09, .12);
   
  for (const [i, uc] of [11.6, 22.5, 33.5].entries()) {
    const h = .95, v0 = .25, zs = zd(v0) + .02, ze = 4.12, zk = 4.95, vE = (ze - zd(0)) / t, vK = (zk - zd(0)) / t, a = uc - h, c = uc + h, r = .3, sp = (zk - ze) / h, zo = ze - sp * r, vo = (zo - zd(0)) / t + .1, vf = v0 - .35;
    b.wielokat([[a, v0, zs], [c, v0, zs], [c, v0, ze], [uc, v0, zk], [a, v0, ze]], M.deskiC, p => [p[0], p[2]]); for (const u of [a, c]) b.wielokat([[u, v0, zs], [u, vE, ze], [u, v0, ze]], M.poziome, p => [p[1], p[2]]);
    plyta(b, 'A', uc - .52, uc + .52, zs + .12, 4.2, -v0 + .05, M.blawy, 0, -v0); plat(b, 'A', [[uc - .44, zs + .2], [uc + .44, zs + .2], [uc + .44, 4.12], [uc - .44, 4.12]], null, -v0 + .06, M.szkloC); plyta(b, 'A', uc - .025, uc + .025, zs + .2, 4.12, -v0 + .08, M.blawy, 0, -v0 + .05); for (const z of [zs + .5, zs + .8]) plyta(b, 'A', uc - .44, uc + .44, z - .02, z + .02, -v0 + .08, M.blawy, 0, -v0 + .05); skrzynka(b, 'A', uc, zs + .12, 1.1, [M.kC, M.lZ, M.kB, M.lZ2], v0);
    for (const q of [-1, 1]) {
      plyta(b, 'A', uc + q * .72 - .17, uc + q * .72 + .17, zs + .14, 4.1, -v0 + .06, M.deskiZ, 0, -v0); const o = uc + q * (h + r);
      for (const [g, m] of [[.07, M.dach3], [0, M.drewnoC]]) b.wielokat([[o, vf, zo + g], [o, vo, zo + g], [uc, vK + .1, zk + g], [uc, vf, zk + g]], m, p => [p[1], Math.abs(p[0] - uc)]);
      b.wielokat([[o, vf, zo], [o, vf, zo + .07], [uc, vf, zk + .07], [uc, vf, zk]], M.drewno); b.wielokat([[o, vf, zo], [o, vo, zo], [o, vo, zo + .07], [o, vf, zo + .07]], M.drewno);
    }
    b.belka([uc, vf - .01, zk + .09], [uc, vK + .1, zk + .09], .3, M.dach3, .08); if (i !== 1) plyta(b, 'A', a, c, zs - .02, zs + .16, -v0 + .06, M.rolka, 0, -v0);
  }
  return b;
}

 
const SIATKI = new Map();  
function scal(b) {
  const G = new Map(), gr = new T.Group(); gr.name = 'pierzeje';
  for (const [m, L] of b.w) { const k = m.userData.siatka || (m.name.startsWith('szklo') && m.color.r > m.color.b * 1.6 ? 'blask' : m.map ? m.map.uuid : m.emissive.getHex() ? 'szklo' : 'kolor'); if (!G.has(k)) G.set(k, {m, L: []}); for (const g of L) { const P = g.attributes.position, n = P.count, c = new Float32Array(n * 3), o = m.userData.odc; for (let i = 0; i < n; i++) { (k === 'blask' && m.name ? M.szkloC : m).color.toArray(c, i * 3); if (o) o(P.getX(i), P.getY(i)).forEach((k, j) => { c[i * 3 + j] *= k; }); } g.applyMatrix4(b.M); g.setAttribute('color', new T.BufferAttribute(c, 3)); G.get(k).L.push(g); } }
  for (const [k, {m, L}] of G) {
    const li = k === 'liscie'; let mt = SIATKI.get(k); if (!mt) { SIATKI.set(k, mt = new T.MeshLambertMaterial({map: m.map, vertexColors: true, side: T.DoubleSide, alphaTest: li ? .45 : 0, emissive: k === 'szklo' ? '#151d24' : k === 'blask' ? '#a8662a' : '#000000'})); mt.name = k === 'kolor' ? 'kolor' : 'pierzeje ' + (k === 'szklo' ? 'szklo' : k.slice(0, 6)); }
    const q = new T.Mesh(mergeGeometries(L), mt); q.castShadow = q.receiveShadow = true; q.name = 'pierzeje_' + k.slice(0, 6); if (li) q.userData.styl = {wind: {sila: .05, od: .5, do: 6}, rim: .35, przeswit: .5}; if (k === 'blask') q.castShadow = false; gr.add(q);
  }
  return gr;
}
 
const wzdluz = B => { const a = B.kat * Math.PI / 180; return (x, y) => (x - B.x) * Math.cos(a) + (y - B.y) * Math.sin(a); };
const DALEKO = [
  () => { const {L, S} = B45, u = wzdluz(B45), z = v => 9.3 - .512 * Math.abs(v - 6.45), H = 33.4, d = (u0, u1, bez, o) => ({nazwa: 'b45' + bez, surowe: bez === 'P' ? .8 : 1.25, uklad: B45, wnetrze: [[-.2, L + .2, .1, S - .1, -1, 9]], sciany: [...dom2({u0, u1, S, dol: -1, vk: 6.45, zk: 9.3, zA: z(0), zB: z(S), ok: 1.05, okB: .85, sz: .45, bez})], ...o});
    const a = d(0, H, 'P'), b = d(H, L, 'K'); a.gdzie = (x, y) => u(x, y) < H; a.sciany.push(pol(1, 29.85, -9.8, 4.45, -.2, 5.31, {przod: .4, tyl: .3, odSpodu: 1}), sciana('A', -9.9, 1, 29.85, 4.08, 4.56, {przod: .22, tyl: .25, okna: false, pelna: 1, tlo: '#3a3d45'})); return [a, b]; },
  () => { const {L, S} = B1; return [{nazwa: 'b1', uklad: B1, surowe: .55, wnetrze: [[-.2, L + .2, .1, S - .1, -3, 10.8]], sciany: [...dom2({u1: L, S, dol: -2.9, vk: 6.8, zk: 11, zA: 4.3, ok: .65, sz: .43}), pol(2.6, 36, -7.6, 1.9, -1.2, 1.9, {przod: 1, tyl: .3, gest: .5}), sciana('A', -7.2, 2.6, 36, .9, 2.4, {przod: .6, tyl: 1, azur: 1})]}]; },
  () => { const {L, S} = B2; return [{nazwa: 'b2', surowe: 1.1, uklad: B2, wnetrze: [[-.2, L + .2, .1, S - .1, -1, 9.5]], sciany: dom2({u1: L, S, dol: -.9, vk: 7.6, zk: 9.6, zA: 4.1, ok: .8, sz: .4})}]; },
  () => { const {L, S} = B3; return [{nazwa: 'b3', cien: [11.6, 22.5, 33.5].map(u => [u - .8, u + .8, .3, 2.6, 2.9, 4.65]), uklad: B3, wnetrze: [[-.2, L + .2, .1, S - .1, -1, 6.1]], sciany: [...dom2({u1: L, S, dol: -.8, vk: 4.85, zk: 6.3, zA: 2.76, ok: .45, sz: .3}).map((f, i) => i === 4 ? {...f, przod: 1} : f), sciana('A', .25, 10, 35, 2.85, 5.05, {przod: .7, tyl: .4, azur: 1, okna: true})]}]; }];
export default () => {
  materialy(); LAMPY.length = 0; const G = polaczLod('pierzeje', [b45, b1, b2, b3].map((f, i) => zLod(scal(f()), {czesci: DALEKO[i]().map(c => ({surowe: .8, ...c}))})));
  G.userData.lampy = LAMPY.map(([b, x, y, z]) => new T.Vector3(x, y, z).applyMatrix4(b.M)); return G;
};
