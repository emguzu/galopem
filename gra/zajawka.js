 
 
 
const MIEDZY = 20, TRWA = 4;
export function zajawki(F, gra, {sp = 0} = {}) {
  const D = F.dymki, oryg = D.odznaka.bind(D); let rodzaj = 'karty', czeka = [], el = null, tH = 0, ost = -1e9;
  const odk = F.odkryj.bind(F); F.odkryj = (r, id) => { rodzaj = r; try { return odk(r, id); } finally { rodzaj = 'karty'; } };
  const KL = ['wZawodach', 'wPauzie', 'wFilmie', 'wWyborze', 'wZerze'];
  const wolno2 = () => { const b = document.body.classList, h = document.querySelector('.hud')?.classList; return !gra.zajeta && !F.zajeta && !D.dlg && !D.film && !gra.Z && !gra.wigilia?.m && !F.rytm && !gra.zero?.zajeta && !KL.some(k => b.contains(k) || h?.contains(k) || D.r.classList.contains(k)); };
  const wolno = () => gra.stan === 'jazda' && !D.zajete && !D.gora.childElementCount && wolno2();
  const chowaj = () => { clearTimeout(tH); if (!el) return; const e = el; el = null; e.classList.add('znika'); setTimeout(() => e.remove(), 400); };
  const pokaz = L => {
    const o = L.at(-1), n = L.length, e = document.createElement('button'); e.className = 'zajawka'; e.type = 'button'; e.setAttribute('aria-label', o._tekst + ', otwórz');
    const ik = document.createElement('span'); ik.className = 'zaj-ik'; if (o.obraz) { const c = document.createElement('canvas'); c.width = o.obraz.width; c.height = o.obraz.height; c.getContext('2d').drawImage(o.obraz, 0, 0); ik.append(c); }
    const t = document.createElement('span'); t.className = 'zaj-t'; t.textContent = o._tekst + (n > 1 ? ' +' + (n - 1) : ''); e.append(ik, t);
    e.addEventListener('click', ev => { ev.stopPropagation(); chowaj(); o.klik?.(); }); D.r.append(e); el = e; ost = performance.now() / 1000; tH = setTimeout(chowaj, TRWA * 1000);
  };
  D.odznaka = o => {
    if (!o.klik) return oryg(o); o._tekst = o.tytul || (rodzaj === 'karty' ? 'Nowa roślina' : 'Nowa ciekawostka'); if (czeka.length > 3) czeka.shift(); czeka.push(o);
  };
  const iv = setInterval(() => { if (el && !wolno2()) chowaj(); if (!czeka.length || el) return; if (performance.now() / 1000 - ost < MIEDZY || !wolno()) return; const L = czeka; czeka = []; pokaz(L); }, 400);
  return () => { clearInterval(iv); chowaj(); D.odznaka = oryg; F.odkryj = odk; };
}
