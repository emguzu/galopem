 
 
import {wczytajDzieci, WZORY} from '../../postacie/dzieci.js'; import {dolozWzory} from './pula.js';
const PX = 147.708, PY = 158.892, R = Math.SQRT1_2, plan = (x, y) => [PX + R * (x + y), PY + R * (y - x)];  
export const KOSZULKA = '#d9a01f';
 
const A = x => [x, 14.86, .57, .16], B = x => [x, 15.45, .41, .16];
export const MIEJSCA = [A(1.62), A(-1.48), B(1.98), B(-1.84), A(2.3), A(-2.16), B(2.66), B(-2.52), A(2.98), A(-2.84), B(3.32), B(-3.2)];
 
export async function posadzDzieci(pl, wz, najwyzej = 99) {
  const L = (await wczytajDzieci()).slice(0, MIEJSCA.length); if (!L.length) return 0; await dolozWzory(wz, ...WZORY()); const [sx, sy] = plan(.1, 15.2);
  for (const d of L) { const n = 'dz_' + d.id; if (!wz.W[n]) continue; const nog = d.spodnie; pl.barwy[n] = {skora: d.skora, wlosy: d.wlosy, bluza: KOSZULKA, wstawka: KOSZULKA, rekaw: KOSZULKA, spodnie: nog, nogawka: nog, buty: d.buty === 'swoje' ? '#7a6148' : d.kolbuty, kask: d.kask, pasek: d.ozdoba === 'brak' ? KOSZULKA : d.kolOzdoby, dodatek: '#ffffff'}; pl.osoby[n] = {cialo: n}; }
  const Q = L.filter(d => pl.osoby['dz_' + d.id]).slice(0, najwyzej + 2  ), wys = d => ['maluch', 'maly', 'sredni', 'duzy', 'nastolatka'].indexOf(d.wzrost), mie = MIEJSCA.slice(0, Q.length).sort((a, b) => a[1] - b[1]);  
  const kto = Q.sort((a, b) => wys(b) - wys(a)).map((d, i) => { const [x, y, z, sie] = mie[i], mal = d.wzrost === 'maluch', [X, Y] = plan(x, y + (mal ? .2 : 0)); return {osoba: 'dz_' + d.id, x: X, y: Y, kat: 45 + (x > 0 ? 1 : -1) * 9, z, ...(mal ? {robi: 'stoi', stoi: true}   : {sie, robi: 'siedzi'}), rk: .42, l: (i * .37 + .11) % 1}; });
  pl.sceny.push({id: 'dzieci_na_schodach', srodek: [sx, sy], r: 75, rs: 5, najwyzej, naddatek: Math.min(9000, kto.length * 900), kto}); return kto.length;
}
