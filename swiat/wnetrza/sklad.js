 
import {Bryly, uloz, tablice, WAR, naPietrze} from './bryly.js';
import {mury} from './mury.js';
import {umebluj} from './meble.js';
import {DRZWI} from './plan.js';
 
function skrzydla(b) { for (const d of DRZWI) for (const [nazwa, x, y, kat, sz, z0, z1] of d.skrz) { b.g = 'drzwi:' + nazwa; const c = '#9a6444', D = {l: 'drewno', c, bez: ''}, h = z1 - z0, W = d.szyba; b.w(x, y, z0, kat, b => {
  const g0 = W ? W[0] : 0, g1 = W ? W[1] : 0, r = .1; b.kl(0, -.025, 0, r, .025, h, D); b.kl(sz - r, -.025, 0, sz, .025, h, D); b.kl(r, -.025, h - r, sz - r, .025, h, D); b.kl(r, -.025, 0, sz - r, .025, W ? g0 : h * .1, D);
  if (W) { b.kl(r, -.025, g1, sz - r, .025, h - r, D); for (const k of [-1, 1]) b.q([r, k * .004, g0], [sz - r, k * .004, g0], [sz - r, k * .004, g1], [r, k * .004, g1], {c: '#dfe9e2', em: .8, n: [0, k, 0]}); b.kl(sz / 2 - .012, -.018, g0, sz / 2 + .012, .018, g1, D); if (g1 - g0 > 1.4) for (const f of [1 / 3, 2 / 3]) b.kl(r, -.018, g0 + (g1 - g0) * f - .012, sz - r, .018, g0 + (g1 - g0) * f + .012, D); }
  else { b.kl(r, -.012, h * .1, sz - r, .012, h - r, {...D, c: '#8a5638'}); b.kl(r, -.025, h * .5 - .05, sz - r, .025, h * .5 + .05, D); }
  for (const k of [-1, 1]) { b.kl(sz - .08, k * .03 - .006, .94, sz - .03, k * .03 + .006, 1.14, {c: '#e0aa4e', bez: ''}); b.belka([sz - .055, k * .06, 1.07], [sz - .17, k * .06, 1.07], .018, .018, {c: '#e0aa4e', konce: 1}); } }); } b.g = 'parter'; }
export function sklad() { const b = new Bryly(); mury(b); umebluj(b); skrzydla(b); for (const q of b.k) if (q.g === 'parter' && q.P.every(([x, y]) => x > -7.99 && x < -4.7 && y < -1.74)) q.g = 'klatka';  
  const par = b.k.filter(q => !naPietrze(q.g)), pie = b.k.filter(q => naPietrze(q.g)), Hp = uloz(par), Hd = uloz(pie), G = {}; for (const q of b.k) (G[q.g] ||= []).push(q); return {b, H: {parter: Hp, pietro: Hd}, grupy: G, wysokosc: g => naPietrze(g) ? Hd : Hp}; }
export {tablice, WAR};
