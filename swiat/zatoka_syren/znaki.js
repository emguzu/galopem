 
 
const TUSZ = '#2b2036', SKORA = '#f0c6a6', CEG = '#c4472d', PAP = '#fff8e8', ZOL = '#f3c13a', {PI, cos, sin} = Math;
const P = (g, f) => { g.beginPath(); f(g); };
 
const k = (g, kol, f, w = 5) => { P(g, f); if (kol) { g.fillStyle = kol; g.fill(); } if (w) { g.strokeStyle = TUSZ; g.lineWidth = w; g.stroke(); } };
const li = (g, f, w = 5, kol = TUSZ) => { P(g, f); g.strokeStyle = kol; g.lineWidth = w; g.stroke(); };
const ko = (g, x, y, a, b, kol, w = 5, o = 0) => k(g, kol, q => q.ellipse(x, y, a, b, o, 0, 7), w);
const fale = (g, x, y, r, n, kol = TUSZ, a = .75, w = 6) => { for (let i = 0; i < n; i++) li(g, q => q.arc(x, y, r + i * 11, -a, a), w, kol); };
const strzalka = (g, x, y, kat, d = 26, kol = CEG) => { g.save(); g.translate(x, y); g.rotate(kat); k(g, kol, q => { q.moveTo(-d / 2, -5); q.lineTo(2, -5); q.lineTo(2, -14); q.lineTo(d / 2 + 6, 0); q.lineTo(2, 14); q.lineTo(2, 5); q.lineTo(-d / 2, 5); q.closePath(); }, 4); g.restore(); };
const buzia = (g, x, y, r, co) => { ko(g, x, y, r, r * 1.05, SKORA); for (const s of [-1, 1]) ko(g, x + s * r * .38, y - r * .18, r * .1, r * .14, TUSZ, 0); if (co === 'krzyk') ko(g, x, y + r * .42, r * .26, r * .3, '#7a2436', 3.5); if (co === 'usmiech') li(g, q => q.arc(x, y + r * .2, r * .36, .3, PI - .3), 4); };
const kapelusz = (g, x, y, s) => { k(g, '#8a7a3c', q => { q.moveTo(x - 27 * s, y); q.quadraticCurveTo(x, y + 9 * s, x + 27 * s, y); q.quadraticCurveTo(x + 13 * s, y - 4 * s, x + 13 * s, y - 15 * s); q.quadraticCurveTo(x, y - 24 * s, x - 13 * s, y - 15 * s); q.quadraticCurveTo(x - 13 * s, y - 4 * s, x - 27 * s, y); }, 4.5); };
const serce = (g, x, y, s, kol = CEG) => k(g, kol, q => { q.moveTo(x, y + 26 * s); q.bezierCurveTo(x - 46 * s, y - 6 * s, x - 22 * s, y - 36 * s, x, y - 12 * s); q.bezierCurveTo(x + 22 * s, y - 36 * s, x + 46 * s, y - 6 * s, x, y + 26 * s); });
const lodz = (g, y = 62) => { k(g, '#b98a5a', q => { q.moveTo(12, y); q.lineTo(88, y); q.quadraticCurveTo(80, y + 25, 64, y + 25); q.lineTo(32, y + 25); q.quadraticCurveTo(18, y + 25, 12, y); }); li(g, q => { q.moveTo(20, y + 9); q.lineTo(80, y + 9); }, 3); };

export const RYS = {
  palec(g) { buzia(g, 50, 46, 36); li(g, q => { q.moveTo(41, 63); q.quadraticCurveTo(50, 60, 59, 63); }, 4); k(g, '#f7d8bc', q => { q.roundRect(44, 48, 13, 34, 6); }, 4.5); k(g, '#f7d8bc', q => { q.roundRect(33, 72, 38, 24, 10); }, 4.5); },
  wolaj(g) { buzia(g, 36, 50, 29, 'krzyk'); for (const s of [-1, 1]) k(g, '#f7d8bc', q => q.ellipse(36 + s * 20, 64, 7, 14, s * .5, 0, 7), 4); fale(g, 58, 56, 12, 3, CEG, .7, 6.5); },
  przepraszam(g) { serce(g, 40, 52, 1.12); fale(g, 62, 50, 14, 2, TUSZ, .6, 6); },
  wsiadz(g) { lodz(g); strzalka(g, 50, 32, PI / 2, 34); },
  wyjdz(g) { lodz(g, 64); strzalka(g, 60, 34, -PI / 5, 44, '#5f9fb8'); },
  dotknij(g) { li(g, q => q.ellipse(50, 78, 38, 11, 0, 0, 7), 5, '#3f8fa0'); k(g, '#ef7a5c', q => { q.moveTo(22, 56); for (let i = 0; i <= 8; i++) { const a = PI + PI * i / 8, r = i % 2 ? 36 : 31; q.lineTo(50 + cos(a) * r, 54 + sin(a) * r * .95); } q.closePath(); }); for (let i = 0; i < 6; i++) li(g, q => { q.moveTo(27 + i * 9.2, 57); q.lineTo(28 + i * 8.8, 78); }, 5); },
  zelazko(g) { k(g, '#8fb0c8', q => { q.moveTo(8, 78); q.quadraticCurveTo(12, 46, 46, 44); q.lineTo(80, 44); q.lineTo(88, 78); q.closePath(); }); k(g, '#5b6f86', q => q.rect(8, 76, 80, 9), 4); li(g, q => { q.moveTo(42, 44); q.quadraticCurveTo(42, 22, 60, 22); q.quadraticCurveTo(80, 22, 78, 44); }, 13); li(g, q => { q.moveTo(42, 44); q.quadraticCurveTo(42, 22, 60, 22); q.quadraticCurveTo(80, 22, 78, 44); }, 5, CEG); for (const x of [16, 28]) li(g, q => { q.moveTo(x, 40); q.bezierCurveTo(x - 7, 32, x + 7, 26, x, 16); }, 4, '#7f93a6'); },
  pszczola(g) { for (const [x, o] of [[42, -.5], [58, .35]]) ko(g, x, 28, 13, 21, '#e6f4fa', 4, o); ko(g, 50, 58, 33, 24, ZOL); g.save(); P(g, q => q.ellipse(50, 58, 31, 22, 0, 0, 7)); g.clip(); g.fillStyle = TUSZ; for (const x of [45, 62]) g.fillRect(x, 30, 9, 60); g.restore(); ko(g, 31, 53, 3.6, 4.6, TUSZ, 0); li(g, q => q.arc(29, 60, 7, .3, 2), 3.5); li(g, q => { q.moveTo(26, 38); q.quadraticCurveTo(18, 30, 14, 32); }, 4); li(g, q => { q.moveTo(83, 58); q.lineTo(93, 58); }, 5); },
  rybak(g) { li(g, q => { q.moveTo(66, 78); q.quadraticCurveTo(78, 40, 92, 14); }, 5, '#7a4b34'); li(g, q => { q.moveTo(92, 14); q.lineTo(93, 52); }, 2.5); k(g, '#4a7fae', q => { q.moveTo(14, 96); q.quadraticCurveTo(16, 66, 42, 66); q.quadraticCurveTo(68, 66, 70, 96); q.closePath(); }); buzia(g, 42, 46, 21, 'usmiech'); kapelusz(g, 42, 32, 1.05); },
  zguba(g, co) { g.save(); g.translate(-6, 12); g.scale(.86, .86); buzia(g, 34, 46, 21, 'usmiech'); kapelusz(g, 34, 32, 1.05); k(g, '#4a7fae', q => { q.moveTo(8, 100); q.quadraticCurveTo(10, 68, 34, 68); q.quadraticCurveTo(58, 68, 60, 100); q.closePath(); }); g.restore(); g.save(); g.translate(50, 34); g.scale(.5, .5); RYS[co](g); g.restore(); },
  kalosz(g) { k(g, ZOL, q => { q.moveTo(26, 6); q.lineTo(60, 6); q.lineTo(60, 56); q.quadraticCurveTo(92, 58, 94, 82); q.lineTo(26, 82); q.closePath(); }, 9); k(g, '#7a4b34', q => q.rect(24, 80, 72, 12), 7); },
  czajnik(g) { li(g, q => q.arc(46, 40, 30, PI, 0), 10, '#7a4b34'); k(g, '#4a7fae', q => { q.moveTo(70, 62); q.quadraticCurveTo(86, 60, 90, 38); q.lineTo(98, 40); q.quadraticCurveTo(96, 74, 72, 80); q.closePath(); }, 8); ko(g, 46, 66, 34, 28, '#4a7fae', 9); k(g, '#eee3cf', q => q.ellipse(46, 42, 24, 8, 0, 0, 7), 7); },
  wioslo(g) { g.save(); g.translate(50, 50); g.rotate(.6); k(g, '#b98a5a', q => q.rect(-6, -10, 12, 62), 8); k(g, '#f1e4c6', q => q.roundRect(-18, -56, 36, 52, 14), 9); g.restore(); }};

 
export function ikona(co, n = 96) { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.scale(n / 100, n / 100); g.lineCap = g.lineJoin = 'round'; RYS[co]?.(g); return c; }
 
export const IKONY = {nixe_wsiadz: 'wsiadz', nixe_wyjdz: 'wyjdz', nixe_cicho: 'palec', nixe_hop: 'wolaj', nixe_przepraszam: 'przepraszam', nixe_kamien: 'dotknij'};
 
export function ozdob(b, id) {
  const co = IKONY[id]; if (!co || b.dataset.nixe === id) return b; b.dataset.nixe = id; const c = ikona(co), maly = id === 'nixe_wyjdz', napis = b.textContent.replace(/Esc|Enter/g, '').trim(); Object.assign(c.style, {width: maly ? '34px' : '40px', height: maly ? '34px' : '40px', display: 'inline-block', verticalAlign: 'middle', margin: maly ? '0' : '-6px 9px -5px -5px', position: 'relative', pointerEvents: 'none'}); c.setAttribute('aria-hidden', 'true');
  if (maly) { b.setAttribute('aria-label', napis); b.title = napis; for (const q of [...b.childNodes]) if (q.nodeType === 3 || q.tagName === 'SMALL') q.remove(); b.classList.add('nixe-wyjdz'); b.append(c); } else { const t = [...b.childNodes].find(q => q.nodeType === 3); t ? t.before(c) : b.prepend(c); } return b;
}

 
export const POLA = ['zelazko', 'pszczola', 'rybak', 'pszczola_lot', 'wolaj', 'kalosz', 'czajnik', 'wioslo'];
export function plansza(n = 256) {
  const c = document.createElement('canvas'); c.width = 4 * n; c.height = 2 * n; const g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round';
  POLA.forEach((co, i) => { g.save(); g.translate(i % 4 * n, (i / 4 | 0) * n); g.scale(n / 100, n / 100); if (co === 'pszczola_lot') { g.translate(6, 6); g.scale(.88, .88); RYS.pszczola(g); g.restore(); return; }
    k(g, PAP, q => { for (let j = 0; j < 9; j++) { const a = j / 9 * 2 * PI + .2; q.moveTo(50 + cos(a) * 30 + 14, 45 + sin(a) * 27); q.arc(50 + cos(a) * 30, 45 + sin(a) * 27, 14, 0, 7); } }, 6); ko(g, 50, 45, 36, 33, PAP, 0); ko(g, 22, 86, 6, 5, PAP, 3.5); ko(g, 11, 94, 3.2, 2.8, PAP, 3);
    g.translate(22, 16); g.scale(.57, .57); ['kalosz', 'czajnik', 'wioslo'].includes(co) ? RYS.zguba(g, co) : RYS[co](g); g.restore(); }); return c;
}
