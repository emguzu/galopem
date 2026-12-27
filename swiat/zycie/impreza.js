 
 
 
 
import {POZY} from './pozy.js'; import {SCENKI} from './scenki.js'; import {Pula} from './pula.js';
const {sin, cos, PI, hypot, atan2, max, min, exp, random, round} = Math, ST = 180 / PI;
export const OGIEN = {x: 224, y: 54}, BOISKO = {x: 207.5, y: 51, r: 3.4}, BEREK = {x: 226.4, y: 63.8, a: 2.7, b: 2.4};
const s = (robi, ile, r = {}) => ({robi, s: ile, ...r}), kij = {narz: 'kijek'};
 
const lawka = (x, y, kat, e) => ({x: x - sin(kat / ST) * .43 * e, y: y + cos(kat / ST) * .43 * e, kat: kat + e * -6, sie: .45, stoi: true, mina: 2});
const krag = (x, y, r, i, n, o = 0) => { const q = o + i / n * 2 * PI; return {x: x + cos(q) * r, y: y + sin(q) * r, kat: (q + PI) * ST, mina: 2}; };
const spacer = (P, b) => { const n = P.length, L = [...P, ...P.slice(1, -1).reverse()]; return L.flatMap((p, i) => { const q = L[(i + 1) % L.length], k = atan2(P.at(-1)[1] - P[0][1], P.at(-1)[0] - P[0][0]), d = [p[0] - sin(k) * b, p[1] + cos(k) * b]; return i === 0 || i === n - 1 ? [{do: d, v: 1}, s('opowiada', 5, {kat: k * ST + (b > 0 ? -90 : 90)})] : [{do: d, v: 1}]; }); };
const KTO = () => [
   
  {osoba: 'krystyna', ...lawka(225.75, 53.45, 176, 1), plan: [s('opowiada', 7), s('siedzi', 6), s('smieje', 3)]}, {osoba: 'gienio', ...lawka(225.75, 53.45, 176, -1), plan: [s('siedzi', 6), s('smieje', 3.5), s('opowiada', 6)]},
  {osoba: 'jerzy', ...lawka(221.7, 55.45, -38, 1), plan: [s('opowiada', 9), s('smieje', 3), s('siedzi', 5)]}, {osoba: 'irena', ...lawka(221.7, 55.45, -38, -1), plan: [s('siedzi', 5), s('smieje', 4), s('opowiada', 5)]},
  {osoba: 'joanna', ...lawka(222.75, 57.25, -70, 1), plan: [s('smieje', 3), s('opowiada', 6), s('siedzi', 6)]}, {osoba: 'aga', ...lawka(222.75, 57.25, -70, -1), plan: [s('siedzi', 7), s('smieje', 3), s('opowiada', 4)]},
  {osoba: 'wioleta', ...lawka(219.3, 55.3, -12, 1), plan: [s('siedzi', 4), s('opowiada', 6), s('smieje', 3)]}, {osoba: 'magdalena', ...lawka(219.3, 55.3, -12, -1), plan: [s('opowiada', 5), s('siedzi', 5), s('smieje', 3)]},
   
  {osoba: 'agata', x: 222.4, y: 50.75, kat: 62, sie: .45, stoi: true, robi: 'gitara', narz: 'gitara'}, {osoba: 'michal', x: 225.8, y: 51.5, kat: 127, sie: .45, stoi: true, mina: 2, robi: 'piecze', ...kij}, {osoba: 'janek', x: 226.25, y: 54.75, kat: 200, sie: .42, stoi: true, mina: 2, robi: 'piecze', ...kij},
  {osoba: 'sylwia', x: 220.7, y: 52.7, kat: 24, sie: .45, stoi: true, mina: 2, plan: [s('siedzi', 5), s('smieje', 3.5), s('opowiada', 6)]}, {osoba: 'dz_witek', x: 221.75, y: 51.9, kat: 40, mina: 2, l: .5, plan: [s('stoi', 6), s('cieszy', 2.6), s('macha', 2.4)]},
  {osoba: 'skrzypek', x: 221, y: 50.2, kat: 50, mina: 2, plan: [s('smieje', 3), s('stoi', 6), s('opowiada', 5)]},
   
  {osoba: 'maciek', x: 233.2, y: 60.8, kat: 42, mina: 2, robi: 'gotuje', narz: 'lyzka'}, {osoba: 'sebastian', x: 232, y: 62.5, kat: -30, mina: 2, plan: [s('opowiada', 7), s('smieje', 3), s('stoi', 4)]}, {osoba: 'gira', x: 231.2, y: 60.9, kat: 10, mina: 2, plan: [s('smieje', 3), s('stoi', 5), s('opowiada', 6)]}, {osoba: 'suchy', x: 231.7, y: 59.3, kat: 50, mina: 2, plan: [s('stoi', 5), s('opowiada', 5), s('smieje', 3)]},
   
  ...['dawid', 'marta2', 'wojtek'].map((osoba, i) => ({osoba, ...krag(230.8, 52.9, .85, i, 3, 1), plan: [[s('opowiada', 6), s('smieje', 3), s('stoi', 5)], [s('stoi', 4), s('smieje', 3), s('opowiada', 5)], [s('smieje', 2.6), s('opowiada', 5), s('stoi', 6)]][i]})),
  ...['marian', 'bodzio', 'marta'].map((osoba, i) => ({osoba, ...krag(230, 47.8, .85, i, 3, .4), plan: [[s('stoi', 5), s('opowiada', 7), s('smieje', 3)], [s('opowiada', 5), s('smieje', 3), s('stoi', 5)], [s('smieje', 3), s('stoi', 6), s('opowiada', 5)]][i]})),
   
  ...['ola', 'julka'].map((osoba, i) => { const plan = spacer([[220.5, 41.6], [211, 40.2], [203, 38.6]], i ? .42 : -.42); return {osoba, x: plan[0].do[0], y: plan[0].do[1], kat: 180, mina: 2, plan}; }),
  ...['ula', 'krolik'].map((osoba, i) => { const plan = spacer([[223, 69.2], [214, 70.6], [205, 70.4]], i ? .45 : -.45); return {osoba, x: plan[0].do[0], y: plan[0].do[1], kat: 180, mina: 2, plan}; }),
   
  ...['dz_aleks', 'dz_roza', 'dz_maks', 'dz_karina', 'dz_lewko'].map((osoba, i) => ({osoba, id: 'gra' + i, ...krag(BOISKO.x, BOISKO.y, BOISKO.r, i, 5), l: .1 + i * .2})),
  ...['dz_mania', 'dz_gutek', 'dz_ania', 'dz_jurek', 'dz_nina'].map((osoba, i) => ({osoba, id: 'ber' + i, x: BEREK.x + cos(-i * .42) * BEREK.a, y: BEREK.y + sin(-i * .42) * BEREK.b, kat: 90, mina: 2, l: .15 + i * .2})),
  {gat: 'pies', x: 224.9, y: 57.3, kat: -105, robi: 'siedzi', plochosc: 1.2}, {gat: 'kot', x: 235, y: 60.2, kat: 60, robi: 'siedzi', plochosc: 1.5}];

 
POZY.kopnie ||= (P, t, a) => { const q = min(1, a.kop || 0), w = q < .35 ? -q / .35 : -1 + 2 * min(1, (q - .35) / .3), k = q > .75 ? 1 - (q - .75) / .25 : 1; P.b[1] -= .02; P.br[1] = w * -.2 * k; P.t[2] = -.06 - w * .08 * k; P.f[0][0] = .03; P.f[0][2] = -.09; P.f[1][0] = w * .36 * k; P.f[1][1] = .092 + (w < 0 ? .16 * -w : .2 * w) * k; P.f[1][2] = .08; P.s[1][0] = (w < 0 ? -.7 * -w : .25 * w) * k; P.h[0][0] = .24 * w * k; P.h[0][1] = a.hb + .22; P.h[0][2] = -.34; P.h[1][0] = -.24 * w * k; P.h[1][1] = a.hb + .2; P.h[1][2] = .34; };
POZY.smieje ||= (P, t, a) => { a.sie ? POZY.siedzi(P, t, {...a, l: .5}) : POZY.stoi(P, t, {...a, l: .3}); const q = sin(t * 15) * (.6 + .4 * sin(t * 2.1)), y = P.b[1]; P.t[2] += .07 + q * .022; P.p[2] += q * .02; P.g[2] = .2 + q * .035; P.g[1] = sin(t * .9) * .35; P.h[1][0] = .19; P.h[1][1] = y + .16; P.h[1][2] = .05; P.e[1][0] = -.4; P.e[1][1] = -.7; P.e[1][2] = 1; P.c[1] = .8; };

let WY = null;  
SCENKI.impreza = (sc, Z) => {
  const jest = a => !Z.ukryte.has(a.d.osoba), G = sc.A.filter(a => /^gra/.test(a.id || '')), B = sc.A.filter(a => /^ber/.test(a.id || '')), L = sc.A.filter(a => a.imie), b = {x: BOISKO.x, y: BOISKO.y, z: 0, vx: 0, vy: 0, vz: 0, obr: 0}; for (const a of [...G, ...B]) a.reczny = true; sc.pilka = b;
  let cel = null, odKop = 9, smiech = 2, faza = 0, tB = 0, kier = 1, kat = 0; const idz = (a, x, y, v, dt, bl) => { a.zmien('idzie'); return a.idz(x, y, v, dt, bl); }, stan = (a, robi) => { a.v = 0; a.zmien(robi); };
  const strzel = (x, y, wys) => { const d = max(1.5, hypot(x - b.x, y - b.y)), v = min(7.5, d * 1.45 + 1), k = atan2(y - b.y, x - b.x); b.vx = cos(k) * v; b.vy = sin(k) * v; b.vz = wys; odKop = 0; WY?.kop?.(b.x, b.y); };
  const nast = (nie, L) => { const Q = L.filter(a => a !== nie); return Q[Math.floor(random() * Q.length)] || nie; };
  return dt => {
     
    if ((smiech -= dt) < 0) { smiech = 4 + random() * 6; const Q = L.filter(a => a.robi === 'smieje' && jest(a)); if (Q.length) Z.zdarzenie('smiech', Q[Math.floor(random() * Q.length)], 'radosc', .55); }
     
    const P = G.filter(jest), g = Z.gracz; odKop += dt; b.x += b.vx * dt; b.y += b.vy * dt; { const t = exp(-(b.z > .02 ? .25 : 1.15) * dt); b.vx *= t; b.vy *= t; } b.z += b.vz * dt; b.vz -= 9.8 * dt; if (b.z < 0) { b.z = 0; b.vz = b.vz < -1 ? -b.vz * .5 : 0; }
    { const dx = b.x - BOISKO.x, dy = b.y - BOISKO.y, d = hypot(dx, dy); if (d > 5.6) { const w = (b.vx * dx + b.vy * dy) / d; if (w > 0) { b.vx -= 1.5 * w * dx / d; b.vy -= 1.5 * w * dy / d; } b.x = BOISKO.x + dx / d * 5.6; b.y = BOISKO.y + dy / d * 5.6; } }
    if (hypot(g.x - b.x, g.y - b.y) < .8 && Math.abs(g.v) > .4 && odKop > .4) { strzel(b.x + cos(g.kat) * 4, b.y + sin(g.kat) * 4, 1.6); cel = null; }
    const sz = hypot(b.vx, b.vy); b.obr += sz * dt / .13; WY?.pilka?.(b.x, b.y, Z.wys(b.x, b.y) + .13 + b.z, b.obr, atan2(b.vy, b.vx));
    if (P.length && (!cel || !P.includes(cel))) { const px = b.x + b.vx * .6, py = b.y + b.vy * .6; cel = P.reduce((n, a) => hypot(a.x - px, a.y - py) < hypot(n.x - px, n.y - py) ? a : n); }
    G.forEach((a, i) => {
      if (a.kopT > 0) { a.kopT -= dt; a.a.kop = 1 - a.kopT / .55; a.v = 0; return; } const kb = atan2(b.y - a.y, b.x - a.x);
      if (a === cel) { if (odKop > .45 && hypot(b.x - a.x, b.y - a.y) < .5 && b.z < .5) { if (P.length < 2) { stan(a, 'cieszy'); return; } const n = nast(a, P); a.kat = atan2(n.y - a.y, n.x - a.x); a.kopT = .55; a.a.kop = .3; a.zmien('kopnie'); strzel(n.x + (random() - .5) * 1.4, n.y + (random() - .5) * 1.4, random() < .3 ? 2.6 : .5); if (random() < .25) a.radT = 1.8; cel = n; } else if (odKop > .25) idz(a, b.x + b.vx * .22, b.y + b.vy * .22, 3.1, dt, .12); else { stan(a, 'stoi'); a.obroc(kb, dt, 6); } return; }
      if ((a.radT = (a.radT || 0) - dt) > 0) { stan(a, 'cieszy'); return; } const hx = BOISKO.x + cos(i / 5 * 2 * PI) * BOISKO.r, hy = BOISKO.y + sin(i / 5 * 2 * PI) * BOISKO.r, d = hypot(hx - a.x, hy - a.y); if (d > (a.wraca ? .25 : 1.3)) { a.wraca = true; idz(a, hx, hy, 1.9, dt, .2); } else { a.wraca = false; stan(a, 'stoi'); a.obroc(kb, dt, 5); } });
     
    tB += dt; if (faza === 0) { kat += kier * 2.45 / 2.55 * dt; if (tB > 13) { faza = 1; tB = 0; Z.zdarzenie('smiech', B[0], 'radosc', .7); } } else if (tB > 2.8) { faza = 0; tB = 0; kier = -kier; kat += kier * .42 * (B.length - 1); }
    B.forEach((a, i) => { if (faza) { stan(a, i % 2 ? 'smieje' : 'cieszy'); a.obroc(atan2(BEREK.y - a.y, BEREK.x - a.x), dt, 5); return; } const q = kat - kier * i * .42, x = BEREK.x + cos(q) * BEREK.a, y = BEREK.y + sin(q) * BEREK.b, d = hypot(x - a.x, y - a.y); idz(a, x, y, min(3.5, max(.6, d * 3.2)), dt, .04); });
  };
};

export function wlaczImpreze(z, wy = {}) {
  if (z.impreza) return z.impreza.I; WY = wy; const kto = KTO().filter(k => k.gat ? z.wz.W[k.gat] : z.plan.osoby[k.osoba] && z.wz.W[z.plan.osoby[k.osoba].cialo]).map(k => ({robi: k.plan?.[0]?.robi, ...k}));
  const sc = {d: {id: 'rodzinne_ognisko', kto, skrypt: 'impreza'}, nr: 700, id: 'rodzinne_ognisko', A: null, t: 0, m: {}, s: [OGIEN.x, OGIEN.y], r: 100, wznow: 0, imienna: true, wymus: true};
  z.kolidujeZ = new Set(kto.map(k => k.osoba).filter(Boolean)); z.impreza = sc; z.sceny.push(sc); z.licz = 0;
  const p2 = z.pula.druga = new Pula(z.wz); z.grupa.add(p2.s);  
  sc.I = {sc, ilu: kto.length, gotowe: () => (sc.A || []).filter(a => a.e).length, wylacz() { if (z.impreza !== sc) return; z._konczScene(sc); z.impreza = null; z.kolidujeZ = null; z.sceny = z.sceny.filter(q => q !== sc); for (const q of z.akt) for (const a of q.A) if (a.e?.P === p2 || a.rek?.e.P === p2) z._zdejmij(a); z.pula.druga = null; p2.s.removeFromParent(); p2.zniszcz(); WY = null; }};
  return sc.I;
}
