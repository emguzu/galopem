 
import * as T from '../../lib/three.module.js';
import * as S from '../styl.js';
const W = 1024, H = 880; let c, g, tx, x = 0, y = 0, rz = 0; const M = new Map();
const start = () => { if (c) return; c = document.createElement('canvas'); c.width = W; c.height = H; g = c.getContext('2d'); tx = new T.CanvasTexture(c); tx.flipY = false; tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4; };
 
export function napis(klucz, w, h, rysuj) {
  start(); if (M.has(klucz)) return M.get(klucz); if (x + w > W) { x = 0; y += rz + 2; rz = 0; } if (y + h > H) { console.warn('napisy: brak miejsca', klucz); return [0, 0, .01, .01]; }
  g.save(); g.translate(x, y); g.beginPath(); g.rect(0, 0, w, h); g.clip(); rysuj(g, w, h); g.restore(); const r = [(x + 1) / W, (y + 1) / H, (x + w - 1) / W, (y + h - 1) / H]; M.set(klucz, r); x += w + 2; rz = Math.max(rz, h); tx.needsUpdate = true; return r;
}
let mt; export const materialNapisow = () => { start(); return mt ||= S.malowany({name: 'miejsca_napis', map: tx, vertexColors: true, side: T.DoubleSide}); };
const FONT = (n, w = 700) => `${w} ${n}px Georgia, 'Times New Roman', serif`;
 
export function tlo(g, w, h, k, k2) { g.fillStyle = k; g.fillRect(0, 0, w, h); g.globalAlpha = .12; for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? '#fff' : '#000'; g.fillRect(0, h * ((i * .377) % 1), w, 1 + (i * 7 % 4)); } g.globalAlpha = 1; if (k2) { g.strokeStyle = k2; g.lineWidth = Math.max(3, h * .06); g.strokeRect(g.lineWidth, g.lineWidth, w - 2 * g.lineWidth, h - 2 * g.lineWidth); } }
export const numer = (n, tl = '#f6efe0', k = '#a8322a') => napis('nr' + n + tl, 56, 56, (g, w, h) => { tlo(g, w, h, tl, k); g.fillStyle = k; g.font = FONT(38); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, w / 2, h / 2 + 2); });
export const tekst = (t, w = 256, h = 48, tl = '#6b4a30', k = '#ffe9b8', nr = 30) => napis('t' + t + tl + w, w, h, (g) => { tlo(g, w, h, tl, k); g.fillStyle = k; let n = nr; do g.font = FONT(n--); while (g.measureText(t).width > w - 26 && n > 8); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 2); });
export const szachownica = () => napis('szach', 192, 48, (g, w, h) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#2a2430' : '#fbf3e2'; g.fillRect(i * 12, j * 12, 12, 12); } });
export const strzalka = (k = '#d8432c') => napis('strz' + k, 96, 48, (g, w, h) => { tlo(g, w, h, '#fbf0d8'); g.fillStyle = k; for (const o of [8, 34, 60]) { g.beginPath(); g.moveTo(o, 6); g.lineTo(o + 14, 6); g.lineTo(o + 30, 24); g.lineTo(o + 14, 42); g.lineTo(o, 42); g.lineTo(o + 16, 24); g.fill(); } });
 
const LIS = {
  milorzab: ['#e9b92f', g => { g.moveTo(0, 26); g.quadraticCurveTo(-4, 6, -26, -8); g.quadraticCurveTo(-18, -26, -3, -22); g.lineTo(0, -8); g.lineTo(3, -22); g.quadraticCurveTo(18, -26, 26, -8); g.quadraticCurveTo(4, 6, 0, 26); }],
  tulipanowiec: ['#dfb136', g => { g.moveTo(0, 24); g.lineTo(-18, 16); g.lineTo(-24, 0); g.lineTo(-13, -4); g.lineTo(-17, -22); g.lineTo(0, -14); g.lineTo(17, -22); g.lineTo(13, -4); g.lineTo(24, 0); g.lineTo(18, 16); g.closePath(); }],
  ambrowiec: ['#b8303a', g => { for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (i - 5) * .47, r = i % 2 ? 26 : 9; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r + 4); } g.closePath(); }],
  grujecznik: ['#e58b4a', g => { g.moveTo(0, 20); g.bezierCurveTo(-34, 6, -22, -26, 0, -14); g.bezierCurveTo(22, -26, 34, 6, 0, 20); }],
  parocja: ['#c4513a', g => { g.moveTo(0, 25); g.bezierCurveTo(-24, 12, -18, -18, 0, -25); g.bezierCurveTo(18, -18, 24, 12, 0, 25); }],
  dab_czerwony: ['#a63a28', g => { const L = [[4, 24], [9, 17], [20, 14], [8, 6], [23, -2], [9, -6], [16, -18], [0, -27]]; g.moveTo(0, 26); for (const [a, b] of L) g.lineTo(a, b); for (const [a, b] of [...L].reverse()) g.lineTo(-a, b); g.closePath(); }],
  brzoza_doorenbos: ['#d9b53c', g => { g.moveTo(0, 20); g.quadraticCurveTo(-24, 10, 0, -26); g.quadraticCurveTo(24, 10, 0, 20); }],
  sumak: ['#e0662c', g => { for (const [x, y] of [[0, -18], [-14, -10], [14, -10], [-16, 2], [16, 2], [-14, 14], [14, 14]]) { g.moveTo(x + 8, y); g.ellipse(x, y, 11, 4.5, x ? Math.sign(x) * .5 : 1.57, 0, 7); } }],
  jarzab: ['#d04a26', g => { for (const [x, y] of [[-10, 0], [0, 0], [10, 0], [-5, 9], [5, 9], [0, 17]]) { g.moveTo(x + 6, y); g.arc(x, y, 6, 0, 7); } g.moveTo(8, -14); g.ellipse(-4, -14, 14, 5, .4, 0, 7); g.moveTo(18, -14); g.ellipse(8, -14, 12, 5, -.4, 0, 7); }],
  swidosliwa: ['#8c3f6e', g => { for (const [x, y] of [[-9, 6], [6, 9], [0, -3]]) { g.moveTo(x + 9, y); g.arc(x, y, 9, 0, 7); } g.moveTo(16, -16); g.ellipse(4, -17, 13, 6, -.3, 0, 7); }]};
const NAZWY = {milorzab: 'miłorząb', tulipanowiec: 'tulipanowiec', ambrowiec: 'ambrowiec', grujecznik: 'grujecznik', parocja: 'parocja', dab_czerwony: 'dąb czerwony', brzoza_doorenbos: 'brzoza biała', sumak: 'sumak', jarzab: 'jarząb', swidosliwa: 'świdośliwa'};
export const tabliczkaDrzewa = id => { const [k, f] = LIS[id] || LIS.parocja; return napis('drz' + id, 128, 88, (g, w, h) => { tlo(g, w, h, '#f3e7cb', '#5c4028'); g.save(); g.translate(w / 2, 35); g.beginPath(); f(g); g.fillStyle = k; g.fill(); g.strokeStyle = '#4a2a1c'; g.lineWidth = 1.6; g.stroke(); g.restore(); g.fillStyle = '#3c2718'; g.font = FONT(17); g.textAlign = 'center'; g.fillText(NAZWY[id] || id, w / 2, h - 11); }); };
