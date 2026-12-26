 
 
import * as T from '../lib/three.module.js';
import {OX, OY} from '../swiat/kit.js';
import * as S from '../swiat/styl.js';
import {M} from '../swiat/mapa.js';
import {Zbior, TAU, sin, cos, hypot, max, min} from '../swiat/miejsca/baza.js';
import {naSiatke} from '../swiat/miejsca/kuznia.js';
import {rzecz, maModel, LATA} from './rekwizyty.js';
const paw = z => { const N = '#2456a8', Z = '#2f8f6a'; z.rura([[-.12, 0, .42], [.05, 0, .5], [.17, 0, .62], [.2, 0, .82], [.24, 0, .92]], [.1, .13, .08, .045, .05], 8, {c: N}); z.rura([[.26, 0, .92], [.36, 0, .9]], [.022, .004], 5, {c: '#e8d8a8'}); for (const s of [-1, 1]) z.rura([[0, s * .05, .4], [.02, s * .05, 0]], .012, 4, {c: '#a58a70'}); z.profil([[-.1, .5], [-.1, .36], [-1.15, .02], [-1.3, .02], [-1.25, .1], [-.5, .5]], -.09, .09, {c: Z}); for (let i = 0; i < 5; i++) z.rura([[.23, (i - 2) * .008, .95], [.2, (i - 2) * .03, 1.06]], .006, 3, {c: '#3fb0c0'}); };
const MODELE = {
  worek_ziarna: z => { z.tocz(0, 0, 0, [[.2, 0], [.27, .12], [.26, .4], [.12, .58], [.17, .68]], 10, {c: '#d9b47a', t: 'plecionka'}); z.tocz(.5, .1, 0, [[.18, 0], [.23, .1], [.2, .34], [.1, .46], [.13, .54]], 10, {c: '#c9a468', t: 'plecionka'}); },
  stos_drewna: z => { for (const [y, h] of [[-.34, .13], [0, .13], [.34, .13], [-.17, .39], [.17, .39]]) z.rura([[-.5, y, h], [.5, y, h]], .13, 8, {c: '#8a6b4c', t: 'kora', kon: '#dcb67e'}); },
  koryto_pelne: z => { for (let i = 0; i < 6; i++) { const x = (i % 3) * .4 - .4, y = (i > 2 ? .4 : 0); z.tocz(x, y, 0, [[.12, 0], [.16, .3], [.165, .31]], 9, {c: i === 4 ? '#7a4a34' : '#94603f'}); z.tocz(x, y, .26, [[.15, 0], [0, .003]], 9, {c: '#6fb0c0'}); } },
  drogowskaz_kreda: z => { for (const L of [[[-.13, 0], [-.08, .12], [.08, .12], [.13, 0], [-.13, 0]], [[-.05, .04], [-.02, .1]], [[.03, .04], [.06, .1]]]) z.rura(L.map(([a, b]) => [.2, a, .62 + b]), .008, 3, {c: '#fffdf4'}); },
  paw_na_piecu: paw, paw_na_kuzni: paw};
const WYS = {paw_na_piecu: 4.4, paw_na_kuzni: 7.68};
export class Nagrody {
  constructor(gra, o) { Object.assign(this, {gra, ...o, L: new Map(), t: 0, vZar: 0}); this.g = new T.Group(); this.g.name = 'nagrody'; gra.scena.add(this.g); }
  get ziemia() { return this.gra.sw; }
  ustaw(L) { this.sprzataj(); for (const n of L || []) this.dodaj(n, true); }
  dodaj(n, cicho) {
    const g = this.gra, R = g.ruina, dz = g.dzwiek; if (n.co === 'ognisko_plonie') this.garnekWl = false; else if (n.co === 'lampka_pieca') R?.ustawPiec?.({lampka: 1, ogien: 0}); else if (n.co === 'piec_plonie') { R?.ustawPiec?.({lampka: 1, ogien: 1}); const p = R?.PIEC?.paszcza; if (p) dz?.zrodlo('piec', {co: 'ogien', x: p[0], y: p[1], zasieg: 6, g: .9}); this.garnekWl = false; }
    else if (n.co === 'bruk_gra') g.brukGra = true; else if (n.co === 'garnek_na_siodle') { this.garnekWl = true; this.vZar ||= .6; } else if (n.co === 'latarnie') this.latarnie(true); else if (n.co === 'ciepla_sauna') this.sauna = true;
    const f = MODELE[n.co]; if (!f || this.gra.op?.sopo && n.co.startsWith('paw') || this.L.has(n.co) || n.x == null) return; if (n.co.startsWith('paw')) for (const k of this.L.keys()) if (k.startsWith('paw')) { this.L.get(k).removeFromParent(); this.L.delete(k); }  
    const m = naSiatke(f); let {x, y} = n, z = this.ziemia.grunt(x, y); if (n.co === 'drogowskaz_kreda') { m.rotation.y = .17; } else if (WYS[n.co]) { z = WYS[n.co];   if (n.co === 'paw_na_piecu' && R?.PIEC) { const k = R.PIEC.kat * Math.PI / 180; x = R.PIEC.p[0] + cos(k) * 1.8 + sin(k) * .28; y = R.PIEC.p[1] + sin(k) * 1.8 - cos(k) * .28; z = R.PIEC.paszcza[2] + 1.82; } m.rotation.y = 2.2; } else { const w = g.sw.odSciany(x, y); if (w.d < .8) for (let i = 0; i < 24; i++) { const a = i * 2.4, d = .5 + i * .12; if (g.sw.odSciany(x + cos(a) * d, y + sin(a) * d).d > .8) { x += cos(a) * d; y += sin(a) * d; break; } } z = this.ziemia.grunt(x, y); }
    m.position.set(x - OX, z, OY - y); m.name = 'nagroda_' + n.co; this.g.add(m); this.L.set(n.co, m); g.nowyCien?.(); if (!cicho) g.cz?.iskry(x, y, z + .6, 14, ['#ffd27a', '#fff6e2'], 1);
  }
  punkty(n, r, kolor) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); const m = new T.Points(g, new T.ShaderMaterial({transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: {t: {value: 0}, r: {value: r}, h: {value: 400}, k: {value: new T.Color(kolor)}}, vertexShader: 'uniform float r,h,t; varying float f; void main(){ vec4 q=modelViewMatrix*vec4(position,1.); f=.6+.4*sin(t*2.4+position.x*3.); gl_Position=projectionMatrix*q; gl_PointSize=clamp(r*h*projectionMatrix[1][1]/max(.5,-q.z),1.,120.)*(-q.z<60.?1.:0.); }', fragmentShader: 'uniform vec3 k; varying float f; void main(){ vec2 u=abs(gl_PointCoord*2.-1.); float g=pow(max(0.,1.12-sqrt(u.x)-sqrt(u.y)),1.5)+.4*pow(max(0.,1.-length(u)),2.); if(g<.01) discard; gl_FragColor=vec4(k,g*f); }'})); m.userData.styl = false; m.frustumCulled = false; m.renderOrder = 14; this.g.add(m); return m; }
   
  skarby(L) { this.SK ||= new Map(); for (const q of L || []) { if (q.x == null) continue; const s = this.SK.get(q.id); if (q.widac && !s) this.SK.set(q.id, {...q, m: null}); else if (!q.widac && s && !s.wzl) { if (s.m?.visible) s.wzl = .001; else { s.m?.removeFromParent(); this.SK.delete(q.id); } } } const W = [...this.SK.values()].filter(q => !q.wzl); this.sk ||= this.punkty(24, .3, '#ffd982'); const p = this.sk.geometry.attributes.position; W.slice(0, 24).forEach((q, i) => p.setXYZ(i, q.x - OX, this.ziemia.grunt(q.x, q.y) + (LATA[q.model] ? .95 : 1.15), OY - q.y)); p.needsUpdate = true; this.sk.geometry.setDrawRange(0, min(24, W.length)); this.sk.visible = W.length > 0; }
  ruchSkarbow(dt, film) {
    const g = this.gra, a = g.J.a; for (const q of this.SK?.values() || []) {
      const d = hypot(q.x - a.x, q.y - a.y), dk = hypot(q.x - OX - g.kam.position.x, OY - q.y - g.kam.position.z); if (!q.m && dk < 45 && q.model !== 'drogowskaz' && maModel(q.model)) { q.m = rzecz(q.model); q.h = this.ziemia.grunt(q.x, q.y); q.m.scale.setScalar(LATA[q.model] || 1); this.g.add(q.m); } const m = q.m; if (!m) continue;
      if (q.wzl) { q.wzl += dt / 1.7; const u = min(1, q.wzl), e = u * u * (3 - 2 * u), z = a.z + (g.J.tryb === 'pieszo' ? 2.1 : 3); m.visible = true; m.position.set(q.x + (a.x - q.x) * min(1, e * 1.4) - OX, q.h + .3 + (z - q.h) * e, OY - q.y - (a.y - q.y) * min(1, e * 1.4)); m.rotation.y += dt * 5; m.scale.setScalar((LATA[q.model] || .55) * (u > .85 ? (1 - u) / .15 : 1)); if (!q.byl) { q.byl = 1; g.cz?.iskry(q.x, q.y, q.h + .7, 18, ['#ffd27a', '#fff6e2'], 1.1); } if (u >= 1) { m.removeFromParent(); m.geometry.dispose(); this.SK.delete(q.id); } continue; }
      m.visible = dk < 48 && !film; if (LATA[q.model]) { m.position.set(q.x - OX, q.h + .18 + sin(this.t * 2 + q.x) * .06, OY - q.y); m.rotation.y = this.t * .9; } else { m.position.set(q.x - OX, q.h, OY - q.y); m.rotation.y = 1.2; }
    }
  }
  latarnie(b) { if (this.gra.op?.sopo) b = false; if (!b) { if (this.lat) this.lat.visible = false; return; } const W = M.obiekty.filter(o => o.typ === 'latarnia_kamienna').slice(0, 12); this.lat ||= this.punkty(12, 1.1, '#ff9a45'); const p = this.lat.geometry.attributes.position; W.forEach((o, i) => p.setXYZ(i, o.x - OX, this.ziemia.grunt(o.x, o.y) + 1.05, OY - o.y)); p.needsUpdate = true; this.lat.geometry.setDrawRange(0, W.length); this.lat.visible = true; }
  zar(v) { this.vZar = v; }
  klatka(dt, film) {
    const g = this.gra, k = g.kam.position; this.t += dt; this.ruchSkarbow(dt, film); for (const m of this.L.values()) m.visible = hypot(m.position.x - k.x, m.position.z - k.z) < (m.name.includes('paw') ? 90 : 55); for (const p of [this.sk, this.lat]) if (p) { p.material.uniforms.t.value = this.t; p.material.uniforms.h.value = innerHeight * g.r.getPixelRatio() / 2; }
    const w = this.garnekWl && !film && !g.dom.wl && !g.op?.sopo; if (w && !this.gar) { this.gar = this.garnek('#ee6a2c'); this.gar.scale.setScalar(.62); this.g.add(this.gar); this.bl = this.punkty(1, .9, '#ff8a35'); } if (this.gar) { this.gar.visible = this.bl.visible = !!w; if (w) { const kto = g.J.tryb === 'motor' || g.J.tryb === 'pieszo' && g.J.obok.kto === 'motor' ? 'motor' : 'kon', m = g.G[kto], q = m.grupa.quaternion; m.kotwice.siodlo.getWorldPosition(this.gar.position); this.gar.position.add(this._v.set(-.62, -.02, 0).applyQuaternion(q)); this.gar.quaternion.copy(q); const p = this.bl.geometry.attributes.position; p.setXYZ(0, this.gar.position.x, this.gar.position.y + .3, this.gar.position.z); p.needsUpdate = true; this.bl.material.uniforms.r.value = .35 + this.vZar * 1.1; } }
  }
  _v = new T.Vector3();
  sprzataj() { for (const m of this.L.values()) { m.removeFromParent(); m.geometry.dispose(); } this.L.clear(); this.latarnie(false); if (this.sk) this.sk.visible = false; for (const q of this.SK?.values() || []) if (q.m) { q.m.removeFromParent(); q.m.geometry.dispose(); } this.SK = null; this.garnekWl = false; if (this.gar) this.gar.visible = this.bl.visible = false; this.gra.brukGra = false; this.gra.ruina?.ustawPiec?.({lampka: 0, ogien: 0}); this.gra.dzwiek?.zrodlo('piec', null); }
}
