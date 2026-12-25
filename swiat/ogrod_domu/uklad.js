

const {sin, cos, PI, min, max, abs, hypot} = Math;
export const KAT = 42.8, C = cos(KAT * PI / 180), S = sin(KAT * PI / 180), O = [114.3, 187.9];
export const naPlan = (u, v) => [O[0] + u * C - v * S, O[1] + u * S + v * C], zPlanu = (x, y) => { const a = x - O[0], b = y - O[1]; return [a * C + b * S, -a * S + b * C]; };
export const DL = 11, SZER = 8.5;
export const ZT = -.55, ZP = -.68, ZL = -2.25, ZW = -.62, ZD = -1.86;
export const BASEN = {u0: 1.75, u1: 9.25, v0: 4.5, v1: 7.7, stopien: .42, hs: .38};
export const DACH = {u0: .05, u1: 10.95, v0: 3.95, v1: 8.42, z0: 3.1, z1: 2.5, slupy: [.14, 3.7, 7.3, 10.86], vA: 4.06, vB: 8.2};
export const BASTION = {u0: -1.55, u1: 0, v0: .9, v1: 5.6, z: -.95};
export const SCHODY = {u0: -2.95, u1: -1.55, v0: 1.5, v1: 5.1, n: 8};

export const GLAZY = [[-3.65, 4.6, 1.02, .8, .82, 20, .3], [-3.7, 3.2, .78, .7, 1.1, 70, .45], [-3.55, 2.0, .7, .62, .7, 130, .3], [-4.75, 3.7, .8, .62, .6, 40, .15], [-4.6, 5.6, .55, .7, .42, 10, .1], [-3.4, .75, .62, .5, .52, 80, .22], [-6.1, .35, 1.3, .82, .62, 8, .3], [-7.7, .9, .5, .42, .34, 50, .12]];
export const BLUSZCZ = {u: -.95, v: .35, r: 1.12, h: 1.25};
export const LEZANKI = [[1.55, 1.75], [3.5, 1.6], [5.45, 1.75]], KAT_LEZ = KAT + 148;
export const MISA = {u: 8.55, v: 1.95, r: .52};
export const PRYSZNIC = {u: 10.45, v: 3.1};
export const LAMPA = [10.92, .12];
export const PARASOL = {u: 7.05, v: 2.9};

const kS = 130; export const SZK = {kat: kS, c: cos(kS * PI / 180), s: sin(kS * PI / 180), dl: 4.4, szer: 2.35, x: 138.87, y: 213.66, z: -1.12, okap: 1.56, kal: 2.52, coko: .13, pol: 6, drzwi: .45};
export const naSzk = (a, b) => [SZK.x + a * SZK.c - b * SZK.s, SZK.y + a * SZK.s + b * SZK.c], zSzk = (x, y) => { const a = x - SZK.x, b = y - SZK.y; return [a * SZK.c + b * SZK.s, -a * SZK.s + b * SZK.c]; };
export const BECZKA = naSzk(2.55, .98);
export const SCIEZKA = [[119.1, 202.9], [121.6, 200.6], [125.2, 200.4], [129, 202.2], [132.2, 204.6], [135.5, 206.9], [138.7, 209.3], [144, 213.9], [148.8, 219.1]] , SZER_SC = 1.8;
export const MALINY = [[139.4, 219.6], [144.6, 224.4]];
export const ODNOGA = [[141.9, 211.3], [140.7, 211.5]];
export const WARZYWNIK = {x: 112.3, y: 211.9, kat: KAT, dl: 14, szer: 4.6, zagony: 6};
export const TRUSKAWKI = {x: 130.6, y: 212.4, kat: KAT, dl: 7.4, szer: 5};
export const PIASKOWNICA = {x: 126, y: 207, kat: KAT, b: 1.6};
export const HUSTAWKA = {x: 98.4, y: 194.5, kat: 135};
export const PIEC = {x: 128.2, y: 191.6};
export const BLAT = {u: 10.3, v: -4.7};
export const STOL = {u: 4.6, v: -3.7};
export const HYDRANT = [11.75, -.35];

const wP = (u, v, z = 0) => u > -z && u < DL + z && v > -z && v < SZER + z;

export function podloga(x, y) {
  if (x < 104 || x > 146 || y < 184 || y > 220) return null; const [u, v] = zPlanu(x, y);
  if (wP(u, v)) { const b = BASEN; if (u > b.u0 && u < b.u1 && v > b.v0 && v < b.v1) { const n = Math.floor((u - b.u0) / b.stopien); return n < 3 ? ZT - b.hs * (n + 1) : ZD; } return ZT; }
  const q = SCHODY; if (u >= q.u0 && u <= q.u1 && v > q.v0 - .1 && v < q.v1 + .1) return ZP + .02 + (ZL + .05 - ZP) * max(0, min(1, (v - q.v0) / (q.v1 - q.v0)));
  const [a, b] = zSzk(x, y); if (abs(a) < SZK.dl / 2 && abs(b) < SZK.szer / 2) return SZK.z; return null;
}

export function woda(x, y) { if (x < 107 || x > 120 || y < 190 || y > 202) return -99; const [u, v] = zPlanu(x, y), b = BASEN; return u > b.u0 && u < b.u1 && v > b.v0 && v < b.v1 ? ZW : -99; }

/** Kolka zderzen [{x, y, r, co}] (nazwa 'sprzet_...': kamera nie bierze ich za mur i nie ucieka w gore): balustrada, meble, szklarnia, glazy. Przejscia na taras (0,78 m) mieszcza pieszego, nie konia. */
export function kolizje() {
  const L = [], k = (u, v, r, co) => { const [x, y] = naPlan(u, v); L.push({x, y, r, co: 'sprzet_' + co}); }, p = (x, y, r, co) => L.push({x, y, r, co: 'sprzet_' + co}), linia = (a, b, r, co, krok = r * 1.7) => { const l = hypot(b[0] - a[0], b[1] - a[1]), n = max(1, Math.ceil(l / krok)); for (let i = 0; i <= n; i++) k(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, r, co); };
  linia([.0, .2], [.0, SZER], .14, 'balustrada', .3); linia([0, SZER], [DL, SZER], .14, 'balustrada', .3); linia([DL, SZER], [DL, .2], .14, 'balustrada', .3);
  linia([BASTION.u0, 1.2], [BASTION.u0, BASTION.v1], .14, 'murek', .3); linia([BASTION.u0, BASTION.v1], [0, BASTION.v1], .14, 'murek', .3);
  for (const u of DACH.slupy) k(u, DACH.vA, .12, 'slup'); for (const [u, r] of DONICE) k(u, .1, r, 'donica');
  for (const [u, v] of LEZANKI) { const a = (KAT_LEZ - KAT) * PI / 180; for (const t of [-.62, 0, .62]) k(u + cos(a) * t, v + sin(a) * t, .34, 'lezanka'); }
  k(MISA.u, MISA.v, .55, 'misa_ognia'); k(PARASOL.u, PARASOL.v, .2, 'parasol'); for (const [u, v] of FOTELE) k(u, v, .4, 'fotel'); k(PRYSZNIC.u + .3, PRYSZNIC.v, .12, 'prysznic'); k(BLUSZCZ.u, BLUSZCZ.v, .95, 'bluszcz');
  for (const [u, v, rx, ry] of GLAZY) k(u, v, min(rx, ry) * .85, 'glaz'); for (const du of [-1, -.35, .35, 1]) k(STOL.u + du, STOL.v, .62, 'stol'); for (const du of [-.75, 0, .75]) k(BLAT.u + du, BLAT.v, .36, 'blat');
  { const h = SZK.dl / 2, b = SZK.szer / 2, q = SZK.drzwi; for (const [a0, b0, a1, b1] of [[-h, -b, h, -b], [h, -b, h, b], [h, b, -h, b], [-h, b, -h, q + .06], [-h, -q - .06, -h, -b]]) { const l = hypot(a1 - a0, b1 - b0), n = Math.ceil(l / .3); for (let i = 0; i <= n; i++) p(...naSzk(a0 + (a1 - a0) * i / n, b0 + (b1 - b0) * i / n), .07, 'szklarnia'); }
    for (const a of [-1.5, -.7, .1, .9, 1.7]) for (const e of [-1, 1]) p(...naSzk(a, e * (b - .24)), .26, 'pomidory'); } p(...BECZKA, .34, 'beczka'); p(PIASKOWNICA.x, PIASKOWNICA.y, .85, 'piaskownica');
  { const h = HUSTAWKA, c = cos(h.kat * PI / 180), s = sin(h.kat * PI / 180); for (const e of [-2, 2]) for (const f of [-.95, .95]) p(h.x + e * c - f * s, h.y + e * s + f * c, .12, 'hustawka'); } return L;
}

export const DONICE = [[.4, .36], [1.9, .36], [2.72, .4], [4.26, .36], [5.06, .4], [6.6, .36], [7.4, .4], [8.94, .36], [9.74, .4]];
export const FOTELE = [[7.45, 1.35, 30], [9.55, 1.2, 140], [9.6, 2.75, 215]];
