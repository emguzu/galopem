 
 
 
export const klucz = (...t) => { let h = 2166136261; for (const s of t) for (let i = 0; i < s.length; i++) if (s.charCodeAt(i) !== 13) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const przez = async (b, S) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());
export async function gotowiec(url, kl) {
  try { if (new URLSearchParams(globalThis.location?.search).has('bez_gotowcow')) return null; const o = await fetch(url); if (!o.ok) return null; const b = await o.arrayBuffer(); if (new DataView(b).getUint32(0) !== kl) { console.info('gotowiec nieaktualny:', String(url).split('/').pop()); return null; } return await przez(new Uint8Array(b, 4), DecompressionStream); } catch { return null; }
}
export async function pakuj(dane, kl) { const p = await przez(dane, CompressionStream), w = new Uint8Array(4 + p.length); new DataView(w.buffer).setUint32(0, kl); w.set(p, 4); return w; }
