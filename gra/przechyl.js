
const {sin, cos, atan2, hypot, abs, exp, PI} = Math, R = PI / 180;

export function katZOrientacji(beta, gamma, ekran = 0) {
  const b = beta * R, c = gamma * R, f = ekran * R, gx = -cos(b) * sin(c), gy = sin(b); // kierunek "do gory" w ukladzie telefonu
  const wPrawo = gx * cos(f) - gy * sin(f), wGore = gx * sin(f) + gy * cos(f); return {kat: atan2(-wPrawo, wGore) / R, g: hypot(wPrawo, wGore)};
}
export class Przechyl {
  constructor() {
    this.stan = 'wylaczony'; this.kat = 0; this.g = 0; this.zero = 0; this.hist = []; this.t = 0; this.w = 0; this.obrotTresci = 0;
    this.f = e => { if (e.beta == null) return; this.stan = 'dziala'; this.t = performance.now(); const q = katZOrientacji(e.beta, e.gamma, (((screen.orientation?.angle ?? globalThis.orientation ?? 0) + this.obrotTresci) % 360 + 360) % 360); this.kat = q.kat; this.g = q.g; this.hist.push([this.t, q.kat]); while (this.hist.length > 2 && this.t - this.hist[0][0] > 500) this.hist.shift(); };
  }
  /** wolac z dotkniecia (iPhone pyta wtedy o zgode). -> 'dziala' | 'odmowa' | 'brak' */
  async wlacz() {
    if (this.stan === 'dziala') return this.stan; const D = globalThis.DeviceOrientationEvent; if (!D) return this.stan = 'brak';
    try { if (D.requestPermission && await D.requestPermission() !== 'granted') return this.stan = 'odmowa'; } catch { return this.stan = 'odmowa'; }
    this.stan = 'czeka'; addEventListener('deviceorientation', this.f); for (let i = 0; i < 12 && this.stan === 'czeka'; i++) await new Promise(r => setTimeout(r, 100));
    if (this.stan === 'czeka') { this.wylacz(); this.stan = 'brak'; } else this.wyzeruj(); return this.stan;
  }
  wylacz() { removeEventListener('deviceorientation', this.f); this.stan = 'wylaczony'; }
  
  wyzeruj() { if (this.hist.length) this.zero = this.hist.reduce((a, q) => a + q[1], 0) / this.hist.length; }
  
  skret(P, zakres, dt) {
    if (this.stan !== 'dziala' || this.g < P.minG) return null; let d = this.kat - this.zero; if (d > 180) d -= 360; if (d < -180) d += 360;
    const a = Math.max(0, abs(d) - P.martwe) / (zakres - P.martwe), c = Math.sign(d) * Math.min(1, a) ** P.krzywa; this.w += (c - this.w) * (1 - exp(-dt / P.wygladz)); return this.w;
  }
}
