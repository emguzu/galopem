 
 
 
import * as T from '../../lib/three.module.js';
const OX = 205, OY = 195, {hypot, abs, min, max, round} = Math, BLISKO = 6, DALEKO = 7.6, MIEDZY = [15, 27], TRWA = [3.6, 5.2], POCZATEK = 0.9;
const CSS = {
  pl: 'position:fixed;left:0;top:0;z-index:9;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:4px;opacity:0;transition:opacity .25s;will-change:transform;font-family:var(--pis,"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif);color:var(--tusz,#2b2036);text-align:center',
  im: 'padding:1px 9px 2px;background:#fff6e2d9;border:2px solid var(--tusz,#2b2036);border-radius:9px;font-size:13px;font-weight:700;line-height:1.25;white-space:nowrap',
  dy: 'max-width:min(230px,62vw);padding:6px 12px 7px;background:#fffaf0;border:3px solid var(--tusz,#2b2036);border-radius:15px;font-size:16px;font-weight:600;line-height:1.25;opacity:0;transform:translateY(4px);transition:opacity .2s,transform .2s;text-wrap:balance'
};
export class Plakietka {
  constructor(Z) {
    this.Z = Z; this.kto = null; this.mow = 0; this.v = new T.Vector3(); this.widac = false; this.pokaz = false; this.t = 0;
    const el = this.el = document.createElement('div'); el.className = 'zy-plakietka'; el.style.cssText = CSS.pl; el.setAttribute('aria-hidden', 'true');
    this.dy = document.createElement('div'); this.dy.style.cssText = CSS.dy; this.im = document.createElement('div'); this.im.style.cssText = CSS.im; el.append(this.dy, this.im); document.body.append(el);
  }
  wolno() { const Z = this.Z; return !Z.cichoB && (Z.opcje.wolno ? !!Z.opcje.wolno() : true); }
   
  wybierz() {
    const Z = this.Z, g = Z.gracz; let naj = null, dn = 1e9;
    for (const s of Z.akt) for (const a of s.A) {
      if (!a.imie || !a.pokaz || !a.wid || a.wyszedl || Z.ukryte.has(a.d.osoba) || abs(a.z - g.z) > 3) continue;
      const d = hypot(a.x + a.ox - g.x, a.y + a.oy - g.y); if (d > (a === this.kto ? DALEKO : BLISKO) || d >= dn) continue; dn = d; naj = a;
    }
    return naj;
  }
  powiedz(a, tekst) { this.dy.textContent = tekst; this.dy.style.opacity = '1'; this.dy.style.transform = 'none'; this.mow = TRWA[0] + (TRWA[1] - TRWA[0]) * (tekst.length / 45); a.kwOd = this.t; }
  cicho() { this.dy.style.opacity = '0'; this.dy.style.transform = 'translateY(4px)'; this.mow = 0; }
   
  nastepna(a) {
    const Z = this.Z, L = (Z.wnetrzeOn && a.kwestieW) || a.kwestie; if (!L?.length) return null; if (!a.kwUz) { a.kwUz = true; const p = Z.plan.powitania?.[Z.pora]; if (p) return p; }
    let i = a.kwI ?? -1, n = 0; do { i = Math.floor(Math.random() * L.length); } while (L.length > 1 && i === a.kwI && ++n < 6); a.kwI = i; return L[i];
  }
  klatka(dt, kam) {
    this.t += dt; const Z = this.Z;
    if (!this.wolno()) return this.schowaj();
    const a = this.wybierz();
    if (a !== this.kto) { this.kto = a; this.im.textContent = a?.imie || this.im.textContent; this.cicho(); if (a) { this.nast = this.t + POCZATEK + (a.kwOd && this.t - a.kwOd < 25 ? 8 : 0); } }
    if (!a) return this.schowaj();
    if (this.mow > 0 && (this.mow -= dt) <= 0) { this.cicho(); this.nast = this.t + MIEDZY[0] + (MIEDZY[1] - MIEDZY[0]) * Math.random(); }
    else if (!(this.mow > 0) && this.t >= this.nast && this.nast) { const k = this.nastepna(a); if (k) this.powiedz(a, k); else this.nast = 0; }
    const sie = !a.wyj && /^(siedzi|czyta|drzemie|gitara|piecze|opowiada|hustawka)$/.test(a.robi) ? (a.sieT ?? a.d.sie) || 0 : 0, h = (sie > 0 ? sie + 1.02 : 1.82) * (sie > 0 ? 1 : a.sk) + .22;
    this.v.set(a.x + a.ox - OX, a.z + a.dz + h, OY - (a.y + a.oy)).project(kam);
    if (this.v.z > 1 || this.v.z < -1) return this.schowaj();
    const W = innerWidth, H = innerHeight, x = round(max(115, min(W - 115, (this.v.x * .5 + .5) * W))), y = round(min(H - 150, max(140, (-this.v.y * .5 + .5) * H)));  
    this.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; if (!this.pokaz) { this.pokaz = true; this.el.style.opacity = '1'; }
  }
  schowaj() { if (this.pokaz) { this.pokaz = false; this.el.style.opacity = '0'; } if (this.mow > 0) this.cicho(); this.kto = null; }
  zniszcz() { this.el.remove(); }
}
