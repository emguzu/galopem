 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import {M} from '../mapa.js';
import {Dymki} from '../../fabula/dymki.js';
import {SCENKA, REAKCJE, ID, KARTA} from './teksty.js';
import {KRASNAL as DOPISEK} from '../siwobrody/teksty.js';
import {portretKrasnala} from './rysunki.js';
import {warstwaPomin, pokazKarte} from './karta.js';
const {hypot, atan2, sin, cos, min, max, abs, PI, exp} = Math, kl = (v, a, b) => v < a ? a : v > b ? b : v, gl = t => (t = kl(t, 0, 1), t * t * (3 - 2 * t)), mix = (a, b, t) => a + (b - a) * t, odb = t => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);  

 
function otwarte(gx, gy, C) { let best = null, bs = -1e9; for (const d of M.drogi) for (const q of d.splajn.p) { const dd = hypot(q[0] - gx, q[1] - gy); if (dd > 30 || !C.sucho(q[0], q[1])) continue; let cl = 9; for (const t of M.drzewa) { const r = hypot(t.x - q[0], t.y - q[1]) - (t.wys || 5) * .3; if (r < cl) cl = r; } const sc = Math.min(cl, 7) - dd * .05; if (sc > bs) { bs = sc; best = q; } } return bs > 2.5 ? best : null; }

export function stworzScenke(C, o) {
  if (C.zapis().z === 0 || true) { const q = otwarte(o.x, o.y, C); if (q) { o.x = q[0]; o.y = q[1]; o.z = C.teren(q[0], q[1]); } }
  const {gra, J, kam, RP, KB, K1, iskry, w3, teren, zapis, zapisz, dz} = C, RK = RP.K, z0 = zapis().z | 0, pierwsza = z0 === 0, blok = pierwsza;
  const mapa = !!gra.siwobrody && !gra.siwobrody.ma('krasnal'), dm = mapa ? 2.4 : 0;  
  const px0 = J.a.x, py0 = J.a.y, gx = o.x, gy = o.y, gz = o.z, l0 = hypot(px0 - gx, py0 - gy) || 1, ux = (px0 - gx) / l0, uy = (py0 - gy) / l0, sx = uy, sy = -ux;  
  const A = (x, y, z) => new T.Vector3(x - OX, z, OY - y), G3 = A(gx, gy, gz), U3 = new T.Vector3(ux, 0, -uy), S3 = new T.Vector3(sx, 0, -sy), poz = (a, b = 0, c = 0, d = 0) => G3.clone().addScaledVector(U3, a).addScaledVector(S3, b).setY(G3.y + c + d);
  let t = 0, stop = null, koniec = false, poczatekFov = kam.fov, goni = null, runDir = null, bootR = {x: 0, z: 0}, kum = 0, ostLinia = -1;
  const D = () => C.dymki ||= new Dymki(document.body, {portrety: {krasnal: portretKrasnala}}), mowi = (tekst, mina) => { const d = D(); d.gora.replaceChildren(); d.okrzyk({kto: 'krasnal', tekst, mina, strona: 'lewa'}); };
  const poza = n => { if (o.poza !== n) { o.poza = n; o.tPoza = 0; } }, ust = (a) => Object.assign(o, a);
  const zd = [], na = (c, f) => zd.push([c, f]);
  const dzw = (n, op) => { try { dz()?.graj?.(n, op); } catch {   } };
  const kumk = (g = .6) => { try { const d = dz(); if (!d?.ctx || (!d.offline && d.ctx.state !== 'running')) return; const c = d.ctx, tt = d.t(), w = d.glos({t: tt, g, dl: .5, lp: 900}); if (!w) return; const os = c.createOscillator(), os2 = c.createOscillator(), e = c.createGain(); os.type = 'triangle'; os2.type = 'sine'; os.frequency.setValueAtTime(95, tt); os.frequency.linearRampToValueAtTime(150, tt + .09); os.frequency.exponentialRampToValueAtTime(70, tt + .38); os2.frequency.setValueAtTime(34, tt); os2.frequency.linearRampToValueAtTime(52, tt + .12); e.gain.setValueAtTime(0, tt); e.gain.linearRampToValueAtTime(1, tt + .03); e.gain.setTargetAtTime(0, tt + .1, .09); os.connect(e); os2.connect(e); e.connect(w.we); os.start(tt); os2.start(tt); os.stop(tt + .5); os2.stop(tt + .5); } catch {   } };
  const pop = (g = .5) => { try { const d = dz(); if (!d?.ctx || (!d.offline && d.ctx.state !== 'running')) return; d.swist(d.t(), .22, g * .5, 400, 1700); } catch {   } };

   
  const B = {poz: A(gx, gy, gz), rotX: 0, rotZ: 0, rotY: atan2(uy, ux), sk: .0001, widac: false}, TO = {poz: A(gx, gy, gz), sk: .0001, gardlo: 0};
  const BS = .78, TS = .85, H = poz(.55, 0, .34);
  const zdjety = () => o.butP === false;
  const bootZapisz = () => { RK.but.position.copy(B.poz); RK.but.rotation.set(B.rotX, B.rotY, B.rotZ); RK.but.scale.setScalar(B.widac ? BS : .0001); };
  const ropuchaZapisz = () => { RK.ropucha.position.copy(TO.poz); RK.ropucha.scale.setScalar(TO.sk); RK.gardlo.scale.setScalar(1 + TO.gardlo); RK.ropucha.rotation.y = B.rotY; };
   
  const kamera = dt => {
    const pion = innerHeight > innerWidth, kp = pion ? 1.75 : 1, gP = A(o.x, o.y, o.z), cel = new T.Vector3(), poz2 = new T.Vector3();
    if (goni) { const d = runDir || U3; poz2.copy(gP).addScaledVector(d, -.9 * kp).addScaledVector(new T.Vector3(-d.z, 0, d.x), 1.2 * kp).setY(gP.y + .55 + .25 * (kp - 1)); cel.copy(gP).addScaledVector(d, .5).setY(gP.y + .2); }
    else { poz2.copy(G3).addScaledVector(U3, 1.0 * kp).addScaledVector(S3, .85 * kp).setY(G3.y + .55 + .3 * (kp - 1)); cel.copy(G3).addScaledVector(U3, .22).setY(G3.y + .22); if (t > 5.4 && t < 12) { const k = gl((t - 5.4) / 1.5) * (1 - gl((t - 11.8) / .6)); cel.lerp(H, .45 * k); cel.y += .08 * k; } }
    const g = teren(poz2.x + OX, OY - poz2.z); poz2.y = max(poz2.y, g + .16);
    if (!kamP_) { kamP_ = kam.position.clone(); kam.getWorldDirection(v); kamL_ = kam.position.clone().addScaledVector(v, 3); try { gra.rosliny?.aktualizuj?.(kam, true); } catch {   } }
    const k = 1 - exp(-dt * 3.2); kamP_.lerp(poz2, k); kamL_.lerp(cel, min(1, k * 1.4)); kam.position.copy(kamP_); kam.up.set(0, 1, 0); kam.lookAt(kamL_); const fov = mix(kam.fov, pion ? 53 : 36, 1 - exp(-dt * 2)); if (abs(kam.fov - fov) > .02) { kam.fov = fov; kam.updateProjectionMatrix(); } kam.updateMatrixWorld();
  };
  let kamP_ = null, kamL_ = null; const v = new T.Vector3();

  function zakoncz(ok) {
    if (koniec) return; koniec = true; stop?.(); stop = null; try { D().gora?.replaceChildren(); } catch {   }
    iskry.burst(...(w3v(o)), 18, {v: 1.2, zycie: .8}); RK.but.scale.setScalar(.0001); RK.ropucha.scale.setScalar(.0001); RK.guzik.scale.setScalar(C.guzik ? 1 : .0001);
    if (blok) { gra.zajeta = false; gra.obcaKamera = false; kam.fov = poczatekFov; kam.updateProjectionMatrix(); gra.kamera?.skocz?.(J.a); gra.nowyCien?.(); gra.st?.puscWszystko?.(); }
    o.reczny = false; C.koniecScenki(ok, o);
    if (ok) { zapis().z = z0 + 1; zapis().kiedy = Date.now(); zapisz(); C.naZlapanie?.(zapis().z); if (mapa && !gra.siwobrody.ma('krasnal')) gra.siwobrody.daj('krasnal');   if (pierwsza) setTimeout(() => pokazKarte(() => { gra.st?.puscWszystko?.(); }), 650); }
  }
  const w3v = q => { const p = A(q.x, q.y, q.z + .2); return [p.x, p.y, p.z]; };
  const przerwane = () => gra.Z || gra.dom?.wl || gra.stan === 'zawody' || gra.op?.zajeta || gra.op?.film || gra.kreator?.wl || (!blok && gra.zajeta) || gra.syrena?.siedzi;

   
  o.reczny = true; o.st = 'scena'; o.od = 1; o.butP = true; o.butL = true; o.glowaY = undefined; o.ofsY = 0; o.kat = atan2(uy, ux); poza('zaskoczony');
  if (blok) { gra.zajeta = true; gra.obcaKamera = true; gra.st?.puscWszystko?.(); J.a.tempo = 0; stop = warstwaPomin(() => { if (!koniec && blok) { iskry.burst(...w3v(o), 22); zakoncz(true); } }); }
  dzw('swist', {sila: .3});

  if (pierwsza) {
     
    na(.3, () => { o.butP = false; B.widac = true; B.poz.copy(poz(0, .03, .05)); pop(.3); });
    na(1.0, () => { mowi(SCENKA.prosba, 'prosi'); poza('prosi'); });
    na(5.6, () => { mowi(SCENKA.zobacz, 'zdziwienie'); poza('wskazuje'); });
    na(8.3, () => { kum = 1; kumk(.7); pop(.4); poza('zaskoczony'); });
    na(9.4, () => { kumk(.55); poza('wskazuje'); });
    na(10.9, () => { poza('stoi'); });
    na(11.7, () => poza('lapie'));
    na(12.55, () => { B.widac = false; o.butP = true; iskry.burst(...w3v({x: gx, y: gy, z: gz + .05}), 16, {v: 1}); dzw('brzek', {sila: .25, x: gx, y: gy}); poza('macha'); });
    if (mapa) { na(12.7, () => { mowi(DOPISEK[0], 'radosc'); poza('macha'); }); na(15.1, () => { mowi(DOPISEK[1], 'radosc'); poza('wskazuje'); }); na(15.6, () => { gra.siwobrody.daj('krasnal'); iskry.burst(...w3v({x: gx, y: gy, z: gz + .5}), 20, {v: 1}); dzw('brzek', {sila: .2, x: gx, y: gy}); }); }
    na(13.2 + dm * (mapa ? 1.9 : 0), () => { goni = {x: gx - ux * 2.8, y: gy - uy * 2.8, l: 2.8}; runDir = U3.clone().negate(); poza('bieg'); o.glowaY = 0; });
  } else {
    const R = REAKCJE[(z0 - 1) % REAKCJE.length]; na(.05, () => { mowi(mapa ? DOPISEK[0] : R.tekst, 'radosc'); poza('zaskoczony'); }); na(1.0, () => poza(R.guzik && !mapa ? 'wskazuje' : 'macha'));
    if (mapa) { na(2.5, () => { mowi(DOPISEK[1], 'radosc'); poza('wskazuje'); }); na(3.0, () => { gra.siwobrody.daj('krasnal'); iskry.burst(...w3v({x: gx, y: gy, z: gz + .5}), 20, {v: 1}); dzw('brzek', {sila: .2, x: gx, y: gy}); }); }
    if (R.guzik && !mapa) na(1.1, () => { C.guzik = {x: gx + ux * .5, y: gy + uy * .5, z: 0, t: 0, zycie: 24, y0: 0}; C.guzik.z = teren(C.guzik.x, C.guzik.y); C.guzik.hop = 0; pop(.2); });
    na(3.2 + dm * 1.5, () => { iskry.burst(...w3v(o), 28, {v: 1.4}); poza('stoi'); dzw('brzek', {sila: .2, x: gx, y: gy}); tonie = true; });
  }
  let tonie = false, tT = 0, kon = pierwsza ? 99 : 4.1;

  const S = {blok, przerwij() { zakoncz(false); }, get abort() { return false; }, get ukryjKr() { return false; },
    krok(dt, p) {
      if (koniec) return; if (przerwane()) return zakoncz(false); t += dt; o.tPoza += dt; o.t = t; while (zd.length && zd[0][0] <= t) zd.shift()[1]();
      if (pierwsza) {
         
        if (t > .3 && t < .95) { const u = (t - .3) / .65, a = poz(0, .03, .05), b = H; B.poz.set(mix(a.x, b.x, gl(u)), mix(a.y, b.y, gl(u)) + sin(u * PI) * .28, mix(a.z, b.z, gl(u))); B.rotZ = u * PI * 2; }
        else if (t >= .95 && t < 10.9) { B.poz.copy(H); B.poz.y += sin(t * 2.2) * .012 + (t > 5.6 && t < 9 ? gl((t - 5.6) / .8) * .1 : 0); B.rotZ = (t > 8.3 && t < 10.9 ? sin(t * 18) * .05 : 0) + (t > 5.6 ? .25 * gl((t - 5.6) / .8) : 0); }
        else if (t >= 10.9 && t < 12.55) { const u = (t - 10.9) / 1.65, a = H, b = poz(.12, 0, .2); B.poz.set(mix(a.x, b.x, u), mix(a.y, b.y, u) + 4 * 1.3 * u * (1 - u), mix(a.z, b.z, u)); B.rotZ = u * PI * 4; }
         
        if (t >= 8.3 && t < 10.9) { const u = (t - 8.3) / .45; TO.sk = TS * (u < 1 ? max(.05, odb(u)) : 1); TO.poz.copy(B.poz); TO.poz.y += .17 * BS; TO.gardlo = .25 * sin(t * 15) * (t < 10.6 ? 1 : 0); }
        else if (t >= 10.9 && t < 11.9) { const u = (t - 10.9) / 1.0, a = H.clone().setY(H.y + .15), b = poz(.7, 1.15, .02); TO.poz.set(mix(a.x, b.x, u), mix(a.y, b.y, u) + 4 * .55 * u * (1 - u), mix(a.z, b.z, u)); TO.sk = TS; TO.gardlo = 0; if (u > .97 && !bootR.d) { bootR.d = 1; kumk(.45); } }
        else if (t >= 12.8 && t < 13.5) { const u = (t - 12.8) / .7, a = poz(.7, 1.15, .02), b = poz(.2, 2.6, .02); TO.poz.set(mix(a.x, b.x, u), mix(a.y, b.y, u) + 4 * .4 * u * (1 - u), mix(a.z, b.z, u)); TO.sk = TS * (u > .8 ? 1 - (u - .8) / .2 : 1); }
        else if (t >= 13.5) TO.sk = .0001;
         
        if (t > 11.7 && t < 12.55) o.ofsY = 0; if (goni) { const dx = goni.x - o.x, dy = goni.y - o.y, l = hypot(dx, dy), sp = max(4.3, goni.l / 2.0); if (l > .05) { const s = min(l, sp * dt); o.x += dx / l * s; o.y += dy / l * s; o.faza += dt * 14; const a = atan2(dy, dx); let r = a - o.kat; r = atan2(sin(r), cos(r)); o.kat += r * (1 - exp(-dt * 14)); o.z = teren(o.x, o.y); } else if (!tonie) { tonie = true; tT = 0; poza('stoi'); iskry.burst(...w3v(o), 44, {v: 1.9, zycie: 1.2}); dzw('brzek', {sila: .3, x: o.x, y: o.y}); goni.l = 0; } }
        else if (t > 8.3 && t < 11.7) { o.glowaY = undefined; }
        if (tonie) { tT += dt; o.ofsY = -gl(tT / .55) * .5; if (tT > .6) { kon = 0; } if (tT > 1.0) return zakoncz(true); }
      } else {
        const R = REAKCJE[(z0 - 1) % REAKCJE.length]; if (tonie) { tT += dt; o.ofsY = -gl(tT / .5) * .5; if (tT > .55) return zakoncz(true); } if (C.guzik) { const g = C.guzik;   }
      }
       
      C.rek = true; if (pierwsza) { bootZapisz(); ropuchaZapisz(); RK.guzik.scale.setScalar(.0001); RK.czubek.scale.setScalar(.0001); } else { RK.but.scale.setScalar(.0001); RK.ropucha.scale.setScalar(.0001); }
      C.rysuj(dt); if (blok) kamera(dt);
    }};
  return S;
}
