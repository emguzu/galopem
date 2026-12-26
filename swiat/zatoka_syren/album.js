 
import {gladka, elipsa, plama, kreska, plotno, TUSZ} from '../../fabula/rysunki.js';
export const ID = 's_grzebien';
export const KARTA = {id: ID, tytul: 'Muszelkowy grzebień', pewnosc: 'legenda', obraz: 'grzebien', gdzie: {x: 152.8, y: 5.6}, r: 0, zGry: true, dziecko: 'Podobno w tej zatoczce ktoś się czesze.',
  tekst: 'Nad jeziorem opowiadano dawniej o syrenie z długimi zielonymi włosami. Raz w roku, w środku lata, w samo południe miała wypływać, czesać się i śpiewać. Dawni mieszkańcy przychodzili tu szukać echa.',
  bajka: 'Kalosz, czajnik, lewe wiosło i naukę słowa wymyśliliśmy.', mysz: 'Pożyczyłam ten grzebień. Mam jeden wąs do ułożenia.'};
const linia = (g, P, gr, kol = TUSZ) => { g.save(); g.strokeStyle = kol; g.lineWidth = gr; g.lineCap = g.lineJoin = 'round'; g.stroke(gladka(P, false)); g.restore(); };
const kropka = (g, x, y, a, b, kol, o = 0) => { g.fillStyle = kol; g.fill(elipsa(x, y, a, b, o)); };

 
export function rysujGrzebien(g) {
  const W = 320, H = 200, q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#7cc0cc'); q.addColorStop(.45, '#dcf0dc'); q.addColorStop(.46, '#4fa9ac'); q.addColorStop(1, '#1f6f94'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { const x = (i * 53) % 330 - 4, h = 34 + (i * 29) % 40; if (x > 96 && x < 224) continue; linia(g, [[x, 100], [x + 3, 100 - h * .5], [x + 8 + (i % 3) * 4, 100 - h]], 3.4, ['#5f9048', '#80a856', '#3f7a4a'][i % 3]); if (i % 4 === 0) kropka(g, x + 8, 98 - h, 3.2, 9, '#7a4b34', .2); }
  for (const a of [118, 84]) { g.save(); g.strokeStyle = '#e8fbf4'; g.globalAlpha = .55; g.lineWidth = 2.6; g.setLineDash([26, 9, 44, 6]); g.stroke(elipsa(160, 174, a, a * .2)); g.restore(); }
  plama(g, gladka([[70, 178], [86, 146], [132, 132], [196, 130], [240, 146], [256, 178], [200, 190], [120, 191]]), '#a79c92', [70, 130, 186, 60], {z: 6, tusz: 2.6, cienK: '#5a5f7a'});
  for (const [d, k, s] of [[0, '#2f7d4c', 9], [7, '#4aa862', 8], [13, '#86cf74', 5]]) linia(g, [[92, 142 + d], [128, 128 + d], [176, 142 + d], [222, 134 + d], [250, 158 + d], [244, 184 + d * .4]], s, k);  
  g.save(); g.translate(160, 116); g.rotate(-.16);
  for (let i = 0; i < 9; i++) { const x = -43 + i * 10.7; plama(g, gladka([[x - 3.6, -4, 1], [x + 3.6, -4, 1], [x + 1.6, 40], [x - 1.6, 40]]), '#f6dcc2', [x - 4, -4, 8, 44], {z: i + 2, tusz: 1.6, cienK: '#b07a78'}); }
  const O = [[-52, 2, 1]]; for (let i = 0; i <= 14; i++) { const a = Math.PI * (1 - i / 14), r = i % 2 ? 70 : 62; O.push([Math.cos(a) * r * .94, -4 - Math.sin(a) * r]); } O.push([52, 2, 1]);
  plama(g, gladka(O), '#ee9f86', [-66, -76, 132, 80], {z: 9, tusz: 2.8, cienK: '#a8506a', swiatloK: '#fff0df'});
  for (let i = 1; i < 7; i++) { const a = Math.PI * i / 7; linia(g, [[Math.cos(a) * 12, -6], [Math.cos(a) * 34, -4 - Math.sin(a) * 32], [Math.cos(a) * 57, -4 - Math.sin(a) * 60]], 3, i % 2 ? '#fff0df' : '#c96a68'); }
  linia(g, [[-50, 0], [0, 4], [50, 0]], 5, '#c96a68'); kropka(g, 0, -4, 6, 5, '#fff6ea'); kreska(g, elipsa(0, -4, 6, 5), 1.5); g.restore();
  for (const [x, y, r] of [[112, 48, 7], [214, 40, 9], [236, 74, 5]]) { g.save(); g.translate(x, y); g.fillStyle = '#fff8dc'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q2 = i % 2 ? r * .28 : r; g.lineTo(Math.cos(a) * q2, Math.sin(a) * q2); } g.fill(); g.restore(); }
}
const PAM = new Map();
export const obrazGrzebien = () => { if (!PAM.has('o')) { const c = plotno(480, 300), g = c.getContext('2d'); g.lineJoin = 'round'; g.scale(1.5, 1.5); rysujGrzebien(g); PAM.set('o', c); } return PAM.get('o'); };

const BRWI = {zlosc: [-1.6, -1.05], smutek: [-1.1, -1.6], zdziwienie: [-1.75, -1.75], radosc: [-1.5, -1.45], spokoj: [-1.35, -1.32]}, NAM = {zachwyt: 'radosc', chytry: 'radosc', uff: 'zdziwienie', nixe_ulga: 'spokoj', skupienie: 'spokoj'};
 
export function portretSyreny(mina = 'spokoj') {
  const m = NAM[mina] || mina, klucz = 'p' + m; if (PAM.has(klucz)) return PAM.get(klucz); const c = plotno(256), g = c.getContext('2d'); g.lineJoin = 'round'; g.scale(1.28, 1.28); PAM.set(klucz, c);
  plama(g, gladka([[100, 22], [150, 38], [170, 90], [174, 150], [188, 212, 1], [12, 212, 1], [26, 150], [30, 90], [50, 38]]), '#23846f', [12, 22, 176, 190], {z: 8, tusz: 2.6, cienK: '#17475a', swiatloK: '#7fd6a8'});
  plama(g, gladka([[88, 150], [112, 150], [116, 186], [84, 186]]), '#e2b08c', [84, 150, 32, 36], {z: 3, tusz: 1.6}); plama(g, gladka([[40, 212, 1], [54, 184], [84, 174], [100, 182], [116, 174], [146, 184], [160, 212, 1]]), '#8ba53e', [40, 174, 120, 38], {z: 5});
  for (const x of [58, 80, 100, 120, 142]) plama(g, gladka([[x, 178 + Math.abs(100 - x) * .14, 1], [x + 13, 192], [x, 212, 1], [x - 13, 192]]), x % 40 ? '#c0ce58' : '#93ab42', [x - 13, 178, 26, 34], {z: x, tusz: 1.6});
  plama(g, gladka([[100, 48], [138, 62], [148, 102], [132, 142], [100, 160], [68, 142], [52, 102], [62, 62]]), '#f0c6a6', [52, 48, 96, 112], {z: 2, cienK: '#b86a5e'}); g.save(); g.globalAlpha = .4; kropka(g, 66, 124, 11, 7, '#e8705e'); kropka(g, 134, 124, 11, 7, '#e8705e'); g.restore();
  for (const s of [-1, 1]) { const x = 100 + s * 21, y = 104, r = m === 'zdziwienie' ? 15 : 13.5, e = elipsa(x, y, r * .84, r); g.fillStyle = '#fffaf0'; g.fill(e); g.save(); g.clip(e); kropka(g, x + 1, y, r * .6, r * .7, '#2f8f7c'); kropka(g, x + 1, y, r * .34, r * .44, '#17101c'); kropka(g, x - 3, y - 4, r * .2, r * .22, '#fff'); g.restore(); kreska(g, e, 2); linia(g, [[x + s * 9, y - 8], [x + s * 16, y - 13]], 2.4); const [a, b] = BRWI[m] || BRWI.spokoj; linia(g, [[x - s * .85 * r, y + b * r], [x, y + ((a + b) / 2 - .2) * r], [x + s * .95 * r, y + a * r]], 3.4, '#1f5a50'); }
  linia(g, [[97, 124], [101, 127], [106, 124]], 2, '#b8705a');
  if (m === 'radosc') { const s = gladka([[82, 136, 1], [100, 142], [118, 136, 1], [109, 150], [91, 150]]); g.fillStyle = '#7a2436'; g.fill(s); g.save(); g.clip(s); g.fillStyle = '#fffaf0'; g.fillRect(80, 134, 40, 9); g.restore(); kreska(g, s, 1.8); }
  else if (m === 'zdziwienie') { kropka(g, 100, 143, 6, 8, '#7a2436'); kreska(g, elipsa(100, 143, 6, 8), 1.8); } else linia(g, m === 'smutek' ? [[88, 144], [100, 139], [112, 144]] : [[87, 138], [100, 144], [113, 138]], 2.8);
  plama(g, gladka([[100, 34], [100, 62, 1], [74, 70], [58, 100], [48, 150], [40, 120], [44, 70], [66, 40]]), '#36997c', [40, 34, 60, 116], {z: 6, tusz: 2.4, cienK: '#175a58', swiatloK: '#a6ebbe'}); plama(g, gladka([[100, 34], [134, 40], [156, 70], [160, 120], [152, 150], [142, 100], [126, 70], [100, 62, 1]]), '#36997c', [100, 34, 60, 116], {z: 9, tusz: 2.4, cienK: '#175a58', swiatloK: '#a6ebbe'});
  g.save(); g.translate(146, 62); g.rotate(.5); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; plama(g, elipsa(Math.cos(a) * 9, Math.sin(a) * 9, 8, 6, a), '#f6d24a', [Math.cos(a) * 9 - 8, Math.sin(a) * 9 - 6, 16, 12], {z: i, tusz: 1.4}); } kropka(g, 0, 0, 5, 5, '#e2932a'); g.restore(); return c;
}
 
export function doAlbumu(F) {
  const L = F?.dane?.osada?.karty; if (!F?.stan?.osada || !L) return false; if (!L.some(k => k.id === ID)) L.push({dzial: 'skarby', ...KARTA}); if (F.stan.osada[ID]) return false; F.stan.osada[ID] = 1; F.zapis?.zapisz?.(); return true;
}
