 
import {MASCI} from '../../../postacie/kon.js';
const K = 'mania3d.stado', POLA = ['rasa', 'masc', 'odmiana', 'grzywa', 'czaprak', 'oglowie'], GOTOWE = [['duzy', 'kasztan', 'lysina'], ['kuc', 'siwy', 'brak'], ['szetland', 'srokaty', 'brak'], ['duzy', 'gniady', 'gwiazdka'], ['kuc', 'izabelowaty', 'strzalka'], ['duzy', 'kary', 'brak'], ['kuc', 'bulany', 'brak']], KOLORY = ['#2f7f6f', '#6a4c93', '#c9476b', '#2f4a78', '#d1553c', '#f0a531'];
export const PODPOWIEDZI = ['Iskra', 'Bursztyn', 'Kluska', 'Wicher', 'Malina', 'Piernik', 'Chmurka', 'Szyszka', 'Groszek', 'Burza', 'Rumianek', 'Figa', 'Kometa', 'Orzeszek'];
const NAZWY = {kasztan: 'Kasztan', siwy: 'Siwek', srokaty: 'Łatek', gniady: 'Gniadosz', kary: 'Karusek', bulany: 'Bułanek', izabelowaty: 'Karmelek', myszaty: 'Myszak'};
export const czysteImie = t => String(t ?? '').replace(/[^\p{L}\p{N} '-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14);
 
export const zMasci = q => NAZWY[q.masc] || 'Konik';
const wez = W => Object.fromEntries(POLA.map(k => [k, W[k]])), dobry = q => q && ['duzy', 'kuc', 'szetland'].includes(q.rasa) && MASCI[q.masc] && typeof q.odmiana === 'string';
 
export function wczytajStado(W) {
  let s = null; try { s = JSON.parse(localStorage.getItem(K)); } catch {   }
  if (!s || !Array.isArray(s.konie) || s.konie.length !== 6 || !s.konie.every(dobry)) { const inne = GOTOWE.filter(q => q[0] !== W.rasa || q[1] !== W.masc).slice(0, 5); s = {konie: [{...wez(W), imie: czysteImie(W.imieKonia)}, ...inne.map(([rasa, masc, odmiana], i) => ({...wez(W), rasa, masc, odmiana, grzywa: 'swoja', czaprak: KOLORY[i], imie: ''}))], wybrany: 0}; }
  s.wybrany = Math.min(5, Math.max(0, s.wybrany | 0)); for (const q of s.konie) q.imie = czysteImie(q.imie); const t = s.konie[s.wybrany]; Object.assign(t, wez(W)); if (W.imieKonia) t.imie = czysteImie(W.imieKonia); zapiszStado(s); return s;
}
export function zapiszStado(s) { try { localStorage.setItem(K, JSON.stringify(s)); } catch {   } }
 
export function dosiadz(s, i, W) { s.wybrany = i; const {imie, ...q} = s.konie[i]; Object.assign(W, q, {imieKonia: imie || zMasci(q)}); s.konie[i].imie = W.imieKonia; zapiszStado(s); return W; }
