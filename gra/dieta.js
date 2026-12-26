 
 
 
 
 
 
 
 
import * as T from '../lib/three.module.js';
const W = typeof window === 'undefined' ? null : window, Q = new URLSearchParams(W?.location?.search || ''), WL = Q.get('dieta') !== '0', TEST = Q.has('dieta_test'), SPIS = [], ZDJETE = {tekstury: 0, plotna: 0, tablice: 0}, NAZWY = ['position', 'normal', 'uv', 'color', 'falowanie'], NAJM = 32768;
const {max, round} = Math; if (W) W.dietaCzyta = [];
{ const P = T.Texture.prototype, d = Object.getOwnPropertyDescriptor(P, 'needsUpdate'); Object.defineProperty(P, 'needsUpdate', {configurable: true, set(v) { if (v === true && !this.wSpisie && !this.isRenderTargetTexture && W) { this.wSpisie = true; if (ZAMKN) this.poSwiecie = true; SPIS.push(new WeakRef(this)); } d.set.call(this, v); }}); T.BufferAttribute.prototype.onUploadCallback = function () { this.wgrany = true; }; }
 
let ZAMKN = false; export const zamknij = () => { ZAMKN = true; };
const zywe = () => { const L = []; let n = 0; for (const q of SPIS) { const t = q.deref(); if (t) { SPIS[n++] = q; L.push(t); } } SPIS.length = n; return L; };
const plotno = d => !!d?.getContext, doPowtarzania = t => t.wrapS === T.RepeatWrapping && t.version === 1 && !t.userData.zywe && t.isCanvasTexture;
const skurcz = (c, w, h) => { const k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, w, h); c.width = w; c.height = h; c.getContext('2d').drawImage(k, 0, 0); k.width = k.height = 0; };
const ZM = new WeakSet();
export function zmniejszPlotna(razy = 1, najw = 256) { for (const t of zywe()) { const c = t.source.data; if (!plotno(c) || ZM.has(c) || !doPowtarzania(t)) continue; ZM.add(c); let w = c.width, h = c.height; for (let i = 0; i < razy && w * h > najw * najw; i++) { w = max(1, w >> 1); h = max(1, h >> 1); } if (w !== c.width) skurcz(c, w, h); } }
 
function wyslane(r) { const M = new Map(); for (const t of zywe()) { const s = t.source; if (!M.has(s)) M.set(s, []); M.get(s).push(t); } for (const [s, L] of M) if (!L.every(t => { const p = r.properties.get(t); return !t.poSwiecie && t.version > 0 && p.__webglTexture && p.__version === t.version; })) M.delete(s); return M; }
const slad = (L, co) => { if (TEST) for (const t of L) t.addEventListener('dispose', () => W.dietaCzyta.push('dispose po zwolnieniu: ' + co + ' ' + (t.name || t.uuid.slice(0, 6)) + ' ' + String(new Error().stack).split('\n').slice(3, 6).join(' < ').replace(/https?:\/\/[^/]+\//g, ''))); };
const pusta = a => new a.constructor(0);
 
{ const P = T.BufferGeometry.prototype; for (const [f, pole, z] of [['computeBoundingBox', 'boundingBox', 'pudloD'], ['computeBoundingSphere', 'boundingSphere', 'kulaD']]) { const org = P[f]; P[f] = function () { const q = this.attributes.position?.[z]; if (!q) return org.call(this); if (this[pole]) this[pole].copy(q); else this[pole] = q.clone(); }; } }
export function daneTekstur(r) {
  if (!WL) return 0; let n = 0; for (const [s, L] of wyslane(r)) { const d = s.data, t = L[0]; if (!t.isDataTexture || t.version > 1 || t.userData.zywe || t.type === T.FloatType || !d?.data?.byteLength) continue; const M = t.mipmaps || []; let b = d.data.byteLength; for (const m of M) if (m.data !== d.data) b += m.data?.byteLength || 0; if (b < NAJM * 2) continue; d.data = pusta(d.data); for (const m of M) if (m.data) m.data = pusta(m.data); slad(L, 'dane'); n += b; } ZDJETE.tekstury += n; return n;
}
export function plotna(r) { if (!WL) return 0; let n = 0; for (const [s, L] of wyslane(r)) { const c = s.data; if (!plotno(c) || !L.every(doPowtarzania) || c.width * c.height < 128 * 128) continue; const b = c.width * c.height * 4; skurcz(c, max(8, c.width >> 4), max(8, c.height >> 4)); slad(L, 'plotno'); n += b - c.width * c.height * 4; } ZDJETE.plotna += n; return n; }
const wDomu = m => { for (let q = m; q; q = q.parent) if (q.isLOD) return true; return false; };
export function tablice(grupy) {
  if (!WL) return 0; let n = 0; for (const gr of grupy) gr?.traverse(m => {
    if (!m.isMesh || m.isSkinnedMesh || m.isInstancedMesh || m.userData.zywa || /dragi/.test(m.name)) return; const g = m.geometry; if (!g || g.isInstancedBufferGeometry || !g.attributes.position) return;
    for (const k of NAZWY) { const a = g.attributes[k]; if (!a || !a.wgrany || a.zdjety || a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || a.usage !== T.StaticDrawUsage || !(a.array.byteLength >= NAJM) || k === 'position' && wDomu(m)) continue; if (a.wersjaD === undefined) a.wersjaD = a.version; if (a.version !== a.wersjaD || a.version > 1) continue;
      if (k === 'position') { if (!g.boundingBox) g.computeBoundingBox(); if (!g.boundingSphere) g.computeBoundingSphere(); const w = new T.BufferGeometry(); w.setAttribute('position', a); w.computeBoundingBox(); w.computeBoundingSphere(); a.pudloD = w.boundingBox; a.kulaD = w.boundingSphere; } n += a.array.byteLength; a.zdjety = true; const p = pusta(a.array); if (TEST) Object.defineProperty(a, 'array', {configurable: true, get() { const s = String(new Error().stack).split('\n').slice(2, 4).join(' < ').replace(/https?:\/\/[^/]+\//g, ''); if (W.dietaCzyta.length < 40) W.dietaCzyta.push(m.name + '.' + k + ' ' + s); return p; }}); else a.array = p; }
  }); ZDJETE.tablice += n; return n;
}
export const stan = () => Object.fromEntries(Object.entries(ZDJETE).map(([k, v]) => [k, round(v / 1e5) / 10]));
 
export function bezGlebi(r, cel) { const p = r.properties.get(cel), g = r.getContext(), b = p?.__webglDepthbuffer; if (!b || Array.isArray(b) || cel.depthTexture) return; const st = r.getRenderTarget(); r.setRenderTarget(cel); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, null); g.deleteRenderbuffer(b); p.__webglDepthbuffer = null; r.setRenderTarget(st); }
