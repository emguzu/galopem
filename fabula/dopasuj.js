 
 
 
 
import {gdzie} from './mapa_pomoc.js';
const MIEJSCE = ['drzewo', 'obiekt', 'pomost', 'droga', 'trasa', 'woda', 'nasadzenie', 'miejsce', 'x'], miejsce = q => !('cel' in q) && !('typ' in q) && MIEJSCE.some(k => k in q), obiekt = q => q && typeof q === 'object' && !Array.isArray(q);
export function dopasuj(dane, M, opcje = {}) {
  const braki = new Set(), nie = q => obiekt(q) && !!q.tylko && opcje[q.tylko] === false;
  const idz = q => {
    if (Array.isArray(q)) return q.filter(w => !nie(w) && !(Array.isArray(w) && w.some(nie))).map(idz);
    if (!obiekt(q)) return q;
    if (q.inaczej) {
      const {inaczej, ...o} = q;
      if (miejsce(o)) { if (gdzie(M, o)) return idz(o); braki.add(o.obiekt ? 'obiekt ' + o.obiekt : JSON.stringify(o)); return idz(inaczej); }
      if (o.cel?.trasa) { if (opcje.konkurencje?.includes(o.cel.trasa) || M.trasy.some(t => t.id === o.cel.trasa && t.splajn)) return idz(o); braki.add('trasa ' + o.cel.trasa); return idz({...o, ...inaczej}); }
    }
    return Object.fromEntries(Object.entries(q).filter(([k]) => k !== 'tylko').map(([k, v]) => [k, idz(v)]));
  };
  return {dane: idz(dane), braki: [...braki]};
}
 
export function zloz({historia, scenki, osada, skarby, zielnik, zielnikBaza}) {
  return {historia, scenki, osada: {...osada, karty: [...osada.karty.map(k => ({...k, dzial: 'miejsca'})), ...skarby.karty.map(k => ({r: 0, ...k, dzial: 'skarby'}))]},
    zielnik: {...zielnikBaza, karty: [...zielnikBaza.karty.map(k => ({...k, ...zielnik.zmien[k.id]})), ...zielnik.dodaj]}};
}
 
export function nagrody(historia, etap, krok = 0) {
  const W = []; for (const e of historia.etapy) for (let i = 0; i < e.kroki.length; i++) { if (e.id === etap && i >= krok) return W; if (e.kroki[i].nagroda) W.push(...[e.kroki[i].nagroda].flat()); } return W;
}
