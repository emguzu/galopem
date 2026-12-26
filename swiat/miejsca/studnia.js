 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as St from '../styl.js';
import {M} from '../mapa.js';
import {Zbior, RAD, sin, cos, PI, hypot, min, max} from './baza.js';
import {zeroSiatka} from './kuznia.js';
const O = M.obiekty.find(o => o.typ === 'pompa') || {x: 143.8, y: 174.1}, KAT = -20, C = cos(KAT * RAD), S = sin(KAT * RAD), naPlan = (x, y) => [O.x + x * C - y * S, O.y + x * S + y * C];
export const POMPA = {p: [O.x, O.y], kat: KAT * RAD, koryto: naPlan(1.35, .1), stoi: naPlan(-.15, 1.02), katStoi: (KAT - 75) * RAD, kon: naPlan(2.5, -1.35), katKon: (KAT + 150) * RAD, wiadro: [...naPlan(.47, 0), 0]};
const ZEL = '#3d4a4c', BAL = '#7a6248'; let dzw = null, stru = null, zero = null, bly = null, g0 = 0, ruch = 0, blask = 0, wyn = 0;
export const pompuj = () => { ruch = 1; }, ustawBlask = v => { blask = v; }, pokazZero = u => { wyn = u; };
export default function (H) {
  g0 = max(H(O.x, O.y), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => H(...naPlan(a * .8, b * .8)))) + .02; const z = new Zbior('studnia', {zasieg: 120, bliz: 20, prog: 28}); z.grunt(g0 - .1, .4, .6); POMPA.wiadro[2] = g0 + .3;
  z.w(O.x, O.y, g0, KAT, () => {
    z.plama(0, 0, 1.05, 1.05, 0, .6); for (const s of [-1, 1]) { z.belka([-.95, s * .8, .06], [.95, s * .8, .06], .17, {c: BAL, kon: '#a98c62'}); z.belka([s * .8, -.95, .13], [s * .8, .95, .13], .15, {c: BAL, kon: '#a98c62'}); }  
    z.box(0, 0, .02, 1.45, 1.45, .02, {c: '#241c22'}); z.osobno(() => { for (let i = 0; i < 7; i++) { if (i === 5) continue; z.box(z.los(-.02, .02), -.63 + i * .21, .1, 1.62, .185, .045, {c: i % 2 ? '#94785a' : '#86694c', t: 'belka', spod: 1}); } }, () => z.box(0, 0, .1, 1.6, 1.5, .045, {c: '#8a6e52', t: 'deski'}));  
    z.tocz(0, 0, .14, [[.17, 0], [.17, .05], [.1, .09], [.085, .55], [.115, .58], [.115, .66], [.095, .7], [.1, .98], [.13, 1.02], [.13, 1.07], [.06, 1.13], [.03, 1.22], [0, 1.24]], 12, {c: ZEL, t: 'metal'}); z.rura([[.06, 0, .82], [.3, 0, .84], [.44, 0, .78], [.47, 0, .66]], [.06, .055, .05, .055], 8, {c: ZEL, t: 'metal'}); z.box(-.12, 0, 1.0, .1, .06, .16, {c: ZEL});
    z.tocz(.47, 0, .145, [[.13, 0], [.175, .3], [.185, .32]], 12, {c: '#9c7750', t: 'deski'}); for (const q of [.05, .22]) z.tocz(.47, 0, .145 + q, [[.14 + q * .15, 0], [.144 + q * .15, .03]], 12, {c: '#565260'}); z.tocz(.47, 0, .4, [[.158, 0], [0, .004]], 12, {c: '#6fa3ad'}); z.blisko(() => z.rura([[.47, -.18, .45], [.55, -.12, .3], [.62, 0, .24], [.55, .12, .3], [.47, .18, .45]], .01, 4, {c: '#565260'}));
    const h = H(...POMPA.koryto) - g0; z.w(1.42, 0, h, 90, () => { z.box(0, 0, .1, 1.5, .5, .36, {c: '#9b9086', t: 'kamien', zw: [1.04, 1.08], pom: 'g'}); z.box(0, 0, .1, 1.3, .34, .28, {c: '#5f8f97'}); for (const s of [-1, 1]) { z.box(0, s * .235, .44, 1.56, .08, .04, {c: '#aaa096', t: 'kamien'}); z.box(s * .74, 0, .44, .08, .5, .04, {c: '#aaa096', t: 'kamien'}); z.box(s * .5, 0, -.05, .22, .46, .16, {c: '#857c74', t: 'kamien'}); } z.plama(0, 0, .85, .38, 0, .7); });
    z.kol(0, 0, .5).kol(1.42, .5, .3).kol(1.42, -.5, .3).kol(1.42, 0, .3).kol(.47, 0, .26);
  });
  const D = M.obiekty.find(o => o.typ === 'drogowskaz'), d = D && new Zbior('drogowskaz', {zasieg: 90, bliz: 16, prog: 26}); if (d) { const h = H(D.x, D.y); d.grunt(h, .4, .6); d.w(D.x, D.y, h, D.kat || 0, () => { d.plama(0, 0, .42, .46, 0, .7); d.tocz(0, 0, -.1, [[.3, 0], [.27, .4], [.25, .85], [.2, 1.05], [.1, 1.13], [0, 1.14]], 7, {c: '#a39c94', t: 'kamien', plaskie: 1, sp: [.62, 1.1]}); for (const L of [[[-.13, .9], [.12, .9]], [[.05, .96], [.13, .9], [.05, .84]]]) d.rura(L.map(([a, b]) => [.17, a, b]), .012, 4, {c: '#5d5762'}); }); }
  const grupa = new T.Group(); grupa.position.set(O.x - OX, g0, OY - O.y); grupa.rotation.y = KAT * RAD; grupa.name = 'pompa'; grupa.userData.styl = false; const m = St.malowany({name: 'pompa', color: '#4a585a', przestrzen: 'obiekt'});
  dzw = new T.Group(); dzw.position.set(-.13, 1.12, 0); { const a = new T.Mesh(new T.CylinderGeometry(.018, .024, .78, 7).rotateZ(PI / 2).translate(-.3, 0, 0), m), b = new T.Mesh(new T.SphereGeometry(.04, 8, 6).translate(-.69, 0, 0), m); dzw.add(a, b); } dzw.rotation.z = .55;
  stru = new T.Mesh(new T.CylinderGeometry(.028, .02, .3, 7).translate(0, -.15, 0), St.malowany({name: 'pompa_woda', color: '#a8d4da', przestrzen: 'obiekt', emissive: '#4d8f9c', emissiveIntensity: .35})); stru.position.set(.47, .68, 0); stru.visible = false;
  zero = zeroSiatka(1.15); zero.visible = false;  bly = new T.Mesh(new T.PlaneGeometry(.5, .5), new T.ShaderMaterial({transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: {v: {value: 0}, t: {value: 0}}, vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.); q.xy+=position.xy; q.z+=.2; gl_Position=projectionMatrix*q; }', fragmentShader: 'varying vec2 u; uniform float v,t; void main(){ vec2 a=abs(u); float g=pow(max(0.,1.-sqrt(a.x)-sqrt(a.y)*1.05+.18),1.6)+.35*pow(max(0.,1.-length(u)),3.); gl_FragColor=vec4(1.,.82,.4,g*v*(.75+.25*sin(t*5.))); }'})); bly.position.set(.47, .45, 0); bly.visible = false; bly.userData.styl = false; bly.renderOrder = 14;
  grupa.add(dzw, stru, zero, bly); const k = new T.Vector3(); let t = 0;
  return {siatki: [z, ...(d ? [d] : []), grupa], aktualizuj(dt, kam) { kam.getWorldPosition(k); grupa.visible = hypot(k.x - grupa.position.x, k.z - grupa.position.z) < 55; if (!grupa.visible) return; t += dt; if (ruch > 0) ruch = max(0, ruch - dt / .62); const f = 1 - ruch; dzw.rotation.z = .55 - (ruch ? sin(f * PI) * 1.05 : 0); stru.visible = ruch > 0 && f > .12; if (stru.visible) stru.scale.set(1, min(1, (f - .12) * 6), 1); bly.visible = blask > 0; bly.material.uniforms.v.value = blask; bly.material.uniforms.t.value = t; zero.visible = wyn > 0; if (wyn > 0) { zero.position.set(.47, .42 + wyn * .82, 0); zero.rotation.y = t * 1.6; bly.position.y = zero.position.y; } else bly.position.y = .45; }};
}
