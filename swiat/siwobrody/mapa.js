 
 
import {TUSZ, PAPIER, losy} from '../../fabula/rysunki.js';
const {sin, cos, min, max, PI, round, hypot} = Math, W = 640, H = 350, X0 = -336, X1 = 262, Y0 = -22, Y1 = 306, PX = x => (x - X0) / (X1 - X0) * W, PY = y => (1 - (y - Y0) / (Y1 - Y0)) * H;
export const MAPA_W = W, MAPA_H = H;
 
const SX = 330, SY = 168;  
function brzeg(nr) {  
  const los = losy(91), jx = Array.from({length: 40}, () => (los() - .5) * 2), jy = Array.from({length: 40}, () => (los() - .5) * 2), k = nr % 2, w = nr >> 1, c = w ? SY : 0, d = w ? H : SY;
  const wx = y => SX + jx[(y / 14 | 0) % 18 + 1] * 9 + sin(y * .09) * 6, wy = x => SY + jy[(x / 14 | 0) % 18 + 20] * 7 + sin(x * .07) * 5, O = [];
  const xl = k ? wx : () => 0, xr = k ? () => W : wx, yt = w ? wy : () => 0, yb = w ? () => H : wy;
  for (let x = k ? SX - 12 : 0; x <= (k ? W : SX + 12); x += 14) O.push([x, yt(x)]); for (let y = c; y <= d; y += 14) O.push([xr(y), y]); for (let x = k ? W : SX + 12; x >= (k ? SX - 12 : 0); x -= 14) O.push([x, yb(x)]); for (let y = d; y >= c; y -= 14) O.push([xl(y), y]);
  return O;
}
export const KAWALKI = [0, 1, 2, 3].map(brzeg);
const sciezka = (g, P) => { g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); };
let BAZA = null;
 
function baza(gra, M) {
  if (BAZA) return BAZA; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), sw = gra.sw, los = losy(5); g.lineJoin = g.lineCap = 'round';
  g.fillStyle = '#e9d6a8'; g.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(150,110,60,${.03 + los() * .05})`; const r = 10 + los() * 40; g.beginPath(); g.arc(los() * W, los() * H, r, 0, 7); g.fill(); }
   
  for (const t of M.drzewa || []) { if (t.x < X0 || t.x > X1 || t.y < Y0 || t.y > Y1) continue; g.fillStyle = 'rgba(110,150,70,.22)'; g.beginPath(); g.arc(PX(t.x), PY(t.y), 3.6, 0, 7); g.fill(); }
   
  const S = 5, nx = ((X1 - X0) / S | 0) + 1, ny = ((Y1 - Y0) / S | 0) + 1, F = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = X0 + i * S, y = Y0 + j * S; let w = 0; try { w = (sw.woda?.(x, y) ?? -99) >= sw.grunt(x, y) - .05 ? 1 : 0; } catch { w = 0; } F[j * nx + i] = w; }
  const G = new Float32Array(nx * ny); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let s = 0, n = 0; for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const a = i + p, b = j + q; if (a >= 0 && b >= 0 && a < nx && b < ny) { s += F[b * nx + a]; n++; } } G[j * nx + i] = s / n; }
  const v = (i, j) => G[j * nx + i], cx = i => PX(X0 + i * S), cy = j => PY(Y0 + j * S);
  g.fillStyle = '#8fc4cf'; for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) if (v(i, j) + v(i + 1, j) + v(i, j + 1) + v(i + 1, j + 1) > 2) g.fillRect(cx(i) - .5, cy(j + 1) - .5, cx(i + 1) - cx(i) + 1, cy(j) - cy(j + 1) + 1);
  g.strokeStyle = TUSZ; g.lineWidth = 1.7; g.beginPath(); const T0 = .5, E = (a, b, A, B) => { const t = (T0 - a) / (b - a || 1e-6); return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = v(i, j), b = v(i + 1, j), d = v(i + 1, j + 1), e = v(i, j + 1), P = [[cx(i), cy(j)], [cx(i + 1), cy(j)], [cx(i + 1), cy(j + 1)], [cx(i), cy(j + 1)]], k = (a > T0) * 1 + (b > T0) * 2 + (d > T0) * 4 + (e > T0) * 8; if (k === 0 || k === 15) continue; const pts = []; if ((a > T0) !== (b > T0)) pts.push(E(a, b, P[0], P[1])); if ((b > T0) !== (d > T0)) pts.push(E(b, d, P[1], P[2])); if ((d > T0) !== (e > T0)) pts.push(E(d, e, P[2], P[3])); if ((e > T0) !== (a > T0)) pts.push(E(e, a, P[3], P[0])); for (let q = 0; q + 1 < pts.length; q += 2) { g.moveTo(...pts[q]); g.lineTo(...pts[q + 1]); } }
  g.stroke(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1; for (let i = 0; i < 70; i++) { const x = X0 + los() * (X1 - X0), y = Y0 + los() * (Y1 - Y0); let w = 0; try { w = (sw.woda?.(x, y) ?? -99) >= sw.grunt(x, y) - .05; } catch {   } if (!w) continue; g.beginPath(); g.moveTo(PX(x) - 5, PY(y)); g.quadraticCurveTo(PX(x), PY(y) - 2.4, PX(x) + 5, PY(y)); g.stroke(); }
   
  g.strokeStyle = 'rgba(120,84,48,.8)'; g.lineWidth = 1.5; g.setLineDash([5, 3]); for (const d of M.drogi || []) { if (d.typ === 'stawy') continue; g.beginPath(); (d.splajn?.p || d.punkty).forEach(([x, y], i) => i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y))); g.stroke(); } g.setLineDash([]);
   
  const dom = (O, kol) => { g.beginPath(); O.forEach(([x, y], i) => i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y))); g.closePath(); g.fillStyle = kol; g.fill(); g.strokeStyle = TUSZ; g.lineWidth = 1.5; g.stroke(); };
  for (const b of M.budynki || []) dom(b.obrys, '#c9694e');
  const sil = (M.miejsca || []).find(q => q.id === 'silosy'); if (sil) { const [sx, sy] = sil.srodek; for (const [dx, dy] of [[-9, 0], [0, 6], [9, -1]]) { const x = PX(sx + dx), y = PY(sy + dy); g.fillStyle = '#c9c9c0'; g.strokeStyle = TUSZ; g.lineWidth = 1.6; g.beginPath(); g.rect(x - 4, y - 8, 8, 12); g.fill(); g.stroke(); g.beginPath(); g.ellipse(x, y - 8, 4, 2, 0, 0, 7); g.fillStyle = '#e8e8de'; g.fill(); g.stroke(); } }
   
  const os = (M.miejsca || []).find(q => q.id === 'osada'); if (os) { const [ox, oy] = os.srodek; g.strokeStyle = '#6a5a3a'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(PX(ox), PY(oy), 13, 27, -.1, 0, 7); g.stroke(); g.strokeStyle = TUSZ; g.lineWidth = 1; g.beginPath(); g.ellipse(PX(ox), PY(oy), 17, 31, -.1, 0, 7); g.stroke(); }
   
  g.strokeStyle = TUSZ; g.lineWidth = 3; g.strokeRect(5, 5, W - 10, H - 10);
  return BAZA = c;
}
 
let PORTRET = null; const portret = () => { if (!PORTRET && typeof Image !== 'undefined') { PORTRET = new Image(); PORTRET.src = new URL('./portret.webp', import.meta.url).href; } return PORTRET; };
 
export function rysujMape(g, gra, M, ma, {krzyz = null, anim = null} = {}) {
  const B = baza(gra, M); g.clearRect(0, 0, W, H);
  for (let n = 0; n < 4; n++) {
    const P = KAWALKI[n]; g.save();
    if (ma[n]) { let dx = 0, dy = 0, a = 1, r = 0; if (anim && anim.n === n) { const t = min(1, max(0, anim.t)), e = 1 - (1 - t) ** 3; dx = (1 - e) * (n % 2 ? 60 : -60); dy = (1 - e) * -90; a = min(1, t * 3); r = (1 - e) * (n % 2 ? .25 : -.25); } g.globalAlpha = a; g.translate(W / 2 + dx, H / 2 + dy); g.rotate(r); g.translate(-W / 2, -H / 2); sciezka(g, P); g.save(); g.clip(); g.drawImage(B, 0, 0); g.restore(); g.strokeStyle = '#6a4a2a'; g.lineWidth = 2.4; sciezka(g, P); g.stroke(); }
    else { sciezka(g, P); g.fillStyle = 'rgba(70,52,34,.16)'; g.fill(); g.setLineDash([7, 6]); g.strokeStyle = 'rgba(70,52,34,.55)'; g.lineWidth = 2; g.stroke(); g.setLineDash([]); g.fillStyle = 'rgba(70,52,34,.5)'; g.font = '700 34px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const c = [[SX / 2, SY / 2], [(SX + W) / 2, SY / 2], [SX / 2, (SY + H) / 2], [(SX + W) / 2, (SY + H) / 2]][n]; g.fillText('?', c[0], c[1]); }
    g.restore();
  }
  const f = portret();   if (krzyz) { if (f && !f.complete) f.addEventListener('load', () => rysujMape(g, gra, M, ma, {krzyz}), {once: true}); if (f?.complete && f.naturalWidth) { g.save(); g.imageSmoothingQuality = 'high'; g.drawImage(f, 160, 8, 136, 136 * f.naturalHeight / f.naturalWidth); g.restore(); } }
  if (krzyz) { const x = PX(krzyz.x), y = PY(krzyz.y); g.save(); g.lineCap = 'round'; g.strokeStyle = '#fff6e4'; g.lineWidth = 11; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x - 13, y - 13 * s); g.lineTo(x + 13, y + 13 * s); g.stroke(); } g.strokeStyle = '#d62d20'; g.lineWidth = 6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x - 12, y - 12 * s); g.lineTo(x + 12, y + 12 * s); g.stroke(); } g.restore(); }
}
export const naMape = (x, y) => [PX(x), PY(y)];
