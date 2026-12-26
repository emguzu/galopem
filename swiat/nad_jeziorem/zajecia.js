 
 
 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {xy10, D, PAWILON} from '../budynki/pawilon_grunt.js';
import {dnoWykopu} from '../budynki/poludnie_grunt.js';
const {hypot, sin, cos, PI, min, max, abs, exp, atan2, random} = Math, RAD = PI / 180, kl = (v, a, b) => max(a, min(b, v));
const uklad = (x, y, kat) => { const c = cos(kat * RAD), s = sin(kat * RAD); return {pl: (u, v) => [x + u * c - v * s, y + u * s + v * c], kat}; };
const MAG = uklad(175.65, 124.3, -45.95), SIL = uklad(197.42, 247.06, 44), SAU = uklad(254, 54, 195), POM = uklad(216, 81.2, -35.3);
export const MIEJSCA = {
  hamak: {p: POM.pl(36.05, 3.3), kat: -35.3, r: 1.7}, skrzynia: {p: POM.pl(37.2, 2.1), r: 1.55}, dzwonek: {p: POM.pl(38.3, 2.55), r: 1.5},
  kloda: {u0: 14.6, u1: 4.2, v: 7.6}, pompa: {p: SIL.pl(54.2, 6.6), kat: 44, r: 2.1}, sauna: {p: SAU.pl(2.9, 0), r: 2.0},
};
const mat = (c, o = {}) => new T.MeshLambertMaterial({color: c, ...o}), siatka = (g, m) => { const q = new T.Mesh(g, m); q.castShadow = q.receiveShadow = false; q.userData.styl = false; return q; };
const grupaWPlanie = (nazwa, x, y, z, katPlan) => { const g = new T.Group(); g.name = nazwa; g.position.set(x - OX, z, OY - y); g.rotation.y = katPlan * RAD; return g; };
const GL = t => t * t * (3 - 2 * t);

export async function stworz(gra, o = {}) {
  const Z = new Zajecia(gra, o); return Z;
}
class Zajecia {
  constructor(gra, o) {
    Object.assign(this, {gra, graj: () => 0, hud: null, cz: null, ...o, g: null, t: 0, kamyki: 0, rzut: null, hamak: {k: 0, w: 0, t: 0}, dzwon: {k: 0, w: 0}, pompa: {n: 0, t: 0, pomp: 0}, kloda: {u: MIEJSCA.kloda.u0, obrot: 0, cel: MIEJSCA.kloda.u0, n: 0, hop: 0}, sauna: {t: 0}, stos: 0});
  }
  get a() { return this.gra.J.pieszy; }
  get wolno() { const g = this.gra; return g.stan === 'jazda' && !g.Z && !g.dom?.wl && !g.op?.zajeta && !g.zero?.zajeta && !g.zajeta && !g.J.przej && g.J.tryb === 'pieszo' && !g.ogrod?.siad && !g.ogrod?.lot; }
  mow(t, s = 3) { this.hud?.podpowiedz?.(t, s); }
  dzwiek(n, sila = .5, x, y) { const a = this.a; this.graj(n, {x: x ?? a.x, y: y ?? a.y, sila}); }
  odl(p) { const a = this.a; return hypot(a.x - p[0], a.y - p[1]); }
   
  pod() { const a = this.a; return PAWILON.sufit(a.x, a.y, a.z) < 1e8; }
  wodaPrzed() { const a = this.a, sw = this.gra.sw; if (sw.woda(a.x, a.y) > -90) return null; for (const d of [2, 3.5, 5.5, 8]) { const x = a.x + cos(a.kat) * d, y = a.y + sin(a.kat) * d, w = sw.woda(x, y); if (w > -90 && w > sw.grunt(x, y, a.z + .3) + .12) return {x, y, z: w, d}; } return null; }
   
  akcje(tr) {
    if (tr !== 'pieszo' || !this.wolno || !this.g) return []; const M = MIEJSCA, a = this.a, L = [];
    if (this.rzut) return [['zaj_nic', 'Plum!', '']];
    if (this.pod() && this.odl(M.skrzynia.p) < M.skrzynia.r) L.push(['zaj_kamyki', this.kamyki ? 'Weź jeszcze' : 'Weź kamyki', 'Enter', true]);
    if (this.pod() && this.odl(M.hamak.p) < M.hamak.r) L.push(['zaj_hamak', 'Pobujaj hamak', 'Enter', !L.length]);
    if (a.z > D - .6 && this.odl(M.dzwonek.p) < M.dzwonek.r) L.push(['zaj_dzwon', 'Zadzwoń', 'Enter', true]);
    if (this.odl(this.klodaXY()) < 2.3) L.push(['zaj_kloda', this.kloda.hop > 0 ? 'Hop!' : 'Przetocz kłodę', 'Enter', true]);
    if (this.odl(M.pompa.p) < M.pompa.r) L.push(['zaj_pompa', this.pompa.pomp > 0 ? 'Pompuj dalej' : 'Napompuj koło', 'Enter', true]);
    if (this.odl(M.sauna.p) < M.sauna.r) L.push(['zaj_sauna', 'Polej kamienie', 'Enter', true]);
    if (this.kamyki > 0 && !this.pod() && this.wodaPrzed()) L.push(['zaj_kaczka', 'Puść kaczkę', 'Enter', true]);
    return L;
  }
  akcja(id, ok = false) {
    if (ok) id = this.akcje(this.gra.J.tryb)[0]?.[0]; if (!id?.startsWith?.('zaj_')) return false; const a = this.a;
    if (id === 'zaj_nic') return true;
    if (id === 'zaj_kamyki') { this.kamyki = 6; a.kat = atan2(MIEJSCA.skrzynia.p[1] - a.y, MIEJSCA.skrzynia.p[0] - a.x); this.dzwiek('uderzenie', .2); this.mow('Sześć płaskich kamyków! Teraz nad wodę puszczać kaczki.', 4); }
    else if (id === 'zaj_hamak') { this.hamak.w = min(1, this.hamak.w + .8); this.hamak.t = 5; this.dzwiek('skrzyp', .5); this.mow(['Buja, buja… aaa!', 'Hamak buja jak łódka.', 'Jeszcze troszeczkę.'][this.hamak.n = ((this.hamak.n ?? -1) + 1) % 3], 3); }
    else if (id === 'zaj_dzwon') { this.dzwon.w = min(1.2, this.dzwon.w + .9); this.dzwiek('brzek', .9, ...MIEJSCA.dzwonek.p); this.mow(['Dzyń, dzyń! Kto głodny?', 'Dzwonek słychać aż nad jeziorem.'][this.dzwon.n = ((this.dzwon.n ?? -1) + 1) % 2], 3); }
    else if (id === 'zaj_kloda') this.toczKlode();
    else if (id === 'zaj_pompa') this.pompuj();
    else if (id === 'zaj_sauna') { this.sauna.t = 3.2; this.dzwiek('chlup', .5); setTimeout(() => this.dzwiek('swist', .6), 220); this.mow('Sssyk! Gorąca para.', 3); }
    else if (id === 'zaj_kaczka') this.rzucaj();
    else return false; return true;
  }
   
  klodaXY() { return MAG.pl(this.kloda.u, MIEJSCA.kloda.v); }
  toczKlode() {
    const K = this.kloda, a = this.a; if (K.hop > 0) return; K.cel = max(MIEJSCA.kloda.u1, K.cel - 2.1); this.dzwiek('uderzenie', .45, ...this.klodaXY()); a.kat = atan2(this.klodaXY()[1] - a.y, this.klodaXY()[0] - a.x);
    if (K.cel <= MIEJSCA.kloda.u1 + .01) { K.hop = 2.2; this.stos++; this.mow(this.stos % 3 ? 'Na miejscu! Kłoda trafiła na stos.' : 'Stos urósł! Na zimę wystarczy.', 3.5); setTimeout(() => this.dzwiek('uderzenie', .8, ...this.klodaXY()), 250); } else this.mow(['Toczy się!', 'Jeszcze kawałek.', 'Prawie przy stosie.'][K.n++ % 3], 2);
  }
   
  pompuj() { const P = this.pompa; P.t = .45; P.n = min(6, P.n + 1); P.pomp = 9; this.dzwiek('pompa', .6, ...MIEJSCA.pompa.p); if (P.n >= 6) { this.mow('Pssst! Twarde jak skała.', 3); P.n = 6; } else this.mow(P.n < 3 ? 'Pompuj, pompuj!' : 'Już prawie okrągłe.', 2); }
   
  rzucaj() {
    const a = this.a, w = this.wodaPrzed(); if (!w || !this.kamyki) return; this.kamyki--; const skoki = 1 + (random() * 5 | 0), d = w.d + 4 + skoki * 2.2;
    this.rzut = {t: 0, T: .4 + skoki * .22, x0: a.x + cos(a.kat) * .5, y0: a.y + sin(a.kat) * .5, z0: a.z + 1.1, k: a.kat, w: w.z, skoki, d, nast: 1, mow: false}; this.dzwiek('swist', .3);
  }
   
  zbuduj() {
    const gr = this.gra, sw = gr.sw, g = this.g = new T.Group(); g.name = 'zajecia'; const Mi = MIEJSCA; this.zbudowane = true;
    {  
      const p = Mi.hamak.p, z = dnoWykopu(3.3), h = grupaWPlanie('hamak', p[0], p[1], z, Mi.hamak.kat), P = new T.Group(); P.position.y = 1.62; h.add(P);
      const N = 18, L = 3.2, V = [], I = []; for (let i = 0; i <= N; i++) { const t = i / N * 2 - 1, x = t * L * .43, y = -.62 * (1 - t * t), w = .5 * (1 - .25 * (1 - t * t)); V.push(x, y, -w, x, y, w); if (i < N) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
      const gp = new T.BufferGeometry(); gp.setAttribute('position', new T.Float32BufferAttribute(V, 3)); gp.setIndex(I); gp.computeVertexNormals(); P.add(siatka(gp, mat('#a9654a', {side: T.DoubleSide})));
      for (const s of [-1, 1]) for (const q of [-.4, .4]) P.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(s * L / 2, 0, 0), new T.Vector3(s * L * .43, 0, q)]), new T.LineBasicMaterial({color: '#e8dcc0'})));
      this.hm = P; g.add(h);
    }
    {  
      const p = Mi.skrzynia.p, z = dnoWykopu(2.1) + .45, h = grupaWPlanie('kamyki', p[0], p[1], z, -35.3); for (let i = 0; i < 5; i++) { const k = siatka(new T.CylinderGeometry(.09, .1, .025, 9), mat(['#9a958b', '#a8a196', '#8c8a84'][i % 3])); k.position.set(-.3 + i * .15, i * .003, (i % 2 - .5) * .12); k.rotation.y = i; h.add(k); } this.kamykiM = h; g.add(h);
    }
    {  
      const p = Mi.dzwonek.p, z = D + 2.3, h = grupaWPlanie('dzwonek', p[0], p[1], z, -35.3), B = new T.Group(); h.add(B); const pr = [[0, -.02], [.12, -.02], [.1, -.14], [.06, -.24], [.03, -.3], [.0, -.32]].map(([r, y]) => new T.Vector2(r, y)); const dz = siatka(new T.LatheGeometry([[0, -.30], [.14, -.30], [.11, -.17], [.07, -.08], [.03, -.02], [0, -.02]].map(([r, y]) => new T.Vector2(r, y)), 12), mat('#c9a14a', {side: T.DoubleSide})); B.add(dz); const w = siatka(new T.SphereGeometry(.03, 6, 5), mat('#4a3a20')); w.position.y = -.31; B.add(w); const s = siatka(new T.CylinderGeometry(.008, .008, .08, 4), mat('#3a3028')); s.position.y = .02; B.add(s); this.dzM = B; g.add(h);
    }
    {  
      const [x, y] = MAG.pl(Mi.kloda.u0, Mi.kloda.v), h = grupaWPlanie('kloda', x, y, sw.grunt(x, y) + .02, MAG.kat), K = new T.Group(), c = siatka(new T.CylinderGeometry(.24, .24, 1.5, 12), mat('#8a6a44')); c.rotation.x = PI / 2; K.add(c); for (const s of [-1, 1]) { const e = siatka(new T.CircleGeometry(.22, 12), mat('#d3b27c')); e.position.z = s * .751; e.rotation.y = s < 0 ? PI : 0; K.add(e); } for (let i = 0; i < 3; i++) { const r = siatka(new T.TorusGeometry(.07 + i * .06, .006, 4, 14), mat('#8a6a44')); r.position.z = .752; K.add(r); } K.position.y = .24; h.add(K); this.kl = h; this.klK = K; g.add(h);
      const st = grupaWPlanie('znacznik', ...MAG.pl(Mi.kloda.u1 - .3, Mi.kloda.v), sw.grunt(...MAG.pl(Mi.kloda.u1, Mi.kloda.v)) + .02, MAG.kat), z = siatka(new T.PlaneGeometry(1.1, 2), mat('#d9b44a', {transparent: true, opacity: .45})); z.rotation.x = -PI / 2; st.add(z); g.add(st);
    }
    {  
      const [x, y] = Mi.pompa.p, z0 = sw.grunt(x, y), h = grupaWPlanie('pompka', x, y, z0, Mi.pompa.kat), O = new T.Group(); O.position.set(.0, .56, 0); const opona = siatka(new T.TorusGeometry(.4, .17, 12, 24), mat('#2b2b2e')); O.add(opona); const felga = siatka(new T.CylinderGeometry(.24, .24, .12, 16), mat('#a8452e')); felga.rotation.x = PI / 2; O.add(felga); O.rotation.y = .2; h.add(O); this.op = O;
      const pp = new T.Group(); pp.position.set(.95, 0, .3); const kor = siatka(new T.CylinderGeometry(.05, .05, .6, 8), mat('#6a6e72')); kor.position.y = .3; pp.add(kor); const tl = new T.Group(); tl.position.y = .62; const tr = siatka(new T.CylinderGeometry(.015, .015, .46, 6), mat('#b9bdbf')); tr.position.y = .23; tl.add(tr); const ra = siatka(new T.BoxGeometry(.3, .03, .04), mat('#c0392b')); ra.position.y = .46; tl.add(ra); pp.add(tl); const w = siatka(new T.TorusGeometry(.4, .012, 4, 18, PI), mat('#1d1d1f')); w.position.set(-.45, .05, 0); w.rotation.set(0, 0, 0); pp.add(w); h.add(pp); this.pt = tl; this.pk = pp; g.add(h);
    }
    {  
    }
    this.gra.scena.add(g); g.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = false; } });
  }
   
  klatka(dt) {
    const gr = this.gra, J = gr.J; if (gr.dom?.wl || gr.stan === 'pauza') return; const a = J.a, bl = MIEJSCA;
    const blisko = [bl.hamak.p, bl.dzwonek.p, bl.pompa.p, bl.sauna.p, MAG.pl(9, 7)].some(p => hypot(a.x - p[0], a.y - p[1]) < 40);
    if (!this.g) { if (!blisko || !gr.calosc) return; this.zbuduj(); } this.g.visible = blisko; if (!blisko) return; this.t += dt; const t = this.t;
    { const H = this.hamak; H.t = max(0, H.t - dt); H.w *= exp(-dt * .45); H.k = H.w * sin(t * 3.2) * .5; this.hm.rotation.x = H.k; }  
    { const B = this.dzwon; B.w *= exp(-dt * .9); this.dzM.rotation.z = B.w * sin(t * 9) * .55; this.dzM.rotation.x = B.w * sin(t * 7.3) * .2; }
    { const K = this.kloda; if (K.hop > 0) { K.hop -= dt; this.kl.visible = K.hop > 1.2 || ((K.hop * 8) | 0) % 2 === 0; if (K.hop <= 0) { K.u = K.cel = MIEJSCA.kloda.u0; this.klK.rotation.z = 0; this.kl.visible = true; } } else { const d = kl(K.cel - K.u, -3 * dt, 3 * dt); K.u += d; this.klK.rotation.z -= d / .24; }
      const [x, y] = MAG.pl(K.u, MIEJSCA.kloda.v); this.kl.position.set(x - OX, this.gra.sw.grunt(x, y) + .02, OY - y); }
    { const P = this.pompa; P.t = max(0, P.t - dt); P.pomp = max(0, P.pomp - dt); if (P.pomp === 0 && P.n > 0) P.n = max(0, P.n - dt * .5); const f = min(1, P.n / 6); this.op.scale.set(1, .7 + .3 * f, 1); this.op.position.y = .4 + .17 * (.7 + .3 * f); this.pt.position.y = .62 - .24 * (P.t > 0 ? sin(P.t / .45 * PI) : 0); }
    { const S = this.sauna; if (S.t > 0) { S.t -= dt; if (((S.t * 12) | 0) % 2 === 0 && this.cz) { const [x, y] = SAU.pl(2.05, .4), z0 = gr.sw.grunt(x, y); this.cz.pyl(x, y, z0 + 2.8, 2, .6, '#ffffff', 0, 0); this.cz.pyl(...SAU.pl(2.2, -.6), z0 + 1.3, 1, .45, '#f5f5f5', 0, 0); } } }
    if (this.rzut) this.lot(dt);
    if (this.kamykiM) this.kamykiM.visible = true;
  }
  lot(dt) {
    const R = this.rzut, gr = this.gra; R.t += dt; const q = kl(R.t / R.T, 0, 1), nr = R.skoki, F = [0, ...Array.from({length: nr}, (_, i) => 1 - (1 - (i + 1) / (nr + 1)) ** 1.7), 1], x = R.x0 + cos(R.k) * R.d * q, y = R.y0 + sin(R.k) * R.d * q;
    while (R.nast <= nr && q >= F[R.nast]) { const px = R.x0 + cos(R.k) * R.d * F[R.nast], py = R.y0 + sin(R.k) * R.d * F[R.nast]; this.graj('chlup', {x: px, y: py, sila: max(.25, .8 - R.nast * .12)}); this.cz?.bryzg?.(px, py, R.w, .25 + .25 / R.nast, R.k, 0); R.nast++; }
    if (q >= 1) { this.graj('chlup', {x, y, sila: .55}); this.cz?.bryzg?.(x, y, R.w, .5, R.k, 0); this.mow(['Plum!', 'Jeden skok.', 'Dwa skoki!', 'Trzy skoki! Brawo.', 'Cztery skoki! Mistrz kaczek.', 'Pięć skoków! Rekord jeziora.'][min(5, nr)], 3.5); this.rzut = null; this.kamien?.removeFromParent(); this.kamien = null; return; }
    if (!this.kamien) { this.kamien = siatka(new T.CylinderGeometry(.07, .08, .025, 9), mat('#9a958b')); gr.scena.add(this.kamien); }
    let k = 0; while (k < F.length - 2 && q >= F[k + 1]) k++; const t = (q - F[k]) / (F[k + 1] - F[k]), w = R.w + .08, z = k === 0 ? R.z0 + (w - R.z0) * t * t + .3 * sin(t * PI) : k < nr ? w + .5 / (k + 1) * sin(t * PI) : w + .3 / (k + 1) * sin(t * PI) - .18 * t * t;
    this.kamien.position.set(x - OX, z, OY - y); this.kamien.rotation.set(0, R.t * 22, .35 * sin(R.t * 9));
  }
}
