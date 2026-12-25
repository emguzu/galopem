







import {PUSTE_WE} from './fizyka.js';
import {Przechyl} from './przechyl.js';
const {abs, sign, min, max, hypot, sin, cos} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v;
const KL = {ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'p', KeyD: 'p', ArrowUp: 'g', KeyW: 'g', ArrowDown: 'd', KeyS: 'd', Space: 'skok', ShiftLeft: 'g', ShiftRight: 'g', KeyG: 'g', KeyE: 'wsiadz', Enter: 'ok', KeyQ: 'prowadz', KeyC: 'kamera', KeyP: 'pauza', Escape: 'pauza', KeyR: 'restart'};
export const SCHEMATY = ['kciuki', 'strzalki', 'przechyl'];

export class Sterowanie {
  constructor(el, P, {okno = globalThis, zegar = () => performance.now()} = {}) {
    Object.assign(this, {el, P, zegar, schemat: 'kciuki', tryb: 'kon', poziom: 'latwo', czulosc: 1, zakresPrzechylu: 1, lewa: false, wl: true, lot: false, bokiem: false, we: PUSTE_WE(), R: {}, palce: new Map(), kl: {}, raz: {}, u: 0, pochyl: 0, puszczony: 9, gasnie: 0, str: 0, kSkret: 0, obrot: 0, gz: 0, wPionie: false, kGaz: 0, pady: {}, na: () => {}, przechyl: new Przechyl(), hamDotyk: false, rodzaj: 'dotyk'});
    this.ekran(okno.innerWidth || 844, okno.innerHeight || 390); if (!el?.addEventListener) return;
    el.style.touchAction = 'none'; const o = {passive: false}; el.addEventListener('pointerdown', e => this.dol(e), o); okno.addEventListener('pointermove', e => this.ruch(e), o); for (const n of ['pointerup', 'pointercancel']) okno.addEventListener(n, e => this.gora(e)); el.addEventListener('contextmenu', e => e.preventDefault());
    for (const n of ['touchend', 'touchcancel']) okno.addEventListener(n, e => { if (!e.touches?.length) for (const id of [...this.palce.keys()]) this.gora({pointerId: id}); });
    okno.addEventListener('keydown', e => this.klawisz(e, true)); okno.addEventListener('keyup', e => this.klawisz(e, false)); okno.addEventListener('blur', () => { this.palce.clear(); this.puscWszystko(); });
  }


  ekran(W, H, b = {l: 0, p: 0, g: 0, d: 0}) { this.W = W; this.H = H; this.b = b; this.pion = H > W; this.sk = kl(min(W, H) / 390, .85, 1.45); this.M = null; }
  ustawLewa(b) { this.lewa = b; this.M = null; }
  miejsca() {
    if (this.M) return this.M; const {W, H, b, sk, pion} = this, q = (x, y, r) => ({x: this.lewa ? W - x : x, y, r}), k = max(1, min(sk, 1.25)); let M;
    if (pion) { const y = H - b.d - 100 * k, x = W - b.p - 78 * k; M = {skok: q(x, y, 58 * k), granica: W * .56}; M.s1 = q(b.l + 54 * k, y, 46 * k); M.s2 = q(b.l + 154 * k, y, 46 * k); }
    else { const y = H - b.d - 78 * k, x = W - b.p - 88 * k; M = {skok: q(x, y, 60 * k), granica: W * .5}; M.s1 = q(b.l + 78 * k, H - b.d - 66 * k, 48 * k); M.s2 = q(b.l + 190 * k, H - b.d - 66 * k, 48 * k); }
    if (this.lewa) [M.s1, M.s2] = [M.s2, M.s1]; return this.M = M;
  }
  
  dom() { const {W, H, b, sk, pion} = this, x = b.l + (pion ? 92 : 118) * sk; return [this.lewa ? W - x : x, H - b.d - (pion ? 118 : 104) * sk]; }
  pkt(e) { return this.bokiem ? [e.clientY, (globalThis.innerWidth || 0) - e.clientX] : [e.clientX, e.clientY]; }
  get pelny() { const p = this.P.pelnySkret; return (p[this.poziom] ?? p) * this.P.czulosc[this.czulosc] * this.sk; }
  get krzywa() { const k = this.P.krzywa; return k[this.poziom] ?? k; }


  rola(x, y) {
    const M = this.miejsca(), prawa = this.lewa ? x < this.W - M.granica : x >= M.granica; if (this.tryb === 'pieszo' && prawa && hypot(x - M.skok.x, y - M.skok.y) > M.skok.r * 1.3) return 'patrz'; return prawa ? 'skok' : 'skret';
  }
  dol(e) {
    this.rodzaj = e.pointerType === 'mouse' ? 'mysz' : 'dotyk'; this.na('dotyk'); const [x, y] = this.pkt(e), t = this.zegar(), r = this.rola(x, y), p = {id: e.pointerId, strefa: r, x, y, x0: x, y0: y, t, ym: y, xm: x, tm: t, yl: y, xr: x, yr: y, tr: t}; this.palce.set(p.id, p); if (!this.wl) return; e.preventDefault?.();
    try { this.el.setPointerCapture?.(e.pointerId); } catch {  }
    if (r === 'skret' || r === 'patrz') { if (!this.R[r] || (r === 'skret' && this.oparty(this.R[r], t))) this.dajRole(r, p); return; }
    this.R[r] = p; if (r === 'skok') this.skokDol();
  }
  
  oparty(p, t = this.zegar()) { if (this.wPionie) return false;  return t - p.tr > this.P.opartyMs && (this.schemat === 'strzalki' || abs(p.x - p.x0) < this.P.opartyPx * 1.8); }
  dajRole(r, p) { this.R[r] = p; if (r === 'skret') { p.yl = p.y; p.y0 = p.y; p.ryw = null; p.poLocie = false; p.obn = 0; p.wx = p.wy = p.znos = 0; this.puszczony = 9; } }
  ruch(e) {
    const p = this.palce.get(e.pointerId); if (!p) return; const [x, y] = this.pkt(e), t = this.zegar(), bylo = p.x, byloY = p.y; p.x = x; p.y = y; if (hypot(x - p.xr, y - p.yr) > this.P.opartyPx) { p.xr = x; p.yr = y; p.tr = t; p.rusza = true; } if (!this.wl) return;
    if (p.strefa === 'skret' && this.R.skret !== p && p.rusza && (!this.R.skret || this.oparty(this.R.skret, t))) { if (!this.R.skret) p.x0 = bylo; this.dajRole('skret', p); p.y0 = byloY; }
    if (this.R.patrz === p) { this.obrot += (x - bylo) * .006; return; }
    if (this.R.skret === p && this.tryb !== 'pieszo') {
      const m = this.pelny * 1.24, dx = x - p.x0; if (abs(dx) > m) p.x0 = x - sign(dx) * m;
      if (!this.lot && this.yOdbicia == null) {
        const V = this.P.pion, k = this.sk, ddx = x - bylo, ddy = y - byloY; p.wx = p.wx * .72 + abs(ddx); p.wy = p.wy * .72 + ddy; if (abs(p.wx) > 1.4 * abs(p.wy) && abs(p.wx) > 1.5) { const n = kl(p.znos + ddy, -V.znos * k, V.znos * k); p.y0 += n - p.znos; p.znos = n; }
        this.wDol(p, x, y, t, k); const g = V.przod * k * 1.12, d = this.tylY(p) * 1.12, dy = p.y0 - y; if (dy > g && !p.poLocie) p.y0 = y + g; else if (dy < -d) p.y0 = y - d; if (p.obn > 0) this.wroc(p, y);
      }
    }
  }
  
  tylY(p) { const T = this.P.pion.tyl * this.sk; return kl((this.H - 5 - p.y0) / this.P.pion.hamuj * .9, T * .36, T); }
  /** szybki ruch w dol: srodek dogania palec, wiec 'stoj' wypada najdalej V.stop px od najwyzszego miejsca, takze z pelnego gazu; powolny ruch nadal dozuje tempo */
  wDol(p, x, y, t, k) {
    const V = this.P.pion, r = p.ryw; if (p.poLocie) { p.ryw = null; return; } if (!r || y < r.y || t - r.ost > V.rywMs) { p.ryw = {y, x, t, ost: t, od: p.y0 - y}; return; } if (y > r.naj + .5 || r.naj == null) { r.naj = y; r.ost = t; }
    const D = (y - r.y) / k, v = D / max(.03, (t - r.t) / 1000), od = r.od / k, moc = kl((v - V.rywV[0]) / (V.rywV[1] - V.rywV[0]), 0, 1); if (D < V.rywOd || od < 6 || !moc || abs(x - r.x) / k > D * .7) return;
    const T = this.tylY(p) / k * V.hamuj + 6, a = od - V.rywOd, dy = a - (D - V.rywOd) * (a + T) / (V.stop - V.rywOd), cel = y + dy * k; if (cel < p.y0) p.y0 += (cel - p.y0) * moc; p.poLocie = false; p.obn = 0;
  }
  
  wroc(p, y) { const o = kl(y - p.yLot, 0, p.obn); p.y0 -= p.obn - o; p.obn = o; }
  gora(e) {
    const p = this.palce.get(e.pointerId); if (!p) return; this.palce.delete(e.pointerId); const r = Object.keys(this.R).find(r => this.R[r] === p); if (!r) return; this.R[r] = null;
    if (r === 'skok') this.skokGora(); else if (r === 'patrz') { if (this.zegar() - p.t < this.P.stuk * 1000 && !p.rusza) { this.skokDol(); this.skokGora(); } }
    else if (r === 'skret') { const q = [...this.palce.values()].find(q => q.strefa === 'skret'); if (q) { q.x0 = q.x; q.y0 = q.y; this.dajRole('skret', q); } else { this.puszczony = 0; this.gasnie = this.u; } }
  }
  skokDol() { if (!this.wl) return; this.raz.skokNac = 1; this.skok = true; this.na('skok'); }
  skokGora() { if (this.skok) this.raz.skokPusc = 1; this.skok = false; }
  
  puscWszystko() { for (const p of this.palce.values()) p.rusza = false; this.R = {}; this.kl = {}; this.raz = {}; this.skok = false; this.u = this.str = this.kSkret = 0; this.gz = this.kGaz = 0; this.wPionie = false; this.puszczony = 9; }


  klawisz(e, dol) {
    const k = KL[e.code]; if (!k || /INPUT|SELECT|TEXTAREA/.test(e.target?.tagName || '')) return; if (dol && this.wl && ['ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) e.preventDefault(); if (dol && e.repeat) return; if (dol) this.rodzaj = 'klawisze'; this.kl[k] = dol; if (!dol) { if (k === 'skok') this.skokGora(); return; }
    if (['pauza', 'ok', 'restart'].includes(k)) this.na(k); if (!this.wl) return; if (k === 'skok') this.skokDol(); else if (['wsiadz', 'prowadz', 'kamera'].includes(k)) this.na(k);
  }
  pad(w, dt) {
    const g = [...(globalThis.navigator?.getGamepads?.() || [])].find(q => q?.connected && q.buttons.length > 9); if (!g) return;
    const b = g.buttons.map(q => q.pressed), z = this.pady, nac = i => b[i] && !z[i], os = i => abs(g.axes[i] || 0) > .14 ? g.axes[i] : 0, x = os(0) || (b[15] ? 1 : 0) - (b[14] ? 1 : 0), y = os(1) || (b[13] ? 1 : 0) - (b[12] ? 1 : 0); if (b.some(Boolean) || x || y) this.rodzaj = 'pad';
    if (nac(0)) this.wl ? this.skokDol() : this.na('ok'); if (z[0] && !b[0]) this.skokGora(); if (nac(9)) this.na('pauza'); if (nac(8)) this.na('restart'); if (nac(3)) this.na('wsiadz'); if (nac(5)) this.na('kamera');
    if (this.wl) { w.gaz = b[7] || b[2] ? 1 : -y; w.skret = kl(x, -1, 1); w.hamuj = b[1] || b[6]; w.pochyl = y; this.padX = x; this.padY = y; this.obrot += os(2) * dt * 2.6; } this.pady = b;
  }


  skretDotyk(dt) {
    const P = this.P, p = this.R.skret; let u = 0;
    if (this.schemat === 'strzalki') { const M = this.miejsca(), k = p ? (p.x < (M.s1.x + M.s2.x) / 2 ? -1 : 1) : 0, v = k ? 1 / P.strzalki.narasta : 1 / P.strzalki.gasnie; if (k && this.str * k < 0) this.str = 0; this.str += kl(k - this.str, -v * dt, v * dt); this.strona = k; return this.str; }
    if (p) { const dx = p.x - p.x0, a = max(0, abs(dx) - P.martwe) / (this.pelny - P.martwe); u = sign(dx) * min(1, a) ** this.krzywa; } else if (this.puszczony < P.trzyma + P.gasnie) { this.puszczony += dt; u = this.gasnie * kl(1 - (this.puszczony - P.trzyma) / P.gasnie, 0, 1); }
    if (this.schemat === 'przechyl' && (!p || abs(p.x - p.x0) < P.martwe * 2) && this.puszczony >= P.trzyma) { const t = this.przechyl.skret(P.przechyl, P.przechyl.zakresy[this.zakresPrzechylu], dt); if (t != null) u = t; } return u;
  }
  
  gazDotyk(dt) {
    const p = this.R.skret, V = this.P.pion, k = this.sk; if (!p) { this.gz = 0; this.wPionie = this.stoj = false; this.yOdbicia = null; return 0; }
    if (this.lot) { this.yOdbicia ??= p.y; this.poLocie = this.tryb === 'motor' ? V.poLocie : 0; return this.gz; }
    if (this.yOdbicia != null) {
      if (this.tryb === 'motor') { p.yLot = this.yOdbicia; p.obn = max(0, p.y - p.yLot); p.y0 += p.obn; } p.ryw = null; p.poLocie = true; this.tPoLocie = 2.5; this.yOdbicia = null; }
    if (p.poLocie && ((this.tPoLocie -= dt) < 0 || p.y > p.yLot - 4)) p.poLocie = false;
    if (this.poLocie > 0) { this.poLocie -= dt; if (p.y0 - p.y > -V.martwe * k) return this.gz; }
    const T = this.tylY(p) / k, dy = (p.y0 - p.y) / k, a = dy < 0 ? -dy * V.tyl / T : dy, bok = abs(p.x - p.x0) / k; if (!this.wPionie) this.wPionie = a > V.martwe + V.skos * bok; else if (a < V.wyjscie) this.wPionie = false;
    const cel = this.wPionie ? sign(dy) * min(1, max(0, a - V.wyjscie) / ((dy > 0 ? V.przod : V.tyl) - V.wyjscie)) : 0; this.gz += kl(cel - this.gz, -dt * V.narasta, dt * V.narasta); this.stoj = this.gz < -(this.stoj ? V.hamuj - .14 : V.hamuj); return this.gz;
  }
  
  pochylDotyk() { const p = this.R.skret; if (!p) return 0; if (!this.lot) { p.yl = p.y; return 0; } const d = p.y - p.yl, m = this.P.pochylPelne * this.sk; if (abs(d) > m * 1.3) p.yl = p.y - sign(d) * m * 1.3; return sign(d) * min(1, max(0, abs(d) - this.P.pochylMartwe) / (m - this.P.pochylMartwe)); }
  czytaj(dt, katKam = 0) {
    const w = Object.assign(this.we, PUSTE_WE()), K = this.kl; this.padX = this.padY = 0; this.pad(w, dt); if (!this.wl) { this.raz = {}; return w; } const kx = (K.p ? 1 : 0) - (K.l ? 1 : 0), ky = (K.d ? 1 : 0) - (K.g ? 1 : 0);
    if (this.tryb === 'pieszo') {
      const p = this.R.skret; let fx = kx + this.padX, fy = ky + this.padY; if (p) { const R = this.P.joystick * this.sk; let dx = p.x - p.x0, dy = p.y - p.y0; const d = hypot(dx, dy); if (d > R * 1.25) { p.x0 = p.x - dx / d * R * 1.25; p.y0 = p.y - dy / d * R * 1.25; dx = p.x - p.x0; dy = p.y - p.y0; } if (hypot(dx, dy) > R * .14) { fx += dx / R; fy += dy / R; } } this.tWstecz = fy > .3 && fy > abs(fx) * 1.3 ? (this.tWstecz || 0) + dt : 0; if (this.tWstecz > 0 && this.tWstecz < .7) fx = fy = 0; 
      const m = max(1, hypot(fx, fy)), c = cos(katKam), s = sin(katKam); w.kx = (-fy * c + fx * s) / m; w.ky = (-fy * s - fx * c) / m;
    } else {
      this.kSkret += kl(kx - this.kSkret, -dt * (kx ? 5 : 9), dt * (kx ? 5 : 9)); if (kx * this.kSkret < 0) this.kSkret = 0; this.u = this.skretDotyk(dt); this.pochyl = this.pochylDotyk(); w.skret = this.kSkret || this.u || w.skret; w.pochyl = ky || this.pochyl || w.pochyl; const gd = this.gazDotyk(dt); if (!this.lot) this.kGaz += kl(-ky - this.kGaz, -dt * 6, dt * 6); w.gaz = this.kGaz || gd || w.gaz || 0; w.hamuj = w.hamuj || this.stoj || (!!K.d && !this.lot); if (w.hamuj) w.gaz = -1;
      w.dotyk = !!(this.R.skret || this.R.skok || w.gaz || kx || ky || K.skok || abs(w.skret) > .05);
    }
    const z = this.raz; w.skokNac = !!z.skokNac; w.skokPusc = !!z.skokPusc; w.skok = !!this.skok || w.skokNac; this.raz = {}; return w;
  }
  
  zuzyte() { const w = this.we; w.skokNac = w.skokPusc = false; }
}
