 
 
 
export const PLANSZE = {aleja: {c: .33, cy: .52, tlo: '#642d18', tyt: 'prawo'}, ognisko: {c: .57, cy: .4, tlo: '#172849'}, motocross: {c: .52, cy: .45, tlo: '#ec6557', tyt: 'dol'}, pergola: {c: .67, cy: .5, tlo: '#8f927c', tyt: 'dol'}, osada: {c: .5, cy: .6, tlo: '#54969f'}, postacie: {c: .5, cy: .5, tlo: '#f9f0de'}};
const ROZ = {kuznia: 'pergola', motor: 'motocross', hubertus: 'aleja', na_cypel: 'osada', wyscig: 'aleja', ognisko: 'ognisko', wolna_droga: 'ognisko', swobodnie: 'aleja'}, TRASY = {wyprawa: 'osada', parkur: 'pergola', lasek: 'aleja', jezioro: 'aleja', owce: 'aleja', hubertus: 'aleja', motocross: 'motocross'};
export const planszaRozdzialu = id => ROZ[id] || null, planszaTrasy = id => TRASY[id] || null, adresPlanszy = n => new URL(`../plansze/${n}${globalThis.lekko?.LEKKO ? '_960' : ''}.webp`, import.meta.url).href;
const PAM = new Map();  
export function wczytajPlansze(n) {
  if (!PLANSZE[n]) return Promise.resolve(null); let q = PAM.get(n); if (q) { PAM.delete(n); PAM.set(n, q); return q.p; }
  const i = new Image(); i.alt = ''; i.draggable = false; i.src = adresPlanszy(n); q = {i, jest: false}; q.p = i.decode().then(() => { q.jest = true; return i; }, () => { PAM.delete(n); return null; }); PAM.set(n, q); if (PAM.size > 3) PAM.delete(PAM.keys().next().value); return q.p;
}
export function dolozPlansze(gdzie, n) {
  const P = PLANSZE[n], s = {t: 0, od: false}; if (!P) return s; const r = document.createElement('div'), w = document.createElement('div'); r.className = 'pl'; r.setAttribute('aria-hidden', 'true'); r.append(w); r.style.setProperty('--c', P.c); r.style.setProperty('--cy', P.cy); r.style.background = P.tlo;
  const pokaz = i => { if (!i) return; w.append(i.isConnected ? i.cloneNode() : i); if (s.od) r.style.transition = 'none'; else void r.offsetWidth; r.classList.add('jest'); s.t = performance.now(); }, p = wczytajPlansze(n), q = PAM.get(n); gdzie.prepend(r); s.od = !!q?.jest; if (P.tyt) gdzie.classList.add('pl-' + P.tyt); if (s.od) pokaz(q.i); else p.then(pokaz); return s;
}
