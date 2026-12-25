

export function dolozDzwieki(dz) {
  if (!dz || dz.zycie) return; const Z = dz.zycie = {L: null, ost: {}}, u = n => new URL('dzwieki/' + n, import.meta.url), dane = Promise.all([fetch(u('spis.json')).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }), fetch(u('zycie.mp3')).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); })]); dane.catch(() => {});
  dz.poBudowie(async () => { try {
    const [spis, ab] = await dane, c = dz.ctx, b = await new Promise((t, n) => { const q = c.decodeAudioData(ab, t, n); q?.catch?.(n); }), d = b.getChannelData(0), sr = b.sampleRate; let m = 0, i0 = 0; for (let k = 0; k < sr * .24; k++) if (Math.abs(d[k]) > m) { m = Math.abs(d[k]); i0 = k; } const prz = m > .2 ? i0 / sr - spis.wzorzec - .00075 : 0;
    Z.L = {}; for (const [n, T] of Object.entries(spis.probki)) Z.L['zy_' + n] = T.map(([s, dl]) => { const n = Math.round(dl * sr), a = Math.max(0, Math.round((s + prz) * sr)), o = c.createBuffer(1, n, sr); o.getChannelData(0).set(d.subarray(a, Math.min(d.length, a + n))); return o; });
  } catch (e) { dz.bledy?.push('zycie: ' + (e?.message || 'dzwieki')); } });
  const org = dz.graj; dz.graj = function (n, o = {}) { if (!n.startsWith?.('zy_')) return org.call(this, n, o); const L = Z.L?.[n]; if (!L || !dz.ctx || !dz.offline && dz.ctx.state !== 'running') return; let g = o.sila ?? .8, q = {t: o.t ?? dz.t(), g: g * .5}; if (o.x !== undefined) { const z = dz.zOdleglosci(o.x, o.y, o.zasieg || 24); if (z.g < .02) return; q = {t: q.t, g: g * .7 * z.g, pan: z.pan, lp: z.lp}; } const i = Z.ost[n] = ((Z.ost[n] ?? -1) + 1 + (L.length > 2 && Math.random() < .5 ? 1 : 0)) % L.length; return dz.puscBufor(L[i], {...q, r: .94 + Math.random() * .12, szyna: 'otoczenie', echo: .15}); };
}
