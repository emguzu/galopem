 
 
 
export const POLA = ['plec', 'wzrost', 'fryzura', 'wlosy', 'oczy', 'skora', 'okulary', 'oprawka', 'stroj', 'bluza', 'spodnie', 'buty', 'kolbuty', 'nakrycie', 'kask', 'szalik', 'ozdoba', 'kolOzdoby', 'wzor', 'bluza2', 'nogawki', 'rysy'];
const u = n => new URL(n, import.meta.url).href; let L = [], P = null, podglad = false;
export const dzieciTeraz = () => L, portretDziecka = id => u(`${podglad ? 'podglad' : 'portrety'}/${id}.webp`), WZORY = () => podglad ? [u('podglad/wzory.bin'), u('podglad/twarze.webp')] : [u('portrety/wzory.bin'), u('portrety/twarze.webp')];
export const wczytajDzieci = () => P ||= (async () => {
  try { const D = (await (await fetch(u('dzieci.json'))).json()).dzieci; if (new URLSearchParams(globalThis.location?.search || '').get('dzieci') === '1') podglad = (await fetch(u('podglad/wzory.bin'), {method: 'HEAD'}).catch(() => null))?.ok === true; L = D.filter(d => podglad || d.zatwierdzone === true); } catch (e) { console.warn('dzieci', e); L = []; } return L; })();
