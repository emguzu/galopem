 
import {obrazKrasnale} from './rysunki.js';
import {LEGENDA, KARTA, KARTA_UI, SCENKA} from './teksty.js';
const STYL = `.kr-pomin{position:fixed;inset:0;z-index:2147480000;touch-action:none;-webkit-tap-highlight-color:transparent}
.kr-pomin small{position:absolute;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);font:600 14px/1.2 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;color:#f4e7cc;background:#2b2036b0;padding:6px 12px;border-radius:14px;opacity:0;transition:opacity .6s;pointer-events:none}.kr-pomin.widac small{opacity:.85}
.kr-tlo{position:fixed;inset:0;z-index:2147480001;display:flex;align-items:center;justify-content:center;background:#140f1e99;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));box-sizing:border-box;opacity:0;transition:opacity .5s}.kr-tlo.on{opacity:1}
.kr-karta{display:flex;gap:18px;align-items:stretch;max-width:min(900px,100%);max-height:100%;box-sizing:border-box;background:#f4e7cc;color:#2b2036;border:3px solid #2b2036;border-radius:14px 22px 16px 24px;padding:16px 18px;box-shadow:0 8px 0 #2b203655;font:500 18px/1.4 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;overflow:auto;transform:translateY(14px) rotate(-.6deg);transition:transform .6s cubic-bezier(.2,.8,.3,1)}.kr-tlo.on .kr-karta{transform:none}
.kr-karta .obr{flex:0 0 46%;display:flex;align-items:center}.kr-karta canvas{width:100%;height:auto;border:2.5px solid #2b2036;border-radius:8px;background:#1d2b5c;display:block}
.kr-karta .tr{flex:1;display:flex;flex-direction:column;gap:6px;min-width:0}.kr-karta small{font-weight:700;color:#c4472d;letter-spacing:.04em;text-transform:uppercase;font-size:13px}.kr-karta h2{margin:0;font-size:25px;line-height:1.1}.kr-karta p{margin:2px 0}
.kr-karta button{align-self:flex-end;margin-top:auto;min-height:52px;min-width:130px;font:700 20px/1 inherit;font-family:inherit;color:#fff7e6;background:#c4472d;border:3px solid #2b2036;border-radius:12px;padding:8px 20px;box-shadow:0 4px 0 #2b2036;cursor:pointer;touch-action:manipulation}.kr-karta button:active{transform:translateY(3px);box-shadow:0 1px 0 #2b2036}
@media (max-width:640px),(max-height:430px){.kr-karta{font-size:15px;line-height:1.3;gap:12px;padding:9px 12px}.kr-karta .obr{flex-basis:36%}.kr-karta h2{font-size:20px}.kr-karta p{margin:1px 0}.kr-karta button{min-height:46px;min-width:110px;font-size:18px;padding:6px 16px}}
@media (orientation:portrait) and (max-width:640px){.kr-karta{flex-direction:column}.kr-karta .obr{flex:none}}`;
const stylDodaj = () => { if (!document.getElementById('kr-styl')) document.head.append(Object.assign(document.createElement('style'), {id: 'kr-styl', textContent: STYL})); };

 
export function warstwaPomin(pomin) {
  stylDodaj(); const w = document.createElement('div'); w.className = 'kr-pomin'; w.append(Object.assign(document.createElement('small'), {textContent: SCENKA.pomin})); document.body.append(w);
  const t = setTimeout(() => w.classList.add('widac'), 2500), stop = e => { e.preventDefault(); e.stopPropagation(); }, f = e => { stop(e); pomin(); }, k = e => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { stop(e); pomin(); } };
  w.addEventListener('pointerdown', f); w.addEventListener('click', stop); w.addEventListener('touchstart', f, {passive: false}); addEventListener('keydown', k, true);
  return () => { clearTimeout(t); removeEventListener('keydown', k, true); w.remove(); };
}
 
export function pokazKarte(dalej) {
  stylDodaj(); const t = document.createElement('div'), k = document.createElement('div'), o = document.createElement('div'), tr = document.createElement('div'), c = document.createElement('canvas'), b = document.createElement('button');
  t.className = 'kr-tlo'; k.className = 'kr-karta'; o.className = 'obr'; tr.className = 'tr'; c.width = 480; c.height = 300; c.getContext('2d').drawImage(obrazKrasnale(), 0, 0); o.append(c);
  const nad = Object.assign(document.createElement('small'), {textContent: KARTA_UI.nad}), h = Object.assign(document.createElement('h2'), {textContent: KARTA.tytul}); tr.append(nad, h); for (const z of LEGENDA) tr.append(Object.assign(document.createElement('p'), {textContent: z}));
  b.textContent = KARTA_UI.dalej; b.type = 'button'; tr.append(b); k.append(o, tr); t.append(k); k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', KARTA.tytul); document.body.append(t); requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('on')));
  let zam = false; const koniec = () => { if (zam) return; zam = true; removeEventListener('keydown', kl, true); t.classList.remove('on'); setTimeout(() => { t.remove(); dalej?.(); }, 450); }, kl = e => { if (e.key === 'Escape' || e.key === 'Enter') { e.stopPropagation(); e.preventDefault(); koniec(); } };
  b.addEventListener('click', koniec); addEventListener('keydown', kl, true); setTimeout(() => b.focus?.({preventScroll: true}), 700);
  return {zamknij: koniec, el: t};
}
