 
 
import {nagrobek} from './grob.js';
import {GROBY} from './groby_dane.js';
const WYGLAD = {
  fred_odi: {napis: 'Fred i Odi. Dobre psy.', lapy: 2, pole: [318, 200], pismo: 47, wiersz: 133, sl: .8, szer: .86, wys: .45, f1: 2.4, f2: .7, kam: '#bba89b', tlo: '#dacbbb', lampka: [1.5, -.3], paprocie: [[1.05, .42, .95], [-1.0, .34, 1.1], [-.3, .72, .75]],
    kwiaty: [[-.8, -.5, '#f3d778', 4], [-.42, -.72, '#f4eef0', 4], [.02, -.86, '#8fa6dc', 4], [.42, -.74, '#f3d778', 3], [.78, -.5, '#f4eef0', 4], [1.0, -.08, '#8fa6dc', 3], [-1.05, .02, '#8fa6dc', 3]]},
  koda_pompon: {napis: 'Koda i Pompon. Dobre psy.', lapy: 2, pole: [340, 226], pismo: 38, wiersz: 146, sl: .9, szer: .84, wys: .5, f1: 4.1, f2: 3.6, kam: '#a9aca4', tlo: '#cfccc0', lampka: [-1.5, -.35], paprocie: [[.98, .4, 1.1], [-.95, .45, .85]],
    kwiaty: [[-.76, -.52, '#dd8f9e', 4], [-.36, -.76, '#f4eef0', 4], [.1, -.88, '#e9b3a2', 3], [.5, -.72, '#f4eef0', 4], [.84, -.44, '#dd8f9e', 4], [-1.02, -.02, '#f6f1e4', 3], [1.02, .02, '#e9b3a2', 3]]},
  lusia: {napis: 'Lusia. Zawsze w ogrodzie.', lapy: 1, pole: [262, 212], pismo: 62, wiersz: 152, sl: .95, szer: .58, wys: .4, f1: 5.4, f2: 1.2, kam: '#c4b9a2', tlo: '#ddd3bf', lampka: [1.22, -.45], paprocie: [[-.78, .42, .7]],
    kwiaty: [[-.66, -.42, '#f4b8c8', 4], [-.34, -.68, '#ffffff', 4], [.04, -.8, '#f4b8c8', 4], [.4, -.68, '#c9a6d8', 4], [.68, -.4, '#ffffff', 4], [.86, .02, '#f4b8c8', 3], [-.88, .05, '#c9a6d8', 4], [.6, .5, '#ffffff', 3]]},
};
export default H => { const W = GROBY.map(g => nagrobek(H, {klucz: 'grob_' + g.id, ...g, ...WYGLAD[g.id]})); return {siatki: W.flatMap(w => w.siatki), aktualizuj: (...a) => { for (const w of W) w.aktualizuj(...a); }}; };
