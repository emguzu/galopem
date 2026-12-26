 
import {gladka, elipsa, plama, kreska, plotno, TUSZ} from '../../fabula/rysunki.js';
const linia = (g, P, gr, kol = TUSZ) => { g.save(); g.strokeStyle = kol; g.lineWidth = gr; g.lineCap = g.lineJoin = 'round'; g.stroke(gladka(P, false)); g.restore(); };
const kropka = (g, x, y, a, b, kol, o = 0) => { g.fillStyle = kol; g.fill(elipsa(x, y, a, b, o)); };
const gwiazda = (g, x, y, r, kol = '#fff8dc') => { g.save(); g.translate(x, y); g.fillStyle = kol; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .28 : r; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.fill(); g.restore(); };

 
function glowaKrasnala(g, x, y, s, {czapka = '#a8433a', mina = 'spokoj'} = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  plama(g, gladka([[-26, 6], [-34, 32], [-24, 70], [0, 92], [24, 70], [34, 32], [26, 6]]), '#e8e2d2', [-34, 0, 68, 94], {z: 4, tusz: 2.2, cienK: '#a39cae', swiatloK: '#fffaf0'});  
  plama(g, gladka([[-24, -6], [-26, 18], [-14, 32], [0, 36], [14, 32], [26, 18], [24, -6], [14, -20], [-14, -20]]), '#f0c4a0', [-26, -20, 52, 56], {z: 2, cienK: '#b86a5e'});
  kropka(g, 0, 12, 7, 6, '#e48c7a'); g.save(); g.globalAlpha = .4; kropka(g, -17, 14, 6, 4, '#e8705e'); kropka(g, 17, 14, 6, 4, '#e8705e'); g.restore();
  for (const sg of [-1, 1]) { const ey = mina === 'zdziwienie' ? -5 : -4; kropka(g, sg * 10, ey, mina === 'zdziwienie' ? 3.6 : 2.8, mina === 'zdziwienie' ? 4.6 : 3.8, '#1c1418'); kropka(g, sg * 10 - .8, ey - 1.4, .9, .9, '#fff'); linia(g, [[sg * 5, -13 + (mina === 'prosi' ? sg * 0 : 0)], [sg * 11, (mina === 'prosi' ? -17 : -14)], [sg * 17, (mina === 'prosi' ? -13 : -12)]], 2.6, '#d8d2c4'); }
  plama(g, gladka([[-30, 18], [-14, 22], [0, 18], [14, 22], [30, 18], [20, 34], [0, 30], [-20, 34]]), '#efe9db', [-30, 16, 60, 20], {z: 6, tusz: 1.6});  
  if (mina === 'radosc' || mina === 'prosi') linia(g, [[-5, 34], [0, mina === 'prosi' ? 33 : 37], [5, 34]], 2, '#8a5a4a');
  plama(g, gladka([[-34, -14, 1], [-30, -26], [-12, -34], [8, -34], [30, -26], [36, -14, 1], [10, -10], [-12, -10]]), czapka, [-36, -36, 72, 26], {z: 9, tusz: 2.4, cienK: '#4a2230', swiatloK: '#e9806a'});
  plama(g, gladka([[-28, -22, 1], [-16, -50], [-2, -82], [22, -116], [44, -126], [48, -118], [34, -104], [24, -80], [16, -48], [28, -20, 1], [0, -14]]), czapka, [-30, -126, 80, 112], {z: 3, tusz: 2.4, cienK: '#4a2230', swiatloK: '#e9806a'});
  kropka(g, 46, -123, 6, 6, '#f4ecd4'); g.restore();
}
export const portretKrasnala = (() => { const P = new Map(); return (mina = 'spokoj') => { const m = mina === 'zachwyt' ? 'radosc' : ['prosi', 'zdziwienie', 'radosc'].includes(mina) ? mina : 'spokoj'; if (P.has(m)) return P.get(m); const c = plotno(256), g = c.getContext('2d'); g.lineJoin = 'round'; g.scale(1.28, 1.28); plama(g, gladka([[100, 14], [186, 40], [190, 190], [10, 190], [14, 40]]), '#35584a', [10, 14, 180, 176], {z: 8, tusz: 2.6, cienK: '#1f3a38', swiatloK: '#7fb08a'}); glowaKrasnala(g, 100, 118, 1.15, {mina: m, czapka: '#a8433a'}); P.set(m, c); return c; }; })();

 
export function rysujKrasnale(g) {
  const W = 320, H = 200, q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#1d2b5c'); q.addColorStop(.38, '#4b5c98'); q.addColorStop(.52, '#e6a878'); q.addColorStop(.53, '#34507e'); q.addColorStop(1, '#162a4c'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  for (const [x, y, r] of [[30, 20, 3.4], [88, 38, 2.4], [150, 14, 3], [214, 30, 2.6], [282, 16, 3.4], [260, 52, 2], [56, 60, 2]]) gwiazda(g, x, y, r);
  plama(g, gladka([[-10, 106, 1], [40, 92], [96, 100], [150, 90], [214, 98], [270, 88], [330, 100, 1], [330, 108, 1], [-10, 108, 1]]), '#2a3a66', [0, 86, 320, 24], {z: 3, tusz: 1.8, cienK: '#1b2748'});  
  g.save(); g.strokeStyle = '#f2c996'; g.globalAlpha = .55; g.lineWidth = 2.4; g.setLineDash([22, 8, 40, 6]); for (const [y, a] of [[116, 70], [128, 50]]) g.stroke(elipsa(160, y, a * 2.2, a * .1)); g.restore();
  plama(g, gladka([[-10, 168, 1], [40, 150], [120, 154], [200, 148], [280, 156], [330, 148, 1], [330, 210, 1], [-10, 210, 1]]), '#2f4a3c', [0, 146, 320, 60], {z: 5, tusz: 2.4, cienK: '#1b2c2a', swiatloK: '#6d9a70'});  
  for (let i = 0; i < 14; i++) { const x = 6 + i * 23 + (i % 3) * 5, h = 22 + (i * 7) % 16; if (x > 100 && x < 290) continue; linia(g, [[x, 152], [x + 2, 152 - h * .5], [x + 5 + (i % 2) * 3, 152 - h]], 3, i % 2 ? '#4d7a56' : '#3a6246'); if (i % 3 === 0) kropka(g, x + 6, 150 - h, 2.6, 8, '#6a4630', .2); }
   
  plama(g, gladka([[6, 156, 1], [60, 160], [104, 154, 1], [92, 172], [24, 174]]), '#6b4730', [6, 152, 100, 24], {z: 6, tusz: 2.2, cienK: '#2f2030'});
  plama(g, gladka([[44, 100], [66, 98], [74, 130], [70, 156], [40, 156], [36, 128]]), '#3d647e', [34, 96, 42, 62], {z: 4, tusz: 2.2, cienK: '#1e3550', swiatloK: '#7fa8c0'});
  for (const s of [-1, 1]) linia(g, [[55 + s * 14, 106], [55 + s * 24, 92], [55 + s * 26, 76]], 5, '#3d647e');
  for (const s of [-1, 1]) kropka(g, 55 + s * 26, 73, 5, 5.5, '#efb98f');
  plama(g, gladka([[55, 76], [68, 82], [72, 96], [66, 108], [55, 112], [44, 108], [38, 96], [42, 82]]), '#efb98f', [38, 76, 34, 36], {z: 2, cienK: '#b86a5e'});
  plama(g, gladka([[38, 84, 1], [46, 70], [62, 68], [72, 82, 1], [56, 86]]), '#8a6a44', [38, 66, 36, 20], {z: 6, tusz: 2});
  kropka(g, 49, 94, 2.2, 3.2, '#1c1418'); kropka(g, 62, 94, 2.2, 3.2, '#1c1418'); kropka(g, 55.5, 104, 4, 5, '#7a2436'); kreska(g, elipsa(55.5, 104, 4, 5), 1.4);
  for (const [a, b, c, d] of [[8, 70, 22, 62], [10, 92, 24, 90], [104, 70, 92, 62]]) linia(g, [[a, b], [c, d]], 2.4, '#fff3cf');
   
  plama(g, gladka([[184, 118], [212, 116], [220, 150], [214, 170], [186, 170], [178, 150]]), '#7a6240', [176, 114, 46, 58], {z: 4, tusz: 2.2, cienK: '#352a30', swiatloK: '#b79a68'});
  plama(g, gladka([[186, 168], [186, 186], [206, 188], [212, 168]]), '#546640', [184, 166, 30, 22], {z: 3, tusz: 1.8}); plama(g, gladka([[178, 184], [200, 180], [226, 188], [224, 196], [180, 196]]), '#40301f', [176, 178, 52, 20], {z: 4, tusz: 2.2, cienK: '#1c1418'});
  linia(g, [[176, 128], [160, 112], [160, 92]], 6, '#7a6240'); kropka(g, 160, 88, 6, 6.5, '#f0c4a0'); linia(g, [[222, 128], [236, 114], [240, 100]], 6, '#7a6240'); kropka(g, 241, 96, 6, 6.5, '#f0c4a0');
  glowaKrasnala(g, 199, 104, .55, {czapka: '#a8433a', mina: 'zdziwienie'});
   
  g.save(); g.translate(262, 62); g.rotate(.25);
  plama(g, gladka([[-20, -8], [20, -8], [22, 28], [44, 40], [48, 56], [-20, 56]]), '#6b4730', [-22, -10, 72, 68], {z: 6, tusz: 2.6, cienK: '#2f2030', swiatloK: '#a8805a'});
  plama(g, gladka([[-22, 56, 1], [48, 56, 1], [48, 62, 1], [-22, 62, 1]]), '#2a1c14', [-22, 54, 72, 10], {z: 4, tusz: 2});
  plama(g, gladka([[-22, -8], [-18, -16], [18, -16], [22, -8]]), '#dcd3b8', [-22, -18, 44, 12], {z: 3, tusz: 2});
  plama(g, gladka([[-20, -12], [-26, -34], [-12, -48], [10, -50], [24, -36], [22, -12]]), '#7a8444', [-26, -52, 52, 42], {z: 3, tusz: 2.6, cienK: '#3a4a30', swiatloK: '#b4bf70'});
  for (const s of [-1, 1]) { kropka(g, s * 11, -48, 7, 7, '#e1b73c'); kropka(g, s * 11, -47, 2.6, 4.6, '#17110d'); kreska(g, elipsa(s * 11, -48, 7, 7), 1.4); }
  linia(g, [[-14, -28], [0, -22], [14, -28]], 2.4, '#4d3226'); for (const [x, y] of [[-8, -38], [6, -40], [14, -30], [-14, -34]]) kropka(g, x, y, 2.6, 2, '#a39a52'); g.restore();
  gwiazda(g, 236, 26, 7, '#ffe9a8'); gwiazda(g, 296, 100, 5, '#ffe9a8'); gwiazda(g, 226, 76, 4, '#fff3cf');
}
const PAM = new Map();
export const obrazKrasnale = () => { if (!PAM.has('o')) { const c = plotno(480, 300), g = c.getContext('2d'); g.lineJoin = 'round'; g.scale(1.5, 1.5); rysujKrasnale(g); PAM.set('o', c); } return PAM.get('o'); };
