
import {doSwiata, naPlan, obrotY} from './plan.js';
export {doSwiata, zSwiata, naPlan, katX, obrotY, KAT, Z0} from './plan.js';
const pkt = (u, v, z, k) => ({p: doSwiata(u, v, z), obrotY: obrotY(k), plan: naPlan(u, v)});
let pliki = null; const przygotuj = () => pliki ||= Promise.all([import('./kuznia.js'), import('./obsluga.js')]).catch(e => { pliki = null; throw e; });

export const WEJSCIA = [
  {id: 'kuznia', budynek: 'kuznia', nazwa: 'Kuźnia', guzik: 'Do kuźni', srodek: doSwiata(2.65, 0), plan: naPlan(2.65, 0), promien: 1.9, wej: pkt(2.62, 1.3, 0, 82), wyj: pkt(2.65, -1.25, 0, -90), skrzydla: [], tu: true, przygotuj},
  {id: 'kuznia_piwnica', budynek: 'kuznia', nazwa: 'Klapa do piwnicy', guzik: 'Pod klapę', srodek: doSwiata(4.4, -1.4), plan: naPlan(4.4, -1.4), promien: 1.3, wej: pkt(4.25, .85, -3.06, 125), wyj: pkt(4.75, -2.0, 0, -90), skrzydla: [], tu: true, przygotuj}];

export function przyDrzwiach(p, zapas = 0) { let n = null, m = 1e9; for (const w of WEJSCIA) { const d = Math.hypot(p.x - w.srodek.x, p.z - w.srodek.z); if (d < w.promien + zapas && Math.abs(p.y - w.srodek.y) < 1.6 && d < m) { m = d; n = w; } } return n; }
/** o: {pora: 'dzien' | 'wieczor' | 'jesien', jakosc, renderer, scena, kamera, kowal: czy kowal jest w srodku, podkowy: ile juz wisi} */
export async function wczytajKuznie(o = {}) { const [m, b] = await przygotuj(), w = m.stworzKuznie(o); try { await w.przygotujObraz(o.renderer, o.kamera, o.scena); } catch {  } w.Obsluga = b.ObslugaKuzni; return w; }


export const kowalNaDworze = g => !!(g.zero?.stan === 1 || g.zero?.zajeta || g.op?.wl && (g.op.akt?.has('kowal') || /kow|kuzn/.test(JSON.stringify(g.op.F?.celTeraz?.gdzie || ''))));
const KL = 'mania3d.kuznia';
export const zapisK = {czytaj() { try { const s = JSON.parse(localStorage.getItem(KL)); return {podkowy: Math.max(0, s?.podkowy | 0), zn: Array.isArray(s?.zn) ? s.zn : []}; } catch { return {podkowy: 0, zn: []}; } }, zapisz(s) { try { localStorage.setItem(KL, JSON.stringify(s)); } catch {  } }};
/** strona albumu "Skrytka pod kuznia": po cichu, takze gdy opowiesc wlaczy sie pozniej */
export function doAlbumu(F) { if (!F?.stan?.osada || F.stan.osada.s_skrytka || !zapisK.czytaj().zn.includes('wzory') || !F.dane?.osada?.karty.some(k => k.id === 's_skrytka')) return false; F.stan.osada.s_skrytka = 1; F.zapis?.zapisz(); return true; }
