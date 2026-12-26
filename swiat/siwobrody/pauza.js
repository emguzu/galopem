 
import {AKCJE} from './teksty.js';
export function wepnij(gra, S) {
  const hud = gra.hud || gra.zero?.hud; if (!hud?.pauza || hud.pauzaSb) return; hud.pauzaSb = true; const p0 = hud.pauza;
  hud.pauza = function (...a) {
    const w = p0.apply(this, a);
    try {
      if (S.ile() > 0 && !a[1]) { const wiersz = [...document.querySelectorAll('.rzad')].find(r => [...r.querySelectorAll('button')].some(b => /Tajemnice/.test(b.textContent))); if (wiersz && !wiersz.querySelector('.sb-mapa')) { const t = [...wiersz.querySelectorAll('button')].find(b => /Tajemnice/.test(b.textContent)), b = t.cloneNode(false); b.className = (t.className || '') + ' sb-mapa'; b.textContent = AKCJE.mapa; b.type = 'button'; b.onclick = e => { e.stopPropagation(); S.mapa({}); }; b.addEventListener('pointerup', e => e.stopPropagation()); t.after(b); } }
    } catch (e) { console.warn('siwobrody pauza', e); }
    return w;
  };
}
