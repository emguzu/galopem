
import {zastepnik, zastepnikTla} from './synteza.js';
const tnij = (ctx, b, s, d) => { const n = Math.ceil(d * b.sampleRate), o = ctx.createBuffer(1, n, b.sampleRate), z = b.getChannelData(0), a = Math.round(s * b.sampleRate); o.getChannelData(0).set(z.subarray(Math.max(0, a), Math.min(z.length, a + n))); return o; };
export class Probki {
  constructor(ctx, baza = new URL('./probki/', import.meta.url)) { this.ctx = ctx; this.baza = baza; this.L = new Map(); this.T = new Map(); this.ost = new Map(); this.bledy = []; }

  async pobierz() { const w = async (n, jak) => { try { const r = await fetch(new URL(n, this.baza)); if (!r.ok) throw Error(r.status); return await r[jak](); } catch (e) { this.bledy.push(n + ': ' + e.message); return null; } }; this.dane = await Promise.all([w('spis.json', 'json'), w('efekty.mp3', 'arrayBuffer'), w('tla.mp3', 'arrayBuffer')]); }
  async rozpakuj() {
    const [spis, ...P] = this.dane; this.dane = null; if (spis) await Promise.all([['efekty', this.L, P[0]], ['tla', this.T, P[1]]].map(async ([p, M, ab]) => { if (ab) try {
      const b = await new Promise((t, n) => { const q = this.ctx.decodeAudioData(ab, t, n); q?.catch?.(n); }), d = b.getChannelData(0); let i = 0, m = 0; for (let k = 0; k < b.sampleRate * .24; k++) if (Math.abs(d[k]) > m) { m = Math.abs(d[k]); i = k; }
      this.przes = m > .2 ? i / b.sampleRate - spis.wzorzec - .00075 : 0; for (const [n, W] of Object.entries(spis[p])) M.set(n, W.map(([s, dl]) => tnij(this.ctx, b, s + this.przes, dl)));
    } catch (e) { this.bledy.push(p + ': ' + (e?.message || 'dekodowanie')); } })); this.gotowe = true; return this;
  }
  jest(n) { return this.L.has(n); }
  daj(n) { const L = this.L.get(n); if (!L) return this.gotowe ? zastepnik(this.ctx, n) : null; if (L.length === 1) return L[0]; let i; do i = Math.random() * L.length | 0; while (i === this.ost.get(n)); this.ost.set(n, i); return L[i]; }
  tlo(n) { return this.T.get(n)?.[0] || zastepnikTla(this.ctx, n); }
}
