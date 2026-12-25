


import {OX, OY} from '../kit.js';
import {M} from '../mapa.js';
import {Zbior, RAD, TAU, sin, cos, hypot, max, abs, mix, gl, kolor, okrag} from './baza.js';
import {napis} from './napisy.js';
const O = M.obiekty.find(o => o.typ === 'pamiatka_diany') || {x: 152.4, y: 108}, KAT = 125, C = cos(KAT * RAD), S = sin(KAT * RAD), plan = (x, y) => [O.x + x * C - y * S, O.y + x * S + y * C];
export const DIANA = {p: [O.x, O.y], stoi: plan(0, -2.6), lawka: [O.x + 1.4, O.y + 3.7], katLawki: 11, r: 5.2};
let powiedz = () => {}; export const naZdarzenie = f => { powiedz = f; };
const KAM = '#bbb3a3', MECH = '#6d8a40', CIEMNY = '#4f6b34';


const lico = () => napis('diana', 300, 236, (g, w, h) => {
  g.fillStyle = '#d6cdbb'; g.fillRect(0, 0, w, h); let s = 11; const l = () => (s = s * 48271 % 2147483647) / 2147483647;
  for (let i = 0; i < 150; i++) { g.globalAlpha = .13; g.fillStyle = l() < .5 ? '#8d8577' : '#e4dccb'; g.beginPath(); g.ellipse(l() * w, l() * h, 4 + l() * 26, 2 + l() * 9, l() * .7 - .3, 0, 7); g.fill(); }
  for (let i = 0; i < 70; i++) { const a = l() * TAU, r = .86 + l() * .25; g.globalAlpha = .3; g.fillStyle = l() < .5 ? '#7d9150' : '#64803a'; g.beginPath(); g.ellipse(w / 2 + cos(a) * r * w / 2, h / 2 + sin(a) * r * h / 2, 7 + l() * 15, 5 + l() * 9, l() * 3, 0, 7); g.fill(); } g.globalAlpha = 1;
  const lapa = () => { const e = (x, y, a, b, k) => { g.beginPath(); g.ellipse(w / 2 + x, 68 + y, a, b, k, 0, 7); g.fill(); }; e(-27, -7, 8.5, 12, -.45); e(-10, -23, 9, 13.5, -.12); e(10, -23, 9, 13.5, .12); e(27, -7, 8.5, 12, .45); g.beginPath(); g.moveTo(w / 2, 62); g.bezierCurveTo(w / 2 + 13, 62, w / 2 + 25, 80, w / 2 + 21, 89); g.bezierCurveTo(w / 2 + 17, 98, w / 2 + 8, 92, w / 2, 92); g.bezierCurveTo(w / 2 - 8, 92, w / 2 - 17, 98, w / 2 - 21, 89); g.bezierCurveTo(w / 2 - 25, 80, w / 2 - 13, 62, w / 2, 62); g.fill(); };
  g.font = "italic 700 70px Georgia, 'Times New Roman', serif"; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  for (const [dx, dy, c] of [[1.5, 3, '#eee6d4'], [0, 0, '#4a4038'], [.8, 1.6, '#5f5348']]) { g.save(); g.translate(dx, dy); g.fillStyle = c; lapa(); g.fillText('Diana', w / 2, 170); g.restore(); }
});


function glaz(z) {
  const N = 20, obr = a => { const c = cos(a), s = sin(a), r = 1 + .05 * sin(3 * a + .6) + .035 * sin(5 * a + 2.1); return [c * .66 * r * (1 - .13 * max(0, s)), .47 + s * (s > 0 ? .52 : .6) * r + c * .045]; }, R = [[.8, -.25], [.88, -.215], [.985, -.08], [1, .06], [.93, .22], [.7, .36], [.36, .42]], sr = [0, .47];
  const P = R.map(([k, y], i) => Array.from({length: N}, (_, q) => { const [x, h] = obr(q / N * TAU), d = i > 1 ? z.los(-.028, .028) : 0; return [sr[0] + (x - sr[0]) * (k + d), y + (i > 1 ? z.los(-.025, .025) : 0), sr[1] + (h - sr[1]) * (k + d)]; })), a = kolor(KAM), m = kolor(MECH), c2 = kolor(CIEMNY);
  const tr = (...T3) => { const [A, B, D] = T3, u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], v = [D[0] - A[0], D[1] - A[1], D[2] - A[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = hypot(...n) || 1, t = z.los(.94, 1.06), I = T3.map(p => { const g = [p[0] / .44, (p[1] - .06) / .2, (p[2] - .47) / .3], G = hypot(...g) || 1, nn = [0, 1, 2].map(e => n[e] / L * .62 + g[e] / G * .38), f = gl((nn[2] - .12 + sin(p[0] * 9 + p[1] * 7) * .22 + max(0, p[1]) * .5) / .55) * .92, w = [0, 1, 2].map(e => mix(a[e], mix(m[e], c2[e], .5 + .5 * sin(p[0] * 13 + p[2] * 8)), f)); return z.v(...p, ...nn, p[0] + p[1], .3 + p[2] * .4, 7, w, t * mix(.72, 1.08, gl(p[2] * 1.4))); }); z.tr(...I); };
  for (let i = 0; i < R.length - 1; i++) for (let q = 0; q < N; q++) { const e = (q + 1) % N; tr(P[i][q], P[i + 1][e], P[i][e]); tr(P[i][q], P[i + 1][q], P[i + 1][e]); } for (let q = 0; q < N; q++) tr(P[R.length - 1][q], [0, .43, .5], P[R.length - 1][(q + 1) % N]);
  const r = lico(); z.do_('napis', () => { const e = z.K.napis, x0 = -.53, x1 = .53, h0 = .06, h1 = .895, v = p => { const i = z.v(p[0], p[1], p[2], 0, -1, .12, 0, 0, 0, [1, 1, 1], 1.35); e.u[i * 2] = mix(r[0], r[2], (p[0] - x0) / (x1 - x0)); e.u[i * 2 + 1] = mix(r[3], r[1], (p[2] - h0) / (h1 - h0)); return i; }, s = v([0, -.25, .47]), I = P[0].map(v); for (let q = 0; q < N; q++) z.tr(s, I[q], I[(q + 1) % N]); });
}
const plytka = (z, x, y, r, h, kat, c) => { const L = Array.from({length: 7}, (_, i) => { const a = i / 7 * TAU, q = r * z.los(.86, 1.1); return [cos(a) * q * 1.18, sin(a) * q * .9]; }); z.w(x, y, h, kat, () => { for (let i = 0; i < 7; i++) { const [a, b] = L[i], [d, e] = L[(i + 1) % 7]; z.quad([a * 1.05, b * 1.05, -.1], [d * 1.05, e * 1.05, -.1], [d, e, .07], [a, b, .07], {c, t: 'kamien', ton: .78}); } z.wiel(L.map(([a, b]) => [a, b, .07]), {c, t: 'kamien', ton: 1.04}); }); };

const listek = (z, a, b, sz, c, w0, w1, j = 1) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = hypot(dx, dy) || 1, px = -dy / L * sz, py = dx / L * sz, m = [mix(a[0], b[0], .5), mix(a[1], b[1], .5), mix(a[2], b[2], .62)], k = kolor(c), v = (p, w, t) => z.v(...p, dx / L * .2, dy / L * .2, 1, 0, .5, 0, k, j * t, w), A = v(a, w0, .72), B = v(b, w1, 1.12), E = v([m[0] + px, m[1] + py, m[2]], (w0 + w1) / 2, 1), F = v([m[0] - px, m[1] - py, m[2]], (w0 + w1) / 2, .94); z.tr(A, F, B); z.tr(A, B, E); };
const paproc = (z, x, y, h, sk) => z.do_('tkanina', () => okrag(8, (a0, i) => { const a = a0 + z.los(-.2, .2), d = sk * z.los(.46, .62), g = sk * z.los(.34, .46), c = z.z('#6f9440', '#7fa24a', '#5f8438'), p = t => [x + cos(a) * d * t, y + sin(a) * d * t, h + g * sin(t * 2.25)]; for (let q = 0; q < 4; q++) { const t = .16 + q * .2, b = p(t), e = p(t + .17), s = d * .36 * (1 - t * .75); for (const k of [-1, 1]) listek(z, b, [e[0] - sin(a) * k * s, e[1] + cos(a) * k * s, e[2] - .015], .044 * sk, c, t * .25, t * .4); } listek(z, p(.82), p(1.05), .025 * sk, c, .3, .45); }));
const kwiaty = (z, x, y, h, c, n) => z.do_('tkanina', () => { for (let i = 0; i < 4; i++) { const a = i * 1.57 + z.los(0, .9); listek(z, [x, y, h - .02], [x + cos(a) * .13, y + sin(a) * .13, h + .05], .034, z.z('#5d8038', '#71924a'), 0, .08); } for (let i = 0; i < n; i++) { const a = i / n * TAU + z.los(0, 1), d = z.los(.02, .1), X = x + cos(a) * d, Y = y + sin(a) * d, H = h + z.los(.1, .19), k = kolor(c), R = z.los(.042, .056), nx = cos(a) * .35, ny = sin(a) * .35, s = z.v(X, Y, H - .008, nx, ny, 1, 0, .5, 0, kolor('#e8b64a'), 1, .16), I = Array.from({length: 5}, (_, q) => { const b = q / 5 * TAU + a; return z.v(X + cos(b) * R, Y + sin(b) * R, H - (cos(b) * nx + sin(b) * ny) * R + .006, nx, ny, 1, 0, .5, 0, k, 1.06, .16); }); for (let q = 0; q < 5; q++) z.tr(s, I[q], I[(q + 1) % 5]); listek(z, [x, y, h], [X, Y, H], .007, '#7d9a4c', 0, .16); } });
function latarenka(z) {
  const q = {c: '#b9b09f', t: 'kamien', plaskie: 1}; z.tocz(0, 0, -.06, [[.17, 0], [.16, .1], [.08, .13]], 6, q); z.tocz(0, 0, .06, [[.062, 0], [.055, .2]], 6, {c: '#b9b09f', t: 'kamien'}); z.tocz(0, 0, .25, [[.06, 0], [.15, .045], [.15, .08], [0, .081]], 6, q);
  z.zar(() => z.tocz(0, 0, .33, [[.078, 0], [.078, .13]], 6, {c: '#ffdf9a', plaskie: 1}), 0, 0, .4, {r: 4.2, moc: .85}); okrag(3, a => z.belka([cos(a) * .096, sin(a) * .096, .33], [cos(a) * .096, sin(a) * .096, .46], .036, {c: '#a89f8e', t: 'kamien', bok: a / RAD, bezk: 1}));
  z.tocz(0, 0, .455, [[.08, 0], [.225, -.015], [.22, .03], [.09, .1], [.03, .125]], 6, {...q, c: '#a39c86'}); z.tocz(0, 0, .57, [[.03, 0], [.045, .03], [0, .08]], 6, q);
}

export default function (H) {
  const g0 = H(O.x, O.y), z = new Zbior('diana', {zasieg: 90, bliz: 24, prog: 24}), h = (x, y) => H(...plan(x, y)) - g0;
  z.w(O.x, O.y, g0, KAT, () => {
    z.plama(0, 0, 1.15, .8, 0, .55); z.osobno(() => {
      const n = 16, R = [[0, .13], [.5, .115], [.85, .05], [1.12, -.04]], k1 = kolor(MECH), k2 = kolor('#7d6a48'), I = R.map(([r, w], i) => Array.from({length: n + 1}, (_, q) => { const a = (q % n) / n * TAU, f = 1 + .07 * sin(a * 3 + 1), x = cos(a) * r * 1.3 * f, y = -.12 + sin(a) * r * .98 * f, t = .5 + .5 * sin(x * 6 + y * 9 + 1); return z.v(x, y, h(x, y) + w, x * .35 * r, y * .45 * r, 1, x, .5 + y * .2, 7, k1.map((v, e) => mix(v, k2[e], t * .4)), .9 + .12 * t); })); for (let i = 0; i < 3; i++) for (let q = 0; q < n; q++) { if (i) z.tr(I[i][q], I[i + 1][q], I[i + 1][q + 1]); z.tr(I[i][q], I[i + 1][q + 1], I[i][q + 1]); if (!i) { const l = z.K[z.k].i; l.length -= 3; z.tr(I[0][q], I[1][q], I[1][q + 1]); } }
    }, () => z.tocz(0, -.12, -.06, [[1.2, 0], [.6, .2], [0, .22]], 8, {c: MECH}));
    z.w(0, .1, .02, 0, () => z.osobno(() => glaz(z), () => z.glaz(0, .06, .42, .64, .38, .54, {d: 0, c: KAM, cm: MECH, mech: .8})), {rx: -9, ry: 1.5});
    for (const [x, y, r, k, c] of [[-.12, -1.42, .33, 20, '#a8a193'], [.14, -2.2, .3, 70, '#9a958c'], [-.1, -2.95, .33, 130, '#aba08e']]) plytka(z, x, y, r, h(x, y), k, c);
    const ku = (x, y) => h(x, y) + max(0, .135 - .1 * hypot(x / 1.3, (y + .12) / .98)) ; z.blisko(() => { for (const [x, y, c, n] of [[-.62, -.55, '#f4eef0', 4], [-.28, -.72, '#e3a9c0', 3], [.2, -.7, '#f6f1e4', 4], [.58, -.52, '#dd9ab8', 4], [.88, -.12, '#f4eef0', 3], [-.95, .1, '#c9a6d8', 3], [-.02, -.92, '#c9a6d8', 3], [.42, -.84, '#f4eef0', 3], [-.8, -.3, '#f6f1e4', 3]]) kwiaty(z, x, y, ku(x, y), c, n); });
    paproc(z, .86, .36, ku(.86, .36) - .02, 1.05); paproc(z, -.7, .52, ku(-.7, .52) - .02, .8);
    z.w(-1.32, -.42, h(-1.32, -.42), 12, () => { z.plama(0, 0, .22, .22, 0, .6); latarenka(z); }); z.kol(0, .1, .5).kol(-1.32, -.42, .2);
  });
  const [lx, ly] = DIANA.lawka, gl0 = H(lx, ly); z.w(lx, ly, gl0, DIANA.katLawki, () => { z.plama(0, 0, .78, .3, 0, .6); for (const s of [-1, 1]) z.glaz(s * .46, 0, .13, .2, .2, .25, {d: 0, c: '#938d83', mech: .5, nr: 3 + s}); z.fbox(0, 0, .35, 1.5, .38, .09, .02, {c: '#a77d55', t: 'belka', spod: 1}); for (const s of [-1, 0, 1]) z.kol(s * .5, 0, .24); });
  let px = 0, py = 0, stoi = 0, cisza = 0, byl = false;
  return {siatki: [z], aktualizuj(dt, kam, gracz) {
    if (!gracz || !(dt > 0)) return; const x = gracz.x + OX, y = OY - gracz.z, v = hypot(x - px, y - py) / dt; px = x; py = y; if (abs(x - O.x) > DIANA.r || abs(y - O.y) > DIANA.r || hypot(x - O.x, y - O.y) > DIANA.r || v > .5) { stoi = cisza = 0; return; }
    stoi += dt; if (stoi > .8 && (cisza -= dt) <= 0) { cisza = .4; powiedz({co: 'cisza', dB: Math.min(6, (stoi - .4) * 2)}); } if (stoi > 1.6 && !byl) byl = powiedz({co: 'napis', tekst: 'Diana. Dobry pies.'}) !== false;
  }};
}
