 
 
export function rozpisz(def) { const b = 60 / (def.bpm || 96), W = []; for (let t = 0; t < def.takty; t++) for (const s of def.stuk) W.push({t: (1 + t) * def.wTakcie * b + s * b, takt: t, s, ok: null}); return {b, W, koniec: (1 + def.takty) * def.wTakcie * b}; }
export function ocen(W, t, okno = .24) { let n = null; for (const u of W) if (u.ok === null && Math.abs(u.t - t) <= okno && (!n || Math.abs(u.t - t) < Math.abs(n.t - t))) n = u; if (n) n.ok = Math.abs(n.t - t) <= .1 ? 'rowno' : 'dobrze'; return n; }
