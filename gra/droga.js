 
 
 
 
const {hypot, min, max, abs, floor, round, cos, sin, atan2, PI} = Math, X0 = -362, Y0 = -68, N = 750, H = 494, ZLE = 255;
const SAS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]];
 
const MIEDZY = (x, y) => x > 120 && x < 146 && y > 162 && y < 186;
export class Droga {
  constructor(sw, M) {
    Object.assign(this, {sw, M, K: new Uint8Array(N * H), g: new Float32Array(N * H), od: new Int32Array(N * H), st: new Int32Array(N * H), nr: 0, P: null, cel: null, zad: null, i: 0, ost: -9, t: 0});
    this.D = new Uint8Array(N * H); for (const L of [M.drogi, M.trasy, M.pomosty]) for (const q of L) { const s = q.splajn; if (!s) continue; const r = (q.szer || 3) / 2; for (let u = 0; u <= s.dl; u += .7) { const w = s.w(u); for (let v = -r; v <= r; v += .7) { const k = this.kom(w.x - sin(w.kat) * v, w.y + cos(w.kat) * v); if (k >= 0) this.D[k] = 1; } } }
  }
  kom(x, y) { const i = round(x - X0), j = round(y - Y0); return i < 1 || j < 1 || i >= N - 1 || j >= H - 1 ? -1 : j * N + i; }
   
  koszt(k) {
    let v = this.K[k]; if (v) return v; const S = this.sw, x = k % N + X0, y = floor(k / N) + Y0, z = S.grunt(x, y, 99); v = MIEDZY(x, y) ? 23 : this.D[k] ? 10 : 13;
    const d0 = S.odSciany(x, y).d; if (S.woda(x, y) > z - .15 || d0 < .85) v = ZLE; else {
      if (d0 < 1.3) v += 10;  
      let c = 9; for (const [a, b] of [[1.1, 0], [-1.1, 0], [0, 1.1], [0, -1.1]]) c = min(c, S.odSciany(x + a, y + b).d); if (c < .75) v += 16; else if (c < 1) v += 9; else { for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2], [1.5, 1.5], [-1.5, 1.5], [1.5, -1.5], [-1.5, -1.5]]) c = min(c, S.odSciany(x + a, y + b).d); if (c < .9) v += 5; }
      const st = max(abs(S.grunt(x + 1, y, 99) - S.grunt(x - 1, y, 99)), abs(S.grunt(x, y + 1, 99) - S.grunt(x, y - 1, 99))) / 2; if (st > 1.1) v = ZLE; else if (st > .55) v += 30;
      if (v !== ZLE) for (const o of S.przyPrzeszkodach(x, y)) if (hypot(o.x - x, o.y - y) < 2.4) { v += 40; break; }
    } return this.K[k] = v;
  }
  ustaw(cel, przez = []) { this.cel = cel; this.przez = [...przez]; this.P = null; this.zad = null; this.K.fill(0); this.ost = -9; }
  *szukaj(a, c, r) {
    let s = this.kom(a.x, a.y), n = 0; const e = this.kom(c.x, c.y); if (s < 0 || e < 0) return null; const ei = e % N, ej = floor(e / N), nr = ++this.nr, {g, od, st} = this, Q = [], F = []; let L = 0;  
    const wloz = (k, f) => { let i = L++; while (i) { const p = i - 1 >> 1; if (F[p] <= f) break; Q[i] = Q[p]; F[i] = F[p]; i = p; } Q[i] = k; F[i] = f; }, zdej = () => { const w = Q[0], k = Q[--L], f = F[L]; let i = 0; for (;;) { let m = 2 * i + 1; if (m >= L) break; if (m + 1 < L && F[m + 1] < F[m]) m++; if (F[m] >= f) break; Q[i] = Q[m]; F[i] = F[m]; i = m; } Q[i] = k; F[i] = f; return w; }, h = k => 10 * hypot(k % N - ei, floor(k / N) - ej);
    st[s] = nr; g[s] = 0; od[s] = -1; wloz(s, h(s)); let naj = s, najH = h(s); const zam = new Uint8Array(N * H);
    while (L) { const k = zdej(); if (zam[k]) continue; zam[k] = 1; const q = h(k); if (q < najH) { najH = q; naj = k; } if (q <= r * 10) { naj = k; break; } if (++n % 60 === 0) yield; if (n > 160000) break; for (const [i, j, d] of SAS) { const b = k + j * N + i, bi = b % N, bj = floor(b / N); if (bi < 1 || bj < 1 || bi >= N - 1 || bj >= H - 1 || zam[b]) continue; const w = this.koszt(b); if (w === ZLE && this.koszt(k) !== ZLE) continue; const z = g[k] + (w === ZLE ? 60 : w) * d; if (st[b] !== nr || z < g[b]) { st[b] = nr; g[b] = z; od[b] = k; wloz(b, z + h(b)); } } }
    const W = []; for (let k = naj; k >= 0; k = od[k]) W.push([k % N + X0, floor(k / N) + Y0]); W.reverse(); W.dalej = najH / 10; return W;
  }
  *plan(a) { let W = [], p = a; const C = [...this.przez.map(q => [q, 6]), [this.cel.p, max(1.2, (this.cel.r || 4) - 2.5)]]; for (const [c, r] of C) { const L = yield* this.szukaj(p, c, r); if (!L) continue; W = W.concat(L); const o = L.at(-1); if (o) p = {x: o[0], y: o[1]}; } if (!W.length) return null; const S = new Float32Array(W.length); for (let i = W.length - 2; i >= 0; i--) S[i] = S[i + 1] + hypot(W[i + 1][0] - W[i][0], W[i + 1][1] - W[i][1]); return {W, S, konc: hypot(this.cel.p.x - W.at(-1)[0], this.cel.p.y - W.at(-1)[1])}; }
   
  krok(a, ms = 2, dt = .016) {
    if (!this.cel?.p) return; this.t += dt; const c0 = this.cel.p; while (this.przez.length && (hypot(this.przez[0].x - a.x, this.przez[0].y - a.y) < 13 || hypot(c0.x - a.x, c0.y - a.y) < hypot(c0.x - this.przez[0].x, c0.y - this.przez[0].y))) this.przez.shift(); if (!this.zad && (!this.P || (this.zboczyl > 6 || this.slepo && this.zboczyl > 2) && this.t - this.ost > .7)) { this.ost = this.t; this.zad = this.plan({x: a.x, y: a.y}); }
    if (!this.zad) return; const t0 = performance.now(); do { const q = this.zad.next(); if (q.done) { this.P = q.value; this.i = 0; this.zad = null; this.zboczyl = 0; return; } } while (performance.now() - t0 < ms);
  }
   
  prosto(ax, ay, bx, by, prog = 24) { const d = hypot(bx - ax, by - ay), n = Math.ceil(d / .6); for (let i = 1; i <= n; i++) { const u = i / n, k = this.kom(ax + (bx - ax) * u, ay + (by - ay) * u); if (k < 0 || i * .6 > 1.5 && this.koszt(k) > prog || this.koszt(k) === ZLE) return false; } return true; }
  gdzieJestem(a) { const {W} = this.P; let n = 1e9, i = this.i; const od = max(0, this.i - 12), dO = min(W.length, this.i + 45); for (let j = od; j < dO; j++) { const d = hypot(W[j][0] - a.x, W[j][1] - a.y); if (d < n) { n = d; i = j; } } this.i = i; this.zboczyl = n; return i; }
  wskaz(a, dal = 24) {
    if (!this.P) return null; const {W, S, konc} = this.P, i = this.gdzieJestem(a), kon = W.length - 1, m = S[i] + this.zboczyl + konc; if (S[i] < 3 || hypot(this.cel.p.x - a.x, this.cel.p.y - a.y) < dal && this.prosto(a.x, a.y, this.cel.p.x, this.cel.p.y)) return {x: this.cel.p.x, y: this.cel.p.y, m: min(m, max(konc, hypot(this.cel.p.x - a.x, this.cel.p.y - a.y)))};
    let j = i; while (j < kon && S[i] - S[j] < dal) j++; this.slepo = true; for (; j > i + 1; j--) if (this.prosto(a.x, a.y, W[j][0], W[j][1])) { this.slepo = false; break; } if (this.slepo) j = min(kon, i + 2); else if (S[i] - S[j] < 9) { let q = j; while (q < kon && S[i] - S[q] < 11) q++; for (; q > j; q--) if (this.prosto(a.x, a.y, W[q][0], W[q][1], 60)) { j = q; break; } }   return {x: W[j][0], y: W[j][1], m};
  }
   
  przed(a, m) { if (!this.P) return null; const {W, S} = this.P; let j = this.i; const s = S[j] - m; while (j < W.length && S[j] > s) j++; return j >= W.length - 1 ? null : W[j]; }
}
 
export class Pomoc {
  constructor(sw) { Object.assign(this, {sw, t: 0, x: 0, y: 0, moc: 0, ile: 0}); }
  we(dt, a, we, d) {
    if (a.tempo == null || !a.tempo || we.hamuj || a.wPow || a.potk > 0 || a.deba > 0) { this.t = this.moc = 0; this.x = a.x; this.y = a.y; return we; }
    if (a.cof > 0 && d?.P) { const w = d.wskaz(a, 14), r = w ? atan2(w.y - a.y, w.x - a.x) - a.kat : 0; if (w) a.cofS = sin(r) >= 0 ? 1 : -1; if (abs(atan2(sin(r), cos(r))) < .5) a.cof = 0; }   if (hypot(a.x - this.x, a.y - this.y) > 1.2) { this.x = a.x; this.y = a.y; this.t = 0; if (this.moc <= 0) this.ile = 0; } else this.t += dt;
    if (this.t > 1.2 && this.moc <= 0 && (this.t > 3 || this.mur(a))) { this.t = 0; this.moc = 2; this.ile++; if (this.ile > 1) { a.uwolnij?.(); this.ile = 0; const w = d?.P && d.wskaz(a, 12); if (w) a.kat = atan2(w.y - a.y, w.x - a.x); this.x = a.x; this.y = a.y; } this.kat = this.wolny(a, d); } if (this.moc <= 0) return we; this.moc -= dt; const r = atan2(sin(this.kat - a.kat), cos(this.kat - a.kat)); a.kat += max(-1.7, min(1.7, r * 2.6)) * dt; const q = this.sw.odSciany(a.x, a.y); if (q.d < 1.3) { a.x += q.nx * dt * 1.1; a.y += q.ny * dt * 1.1; }   return {...we, skret: we.skret * .25};
  }
   
  mur(a) { const c = cos(a.kat), k = sin(a.kat); return [-1.1, 0, 1, 1.9].some(r => this.sw.odSciany(a.x + c * r, a.y + k * r).d < .8); }
  wolny(a, d) { const w = d?.P && d.wskaz(a, 14); let naj = a.kat, n = -9; for (let i = -9; i < 9; i++) { const k = a.kat + i * PI / 9; let v = 0; for (const r of [1.6, 2.8, 4.2, 6]) { const q = this.sw.odSciany(a.x + cos(k) * r, a.y + sin(k) * r).d; v += min(1.2, q); if (q < .4) break; } if (w) v += 1.6 * cos(atan2(w.y - a.y, w.x - a.x) - k); v -= abs(i) * .04; if (v > n) { n = v; naj = k; } } return naj; }
}
