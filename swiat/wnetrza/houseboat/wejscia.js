
import {doSwiata, naPlan, obrotY, P, ZD, TRAP, DRAB} from './plan.js';
export {doSwiata, zSwiata, naPlan, katX, obrotY} from './plan.js';
const pkt = (u, v, z, k) => ({p: doSwiata(u, v, z), obrotY: obrotY(k), plan: naPlan(u, v)});
let pliki = null; const przygotuj = () => pliki ||= Promise.all([import('./houseboat.js'), import('./obsluga.js')]).catch(e => { pliki = null; throw e; });

export const NA_BRZEGU = [36.2, 178.4, 2.6];

const wczytaj = async g => { const [m, b] = await przygotuj(), w = m.stworzHouseboat({gra: g, znalezione: zapisH.czytaj().zn}); try { await w.przygotujObraz(g.r, g.kam, g.scena); } catch {  } w.Obsluga = b.ObslugaHouseboatu; return w; };
const we = (id, nazwa, guzik, s, wej, wyj) => ({id, budynek: 'houseboat', nazwa, guzik, srodek: doSwiata(...s), plan: naPlan(s[0], s[1]), promien: 1.8, wej: pkt(...wej), wyj: pkt(...wyj), skrzydla: [], tu: true, konNa: NA_BRZEGU, przygotuj, wczytaj});

export const NA_KLADCE = {x: 8.7, y: 181.7, kat: -6.5 * Math.PI / 180};
export const WEJSCIA = [
  we('houseboat', 'Dom na wodzie', 'Do środka', [2.95, -1.1, P], [1.0, -.75, P, 0], [3.7, -.95, P, 0]),
  we('houseboat_dach', 'Drabina na dach', 'Na dach', [4.95, 1.2, P], [DRAB.na[0], .9, ZD, 0], [4.95, .85, P, 0]),
  we('houseboat_poklad', 'Trapik', 'Na łódkę', [-1.6, -3.0, P], [TRAP[0], TRAP[1], P, 0], [-1.6, -3.9, .4, 180])];
const KL = 'mania3d.houseboat';
export const zapisH = {czytaj() { try { const s = JSON.parse(localStorage.getItem(KL)); return {zn: Array.isArray(s?.zn) ? s.zn : [], ryby: Math.max(0, s?.ryby | 0), kalosz: !!s?.kalosz, macha: Math.max(0, s?.macha | 0)}; } catch { return {zn: [], ryby: 0, kalosz: false, macha: 0}; } }, zapisz(s) { try { localStorage.setItem(KL, JSON.stringify(s)); } catch {  } }};
/** strona albumu "Dziennik pokladowy": po cichu, takze gdy opowiesc wlaczy sie pozniej */
export function doAlbumu(F) { if (!F?.stan?.osada || F.stan.osada.s_dziennik || !zapisH.czytaj().zn.includes('dziennik') || !F.dane?.osada?.karty.some(k => k.id === 's_dziennik')) return false; F.stan.osada.s_dziennik = 1; F.zapis?.zapisz(); return true; }
if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') setInterval(() => doAlbumu(window.gra?.op?.F), 5000);

export const buja = g => g?.zap?.ust?.kolysz ?? !matchMedia('(prefers-reduced-motion: reduce)').matches;
