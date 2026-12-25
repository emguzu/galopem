

import {T, kl} from './rdzen.js';
import {createHorse} from './kon.js'; import {createRider} from './jezdziec.js'; import {createBike} from './motor.js'; import {createFlock} from './owca.js'; import {createMouse} from './mysz.js';
const OX = 205, OY = 195, {sin, PI, max, min, floor} = Math, garb = (x, T2) => x > 0 ? sin(min(1, x / T2) * PI) : 0;
const czynny = {kon: null, motor: null, jezdziec: null};

function kon(o = {}) {
  const Q = createHorse(o); let prow = false, G = {}; const M = {grupa: Q.grupa, kotwice: Q.kotwice, koń: Q, wymiary: Q.wymiary, zniszcz: Q.zniszcz, set naKopyto(f) { Q.naKopyto = f; }, get naKopyto() { return Q.naKopyto; },
    
    prowadz(b) { prow = b; if (!b) for (const k in Q.cele) Q.cele[k] = null; },
    ustaw(s, dt) {
      if (!o.przezr) czynny.kon = Q; if (prow && czynny.jezdziec) Q.cele.dlonL = Q.cele.dlonP = czynny.jezdziec.kotwice.dlonP;
      Q.update(dt, Object.assign(G, {gait: s.chod, speed: Math.abs(s.v), turn: s.skret, air: !!s.wPow, vz: s.vz, slope: s.pochyl, crouch: (s.przysiad || 0) * .55 + (s.miekko || 0), stumble: garb(s.potk, .75), rear: s.deba > 0 ? garb(.95 - s.deba, .95) : 0, graze: s.pasie || 0, look: s.patrz || 0, brake: s.hamuje ? 1 : 0, collect: s.zbiera ? 1 : 0, paw: s.niecierpliwy > 0 ? 1 : 0, neigh: s.rzy || 0, fear: s.boi || 0, y: s.z || 0})); return M; }}; return M;
}
function motor(o = {}) {
  if (o.kolor) o = {...o, barwy: {k: o.kolor, ...(o.drugi ? {d: o.drugi} : {})}}; const Q = createBike(o), M = {grupa: Q.grupa, kotwice: Q.kotwice, motor: Q, wymiary: Q.wymiary, zniszcz: Q.zniszcz,
    ustaw(s) { if (!o.przezr) czynny.motor = Q; const pr = (s.przysiad || 0) * .1; Q.uklad((s.uP ?? .08) - .08 - pr, (s.uT ?? .08) - .08 - pr, s.kierownica || 0, s.kolo || 0, s.chod || s.gaz ? sin(s.t * 73) * .003 * (.4 + (s.gaz || 0)) : 0, pr, 0); return M; }}; return M;
}
function jezdziec(o = {}) {
  if (o.stroj === 'chlopiec') o = {...o, stroj: 'borys'}; const J = createRider(o), grupa = new T.Group(), G = {}, mI = new T.Matrix4(), mS = new T.Matrix4(), p = new T.Vector3(), q = new T.Quaternion(), sk = new T.Vector3(); grupa.name = 'jezdziec'; grupa.add(J.grupa); czynny.jezdziec = J; let na = null;
  const M = {grupa, kotwice: J.kotwice, jezdziec: J, bezGlowy: J.bezGlowy, mina: J.mina, zniszcz: J.zniszcz, set naKrok(f) { J.naKrok = f; }, get naKrok() { return J.naKrok; },
    
    ustaw(s, dt, poza = 'pieszo') {
      const kto = poza === 'kon' ? czynny.kon : poza === 'motor' ? czynny.motor : null; if (kto !== na) { if (na) for (const k in na.cele || {}) na.cele[k] = null; J.naMotorze(null); J.wierzchowiec(null); if (kto) poza === 'kon' ? J.wierzchowiec(kto) : J.naMotorze(kto); na = kto; }
      if (kto) { kto.grupa.updateWorldMatrix(true, true); grupa.updateWorldMatrix(true, false); kto.kotwice.siodlo.matrixWorld.decompose(p, q, sk); mS.compose(p, q, sk.set(1, 1, 1)); mI.copy(grupa.matrixWorld).invert().multiply(mS).decompose(J.grupa.position, J.grupa.quaternion, J.grupa.scale); } else { J.grupa.position.set(0, 0, 0); J.grupa.quaternion.identity(); }
      J.update(dt, Object.assign(G, {mode: s.siedzi != null && !kto ? 'sit' : poza === 'radosc' ? 'cheer' : poza === 'macha' ? 'wave' : s.wsiada !== undefined && s.wsiada < 1 && kto ? 'mount' : undefined, mount: kto ? s.wsiada : undefined, on: poza === 'motor' ? 'bike' : 'horse', seat: kto?.wymiary.siodlo ?? s.siedzi ?? undefined, speed: Math.abs(s.v), turn: s.skret, air: !!s.wPow, vz: s.vz, lean: s.przechyl || 0, brake: s.hamuje ? 1 : 0, throttle: s.gaz || 0, stumble: garb(s.potk, .75), rear: s.deba > 0 ? garb(.95 - s.deba, .95) : 0, crouch: kto ? 0 : (s.przysiad || 0) * .5, look: s.patrz || 0, wheelie: s.naKole > 0 ? 1 : 0, collect: s.zbiera ? 1 : 0, cheer: s.radosc && kto ? 1 : 0, mood: s.mina || (s.potk > 0 || s.deba > 0 ? 'zdziwienie' : s.radosc || poza === 'radosc' ? 'radosc' : undefined /* reszte min dobiera sam jezdziec: zachwyt w skoku, 'uff' po ladowaniu, skupienie w cwale */), talk: s.mowi || 0}));
      if (poza === 'kon' && kto) kto.rzad(); return M; }}; return M;
}
function owce({ile = 60, ...o} = {}) {
  const F = createFlock(ile, o); let ost = null; return {grupa: F.grupa, zniszcz: F.zniszcz, ustaw(ST, t) { let n = 0; for (const st of ST) for (const q of st.o) { if (n >= ile) break; if (ost !== ST) F.kolor(n, q.wariant ? '#a58f86' : '#ffffff'); const stoi = q.v < .12; F.ustaw(n, {x: q.x - OX, y: q.z, z: OY - q.y, kat: q.kat, faza: stoi ? t * .5 + n * .37 : q.faza, v: q.v, vs: q.vs, skok: q.skok, sk: q.sk, glowa: stoi && q.strach < .2 ? kl(sin(t * .35 + n * 2.1) * 3, 0, 1) : 0, zwrot: stoi ? sin(t * .6 + n) * .4 : 0}); n++; } ost = ST; F.koniec(n); }};
}
export const MODELE = {kon, motor, jezdziec, owce, mysz: createMouse};
