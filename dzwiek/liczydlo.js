 
import {SR, wstaw, jestBufor, klekot, mruczenie, parsk, oddech, gluchy, brzdek, szum, szumRozowy, zwirek} from './synteza.js';
import {nutaBufor, kluczNuty} from './instrumenty.js';
import {petlaSilnika} from './ruch.js';
const ROB = {nuta: nutaBufor, silnik: petlaSilnika, klekot, mruczenie, parsk, oddech, gluchy, brzdek, szum, szumRozowy, zwirek};
const wWorkerze = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;
if (wWorkerze) {
  const udawany = {sampleRate: SR, createBuffer: (k, n, sr) => { const d = Array.from({length: k}, () => new Float32Array(n)); return {d, sr, length: n, duration: n / sr, sampleRate: sr, getChannelData: i => d[i]}; }, nowy(klucz, b) { let d = b.d; if (/^(p_|[a-z]+\d+$)/.test(klucz)) { let k = d[0].length; while (k > 800 && Math.abs(d[0][k - 1]) < .0025) k--; if (k < d[0].length) d = d.map(x => x.slice(0, k)); } postMessage({klucz, d, sr: b.sr}, d.map(x => x.buffer)); }};
  onmessage = e => { for (const [co, ...a] of e.data.L) try { ROB[co](udawany, ...a); } catch (x) { postMessage({blad: co + ': ' + x.message}); } postMessage({koniec: e.data.id}); };
}
export class Liczydlo {
  constructor(d) { this.d = d; this.id = 0; this.cz = new Map(); if (d.offline) return; try { const w = this.w = new Worker(new URL('./liczydlo.js', import.meta.url), {type: 'module'}); w.onmessage = e => { const m = e.data; if (m.klucz) wstaw(d.ctx, m.klucz, m.d, m.sr); else if (m.koniec) { this.cz.get(m.koniec)?.[1](); this.cz.delete(m.koniec); } else if (m.blad) d.bledy.push(m.blad); }; w.onerror = () => { this.w = null; for (const [L, ok] of this.cz.values()) this.reczne(L, ok); this.cz.clear(); }; } catch { this.w = null; } }
  policz(L) { L = L.filter(([co, ...a]) => co !== 'nuta' || !jestBufor(this.d.ctx, kluczNuty(...a))); return new Promise(ok => { if (!L.length) ok(); else if (this.w) { const id = ++this.id; this.cz.set(id, [L, ok]); this.w.postMessage({id, L}); } else this.reczne(L, ok); }); }
   
  reczne(L, ok) { L = [...L]; const f = () => { const t = performance.now(); while (L.length && (this.d.offline || performance.now() - t < 6)) { const [co, ...a] = L.shift(); ROB[co](this.d.ctx, ...a); } if (L.length) setTimeout(f, 24); else ok(); }; f(); }
  zniszcz() { this.w?.terminate(); }
}
