 
export const WERSJA = 2, KLUCZ = 'mania3d.fabula';
export const pusty = () => ({w: WERSJA, etap: null, krok: 0, zrobione: [], kolory: [], pora: 'wiosna', karty: {}, osada: {}, proby: {}, nieudane: {}, wyniki: {}, scenki: {}, rozkwit: '', imiona: {}, czas: 0});
 
 
export const ETAPY_V3 = ['a_psik', 'kuznia', 'motor', 'hubertus', 'na_cypel', 'wyscig', 'ognisko', 'wolna_droga'];
export const MIGRACJE = {0: s => ({...pusty(), etap: s.etap ?? null, zrobione: s.zrobione || [], kolory: s.kolory || []}),
  1: s => { const stara = ETAPY_V3.includes(s.etap) || (Array.isArray(s.zrobione) && s.zrobione.some(z => ETAPY_V3.includes(z))); if (!stara) return s; const p = pusty(); return {...s, etap: null, krok: 0, zrobione: [], kolory: [], pora: p.pora, scenki: {}, nieudane: {}}; }};
const obiekt = q => q && typeof q === 'object' && !Array.isArray(q);
export function wczytajZapis(surowy) {  
  if (!surowy) return {stan: pusty(), info: 'nowy'};
  try {
    let s = JSON.parse(surowy), info = 'ok'; if (!obiekt(s)) throw 0; s.w ??= 0; if (s.w > WERSJA) return {stan: pusty(), info: 'zNowszejWersji'};
    while (s.w < WERSJA) { s = {...MIGRACJE[s.w](s), w: s.w + 1}; info = 'przeniesiony'; }
    const p = pusty(); for (const k of Object.keys(p)) { const t = p[k], v = s[k]; if (v == null) continue; if (Array.isArray(t) ? Array.isArray(v) : obiekt(t) ? obiekt(v) : k === 'etap' || typeof t === typeof v) p[k] = v; } p.w = WERSJA; return {stan: p, info};
  } catch { return {stan: pusty(), info: 'uszkodzony'}; }
}
export class Zapis {
  constructor(profil = '') {
    this.klucz = KLUCZ + (profil ? '.' + profil : ''); try { this.ls = window.localStorage; this.ls.setItem(this.klucz + '.t', '1'); this.ls.removeItem(this.klucz + '.t'); } catch { this.ls = null; }
    const sur = this.ls?.getItem(this.klucz), {stan, info} = wczytajZapis(sur); this.stan = stan; this.info = info; if (info === 'uszkodzony' || info === 'zNowszejWersji') try { this.ls.setItem(this.klucz + '.kopia', sur); } catch {   }
    this._natychmiast = () => { if (document.visibilityState === 'hidden') this.teraz(); }; document.addEventListener('visibilitychange', this._natychmiast); this._koniec = () => this.teraz(); addEventListener('pagehide', this._koniec);
  }
  zapisz() { this.brudny = true; this.t ??= setTimeout(() => this.teraz(), 600); }
  teraz() { clearTimeout(this.t); this.t = null; if (!this.brudny) return; this.brudny = false; this.przed?.(); try { this.ls?.setItem(this.klucz, JSON.stringify(this.stan)); } catch { this.pelny = true; } }
  wyczysc() { const {imiona} = this.stan; for (const k of Object.keys(this.stan)) delete this.stan[k]; Object.assign(this.stan, pusty(), {imiona}); this.brudny = true; this.teraz(); }
  zniszcz() { this.teraz(); document.removeEventListener('visibilitychange', this._natychmiast); removeEventListener('pagehide', this._koniec); }
}
