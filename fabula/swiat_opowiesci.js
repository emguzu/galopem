 
 
import {gdzie, wolne} from './mapa_pomoc.js';

 
export function policz(dane, etap, krok = 0, po = false) {
  const st = {kolory: [], pora: 'wiosna', zrobione: [], scenki: [], osada: false, ognie: [], snieg: 0, nastroj: {}, aktorzy: []}; let baza = null;
  const naWejsciu = k => {
    if (k.cel) { const c = k.cel; if (c.typ === 'dojdz') baza = c.gdzie; else if (c.typ === 'konkurencja') baza = {trasa: c.trasa, s: 0}; else if (c.typ === 'skoki') baza = {trasa: c.trasa, s: c.hopki[0]}; if (!k.aktorzy && c.typ !== 'konkurencja') st.aktorzy = []; }
    if (k.aktorzy) st.aktorzy = k.aktorzy.map(a => ({baza, ...a}));
  };
  const naWyjsciu = k => {
    if (k.pora) st.pora = k.pora;
    if (k.kolor) { if (!st.kolory.includes(k.kolor)) st.kolory.push(k.kolor); st.aktorzy = st.aktorzy.filter(a => !(a.kto === 'naczynie' && a.kolor === k.kolor)); }
    if ('swiat' in k) st.nastroj = {...k.swiat};
    for (const q of k.zaczepki || []) if (q[4]?.swiat) st.nastroj = {...st.nastroj, ...q[4].swiat};
    if (!k.scenka) return; const s = dane.scenki[k.scenka]; st.scenki.push(k.scenka);
    for (const [, typ, d] of s.ujecia.flatMap(u => u.zdarzenia || [])) {
      if (typ === 'osada') st.osada = !!d.ozywa; else if (typ === 'snieg') st.snieg = d.moc;
      else if (typ === 'ogien') { st.ognie = st.ognie.filter(o => JSON.stringify(o.gdzie) !== JSON.stringify(d.gdzie)); if (d.moc) st.ognie.push({gdzie: d.gdzie, moc: d.moc}); }
    }
    if (s.zostaje) { const {aktorzy, ...n} = s.zostaje; st.nastroj = n; if (aktorzy) st.aktorzy = aktorzy.map(a => ({baza, ...a})); }
  };
  for (const e of dane.historia.etapy) {
    for (let i = 0; i < e.kroki.length; i++) { const k = e.kroki[i], teraz = e.id === etap && i === krok; if (teraz && !po) { naWejsciu(k); return st; } naWejsciu(k); naWyjsciu(k); if (teraz) return st; }
    st.zrobione.push(e.id); st.nastroj = {};  
  }
  return st;
}
 
export function postaw(M, historia, a, gracz, wolneF) {
  const w = {kto: a.kto, poza: a.poza || 'stoi'}; if (a.kolor) w.kolor = a.kolor; if (a.poza === 'jedzie') return w;  
  let p, x, y;
  if (a.gdzie === 'gracz') { if (!gracz) return null; p = gracz; const k = gracz.kat || 0, kat = [a.przed ?? .35, .35, -.35, .8, -.8, 1.4, -1.4, 2.2, -2.2, 3.1], odl = [a.odl || 3.2, 3.9, 2.7, 4.8, 6]; let naj = null;   for (const ok of [wolneF, (x, y) => wolne(M, x, y)]) { if (!ok) continue; for (const od of odl) { for (const o of kat) { const xx = p.x + Math.cos(k + o) * od, yy = p.y + Math.sin(k + o) * od; if (ok(xx, yy)) { naj = [xx, yy]; break; } } if (naj) break; } if (naj) break; } if (!naj) return null; [x, y] = naj; }
  else { p = gdzie(M, a.gdzie || a.baza, null, historia); if (!p) return null; const c = Math.cos(p.kat || 0), s = Math.sin(p.kat || 0), u = a.wzdluz || 0, b = a.bok || 0; x = p.x + (a.dx || 0) + u * c - b * s; y = p.y + (a.dy || 0) + u * s + b * c; }
  const d = Math.hypot(p.x - x, p.y - y), k = (d > .3 ? Math.atan2(p.y - y, p.x - x) : (p.kat || 0) + Math.PI) + (a.obrot || 0) * Math.PI / 180; if (a.kat != null) return {...w, x, y, kat: a.kat * Math.PI / 180}; return {...w, x, y, kat: Math.atan2(Math.sin(k), Math.cos(k))};
}
