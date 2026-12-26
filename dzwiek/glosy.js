 
 
import {dekoduj} from './dekoduj.js'; import {LEKKO} from '../gra/oszczedny.js';
const KLUCZ = 'mania-mowa', PAMIEC_S = LEKKO ? 45 : 90;  
export const TRYBY = [['oba', 'Głos i napisy'], ['glos', 'Głos'], ['dymki', 'Same dymki']];
 
const OSOBY = {mysz: [1.62, 1.16], witek: [1.95, 1], gutek: [1.45, 1.06], gracz: [1.2, 1.02], garncarka: [1.12, 1.03], kowal: [.62, .95, 'm'], straznik: [.5, .8, 'm'], nieznajomy: [.78, .95, 'm'], narrator: [.95, .92], jerzy: [.58, .9, 'm'], michal: [.7, .98, 'm'], magdalena: [1.1, 1], wszyscy: [1, .95], kon: [.7, .9, 'm'], motor: [.55, 1.1, 'm'], kura: [1.8, 1.2], owca: [1.3, .86]};
export const klucz = (kto, tekst) => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(kto + '|' + tekst)) h = Math.imul(h ^ b, 0x01000193); return (h >>> 0).toString(16).padStart(8, '0'); };
const sylaby = t => Math.max(1, (t.toLowerCase().match(/[aąeęoóuy]|i(?![aąeęoóu])/g) || []).length) + .9 * (t.match(/[.,!?:;](?=\s)/g) || []).length;
export const osoba = kto => OSOBY[kto] || OSOBY.narrator;
export const STARE_NAGRANIA = false;
export class Glosy {
   
  constructor(dz, o = {}) {
    this.dz = dz; const g = globalThis; let tel = 0; try { tel = g.localStorage?.getItem('mania-mowa-telefon'); } catch {   } this.synt = 'synt' in o ? o.synt : tel ? g.speechSynthesis : null;   this.Kwestia = o.Kwestia || g.SpeechSynthesisUtterance; this.baza = o.baza || new URL('./glosy/', import.meta.url); this.pobierz = o.pobierz || ((...a) => fetch(...a));
    try { this.tryb = g.localStorage?.getItem(KLUCZ) || 'oba'; } catch { this.tryb = 'oba'; } if (!TRYBY.some(q => q[0] === this.tryb)) this.tryb = 'oba';
    this.teraz = null; this.pliki = new Map(); this.wsp = {}; this.awarie = 0; this.odbl = this.pauzaWl = this.ukryta = false; this.zdejmij = [];
    this.gotowe = this.pobierz(new URL('spis.json', this.baza)).then(r => r.ok ? r.json() : null).catch(() => null).then(s => { this.spis = s?.kwestie ? s : null; return this; }); try { this.synt?.getVoices(); } catch {   }
    if (g.document && g.addEventListener) { const na = (w, z, f) => { w.addEventListener(z, f, {passive: true, capture: true}); this.zdejmij.push(() => w.removeEventListener(z, f, {capture: true})); }; for (const z of ['pointerup', 'touchend', 'click', 'keydown']) na(g, z, () => this.odblokuj()); na(document, 'visibilitychange', () => this.tlo(document.hidden)); na(g, 'pagehide', () => this.tlo(true)); na(g, 'pageshow', () => this.tlo(document.hidden)); }
  }
   
  ustaw(t) { this.tryb = t; try { localStorage.setItem(KLUCZ, t); } catch {   } if (t === 'dymki') this._utnij('brak'); else this.odblokuj(); }
  get napisy() { return this.tryb !== 'glos'; }
   
  odblokuj() { if (this.odbl && !this._odnow || this.tryb === 'dymki' || this.ukryta) return; this.odbl = true; this._odnow = false; this.awarie = 0; if (!this.synt || !this.Kwestia || this.teraz) return; try { this.synt.resume?.(); const u = new this.Kwestia(' '); u.volume = 0; u.lang = 'pl-PL'; this.synt.speak(u); } catch {   } }
   
  glosy() { let L = []; try { L = this.synt?.getVoices() || []; } catch {   } return L.filter(v => /^pl\b|^pl[-_]/i.test(v.lang || '') && v.localService !== false); }
  glos(kto) { const L = this.glosy(), m = osoba(kto)[2] === 'm', oc = v => (/krzysztof|adam|marek|jakub|cezary|jacek|\bjan\b|męski/i.test(v.name) === m ? 4 : 0) + (/enhanced|premium|ulepsz|rozszerz|siri/i.test(v.name + v.voiceURI) ? 2 : 0) + (v.default ? 1 : 0); return L.reduce((a, b) => !a || oc(b) > oc(a) ? b : a, null); }
  niemy(kto) { return !!globalThis.gra?.op?.niemy?.(kto); }
  get cisza() { return this.tryb === 'dymki' || !!this.dz?.u?.wyciszony; }
  get _syntOk() { return !!(this.synt && this.Kwestia && this.odbl && this.awarie < 2 && this.glosy().length); }
   
  _nagranie(kto, surowy) { return STARE_NAGRANIA ? this.spis?.kwestie[klucz(kto, surowy)] || null : null; }
  get _ctxOk() { return this.dz?.ctx?.state === 'running' && !!this.dz.glowny; }
   
  jest() { return !!(this.glosy().length || Object.keys(this.spis?.kwestie || {}).length); }
  szacuj(kto, tekst) { return .25 + sylaby(tekst) / (5.6 * osoba(kto)[1]) * (this.wsp[kto] || 1); }
   
   
  mow(q, o = {}) {
    if (this.cisza || !q.tekst?.trim() || !o.zawsze && (this.pauzaWl || this.ukryta)) return null; if (this.niemy(q.kto)) { this._utnij('uciete'); return null; }   const surowy = q.surowy ?? q.tekst, n = this._ctxOk && this._nagranie(q.kto, surowy); if (!n && !this._syntOk) return null;
    this._utnij('uciete'); const h = this.teraz = {q, o, n, id: this.nr = (this.nr || 0) + 1, trwa: true, t0: 0, czas: n ? n[2] : Math.max(this.szacuj(q.kto, q.tekst), 2.2, q.tekst.length * .065)  , napis: n?.[3] || q.tekst, zegary: new Set(), glosy: this, stop() { if (this.trwa && this.glosy.teraz === this) this.glosy._utnij('uciete'); }, get zostalo() { return this.t0 ? Math.max(.12, this.czas - (performance.now() - this.t0) / 1000) : this.czas + .3; }};
    n ? this._graj(h) : this._synt(h); return h;
  }
  _za(h, ms, f) { const z = setTimeout(() => { h.zegary.delete(z); if (h.trwa && this.teraz === h && !h.wstrzymana) f(); }, ms); h.zegary.add(z); }
  _ruszylo(h) { h.t0 = performance.now(); this.dz?.przycisz?.(h.o.film ? 6 : 9, h.czas * 1.25 + .5, true); h.o.start?.(h); }
  _cisza(h) { for (const z of h.zegary) clearTimeout(z); h.zegary.clear(); if (h.zr) { const {zr, g} = h, t = this.dz.ctx.currentTime; h.zr = null; try { g.gain.setTargetAtTime(0, t, .012); zr.stop(t + .07); } catch {   } } if (h.u) { const u = h.u; h.u = null; u.onstart = u.onend = u.onerror = null; try { this.synt.cancel(); this.ciecie = performance.now(); } catch {   } } }
  _zamknij(h, jak) { if (!h.trwa) return; h.trwa = false; this._cisza(h); if (this.teraz === h) this.teraz = null; const d = this.dz; if (d?.ctx && d.przyc) { const t = d.t(); for (const n of ['muzyka', 'otoczenie']) if (d.przyc[n]) d.przyc[n].do = Math.min(d.przyc[n].do, t + .15); d.poziomy(.2, ['muzyka', 'otoczenie']); if (d.ctx.state !== 'running' && !this.ukryta) d.ctx.resume?.()?.catch?.(() => {});   } h.o.koniec?.(h, jak); }
  _utnij(jak) { if (this.teraz) this._zamknij(this.teraz, jak); }
  stop() { this._utnij('uciete'); }
   
   
  przygotuj(L) { if (this.cisza || !this._ctxOk) return; for (const k of new Set(L.filter(q => !this.niemy(q.kto) && this._nagranie(q.kto, q.surowy ?? q.tekst)).map(q => q.kto))) this._plik(k); }
  _plik(kto) {
    let p = this.pliki.get(kto); if (p) { this.pliki.delete(kto); this.pliki.set(kto, p); return p.b; } const d = this.spis.pliki[kto]; if (!d) return Promise.reject(Error('brak pliku')); p = {s: d.czas || 30}; this.pliki.set(kto, p);
    p.b = this.pobierz(new URL(d.plik + (d.v ? '?v=' + d.v : ''), this.baza)).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(a => dekoduj(this.dz.ctx, a)).then(b => p.gotowy = b); p.b.catch(e => { if (this.pliki.get(kto) === p) this.pliki.delete(kto); this.dz.bledy?.push('glosy/' + kto + ': ' + (e?.message || e)); });
    let s = 0; for (const [k, q] of [...this.pliki].reverse()) if ((s += q.s) > PAMIEC_S && k !== kto) this.pliki.delete(k); return p.b;
  }
  _graj(h) {
    const zapas = () => { if (!h.trwa || this.teraz !== h || h.wstrzymana) return; h.n = null; if (this._syntOk) { h.napis = h.q.tekst; h.czas = this.szacuj(h.q.kto, h.q.tekst); this._synt(h); } else this._zamknij(h, 'brak'); }, nr = h.proba = (h.proba || 0) + 1;
    const f = b => { if (!h.trwa || this.teraz !== h || h.wstrzymana || h.t0 || h.proba !== nr || !h.n) return; try { const c = this.dz.ctx, g = c.createGain(), z = c.createBufferSource(), t = c.currentTime; g.gain.value = 1.15; g.connect(this.dz.glowny); z.buffer = b; z.connect(g); z.start(t, Math.max(0, h.n[1] - .02), h.n[2] + .08); h.zr = z; h.g = g; z.onended = () => { if (h.zr === z) this._zamknij(h, 'koniec'); }; this._ruszylo(h); this._za(h, h.czas * 1000 + 900, () => this._zamknij(h, 'koniec')); } catch { zapas(); } };
    const got = this.pliki.get(h.q.kto)?.gotowy; if (got) { this._plik(h.q.kto); return queueMicrotask(() => f(got)); } const wLocie = this.pliki.has(h.q.kto); this._za(h, wLocie ? 3500 : 5000, () => { if (!h.t0) zapas(); }); this._plik(h.q.kto).then(f, zapas);  
  }
   
  _synt(h, ponownie = false) {
    const powiedz = () => { let u; try { const [p, r] = osoba(h.q.kto), v = this.glos(h.q.kto); u = h.u = new this.Kwestia(h.q.tekst.replace(/[„”"]/g, '')); if (v) u.voice = v; u.lang = v?.lang || 'pl-PL'; u.pitch = p; u.rate = r; u.volume = 1; } catch { return this._zamknij(h, 'brak'); }
      const rusz = () => { if (h.u !== u || h.t0) return; this.awarie = 0; this._ruszylo(h); this._za(h, h.czas * 1900 + 1500, () => this._zamknij(h, 'koniec')); const co = () => { if (this.synt.speaking || this.synt.pending) this._za(h, 150, co); else this._zamknij(h, 'koniec'); }; this._za(h, 450, co); };
      u.onstart = rusz; u.onend = () => { if (h.u !== u) return; if (h.t0) { const s = (performance.now() - h.t0) / 1000, k = h.q.kto; if (s > .3) this.wsp[k] = Math.max(.5, Math.min(2, (this.wsp[k] || 1) * (.6 + .4 * s / h.czas))); } h.u = null; this._zamknij(h, 'koniec'); }; u.onerror = () => { if (h.u === u) { h.u = null; this.awarie++; this._zamknij(h, 'brak'); } };
      try { this.synt.resume?.(); this.synt.speak(u); } catch { this.awarie++; return this._zamknij(h, 'brak'); }
      this._za(h, 1100, () => { if (h.t0 || h.u !== u) return; if (this.synt.speaking && !this.synt.paused && !ponownie) rusz(); else { h.u = null; u.onstart = u.onend = u.onerror = null; try { this.synt.cancel(); this.synt.resume?.(); } catch {   } this.ciecie = performance.now(); if (!ponownie) this._synt(h, true); else { this.awarie++; this._zamknij(h, 'brak'); } } }); };
    const od = performance.now() - (this.ciecie ?? -999); od < 80 ? this._za(h, 80 - od, powiedz) : powiedz();  
  }
   
  _wstrzymaj() { const h = this.teraz; if (!h || h.wstrzymana || h.o.zawsze && !this.ukryta) return; if (!h.o.trwala) return this._zamknij(h, 'uciete'); this._cisza(h); h.wstrzymana = true; h.t0 = 0; h.o.pauza?.(h); }
  _wznow() { const h = this.teraz; if (!h?.wstrzymana || this.pauzaWl || this.ukryta) return; h.wstrzymana = false; if (this.cisza) return this._zamknij(h, 'brak'); this._za(h, 350, () => { if (h.n && this._ctxOk) this._graj(h); else { h.n = null; h.napis = h.q.tekst; this._syntOk ? this._synt(h) : this._zamknij(h, 'brak'); } }); }
  pauza(v) { this.pauzaWl = !!v; v ? this._wstrzymaj() : this._wznow(); }
  wycisz(v) { if (v) this._utnij('brak'); }
  tlo(v) { if (v === this.ukryta) return; this.ukryta = v; if (v) { this._wstrzymaj(); try { this.synt?.cancel(); } catch {   } } else { try { this.synt?.cancel(); this.synt?.resume?.(); } catch {   } this.ciecie = performance.now(); this.awarie = 0; this._wznow(); this._odnow = true; } }
   
  proba() { return this.mow({kto: 'gracz', tekst: 'Tak teraz mówię!'}, {zawsze: true}); }
  zniszcz() { this._utnij('uciete'); for (const f of this.zdejmij) f(); }
}
