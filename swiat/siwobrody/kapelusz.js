 
import {gladka, elipsa, plama, kreska, plotno, TUSZ} from '../../fabula/rysunki.js';
let PAM = null;
export const obrazKapelusz = () => {
  if (PAM) return PAM; const c = plotno(480, 300), g = c.getContext('2d'); g.lineJoin = 'round'; g.scale(1.5, 1.5);
  const q = g.createLinearGradient(0, 0, 0, 200); q.addColorStop(0, '#1d2b5c'); q.addColorStop(1, '#3b5a8a'); g.fillStyle = q; g.fillRect(0, 0, 320, 200);
  for (const [x, y, r] of [[40, 34, 7], [262, 28, 9], [286, 80, 5], [70, 90, 4], [210, 46, 4]]) { g.save(); g.translate(x, y); g.fillStyle = '#fff2a8'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, d = i % 2 ? r * .3 : r; g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.fill(); g.restore(); }
  plama(g, gladka([[40, 126], [80, 150], [160, 158], [240, 150], [282, 126], [250, 110], [160, 100], [70, 110]]), '#2a2530', [40, 100, 244, 60], {z: 4, tusz: 2.8, cienK: '#120e18', swiatloK: '#5a4f6a'});
  plama(g, gladka([[70, 120], [96, 60], [160, 40], [224, 60], [250, 120], [160, 132]]), '#342d3c', [70, 40, 180, 92], {z: 8, tusz: 2.8, cienK: '#120e18', swiatloK: '#6a5f7c'});
  plama(g, gladka([[40, 126], [62, 80], [94, 66], [100, 120], [70, 140]]), '#2a2530', [40, 66, 60, 74], {z: 3, tusz: 2.6, cienK: '#120e18'}); plama(g, gladka([[282, 126], [260, 80], [226, 66], [220, 120], [250, 140]]), '#2a2530', [220, 66, 62, 74], {z: 6, tusz: 2.6, cienK: '#120e18'});
  g.save(); g.strokeStyle = '#e0b84c'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(74, 118); g.quadraticCurveTo(160, 134, 246, 118); g.stroke(); g.restore();
  g.fillStyle = '#f4efe0'; g.fill(elipsa(160, 96, 14, 16)); g.fillStyle = TUSZ; for (const s of [-1, 1]) g.fill(elipsa(160 + s * 5.5, 94, 3.2, 4)); g.fill(elipsa(160, 102, 2, 2.6)); kreska(g, elipsa(160, 96, 14, 16), 1.8);
  return PAM = c;
};
