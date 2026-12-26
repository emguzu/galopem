 
import {KOL} from './rdzen.js';
const {sin, cos, PI, min, max, sqrt, atan2} = Math, TAU = PI * 2;
const hasz = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const TUSZ = KOL.tusz;
 
export function kolo(c, x, y, r, wyp = KOL.pap, lw = 3, z = 1) {
  const n = min(60, max(18, Math.round(r / 3))); c.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * TAU, q = r + (hasz(z * 7 + i % n) - .5) * min(r * .07, 3.4); i ? c.lineTo(x + cos(a) * q, y + sin(a) * q) : c.moveTo(x + cos(a) * q, y + sin(a) * q); } c.closePath(); if (wyp) { c.fillStyle = wyp; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = TUSZ; c.lineJoin = 'round'; c.stroke(); }
}
export function elipsa(c, x, y, rx, ry, rot, wyp, lw = 3) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); if (wyp) { c.fillStyle = wyp; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = TUSZ; c.stroke(); } }
export function prost(c, x, y, w, h, r, wyp, lw = 3) { c.beginPath(); c.roundRect(x, y, w, h, r); if (wyp) { c.fillStyle = wyp; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = TUSZ; c.lineJoin = 'round'; c.stroke(); } }
export function linia(c, x0, y0, x1, y1, kol = TUSZ, lw = 3) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = lw; c.strokeStyle = kol; c.lineCap = 'round'; c.stroke(); }
 
export function gwiazda(c, x, y, r, n = 5, wew = .45, wyp = KOL.zol, lw = 2.5, rot = -PI / 2) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * PI / n, q = i % 2 ? r * wew : r; i ? c.lineTo(x + cos(a) * q, y + sin(a) * q) : c.moveTo(x + cos(a) * q, y + sin(a) * q); } c.closePath(); if (wyp) { c.fillStyle = wyp; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = TUSZ; c.lineJoin = 'round'; c.stroke(); } }
export function serce(c, x, y, r, wyp = KOL.ceg, lw = 2.5) { c.beginPath(); c.moveTo(x, y + r * .9); c.bezierCurveTo(x - r * 1.5, y - r * .1, x - r * .8, y - r * 1.1, x, y - r * .4); c.bezierCurveTo(x + r * .8, y - r * 1.1, x + r * 1.5, y - r * .1, x, y + r * .9); c.closePath(); if (wyp) { c.fillStyle = wyp; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = TUSZ; c.lineJoin = 'round'; c.stroke(); } }
export function romb(c, x, y, r, wyp, lw = 2.5) { gwiazda(c, x, y, r, 2, 1, wyp, lw, 0); }
 
export function krzyz(c, x, y, r, kol = TUSZ, lw = 5) { c.lineCap = 'round'; c.lineWidth = lw; c.strokeStyle = kol; c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x + r, y + r); c.moveTo(x + r, y - r); c.lineTo(x - r, y + r); c.stroke(); }
 
export function podkowa(c, x, y, r, wyp = KOL.stal, rot = 0, lw = 3) { c.save(); c.translate(x, y); c.rotate(rot); c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, r * .72, PI * .78, PI * 2.22); c.lineWidth = r * .5 + lw * 2; c.strokeStyle = TUSZ; c.stroke(); c.lineWidth = r * .5; c.strokeStyle = wyp; c.stroke(); c.restore(); }
 
export function tekst(c, t, x, y, rozm = 24, kol = '#fff6e2', al = 'center', obr = 5) { c.font = `700 ${rozm}px "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = obr; c.strokeStyle = TUSZ; c.strokeText(t, x, y); c.fillStyle = kol; c.fillText(t, x, y); }
 
const SPR = new Map();
export function poswiata(c, x, y, r, kol = '#ffd23e', al = 1) {
  if (typeof document === 'undefined') return; let s = SPR.get(kol); if (!s) { s = document.createElement('canvas'); s.width = s.height = 64; const g = s.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, kol); q.addColorStop(.35, kol + '99'); q.addColorStop(1, kol + '00'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); SPR.set(kol, s); }
  c.globalAlpha = al; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = 1;
}
 
export const KACZKI = ['#ffd23e', '#d9482f', '#3b79b8'];
export function kaczka(c, x, y, r, kol, zn, dx = -1, bob = 0, znak = true) {
  c.save(); c.translate(x, y + bob); c.scale(dx < 0 ? 1 : -1, 1);
  elipsa(c, 0, r * .25, r * 1.05, r * .72, 0, KACZKI[kol]); elipsa(c, r * .72, -r * .45, r * .55, r * .52, 0, KACZKI[kol]); c.beginPath(); c.moveTo(-r * 1.1, r * .1); c.lineTo(-r * 1.55, -r * .25); c.lineTo(-r * .95, r * .45); c.closePath(); c.fillStyle = KACZKI[kol]; c.fill(); c.lineWidth = 3; c.strokeStyle = TUSZ; c.stroke();
  c.beginPath(); c.moveTo(r * 1.2, -r * .5); c.lineTo(r * 1.75, -r * .38); c.lineTo(r * 1.2, -r * .24); c.closePath(); c.fillStyle = KOL.pom; c.fill(); c.lineWidth = 2.5; c.stroke(); c.fillStyle = TUSZ; c.beginPath(); c.arc(r * .86, -r * .56, r * .09, 0, TAU); c.fill();
  c.save(); c.beginPath(); c.ellipse(0, r * .25, r * 1.05, r * .72, 0, 0, TAU); c.clip(); c.strokeStyle = '#ffffff99'; c.fillStyle = '#ffffff99'; c.lineWidth = 3;
  if (kol === 1) for (const [a, b] of [[-.5, .1], [0, .45], [-.1, -.1], [.45, .1], [.25, .62], [-.6, .5]]) { c.beginPath(); c.arc(a * r, b * r + r * .1, r * .1, 0, TAU); c.fill(); }
  if (kol === 2) for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * r * .4 - r * .3, -r * .6); c.lineTo(i * r * .4 + r * .3, r * 1.1); c.stroke(); }
  c.restore(); c.restore();
  if (znak) { const zx = x, zy = y + bob + r * .2, q = r * .33; if (zn === 0) gwiazda(c, zx, zy, q * 1.15, 5, .45, '#fff6e2', 2); else if (zn === 1) serce(c, zx, zy, q, '#fff6e2', 2); else romb(c, zx, zy, q * 1.1, '#fff6e2', 2); }
}
 
export function ryba(c, x, y, dl, rot, kol, wz = 0, dx = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(dx, 1); const r = dl / 2; c.beginPath(); c.moveTo(-r * 1.25, -r * .5); c.lineTo(-r * .7, 0); c.lineTo(-r * 1.25, r * .5); c.closePath(); c.fillStyle = kol; c.fill(); c.lineWidth = 3; c.strokeStyle = TUSZ; c.lineJoin = 'round'; c.stroke();
  elipsa(c, 0, 0, r, r * .5, 0, kol); c.save(); c.beginPath(); c.ellipse(0, 0, r, r * .5, 0, 0, TAU); c.clip(); c.strokeStyle = '#2b203666'; c.fillStyle = '#2b203666'; c.lineWidth = 3;
  if (wz === 1) for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * r * .4, -r); c.lineTo(i * r * .4 - r * .2, r); c.stroke(); } if (wz === 2) for (const [a, b] of [[-.3, -.1], [.1, .15], [-.1, .22], [.35, -.15]]) { c.beginPath(); c.arc(a * r, b * r, r * .09, 0, TAU); c.fill(); }
  c.restore(); c.fillStyle = '#fff6e2'; c.beginPath(); c.arc(r * .58, -r * .1, r * .13, 0, TAU); c.fill(); c.lineWidth = 2; c.stroke(); c.fillStyle = TUSZ; c.beginPath(); c.arc(r * .62, -r * .1, r * .06, 0, TAU); c.fill(); c.restore();
}
export const lerp = (a, b, t) => a + (b - a) * t, kl = (v, a, b) => v < a ? a : v > b ? b : v;
export const odl = (ax, ay, bx, by) => sqrt((ax - bx) ** 2 + (ay - by) ** 2);
 
export const rozn = (a, b) => { let d = (a - b) % TAU; if (d > PI) d -= TAU; if (d <= -PI) d += TAU; return d; };
export {atan2};
 
export function palec(c, x, y, p = 0) { c.save(); c.globalAlpha = .85; kolo(c, x + 10, y + 12, 17 - p * 3, '#f2c9a4', 3, 3); c.globalAlpha = 1; if (p > 0) { c.strokeStyle = KOL.ceg; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 14 + p * 22, 0, TAU); c.globalAlpha = 1 - p; c.stroke(); c.globalAlpha = 1; } c.restore(); }
