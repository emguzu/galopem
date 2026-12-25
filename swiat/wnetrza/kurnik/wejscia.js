
import * as S from '../../styl.js';
import {doSwiata, naPlan, obrotY, katX} from './plan.js';
const pkt = (u, v, z, k) => ({p: doSwiata(u, v, z), obrotY: obrotY(k), plan: naPlan(u, v)});
let pliki = null; const przygotuj = () => pliki ||= Promise.all([import('./kurnik.js'), import('./obsluga.js')]).catch(e => { pliki = null; throw e; });

async function wczytaj(g) { const [m, b] = await przygotuj(), p = String(S.paletaTeraz?.() ?? ''), w = m.stworzKurnik({pora: /noc/.test(p) ? 'wieczor' : /zachod|jesien/.test(p) ? 'jesien' : 'dzien', jakosc: g.poz > 1 ? 'niska' : 'wysoka'}); try { await w.przygotujObraz(g.r, g.kam, g.scena); } catch {  } w.Obsluga = b.ObslugaKurnika; return w; }
export const WEJSCIA = [
  {id: 'kurnik', budynek: 'kurnik', nazwa: 'Kurnik', guzik: 'Do kurnika', srodek: doSwiata(4.15, 0), plan: naPlan(4.15, 0), promien: 1.7, wej: pkt(4.15, .72, 0, 90), wyj: pkt(4.15, -1.2, 0, -90), skrzydla: [], tu: true, przygotuj, wczytaj},
  {id: 'kurnik_klapka', budynek: 'kurnik', nazwa: 'Klapka dla kur', guzik: 'Wejdź klapką', srodek: doSwiata(8.07, 7.4), plan: naPlan(8.07, 8.3), promien: 1.5, wej: pkt(7.9, 6.1, 0, -110), wyj: pkt(7.6, 8.4, 0, 150), skrzydla: [], tu: true, konNa: [...naPlan(2.0, 11.4), katX(-60)], przygotuj, wczytaj}];


const czyt = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
export const zapis = (k, zmiana) => { const s = czyt(k); if (zmiana) { Object.assign(s, zmiana); try { localStorage.setItem(k, JSON.stringify(s)); } catch {  } } return s; };
export const KL = {kurnik: 'mania3d.kurnik', szklarnia: 'mania3d.szklarnia'}; let mam = null;
/** strony "Kask zajety" i "Okno dla pszczoly"; po cichu takze wtedy, gdy opowiesc wlaczy sie pozniej. true = doszla nowa */
export function doAlbumu(F, odNowa = false) {
  if (!F?.stan?.osada) return false; if (!mam || odNowa) mam = [czyt(KL.kurnik).kask && 's_kask', czyt(KL.szklarnia).pszczola && 's_pszczola'].filter(Boolean); let n = false;
  for (const id of mam) if (!F.stan.osada[id] && F.dane?.osada?.karty.some(k => k.id === id)) { F.stan.osada[id] = 1; n = true; } if (n) F.zapis?.zapisz(); return n;
}
