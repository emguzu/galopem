 
import {OX, OY} from '../swiat/kit.js';
import {Vector3} from '../lib/three.module.js';
const {hypot} = Math;
export const jestWigilia = (d = new Date(), q = new URLSearchParams(location.search)) => q.has('wigilia') ? q.get('wigilia') !== '0' : d.getMonth() === 11 && d.getDate() === 24;
const MOWI = {
  kon: ['Wesołych! Marchewka też może być z opłatkiem.', 'Cały rok czekam, żeby powiedzieć: to był mój pomysł.', 'Dziś ja opowiadam. Ty rżyj.'],
  owca: ['Liczyłam ludzi. Zasnęłam przy trzecim.', 'Ten sweter jest mój. Ale noś, noś.', 'Beee… przepraszam. Z przyzwyczajenia.'],
  kura: ['Jajko na miękko? Bardzo śmieszne.', 'Grzęda numer dwa zaprasza na barszcz.', 'Ko, ko… kolęda!'], ges: ['Syczę tylko dla porządku. Wesołych Świąt.', 'My dziś nie gęgamy. My śpiewamy.'], paw: ['Choinka? Phi. Proszę spojrzeć na mnie.', 'Bombki to ja mam na stałe.'], pawica: ['On tak cały rok. Wesołych Świąt.', 'Ogon ładny, ale kto zmywa?']};
export class Wigilia {
  constructor(gra, graj) { Object.assign(this, {gra, graj, t: 0, cisza: 0, w: new Vector3(), byly: new Map(), nr: {}}); this.e = document.createElement('div'); this.e.className = 'wigilia'; this.e.setAttribute('aria-live', 'polite'); document.body.append(this.e); }
  blisko(x, y) {
    const g = this.gra, L = []; if (g.J.tryb === 'kon') L.push({id: 'kon', rod: 'kon', x, y, d: 2.9, h: 2.75}); else if (g.J.tryb === 'pieszo' && g.J.obok.kto === 'kon') L.push({id: 'kon', rod: 'kon', x: g.J.obok.x, y: g.J.obok.y, d: hypot(g.J.obok.x - x, g.J.obok.y - y), h: 2.6});
    for (const [i, s] of (g.wolneStada || []).entries()) for (const o of s.o) { const d = hypot(o.x - x, o.y - y); if (d < 4.5) L.push({id: 'owca' + i, rod: 'owca', x: o.x, y: o.y, d, h: 1.45}); }
    for (const k of g.stajnia?.konie || []) { const w = k.kon.grupa.getWorldPosition(this.w), p = {x: w.x + OX, y: OY - w.z}; L.push({id: 'st' + k.i, rod: 'kon', ...p, d: hypot(p.x - x, p.y - y), h: 2.4}); }
    const P = !g.kurnik || hypot(x - 173, y - 132) > 30 ? null : g.kurnik.stanPtakow?.()?.ptaki; for (const [i, p] of (P || []).entries()) { const rod = /pawica/.test(p.rod) ? 'pawica' : /paw/.test(p.rod) ? 'paw' : /ges/.test(p.rod) ? 'ges' : 'kura'; L.push({id: 'pt' + i, rod, x: p.x, y: p.y, z: p.z, d: hypot(p.x - x, p.y - y), h: rod === 'paw' ? 1.3 : .8}); }
    return L.filter(q => q.d < 4.5 && !(this.byly.get(q.id) > this.t)).sort((a, b) => (a.d + (a.id === 'kon' ? 0 : -3)) - (b.d + (b.id === 'kon' ? 0 : -3)))[0];  
  }
  klatka(dt, wPop) {
    const g = this.gra, a = g.J.a; this.t += dt; if (this.m) { const m = this.m; m.t -= dt; const q = m.id === 'kon' && g.J.tryb === 'kon' ? a : m, p = wPop(q.x, q.y, (m.z ?? g.sw.grunt(m.x, m.y)) + m.h); if (m.t < 0 || g.op?.F?.dymki.gora.childElementCount || !g.hud.podp.classList.contains('nie') || g.zajeta || g.Z || g.dom.wl || !p) { this.m = null; this.e.classList.remove('jest'); this.cisza = 3.5; } else { const w = this.e.offsetWidth / 2 + 8, x = Math.max(w, Math.min(innerWidth - w, p[0])), y = Math.max(this.e.offsetHeight + 74, Math.min(innerHeight * .5, p[1])); this.e.style.transform = `translate(${x.toFixed(0)}px,${y.toFixed(0)}px) translate(-50%,-100%)`; } return; }
    this.cisza -= dt; this.stoi = a.v < .35 && g.stan === 'jazda' && !g.Z && !g.zajeta && !g.dom.wl && !g.hud.ek ? (this.stoi || 0) + dt : 0; if (this.stoi < 1.1 || this.cisza > 0 || g.zero?.nad && g.zero.stan < 2 || g.op?.F?.dymki.gora.childElementCount || !g.hud.podp.classList.contains('nie')) return; const q = this.blisko(a.x, a.y); if (!q) return;
    const L = MOWI[q.rod], n = this.nr[q.rod] = (this.nr[q.rod] ?? -1) + 1; this.byly.set(q.id, this.t + 90); if (q.rod === 'owca') for (let i = 0; i < 9; i++) if (q.id !== 'owca' + i && this.byly.get('owca' + i) === undefined) this.byly.set('owca' + i, 0); this.e.textContent = L[n % L.length]; this.e.classList.add('jest'); this.m = {...q, t: 4.6}; this.graj({kon: 'parsk', owca: 'owca', ges: 'ges'}[q.rod] || 'klik', {sila: .35});
  }
}
