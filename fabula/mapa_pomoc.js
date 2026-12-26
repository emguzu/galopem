 
export function gdzie(M, g, blisko, historia) {
  if (!g) return null; const m = o => !g.m || o.m === g.m, naj = L => !L.length ? null : !blisko ? L[0] : L.reduce((a, b) => Math.hypot(a.x - blisko.x, a.y - blisko.y) <= Math.hypot(b.x - blisko.x, b.y - blisko.y) ? a : b);
  const linia = (o, u) => { if (!o?.splajn) return null; const {x, y, kat} = o.splajn.w(o.splajn.dl * u); return {x, y, kat, h: o.h}; }, pkt = o => o && {x: o.x, y: o.y, kat: (o.kat || 0) * Math.PI / 180, wys: o.wys};
  if (g.x != null) return {x: g.x, y: g.y};
  if (g.drzewo) return pkt(naj(M.drzewa.filter(o => o.gatunek === g.drzewo && m(o)))); if (g.obiekt) return pkt(naj(M.obiekty.filter(o => o.typ === g.obiekt && m(o))));
  if (g.pomost) return linia(M.pomosty.find(o => o.id === g.pomost), g.u ?? .5); if (g.droga) return linia(M.drogi.find(o => o.id === g.droga), g.u ?? .5);
  if (g.trasa) { const t = M.trasy.find(o => o.id === g.trasa); return t?.splajn ? {...t.splajn.w(g.s ?? 0)} : null; }
  if (g.woda || g.nasadzenie) { const w = g.woda ? M.wody.find(o => o.id === g.woda) : M.nasadzenia.find(o => o.id === g.nasadzenie); return w && {x: w.obrys.reduce((s, p) => s + p[0], 0) / w.obrys.length, y: w.obrys.reduce((s, p) => s + p[1], 0) / w.obrys.length}; }
  if (g.miejsce) { const p = M.miejsca.find(o => o.id === g.miejsce)?.srodekPo; return p ? {x: p[0], y: p[1]} : null; }
  if (g.etap && historia) { const c = historia.etapy.find(e => e.id === g.etap)?.kroki.find(k => k.cel)?.cel.gdzie; return c ? gdzie(M, c, blisko) : null; }
  return null;
}
const wOkolo = (x, y, r, z = 0) => x >= r[0] - z && x <= r[2] + z && y >= r[1] - z && y <= r[3] + z;
function wsrod(x, y, W) { let w = false; for (let i = 0, j = W.length - 1; i < W.length; j = i++) { const [a, b] = W[i], [c, d] = W[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) w = !w; } return w; }
const naPomoscie = (M, x, y) => { for (const o of M.pomosty) { if (!wOkolo(x, y, o.splajn.ramka, o.szer)) continue; const r = o.splajn.rzut(x, y); if (r.d <= o.szer / 2) return o.h + (o.luk || 0) * Math.sin(Math.PI * r.s / o.splajn.dl); } return null; };
 
export const wolne = (M, x, y) => naPomoscie(M, x, y) != null || !(M.kolizje || []).some(o => o.id !== 'ruina_glazy' && wOkolo(x, y, o.ramka, .5) && [[0, 0], [.5, 0], [-.5, 0], [0, .5], [0, -.5]].some(([a, b]) => wsrod(x + a, y + b, o.obrys))) && !M.wody.some(q => wOkolo(x, y, q.ramka) && wsrod(x, y, q.obrys));
 
export function podKamera(M, wysokosc) { return (x, y) => { let h = Math.max(wysokosc(x, y), M.jezioro ?? -1e9, naPomoscie(M, x, y) ?? -1e9); for (const q of M.wody) if (q.lustro != null && q.lustro > h && wOkolo(x, y, q.ramka) && wsrod(x, y, q.obrys)) h = q.lustro; return h; }; }
 
export class Rozkwit {
  constructor({x0 = -440, y0 = -190, d = 4, nx = 201, ny = 153, sekundy = 1.6} = {}) { Object.assign(this, {x0, y0, d, nx, ny, sekundy}); this.dane = new Uint8Array(nx * ny); this.cel = new Uint8Array(nx * ny); this.rosna = []; this.ile = 0; this.brudne = true; }
   
  posiej(x, y, r = 7) { let n = 0; const i0 = Math.max(0, Math.floor((x - r - this.x0) / this.d)), i1 = Math.min(this.nx - 1, Math.ceil((x + r - this.x0) / this.d)), j0 = Math.max(0, Math.floor((y - r - this.y0) / this.d)), j1 = Math.min(this.ny - 1, Math.ceil((y + r - this.y0) / this.d)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * this.nx + i; if (!this.cel[k] && Math.hypot(this.x0 + i * this.d - x, this.y0 + j * this.d - y) <= r) { this.cel[k] = 1; this.rosna.push(k); n++; } } this.ile += n; return n; }
  aktualizuj(dt) { if (!this.rosna.length) return; const v = Math.max(1, 255 * dt / this.sekundy); this.rosna = this.rosna.filter(k => (this.dane[k] = Math.min(255, this.dane[k] + v)) < 255); this.brudne = true; }
  w(x, y) { const i = Math.round((x - this.x0) / this.d), j = Math.round((y - this.y0) / this.d); return i < 0 || j < 0 || i >= this.nx || j >= this.ny ? 0 : this.dane[j * this.nx + i] / 255; }
  tekst() { const b = new Uint8Array(Math.ceil(this.cel.length / 8)); this.cel.forEach((v, k) => { if (v) b[k >> 3] |= 1 << (k & 7); }); let s = ''; for (let i = 0; i < b.length;) { let n = 1; while (b[i + n] === b[i] && n < 255) n++; s += String.fromCharCode(b[i], n); i += n; } return btoa(s); }
  zTekstu(t) { try { const s = atob(t); let i = 0; this.cel.fill(0); for (let q = 0; q + 1 < s.length; q += 2) { const v = s.charCodeAt(q), n = s.charCodeAt(q + 1); for (let j = 0; j < n; j++, i++) if (v) for (let z = 0; z < 8; z++) if (v >> z & 1 && i * 8 + z < this.cel.length) this.cel[i * 8 + z] = 1; } } catch { this.cel.fill(0); } this.ile = 0; this.rosna = []; this.cel.forEach((v, k) => { this.dane[k] = v * 255; this.ile += v; }); this.brudne = true; }
}
