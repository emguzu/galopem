 
 
 
 
const NODE = typeof process !== 'undefined' && !!process.versions?.node;
export async function zaladujJSON(plik) { const u = new URL(plik, import.meta.url); if (NODE) return JSON.parse((await import('node:fs')).readFileSync(u, 'utf8')); const o = await fetch(u); if (!o.ok) throw new Error(plik + ': ' + o.status); return o.json(); }

 
export function wWielokacie(x, y, W) { let w = false; for (let i = 0, j = W.length - 1; i < W.length; j = i++) { const [a, b] = W[i], [c, d] = W[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) w = !w; } return w; }
 
export function rzutNaLinie(x, y, L, zamknieta = false) {  
  const n = L.length, m = zamknieta ? n : n - 1; let naj = Infinity, s = 0, ni = 0, nt = 0, ns = 0, a = L[0][0], b = L[0][1];
  for (let i = 0; i < m; i++) { const Q = L[i + 1 < n ? i + 1 : 0], c = Q[0], d = Q[1], ux = c - a, uy = d - b, l2 = ux * ux + uy * uy, l = Math.sqrt(l2); let t = l2 ? ((x - a) * ux + (y - b) * uy) / l2 : 0; if (t < 0) t = 0; else if (t > 1) t = 1; const px = x - a - ux * t, py = y - b - uy * t, q = px * px + py * py; if (q < naj) { naj = q; ni = i; nt = t; ns = s + t * l; } s += l; a = c; b = d; }
  if (naj === Infinity) return {d: Infinity}; const A = L[ni], B = L[(ni + 1) % n], ux = B[0] - A[0], uy = B[1] - A[1]; return {d: Math.sqrt(naj), s: ns, i: ni, t: nt, x: A[0] + ux * nt, y: A[1] + uy * nt, kat: Math.atan2(uy, ux), bok: Math.sign(ux * (y - A[1]) - uy * (x - A[0]))};
}
export const odlegloscWielokata = (x, y, W) => rzutNaLinie(x, y, W, true).d * (wWielokacie(x, y, W) ? -1 : 1);  
export const ramka = (P, m = 0) => P.reduce((r, [x, y]) => [Math.min(r[0], x - m), Math.min(r[1], y - m), Math.max(r[2], x + m), Math.max(r[3], y + m)], [1e9, 1e9, -1e9, -1e9]);
const wRamce = (x, y, r, z = 0) => x >= r[0] - z && x <= r[2] + z && y >= r[1] - z && y <= r[3] + z;
export const prostokat = (x, y, dl, szer, kat = 0) => { const a = kat * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + u * dl / 2 * c - v * szer / 2 * s, y + u * dl / 2 * s + v * szer / 2 * c]); };
export const kolo = (x, y, r, n = 24) => Array.from({length: n}, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI)]);

 
export class Splajn {
  constructor(P, petla = false, krok = 1) {
    const n = P.length, odb = (a, b) => [2 * a[0] - b[0], 2 * a[1] - b[1]], w = i => petla ? P[(i + n) % n] : i < 0 ? odb(P[0], P[1]) : i >= n ? odb(P[n - 1], P[n - 2]) : P[i], G = [];
    for (let i = 0; i < (petla ? n : n - 1); i++) {
      const Q = [w(i - 1), w(i), w(i + 1), w(i + 2)], t = [0]; for (let k = 1; k < 4; k++) t[k] = t[k - 1] + Math.max(1e-4, Math.sqrt(Math.hypot(Q[k][0] - Q[k - 1][0], Q[k][1] - Q[k - 1][1])));
      const N = Math.max(4, Math.ceil((t[2] - t[1]) ** 2 * 4)); for (let j = 0; j < N; j++) { const u = t[1] + (t[2] - t[1]) * j / N, L = (a, b, p, q) => [(a[0] * (q - u) + b[0] * (u - p)) / (q - p), (a[1] * (q - u) + b[1] * (u - p)) / (q - p)], A = L(Q[0], Q[1], t[0], t[1]), B = L(Q[1], Q[2], t[1], t[2]), C = L(Q[2], Q[3], t[2], t[3]); G.push(L(L(A, B, t[0], t[2]), L(B, C, t[1], t[3]), t[1], t[2])); }
    }
    G.push(petla ? G[0] : P[n - 1]); let s = 0; const S = G.map((q, i) => i ? s += Math.hypot(q[0] - G[i - 1][0], q[1] - G[i - 1][1]) : 0), m = Math.max(2, Math.round(s / krok));
    this.petla = petla; this.dl = s; this.krok = s / m; this.p = [];
    for (let i = 0, k = 0; i <= m; i++) { const c = i * this.krok; while (k < S.length - 2 && S[k + 1] < c) k++; const f = Math.min(1, (c - S[k]) / (S[k + 1] - S[k] || 1)); this.p.push([G[k][0] + (G[k + 1][0] - G[k][0]) * f, G[k][1] + (G[k + 1][1] - G[k][1]) * f]); }
    this.ramka = ramka(this.p);
  }
   
  w(s) { s = this.petla ? ((s % this.dl) + this.dl) % this.dl : Math.max(0, Math.min(this.dl, s)); const f = s / this.krok, i = Math.min(this.p.length - 2, f | 0), a = this.p[i], b = this.p[i + 1], u = f - i; return {x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, kat: Math.atan2(b[1] - a[1], b[0] - a[0])}; }
   
  rzut(x, y, blisko = null) {
    const n = this.p.length - 1, o = Math.ceil(25 / this.krok); let a = 0, b = n, q = Infinity, k = 0;
    if (blisko != null) { const c = Math.round(blisko / this.krok); a = c - o; b = c + o; if (!this.petla) { a = Math.max(0, a); b = Math.min(n, b); } }
    for (let i = a; i <= b; i++) { const p = this.p[this.petla ? ((i % n) + n) % n : i], d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < q) { q = d; k = i; } }
    const r = this.w(k * this.krok), s0 = k * this.krok + (x - r.x) * Math.cos(r.kat) + (y - r.y) * Math.sin(r.kat), s = this.petla ? ((s0 % this.dl) + this.dl) % this.dl : Math.max(0, Math.min(this.dl, s0)), t = this.w(s); return {s, bok: -(x - t.x) * Math.sin(t.kat) + (y - t.y) * Math.cos(t.kat), d: Math.hypot(x - t.x, y - t.y), x: t.x, y: t.y, kat: t.kat};
  }
  promien(s, o = 3) { const a = this.w(s - o), b = this.w(s), c = this.w(s + o), A = Math.hypot(b.x - a.x, b.y - a.y), B = Math.hypot(c.x - b.x, c.y - b.y), C = Math.hypot(c.x - a.x, c.y - a.y), P = Math.abs((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y)); return P < 1e-6 ? Infinity : A * B * C / (2 * P); }
}

 
export function przygotuj(D) {
  const Z = new Map(D.miejsca.map(m => [m.id, m])), LISTY = ['powierzchnie', 'wody', 'cieki', 'drogi', 'pomosty', 'obiekty', 'drzewa', 'nasadzenia', 'rzezba', 'budynki', 'trasy'];
  const rusz = (o, z) => {
    if (!z || !(z.obrot || z.przesun?.[0] || z.przesun?.[1])) return; const a = (z.obrot || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), [ox, oy] = z.srodek, [dx, dy] = z.przesun || [0, 0], f = ([x, y]) => [ox + dx + (x - ox) * c - (y - oy) * s, oy + dy + (x - ox) * s + (y - oy) * c];
    for (const k of ['obrys', 'punkty']) if (o[k]) o[k] = o[k].map(f); if (o.przerwy) o.przerwy = o.przerwy.map(([x, y, r]) => [...f([x, y]), r]); if (o.x != null) { [o.x, o.y] = f([o.x, o.y]); if (o.kat != null) o.kat += z.obrot || 0; }
  };
  for (const k of LISTY) for (const o of D[k]) { if (o.m && !Z.has(o.m)) throw new Error(`mapa: ${k}/${o.id}: brak miejsca ${o.m}`); rusz(o, Z.get(o.m)); }
  for (const z of D.miejsca) { rusz(z, z); z.srodekPo = [z.srodek[0] + (z.przesun?.[0] || 0), z.srodek[1] + (z.przesun?.[1] || 0)]; z.ramka = ramka(z.obrys); }
  for (const o of [...D.drogi, ...D.trasy, ...D.cieki, ...D.pomosty]) o.splajn = new Splajn(o.punkty, !!o.petla, 1);
  for (const o of D.obiekty) if (o.kolizja) o.obrys = o.r ? kolo(o.x, o.y, o.r, 12) : prostokat(o.x, o.y, o.dl, o.szer, o.kat);
  D.kolizje = [...D.budynki, ...D.obiekty.filter(o => o.kolizja)]; for (const o of [...D.powierzchnie, ...D.wody, ...D.nasadzenia, ...D.kolizje]) o.ramka = ramka(o.obrys);
  for (const o of D.rzezba) o.ramka = ramka(o.obrys || o.punkty, (o.skarpa || 0) + (o.szer || 0)); for (const t of D.trasy) t.hopki = t.przeszkody.filter(p => ['hopka', 'stolik', 'mulda'].includes(p.typ)); for (const t of D.trasy) for (const p of t.hopki) p.kraw = p.typ === 'mulda' ? p.s : p.s - p.dl / 2 + p.pod; return D;
}
export const M = przygotuj(await zaladujJSON('./mapa.json'));
export const miejsce = id => M.miejsca.find(m => m.id === id), trasa = id => M.trasy.find(t => t.id === id), droga = id => M.drogi.find(t => t.id === id);
export const miejscaW = (x, y) => M.miejsca.filter(m => wRamce(x, y, m.ramka) && wWielokacie(x, y, m.obrys));  

 
const gl = t => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t));
export function rzezba(x, y, h, hopki = true) {
  for (const o of M.rzezba) {
    if (!wRamce(x, y, o.ramka)) continue;
    if (o.typ === 'poziom') { const d = odlegloscWielokata(x, y, o.obrys); if (d < o.skarpa) h += (o.h - h) * gl(1 - d / o.skarpa); }
    else if (o.typ === 'misa') { const d = odlegloscWielokata(x, y, o.obrys); if (d < o.skarpa) h = d <= 0 ? o.brzeg + (o.dno - o.brzeg) * gl(-d / o.stok) : o.brzeg + (h - o.brzeg) * gl(d / o.skarpa); }
    else if (o.typ === 'row') { const r = rzutNaLinie(x, y, o.punkty), p = o.szer / 2; if (r.d < p + o.skarpa) { const q = Array.isArray(o.dno) ? o.dno[r.i] + (o.dno[r.i + 1] - o.dno[r.i]) * r.t : o.dno; h = Math.min(h, r.d < p ? q : q + (h - q) * gl((r.d - p) / o.skarpa)); } }
    else if (o.typ === 'wal') { const r = rzutNaLinie(x, y, o.punkty, o.petla); let t = gl(1 - (r.d - o.korona / 2) / (o.szer / 2 - o.korona / 2)); for (const [a, b, q] of o.przerwy || []) t *= gl((Math.hypot(x - a, y - b) - q) / 3); h += Math.max(0, o.grzbiet - h) * t; }
  }
  if (hopki) for (const t of M.trasy) if (t.hopki.length && wRamce(x, y, t.splajn.ramka, 6)) h += wysokoscHopki(t, x, y); return h;
}
 
export function wysokoscHopki(t, x, y, blisko = null) { const r = t.splajn.rzut(x, y, blisko), b = 1 - gl((Math.abs(r.bok) - t.szer / 2) / 2); let h = 0; if (b > 0) for (const p of t.hopki) { const u = (r.s - p.s) / p.dl + .5; if (u > 0 && u < 1) h = Math.max(h, p.wys * (p.typ === 'stolik' ? gl(Math.min(u, 1 - u) / .3) : Math.sin(Math.PI * u * (p.ile || 1)) ** 2)); } return h * b; }
 
export function poklad(x, y) { for (const o of M.pomosty) { if (!wRamce(x, y, o.splajn.ramka, o.szer)) continue; const r = rzutNaLinie(x, y, o.splajn.p); if (r.d <= o.szer / 2) return {pomost: o, h: o.h + (o.luk || 0) * Math.sin(Math.PI * r.s / o.splajn.dl)}; } return null; }

 
const przyLinii = (o, x, y, z = 0) => wRamce(x, y, o.splajn.ramka, o.szer / 2 + z) && rzutNaLinie(x, y, o.splajn.p).d < o.szer / 2 + z;
export const staw = (x, y) => M.wody.find(w => wRamce(x, y, w.ramka) && wWielokacie(x, y, w.obrys)) || null;
export const kolizja = (x, y, zapas = 0) => M.kolizje.find(o => wRamce(x, y, o.ramka, zapas) && odlegloscWielokata(x, y, o.obrys) < zapas) || null;
export function podloze(x, y) { for (const p of M.drogi) if (przyLinii(p, x, y)) return p.typ; let k = null; for (const p of M.powierzchnie) if (wRamce(x, y, p.ramka) && wWielokacie(x, y, p.obrys)) k = p.rodzaj; return k; }  
 
export const wolneOdDrzew = (x, y, zapas = 2) => !kolizja(x, y, zapas + 1) && !staw(x, y) && !miejscaW(x, y).some(m => m.bezDrzew) && ![M.drogi, M.trasy, M.cieki, M.pomosty].some(L => L.some(o => przyLinii(o, x, y, zapas)));
export const nasadzenia = (x, y) => M.nasadzenia.filter(n => wRamce(x, y, n.ramka) && wWielokacie(x, y, n.obrys));
export const czas = (t, kto = 'kon') => t.splajn.dl * (t.okrazenia || 1) / t.predkosc[kto];

 
 
const PODJ = t => t < .35 ? t * t / .5775 : .2121 + (t - .35) * 1.2121, PODJ1 = PODJ(1);
export function profilHopki(p, ds) {
  const u = ds + p.dl / 2; if (u <= 0 || u >= p.dl) return 0; if (p.typ === 'mulda') return p.wys * .5 * (1 - Math.cos(u / p.dl * (p.ile || 1) * 2 * Math.PI));
  if (u < p.pod) return p.wys * PODJ(u / p.pod) / PODJ1; if (u <= p.pod + p.stol) return p.wys; const z = (u - p.pod - p.stol) / p.zjazd; return p.wys * (1 - z) * (1 - .5 * z * (1 - z));
}
export const SKOKI = ['zywoplot', 'brama', 'okser', 'stacjonata', 'mur', 'krzyzak', 'szereg', 'klody', 'dyszel'];
export function sprawdz(wys, lad) {
  const W = [], I = [], grunt = (x, y) => rzezba(x, y, wys(x, y), false), h = (x, y) => poklad(x, y)?.h ?? grunt(x, y);
  for (const t of M.trasy) {
    const S = t.splajn, B = [], r = {id: t.id, dl: Math.round(S.dl), okrazenia: t.okrazenia || 1, czasKon: Math.round(czas(t)), czasMotor: Math.round(czas(t, 'motor')), spadek: 0, prog: 0, przechyl: 0, luz: 99, promien: 999, nadWoda: 99, bledy: B}, n = Math.floor(S.dl), q = t.szer / 2;
    const zle = (s, c) => { if (!B.some(b => b.c === c && Math.abs(b.s - s) < 12)) { const p = S.w(s); B.push({s, c, xy: [Math.round(p.x), Math.round(p.y)]}); } };
    for (let s = 0; s <= n; s++) {
      const p = S.w(s), nx = -Math.sin(p.kat), ny = Math.cos(p.kat), most = poklad(p.x, p.y);
      for (const k of M.kolizje) if (wRamce(p.x, p.y, k.ramka, 20)) { const d = odlegloscWielokata(p.x, p.y, k.obrys) - q; r.luz = Math.min(r.luz, d); if (d < .5) zle(s, 'za blisko: ' + k.id); }
      for (const d of M.drzewa) if (Math.hypot(d.x - p.x, d.y - p.y) < q + 1.2) zle(s, 'drzewo na trasie: ' + d.gatunek);
      const a = S.w(s - 2), b = S.w(s + 2), sp = Math.abs(h(b.x, b.y) - h(a.x, a.y)) / (Math.hypot(b.x - a.x, b.y - a.y) || 1); r.spadek = Math.max(r.spadek, sp); if (sp > .25) zle(s, 'stromo'); { const c = S.w(s + .4), q0 = Math.abs(h(c.x, c.y) - h(p.x, p.y)); r.prog = Math.max(r.prog, q0); if (q0 > .15) zle(s, `prog ${q0.toFixed(2)} m`); }
      if (most) { if (most.pomost.szer < t.szer) zle(s, 'mostek za waski: ' + most.pomost.id); }
      else {
        const pr = Math.abs(h(p.x + nx * q, p.y + ny * q) - h(p.x - nx * q, p.y - ny * q)) / t.szer; r.przechyl = Math.max(r.przechyl, pr); if (pr > .3) zle(s, 'przechyl'); r.nadWoda = Math.min(r.nadWoda, h(p.x, p.y) - M.jezioro); if (h(p.x, p.y) < M.jezioro + .25) zle(s, 'mokro');
        for (const e of [-q, 0, q]) { const x = p.x + nx * e, y = p.y + ny * e; if (lad(x, y) < 1) zle(s, 'jezioro'); if (staw(x, y)) zle(s, 'staw'); for (const c of M.cieki) if (!c.brod && !poklad(x, y) && rzutNaLinie(x, y, c.splajn.p).d < c.szer / 2) zle(s, 'strumien bez mostka: ' + c.id); }
      }
      if (t.petla || (s > 3 && s < n - 3)) { const R = S.promien(s); r.promien = Math.min(r.promien, R); if (t.predkosc.motor ** 2 / R > 14) zle(s, 'za ostry zakret R=' + R.toFixed(1)); }
    }
    if (Math.min(r.czasKon, r.czasMotor) < 60 || Math.max(r.czasKon, r.czasMotor) > (t.dluga ? 240 : 120)) zle(0, 'czas poza 60-120 s');
    for (const p of t.przeszkody) { if (p.s < 0 || p.s > S.dl) zle(0, 'przeszkoda poza trasa'); if (SKOKI.includes(p.typ)) { const R = Math.min(...[-6, -3, 0, 3, 5].map(d => S.promien(p.s + d))); if (R < 12) zle(p.s, `skok na zakrecie: ${p.typ} R=${R.toFixed(0)}`); const a = S.w(p.s); for (let s = 0; s < S.dl; s++) { let ds = Math.abs(s - p.s); if (t.petla) ds = Math.min(ds, S.dl - ds); const b = S.w(s); if (ds > 14 && Math.hypot(b.x - a.x, b.y - a.y) < q + 1.8) { zle(p.s, 'skok zachodzi na inna nitke: ' + p.typ); break; } } } }
    for (const k of ['spadek', 'prog', 'przechyl', 'luz', 'promien', 'nadWoda']) r[k] = +r[k].toFixed(2); W.push(r);
  }
  for (const p of M.pomosty) { if (p.naWodzie) continue; const L = p.splajn.dl, a = p.splajn.w(0), b = p.splajn.w(L); if (p.typ === 'pomost' && !(lad(a.x, a.y) > -5 && lad(b.x, b.y) < -6)) I.push(`${p.id}: poczatek ${lad(a.x, a.y).toFixed(1)}, koniec ${lad(b.x, b.y).toFixed(1)} m od brzegu`); const l = p.typ === 'pomost' || p.typ === 'kladka', o = l ? 0 : p.szer / 2 + .1; for (const [e, z] of l ? [[a, -1]] : [[a, -1], [b, 1]]) { const x = e.x + Math.cos(e.kat) * z * o, y = e.y + Math.sin(e.kat) * z * o, q = grunt(x, y); if (Math.abs(p.h - q) > (l ? 1.2 : .15)) I.push(`${p.id}: poklad ${p.h}, grunt przy koncu ${q.toFixed(2)} (${x.toFixed(0)},${y.toFixed(0)})`); } }  
  for (const w of M.wody) for (const [x, y] of w.obrys) { if (wys(x, y) < w.lustro - .35) I.push(`${w.id}: brzeg nizszy niz lustro w ${x.toFixed(0)},${y.toFixed(0)} (${wys(x, y).toFixed(2)})`); if (kolizja(x, y, 1)) I.push(`${w.id}: wchodzi w ${kolizja(x, y, 1).id}`); }
  for (const d of M.drogi) for (let s = 1; s < d.splajn.dl - 1; s++) { const p = d.splajn.w(s), k = kolizja(p.x, p.y, d.szer / 2 - .3), c = k ? 'w ' + k.id : poklad(p.x, p.y) ? '' : staw(p.x, p.y) ? 'w stawie' : lad(p.x, p.y) < 0 ? 'w jeziorze' : ''; if (c) { I.push(`droga ${d.id} ${c} (${p.x.toFixed(0)},${p.y.toFixed(0)})`); break; } }
  for (const o of M.obiekty.filter(o => o.kolizja)) for (const b of M.budynki) if (odlegloscWielokata(o.x, o.y, b.obrys) < 0) I.push(`${o.id} w budynku ${b.id}`);
   
  for (const o of M.obiekty.filter(o => o.typ === 'zastawka_betonowa')) { const a = o.kat * Math.PI / 180, f = (u, v) => [o.x + u * Math.cos(a) - v * Math.sin(a), o.y + u * Math.sin(a) + v * Math.cos(a)], w = M.wody.find(w => w.id === 'staw_duzy'), g = (u, v) => grunt(...f(u, v)), q = o.szer / 2 + .25, z = [[0, q, -.2, 'sucho miedzy zastawka a stawem'], [0, q + 1, -.4, 'plytko przed zastawka'], [0, -q - .9, -.4, 'odplyw nie jest nizej niz staw']]; if (!w) continue; for (const [u, v, d, t] of z) if (g(u, v) > w.lustro + d) I.push(`${o.id}: ${t} (grunt ${g(u, v).toFixed(2)}, lustro ${w.lustro})`); if (odlegloscWielokata(...f(0, q), w.obrys) > 1.3) I.push(`${o.id}: obrys stawu za daleko od betonu`); for (const u of [-1, 1]) if (g(u * (o.dl / 2 + 1), 0) < w.lustro + .05) I.push(`${o.id}: grobla obok zastawki nizsza niz lustro`); }
   
  const pas = (o, x, y, z) => rzutNaLinie(x, y, o.splajn.p).d < o.szer / 2 + z;
  for (const o of [...M.drzewa, ...M.obiekty.filter(o => o.m === 'ogrod_stawy' && !['zastawka_betonowa', 'kaskada'].includes(o.typ))]) { const n = o.id || `${o.gatunek} (${o.x},${o.y})`, b = o.gatunek && o.zrodlo !== 'pomiar' && M.budynki.find(b => odlegloscWielokata(o.x, o.y, b.obrys) < 1.5), d = !/^brama/.test(o.typ) && M.drogi.find(d => pas(d, o.x, o.y, o.gatunek ? .4 : .2)); if (staw(o.x, o.y)) I.push(n + ' w stawie'); if (b) I.push(`${n} przy scianie ${b.id}`); if (d) I.push(`${n} na drodze ${d.id}`); if (M.cieki.some(c => !c.suchy && pas(c, o.x, o.y, .3))) I.push(n + ' w strumieniu'); }
  for (const d of M.drogi) for (let s = 2; s < d.splajn.dl - 2; s++) { const p = d.splajn.w(s), a = d.splajn.w(s - 1.5), b = d.splajn.w(s + 1.5), q = Math.abs(h(b.x, b.y) - h(a.x, a.y)) / 3, c = !poklad(p.x, p.y) && M.cieki.find(c => !c.brod && pas(c, p.x, p.y, 0)); if (c && d.id !== 'dnem_wawozu') { I.push(`droga ${d.id}: ${c.id} bez mostka (${p.x.toFixed(0)},${p.y.toFixed(0)})`); break; } if (q > .4 && d.m !== 'wawoz') { I.push(`droga ${d.id} stroma ${q.toFixed(2)} (${p.x.toFixed(0)},${p.y.toFixed(0)})`); break; } }
  { const [a, b] = ['staw_duzy', 'staw_maly'].map(i => M.wody.find(w => w.id === i)); if (M.wody.length !== 2 || !a || !b) I.push('w parku maja byc dokladnie dwa stawy: staw_duzy i staw_maly'); else { const dal = w => Math.min(...w.obrys.map(p => lad(...p))); if (b.lustro >= a.lustro || b.lustro <= M.jezioro || dal(b) >= dal(a)) I.push('maly staw musi lezec nizej i blizej jeziora niz duzy'); } }
  return {trasy: W, inne: I};
}
if (NODE && process.argv[1]?.replaceAll('\\', '/').endsWith('/mapa.js')) {
  const T = await zaladujJSON('./teren.json'), pole = n => (x, y) => { const a = Math.max(0, Math.min(T.nx - 1.001, (x - T.x0) / T.d)), b = Math.max(0, Math.min(T.ny - 1.001, (y - T.y0) / T.d)), i = a | 0, j = b | 0, u = a - i, v = b - j, k = j * T.nx + i, q = T[n]; return (q[k] * (1 - u) + q[k + 1] * u) * (1 - v) + (q[k + T.nx] * (1 - u) + q[k + T.nx + 1] * u) * v; };
  const w = sprawdz(pole('h'), pole('lad')); for (const {bledy, ...r} of w.trasy) { console.log(JSON.stringify(r)); for (const b of bledy) console.log('   BLAD', b.c, 's=' + b.s, b.xy.join()); } for (const i of w.inne) console.log('UWAGA', i);
  const zle = w.inne.length + w.trasy.reduce((a, t) => a + t.bledy.length, 0); console.log(zle ? `Do poprawy: ${zle}` : 'Mapa w porzadku.'); process.exitCode = zle ? 1 : 0;
}
