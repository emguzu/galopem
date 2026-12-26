 
 
import {nutaBufor} from '../../dzwiek/instrumenty.js';
import {TEMATY} from '../../dzwiek/dzwiek.js';
import {OX, OY} from '../kit.js';
const P = [0, 2, 4, 7, 9], {min, max, floor} = Math;
const ZWROTKA = [[2, 1], [3, .5], [4, 1.5], [3, .5], [1, 1.5], [null, .7], [1, .5], [2, 1], [3, .5], [0, 1.6], [null, .8], [3, .7], [4, 1.1]], KONIEC = [[2, 2.2]], PRZERWA = [[null, 3.4]];
export const SLOWA = {przepraszam: [[3, .3], [4, .5], [2, .75]], hop: [[2, .26], [5, .4]], zle1: [[3, .3], [1, .45], [6, .6]]  , zle2: [[3, .3], [4, .5], [6, .6]]  , prawie: [[3, .75], [4, .85], [2, 1.2]], czesc: [[2, .3], [4, .5]], poludnie: [[4, .5], [2, .5], [4, .5], [2, .9]]};
export class Glos {
  constructor(dz) { Object.assign(this, {dz, i: 0, do: 0, bus: null, moc: 0, umie: false, gra: 0, gotowy: false, naNute: null}); }
  get zyje() { const d = this.dz; return !!d?.ctx && (d.offline || d.ctx.state === 'running'); }
  nuta(st) { const ton = (TEMATY.jezioro?.ton ?? 67) % 12; let b = ton; while (b < 60) b += 12; return b + 12 * floor(st / 5) + P[((st % 5) + 5) % 5]; }
   
  przygotuj() { if (this.zam || !this.zyje) return; this.zam = 1; const L = []; for (let s = -1; s < 8; s++) { L.push(['nuta', 'mruk', this.nuta(s)], ['nuta', 'flet', this.nuta(s) + 12], ['nuta', 'kalimba', this.nuta(s) + 12]); } this.dz.zWorkera(L, () => { this.gotowy = true; }); }
  _bus() { const d = this.dz, c = d.ctx; if (this.bus) return; const w = this.bus = c.createGain(), p = this.pan = d.panner(); w.gain.value = 0; w.connect(p.we); p.wy.connect(d.szyny.otoczenie); if (d.echa) { const e = this.ech = c.createGain(); e.gain.value = .55; p.wy.connect(e); e.connect(d.echa.otoczenie); } }
   
  _nuta(inst, m, t, dl, g, {lp = 9000, wy = this.bus, miekko = .09} = {}) { const c = this.dz.ctx, [b, r] = nutaBufor(c, inst, m), s = c.createBufferSource(), e = c.createGain(), f = c.createBiquadFilter(); s.buffer = b; s.playbackRate.value = r; f.type = 'lowpass'; f.frequency.value = lp; const k = min(dl + .25, b.duration / r); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + miekko); e.gain.setValueAtTime(g, t + max(miekko, dl * .75)); e.gain.linearRampToValueAtTime(0, t + k); s.connect(f); f.connect(e); e.connect(wy); s.start(t); s.stop(t + k + .02); s.onended = () => e.disconnect(); }
   
  klatka(dt, sila, x, z) {
    if (!this.zyje) return; if (sila > 0 || this.bus) this.przygotuj(); if (!this.gotowy) return; this._bus(); const d = this.dz, t = d.t(), q = d.zOdleglosci(x + OX, OY - z, 9), g = sila * (d.ost?.x === undefined ? 1 : q.g); if (Math.abs(g - this.moc) > .004) { this.bus.gain.setTargetAtTime(g, t, g < this.moc ? .08 : .5); this.moc = g; } this.pan.pan.setTargetAtTime(q.pan, t, .2);
    if (g < .02) { this.i = 0; this.do = t + 1.2; return; } if (t < this.do - .05) return; const M = this.umie ? [...ZWROTKA, ...KONIEC, ...PRZERWA] : [...ZWROTKA, [null, 1.6], ...PRZERWA], [st, dl] = M[this.i++ % M.length], t0 = max(t, this.do); this.do = t0 + dl * .78; if (st !== null) { this._nuta('mruk', this.nuta(st), t0, dl * .78, .34, {lp: 2600}); this._nuta('flet', this.nuta(st) + 12, t0 + .03, dl * .7, .07, {lp: 4200, miekko: .16}); this.naNute?.(st); }
  }
   
  slowo(co, kto = 'syrena', po = 0, n = 0) {
    if (!this.zyje || !this.gotowy) return; this._bus(); const d = this.dz, L = SLOWA[co] || SLOWA.hop; let t = d.t() + .02 + po; const wy = kto === 'syrena' ? this.wyS ||= this._wyjscie(1) : this.wyG ||= this._wyjscie(.9); d.przycisz?.(7, 2.6);
    for (const [st, dl] of L) { if (kto === 'gracz') { this._nuta('kalimba', this.nuta(st) + 12, t, dl, .42, {wy, miekko: .004}); this._nuta('mruk', this.nuta(st), t, dl * .9, .2, {wy, miekko: .03, lp: 3200}); } else if (kto === 'echo') this._nuta('mruk', this.nuta(st), t, dl * .9, .2 * .55 ** n, {wy: this.wyE ||= this._wyjscie(1, 1), lp: 1500 * .7 ** n}); else { this._nuta('mruk', this.nuta(st), t, dl, .4, {wy, lp: 3000, miekko: .05}); this._nuta('flet', this.nuta(st) + 12, t, dl, .08, {wy, lp: 4200}); } t += dl; }
  }
  _wyjscie(g, e = .35) { const c = this.dz.ctx, w = c.createGain(); w.gain.value = g; w.connect(this.dz.szyny.efekty); if (this.dz.echa) { const k = c.createGain(); k.gain.value = e; w.connect(k); k.connect(this.dz.echa.efekty); } (this.wszystkie ||= []).push(w); return w; }
  efekt(n, o) { try { this.dz?.graj?.(n, o); } catch {   } }
  zniszcz() { try { this.bus?.gain.cancelScheduledValues(0); this.bus?.disconnect(); this.pan?.wy.disconnect(); this.ech?.disconnect(); for (const w of this.wszystkie || []) w.disconnect(); } catch {   } this.bus = null; }
}
