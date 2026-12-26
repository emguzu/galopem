 
import {rysujMape, MAPA_W, MAPA_H} from './mapa.js';
import {MAPA} from './teksty.js';
const STYL = `.sb-tlo{position:fixed;inset:0;z-index:2147480002;display:flex;align-items:center;justify-content:center;background:#140f1ea8;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));box-sizing:border-box;opacity:0;transition:opacity .45s;touch-action:manipulation}.sb-tlo.on{opacity:1}
.sb-karta{display:flex;flex-direction:column;gap:8px;align-items:center;max-width:min(760px,100%);max-height:100%;box-sizing:border-box;background:#f4e7cc;color:#2b2036;border:3px solid #2b2036;border-radius:14px 22px 16px 24px;padding:12px 16px;box-shadow:0 8px 0 #2b203655;font:500 18px/1.4 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;overflow:auto;transform:translateY(14px) rotate(-.6deg);transition:transform .6s cubic-bezier(.2,.8,.3,1)}.sb-tlo.on .sb-karta{transform:none}
.sb-karta small{font-weight:700;color:#c4472d;letter-spacing:.04em;text-transform:uppercase;font-size:13px}.sb-karta h2{margin:0;font-size:24px;line-height:1.1}.sb-karta p{margin:2px 0;text-align:center}
.sb-karta canvas{width:100%;height:auto;max-height:52vh;border:2.5px solid #2b2036;border-radius:8px;background:#e9d6a8;display:block;object-fit:contain}
.sb-karta .sb-dop{font-style:italic;font-size:20px;color:#9a2a1a;margin-top:2px}
.sb-list{max-width:min(520px,100%);background:#f1dfb4;background-image:repeating-linear-gradient(#f1dfb400 0 27px,#2b203318 27px 28px);transform:translateY(14px) rotate(1.4deg)}.sb-list p{text-align:left;width:100%}.sb-list .sb-pod{text-align:right;font-style:italic;font-size:22px;font-weight:700}
.sb-karta button{margin-top:4px;min-height:52px;min-width:130px;font:700 20px/1 inherit;font-family:inherit;color:#fff7e6;background:#c4472d;border:3px solid #2b2036;border-radius:12px;padding:8px 20px;box-shadow:0 4px 0 #2b2036;cursor:pointer;touch-action:manipulation}.sb-karta button:active{transform:translateY(3px);box-shadow:0 1px 0 #2b2036}
@media (max-width:640px),(max-height:430px){.sb-karta{font-size:15px;line-height:1.3;gap:5px;padding:8px 12px}.sb-karta h2{font-size:19px}.sb-karta canvas{max-height:46vh}.sb-karta button{min-height:46px;min-width:110px;font-size:18px;padding:6px 16px}.sb-list p{font-size:16px}}`;
const stylDodaj = () => { if (!document.getElementById('sb-styl')) document.head.append(Object.assign(document.createElement('style'), {id: 'sb-styl', textContent: STYL})); };
const el = (t, kl, tekst) => { const e = document.createElement(t); if (kl) e.className = kl; if (tekst != null) e.textContent = tekst; return e; };
 
function okno(karta, przycisk, dalej, nazwa) {
  stylDodaj(); const t = el('div', 'sb-tlo'), b = el('button', '', przycisk); b.type = 'button'; karta.append(b); t.append(karta); karta.setAttribute('role', 'dialog'); karta.setAttribute('aria-label', nazwa); document.body.append(t); requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('on')));
  let zam = false; const koniec = () => { if (zam) return; zam = true; removeEventListener('keydown', kl, true); t.classList.remove('on'); setTimeout(() => { t.remove(); dalej?.(); }, 420); }, kl = e => { if (e.key === 'Escape' || e.key === 'Enter') { e.stopPropagation(); e.preventDefault(); koniec(); } };
  b.addEventListener('click', koniec); addEventListener('keydown', kl, true); setTimeout(() => b.focus?.({preventScroll: true}), 700); return {zamknij: koniec, el: t};
}
 
export function pokazMape(gra, M, ma, {nowy = -1, krzyz = null, dalej = null, nad = null} = {}) {
  const k = el('div', 'sb-karta'), c = document.createElement('canvas'), n = ma.filter(Boolean).length; c.width = MAPA_W * 2; c.height = MAPA_H * 2; const g = c.getContext('2d'); g.scale(2, 2);  
  if (nad) k.append(el('small', '', nad)); k.append(el('h2', '', `${MAPA.tytul}: ${MAPA.licznik(n)}`), c); if (krzyz) k.append(el('p', 'sb-dop', MAPA.dopisek));
  const o = okno(k, MAPA.zamknij, dalej, MAPA.tytul); let t0 = performance.now() + 500, stop = false;
  const kl = () => { if (stop) return; const t = (performance.now() - t0) / 1100; rysujMape(g, gra, M, ma, {krzyz: t >= 1 ? krzyz : null, anim: t < 1 ? {n: nowy, t} : null}); if (t < 1) requestAnimationFrame(kl); };
  rysujMape(g, gra, M, nowy >= 0 ? ma.map((q, i) => i === nowy ? 0 : q) : ma, {krzyz: nowy < 0 ? krzyz : null}); if (nowy >= 0) setTimeout(() => requestAnimationFrame(kl), 520);
  const z0 = o.zamknij; o.zamknij = () => { stop = true; z0(); }; return o;
}
 
export function pokazList(linie, {dalej = null, przycisk = MAPA.zamknij, tytul = null} = {}) {
  const k = el('div', 'sb-karta sb-list'); if (tytul) k.append(el('small', '', tytul)); linie.forEach((q, i) => k.append(el('p', i === linie.length - 1 && linie.length > 1 ? 'sb-pod' : '', q))); return okno(k, przycisk, dalej, linie[0]);
}
export const jestOkno = () => !!document.querySelector('.sb-tlo, .kr-tlo, .kr-pomin');
