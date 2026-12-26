 
 
import {T, Model, ton, kl} from '../../postacie/rdzen.js';
const {sin, cos, PI} = Math;
export const CZAPKI = {czerwona: '#d8341f', zlota: '#e0a82a', turkusowa: '#1fa8a0'};
const SKORA = '#e6b894', NOS = '#dc9482', BRODA = '#e2ddcf', KURTKA = '#6d5b3d', SPODNIE = '#4d5a3b', BUT = '#3f2d20', PAS = '#2b2119';
const R = (p, a, b, k, w, o = {}) => ({p, a, b, k, w, ...o});

export function stworzKrasnala({kontur = true} = {}) {
  const M = new Model(); M.kosc('korzen', null, [0, 0, 0]); M.kosc('tulow', 'korzen', [0, .11, 0]); M.kosc('glowa', 'tulow', [0, .255, 0]); M.kosc('czapka', 'glowa', [0, .318, 0]); M.kosc('czapka2', 'czapka', [-.012, .385, 0]); M.kosc('broda', 'glowa', [.05, .245, 0]);
  M.kosc('rL', 'tulow', [0, .225, -.072]); M.kosc('rP', 'tulow', [0, .225, .072]); M.kosc('nL', 'korzen', [0, .1, -.034]); M.kosc('nP', 'korzen', [0, .1, .034]); M.kosc('bL', 'nL', [0, .03, -.034]); M.kosc('bP', 'nP', [0, .03, .034]);
   
  M.rura([R([0, .085, 0], .062, .056, ton(KURTKA, .8), 'tulow'), R([0, .13, 0], .068, .058, KURTKA, 'tulow'), R([0, .19, 0], .066, .055, KURTKA, 'tulow'), R([0, .236, 0], .05, .04, ton(KURTKA, .85), 'tulow'), R([0, .252, 0], .026, .024, ton(KURTKA, .8), 'tulow')], 9, {zam: [1, 1]});
  M.rura([R([0, .118, 0], .07, .06, PAS, 'tulow'), R([0, .13, 0], .07, .06, PAS, 'tulow')], 9, {zam: [0, 0]}); M.kula([.058, .124, 0], [.008, .011, .012], '#d9b64a', 'tulow', {nx: 6, ny: 4});
   
  for (const [s, n, b] of [[-1, 'nL', 'bL'], [1, 'nP', 'bP']]) {
    M.rura([R([0, .105, s * .034], .02, .021, SPODNIE, n), R([0, .06, s * .034], .019, .02, ton(SPODNIE, .9), n), R([0, .034, s * .034], .02, .02, '#d8d0b4', n)], 7, {zam: [0, 1]}); M.kula([.022, .02, s * .034], [.036, .016, .024], '#d8d0b4', n, {nx: 8, ny: 4});  
    M.kula([.016, .03, s * .034], [.062, .03, .034], BUT, b, {nx: 10, ny: 6}); M.kula([.062, .036, s * .034], [.026, .026, .03], ton(BUT, 1.12), b, {nx: 8, ny: 5}); M.kula([.016, .052, s * .034], [.026, .018, .03], ton(BUT, .85), b, {nx: 8, ny: 4}); M.kula([.016, .008, s * .034], [.062, .01, .034], '#241811', b, {nx: 10, ny: 3});
  }
   
  for (const [s, n] of [[-1, 'rL'], [1, 'rP']]) { M.rura([R([0, .222, s * .07], .019, .019, ton(KURTKA, .95), n), R([.004, .19, s * .084], .017, .017, ton(KURTKA, .9), n), R([.01, .16, s * .09], .015, .015, ton(KURTKA, .85), n)], 7, {zam: [1, 0]}); M.kula([.014, .145, s * .092], [.017, .019, .016], SKORA, n, {nx: 8, ny: 5}); }
   
  M.kula([0, .29, 0], [.056, .058, .054], SKORA, 'glowa', {nx: 12, ny: 8}); M.kula([.054, .283, 0], [.02, .017, .017], NOS, 'glowa', {nx: 8, ny: 6}); for (const s of [-1, 1]) { M.kula([.044, .275, s * .033], [.012, .012, .012], '#e68c7c', 'glowa', {nx: 6, ny: 4}); M.kula([.049, .298, s * .02], [.0055, .0095, .0075], '#1c1418', 'glowa', {nx: 6, ny: 4}); M.kula([.045, .312, s * .021], [.012, .003, .009], '#d8d2c4', 'glowa', {nx: 6, ny: 3, obr: [s * .35, 0, 0]}); M.kula([.003, .29, s * .056], [.012, .016, .008], ton(SKORA, .94), 'glowa', {nx: 6, ny: 4}); }
   
  const BR = (a, b, y, x) => R([x, y, 0], a, b, ton(BRODA, .96 + (y - .13) * .5), [['glowa', y > .21 ? 1 : .2], ['broda', y > .21 ? 0 : .8], ['tulow', y > .21 ? 0 : .12]]);
  M.rura([BR(.05, .014, .268, .042), BR(.055, .022, .242, .052), BR(.05, .028, .205, .058), BR(.04, .026, .17, .058), BR(.026, .02, .14, .054), BR(.008, .008, .118, .05)], 9, {zam: [0, 1], bok: [0, 0, 1]});
  for (const s of [-1, 1]) M.kula([.05, .272, s * .02], [.022, .009, .014], BRODA, 'glowa', {nx: 7, ny: 4, obr: [s * .35, 0, 0]});
   
  const i0 = M.p.length / 3, H = k => ton(k, 1);
  M.rura([R([0, .315, 0], .075, .076, '#fff', 'glowa'), R([0, .322, 0], .075, .076, '#fff', 'glowa')], 11, {zam: [0, 0]});
  M.rura([R([0, .322, 0], .062, .062, '#fff', 'glowa'), R([-.002, .35, 0], .056, .056, '#fff', 'czapka'), R([-.008, .38, 0], .042, .042, '#fff', [['czapka', .5], ['czapka2', .5]]), R([-.02, .415, 0], .028, .028, '#fff', 'czapka2'), R([-.04, .44, 0], .016, .016, '#fff', 'czapka2'), R([-.064, .452, 0], .004, .004, '#fff', 'czapka2')], 10, {zam: [0, 1]});
  M.kula([-.066, .452, 0], .012, '#e6dcc0', 'czapka2', {nx: 6, ny: 4}); const i1 = M.p.length / 3;
  const S = M.gotowe({nazwa: 'krasnal', kontur: kontur ? .0065 : 0, rim: .55, skala: 1.6, cien: false}), poz = S.geometry.attributes.position, kol = S.geometry.attributes.color;
  const przemaluj = hex => { const c = new T.Color(hex); for (let i = i0; i < i1; i++) { const y = poz.getY(i), s = kl(1.12 - (y - .315) * 2.4, .72, 1.1), brzeg = i < i0 + 22 ? .78 : 1; kol.setXYZ(i, c.r * s * brzeg, c.g * s * brzeg, c.b * s * brzeg); } kol.needsUpdate = true; };  
  const oko = new T.MeshBasicMaterial({color: '#fff1b0', transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, fog: false}), O = [];
  for (const s of [-1, 1]) { const m = new T.Mesh(new T.SphereGeometry(.0105, 8, 6), oko); m.position.set(.056, .298 - .255 - 0, s * .02); m.position.y = .298 - .255; M.K.glowa.add(m); O.push(m); }
  const grupa = new T.Group(); grupa.name = 'krasnal'; grupa.add(S); grupa.visible = false;
  return {grupa, siatka: S, M, K: M.K, przemaluj, oko, trojkaty: M.trojkaty, zniszcz() { M.zniszcz(); oko.dispose(); O.forEach(m => m.geometry.dispose()); }};
}

 
export function stworzRekwizyty({kontur = true} = {}) {
  const M = new Model(), N = ['but', 'ropucha', 'gardlo', 'guzik', 'czubek']; M.kosc('korzen', null, [0, 0, 0]); for (const n of N) M.kosc(n, n === 'gardlo' ? 'ropucha' : 'korzen', [0, 0, 0]);
  const BU = '#5b3f2a', SK = '#2d1d13';
   
  M.rura([R([0, .0, 0], .062, .066, ton(BU, .8), 'but'), R([.0, .02, 0], .06, .064, BU, 'but'), R([-.004, .08, 0], .052, .056, ton(BU, 1.05), 'but'), R([-.006, .15, 0], .056, .06, BU, 'but'), R([-.006, .195, 0], .064, .066, ton(BU, .9), 'but')], 10, {zam: [1, 0]});
  M.kula([.052, .03, 0], [.07, .042, .064], BU, 'but', {nx: 10, ny: 6}); M.kula([.1, .036, 0], [.034, .034, .05], ton(BU, 1.1), 'but', {nx: 8, ny: 5}); M.kula([.03, .004, 0], [.098, .014, .07], SK, 'but', {nx: 10, ny: 3});
  M.kula([-.006, .19, 0], [.056, .014, .06], '#150d08', 'but', {nx: 10, ny: 3}); M.kula([-.006, .2, 0], [.068, .01, .072], '#dcd3b8', 'but', {nx: 10, ny: 3, f1: PI / 2});
   
  const ZA = (f, i) => '#6f7a3e', body = '#75803f';
  M.kula([0, .075, 0], [.1, .07, .092], body, 'ropucha', {nx: 12, ny: 8}); M.kula([.07, .045, 0], [.06, .045, .08], ton(body, 1.08), 'ropucha', {nx: 8, ny: 5}); M.kula([.02, .01, 0], [.1, .018, .09], '#c9c58a', 'ropucha', {nx: 8, ny: 3});
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .045 + (i % 3) * .018; M.kula([-.02 + cos(a) * r, .12 + sin(a * .7) * .015, sin(a) * r * 1.1], [.015, .01, .014], i % 2 ? '#8d6a3a' : '#a39a52', 'ropucha', {nx: 5, ny: 3}); }
  for (const s of [-1, 1]) { M.kula([.05, .135, s * .052], [.03, .028, .028], '#e1b73c', 'ropucha', {nx: 8, ny: 6}); M.kula([.071, .139, s * .054], [.011, .02, .011], '#17110d', 'ropucha', {nx: 6, ny: 4}); M.kula([.02, .02, s * .092], [.05, .018, .02], ton(body, .9), 'ropucha', {nx: 7, ny: 4}); M.kula([.075, .015, s * .075], [.05, .015, .02], ton(body, .9), 'ropucha', {nx: 7, ny: 4}); }
  M.kula([.08, .062, 0], [.016, .008, .07], '#4d3226', 'ropucha', {nx: 8, ny: 3}); M.kula([.07, .042, 0], [.04, .035, .05], '#c8c58c', 'gardlo', {nx: 8, ny: 5});
   
  M.kula([0, 0, 0], [.014, .014, .004], '#e0b84c', 'guzik', {nx: 10, ny: 4, obr: [PI / 2, 0, 0]}); for (const s of [-1, 1]) M.kula([.0, 0, s * .004], [.002, .002, .0012], '#6b4a18', 'guzik', {nx: 4, ny: 3, obr: [PI / 2, 0, 0]});
   
  const i0 = M.p.length / 3; M.rura([R([0, 0, 0], .05, .05, '#fff', 'czubek'), R([-.002, .03, 0], .04, .04, '#fff', 'czubek'), R([-.012, .062, 0], .028, .028, '#fff', 'czubek'), R([-.03, .09, 0], .016, .016, '#fff', 'czubek'), R([-.052, .104, 0], .004, .004, '#fff', 'czubek')], 9, {zam: [1, 1]}); const i1 = M.p.length / 3; M.kula([-.054, .105, 0], .011, '#e6dcc0', 'czubek', {nx: 6, ny: 4});
  const S = M.gotowe({nazwa: 'krasnale_rekwizyty', kontur: kontur ? .005 : 0, rim: .5, skala: 1.6, cien: false}), poz = S.geometry.attributes.position, kol = S.geometry.attributes.color;
  const przemaluj = hex => { const c = new T.Color(hex); for (let i = i0; i < i1; i++) { const s = kl(1.08 - poz.getY(i) * 3, .75, 1.08); kol.setXYZ(i, c.r * s, c.g * s, c.b * s); } kol.needsUpdate = true; };
  const grupa = new T.Group(); grupa.name = 'krasnale_rekwizyty'; grupa.add(S); grupa.visible = false;
  const poka = (n, v) => { M.K[n].scale.setScalar(v ? 1 : .0001); }; for (const n of N) poka(n, 0);
  return {grupa, siatka: S, M, K: M.K, przemaluj, poka, trojkaty: M.trojkaty, zniszcz() { M.zniszcz(); }};
}
