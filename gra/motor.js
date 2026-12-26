 
 
import {Wierzchowiec, kl, gl} from './wierzchowiec.js';
const {sin, cos, abs, min, max, atan, atan2, exp, sign} = Math;
export class Motor extends Wierzchowiec {
  constructor(J) { super(J, J.S.motor); this.kto = 'motor'; this.skan = 0; this.zeruj(); }
  zeruj() { Object.assign(this, {glT: 0, glN: 0, glKat: 0, glS: 0, pv: 0, uP: .08, uT: .08, sus: 0, susV: 0, kolo: 0, kierownica: 0, kaTyl: 0, dos: 0, dosWl: false, puscil: 9, wybicie: null, lipD: 99, lipSp: 0, szczytV: 0, spG: 0, slizgT: 0, slizg: 0, slizgS: 0, fale: 0, zjazd: 0, lad: null, dotknal: false, przodem: 0, ladujT: 0, trzymT: 0, wlasne: 0, zaZerem: 0}); }
  ustaw(x, y, kat) { super.ustaw(x, y, kat); this.zeruj(); const c = cos(kat), k = sin(kat), sw = this.J.sw, L = this.P.rozstaw / 2; this.pochyl = atan((sw.grunt(x + c * L, y + k * L) - sw.grunt(x - c * L, y - k * L)) / this.P.rozstaw); return this; }
   
  celG(g) { const P = this.P, b = this.baza() + (this.J.vBaza || 0); return g < 0 ? this.wolniej(b, g, 2) : b + ((this.J.zawody ? (this.J.bazaV ? b * 1.7 : b * P.gazMax) : P.wolnaMax) - b) * g; }
  get poslizg() { return this.slizg ? .5 + this.slizg * .25 : 0; }

   
  krawedz(zasieg) {
    const sw = this.J.sw, c = cos(this.kat), k = sin(this.kat), q = .3; let h0 = sw.grunt(this.x - c * q, this.y - k * q, this.z + .4), naj = 0, start = h0;
    for (let d = 0; d < zasieg; d += q) { const h = sw.grunt(this.x + c * d, this.y + k * d, this.z + 2.4), s = (h - h0) / q; if (s > naj) naj = s; if (naj > (d > 12 ? .25 : .1) && s < naj * .35 && h - start > .12) return {d: max(0, d - q), sp: naj}; if (s < 0 && naj < .1) start = h; h0 = h; } return null;
  }

  krok(dt, we) {
    const P = this.P, S = this.J.S, sw = this.J.sw, p = this.J.pom, L2 = P.rozstaw / 2; this.krokPremii(dt); this.liczNacisniecia(dt, we); this.potk = max(0, this.potk - dt); this.chybot = max(0, this.chybot - dt); const g = this.g = this.vCel == null ? kl(we.gaz || 0, -1, 1) : 0;
    let c = cos(this.kat), k = sin(this.kat);
     
    let u = this.skretWe(we, P.promien); const N = this.naTorze;
    if (this.slizg && N?.kr && sign(N.kr) === -this.slizgS) { const w = .2 + .6 * p.brzeg, luk = kl(-N.kr * this.v / this.omega(), -1, 1); u = u * (1 - w) + kl(luk * 1.04 + kl(N.bok * sign(N.kr) - .9, -1.5, 1.5) * .16 * sign(N.kr), -1, 1) * w; }  
    const glebia = this.zGlebokiej(dt); if (glebia) u = this.glS || kl(-Math.atan2(sin(this.glKat - this.kat), cos(this.glKat - this.kat)) * 1.6, -1, 1);
    this.skret += (u - this.skret) * (1 - exp(-dt / P.skretReakcja));
    const banda = this.wPow ? 0 : kl((sw.grunt(this.x - k * .7, this.y + c * .7, this.z + .5) - sw.grunt(this.x + k * .7, this.y - c * .7, this.z + .5)) / 1.4 * sign(this.skret), 0, .7) * abs(this.skret);
    const om = min(P.skretMax, (P.przyspBoczne + 9 * banda) / max(1.2, abs(this.v))) * (this.wPow ? P.skretWPowietrzu : 1); this.kat -= this.skret * om * kl(abs(this.v) / 1.6, 0, 1) * dt; this.poslizgWe(dt, we, banda); c = cos(this.kat); k = sin(this.kat);
     
    const e = .3, gS = sw.grunt(this.x, this.y, this.z + .5), hP = sw.grunt(this.x + c * L2, this.y + k * L2, this.z + .7), hT = sw.grunt(this.x - c * L2, this.y - k * L2, this.z + .7), sp = (hP - hT) / P.rozstaw, spS = (sw.grunt(this.x + c * e, this.y + k * e, this.z + .5) - gS) / e;
     
    const wod = this.woda(dt), baza = this.vCel ?? (this.tempo > 0 ? this.celG(g) * min(1, this.tempo / 3) : 0); this.bezRuchu = we.dotyk || we.skret || we.skok ? 0 : this.bezRuchu + dt; let vt = baza * (this.vCel == null ? (1 + (this.premia - 1) * (1 - .3 * max(0, g))) * this.ostroznyBezPalca(P) : 1);
    vt *= wod * (1 - P.skretZwalnia * abs(this.skret)) * (this.naTorze?.poza ? S.pozaTorem.motor : 1) * (1 - S.brzeg.zwalnia * this.naBrzegu); if (!this.wPow) vt *= sp > 0 ? max(.15, 1 - sp * P.podGore) : min(1.12, 1 - sp * P.zGory); if (sp > P.stromo) vt = min(vt, 1); if (this.potk > 0) vt *= .6; if (this.chybot > 0) vt *= P.chybotV;
    vt = this.ogranicz(vt); if (glebia && vt > 0) { vt = kl(vt, 2.6, 3.4); this.zwalniaSam = 1; } if (we.hamuj) vt = 0; const cf = this.cofanie(dt, we); if (cf != null) vt = cf; if (vt < 0 && this.gleb > .5 && this.dno(this.x - c * 1.4, this.y - k * 1.4) > this.J.S.motor.glebokoDo) vt = 0;  
    let a = 0; if (!this.wPow) { a = kl((vt - this.v) / dt, -(we.hamuj ? P.hamowanie : this.zwalniaSam || (this.puszczony && !this.J.zawody) ? P.hamowanie * .5 : P.zwalnianie * (1 + 1.4 * max(0, -g))), P.przyspieszenie * (this.premia > 1.05 ? 1.6 : 1) * (1 - .4 * kl(this.v / 16, 0, 1))); this.v += a * dt; } this.gaz = kl(a / 5 + (vt > 1 ? .3 : 0), 0, 1);
    this.przyciskWe(we, dt, spS); this.x += c * this.v * dt; this.y += k * this.v * dt; this.murMotoru(dt, c, k);
    if (this.wPow) this.lot(dt, we, c, k); else this.poZiemi(dt, max((hP + hT) / 2, gS - .05), gS, sp, spS, a);
    this.miekko *= exp(-dt * 11); this.sprawdzPrzeszkody(); this.wyglad(dt, om, a);
  }

   
   
  dno(x, y) { const sw = this.J.sw, l = sw.woda(x, y); return l > -90 ? max(0, l - sw.grunt(x, y, this.z + .7)) : 0; }
  zGlebokiej(dt) {
    const G = this.J.S.motor.glebokoDo; if (!G || this.J.zawody || this.wPow && this.gleb < .3) return false; this.glT = max(0, this.glT - dt); if ((this.glN = (this.glN + 1) % 6) === 0) {
      const d = 1.3 + max(0, this.v) * .3, c = cos(this.kat), k = sin(this.kat), tu = this.dno(this.x, this.y);
      const przed = this.dno(this.x + c * d, this.y + k * d) > G, f = d + 3.5, stromo = przed && tu <= .3 && this.v > 3 && this.dno(this.x + c * f, this.y + k * f) > G;   if (tu > .3 && przed || stromo || tu > G + .02) {  
        let n = 1e9; for (let i = 0; i < 16; i++) { const a = this.kat + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 8, x = cos(a), y = sin(a); let s = Math.ceil(i / 2) * .05; for (const r of [2.5, 5, 9, 15]) s += min(3, this.dno(this.x + x * r, this.y + y * r)); if (s < n) { n = s; this.glKat = a; } }
        if (!this.glT) this.zd('glebia'); this.glT = .9; const r = Math.atan2(sin(this.glKat - this.kat), cos(this.glKat - this.kat)); this.glS = abs(r) > 2 ? this.glS || -sign(r) : 0; }  
    } return this.glT > 0;
  }

   
  przyciskWe(we, dt, spS) {
    const P = this.P, K = this.J.S.skok; if (we.skokNac) this.bufor = K.bufor; else if (this.bufor > 0) this.bufor -= dt;
    const pusc = we.skokPusc || (this.dosWl && !we.skok);
    if (this.skokZa || (this.wPow && this.cel)) { this.skokWe({...we, skokNac: false}, dt); return; }
    this.kojot = this.wPow ? this.kojot - dt : this.J.pom.kojot; this.trzyma = we.skok;
    const n = this.v > 2 ? this.J.sw.naWprost(this.x, this.y, this.kat, 16) : null, klodaBlisko = n && n.d < this.odlegloscOdbicia() + K.wczesnieM + this.v * K.wczesnieS;
    if (n && !this.wPow && (klodaBlisko && this.bufor > 0 || this.J.pom.samSkacze && n.d <= this.odlegloscOdbicia() && n.d > .4)) { const nac = this.bufor > 0; this.bufor = 0; this.dosWl = false; this.skokWe({...we, skokNac: nac}, dt); return; }
    if (this.wPow) { if (pusc && this.dosWl) { this.dosWl = false; this.puscil = 0; this.poprawWybicie(); } else if (we.skokNac && this.wybicie && !this.wybicie.zamkniete) { if (this.J.S.motor.hopka === 'nacisnij' || !this.wybicie.mialDocisk) this.poprawWybicie(this.czasPow); } return; }
    this.puscil += dt;
    if (this.bufor > 0 && this.potk <= 0) { this.bufor = 0; const l = this.krawedz(max(P.dociskM, this.v * P.dociskCo)); if (l || spS > .12 || this.zjazd > 0 && this.fale > 0) { this.dosWl = true; this.dos = this.trzymT = 0; this.zd('docisk'); } else { this.odbij(null, null, P.podskok); this.zd('podskok'); } }
    else if (we.skok && !this.dosWl && this.potk <= 0 && (this.skan = (this.skan + 1) % 6) === 0 && this.krawedz(this.v * P.dociskCo)) { this.dosWl = true; this.dos = this.trzymT = 0; this.zd('docisk', {sam: true}); }  
    if (this.dosWl) { this.trzymT += dt; this.dos = min(1, this.dos + dt / P.dociskCzas); this.przysiadCel = .55 + .45 * this.dos; if (pusc) { this.dosWl = false; this.puscil = 0; if (this.trzymT >= P.trzymMin) this.dos = max(this.dos, P.dociskMin); this.susV -= 1.6; this.zd('puscil'); } } else if (this.puscil > P.puscPamiec) this.dos = 0;
  }
   
  ocenWybicie(blad) { const p = this.J.pom, b = abs(blad); if (this.J.S.motor.hopka === 'nacisnij' ? this.przerwaNac < this.J.S.skok.klepieS : this.trzymT < this.P.trzymMin) return 'czysto'; return b <= p.wybicieIdealnie ? 'idealnie' : b <= p.wybicieSwietnie ? 'swietnie' : 'czysto'; }
  odlot() {
    const P = this.P, v0 = kl(this.szczytV, .4, P.maxWybicie), lip = kl(this.spG / .5, 0, 1); this.wPow = true; this.czasPow = 0; this.odbicie = null; this.cel = null; this.kojot = 0; this.lad = null; this.bezDotyku = true; this.przodem = this.wlasne = this.zaZerem = 0; this.dotknal = (this.dosWl || this.dos > 0) && this.trzymT >= P.trzymMin;
    const W = this.wybicie = {v0, lip, mialDocisk: this.dos > 0, fala: this.zjazd > .1 && this.spG < .32, jak: null, dod: 0, zamkniete: false, blad: null}; this.vz = v0 * (W.mialDocisk ? 1 : P.bezDocisku);
    if (W.mialDocisk) { if (this.dosWl) this.dodajWybicie('czysto', null, false); else this.dodajWybicie(this.J.S.motor.hopka === 'nacisnij' ? this.ocenWybicie(this.odNac) : this.ocenWybicie(this.puscil), -this.puscil, true); }
    this.zd('hop', {vz: this.vz, lip});
  }
  dodajWybicie(jak, blad, zamknij) { const W = this.wybicie, P = this.P, d = P.dociskVz * P.wybicie[jak] * this.dos * W.lip; if (d > W.dod) { this.vz += d - W.dod; W.dod = d; } W.jak = jak; W.blad = blad; W.zamkniete = zamknij; if (zamknij && W.lip > .55) { this.zd('wybicie', {jak, blad}); if (jak !== 'czysto') this.dodajPremie(jak === 'idealnie' ? 1.08 : 1.04, .5, 'wybicie'); } }
   
  poprawWybicie() { const W = this.wybicie; if (W?.fala && this.czasPow < .3) { W.fala = false; this.pompuj(); } if (!W || W.zamkniete || this.czasPow > this.J.pom.wybicieSwietnie) return; if (!W.mialDocisk) { this.trzymT = 0; this.dos = this.P.dociskMin; this.vz += W.v0 * (1 - this.P.bezDocisku); W.mialDocisk = true; } this.dodajWybicie(this.ocenWybicie(this.czasPow), this.czasPow, true); }

   
  poZiemi(dt, g, gS, sp, spS, a) {
    const P = this.P, d = g - this.z, c = cos(this.kat), k = sin(this.kat), sw = this.J.sw, t = P.odlotPatrzy; this.ladujT += dt; const unosi = !this.J.zawody && this.gleb > P.zanurzenie - .08;   if (!this.plywa && !unosi || d > 0) this.z = max(g, this.z - 6 * dt); this.vz = 0;
    const vz = spS * this.v; if (vz > this.szczytV) { this.szczytV = vz; this.spG = spS; } else { this.szczytV += (max(0, vz) - this.szczytV) * min(1, dt * 7); }
     
    if (spS < -.06) { this.zjazd = this.dosWl ? this.zjazd + dt : max(0, this.zjazd - dt * .5); this.byloGora = false; } else if (spS > .06) this.byloGora = true; else if (this.byloGora) { this.byloGora = false; this.fale = 2.2; if (this.zjazd > .1 && (this.puscil < .22 || this.dosWl)) this.szczytFali = .22; } this.fale = max(0, this.fale - dt);
    if (this.szczytFali > 0) { this.szczytFali -= dt; if (this.puscil < .24) this.pompuj(); }
     
    if (this.v > P.odlotV && this.szczytV > P.odlotVz && this.spG > P.odlotSp && this.gleb < .1) { const h = sw.grunt(this.x + c * this.v * t, this.y + k * this.v * t, this.z + .5); if (gS + this.szczytV * t - 6 * t * t > h + .02 ) { this.odlot(); return; } } else if (this.z > g + .3 && !unosi) { this.szczytV = 0; this.odlot(); return; }
    const cel = atan(sp) + kl(a * .006, -.06, .05); this.pv += ((cel - this.pochyl) * 420 - this.pv * 34) * dt; this.pochyl = kl(this.pochyl + this.pv * dt, -.95, 1.05);
  }
  pompuj() { this.szczytFali = 0; this.zjazd = 0; const F = this.J.S.motor.fala; this.pompa = min(F.max, (this.premie.find(q => q.zrodlo === 'fala')?.razy ?? 1) + F.razy); this.dodajPremie(this.pompa, F.czas, 'fala'); this.zd('fala', {ile: Math.round((this.pompa - 1) / F.razy)}); }

   
   
  przewidz(c, k) { const G = this.J.S.grawitacja, sw = this.J.sw; let x = this.x, y = this.y, z = this.z, vz = this.vz, t = 0; const h = .04; for (; t < 2.4; t += h) { vz -= (vz > G.szczytVz ? G.gora : vz > -G.szczytVz ? G.szczyt : G.dol) * h; z += vz * h; x += c * this.v * h; y += k * this.v * h; if (vz < 0 && z <= sw.grunt(x, y, z + .5)) break; } const s = (sw.grunt(x + c * .7, y + k * .7, z + 1) - sw.grunt(x - c * .7, y - k * .7, z + 1)) / 1.4; return {x, y, z: sw.grunt(x, y, z + 1), t, kat: atan(s), lot: t + this.czasPow}; }
  lot(dt, we, c, k) {
    const P = this.P, p = this.J.pom, A = P.wLocie; this.czasPow += dt; this.opad(dt); this.z += this.vz * dt; if (this.wybicie && !this.wybicie.zamkniete && this.czasPow > p.wybicieSwietnie) { this.wybicie.zamkniete = true; if (this.wybicie.mialDocisk) this.zd('wybicie', {jak: 'czysto', blad: null}); }
    if ((this.licz = (this.licz || 0) + 1) % 5 === 0 || !this.lad) this.lad = this.przewidz(c, k);
    const u = we.pochyl || 0, r = this.pochyl - this.lad.kat, zost = max(.08, this.lad.t); this.odLad = r; const pomaga = abs(u) > .2 && u * r < 0; if (abs(u) > .2) this.przodem += dt; if (pomaga) { this.wlasne += dt; if (this.wlasne > .08) this.dotknal = true; }
     
    let cel = kl(u, -1, 1) * A.palec; const gran = p.wyrownaDo, puszczony = abs(u) < .2;
    if (abs(r) > gran && gran < 3) cel += -sign(r) * min(A.pomoc, (abs(r) - gran) / min(zost, .35) + .3) * (puszczony ? 1 : .6); else if (gran >= 3 && puszczony) cel += -.25 * sign(this.pochyl) * min(1, abs(this.pochyl) * 3);
     
    if (abs(r) < A.zasiegMagnesu && this.wlasne > .05 && p.magnes > 0) { this.zaZerem = puszczony || pomaga ? 0 : this.zaZerem + dt; if (puszczony || pomaga) cel = cel * (1 - p.magnes * .6) + -r * 9 * p.magnes; else if (this.zaZerem < A.zapas) cel *= .3; }
    this.pv += (cel - this.pv) * (1 - exp(-dt * 16)); this.pochyl = kl(this.pochyl + this.pv * dt, -1.05, 1.15);
    const g = this.J.sw.grunt(this.x, this.y, this.z + .5); if (this.z <= g && this.vz <= .5) this.laduj(max(0, -this.vz), g, c, k); else if (this.z < g) this.z = g;
  }
  laduj(sila, g = this.z, c = cos(this.kat), k = sin(this.kat)) {
    const sw = this.J.sw, P = this.P, S = P.ladowanie, sp = (sw.grunt(this.x + c * .7, this.y + k * .7, g + .7) - sw.grunt(this.x - c * .7, this.y - k * .7, g + .7)) / 1.4, r = abs(this.pochyl - atan(sp)), dl = this.czasPow, liczy = dl > P.lotLiczy && this.wybicie?.lip > .55;  
    let jak = r <= S.rowno.do ? 'rowno' : r <= S.dobrze.do ? 'dobrze' : r <= S.miekko.do ? 'miekko' : 'chybot'; if (!this.dotknal && (jak === 'rowno' || jak === 'dobrze')) jak = 'miekko'; if (jak === 'rowno' && this.wlasne < .08) jak = 'dobrze'; if (!liczy) jak = null; this.wPow = false; this.z = g; this.vz = 0; this.szczytV = max(0, sp * this.v * .5); this.susV += kl(sila * .55, .6, 4.2); this.przysiadV -= kl(sila * .5, .5, 5);
    if (jak) { const q = S[jak]; if (q.razy > 1) this.dodajPremie(q.razy, q.czas, 'ladowanie'); if (q.seria) this.czysto(q.seria); if (jak === 'chybot') { this.chybot = q.czas; this.premie = []; this.blad(); } }
    this.zd('ladowanie', {sila: kl(sila / 9, .12, 1), czas: dl, jak, kat: r, blad: this.pochyl - atan(sp), czyste: jak === 'rowno' || jak === 'dobrze', cel: this.cel}); this.odbicie = null; this.pelny = false; this.wybicie = null; this.lad = null; this.ladujT = 0; this.cel = null; this.dos = 0; if (!this.dosWl) this.puscil = 9; else this.dosWl = false;
  }

   
  poslizgWe(dt, we, banda) {
    const Z = this.P.slizgane, s = sign(we.skret), mocno = abs(we.skret) >= Z.skret && this.v > Z.v && !this.wPow && this.potk <= 0 && this.naBrzegu < .5 && (!this.naTorze || abs(this.naTorze.kr || 0) > .02);
    if (mocno && (!this.slizgS || s === this.slizgS)) { this.slizgS = s; const b = this.slizgT; this.slizgT += dt * (banda > .12 ? 1.5 : 1); for (const [i, g] of [[1, Z.wstep], [2, Z.wstep + Z.maly], [3, Z.wstep + Z.duzy]]) if (b < g && this.slizgT >= g) { this.slizg = i; this.zd('poslizg', {stopien: i}); } }
    else if (this.slizgS && (abs(we.skret) < Z.pusc || s === -this.slizgS)) { if (this.slizg >= 2) { const duzy = this.slizg === 3; this.dodajPremie(Z.razy, duzy ? Z.czasDuzy : Z.czasMaly, 'poslizg'); this.czysto(duzy ? 1 : .5); this.zd('odpal', {duzy}); } this.slizgS = this.slizgT = this.slizg = 0; } else if (this.v < Z.v * .7) this.slizgS = this.slizgT = this.slizg = 0;
    this.kaTyl += ((this.slizg ? this.slizgS * Z.kat : 0) - this.kaTyl) * min(1, dt * 7);
  }
  murMotoru(dt, c, k) {
    const P = this.P, m = this.mury(P.promien, P.przod - .3, P.tyl - .3); if (!m) { this.blok = max(0, this.blok - dt * 2); return; } const d = max(0, m.d); this.blok += dt; this.kat += (-m.nx * k + m.ny * c >= 0 ? 1 : -1) * dt * 3.2 * d; if (d > (/^(porecz|plot|slalom|moto_banda|drzewo|pien|tasma)/.test(m.co) ? .72 : .55) && this.v > 5) { this.zd('uderzenie', {sila: kl(this.v * d / 12, .3, 1), co: m.co}); this.v *= 1 - .5 * d; if (this.J.pom.potyka && d > .7) this.potknij(); else if (this.J.pom.zderzenieLiczy) this.blad(); } else this.v *= 1 - min(1, d * d * dt * 9); this.slizgS = this.slizgT = this.slizg = 0;
  }
  wyglad(dt, om, a) {
    const P = this.P; this.kierownica += (this.skret * kl(1.1 - this.v / 16, .25, 1) * .6 - this.kaTyl * .8 - this.kierownica) * min(1, dt * 16); this.przechyl += (kl(this.skret * om * this.v * P.przechyl * (this.wPow ? .5 : 1), -P.przechylMax, P.przechylMax) - this.przechyl) * min(1, dt * 9); this.kolo += this.v * dt / .33; this.sprezynaPrzysiadu(dt); this.chod = this.v < .3 ? 0 : 3;
    const cel = this.wPow ? -.07 : .035 * this.dos * (this.dosWl ? 1 : 0); this.susV += ((cel - this.sus) * 260 - this.susV * 15) * dt; this.sus = kl(this.sus + this.susV * dt, -.09, .1); this.uP = .08 + this.sus - kl(a * .004, -.03, .03); this.uT = .08 + this.sus * 1.1 + kl(a * .004, -.03, .03); this.dopal = this.premia > 1.06 ? 1 : 0;
  }
}
