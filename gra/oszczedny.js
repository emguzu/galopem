 
 
 
 
 
import {Automat, OSTROSC} from './jakosc.js';
const W = typeof window === 'undefined' ? null : window, {min, max, sqrt, floor} = Math;
const czytaj = k => { try { return JSON.parse(W.localStorage.getItem(k)); } catch { return null; } }, pisz = (k, v) => { try { v == null ? W.localStorage.removeItem(k) : W.localStorage.setItem(k, JSON.stringify(v)); } catch {   } };
const KS = 'mania3d.start', KL = 'mania3d.lekko', KK = 'mania3d.karta', MINUTA = 60e3;

 
export function zmierzKarte() {
  const c = document.createElement('canvas'); c.width = c.height = 512; let g = null; try { g = c.getContext('webgl2', {antialias: false, depth: false, powerPreference: 'high-performance'}); } catch {   } if (!g) return 0;
  try {
    const s = (t, k) => { const q = g.createShader(t); g.shaderSource(q, '#version 300 es\nprecision highp float;' + k); g.compileShader(q); return q; }, p = g.createProgram(); g.attachShader(p, s(g.VERTEX_SHADER, 'void main(){ gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.); }')); g.attachShader(p, s(g.FRAGMENT_SHADER, 'out vec4 o; uniform float z; void main(){ vec4 a=gl_FragCoord*.001+z; for(int i=0;i<128;i++) a=a*a.yzwx*.7+vec4(.31,.17,.23,.41); o=a; }'));
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return null; g.useProgram(p); const u = g.getUniformLocation(p, 'z'), b = new Uint8Array(4), raz = n => { const t = performance.now(); for (let i = 0; i < n; i++) { g.uniform1f(u, i * .01); g.drawArrays(g.TRIANGLES, 0, 3); } g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); return performance.now() - t; };
    raz(1); let naj = 1e9; for (let i = 0; i < 4 && naj > 12; i++) naj = min(naj, raz(6)); return naj / (512 * 512 * 128 * 12 * 6 / 1e9);
  } catch { return null; } finally { g.getExtension('WEBGL_lose_context')?.loseContext(); c.width = c.height = 1; }
}
 
export function slabe() {
  const n = navigator, dotyk = matchMedia('(pointer:coarse)').matches, e = [min(screen.width, screen.height), max(screen.width, screen.height)], jablko = /iPhone|iPad|iPod/.test(n.userAgent) || /Macintosh/.test(n.userAgent) && n.maxTouchPoints > 1;
  if (!dotyk && !jablko) { if (n.hardwareConcurrency && n.hardwareConcurrency <= 2) return 'dwa rdzenie'; return null; }
  if (typeof URL.canParse !== 'function') return 'dawny system';  
  if (jablko && e[0] === 768 && e[1] === 1024) return 'iPad do 2019 roku';  
  if (jablko && (e[0] === 320 || e[0] === 414 && e[1] === 736)) return 'iPhone do 2017 roku'; 
  if (!jablko && !/Android/.test(n.userAgent)) return null;  
  if (!jablko && n.deviceMemory && (n.deviceMemory <= 3 || n.deviceMemory <= 4 && n.hardwareConcurrency <= 4)) return 'malo pamieci albo rdzeni';
  const p = e[0] * e[1] * devicePixelRatio ** 2 / 1e6; const prog = p > 2.5 ? 6 : 9; let k = czytaj(KK); if (k?.v !== 1) k = null;   if (!k || k.ms > prog && (k.n || 1) < 3) { const m = zmierzKarte(); if (m === 0) return 'brak WebGL2'; if (m) pisz(KK, k = {v: 1, ms: k ? min(k.ms, m) : m, n: (k?.n || 0) + 1}); else k ||= {ms: null}; }
   
  return k.ms > prog ? 'wolna karta (' + k.ms.toFixed(1) + ')' : null;
}

 
function poUrwaniu(p) { if (!p || Date.now() - p.t > 3 * 864e5) return false; if (p.e === 'wczytuje' || p.e === 'gra') return true; if (p.e !== 'dlugo') return false; const n = (czytaj(KL + '.dlugie') || 0) + 1; pisz(KL + '.dlugie', n); return n > 1;   }

function zdecyduj() {
  const nie = powod => ({l: false, st: 0, powod}); if (!W || !W.document || !W.location) return nie('bez przegladarki'); const Q = new URLSearchParams(location.search), q = Q.get('lekko'); if (q !== null) return q === '0' ? nie('adres') : {l: true, st: q === '2' ? 2 : 1, powod: 'adres'};
  const p = czytaj(KS), urw = poUrwaniu(p); pisz(KS, null); if (urw) { const w = {v: 1, st: p.l ? 2 : 1, powod: 'urwane', nowe: 1}; pisz(KL, w); } const w = czytaj(KL), u = czytaj('mania3d.jazda')?.ust?.obraz; if (Q.has('jakosc')) return nie('adres');
  if (w?.v === 1) return {l: true, st: w.st || 1, powod: w.powod, nowe: !!w.nowe}; if (u === 'oszczedny') return {l: true, st: 1, powod: 'wybor'}; if (u === 'ladny' || u === 'szybki') return nie('wybor'); const s = slabe(); return s ? {l: true, st: 1, powod: s, nowe: false} : nie('mocne');
}
const D = zdecyduj(); export const LEKKO = D.l, STOPIEN = D.st, POWOD = D.powod; if (W) W.lekko = {LEKKO, STOPIEN, POWOD};

 
export function wybrano(obraz) { pisz(KL, null); pisz(KL + '.dlugie', null); return (obraz === 'oszczedny') !== LEKKO;   }

export function strojenie(STR) { if (!LEKKO) return STR; const p = {...STR.jakosc.poziomy[4], ...STR.jakosc.lekko}; if (STOPIEN > 1) Object.assign(p, {mpx: .6, ros: p.ros * .6, zasieg: p.zasieg * .8, owce: 30}); STR.jakosc.poziomy = STR.jakosc.poziomy.map(() => ({...p})); return STR; }
export const zageszczenie = p => min(devicePixelRatio, p.px, p.mpx ? sqrt(p.mpx * 1e6 / max(1, innerWidth * innerHeight)) : 9);

 
export function przerzedz(Z, R) { if (!LEKKO) return Z; const CO = STOPIEN > 1 ? {trawa: 3, bylina: 3, dywan: 2, woda: 2} : {trawa: 2, bylina: 2, dywan: 1, woda: 2}; for (const t of Z.typy.values()) { const k = CO[R.GATUNKI[t.id]?.typ] || 1; if (k < 2 || t.l.length < 12) continue; t.l = t.l.filter((_, i) => i % k === 0); for (const o of t.l) { o.s *= 1.12; o.sy *= 1.05; } } return Z; }

 
export class Automat30 extends Automat {
  constructor(poz) { super(poz, {najPoz: poz}); this.co = 2; }
  zmien(o) { return super.zmien({...o, co: 2}); }
  wMenu() { const zle = this.jN ? this.jP / this.jN : 0, dlugo = this.jT > 15000; this.jT = this.jN = this.jP = 0; return dlugo && zle < .03 && this.st > 0 ? this.zmien({st: this.st - 1}) : null; }
  klatka(...a) { const z = super.klatka(...a); return z && z.st === this.ostSt ? null : z && (this.ostSt = z.st, z); }
}

let dymek = null;  
export function powiedz(tekst, s = 5, guzik = null) {
  dymek?.remove(); const d = dymek = document.createElement('div'); d.className = 'lekkoNapis'; d.setAttribute('role', 'status'); d.style.cssText = 'position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);z-index:97;display:flex;gap:10px;align-items:center;max-width:92vw;box-sizing:border-box;padding:8px 14px;background:#f7efe1;color:#2b2036;border:3px solid #17101f;border-radius:12px;font:700 17px/1.25 Palatino,"Palatino Linotype",Georgia,serif;text-align:center'; d.append(tekst); if (document.getElementById('lad')?.isConnected) d.style.top = '42%';  
  if (guzik) { const b = (t, f, a) => { const g = document.createElement('button'); g.type = 'button'; g.textContent = t; if (a) g.setAttribute('aria-label', a); g.style.cssText = `min-height:44px;min-width:44px;padding:6px 14px;border:2px solid #17101f;border-radius:9px;font:inherit;background:${a ? 'transparent' : '#c8452d'};color:${a ? '#2b2036' : '#fff6e2'}`; g.onclick = e => { e.stopPropagation(); f(); }; for (const z of ['pointerdown', 'touchstart']) g.addEventListener(z, e => e.stopPropagation(), {passive: true}); return g; }; d.append(b(guzik[0], guzik[1]), b('×', () => { d.remove(); guzik[2]?.(); }, 'Nie teraz')); } else d.style.pointerEvents = 'none';
  document.body.append(d); if (s) setTimeout(() => { if (d.isConnected) { d.remove(); guzik?.[2]?.(); } }, s * 1000); return d;
}

 
export const straznik = {
  etap: null, odKiedy: 0, zapis() { if (this.etap) pisz(KS, {t: Date.now(), l: LEKKO, e: document.hidden ? 'tlo' : this.etap}); },
  start() {
    if (new URLSearchParams(location.search).has('bez_straznika')) return; this.etap = 'wczytuje'; this.odKiedy = performance.now(); this.zapis(); document.addEventListener('visibilitychange', () => { if (!document.hidden) this.odKiedy = performance.now(); this.zapis(); });
    addEventListener('pagehide', () => pisz(KS, null)); addEventListener('pageshow', e => { if (e.persisted) this.zapis(); }); if (D.nowe) { const w = czytaj(KL); if (w) { delete w.nowe; pisz(KL, w); } powiedz('Włączono lżejszy obraz', 7); }
  },
  gra() { if (!this.etap) return; this.etap = 'gra'; this.zapis(); setTimeout(() => { this.etap = 'dlugo'; this.zapis(); }, MINUTA); },
   
  utrata() { const tlo = document.hidden || performance.now() - this.odKiedy < 4000 && this.etap !== 'wczytuje', n = (czytaj(KL + '.dlugie') || 0) + 1; if (tlo) { pisz(KL + '.dlugie', n); if (n < 2) return; } pisz(KL, {v: 1, st: LEKKO ? 2 : 1, powod: 'karta', nowe: 1}); },
};

 
export class Wolno {
  constructor({prog = 24, okno = 8000} = {}) { Object.assign(this, {prog, okno, t: 0, n: 0, zle: 0, juz: LEKKO}); }
  klatka(ms, jazda) { if (this.juz || !jazda || !(ms < 1500)) { this.t = this.n = this.zle = 0; return false; } this.t += ms; this.n++; if (this.t < 1000) return false; const kl = this.n / this.t * 1000; this.zle = kl < this.prog ? this.zle + this.t : 0; this.t = this.n = 0; if (this.zle < this.okno) return false; this.juz = true; return true; }
}
export {OSTROSC};
