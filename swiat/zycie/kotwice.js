 
 
 
export function przywiaz(plan, drzewa) {
  for (const s of plan.sceny) { const k = s.drzewo; if (!k || s.przywiazana) continue; const [bx, by] = k.bylo, L = drzewa.filter(d => d.gatunek === k.gatunek).map(d => [Math.hypot(d.x - bx, d.y - by), d]).sort((a, b) => a[0] - b[0]);
    if (!L.length || L[0][0] > 15) { s.wylaczona = true; continue; } s.przywiazana = true; const dx = L[0][1].x - bx, dy = L[0][1].y - by; if (!dx && !dy) continue;
    const p = q => { if (q) { q[0] += dx; q[1] += dy; } }; p(s.srodek); p(s.pien); p(s.stadko); for (const l of s.lampy || []) p(l); for (const o of [...s.rzeczy || [], ...s.kto || []]) { o.x += dx; o.y += dy; p(o.kolXY); for (const c of o.plan || []) p(c.do); } }
  return plan;
}
