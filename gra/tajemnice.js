 
 
 
const KLUCZ = 'mania3d.tajemnice';
export function tajemnice(gra, hud, pauza, Q) {
  const wymus = Q.get('tajemnice') === '1', bez = ['cicho', 'reczne', 'bot', 'od_razu', 'x', 'bez_tajemnic'].some(k => Q.has(k));
  let bylo = false; try { bylo = !!localStorage.getItem(KLUCZ); } catch {   }
  if (!wymus && (bylo || bez)) return;
  const B = document.body; let spokoj = 0, jazda = 0;
  const wolne = () => gra.stan === 'jazda' && !gra.Z && !gra.zajeta && !gra.dom?.wl && !gra.op?.zajeta && !gra.op?.film && !gra.kamera?.film && !document.querySelector('.dodaj, .lad:not(.gotowe)') && !B.classList.contains('wWyborze') && gra.calosc !== false && gra.zycie?.opcje?.wolno?.() !== false;
  const id = setInterval(() => {
    if (gra.stan === 'jazda') jazda += .4; spokoj = wolne() ? spokoj + .4 : 0; if (jazda < 10 || spokoj < 2.4) return;  
    clearInterval(id); pauza(true); if (gra.stan !== 'pauza') { setTimeout(() => tajemnice(gra, hud, pauza, Q), 4000); return; }  
    try { localStorage.setItem(KLUCZ, '1'); } catch {   } hud.tajemnice(() => pauza(false), 'Ruszamy!');
  }, 400);
}
