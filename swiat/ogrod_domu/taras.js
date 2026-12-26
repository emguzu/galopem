 
import {Zbior, RAD, sin, cos, min, max, mix, hypot, round, PI} from '../miejsca/baza.js';
import {O, KAT, DL, SZER, ZT, ZP, ZL, ZW, BASEN, DACH, BASTION, SCHODY, GLAZY, BLUSZCZ, LAMPA, PARASOL, PRYSZNIC, HYDRANT, naPlan} from './uklad.js';
export const GRAFIT = '#474c52', OCYNK = '#aab6bd', CEGLA = '#b98368', CEGLA2 = '#a06a54', MODRZEW = '#c4966a', KAM = ['#bdb4a5', '#a8a49e', '#c9bda8', '#9da3a3', '#c0a792', '#b3aa96'];
const FUGA = '#c4b9a6', B = BASEN, D = DACH;
 
export const zDachu = v => ZT + mix(D.z0, D.z1, (v - D.v0) / (D.v1 - D.v0));

function mur(z, H, a, b, gora, o = {}) {  
  const L = hypot(b[0] - a[0], b[1] - a[1]), gr = s => H(...naPlan(a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L)), zs = gora - (o.cegla ?? .66), d0 = ZL - .35, n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], t = (s, zz, w = 0) => [a[0] + (b[0] - a[0]) * s / L + n[0] * w, a[1] + (b[1] - a[1]) * s / L + n[1] * w, zz];
  z.X.lico.sciana(z, t, L, d0, zs + .02, n, {dziury: o.dziury || [], ile: o.ile ?? round(L * 1.1), gr}); z.osobno(() => 0, () => z.quad(t(0, d0, -.06), t(L, d0, -.06), t(L, zs, -.06), t(0, zs, -.06), {c: FUGA}));  
  z.quad(t(0, zs, .05), t(L, zs, .05), t(L, gora - .08, .05), t(0, gora - .08, .05), {c: CEGLA, t: 'mur', rz: 2, ciem: [.86, 1.04]}); z.quad(t(L, zs, .05), t(0, zs, .05), t(0, zs, 0), t(L, zs, 0), {c: CEGLA2, ton: .6});
  const m = Math.round(L / .68); z.osobno(() => { for (let i = 0; i < m; i++) { const s = (i + .5) / m * L, p = t(s, gora - .085, -.12); z.box(p[0], p[1], p[2], L / m - .02, .44, .085, {rz: Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD, c: i % 3 ? CEGLA : CEGLA2, t: 'mur', j: .24, pom: 't'}); } }, () => z.quad(t(0, gora, .1), t(L, gora, .1), t(L, gora, -.34), t(0, gora, -.34), {c: CEGLA, t: 'mur'}));
}
function balustrada(z, a, b, slupki) {  
  const L = hypot(b[0] - a[0], b[1] - a[1]), t = (s, h) => [a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L, ZT + h], o = {c: OCYNK, t: 'metal'}, kat = Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD;
  for (const s of slupki) { const p = t(s, -.02); z.box(...p, .12, .12, 1.1, {...o, rz: kat}); z.blisko(() => z.box(p[0], p[1], ZT + 1.08, .15, .15, .02, {...o, rz: kat})); }
  z.belka(t(0, 1.02), t(L, 1.02), .09, {...o, bezk: 1}, .05); z.belka(t(0, .13), t(L, .13), .05, {...o, bezk: 1}, .045); const n = Math.round(L / .14);
  z.osobno(() => { for (let i = 1; i < n; i++) { const s = i * L / n; z.quad(t(s - .012, .14), t(s + .012, .14), t(s + .012, 1), t(s - .012, 1), {...o, dwa: 1, j: .1, obr: true}); }; }, () => { const m = Math.round(L / .5); for (let i = 1; i < m; i++) z.quad(t((i - .13) * L / m, .14), t((i + .13) * L / m, .14), t((i + .13) * L / m, 1), t((i - .13) * L / m, 1), {...o, ton: .92, dwa: 1}); });
}

export default function taras(H, X) {
  const z = new Zbior('ogrod_taras', {zasieg: 170, bliz: 10, prog: 14}); z.X = X;
  z.w(O[0], O[1], 0, KAT, () => {
     
    z.grunt(ZL, .8, .75); const okno = [[11 - 6.2, 11 - 4.8, -1.8, -1.12]];
    mur(z, H, [DL, SZER], [0, SZER], ZT, {dziury: okno, ile: 13}); mur(z, H, [0, SZER], [0, 0], ZT); mur(z, H, [DL, 0], [DL, SZER], ZT);
    { const b = BASTION; mur(z, H, [0, b.v1], [b.u0, b.v1], b.z, {cegla: .3}); mur(z, H, [b.u0, b.v1], [b.u0, b.v0], b.z, {cegla: .3}); } z.grunt();
    { const b = BASTION, h = b.z - .09; z.quad([b.u0 + .1, b.v0, h], [b.u1, b.v0, h], [b.u1, b.v1 - .1, h], [b.u0 + .1, b.v1 - .1, h], {c: '#4b382b', t: 'slama'}); }
     
    { const u = 5.5, v = SZER + .05; for (const [du, h, dx, dz] of [[0, -1.24, 1.42, .11], [0, -1.86, 1.42, .1], [-.66, -1.76, .11, .52], [.66, -1.76, .11, .52]]) z.box(u + du, v, h, dx, .2, dz, {c: '#8d8f8c', t: 'kamien'}); }
     
    const de = (u0, v0, u1, v1, o = {}) => z.quad([u0, v0, ZT], [u1, v0, ZT], [u1, v1, ZT], [u0, v1, ZT], {c: MODRZEW, t: 'deski', n: [max(1, Math.round((u1 - u0) / 2.6)), 1], j: .05, obr: false, ...o});
    z.osobno(() => { z.quad([0, 0, ZT - .014], [DL, 0, ZT - .014], [DL, B.v0, ZT - .014], [0, B.v0, ZT - .014], {c: '#4a3524', ton: 1}); z.quad([0, B.v1, ZT - .014], [DL, B.v1, ZT - .014], [DL, SZER - .18, ZT - .014], [0, SZER - .18, ZT - .014], {c: '#4a3524', ton: 1}); for (const [a, b] of [[0, B.u0], [B.u1, DL]]) z.quad([a, B.v0, ZT - .014], [b, B.v0, ZT - .014], [b, B.v1, ZT - .014], [a, B.v1, ZT - .014], {c: '#4a3524', ton: 1});
      const sz = .1475; for (let i = 0, v = 0; v < SZER - .2; i++, v += sz) for (const [a, b] of v + sz > B.v0 && v < B.v1 ? [[-.02, B.u0], [B.u1, DL + .02]] : [[-.02, DL + .02]]) { let u = a; while (u < b - .01) { let e = b - a < 2.5 ? b : Math.min(b, u + z.los(2.2, 4.4)); if (b - e < .9) e = b; z.quad([u + .003, v, ZT], [e - .003, v, ZT], [e - .003, v + sz - .011, ZT], [u + .003, v + sz - .011, ZT], {c: z.z(MODRZEW, '#cda37a', '#b98d66', '#c8a07c'), t: 'gladkie', j: .1}); u = e; } } }, () => {
    de(-.02, 0, DL + .02, 1.5); de(-.02, 1.5, DL + .02, 3); de(-.02, 3, DL + .02, B.v0); de(-.02, B.v0, B.u0, 6.1, {n: [1, 1]}); de(-.02, 6.1, B.u0, B.v1, {n: [1, 1]}); de(B.u1, B.v0, DL + .02, 6.1, {n: [1, 1]}); de(B.u1, 6.1, DL + .02, B.v1, {n: [1, 1]}); de(-.02, B.v1, DL + .02, SZER - .18); });
    z.box(DL / 2, .03, ZP - .12, DL + .04, .1, ZT - ZP + .125, {c: '#a97c52', t: 'belka'});
    { const r = .16, o = {c: '#9d7450', t: 'belka'}, uw = B.u1 - B.u0 + 2 * r, vw = B.v1 - B.v0; z.box((B.u0 + B.u1) / 2, B.v0 - r / 2, ZT - .04, uw, r, .055, o); z.box((B.u0 + B.u1) / 2, B.v1 + r / 2, ZT - .04, uw, r, .055, o); z.box(B.u0 - r / 2, (B.v0 + B.v1) / 2, ZT - .04, r, vw, .055, o); z.box(B.u1 + r / 2, (B.v0 + B.v1) / 2, ZT - .04, r, vw, .055, o);  
      const m = {c: '#27455a', t: 'kamien', ton: 1}, q = (a, b) => z.quad([...b, ZW - .05], [...a, ZW - .05], [...a, ZT], [...b, ZT], m); q([B.u0, B.v0], [B.u1, B.v0]); q([B.u1, B.v0], [B.u1, B.v1]); q([B.u1, B.v1], [B.u0, B.v1]); q([B.u0, B.v1], [B.u0, B.v0]); }
    z.blisko(() => {  
      for (const v of [4.95, 5.35]) z.rura([[1.35, v, ZT], [1.35, v, ZT + .72], [1.55, v, ZT + .86], [1.9, v, ZT + .8], [2.15, v, ZT + .3], [2.2, v, ZW - .1]], .02, 6, {c: '#c9d2d6', t: 'metal'});
      z.box(10.05, 6.1, ZT + .4, .42, 2.5, .05, {c: MODRZEW, t: 'deski', spod: 1}); for (const v of [5, 7.2]) z.box(10.05, v, ZT, .38, .08, .4, {c: MODRZEW, t: 'belka'}); z.rura([[10.05, 5.1, ZT + .2], [10.05, 7.1, ZT + .2]], .13, 9, {c: '#9fc3cf', kon: '#d6e6ea'});
      for (const [u, v, k, c] of [[2.6, 4.2, 70, '#d9698a'], [2.78, 4.22, 84, '#d9698a'], [6.1, 4.13, 96, '#e5a13c'], [6.27, 4.17, 88, '#e5a13c']]) z.box(u, v, ZT, .2, .08, .025, {rz: k, c}); for (const [v, c, h] of [[5.5, '#e9e0cc', 0], [5.52, '#cf6f58', .06], [6.4, '#6fa3a8', 0]]) z.box(10.05, v, ZT + .45 + h, .34, .42, .06, {c, j: .05}); });
     
    balustrada(z, [.05, SZER - .12], [DL - .05, SZER - .12], [0, 3.63, 7.27, 10.9]); balustrada(z, [.02, .12], [.02, SZER - .12], [0, 4.1]); balustrada(z, [DL - .02, .12], [DL - .02, SZER - .12], [0, 4.1]);
    z.zar(() => z.tocz(LAMPA[0], LAMPA[1], ZT + 1.12, [[.03, 0], [.13, .06], [.165, .17], [.13, .28], [0, .34]], 10, {c: '#fff1d2', ton: 1}), LAMPA[0], LAMPA[1], ZT + 1.3, {kolor: '#ffe0b0', r: 6, moc: .8});
     
    const st = {c: GRAFIT, t: 'metal', j: .06};
    for (const u of D.slupy) { for (const v of [D.vA, D.vB]) { z.box(u, v, ZT, .09, .09, zDachu(v) - ZT - .16, st); z.blisko(() => z.box(u, v, ZT, .19, .19, .015, st)); } z.belka([u, D.v0 - .12, zDachu(D.v0 - .12) - .1], [u, D.v1 + .1, zDachu(D.v1 + .1) - .1], .06, st, .14); }
    for (const v of [D.vA, D.vB]) z.belka([D.u0, v, zDachu(v) - .12], [D.u1, v, zDachu(v) - .12], .06, st, .12); for (const f of [.27, .5, .73]) { const v = mix(D.v0, D.v1, f); z.belka([D.u0, v, zDachu(v) - .035], [D.u1, v, zDachu(v) - .035], .045, st, .06); }
    { const v = D.v1 + .12, h = zDachu(D.v1) - .1; z.belka([D.u0 - .05, v, h], [D.u1 + .05, v, h], .11, st, .09); z.blisko(() => z.rura([[D.u1 - .05, v, h], [D.u1 - .02, D.vB + .1, h - .25], [D.u1 - .02, D.vB + .1, ZT]], .035, 6, st)); }
     
    const rama = (a, b) => { const g = v => zDachu(v) - .24; for (const p of [a, b]) z.belka([p[0], p[1], ZT], [p[0], p[1], g(p[1])], .04, st); z.belka([a[0], a[1], ZT + .03], [b[0], b[1], ZT + .03], .04, st); z.belka([a[0], a[1], g(a[1])], [b[0], b[1], g(b[1])], .04, st); };
    for (const [v0, v1, d] of TAFLE_NE) rama([10.74 - d, v0], [10.74 - d, v1]); for (const [u0, u1, d] of TAFLE_NW) rama([u0, 8.2 - d], [u1, 8.2 - d]);
     
    { const p = PARASOL, h = 2.35; z.rura([[p.u, p.v, ZT], [p.u, p.v, ZT + h + .25]], .028, 7, {c: '#d8cdb8'}); z.tocz(p.u, p.v, ZT, [[.3, 0], [.3, .06], [.08, .1], [.06, .3]], 10, {c: '#8d8f8c', t: 'kamien'}); const n = 8, R = 1.45; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, e = [p.u, p.v, ZT + h + .22], x = [p.u + cos(a) * R, p.v + sin(a) * R, ZT + h - .28], y = [p.u + cos(b) * R, p.v + sin(b) * R, ZT + h - .28], c = i % 2 ? '#e88f68' : '#f0a079', d = q => [q[0], q[1], q[2] - .17]; z.wiel([x, y, e], {c, dwa: 1, j: .06}); z.plotno(d(x), d(y), y, x, {c, dwa: 1, nu: 2, nv: 1, fal: (_, w) => (1 - w) * .35}); } }
    { const p = PRYSZNIC, o = {c: '#b06d45', t: 'metal'}; z.box(p.u, p.v, ZT, .92, .92, .035, {c: '#8f9190', t: 'kamien'}); z.rura([[p.u + .32, p.v, ZT], [p.u + .32, p.v, ZT + 2.15], [p.u + .2, p.v, ZT + 2.3], [p.u - .1, p.v, ZT + 2.3]], .022, 7, o); z.tocz(p.u - .1, p.v, ZT + 2.22, [[.13, 0], [.13, .02], [.02, .08]], 10, {...o}); z.blisko(() => { z.rura([[p.u + .26, p.v - .12, ZT + 1.1], [p.u + .26, p.v + .12, ZT + 1.1]], .025, 6, o); z.box(p.u + .3, p.v + .32, ZT + 1.35, .03, .34, .75, {c: '#efe4cf', j: .04}); }); }
    { const [u, v] = HYDRANT, g = H(...naPlan(u, v)); z.tocz(u, v, g - .05, [[.1, 0], [.1, .1], [.065, .14], [.065, .68], [.1, .72], [.1, .8], [.05, .92], [.02, 1]], 8, {c: '#a8402f', t: 'metal'}); z.blisko(() => z.os(u, v - .14, g + .64, [[.045, 0], [.045, .28]], 7, {c: '#a8402f'})); }
     
    { const s = SCHODY, n = s.n, dv = (s.v1 - s.v0) / n, dz = (ZP - ZL) / (n + 1), us = (s.u0 + s.u1) / 2; for (let i = 0; i < n; i++) {  
      const zz = ZP - dz * (i + 1), v = s.v0 + dv * (i + .5), ile = i % 3 === 1 ? 2 : 3, W = s.u1 - s.u0 + .06, dz2 = Array.from({length: ile}, () => z.los(.7, 1.35)), suma = dz2.reduce((a, q) => a + q); let u = s.u0 - .03; const omsz = i % 3 !== 0;
      dz2.forEach((q, j) => { const w = W * q / suma, us = u + w / 2, wy = z.los(-.05, .025), prz = z.los(-.08, .13), k = z.z('#a39b8b', '#8f9070', '#b1a490', '#838a62', '#958f85'), kat = z.los(-7, 7), g = dv + .13; u += w;
        z.w(us, v + prz * .5, 0, kat, () => { const x = w / 2 - .012, y0 = -g / 2, y1 = g / 2 + prz * .4, h = zz + wy, sk = z.los(.04, .13), T = [[-x + sk, y0, h], [x, y0, h], [x, y1 - sk, h - .012], [x - sk, y1, h - .02], [-x + sk * .6, y1, h - .02], [-x, y1 - sk * .8, h - .012]]; z.wiel(T, {c: k, t: 'kamien', j: .1});
          for (const [p, q] of [[1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]) { const A = T[p], B = T[q], nos = p === 3; if (nos) z.quad([A[0], A[1] + .012, A[2] - .045], [B[0], B[1] + .012, B[2] - .045], B, A, {c: '#d2c7b2', t: 'gladkie', j: .06}); z.quad([A[0], A[1], h - .36], [B[0], B[1], h - .36], [B[0], B[1] + (nos ? .012 : 0), B[2] - (nos ? .045 : 0)], [A[0], A[1] + (nos ? .012 : 0), A[2] - (nos ? .045 : 0)], {c: '#57504c', t: 'kamien', ciem: [.6, 1]}); }
          if (omsz && j !== 1) z.blisko(() => z.glaz(z.z(-1, 1) * w * .32, y0 + .1, h + .002, .17, .09, .03, {d: 0, c: '#6d8440', cm: '#7c9446', mech: 1, t: 'slama'})); }); if (j) z.X.dom.kepka(z, 'zdzbla', u - w, v + dv * .32, zz - dz * .4, 1, .24, .2, ['#7f9a48', '#94a856'], .9, 1.3, {w: .2}); });
    } }
    for (const [u, v, rx, ry, rz, kat, nad] of GLAZY) { const g = H(...naPlan(u, v)); z.glaz(u, v, g + nad, rx, ry, rz, {lod: 1, mech: .35, kat, c: z.z('#a59f96', '#98928b', '#a8958a')}); z.plama(u, v, rx * 1.1, ry * 1.1, kat, .6); }
    { const b = BLUSZCZ, g = ZP; z.glaz(b.u, b.v, g + .25, b.r * .88, b.r * .82, b.h * .72, {d: 1, c: '#3a5a33', cm: '#4a6d39', mech: 1, t: 'slama', j: .05}); for (let i = 0; i < 84; i++) { const a = i * 2.4 + z.los(-.2, .2), h = (i + .5) / 84, e = Math.asin(h * .98), x = cos(a) * cos(e), y = sin(a) * cos(e), f = z.los(.93, 1.06); z.X.dom.tarcza(z, 'klon', [b.u + x * b.r * .95 * f, b.v + y * b.r * .9 * f, g + .16 + h * b.h * .8 * f], [x, y, h * .8 + .15], z.los(.4, .56), z.z('#4a7238', '#3b6231', '#5d8842', '#41703a'), {j: .3}); } z.plama(b.u, b.v, 1.3, 1.25, 0, .7); }
  });
  return z;
}
 
export const TAFLE_NE = [[4.1, 5.5, 0], [5.45, 6.85, .06], [6.8, 8.15, 0]], TAFLE_NW = [[9.35, 10.7, 0], [9.25, 10.6, .07]];
