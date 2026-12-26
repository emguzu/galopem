 
 
 
import * as T from '../lib/three.module.js';
 
export function przytrzymaj(r) { for (const p of r.info.programs) if (!p.trzymany) { p.trzymany = true; p.usedTimes++; } }
const siatek = o => { let n = 0; o.traverse(q => { if (q.isMesh || q.isPoints || q.isSprite || q.isLine) n++; }); return n; }, zeSwiatlem = o => { let s = false; o.traverse(q => { if (q.isLight) s = true; }); return s; };
export async function rozgrzej({r, scena, kam, cie, slonce, dodatki = [], tylko = null, klatka, oddech, porcja = 24}) {
  const tymcz = dodatki.filter(Boolean); for (const m of tymcz) scena.add(m);
  const gora = scena.children.filter(o => !zeSwiatlem(o)), L = []; for (const o of gora) { if (o.userData.tylkoCien || tylko && !tylko.includes(o)) continue; const n = siatek(o); if (!n) continue; if (n > porcja && o.children.length > 1 && !o.isMesh) for (const q of o.children) L.push([q, o, siatek(q)]); else L.push([o, null, n]); }
  const rysuj = (P, cien) => {
    const st = new Map(), zap = q => { if (!st.has(q)) st.set(q, [q.visible, q.frustumCulled]); }, pokaz = new Set(P.map(p => p[0])), vp = r.getViewport(new T.Vector4()), {widok, wszystko} = cie;
    for (const o of gora) { zap(o); o.visible = false; } for (const [o, ro] of P) { if (ro) { zap(ro); ro.visible = true; for (const d of ro.children) if (!pokaz.has(d)) { zap(d); d.visible = false; } } o.traverse(q => { if (q !== o && q.userData.tylkoCien) return; zap(q); q.visible = true; q.frustumCulled = false; }); }
    try { cie.widok = null; cie.wszystko = cien; slonce.shadow.needsUpdate = cien; r.setViewport(0, 0, 2, 2); r.render(scena, kam); } finally { r.setViewport(vp); cie.widok = widok; cie.wszystko = wszystko; for (const [q, [v, f]] of st) { q.visible = v; q.frustumCulled = f; } } klatka();
  };
  let P = [], n = 0; for (const u of L) { P.push(u); n += u[2]; if (n >= porcja) { rysuj(P, false); P = []; n = 0; await oddech(); } } if (P.length) { rysuj(P, false); await oddech(); }
  rysuj(gora.filter(o => !o.userData.tylkoCien && (!tylko || tylko.includes(o))).map(o => [o, null]), true);  
  for (const m of tymcz) m.removeFromParent();
}
