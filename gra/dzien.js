 
 
import {PALETY as P} from '../swiat/styl.js';
export const SWIATLO_DOMYSLNE = 'dzien', MINUT = 10;
const LISCIE = {a: '#94963a', b: '#d3a042', c: '#5e7836', moc: .82, ciag: .36}, TRAWA = {kolor: '#728a3c', moc: .58};
const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), mix = (a, b, t) => a + (b - a) * t;
const mieszaj = (a, b, t) => { if (a === undefined) return b; if (b === undefined) return a; if (typeof a === 'number' && typeof b === 'number') return mix(a, b, t); if (typeof a === 'string' && a[0] === '#' && typeof b === 'string') { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(mix(v, y[i], t)).toString(16).padStart(2, '0')).join(''); } if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => mieszaj(v, b[i], t)); if (a && typeof a === 'object') { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = mieszaj(a[k], b[k], t); return o; } return t < .5 ? a : b; };
const chwila = (id, az, wys, zm = {}) => ({...P[id], id, slonce: {...P[id].slonce, az, wys, ...zm}, liscie: LISCIE, trawa: TRAWA});
const W = chwila('podworze_poranek', 236, 28, {kolor: '#ffd49a'}), Z = chwila('motocross_zachod', 262, 17);
 
const DZIEN = [[0, chwila('podworze_poranek', 118, 26)], [.42, chwila('jezioro_dzien', 178, 42)], [.78, W], [1, {...mieszaj(W, Z, .55), slonce: {...mieszaj(W.slonce, Z.slonce, .55), az: 262, wys: 17}}]];
 
const nazwa = u => u < .05 ? 'osada_swit' : u < .3 ? 'podworze_poranek' : u < .8 ? 'jezioro_dzien' : u < .97 ? 'motocross_zachod' : 'ognisko_noc';
export function oTejPorze(u, mgla = 0) { u = Math.max(0, Math.min(1, u)); let i = 0; while (i < DZIEN.length - 2 && u > DZIEN[i + 1][0]) i++; const [a, A] = DZIEN[i], [b, B] = DZIEN[i + 1], o = mieszaj(A, B, (u - a) / (b - a)); o.id = nazwa(u); if (mgla > .01) o.mgla = {...o.mgla, gestosc: o.mgla.gestosc + .0035 * mgla, nisko: o.mgla.nisko + .004 * mgla}; return o; }
const STALE = {poranek: .08, dzien: .42, zachod: .93}, ETAPY = {a_psik: .02, kuznia: .16, motor: .36, hubertus: .54, na_cypel: .7, wyscig: .92};  
export class Dzien {
  constructor(S, Q, ust) { this.S = S; this.ust = ust; this.wl = (Q.get('swiatlo') || SWIATLO_DOMYSLNE) === 'dzien'; this.u = Math.min(1, +Q.get('dzien') || 0); this.t = this.stop = -1; this.ost = null; this.mgla = 0; this.cel = null; this.noc = false; }
   
  krok(teraz, w, Zw, stan) {
    if (!this.wl) return false; const dt = this.ost === null ? 0 : Math.min(.5, Math.max(0, teraz - this.ost)), st = STALE[this.ust.swiatlo]; this.ost = teraz; if (teraz < this.stop) return true; const by = this.u;
    if (this.cel !== null) this.u += Math.max(-1, Math.min(1, (this.cel - this.u) / (dt * .0033 || 1))) * dt * .0033; else if (st !== undefined) this.u = st; else this.u = Math.min(1, this.u + dt / (MINUT * 60));
    if (this.cel === null && st === undefined) { if (Zw && Zw !== this.Zw && Zw.id === 'motocross') this.u = Math.max(this.u, .74);   if (this.u >= 1 && !['jazda', 'zawody', 'menu'].includes(stan)) this.u = 0;   } this.Zw = Zw;
    const m = w ? Math.max(0, Math.min(1, (62 - Math.hypot(w.x - 167, w.y - 78)) / 30)) * (1 - this.u * .6) : 0; if (teraz - this.t > .5 || this.t < 0 || Math.abs(this.u - by) > .02) { this.mgla += (m - this.mgla) * .05; this.t = teraz; this.S.ustawPalete(oTejPorze(this.u, this.mgla)); } return true;
  }
   
  etap(id, paleta, czas) {
    if (!this.wl) return false; const byla = this.noc; this.noc = paleta === 'ognisko_noc'; if (this.noc) return false; this.cel = ETAPY[id] ?? null;
    if (!czas && this.cel !== null) { this.u = this.cel; this.t = -1; } else if (byla) { this.u = this.cel ?? 0; this.stop = (this.ost ?? 0) + 60; this.S.przejdzDo(oTejPorze(this.u), 60); } return true; }
  koniecOpowiesci() { this.noc = false; this.cel = null; }
}
