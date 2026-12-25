


import {M} from '../mapa.js';
const RAD = Math.PI / 180, m = M.miejsca.find(q => q.id === 'maszyny') || {};
export const KU = 41.5, PRZ = m.przesun || [0, 0], CU = Math.cos(KU * RAD), SU = Math.sin(KU * RAD);
export const naPlan = (u, v) => [190.6 + u * CU + v * SU + PRZ[0], 165 + u * SU - v * CU + PRZ[1]];
export const zPlanu = (x, y) => { const a = x - 190.6 - PRZ[0], b = y - 165 - PRZ[1]; return [a * CU + b * SU, a * SU - b * CU]; };

export const DOMYSLNE = [
  {id: 'pm_worki', typ: 'worki', x: 197.29, y: 169.51, kat: 41.5, dl: 11.8, szer: 1.6, dowod: '6452, 6363 (rzad pod wiata, dwa worki w gore, niebieska plandeka)'},
  {id: 'pm_siewnik', typ: 'siewnik', x: 201.76, y: 148.31, kat: 41.5, dl: 6.2, szer: 4.0, dowod: 'ksztalt 5455, 5181; miejsce: propozycja (plac przed wiata, zeby pod dachem byl przejazd)'},
  {id: 'pm_ciagnik_duzy', typ: 'ciagnik_duzy', x: 204.86, y: 167.0, kat: 41.5, dl: 6.6, szer: 2.7, dowod: '6363 (skraj wiaty, za workami, bokiem do sciany), ksztalt 6544'},
  {id: 'pm_ciagnik_sredni', typ: 'ciagnik_sredni', x: 210.81, y: 172.34, kat: 44, dl: 5.2, szer: 2.6, dowod: '6363 (drugi za duzym), ksztalt 7059'},
  {id: 'pm_dzwig_czerwony', typ: 'dzwig_czerwony', x: 210.7, y: 156.6, kat: 222, dl: 11, szer: 2.8, dowod: '1494, 63 (miedzy walami drewna przed wiata), +-8 m'},
  {id: 'pm_drewno_wal', typ: 'wal_szczap', x: 222.5, y: 167.1, kat: 42, dl: 17, szer: 4.4, dowod: 'K215, 482, 1002'},
  {id: 'pm_dzwig_niebieski', typ: 'dzwig_niebieski', x: 236.95, y: 165.9, kat: 42, dl: 8.5, szer: 2.55, dowod: 'ksztalt 4387, 7262; miejsce: propozycja'},
  {id: 'pm_podnosnik', typ: 'podnosnik', x: 221.12, y: 189.66, kat: 42, dl: 8.4, szer: 2.4, dowod: '1494, 482 (pod sciana za drewnem), ksztalt 5908'},
  {id: 'pm_grubber', typ: 'grubber', x: 211.6, y: 143.5, kat: 42, dl: 5.5, szer: 3.0, dowod: 'ksztalt 6117; miejsce: propozycja'},
  {id: 'pm_opryskiwacz', typ: 'opryskiwacz', x: 219.55, y: 135.25, kat: 222, dl: 8.0, szer: 2.9, dowod: 'ksztalt 4973, 69; miejsce: propozycja'},
  {id: 'pm_talerzowka', typ: 'talerzowka', x: 231.05, y: 146.42, kat: 42, dl: 6.5, szer: 3.0, dowod: 'ksztalt 7253, 585; miejsce: propozycja'},
  {id: 'pm_przyczepa', typ: 'przyczepa', x: 243.45, y: 157.0, kat: 222, dl: 8.0, szer: 2.55, dowod: 'ksztalt 4963, G38937; miejsce: propozycja'},
  {id: 'pm_plug', typ: 'plug', x: 198.6, y: 143.2, kat: 312, dl: 4.6, szer: 2.0, dowod: 'brak zdjecia; plugi wymienil wlasciciel 24.12'},
  {id: 'pm_klody', typ: 'klody', x: 251.3, y: 146.2, kat: 42, dl: 8, szer: 2.6, dowod: '1492, 447, K215'},
  {id: 'pm_klody_luzem', typ: 'klody_luzem', x: 257.12, y: 151.69, kat: 42, dl: 6.4, szer: 3.1, dowod: '447, 1492 (rozrzucone, omszale klody obok stosu)'},
  {id: 'pm_zbiornik', typ: 'zbiornik', x: 236.53, y: 126.06, kat: 221.5, dl: 2.6, szer: 2.0, dowod: '392, 447 (za stosem szczap przy koncu automatu), +-6 m'},
  {id: 'pm_automat_drewna', typ: 'automat', x: 240.5, y: 135.7, kat: 222, dl: 7.5, szer: 2.5, dowod: '7251, 392, G22943'},
  {id: 'pm_ladowarka_zolta', typ: 'ladowarka', x: 189.7, y: 155.4, kat: 176, dl: 8.6, szer: 2.95, dowod: '6452, 6363, 5171 (paw na masce)'},
  {id: 'pm_rozrzutnik', typ: 'rozrzutnik', x: 246.9, y: 173.5, kat: 132, dl: 7.0, szer: 2.9, dowod: 'ksztalt 5142; miejsce: propozycja'},
  {id: 'pm_stary_zolty', typ: 'ciagnik_stary', x: 255.6, y: 161.7, kat: 136, dl: 4.8, szer: 2.2, dowod: '1492 (+-15 m), ksztalt 6794'},
  {id: 'pm_rozowy', typ: 'ciagnik_rozowy', x: 257.2, y: 130.6, kat: 200, dl: 5.6, szer: 2.5, dowod: '3793, 3795 (przeciecie kierunkow, +-8 m)'},
  {id: 'pm_heder', typ: 'heder', x: 230.7, y: 196.0, kat: 42, dl: 9.0, szer: 2.2, dowod: 'ksztalt G46313, 4245, K232; miejsce: propozycja'},
  {id: 'pm_opony', typ: 'opony', x: 241.8, y: 177.8, kat: 42, dl: 3.0, szer: 3.0, dowod: 'K232, 482 (na zdjeciu ok. 7 m dalej na N, przesuniete dla petli ciagnika)'},
  {id: 'pm_rama', typ: 'rama', x: 202.1, y: 124.4, kat: 121, dl: 4.0, szer: 1.5, dowod: '2684, 3835, 6225 (+-8 m)'},
  {id: 'pm_glazy', typ: 'glazy', x: 260.1, y: 148.95, kat: 42, dl: 5.0, szer: 3.6, dowod: '3124, 4000 (krawedz E)'},
];
const Z = new Map(M.obiekty.filter(o => /^pm_/.test(o.id || '')).map(o => [o.id, o]));

export const STALE = DOMYSLNE.map(d => { const o = Z.get(d.id); return o ? {...d, x: o.x, y: o.y, kat: o.kat, dl: o.dl, szer: o.szer, wMapie: true} : {...d, x: d.x + PRZ[0], y: d.y + PRZ[1]}; });
export const stala = id => STALE.find(q => q.id === id);



export const PETLE = {
  gasienicowy: {od: [56.2, -7.3, 180], dl: 7.7, szer: 3.1, kroki: [['j', 3.2, 0, 1.3], ['j', 8.17, 90, 1.15], ['j', 1.2, 0, 1.2], ['j', 8.17, 90, 1.15], ['j', 3.2, 0, 1.3], ['j', 8.17, 90, 1.15], ['j', 1.2, 0, 1.2], ['j', 8.17, 90, 1.15], ['a', 7, 'postoj']]},
  kombajn: {od: [19.4, -25.8, 180], dl: 9, szer: 3.5, kroki: [['a', 11, 'rura'], ['j', 5, 0, .8], ['a', 7, 'klapy'], ['j', -5, 0, .7]]},
  teleskopowa: {od: [33, -59.3, 90], dl: 5.6, szer: 2.0, kroki: [['a', 6, 'bierze'], ['j', -4.24, 90, 1.1], ['j', 13, 0, 1.9], ['j', 4.24, -90, 1.2], ['a', 6, 'kladzie'], ['j', -4.24, -90, 1.1], ['j', 13, 0, 1.9], ['j', 4.24, 90, 1.2]]},
  burtowa: {od: [2.7, -54.6, 0], dl: 3.8, szer: 1.8, kroki: [['a', 5, 'nabiera'], ['j', -3.2, 0, 1], ['o', 3.4, -161], ['j', 3.4, 0, 1.4], ['a', 4.5, 'sypie'], ['j', -3.4, 0, 1], ['o', 3.4, 161], ['j', 3.2, 0, 1.2]]},
  minikoparka: {od: [55.4, -26.4, 0], dl: 3.0, szer: 1.6, kroki: [['a', 27, 'kopie'], ['j', 1.1, 0, .35], ['a', 18, 'kopie'], ['j', -1.1, 0, .35]]},
};

export class Petla {
  constructor({od, kroki}) {
    let [u, w, a] = od; a *= RAD; this.L = []; let t = 0, s = 0, ob = 0;
    for (const [typ, ile, x, v] of kroki) { const o = {typ, t0: t, u, w, a, s, ob, k: 0, dl: 0, T: ile, nazwa: typ === 'a' ? x : ''}; if (typ === 'j') { o.dl = ile; o.k = x * RAD / ile; o.T = Math.abs(ile) / v; const p = Petla.dalej(o, 1); u = p.u; w = p.w; a = p.a; s += ile; } else if (typ === 'o') { o.obr = x * RAD; a += o.obr; ob += o.obr; } t += o.T; this.L.push(o); }
    this.T = t; this.zamyka = Math.hypot(u - od[0], w - od[1]);
  }
  static dalej(o, f) { const d = o.dl * f, a = o.a + o.k * d + (o.obr || 0) * f; if (Math.abs(o.k) < 1e-6) return {u: o.u + Math.cos(o.a) * d, w: o.w + Math.sin(o.a) * d, a}; const r = 1 / o.k; return {u: o.u + r * (Math.sin(a) - Math.sin(o.a)), w: o.w - r * (Math.cos(a) - Math.cos(o.a)), a}; }
  w(t) { t = ((t % this.T) + this.T) % this.T; let o = this.L[0]; for (const q of this.L) if (q.t0 <= t) o = q; const f = Math.min(1, (t - o.t0) / o.T), p = Petla.dalej(o, o.typ === 'a' ? 0 : f), [x, y] = naPlan(p.u, -p.w); return {x, y, u: p.u, v: -p.w, kat: p.a + KU * RAD, s: o.s + o.dl * f, k: o.k, akcja: o.nazwa, f, T: o.T, obr: o.ob + (o.obr || 0) * f, jedzie: o.typ !== 'a', wMiejscu: o.typ === 'o', tyl: o.dl < 0}; }
}

export const OBRYS = [[178.5, 150], [231.3, 197.5], [236.6, 203.2], [251, 192.8], [254.4, 184.2], [250.6, 172], [262.8, 157.6], ...[[41.5, 61.5], [30, 64.5], [17, 65], [4, 64.5], [-9, 61]].map(([u, v]) => naPlan(u, v).map(q => Math.round(q * 10) / 10)), [213.9, 109.2]];
