 
 
 
import * as T from '../lib/three.module.js';
import {OX, OY} from '../swiat/kit.js';
const {sin, cos, abs, min, max, exp, PI, sign, hypot, floor} = Math, V = (x, y, z) => new T.Vector3(x, y, z), OS = V(0, 1, 0), E = 1.2;
const plat = rys => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'); if (g) rys(g); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
const okr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };  

const MT = new T.MeshBasicMaterial({forceSinglePass: true, vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -5});  
export class JazdaUI {
  constructor(gra, o) {
    Object.assign(this, {gra, ...o, sw: gra.sw, t: 0, v0: 7, vZn: new Map(), swieci: new Map(), stop: 0, wolno: 0, ostWolno: -99, z: {}, lekcja: 0, lekcjaT: 0, lekcji: 0, lisc: 0, reka: null}); this.umie = gra.zap.nauka.umie ||= {}; const sc = gra.scena;
    const tx = plat(g => { g.fillStyle = '#fff'; g.strokeStyle = '#3a2748'; g.lineWidth = 9; g.lineJoin = 'round'; const k = f => { f(); g.stroke(); g.fill(); }; k(() => okr(g, 30, 8, 68, 34, 12)); k(() => okr(g, 30, 86, 68, 34, 12)); k(() => { g.beginPath(); g.moveTo(144, 8); g.lineTo(176, 8); g.lineTo(240, 64); g.lineTo(176, 120); g.lineTo(144, 120); g.lineTo(196, 64); g.closePath(); }); });  
    const siatka = u0 => { const g = new T.PlaneGeometry(1, 1); g.rotateX(-PI / 2); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * .5 + u0); const m = new T.InstancedMesh(g, this.mat ||= new T.MeshBasicMaterial({map: tx, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -6}), 12); m.name = 'znaki_rytmu'; m.count = 0; m.renderOrder = 3; m.frustumCulled = false; m.userData.styl = false; m.setColorAt(0, new T.Color()); sc.add(m); return m; };
    this.kroki = siatka(0); this.hopy = siatka(.5);
    const cm = plat(g => { const rys = () => { okr(g, 24, 48, 208, 32, 14); g.fill(); for (const x of [54, 202]) { g.beginPath(); g.ellipse(x, 64, 38, 27, 0, 0, 7); g.fill(); } g.beginPath(); g.ellipse(122, 64, 38, 44, 0, 0, 7); g.fill(); }; g.shadowColor = '#444'; g.shadowBlur = 9; g.fillStyle = '#444'; for (let i = 0; i < 4; i++) rys(); g.shadowBlur = 0; g.fillStyle = '#fff'; rys(); });
    this.cien = new T.Mesh(new T.PlaneGeometry(4, 2.3), new T.MeshBasicMaterial({map: cm, transparent: true, opacity: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -8})); this.cien.geometry.rotateX(-PI / 2); this.kreska = new T.Mesh(new T.BoxGeometry(2.7, .07, .12), new T.MeshBasicMaterial({color: '#fffaf0', transparent: true, opacity: .9}));
    for (const m of [this.cien, this.kreska]) { m.visible = false; m.frustumCulled = false; m.renderOrder = 4; m.userData.styl = false; m.name = 'cien_ladowania'; sc.add(m); }
  }
  static wzor() { return new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(9, 3)).setAttribute('color', new T.Float32BufferAttribute(12, 4)), MT); }
   
  namaluj(Z) {
    this.tor?.removeFromParent(); this.tor?.geometry.dispose(); this.tor = null; const H = Z?.kto === 'motor' && Z.trasa?.hopki?.filter(h => h.typ !== 'mulda') || []; if (!H.length) return; const Pp = [], C = [], I = [], pas = (a, b, w, k, n) => { const m = 6, p0 = Pp.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const s = a + (b - a) * i / n, q = Z.sp.w((s + Z.sp.dl) % Z.sp.dl), e = (j / m - .5) * 2 * w, x = q.x - sin(q.kat) * e, y = q.y + cos(q.kat) * e; Pp.push(x - OX, this.sw.grunt(x, y) + .06, OY - y); C.push(1, .97, .9, k * (j && j < m ? 1 : .15) * (n > 2 && (i === 0 || i === n) ? .2 : 1)); if (i && j) { const u = p0 + i * (m + 1) + j; I.push(u, u - 1, u - m - 1, u - 1, u - m - 2, u - m - 1); } } };
    for (const h of H) { const w = Z.trasa.szer / 2 - .25; pas(h.kraw - .22, h.kraw + .2, w, .95, 2); pas(h.kraw + h.stol, h.kraw + h.stol + h.zjazd * .8, w * .85, .3, 7); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(Pp, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 4)); g.setIndex(I); const m = this.tor = new T.Mesh(g, MT); m.name = 'krawedzie_hopek'; m.renderOrder = 2; m.userData.styl = false; this.gra.scena.add(m);
  }
  zacznij(Z = null) { this.namaluj(Z); this.z = {}; this.vZn.clear(); this.swieci.clear(); this.lekcja = this.lekcjaT = this.lekcji = 0; this.stop = this.wolno = 0; this.hud.dlon(null); this.hud.pierscien(null); this.hud.wLocie(0); }
  ma(k, ile = 1) { this.umie[k] = (this.umie[k] || 0) + ile; }

   
  policz(j) { const d = this.gra.dzwiek; if (!d) return; try { d.nutka?.('kalimba', [5, 2, 1, 0][j], d.t(), j ? .5 : .62); d.graj('kopyto', {sila: j ? .7 : 1, noga: j}); } catch {   } }
  rysujZnaki(L) {
    const p = this._p ||= V(), q = new T.Quaternion(), q2 = this._q2 ||= new T.Quaternion(), s = this._s ||= V(), m = this._m ||= new T.Matrix4(), N = this._n ||= V(), k = this._k ||= new T.Color(), B = this._b ||= new T.Color('#fffaf0'), Z = this._z ||= new T.Color('#ffb81f'), h = (x, y) => this.sw.grunt(x, y); let a = 0, b = 0;
    for (const z of L) { const hop = z.hop, M = hop ? this.hopy : this.kroki, i = hop ? b : a; if (z.moc < .02 || i >= 12) continue; const g = h(z.x, z.y); N.set(-(h(z.x + E, z.y) - g) / E, 1, (h(z.x, z.y + E) - g) / E).normalize(); q.setFromUnitVectors(OS, N).multiply(q2.setFromAxisAngle(OS, z.kat)); const f = 1 + z.sw * .35; p.set(z.x - OX, g + .07, OY - z.y); hop ? s.set(1.9 * f, 1, 4.2) : s.set(.95 * f, 1, 3.5 * f); M.setMatrixAt(i, m.compose(p, q, s)); M.setColorAt(i, k.copy(B).lerp(Z, z.sw).multiplyScalar(.7 + .3 * z.moc)); hop ? b++ : a++; }
    for (const [M, n] of [[this.kroki, a], [this.hopy, b]]) { M.count = n; M.visible = n > 0; if (n) M.instanceMatrix.needsUpdate = M.instanceColor.needsUpdate = true; }
  }
  znaki(dt) {
    const {gra, sw} = this, a = gra.J.a, Z = gra.Z, L = []; if (a.kto !== 'kon' || gra.J.przej || gra.zajeta || Z && Z.stan === 'meta' || gra.op?.film) return this.rysujZnaki(L); this.v0 += (max(4, a.v) - this.v0) * (a.wPow ? 0 : 1 - exp(-dt * 3)); const D = a.dojazd, kr = v => [a.dlugoscKroku(v), a.odlegloscOdbicia(v)];
    if (Z?.T && Z.zrob) { let po = -9; for (const q of Z.zrob) { if (q.typ !== 'prz') continue; const d = q.s - Z.post; if (d < -1) { po = q.s; continue; } if (d > 34) break; const cel = D?.o === q.o ? D.v : this.v0, st0 = this.vZn.get(q), v = st0 === undefined || d > 30 ? cel : st0 + (cel - st0) * (1 - exp(-dt * 14)); this.vZn.set(q, v); const [k, od] = kr(v), lad = po + v * (a.L.tz - a.L.t) - .4;
      for (let j = 0; j < 4; j++) { const s = q.s - od - j * k; if (s < lad || s < Z.start + 2) continue; const w = Z.sp.w(Z.trasa.petla ? (s % Z.sp.dl + Z.sp.dl) % Z.sp.dl : s), kl = q.s * 4 + j, za = Z.post - s; if (za > -.1 && za < 1.5 && !this.swieci.has(kl) && !a.wPow) { this.swieci.set(kl, 1); this.policz(j); } const f = this.swieci.get(kl) || 0; if (f) this.swieci.set(kl, max(.01, f - dt * 1.3)); L.push({x: w.x, y: w.y, kat: w.kat, hop: !j, moc: min(1, (34 - d) / 8) * (za > 2 ? 0 : 1), sw: j ? f : max(f, .35 + .3 * sin(this.t * 9))}); } po = q.s; } }
    else if (!Z && a.v > 3) { const n = sw.naWprost(a.x, a.y, a.kat, 24); if (n) { const o = n.o, z = cos(a.kat) * o.c + sin(a.kat) * o.k > 0 ? 1 : -1, [k, od] = kr(D ? D.v : this.v0); for (let j = 0; j < 4; j++) { const e = od + j * k; if (e < n.d + 1.5) L.push({x: o.x - o.c * z * e, y: o.y - o.k * z * e, kat: o.kat + (z > 0 ? 0 : PI), hop: !j, moc: min(1, (24 - n.d) / 6), sw: j ? 0 : .5}); } } }
    this.rysujZnaki(L);
  }

   
  lot(w) {
    const {gra, hud, st} = this, a = gra.J.a, L = a.kto === 'motor' && a.wPow && a.lad && (a.wybicie?.lip ?? 0) > .55 && !gra.op?.film ? a.lad : null; this.cien.visible = this.kreska.visible = !!L; if (!L) { hud.wLocie(0); return; }
    const ok = abs(a.odLad) < gra.STR.motor.ladowanie.rowno.do; this.cien.position.set(L.x - OX, L.z + .09, OY - L.y); this.cien.rotation.set(0, a.kat, L.kat, 'YZX'); this.cien.material.color.set(ok ? '#ffd23e' : '#54407a'); this.cien.material.opacity = ok ? 1 : .85; this.kreska.position.set(w.x - OX, w.z - .2, OY - w.y); this.kreska.rotation.set(0, w.kat, L.kat, 'YZX'); this.kreska.material.color.set(ok ? '#ffcb3d' : '#fffaf0'); this.kreska.scale.y = this.kreska.scale.z = ok ? 1.7 : 1;
    const k = a.czasPow > .14 && gra.J.poziom !== 'trudno' && !ok ? (a.odLad > 0 ? -1 : 1) : 0, g = st.R.skret, D = st.dom(); hud.wLocie(k, g ? g.x : D[0], (g ? g.yl : D[1]) + k * 66 + sin(this.t * 14) * 5);
  }

   
   
  nauka(dt, we) {
    const {gra, hud, st, umie: P, z} = this, a = gra.J.a, Z = gra.Z, przed = Z?.stan === 'odliczanie' && !!Z.sp; if (st.rodzaj === 'klawisze' || st.rodzaj === 'pad' || gra.bot || a.kto === 'pieszo' || gra.zajeta || gra.J.przej || gra.op?.film || !['jazda', 'zawody'].includes(gra.stan) || Z && Z.stan !== 'jazda' && !przed || !gra.calosc || przed && gra.kamera.film) { hud.dlon(null); hud.pierscien(null); if (z.L) { z.L = null; hud.podpowiedz(null); } return 1; }
    const N = gra.zap.nauka; if (!N.ruszyl && a.kto && !a.wPow && a.v > 1.5 && we.gaz > .2) { N.ruszyl = 1; gra.zap.zapisz(); }   const pchnij = !N.ruszyl && !(P.pchnij >= 1);
    const M = st.miejsca(), sk = M.skok, [lx, ly] = st.dom(), fala = 1.5; let wolniej = 1, K = null; z.t = (z.t || 0) + dt; const u = (z.t % fala) / fala, ruch = .5 - .5 * cos(min(PI, u * 4.4)), r = 58 * st.sk, pal = st.R.skret, ox = pal ? pal.x0 : lx, oy = pal ? pal.y0 : ly;
    if (a.kto && !a.wPow) { if (we.gaz > .35) this.ma('pchnij', dt / (przed ? .35 : .7)); if (we.gaz < -.35) this.ma('wolniej', dt / .5); if (abs(we.skret) > .35) this.ma('skret', dt / .8); }
    if (przed) { if (pchnij && st.schemat === 'kciuki' && a.kto && (z.czeka = (z.czeka || 0) + dt) < 7) { Z.odl = max(Z.odl, 1.2); K = {id: 'pchnij', reka: [ox, oy - r * ruch, u > .08], txt: 'Pchnij kciuk do przodu: ruszamy!'}; } return this.pokazLekcje(K, null, 1); }
    const n = Z?.nast?.('prz'), d = n ? n.s - Z.post : 99, hop = a.kto === 'motor' && Z?.trasa?.hopki.find(h => h.typ !== 'mulda' && h.kraw - Z.s > -.4 && h.kraw - Z.s < 16), dh = hop ? hop.kraw - Z.s : 99, zapas = 12 + 1.5 * a.v, wBok = k => { if (st.schemat === 'strzalki') { const m = M[k < 0 ? 's1' : 's2']; return [m.x, m.y, u < .5]; } return [ox + k * r * ruch, oy, true]; };
     
    if (pchnij && a.tempo != null && d > zapas && dh > zapas && (!Z || Z.t > .8)) K = {id: 'pchnij', reka: [ox, oy - r * ruch, u > .08], txt: 'Pchnij kciuk do przodu: szybciej!'};
     
    else if ((P.skret || 0) < 1 && a.kto && !a.wPow) {
      if (Z?.T) { if (abs(Z.T.w(Z.s + a.v * .8).kr) > .04 && d > 12 && dh > 12) K = {id: 'skret', reka: wBok(-sign(Z.T.w(Z.s + 6).kr || 1)), txt: 'Kciuk w bok: skręcasz.'}; }
      else if (!Z && a.v > 2.5) { z.prosto = (z.prosto || 0) + dt; let k = 0; const q = [5, 9].map(m => gra.sw.odSciany(a.x + cos(a.kat) * m, a.y + sin(a.kat) * m)).find(q => q.d < 1.6); if (q) k = -q.nx * sin(a.kat) + q.ny * cos(a.kat) > 0 ? -1 : 1; else { const c = this.celStrzalki, w = c ? Math.atan2(sin(Math.atan2(c.y - a.y, c.x - a.x) - a.kat), cos(Math.atan2(c.y - a.y, c.x - a.x) - a.kat)) : 0; if (abs(w) > .52) k = -sign(w); else if (z.prosto > 3) k = z.kSkr ||= abs(w) > .1 ? -sign(w) : 1; } if (k && z.L?.id !== 'skret') z.kLek = k; if (k) K = {id: 'skret', reka: wBok(z.kLek), txt: 'Kciuk w bok: skręcasz.'}; }
    }
     
    else if (!Z && P.pchnij >= 1 && P.skret >= 1 && !(P.wolniej >= 1) && a.v > 3 && (P.wolniejIle || 0) < 2) { z.jedzie = (z.jedzie || 0) + dt; if (z.jedzie > 4) { K = {id: 'wolniej', reka: [ox, oy + r * ruch, u > .08], txt: 'Kciuk w dół: wolniej. Mocno w dół: stój!'}; if (z.jedzie > 9) { z.jedzie = -25; P.wolniejIle = (P.wolniejIle || 0) + 1; } } }
    if (a.kto === 'kon' && n && !(P.skok >= 3) && d < 34) { const vv = a.dojazd ? a.dojazd.v : this.v0, f = (d - a.odlegloscOdbicia(vv)) / a.dlugoscKroku(vv); if (f < 3.4 && f > -.45 && !a.wPow) { K = {id: 'skok', reka: [sk.x, sk.y - (f > .1 ? 14 + 26 * abs(sin(f * PI)) : 0), f < .12], txt: 'Raz, dwa, trzy, hop!', wolniej: !(P.skok >= 1) && f < 1 && !a.skokZa ? .5 : 1}; } }
    let pier = null; if (a.kto === 'motor') { const tk = dh / max(3, a.v), uczy = !(P.hopka >= 2); if (hop && a.dosWl && tk < .8 && gra.J.poziom !== 'trudno') pier = tk / .8;
      if (uczy && hop) { const pus = a.dosWl && tk < .09; K = {id: 'hopka', reka: [sk.x, sk.y - (pus ? 44 : a.dosWl ? 0 : 16 * (.5 + .5 * sin(this.t * 13))), a.dosWl && !pus], txt: a.dosWl ? 'Puść na szczycie' : 'Przytrzymaj skok', wolniej: a.dosWl && dh < 3 ? .5 : 1}; z.ostHop = this.t; } else if (uczy && a.wPow && this.t - (z.ostHop ?? -9) < .35 && we.skok) K = {id: 'hopka', reka: [sk.x, sk.y - 44, false], txt: 'Puść na szczycie', wolniej: .5};
      if (this.lekcja && a.wPow && a.lad && (a.wybicie?.lip ?? 0) > .55 && a.czasPow > .15 && abs(a.odLad) > gra.STR.motor.ladowanie.rowno.do && a.wlasne < .1 && this.lekcjaT < .9) { this.lekcjaT += dt; K = {id: 'lot', od: true, reka: [pal ? pal.x : lx, (pal ? pal.yl : ly) + (a.odLad > 0 ? -1 : 1) * 50 * min(1, this.lekcjaT % .7 * 2.4), true], txt: 'Wyrównaj motor do cienia', wolniej: .4}; } else if (this.lekcjaT && !a.wPow) { this.lekcja = this.lekcjaT = 0; this.lekcji++; } }
    if (!Z && !z.L && gra.op?.F?.dymki?.gora?.childElementCount) K = null;   wolniej = this.pokazLekcje(K, pier, wolniej); if (z.L?.id === 'skok' && K?.id === 'skok' && n) n.lekcja = true;   return wolniej;
  }
   
  pokazLekcje(K, pier, wolniej) {
    const {hud, z, umie: P} = this; let L = z.L; hud.pierscien(pier);
    if (L && K?.id !== L.id && !K?.od && this.t - L.t0 < 1.5 && !(P[L.id] >= (L.id === 'skok' ? 3 : L.id === 'hopka' ? 2 : 1))) { hud.dlon(...L.reka); return wolniej; }
    if (!K) { if (L) { hud.dlon(null); hud.podpowiedz(null); z.L = null; } else hud.dlon(null); return wolniej; }
    if (L?.id !== K.id) L = z.L = {id: K.id, t0: this.t}; L.reka = K.reka; hud.dlon(...K.reka); if (K.txt !== L.txt || this.t - this.txtT > 2.3) { L.txt = K.txt; this.txtT = this.t; hud.podpowiedz(K.txt, 2.6); } return K.wolniej || wolniej;
  }

  klatka(dt, we) {
    this.t += dt; const g = this.gra, ruch = g.stan === 'jazda' || g.stan === 'zawody'; if (!ruch) { this.hud.dlon(null); this.hud.pierscien(null); this.hud.wLocie(0); return 1; } let m = 1; if (this.stop > 0) { this.stop -= dt; m = 0; } else if (this.wolno > 0) { this.wolno -= dt; m = .6; } return m * this.nauka(dt, we);
  }
  rysuj(dt, w) { if (this.gra.stan === 'pauza') return; this.znaki(dt); this.lot(w); if (this.lisc > 0) { this.lisc -= dt; if (((this.lT = (this.lT || 0) - dt)) < 0) { this.lT = .35; this.cz.iskry(w.x, w.y, w.z + 2.6, 1, ['#6c9a44', '#4f7a35'], .35); } } }

   
  ocena(e, a) { const N = {idealnie: ['Idealnie!', 'id'], swietnie: ['Świetnie!', '']}[e.jak]; if (e.jak && e.jak !== 'sam') this.graj('czysto', {seria: floor(a.seria || 0) + (e.jak === 'idealnie' ? 2 : 0), sila: e.jak === 'idealnie' ? 1 : .6}); if (!N) return; this.ma('skok'); this.hud.pop(N[0], '', N[1]); this.cz.iskry(a.x, a.y, a.z + .4, e.jak === 'idealnie' ? 16 : 8, ['#ffd23e', '#fff6e2'], 1.1); this.kamera.kopnij(e.jak === 'idealnie' ? 1 : .5); }
  zdarzenie(e) {
    const {hud, graj, cz, kamera, gra} = this, a = gra.J.a, x = a.x - cos(a.kat) * .7, y = a.y - sin(a.kat) * .7, pyl = (n, s) => cz.pyl(x, y, a.z, n, s, this.pylK(), a.kat, a.v), Z = gra.Z; if (!a.kto || e.kto === 'pieszo') return;
    switch (e.typ) {
      case 'skok': if (e.jak) this.ocena(e, a); break; case 'ocenaSkoku': this.ocena(e, a); break; case 'bryk': graj('parsk'); hud.pop('Ihaha!'); break; case 'zbiera': graj('swist', {sila: .25}); break; case 'ominieta': graj('parsk'); break;
      case 'przeszkoda': if (/zywo|brama/.test(e.o.typ)) cz.iskry(e.o.x, e.o.y, e.o.g + (e.o.typ === 'brama' ? 3.4 : e.o.wys), e.o.typ === 'brama' ? 22 : 7, e.o.typ === 'brama' ? ['#b58ad0', '#f0e6f4', '#8a5fb0'] : ['#6c9a44', '#e88aa8'], 1.2); break;
      case 'zrzutka': this.stop = .05; graj('parsk'); if (/zywo|brama/.test(e.o.typ)) { this.lisc = 5; cz.iskry(e.o.x, e.o.y, e.o.g + .7, 16, ['#6c9a44', '#4f7a35', '#456e33'], 1.5); this.gdak(); } break;
      case 'docisk': graj('swist', {sila: .35}); break; case 'puscil': case 'podskok': pyl(3, .3); break; case 'hop': if (e.kto === 'motor') { pyl(e.lip > .55 ? 8 : 3, .42); graj('skok'); } break;
      case 'wybicie': if (e.jak !== 'czysto') this.ma('hopka'); if (e.jak === 'idealnie') { hud.pop('W punkt!'); graj('czysto', {seria: 2}); kamera.kopnij(.6); if (a.vz > 5 && this.t - this.ostWolno > 20) { this.wolno = .25; this.ostWolno = this.t; } } else if (e.jak === 'swietnie') graj('czysto', {seria: 0}); break;
      case 'ladowanie': if (e.kto !== 'motor' || !e.jak) break; if (e.jak === 'miekko' && a.wlasne < .08 && this.lekcji < 2 && !(this.umie.lot >= 2)) this.lekcja = 1; if (e.jak === 'rowno') { this.ma('lot'); this.stop = .04; kamera.kopnij(1); if (!Z) hud.pop('Równo!', '', 'id'); graj('czysto', {seria: floor(a.seria) + 1}); } else if (e.jak === 'dobrze') { if (!Z) hud.pop('Dobrze'); graj('punkt', {seria: 1}); } else if (e.jak === 'chybot') { hud.pop('Ojej!'); graj('pisk'); } break;
      case 'zryw': kamera.kopnij(1); graj('parsk'); graj('swist', {sila: .8}); pyl(9, .5); break; case 'brakJablek': hud.pop('Uff, odpoczywam'); graj('parsk'); break;
      case 'wiatr': if (e.jest) { hud.pop('Wiatr we włosach!', '', 'id'); graj('sukces', {sila: .6}); kamera.kopnij(1); } break;
      case 'poslizg': if (e.stopien === 1) graj('pisk'); else if (e.stopien > 1) graj('punkt', {seria: e.stopien}); break; case 'odpal': kamera.kopnij(e.duzy ? 1 : .6); graj('swist', {sila: 1}); cz.iskry(x, y, a.z + .3, 8, ['#ffd23e', '#ff9a3c'], .9); break;
      case 'fala': hud.pop(e.ile > 1 ? 'Fala ×' + e.ile : 'Fala!'); graj('punkt', {seria: 1 + e.ile}); kamera.kopnij(.5); break;
    }
  }
  gdak() { const d = this.gra.dzwiek; if (d) try { for (const [i, r] of [[0, 1.75], [.13, 1.9], [.27, 1.7], [.42, 2.2]]) d.puscBufor(d.probki.daj('kaczka'), {t: d.t() + i, g: .3, r, szyna: 'efekty'}); } catch {   } }
}
