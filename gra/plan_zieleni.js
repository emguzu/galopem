


import * as T from '../lib/three.module.js';
const {round, max, min} = Math, KOL = ['x', 'z', 'y', 's', 'sy', 'a', 'k0', 'k1', 'k2', 'w0', 'w1', 'w2', 'nx', 'nz'], PUSTY = 65535;

export function klucz(R, M, teren) {
  let h = 2166136261; const dodaj = s => { for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); }, zaokr = (_, v) => typeof v === 'number' ? round(v * 100) / 100 : v, POLA = ['id', 'typ', 'rodzaj', 'szer', 'suchy', 'lustro', 'bezDrzew', 'gatunek', 'gatunki', 'wys', 'gestosc', 'pietro', 'x', 'y', 'obrys', 'punkty'];
  for (const L of [M.miejsca, M.powierzchnie, M.wody, M.cieki, M.drogi, M.pomosty, M.kolizje, M.trasy, M.drzewa, M.nasadzenia]) for (const o of L) dodaj(JSON.stringify(POLA.map(p => o[p] ?? null), zaokr));
  const F = []; for (let x = -360; x < 380; x += 23) for (let y = -60; y < 420; y += 23) F.push(round(teren.wysokosc(x, y) * 20)); dodaj(F.join()); dodaj(Object.entries(R.GATUNKI).map(([k, g]) => k + g.typ + g.wys + g.pietro).join() + R.plan); return h >>> 0;
}
const pakuj = async (b, S) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());

export async function zapisz(Z, kl) {
  const TY = [...Z.typy.values()], n = TY.reduce((a, t) => a + t.l.length, 0), gl = new TextEncoder().encode(JSON.stringify({kl, n, t: TY.map(t => [t.id, t.pora, t.w, t.l.length])})), D = KOL.map(() => new Uint16Array(n)); let i = 0;
  for (const t of TY) { t.l.sort((a, b) => Math.floor(a.x / 8) - Math.floor(b.x / 8) || a.z - b.z); for (const o of t.l) { const v = [(o.x + 640) * 50, (o.z + 640) * 50, (o.y + 40) * 200, o.s * 2000, o.sy * 2000, ((o.a % 6.283185) + 6.283185) % 6.283185 * 1e4, ...(o.kol ? o.kol.map(q => q * 250) : [PUSTY, 0, 0]), ...(o.kw ? o.kw.map(q => q * 250) : [PUSTY, 0, 0]), o.norm ? (o.norm.x + 1) * 100 : PUSTY, o.norm ? (o.norm.z + 1) * 100 : 0]; v.forEach((q, k) => { D[k][i] = max(0, min(65535, round(q))); }); i++; } }
  const b = new Uint8Array(n * KOL.length * 2); D.forEach((d, k) => { const o = k * n * 2; for (let j = 0; j < n; j++) { const r = (d[j] - (j ? d[j - 1] : 0)) & 65535; b[o + j] = r & 255; b[o + n + j] = r >> 8; } });
  const p = await pakuj(b, CompressionStream), w = new Uint8Array(4 + gl.length + p.length); new DataView(w.buffer).setUint32(0, gl.length); w.set(gl, 4); w.set(p, 4 + gl.length); return w;
}
async function czytaj(R, buf, kl, opcje) {
  const w = new Uint8Array(buf), dg = new DataView(buf).getUint32(0), G = JSON.parse(new TextDecoder().decode(w.subarray(4, 4 + dg))); if (G.kl !== kl) return null;
  const b = await pakuj(w.subarray(4 + dg), DecompressionStream), n = G.n, D = KOL.map((_, k) => { const o = k * n * 2, d = new Uint16Array(n); let p = 0; for (let j = 0; j < n; j++) d[j] = p = (p + b[o + j] + (b[o + n + j] << 8)) & 65535; return d; }), Z = new R.Zielen({jakosc: opcje.jakosc, opad: opcje.opad, atlasRozm: opcje.atlasRozm}); let i = 0;
  for (const [id, pora, wr, ile] of G.t) for (let e = 0; e < ile; e++, i++) { const v = k => D[k][i], nx = v(12); let norm = null; if (nx !== PUSTY) { const x = nx / 100 - 1, z = v(13) / 100 - 1; norm = new T.Vector3(x, Math.sqrt(max(.01, 1 - x * x - z * z)), z); } Z.dodaj(id, v(0) / 50 - 640, v(2) / 200 - 40, v(1) / 50 - 640, {s: v(3) / 2000, sy: v(4) / 2000, a: v(5) / 1e4, pora, w: wr, kol: v(6) === PUSTY ? undefined : [v(6) / 250, v(7) / 250, v(8) / 250], kw: v(9) === PUSTY ? undefined : [v(9) / 250, v(10) / 250, v(11) / 250], norm}); }
  Z.licznik = {}; return Z;
}
/** pora: 'strefy' (swobodna jazda) albo 'wiosna' | 'lato' | 'jesien' (opowiesc); pliki plan_<wariant>[_pora].bin */
export async function planZieleni(R, M, teren, opcje, wariant, postep, pora = 'strefy') {
  const kl = klucz(R, M, teren); if (wariant) try { const o = await fetch(new URL(`../swiat/rosliny/plan_${wariant}${pora === 'strefy' ? '' : '_' + pora}.bin`, import.meta.url)); if (o.ok) { const Z = await czytaj(R, await o.arrayBuffer(), kl, opcje); if (Z) { Z.zGotowca = true; Z.klucz = kl; postep?.(1); return Z; } console.info('plan roslin: mapa zmieniona, licze na nowo (node gra/tools/wypal_plan.mjs)'); } } catch (e) { console.info('plan roslin: licze na nowo,', e.message); }
  const Z = R.rozmiescPowoli ? await R.rozmiescPowoli(M, teren.wysokosc, pora, opcje, postep, 45) : R.rozmiesc(M, teren.wysokosc, pora, opcje); Z.zGotowca = false; Z.klucz = kl; return Z;
}
