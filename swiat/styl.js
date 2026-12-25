


import * as T from '../lib/three.module.js';
import {gotowiec, klucz} from './wypiek.js';
export const PALETY = await (await fetch(new URL('palety.json', import.meta.url))).json(); delete PALETY._opis;


const losy = z => () => (z = Math.imul(z, 48271) % 2147483647, (z & 0x7fffffff) / 2147483647);
const plotno = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', {willReadFrequently: true})]; };


function rysujPedzel(N = 512) {
  const los = losy(41), out = new Uint8Array(N * N * 4);
  const warstwa = (rysuj, k) => {
    const [, g] = plotno(N); g.fillStyle = '#808080'; g.fillRect(0, 0, N, N); rysuj(g);
    const d = g.getImageData(0, 0, N, N).data, H = new Uint32Array(256), M = new Uint8Array(256); let s = 0;
    for (let i = 0; i < N * N; i++) H[d[i * 4]]++;
    for (let i = 0; i < 256; i++) { M[i] = Math.round((s + H[i] / 2) / (N * N) * 255); s += H[i]; }
    for (let i = 0; i < N * N; i++) out[i * 4 + k] = M[d[i * 4]];
  };
  const pociagniecia = (ile, dl, gr) => g => { for (let i = 0; i < ile; i++) {
    const x = los() * N, y = los() * N, a = (los() - .5) * .9 + (los() < .18 ? 1.2 : 0), L = dl * (.5 + los()), W = gr * (.6 + los() * .8), ton = los(), wl = Math.max(5, W / 1.7 | 0), kr = (los() - .5) * .5 * L;
    const wlosy = Array.from({length: wl}, (_, j) => ({o: ((j + .5) / wl - .5) * W, p: los() * .22, k: 1 - los() * .45, t: Math.max(0, Math.min(1, ton + (los() - .5) * .35)), al: los() < .2 ? 0 : .35 + los() * .55}));
    for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) {
      if (Math.abs(x + dx - N / 2) > N / 2 + L || Math.abs(y + dy - N / 2) > N / 2 + L) continue;
      g.save(); g.translate(x + dx, y + dy); g.rotate(a); g.lineCap = 'round';
      for (const q of wlosy) { const t = q.t * 255 | 0; g.strokeStyle = `rgba(${t},${t},${t},${q.al})`; g.lineWidth = W / wl * 1.5; g.beginPath(); g.moveTo(-L / 2 + q.p * L, q.o); g.quadraticCurveTo(0, q.o + kr * .3, -L / 2 + q.k * L, q.o); g.stroke(); }
      g.restore();
    }
  } };
  warstwa(pociagniecia(1500, 62, 13), 0); warstwa(pociagniecia(420, 150, 34), 1); warstwa(pociagniecia(130, 280, 78), 2);
  warstwa(g => { for (let s = 0; s < 4; s++) for (let i = 0; i < 90 * 2 ** s; i++) {
    const r = 90 / 1.8 ** s * (.5 + los()), x = los() * N, y = los() * N, t = los() < .5 ? 0 : 255;
    for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) { const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); q.addColorStop(0, `rgba(${t},${t},${t},${.3 / (1 + s * .3)})`); q.addColorStop(1, `rgba(${t},${t},${t},0)`); g.fillStyle = q; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); }
  } }, 3);
  return out;
}
export const kluczPedzla = klucz(rysujPedzel.toString(), losy.toString()), daneP = {dane: await gotowiec(new URL('pedzel.bin', import.meta.url), kluczPedzla)}; export const pedzelDane = () => daneP.dane || (daneP.dane = rysujPedzel());
function zrobPedzel(N = 512) {
  const t = new T.DataTexture(pedzelDane(), N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
let kepa;

export function teksturaLisci() {
  if (kepa) return kepa; const N = 256, [, g] = plotno(N), los = losy(77);
  for (let i = 0; i < 150; i++) {
    const f = i / 150, a = los() * 6.283, r = Math.sqrt(los()) * N * .37 * (1.12 - f * .25), j = 168 + f * 60 + los() * 28 | 0, L = 13 + los() * 12, W = 5 + los() * 5;
    g.save(); g.translate(N / 2 + Math.cos(a) * r, N / 2 + Math.sin(a) * r); g.rotate(a + (los() - .5) * 1.8); g.fillStyle = `rgb(${j},${j},${j})`; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(0, -W * 1.6, L, 0); g.quadraticCurveTo(0, W * 1.6, -L, 0); g.fill(); g.restore();
  }
  const d = g.getImageData(0, 0, N, N).data; for (let i = 0; i < N * N; i++) if (!d[i * 4 + 3]) d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 190;
  kepa = new T.DataTexture(new Uint8Array(d.buffer), N, N, T.RGBAFormat); kepa.colorSpace = T.SRGBColorSpace; kepa.magFilter = T.LinearFilter; kepa.minFilter = T.LinearMipmapLinearFilter; kepa.generateMipmaps = true; kepa.anisotropy = 2; kepa.needsUpdate = true; return kepa;
}


const LAMP = 4, K = () => ({value: new T.Color()}), F = (v = 0) => ({value: v});
export const U = {
  uPedzel: {value: zrobPedzel()}, uCzas: F(), uSlonce: {value: new T.Vector3(.4, .6, .5)}, uSwiatlo: K(), uPolcien: K(), uCienG: K(), uCienD: K(), uMono: F(.2), uObrys: K(),
  uNGora: K(), uNSrodek: K(), uNDol: K(), uPoswiata: K(), uPoswMoc: F(1), uChm: K(), uChmC: K(), uChmIle: F(.5), uGwiazdy: F(), uTarcza: F(1),
  uMgla: K(), uMglaP: {value: new T.Vector4()}, uMglaY: F(), uLisA: K(), uLisB: K(), uLisC: K(), uLisMoc: F(), uTrawa: K(), uTrawaMoc: F(), uOkna: K(), uSnopy: K(), uPyl: K(), uOpA: K(), uOpB: K(), uOpad: F(), uWodaP: K(), uWodaG: K(), uBlask: F(1), uNasyc: F(1), uT0: K(), uT1: K(), uT2: K(), uTon: {value: new T.Vector4(.5, 1.2, .16, 1)}, uGleb: F(.6), uDroga: F(.25), uBohater: {value: new T.Vector4(.7,.4,1.,.35)}, uWin: {value: new T.Vector4(.5, .5, .5, 1)}, uEkran: {value: new T.Vector3(1/1344, 1/756, 1)}, uTarczaR: F(.9984), uCiag: F(0), uPlamy: F(0), uTarczaK: K(), uSmugi: F(1.2), uPasma: F(0), uEfB: K(), uEfT: K(), uEfG: K(), uKresk: F(0), uSnIle: F(0), uZnak: F(.2),
  uJezP: {value: new T.Vector4(0, -999, 0, 0)}, uJezK: {value: new T.Vector3(1, 0, 0)},
  uWiatr: {value: new T.Vector3(.8, .6, 1)},
  uPoszarp: F(1), uDetal: F(1), uCienZasieg: F(140), uLampN: F(0),
  uLampP: {value: Array.from({length: LAMP}, () => new T.Vector4(0, -999, 0, 1))}, uLampK: {value: Array.from({length: LAMP}, () => new T.Color(0))},
};

const kol = (c, m = 1) => new T.Color(c).multiplyScalar(m);
const TON0 = {ciemny: '#1c1a22', sredni: '#7a7068', jasny: '#f0e4cc', sila: 0, kontrast: 1, os: .2, jasnosc: 1, winieta: [.5, .5, 0, 1], bohater: [0, 1, 1, 1]}; // palety bez 'ton' (stajnia, opowiesc) wygladaja jak dawniej
function przelicz(p) { p = {...p, ton: {...TON0, ...p.ton}};
  const a = p.slonce.az * Math.PI / 180, h = p.slonce.wys * Math.PI / 180, n = p.niebo, m = p.mgla;
  return {
    uSlonce: new T.Vector3(Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h)), uSwiatlo: kol(p.slonce.kolor, p.slonce.moc), uPolcien: kol(p.polcien.kolor, p.polcien.moc),
    uCienG: kol(p.cien.gora, p.cien.moc), uCienD: kol(p.cien.dol, p.cien.moc), uMono: p.cien.mono, uObrys: kol(p.obrys.kolor, p.obrys.moc),
    uNGora: kol(n.gora), uNSrodek: kol(n.srodek), uNDol: kol(n.dol), uPoswiata: kol(n.poswiata), uPoswMoc: n.moc, uChm: kol(n.chmury), uChmC: kol(n.chmuryCien), uChmIle: n.zachmurzenie, uGwiazdy: n.gwiazdy, uTarcza: n.tarcza,
    uMgla: kol(m.kolor), uMglaP: new T.Vector4(m.start, m.gestosc, m.nisko, 1 / m.wysokosc), uMglaY: m.poziom,
    uLisA: kol(p.liscie.a), uLisB: kol(p.liscie.b), uLisC: kol(p.liscie.c), uLisMoc: p.liscie.moc, uTrawa: kol(p.trawa.kolor), uTrawaMoc: p.trawa.moc,
    uOkna: kol(p.okna.kolor, p.okna.moc), uSnopy: kol(p.snopy.kolor, p.snopy.moc), uPyl: kol(p.pyl.kolor, p.pyl.moc), uOpA: kol(p.opad.a), uOpB: kol(p.opad.b), uOpad: p.opad.moc,
    uWodaP: kol(p.woda.plytka), uWodaG: kol(p.woda.gleboka), uBlask: p.woda.blask, uNasyc: p.obraz.nasycenie, uT0: kol(p.ton.ciemny), uT1: kol(p.ton.sredni), uT2: kol(p.ton.jasny), uTon: new T.Vector4(p.ton.sila, p.ton.kontrast, p.ton.os, p.ton.jasnosc), uGleb: p.cien.glebia ?? 1, uCiag: p.liscie.ciag ?? 0, uPlamy: p.cien.plamy ?? 0, uDroga: p.cien.droga ?? 0, uBohater: new T.Vector4(...(p.ton.bohater || [.7, .35, 1.1, .3])), uTarczaK: kol(p.niebo.tarczaK || p.niebo.poswiata, p.niebo.tarczaK ? 1 : 1.25), uWin: new T.Vector4(...p.ton.winieta), uTarczaR: Math.cos((p.niebo.promien || 2.2) * Math.PI / 180),
    uSmugi: n.smugi ?? 1.2, uPasma: m.pasma ?? 0, uKresk: p.ton.kreski ?? 0, uSnIle: p.snopy.ile ?? 0, uZnak: p.cien.znaki ?? .2, uEfB: kol(p.efekty?.blysk || n.poswiata), uEfT: kol(p.efekty?.tusz || '#1c1218'), uEfG: kol(p.efekty?.grudki || '#2e1c18'),
  };
}
let cel = null, zrodlo = null, przejscie = null;
const zdjecie = () => { const o = {}; for (const k in cel.p) { const v = U[k].value; o[k] = v?.clone ? v.clone() : v; } return o; };

function lukiem(a, b, t, v) { const A = Math.atan2(a.x, -a.z), h = Math.asin(a.y) * (1 - t) + Math.asin(b.y) * t; let d = Math.atan2(b.x, -b.z) - A; d -= Math.round(d / 6.28318531) * 6.28318531; const q = A + d * t; v.set(Math.sin(q) * Math.cos(h), Math.sin(h), -Math.cos(q) * Math.cos(h)); }
let JAKOSC = 'wysoka';

export function ustawPalete(nazwa, t = 1, zNazwy) {
  const dane = typeof nazwa === 'string' ? PALETY[nazwa] : nazwa; if (!dane) throw new Error('Nie ma palety: ' + nazwa);
  if (!cel || cel.nazwa !== nazwa) { const p = przelicz(dane); zrodlo = cel ? zdjecie() : p; cel = {nazwa, p, L: dane.lampy}; }
  if (zNazwy) zrodlo = przelicz(PALETY[zNazwy]);
  t = Math.max(0, Math.min(1, t));
  for (const k in cel.p) { const a = zrodlo[k], b = cel.p[k], u = U[k]; if (typeof b === 'number') u.value = a + (b - a) * t; else { u.value.copy(a).lerp(b, t); if (k === 'uSlonce') lukiem(a, b, t, u.value); } }
  if (t > 0 && t < 1) { const d = Math.acos(Math.max(-1, Math.min(1, zrodlo.uSlonce.dot(cel.p.uSlonce)))); U.uTarcza.value *= 1 - Math.sin(Math.PI * t) * Math.min(1, Math.max(0, d - .15) * 1.6); }
  if (JAKOSC === 'niska') U.uWin.value.set(.5, .5, 0, 1);
  odswiezSwiatla(); return nazwa;
}

export function przejdzDo(nazwa, sekundy = 4) { if (cel?.nazwa === nazwa) return; ustawPalete(nazwa, 0); przejscie = {nazwa, s: sekundy, t: 0}; }
export const paletaTeraz = () => cel?.nazwa;
const _lk = new T.Color();

export function lampa(i, poz, kolor = '#ff9a3c', promien = 12, moc = 2) { if (!poz || !moc) { U.uLampK.value[i].setRGB(0, 0, 0); U.uLampN.value = U.uLampK.value.reduce((n, k, j) => k.r + k.g + k.b > 0 ? j + 1 : n, 0); return; } const L = cel?.L; U.uLampP.value[i].set(poz.x, poz.y, poz.z, promien * (L?.promien ?? 1)); U.uLampK.value[i].set(kolor); if (L) U.uLampK.value[i].lerp(_lk.set(L.kolor), L.ciag); U.uLampK.value[i].multiplyScalar(moc * (L?.moc ?? 1)); U.uLampN.value = U.uLampK.value.reduce((n, k, j) => k.r + k.g + k.b > 0 ? j + 1 : n, 0); }


const G_UNI = Object.entries(U).filter(([k]) => !['uLampP', 'uLampK', 'uPedzel'].includes(k)).map(([k, {value: v}]) => `uniform ${typeof v === 'number' ? 'float' : v.isColor || v.isVector3 ? 'vec3' : 'vec4'} ${k};`).join('\n') + '\nuniform sampler2D uPedzel;';
const G_NIEBO = `
vec3 nieboGrad(vec3 d){
  float h=max(d.y,0.); vec3 k=mix(uNDol,uNSrodek,smoothstep(0.,.22,h)); k=mix(k,uNGora,smoothstep(.16,.75,h));
  float s=max(dot(d,uSlonce),0.), s2=s*s, s4=s2*s2, s8=s4*s4, s32=s8*s8; s32*=s32; return k+uPoswiata*uPoswMoc*(s4*s2*.22+s32*s8*.3);
}

const vec3 LU=vec3(.2126,.7152,.0722);
vec3 tonuj(vec3 k, float ile){
  k=max(vec3(1e-4),mix(vec3(dot(k,LU)),k,uNasyc)); float l=dot(k,LU), c=uTon.w*uTon.z*pow(l/uTon.z,uTon.y); c=min(c,.62+(c-.62)*.42);
  float l1=dot(uT1,LU); vec3 g=c<l1?mix(uT0,uT1,smoothstep(0.,l1,c)):mix(uT1,uT2,smoothstep(l1,dot(uT2,LU),c)); c+=dot(uT0,LU)*(1.-smoothstep(0.,.12,c)); g*=c/max(dot(g,LU),1e-3); return mix(k*(c/l),g,uTon.x*max(ile,1.-smoothstep(.0,.05,c)));
}
#ifdef PED_OBIEKT
vec3 nasyc(vec3 k){ return tonuj(k*uBohater.z,uBohater.w); }
#else
vec3 nasyc(vec3 k){ return tonuj(k,1.); }
#endif
vec3 winieta(vec3 k){
#ifdef TANIO
  return k;
#endif
  vec2 e=(gl_FragCoord.xy*uEkran.xy-uWin.xy)*vec2(1.,.8); return k*mix(uWin.w,1.-uWin.z,smoothstep(.12,.72,length(e))); }

vec3 zamglij(vec3 k, vec3 P){
  vec3 v=P-cameraPosition; float d=length(v); vec3 r=v/max(d,.001); float q=uMglaP.w, dy=clamp(v.y*q,-30.,30.), a=exp(clamp(-(cameraPosition.y-uMglaY)*q,-6.,3.)), c=abs(dy)<.01?1.:(1.-exp(-dy))/dy;
  float o=max(d-uMglaP.x,0.)*uMglaP.y+max(d-uMglaP.x*.35,0.)*uMglaP.z*a*min(c,8.);
  o=1.-exp(-o); if(o<.003) return k;
  vec3 km=mix(uMgla,nieboGrad(normalize(vec3(r.x,max(r.y,0.)*.6+.02,r.z))),smoothstep(60.,420.,d)*.85+.15); return mix(k,km,o);
}`;
const G_WIATR = `
vec3 podmuch(vec3 p, float w, vec3 faza){
  float f=dot(faza.xz,uWiatr.xy)*.12, s=sin(uCzas*1.1-f)*.6+sin(uCzas*2.3-f*2.1+faza.x)*.25+.35, d=uWiatr.z*w*.28; vec2 k=uWiatr.xy*s*uWiatr.z*w;
  return p+vec3(k.x+sin(uCzas*5.1+p.x*2.7+p.y*3.1)*d*.35, -abs(s)*w*.12*uWiatr.z+sin(uCzas*4.3+p.z*2.9+p.x)*d*.25, k.y+cos(uCzas*4.7+p.z*2.3+p.y*2.7)*d*.35);
}`;
const v3 = x => (Math.round(x * 1e4) / 1e4).toFixed(4);


const W_NAGL = `varying vec3 vPed; varying vec3 vSw; varying float vLos;
uniform vec3 uWiatr; uniform float uCzas;
#ifdef KONTUR
attribute vec3 nKontur; uniform float uGrubosc;
#endif
${G_WIATR}`;
const W_POZ = `
vec4 pSw=vec4(transformed,1.);
#ifdef USE_BATCHING
pSw=batchingMatrix*pSw;
#endif
#ifdef USE_INSTANCING
pSw=instanceMatrix*pSw;
vec3 kotw=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz;
#else
vec3 kotw=modelMatrix[3].xyz;
#endif
pSw=modelMatrix*pSw; vLos=fract(sin(dot(floor(kotw.xz*4.),vec2(12.989,78.233)))*43758.5453);
#ifdef PED_OBIEKT
vPed=position*PED_OBIEKT;
#else
vPed=pSw.xyz;
#endif
#ifdef WIATR
{ float wg=smoothstep(WIATR_OD,WIATR_DO,position.y); pSw.xyz=podmuch(pSw.xyz,wg*WIATR,kotw); }
#endif`;
const latajWierzcholki = vs => vs.replace('#include <common>', '#include <common>\n' + W_NAGL).replace('#include <project_vertex>', W_POZ + `
#ifdef KONTUR
{ vec3 nk=nKontur;
#ifdef USE_SKINNING
nk=(skinMatrix*vec4(nk,0.)).xyz;
#endif
#ifdef USE_INSTANCING
nk=mat3(instanceMatrix)*nk;
#endif
nk=normalize(mat3(modelMatrix)*nk); float od=distance(pSw.xyz,cameraPosition), nier=.62+.38*sin(vPed.x*9.+vPed.y*13.+sin(vPed.z*11.)*2.);
float gr=uGrubosc/.015*od*.0075*min(1.,1.3*projectionMatrix[1][1]/projectionMatrix[0][0])/projectionMatrix[1][1]*(1.+.9*max(0.,-nk.y)); pSw.xyz+=nk*min(gr,.05+od*.004)*(.7+.45*sin(vPed.x*5.+vPed.y*7.+sin(vPed.z*6.)*2.))*(1.-smoothstep(60.,110.,od)); }
#endif
vSw=pSw.xyz; vec4 mvPosition=viewMatrix*pSw; gl_Position=projectionMatrix*mvPosition;`).replace('#include <worldpos_vertex>', 'vec4 worldPosition=pSw;');


const F_KOD = `
uniform vec3 diffuse; uniform vec3 emissive; uniform float opacity; uniform float uRim;
varying vec3 vPed; varying vec3 vSw; varying float vLos; varying vec3 vViewPosition;
${G_UNI}
uniform vec4 uLampP[${LAMP}]; uniform vec3 uLampK[${LAMP}];
#include <common>
#include <packing>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <shadowmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
${G_NIEBO}
#define CIEN(u) step(s.z,unpackRGBAToDepth(textureLod(directionalShadowMap[0],u,0.)))
float cienMapa(vec2 dr){
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  if(!receiveShadow) return 1.;
  vec4 c=vDirectionalShadowCoord[0]; vec3 s=c.xyz/c.w; s.z+=directionalLightShadows[0].shadowBias; vec2 kr=smoothstep(.5,.44,abs(s.xy-.5)); float w=kr.x*kr.y; if(w<=0.||s.z>1.) return 1.;
  vec2 R=directionalLightShadows[0].shadowMapSize, p=(s.xy+dr/uCienZasieg)*R-.5, f=fract(p), b=(floor(p)+.5)/R, e=1./R;
  #ifdef TANIO
  return mix(1.,CIEN(s.xy+dr/uCienZasieg),w);
  #endif
  vec3 dk=vSw-cameraPosition; if(dot(dk,dk)>1100.) return mix(1.,CIEN(s.xy+dr/uCienZasieg),w);
  float a=CIEN(b), g=CIEN(b+vec2(e.x,0.)), h=CIEN(b+vec2(0.,e.y)), i=CIEN(b+e);
  return mix(1.,mix(mix(a,g,f.x),mix(h,i,f.x),f.y),w);
#else
  return 1.;
#endif
}

vec4 pedzel(vec3 p, vec3 n){
#ifdef TANIO
  vec3 q=abs(n); vec2 u=q.y>max(q.x,q.z)?p.xz:q.x>q.z?p.zy:p.xy; return texture2D(uPedzel,u*.125)-.5;
#else
  vec3 dk=vSw-cameraPosition; float d2=max(dot(dk,dk),.01), po=.5*log2(d2*4356.*uEkran.y*uEkran.y/max(abs(dot(dk,n))*inversesqrt(d2),.15));
  #ifdef PED_OBIEKT
  po+=log2(PED_OBIEKT);
  #endif
  #ifndef PED_OBIEKT
  if(d2>530.){ vec3 q=abs(n); vec2 u=q.y>max(q.x,q.z)?p.xz:q.x>q.z?p.zy:p.xy; return textureLod(uPedzel,u*.125,.5*log2(d2*4356.*uEkran.y*uEkran.y))-.5; }
  #endif
  vec3 w=n*n; w*=w; w/=w.x+w.y+w.z; vec4 s=vec4(0.); if(w.x>.02) s+=(textureLod(uPedzel,p.zy*.125,po)-.5)*w.x; if(w.y>.02) s+=(textureLod(uPedzel,p.xz*.125,po)-.5)*w.y; if(w.z>.02) s+=(textureLod(uPedzel,p.xy*.125,po)-.5)*w.z; return s/sqrt(dot(w,w));
#endif
}
float prog(float x,float p,float m){ float w=max(fwidth(x)*.75,m); return smoothstep(p-w,p+w,x); }
#ifdef STYL_B
float kreski(vec3 p, vec3 n, float kat, float ile, float od){
  vec3 a=abs(n); vec2 u=a.y>max(a.x,a.z)?p.xz:a.x>a.z?p.zy:p.xy; float l=log2(max(od,1.)*.11), f=fract(l), sk=exp2(-floor(l)), x=dot(u,vec2(cos(kat),sin(kat))), dr=texture2D(uPedzel,u*.125).g-.5; vec2 r;
  for(int i=0;i<2;i++){ float q=x*sk*7.*(i==0?1.:.5)+dr*.35, t=abs(fract(q)-.5)*2., w=fwidth(q)*2.; r[i]=smoothstep(ile-w,ile+w,t+dr*.35); } return mix(r.x,r.y,f);
}
#endif
void main(){
  #include <clipping_planes_fragment>
  vec4 diffuseColor=vec4(diffuse,opacity);
  #include <logdepthbuf_fragment>
  #include <normal_fragment_begin>
  #if (defined(LISCIE) || defined(BEZ_ODWR)) && defined(DOUBLE_SIDED)
  normal*=faceDirection;
  #endif
  vec3 N=normalize(inverseTransformDirection(normal,viewMatrix)), V=normalize(cameraPosition-vSw); float od=distance(cameraPosition,vSw);
  vec4 b=pedzel(vPed,N); float szer=mix(mix(b.r,b.g,smoothstep(6.,26.,od)),b.b,smoothstep(40.,150.,od))*uPoszarp;
  #ifdef USE_MAP
    #if defined(LISCIE) || defined(STYL_C) || defined(STYL_B)
    vec4 tx=texture2D(map,vMapUv
      #if defined(STYL_B) && !defined(LISCIE)
      ,1.5
      #endif
      );
    #else

    vec2 uv=vMapUv+vec2(b.g,b.r)*.012; vec4 tx=mix(texture2D(map,uv),texture2D(map,uv,4.5),clamp(smoothstep(-.12,.3,b.b)*.85+.1,0.,1.)*uDetal);
    #endif
    diffuseColor*=tx;
  #endif
  #include <color_fragment>
  #include <alphamap_fragment>
  #ifdef USE_ALPHATEST
    #ifdef PLYNNA_ALFA
    { float fa=fwidth(diffuseColor.a); diffuseColor.a=smoothstep(alphaTest-.5*fa,alphaTest+.5*fa+.001,diffuseColor.a); if(diffuseColor.a<.02) discard; }
    #else
    if(diffuseColor.a<alphaTest) discard;
    #endif
  #endif
  vec3 alb=diffuseColor.rgb;
  #ifdef LISCIE
  { float l=dot(alb,vec3(.3,.6,.1)); vec3 kl=vLos<.42?mix(uLisA,uLisB,vLos*2.):mix(uLisB,uLisC,(vLos-.42)*1.72); alb=mix(alb,kl*(.45+l*1.5),uLisMoc); }
  #endif
  #ifdef LISCIE
  { float mx=max(alb.r,alb.g), ma=smoothstep(.3,.6,1.-alb.b/max(mx,.01))*step(alb.b,alb.g*1.25+.01); ma=max(ma,smoothstep(.5,.6,uCiag)*.8); vec3 kl=vLos<.42?mix(uLisA,uLisB,vLos*2.):mix(uLisB,uLisC,(vLos-.42)*1.72); alb=mix(alb,kl*min(dot(alb,LU)/max(dot(kl,LU),.02),1.8),uCiag*ma); }
  #endif
  #ifdef ZIEMIA
  { float zi=smoothstep(.02,.14,(alb.g-alb.r)/max(alb.g,.01)); alb=mix(alb,uTrawa*(.55+dot(alb,vec3(.3,.6,.1))*1.7),uTrawaMoc*zi); float bl=1.-smoothstep(25.,90.,od);
    
    #if defined(STYL_B) || defined(STYL_C)
    bl*=.25; b.rg*=.3;
    #endif
    alb*=1.+(b.g*.42+b.b*.3)*mix(.45,1.,zi)*(bl*.7+.3); alb=mix(alb,alb*vec3(1.18,1.06,.72),clamp(b.a*1.4,0.,.6)*zi);
    alb=mix(alb,mix(uLisA,uLisB,smoothstep(-.3,.4,b.g)),smoothstep(.27,.33,b.r+b.a*.35)*uOpad*(zi*.75+.12)*bl); }
  #endif
  float ndl=dot(N,uSlonce);
  #ifdef ZIEMIA
  #define GRUNT_JASNY
  #endif
  #ifdef TEREN
  #define GRUNT_JASNY
  #endif
  #ifdef GRUNT_JASNY
  ndl+=max(0.,.52-uSlonce.y)*smoothstep(.75,.97,N.y);
  #endif
  #ifdef PED_OBIEKT
  { vec3 kl=normalize(V*.55+vec3(0.,.75,0.)+uSlonce*.35+vec3(uSlonce.z,0.,-uSlonce.x)*.45); ndl=mix(ndl,dot(N,kl)+.02,uBohater.x); }
  #endif
  #ifdef LISCIE
  ndl=ndl*.85+.12;
  #endif
  #if !defined(STYL_C) && !defined(STYL_B)
  alb*=1.+(szer*.6+b.b*.4)*.2; alb=mix(alb,alb*vec3(1.1,1.,.86),clamp(b.a+.1,0.,.5));
  #endif
  #ifdef STYL_C
  float mapa=cienMapa(vec2(0.));
  #else
  float mapa=cienMapa(vec2(b.g,b.r+b.b*.5)*.3*uPoszarp);
  #endif
  #if defined(GRUNT_JASNY) && !defined(TANIO)
  if(uPlamy>0.&&mapa<.995&&od<34.){ vec4 pl=textureLod(uPedzel,vPed.xz*.036,max(0.,log2(od*19.*uEkran.y*3.)))-.5; mapa=max(mapa,uPlamy*smoothstep(.13,.19,pl.a*.8+pl.b*.25+b.g*.06)*smoothstep(34.,20.,od)); }
  #endif
  #ifdef PED_OBIEKT
  mapa=mix(1.,mapa,uBohater.y);
  #endif
#if defined(STYL_B)
  float cs=prog(mapa,.5,.05)*prog(ndl+szer*.1,.12,.02), lu=dot(alb,vec3(.3,.6,.1)); { float q=sqrt(lu)*7., st=(floor(q)+smoothstep(.35,.65,fract(q)))/7.; alb*=st*st/max(lu,.002); } alb=max(vec3(0.),mix(vec3(dot(alb,vec3(.3,.6,.1))),alb,1.3))*1.1; vec3 k=mix(alb*mix(uCienD,uCienG,.6)*1.25,alb*uSwiatlo*.82,cs);
  float ink=(1.-cs)*(1.-kreski(vPed,N,.85,ndl<-.15||mapa<.5?.62:.4,od)); if(ndl<-.35) ink=max(ink,(1.-kreski(vPed,N,-.75,.35,od))*(1.-cs)); k=mix(k,vec3(.03,.025,.06),ink*.82*(1.-smoothstep(60.,160.,od)));
#elif defined(STYL_C)
  float m2=min(smoothstep(-.35,1.,ndl),mapa); alb*=1.+(b.a*.10); vec3 k=mix(alb*mix(uCienD,uCienG,N.y*.5+.5)*1.1,alb*uSwiatlo*.95,m2*.95+.02); k+=uSwiatlo*.05*pow(1.-max(dot(N,V),0.),4.)*(.4+.6*mapa);
#else
  #ifdef GRUNT_JASNY
  szer*=mix(.45,.12,smoothstep(12.,28.,od)); b.rg*=mix(1.,.35,smoothstep(12.,30.,od));
  #endif

  float cs=prog(mapa+szer*.5,.5,.06), t1=prog(ndl+szer*.34,-.02,.03)*cs, t2=prog(ndl+szer*.42,.34,.03)*cs, lu=dot(alb,vec3(.2126,.7152,.0722));

  vec3 tc=mix(uCienD,uCienG,smoothstep(-.6,.8,N.y+b.g*.35)), cc=mix(alb*tc*1.12,alb*dot(tc,vec3(.2126,.7152,.0722))*1.5,.38)+tc*(lu*.42+.008)*uMono; cc*=(1.+b.g*.3)*uGleb;
  #ifdef ZIEMIA
  cc+=alb*uPolcien*uDroga*(1.-smoothstep(.02,.14,(diffuseColor.g-diffuseColor.r)/max(diffuseColor.g,.01)));
  #elif defined(TEREN)
  cc+=alb*uPolcien*uDroga*smoothstep(.07,.24,lu);
  #endif
  #ifdef LISCIE
  cc+=alb*uPolcien*.2;
  cc=mix(cc,alb*uPolcien*uGleb*.62,.75);
  #endif
  vec3 k=mix(cc,alb*uPolcien,t1); k=mix(k,alb*uSwiatlo,t2); k+=alb*alb*uSwiatlo*(1.-t2)*t1*.25;
  #ifdef PRZESWIT
  k+=alb*uSwiatlo*PRZESWIT*1.6*pow(max(dot(-V,uSlonce),0.)*.8+.2,3.)*(.12+.88*t1)*smoothstep(-.25,.2,szer+b.a*.5);
  #endif
#endif
  float ndv=max(dot(N,V),0.);
  #if defined(PED_OBIEKT) && !defined(USE_MAP) && !defined(TANIO) && !defined(STYL_B) && !defined(STYL_C) && !defined(LISCIE)
  if(uKresk>0.&&od<16.){ vec3 q=vPed/PED_OBIEKT; float x=dot(q,vec3(19.,9.,7.))+b.g*.18, w=fwidth(x), t=abs(fract(x)-.5), pas=smoothstep(-.52,-.4,ndl)*smoothstep(-.06,-.16,ndl);
    k=mix(k,uEfT,uKresk*pas*smoothstep(-.02,.05,b.b+b.a*.6)*(1.-smoothstep(.09,.09+w,t))*smoothstep(.6,.3,w)*smoothstep(16.,9.,od)); }
  #endif
  #ifndef STYL_B
  { float r=prog(1.-ndv+szer*.35,.68,.05)*uRim*(.25+.75*mapa)*smoothstep(-.5,.45,ndl+.25); k+=uObrys*r*(alb*.7+.12); }
  #endif
  vec3 k0=k; float lam=0.; if(uLampN>.5) for(int i=0;i<${LAMP};i++){ if(float(i)>=uLampN) break; vec3 d=uLampP[i].xyz-vSw; float l=dot(d,d); if(l>=uLampP[i].w*uLampP[i].w) continue; l=sqrt(l); float a=1.-l/uLampP[i].w; a*=a; lam=1.; float s=a*(dot(N,d/max(l,.01))*.65+.35)+szer*a*.5; k+=mix(alb,vec3(dot(alb,LU))*1.15,.5)*uLampK[i]*(smoothstep(.012,.05,s)*.2+smoothstep(.11,.2,s)*.38+smoothstep(.36,.5,s)*.62);
  #ifdef PED_OBIEKT
  k+=uLampK[i]*smoothstep(.0,.12,a)*smoothstep(.5,.72,1.-ndv+szer*.2)*smoothstep(-.25,.35,dot(N,d/max(l,.01)))*(alb*.8+.07)*.8;
  #endif
  }
  if(lam>.5){ vec3 dl=max(k-k0,vec3(0.)); dl=mix(dl,alb*dot(dl,LU)/max(dot(alb,LU),.03),.38); float mx=max(max(dl.r,dl.g),dl.b); if(mx>.26) dl*=(.26+.4*(1.-exp((.26-mx)/.55)))/mx; k=k0+dl; }
  #ifdef SZKLO
  { vec3 r=reflect(-V,N), ng=nieboGrad(normalize(vec3(r.x,abs(r.y)+.05,r.z))); float f=.16+.6*pow(1.-ndv,3.); k=mix(k*.75,ng,f*(prog(b.b+b.g*.5+.12,0.,.05)*.6+.4));
    vec2 ok=floor((vPed.xz+vPed.y*vec2(.03,.21))*.42); float h=fract(sin(dot(ok,vec2(41.3,17.7)))*9371.3); k+=uOkna*(step(.35,h)*.8+.08)*(.75+b.g*.4); }
  #else
  k+=emissive;
  #endif
  #ifdef CZYTELNE
  { float mx=max(alb.r,max(alb.g,alb.b)); k=max(k,alb*uZnak*smoothstep(.12,.4,mx)); }
  #endif
  k=zamglij(nasyc(k),vSw);
  k=winieta(k);
  gl_FragColor=vec4(k,diffuseColor.a);
  #ifdef OPAQUE
  gl_FragColor.a=1.;
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const F_KONTUR = `uniform vec3 diffuse; varying vec3 vPed; varying vec3 vSw; varying float vLos; ${G_UNI}
#include <common>
${G_NIEBO}
void main(){ if(texture2D(uPedzel,vPed.xy*1.3+vPed.z*.7).r<PRZERWY) discard; gl_FragColor=vec4(zamglij(diffuse,vSw),1.);
#include <colorspace_fragment>
}`;


let STYL = 'A', atm = null, SL = null; const KONTURY = new Set(), ZBIOR = new Set(), PAMIEC = new Map();
const wiatrDef = w => w ? {WIATR: v3(w.sila), WIATR_OD: v3(w.od), WIATR_DO: v3(w.do)} : {};
/**
 * malowany(o) -> MeshLambertMaterial z malowanym shaderem (mapa, kolory wierzcholkow, instancje, kosci, morfy, cienie dzialaja jak w three).
 * o: map, color, vertexColors, side, transparent, opacity, depthWrite, alphaTest, flatShading, name... (jak w MeshLambertMaterial) oraz:
 *  wind: true | sila (0-1) | {sila, od, do}   ugiecie rosnie od wysokosci 'od' do 'do' w ukladzie obiektu (m)
 *  rim: 0-1 swiatlo obrysowe;  przestrzen: 'swiat' (domyslnie) | 'obiekt' (wszystko, co sie rusza);  skala: mnoznik wspolrzednych pedzla dla 'obiekt'
 *  liscie: true  barwy z palety (pora roku), przeswit slonca;  ziemia: true  trawa i piach;  szklo: true  odbicie nieba, swiatlo w oknach noca
 */
export function malowany(o = {}) {
  const {wind = 0, rim = 0, przestrzen = 'swiat', skala = 1, liscie = false, ziemia = false, szklo = false, przeswit = liscie ? .9 : 0, ...r} = o;
  const w = {sila: .35, od: 0, do: 3, ...(typeof wind === 'number' ? {sila: wind} : wind === true ? {} : wind)}, jest = w.sila > 0 ? w : null;
  if (r.alphaTest && r.alphaToCoverage === undefined) r.alphaToCoverage = true;
  const m = new T.MeshLambertMaterial(r), d = m.defines = {...wiatrDef(jest)};
  if (przestrzen === 'obiekt') d.PED_OBIEKT = v3(skala); if (liscie) d.LISCIE = 1; if (ziemia) d.ZIEMIA = 1; if (szklo) d.SZKLO = 1; if (jest) d.BEZ_ODWR = 1; if (o.czytelne ?? /^(miejsca|znak|tyczki|tablic)/.test(r.name || '')) d.CZYTELNE = 1; if (przeswit) d.PRZESWIT = v3(przeswit); if (m.alphaToCoverage) d.PLYNNA_ALFA = 1;
  Object.assign(m.userData, {malowany: true, wiatr: jest, rim: {value: rim}, opcje: o}); ustawDef(m); ZBIOR.add(m); m.addEventListener('dispose', () => ZBIOR.delete(m));
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, {uRim: m.userData.rim}); s.vertexShader = latajWierzcholki(s.vertexShader); s.fragmentShader = F_KOD; }; m.customProgramCacheKey = () => 'malowany';
  return m;
}
function ustawDef(m) { const d = m.defines; delete d.STYL_B; delete d.STYL_C; if (STYL !== 'A') d['STYL_' + STYL] = 1; if (JAKOSC === 'niska') d.TANIO = 1; else delete d.TANIO; m.needsUpdate = true; }
/** 'A' malowane swiatlo, 'B' komiks z kreskowaniem, 'C' miniaturowa makieta. B i C wymagaja klasy Obraz (kontur / rozmycie). */
export function ustawStyl(s) { STYL = s; for (const m of ZBIOR) ustawDef(m); for (const q of KONTURY) { const k = q.deref(); if (k) k.visible = s !== 'C'; else KONTURY.delete(q); } if (atm) { atm.niebo.material.defines.STYL = {A: 0, B: 1, C: 2}[s]; atm.niebo.material.needsUpdate = true; } }
/** 'wysoka' = trzy rzuty pedzla, 'niska' = jeden rzut i jedna probka cienia (starsze telefony), bez winiety, plam slonca i kreskowania. Palety, mgla, glebia cienia i swiatlo bohatera zostaja zawsze. */
export function ustawJakosc(j) { JAKOSC = j; for (const m of ZBIOR) ustawDef(m); if (cel) { if (j === 'niska') U.uWin.value.set(.5, .5, 0, 1); else U.uWin.value.copy(cel.p.uWin); } }

export function glebia(m) {
  const q = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking, map: m.alphaTest ? m.map : null, alphaTest: m.alphaTest ? .4 : 0, side: T.DoubleSide}); q.defines = wiatrDef(m.userData.wiatr);
  q.onBeforeCompile = s => { Object.assign(s.uniforms, {uWiatr: U.uWiatr, uCzas: U.uCzas}); s.vertexShader = latajWierzcholki(s.vertexShader); }; q.customProgramCacheKey = () => 'malowanyGlebia'; return q;
}





export function przemaluj(scena, {rim = .25, dla} = {}) {
  let n = 0; const ZNANE = ['isMeshLambertMaterial', 'isMeshBasicMaterial', 'isMeshStandardMaterial', 'isMeshPhongMaterial', 'isMeshToonMaterial'];
  scena.traverse(q => {
    if (!q.isMesh || q.userData.styl === false || q.userData.kontur) return; const wiele = Array.isArray(q.material);
    const nowe = (wiele ? q.material : [q.material]).map(m => {
      if (!m || m.userData.malowany || !ZNANE.some(z => m[z])) return m; const ex = dla?.(q, m); if (ex === false) return m;
      if (q.name === 'jezioro' && !ex) { n++; const w = malowanaWoda(); q.userData.bylo = m; return w; }
      const o = {rim, ...(q.name === 'ziemia' ? {ziemia: true, rim: 0} : /szk[lł]o|szyb/i.test(m.name) ? {szklo: true, rim: 0} : {}), ...(m.userData.styl || {}), ...(q.userData.styl || {}), ...(ex || {})}, klucz = m.uuid + JSON.stringify(o); if (PAMIEC.has(klucz)) return PAMIEC.get(klucz);
      const wz = {name: m.name, color: m.color.clone()}; for (const k of ['map', 'alphaMap', 'vertexColors', 'side', 'transparent', 'opacity', 'depthWrite', 'depthTest', 'alphaTest', 'flatShading', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits', 'visible']) if (m[k] !== undefined) wz[k] = m[k];
      if (m.emissive) { wz.emissive = m.emissive.clone(); wz.emissiveIntensity = m.emissiveIntensity; } const p = malowany({...wz, ...o}); p.userData.zrodlo = m; PAMIEC.set(klucz, p); n++; return p;
    });
    q.material = wiele ? nowe : nowe[0]; if (q.castShadow && nowe[0]?.userData.wiatr) q.customDepthMaterial ||= glebia(nowe[0]);
  }); return n;
}

export function odmaluj(scena) { scena.traverse(q => { if (!q.isMesh || Array.isArray(q.material)) return; const z = q.userData.bylo || q.material.userData.zrodlo; if (z) { q.material = z; delete q.userData.bylo; } }); }



export function kontur(siatka, {grubosc = .018, kolor = '#1c1218', przerwy = .06} = {}) {
  const g = siatka.geometry; if (!g.attributes.nKontur) {
    const p = g.attributes.position, n = g.attributes.normal, M = new Map(), kl = i => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`, a = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const k = kl(i); let v = M.get(k); if (!v) M.set(k, v = new T.Vector3()); v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i); } for (const v of M.values()) v.normalize(); for (let i = 0; i < p.count; i++) M.get(kl(i)).toArray(a, i * 3); g.setAttribute('nKontur', new T.BufferAttribute(a, 3));
  }
  const zr = siatka.material.defines || {}, m = new T.MeshLambertMaterial({color: kolor, side: T.BackSide}), gr = {value: grubosc}; m.defines = {KONTUR: 1, PRZERWY: v3(przerwy), ...wiatrDef(siatka.material.userData?.wiatr), ...(zr.PED_OBIEKT ? {PED_OBIEKT: zr.PED_OBIEKT} : {})}; m.userData.malowany = true;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, {uGrubosc: gr}); s.vertexShader = latajWierzcholki(s.vertexShader); s.fragmentShader = F_KONTUR; }; m.customProgramCacheKey = () => 'malowanyKontur';
  let k; if (siatka.isSkinnedMesh) { k = new T.SkinnedMesh(g, m); k.bind(siatka.skeleton, siatka.bindMatrix); } else if (siatka.isInstancedMesh) { k = new T.InstancedMesh(g, m, siatka.count); k.instanceMatrix = siatka.instanceMatrix; } else k = new T.Mesh(g, m);
  if (siatka.morphTargetInfluences) { k.morphTargetInfluences = siatka.morphTargetInfluences; k.morphTargetDictionary = siatka.morphTargetDictionary; } k.userData.kontur = true; k.userData.grubosc = gr; k.frustumCulled = siatka.frustumCulled; k.name = 'kontur'; k.visible = STYL !== 'C'; KONTURY.add(new WeakRef(k));  siatka.add(k); return k;
}


let woda;

export function malowanaWoda() {
  return woda ||= new T.ShaderMaterial({name: 'malowanaWoda', userData: {malowany: true}, uniforms: U, side: T.DoubleSide, vertexShader: 'varying vec3 vSw; void main(){ vec4 p=modelMatrix*vec4(position,1.); vSw=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }', fragmentShader: `varying vec3 vSw; ${G_UNI}\n${G_NIEBO}
void main(){
  vec3 d=vSw-cameraPosition; float od=length(d); vec3 V=-d/od; float t=uCzas*.02; vec2 p=vSw.xz;
  vec4 a=texture2D(uPedzel,p*vec2(.045,.11)+vec2(t,t*.6))-.5, b=texture2D(uPedzel,p*vec2(.013,.03)-vec2(t*.4,t*.25))-.5; float fala=mix(a.g,b.g,smoothstep(20.,160.,od)), zan=1.-smoothstep(150.,900.,od);
  vec3 N=normalize(vec3(fala*.16*zan,1.,b.b*.2*zan)), r=reflect(-V,N); r.y=abs(r.y); vec3 ng=nieboGrad(normalize(r)); float f=pow(1.-max(dot(N,V),0.),3.);
  vec3 k=mix(uWodaP,uWodaG,smoothstep(-.25,.2,b.b+a.b*.5+f*.4)); k=mix(k,ng,clamp(f*.75+.12,0.,.85)); float l=fala+b.a*.4;
  k=mix(k,ng*1.08+.03,smoothstep(.2,.24+.1*(1.-zan),l)*.55*zan); k=mix(k,k*.78,smoothstep(-.26,-.32,l)*.6*zan);
  vec2 sd=normalize(uSlonce.xz+1e-4), vd=normalize(d.xz); float sc=pow(max(dot(sd,vd),0.),24.)*smoothstep(.95,.0,uSlonce.y); k+=uSwiatlo*uBlask*sc*smoothstep(.08,.16,fala+a.r*.5)*.7;
  gl_FragColor=vec4(winieta(zamglij(nasyc(k),vSw)),1.);
  #include <colorspace_fragment>
}`});
}


function odswiezSwiatla() { if (!SL) return; SL.color.copy(U.uSwiatlo.value); atm.hemi.color.copy(U.uCienG.value); atm.hemi.groundColor.copy(U.uCienD.value); }
const F_NIEBO = `varying vec3 vD; ${G_UNI}\n${G_NIEBO}
void main(){
  vec3 d=normalize(vD); float az=atan(d.x,d.z); vec4 p=texture2D(uPedzel,vec2(az*.9549297,d.y*1.7))-.5;

  #if STYL==1
  vec3 k=mix(uNSrodek,uNGora,step(.32,d.y+p.b*.08)); k=mix(uNDol,k,step(.1,d.y+p.b*.05));
  #elif STYL==2
  vec3 k=nieboGrad(d); p*=.2;
  #else
  vec3 k=nieboGrad(normalize(vec3(d.x,d.y+(p.b*.7+p.g*.45)*.075*smoothstep(-.02,.25,d.y),d.z))); k*=1.+p.g*.07;
  #endif

  float q=max(d.y,0.); vec2 u=vec2(az*.1591549+uCzas*.0003,q*uSmugi*.62+sin(az*2.+1.)*.04), ds=vec2(.01*sin(atan(uSlonce.x,uSlonce.z)-az),.03*uSmugi); float n=texture2D(uPedzel,u).a*.62+texture2D(uPedzel,u*vec2(3.,2.6)+.3).a*.28, n2=texture2D(uPedzel,u+ds).a*.62+texture2D(uPedzel,(u+ds)*vec2(3.,2.6)+.3).a*.28, pb=texture2D(uPedzel,vec2(u.y*2.4,u.x*4.)).g-.5;
  float e=n+pb*.09+p.r*.03, pr=1.-uChmIle, ch=smoothstep(pr-.05,pr+.09,e)*smoothstep(.015,.12,d.y), js=smoothstep(-.03,.05,n-n2+pb*.09), gr=smoothstep(pr+.02,pr+.3,e);
  vec3 kc=mix(uChmC,uChm,clamp(js*.75+.35-gr*.3,0.,1.)); kc+=uPoswiata*uPoswMoc*pow(max(dot(d,uSlonce),0.),8.)*.25; k=mix(k,mix(kc,k,.25-.2*q),ch*.92);

  float s=dot(d,uSlonce), pt=uTarczaR, ro=(1.-pt), ta=smoothstep(pt-ro*.012,pt+ro*.012,s+(p.g*.6+p.b)*ro*.032); k=mix(k,uTarczaK,ta*min(uTarcza,1.)*(1.-ch*.6));
  if(uGwiazdy>0.){ vec2 g=vec2(az*28.,asin(clamp(d.y,-1.,1.))*30.), c=floor(g); float h=fract(sin(dot(c,vec2(127.1,311.7)))*43758.5); vec2 o=fract(g)-vec2(.2+.6*fract(h*17.),.2+.6*fract(h*31.));
    float st=step(.8,h)*smoothstep(.09+.07*fract(h*53.),.0,length(o))*(.65+.35*sin(uCzas*2.+h*90.)); k+=st*uGwiazdy*(1.-ch)*smoothstep(.08,.4,d.y)*vec3(.95,.92,.8); }
  k=mix(k,mix(uMgla,nieboGrad(normalize(vec3(d.x,.02,d.z))),.85),smoothstep(.07,-.02,d.y));
  gl_FragColor=vec4(winieta(k),1.);
  #include <colorspace_fragment>
}`;
const V_PYL = `uniform float uCzas; uniform vec3 uWiatr; varying float vA; void main(){ vec3 B=vec3(26.,12.,26.); vec3 p=position*B+vec3(uWiatr.x*uCzas*.35,sin(uCzas*.3+position.x*40.)*.8,uWiatr.y*uCzas*.35); p=mod(p-cameraPosition,B)-B*.5; float od=length(p);
 vA=smoothstep(13.,6.,od)*smoothstep(.6,2.2,od)*(.55+.45*sin(uCzas*1.4+position.y*60.)); vec4 q=viewMatrix*vec4(p+cameraPosition,1.); gl_Position=projectionMatrix*q; gl_PointSize=clamp((position.z*24.+14.)/max(-q.z,.1),1.2,7.); }`;
const V_OPAD = `varying vec2 vL; attribute vec4 los; uniform float uCzas; uniform float uOpad; uniform vec3 uWiatr, uJezK; uniform vec4 uJezP; varying float vT; varying vec3 vSw;
mat3 ob(vec3 a,float k){ float c=cos(k),s=sin(k),t=1.-c; return mat3(t*a.x*a.x+c,t*a.x*a.y+s*a.z,t*a.x*a.z-s*a.y,t*a.x*a.y-s*a.z,t*a.y*a.y+c,t*a.y*a.z+s*a.x,t*a.x*a.z+s*a.y,t*a.y*a.z-s*a.x,t*a.z*a.z+c); }
void main(){ vec3 B=vec3(36.,16.,36.); float f=uCzas*(.5+los.w*.7); vec3 p=los.xyz*B+vec3(uWiatr.x*uCzas*1.6+sin(f*1.7+los.x*20.)*1.1,-f*1.35,uWiatr.y*uCzas*1.6+cos(f*1.4+los.z*20.)*1.1); p=mod(p-cameraPosition,B)-B*.5; float od=length(p);
 { vec3 g=p+cameraPosition-uJezP.xyz; float w=dot(g,uJezK)/max(dot(uJezK,uJezK),.01); g-=uJezK*clamp(w,-.45,0.); float s=uJezP.w*exp(-dot(g,g)*.22); p+=normalize(g*vec3(1.,.3,1.)+vec3(.01))*s*1.5+vec3(0.,s*.9,0.)+uJezK*s*.12; }
 vec3 l=ob(normalize(los.xyz-.49),f*2.6+los.w*30.)*position*(.11+.34*pow(los.w,6.))*step(los.w*.98,uOpad)*smoothstep(2.,4.,od)*smoothstep(18.,13.,od); vL=position.xy; vT=los.y+l.y*2.; vSw=p+cameraPosition+l; gl_Position=projectionMatrix*viewMatrix*vec4(vSw,1.); }`;
let coIle = 2, licznik = 0;

export function atmosfera(scena, {zasieg = 70, mapaCienia = 2048, pyl = 260, opad = 140, wylaczInne = true, cienCo = 2} = {}) {
  if (atm) return atm; coIle = cienCo; if (wylaczInne) scena.traverse(q => { if (q.isLight) q.visible = false; }); scena.fog = null; scena.background = null;
  const dodaj = (m, nazwa, rz) => { m.frustumCulled = false; m.renderOrder = rz; m.userData.styl = false; m.name = nazwa; scena.add(m); return m; }, KON = '\n#include <colorspace_fragment>\n}';
  const niebo = dodaj(new T.Mesh(new T.IcosahedronGeometry(1, 4), new T.ShaderMaterial({name: 'malowaneNiebo', uniforms: U, defines: {STYL: {A: 0, B: 1, C: 2}[STYL]}, side: T.BackSide, depthWrite: false, vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }', fragmentShader: F_NIEBO})), 'niebo', 5);
  const wym = new T.Vector2(); niebo.onBeforeRender = r => { r.getDrawingBufferSize(wym); U.uEkran.value.set(1 / wym.x, 1 / wym.y, 1); };
  SL = new T.DirectionalLight('#fff', 2); SL.castShadow = true; SL.shadow.mapSize.set(mapaCienia, mapaCienia); Object.assign(SL.shadow.camera, {left: -zasieg, right: zasieg, top: zasieg, bottom: -zasieg, near: 1, far: 420}); SL.shadow.bias = -.0012; SL.shadow.normalBias = .09; U.uCienZasieg.value = zasieg * 2; SL.name = 'slonceMalowane'; SL.shadow.autoUpdate = false; SL.shadow.needsUpdate = true;
  const hemi = new T.HemisphereLight('#fff', '#888', 2.4); scena.add(SL, SL.target, hemi);
  const los = losy(5), pg = new T.BufferGeometry(), wsp = {uniforms: U, transparent: true, depthWrite: false}; pg.setAttribute('position', new T.BufferAttribute(Float32Array.from({length: pyl * 3}, los), 3));
  const py = dodaj(new T.Points(pg, new T.ShaderMaterial({...wsp, vertexShader: V_PYL, blending: T.AdditiveBlending, fragmentShader: `uniform vec3 uPyl; varying float vA; void main(){ gl_FragColor=vec4(uPyl*vA*smoothstep(.5,.1,length(gl_PointCoord-.5))*.6,1.);${KON}`})), 'pyl', 20);
  const lg = new T.InstancedBufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute([-.5, -.26, .05, .5, -.26, .05, .5, .26, 0, -.5, .26, 0], 3)); lg.setIndex([0, 1, 2, 0, 2, 3]); lg.setAttribute('los', new T.InstancedBufferAttribute(Float32Array.from({length: opad * 4}, los), 4)); lg.instanceCount = opad;
  const op = dodaj(new T.Mesh(lg, new T.ShaderMaterial({uniforms: U, side: T.DoubleSide, vertexShader: V_OPAD, fragmentShader: `varying vec2 vL; varying float vT; varying vec3 vSw; ${G_UNI}\n${G_NIEBO}\nvoid main(){ if(abs(vL.y)>.25*(1.-4.*vL.x*vL.x)*(.82+.18*cos(vL.x*22.))) discard; vec3 a=mix(uOpA,uOpB,clamp(vT,0.,1.)); gl_FragColor=vec4(zamglij(a*(gl_FrontFacing?uSwiatlo:uPolcien),vSw),1.);${KON}`})), 'opad', 0);
  atm = {niebo, slonce: SL, pyl: py, opad: op, hemi}; odswiezSwiatla(); return atm;
}

export function snopy(punkty, {dlugosc = 16, szerokosc = 2.6} = {}) {
  const g = new T.InstancedBufferGeometry(), a = new Float32Array(punkty.length * 4), los = losy(9); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); punkty.forEach((p, i) => a.set([p.x, p.y, p.z, .5 + los()], i * 4)); g.setAttribute('gdzie', new T.InstancedBufferAttribute(a, 4)); g.instanceCount = punkty.length;
  const m = new T.Mesh(g, new T.ShaderMaterial({uniforms: {...U, uDl: {value: dlugosc}, uSz: {value: szerokosc}}, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
    vertexShader: `attribute vec4 gdzie; uniform vec3 uSlonce; uniform float uDl,uSz,uCzas; varying vec2 vU; varying float vA; void main(){ vec3 os=normalize(uSlonce+vec3(0.,.12,0.)), c=gdzie.xyz+os*uDl*.5, bo=normalize(cross(os,cameraPosition-c)); vec3 p=gdzie.xyz+os*(position.y*uDl-1.)+bo*position.x*uSz*gdzie.w*(1.-position.y*.35); vU=vec2(position.x+.5,position.y); float od=distance(cameraPosition,p); vA=smoothstep(3.,9.,od)*smoothstep(90.,40.,od)*(.7+.3*sin(uCzas*.4+gdzie.x))*smoothstep(-.35,.75,dot(normalize(c-cameraPosition),uSlonce)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: `uniform vec3 uSnopy; uniform sampler2D uPedzel; uniform float uCzas; varying vec2 vU; varying float vA; void main(){ float b=texture2D(uPedzel,vec2(vU.y*.12,vU.x*.35+uCzas*.004)).g; float a=smoothstep(0.,.3,vU.x)*smoothstep(1.,.7,vU.x)*smoothstep(0.,.45,vU.y)*smoothstep(1.,.35,vU.y)*(.3+.9*b); gl_FragColor=vec4(uSnopy*a*vA*.34,1.);\n#include <colorspace_fragment>\n}`}));
  m.frustumCulled = false; m.renderOrder = 15; m.userData.styl = false; m.name = 'snopy'; return m;
}
const _p = new T.Vector3(), _q = new T.Quaternion(), _qi = new T.Quaternion(), _m = new T.Matrix4(), _o = new T.Vector3(), _z = new T.Vector3();

export function aktualizuj(dt, kamera, celCienia) {
  U.uCzas.value += dt; if (przejscie) { przejscie.t = Math.min(1, przejscie.t + dt / przejscie.s); const t = przejscie.t; if (przejscie.nazwa !== cel.nazwa) przejscie = null; else { ustawPalete(przejscie.nazwa, t * t * (3 - 2 * t)); if (t >= 1) przejscie = null; } }
  if (!SL || !kamera) return; const z = U.uCienZasieg.value, s = U.uSlonce.value;
  if (celCienia) _p.copy(celCienia); else { kamera.getWorldDirection(_p); _p.y = 0; _p.normalize().multiplyScalar(z * .32).add(kamera.getWorldPosition(_o)); }
  _q.setFromRotationMatrix(_m.lookAt(s, _z, T.Object3D.DEFAULT_UP)); _qi.copy(_q).invert(); const tx = z / SL.shadow.mapSize.x; _p.applyQuaternion(_qi); _p.x = Math.round(_p.x / tx) * tx; _p.y = Math.round(_p.y / tx) * tx; _p.applyQuaternion(_q); SL.target.position.copy(_p); SL.position.copy(_p).addScaledVector(s, 200); SL.target.updateMatrixWorld(); if (licznik++ % coIle === 0) SL.shadow.needsUpdate = true;
}

export const odswiezCien = () => { licznik = 0; if (SL) SL.shadow.needsUpdate = true; };



export function geoKorony(kule, karty = 26, {ziarno = 3, rozmiar = .95} = {}) {
  const los = losy(ziarno * 131 + 7), P = [], N = [], UV = [], C = [], I = [], V = () => new T.Vector3(), sr = V(), a = V(), b = V(), n = V(), up = V(), ymin = Math.min(...kule.map(k => k[1] - k[3])), ymax = Math.max(...kule.map(k => k[1] + k[3])); for (const k of kule) sr.add(new T.Vector3(k[0], k[1], k[2]).divideScalar(kule.length));
  for (const [x, y, z, r] of kule) for (let i = 0; i < karty; i++) {
    const h = 1 - 2 * (i + .5) / karty, f = i * 2.39996 + los(), q = Math.sqrt(1 - h * h), sk = new T.Vector3(x, y, z); n.set(Math.cos(f) * q, h, Math.sin(f) * q);
    const c = n.clone().multiplyScalar(r * (.72 + los() * .22)).add(sk), w = r * rozmiar * (.75 + los() * .4) * 1.25; up.set(los() - .5, los() - .5, los() - .5).normalize(); a.crossVectors(n, up).normalize().addScaledVector(n, (los() - .5) * .7).normalize(); b.crossVectors(n, a).normalize(); const k = P.length / 3;
    for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const p = c.clone().addScaledVector(a, (u - .5) * w).addScaledVector(b, (v - .5) * w), nn = p.clone().sub(sk).normalize().multiplyScalar(.75).add(p.clone().sub(sr).normalize().multiplyScalar(.45)).normalize(), t = .5 + .5 * (p.y - ymin) / (ymax - ymin); P.push(...p); N.push(...nn); UV.push(u, v); C.push(t, t, t); }
    I.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(UV, 2)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
}
export const materialLisci = (o = {}) => malowany({name: 'liscie', map: teksturaLisci(), alphaTest: .45, vertexColors: true, side: T.DoubleSide, liscie: true, rim: .35, wind: {sila: .22, od: 2, do: 11}, ...o});


export class Obraz {
  constructor(r) {
    this.r = r; this.c = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.s = new T.Scene();
    this.m = new T.ShaderMaterial({depthTest: false, depthWrite: false, uniforms: {uPedzel: U.uPedzel, tK: {value: null}, tG: {value: null}, px: {value: new T.Vector2()}, bl: {value: new T.Vector2()}, tryb: F(1), ost: F(30)}, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `varying vec2 u; uniform sampler2D tK,tG,uPedzel; uniform vec2 px,bl; uniform float tryb,ost;
float g(vec2 q){ float z=texture2D(tG,q).x*2.-1.; return 2.*bl.x*bl.y/(bl.y+bl.x-z*(bl.y-bl.x)); }
void main(){
  if(tryb<1.5){
    vec4 b=texture2D(uPedzel,u*vec2(.8,.5),1.)-.5; vec2 q=u+b.ab*px*2.2; float c=g(q); vec2 e=px*(1.5+b.a*1.4)*mix(1.25,.7,smoothstep(20.,90.,c)); float l=g(q-vec2(e.x,0.)),r=g(q+vec2(e.x,0.)),d=g(q-vec2(0.,e.y)),t=g(q+vec2(0.,e.y));
    float ic=1./c, k=(abs(1./l+1./r-2.*ic)+abs(1./d+1./t-2.*ic))*c, skok=max(max(abs(l-c),abs(r-c)),max(abs(d-c),abs(t-c)))/c, ink=max(smoothstep(.012,.03,k),smoothstep(.06,.14,skok)); ink*=1.-smoothstep(90.,220.,min(min(l,r),min(min(d,t),c)))*.85;
    vec3 f=texture2D(tK,u).rgb*vec3(1.,.985,.94); f*=1.+b.a*.05; gl_FragColor=vec4(mix(f,vec3(.028,.022,.05),ink*.95),1.);
  } else {
    float c=g(u), ro=min(clamp(abs(c-ost)/ost*1.3-.18,0.,1.)*.55+smoothstep(.16,.5,abs(u.y-.44))*.65,1.), w=0.; vec3 s=vec3(0.);
    for(int i=0;i<28;i++){ float a=float(i)*2.4, r=sqrt(float(i)+.5)/5.3; vec3 z=texture2D(tK,u+vec2(cos(a),sin(a))*r*ro*9.*px).rgb; float q=1.+dot(z,vec3(1.))*1.2; s+=z*q; w+=q; } s/=w;
    s*=mix(.72,1.,smoothstep(1.05,.35,length((u-.5)*vec2(1.05,1.1)))); gl_FragColor=vec4(max(mix(vec3(dot(s,vec3(.21,.72,.07))),s,1.18),0.),1.);
  }
  #include <colorspace_fragment>
}`}); this.s.add(new T.Mesh(new T.PlaneGeometry(2, 2), this.m));
  }
  /** Zamiast renderer.render(scena, kamera). tryb 'B' | 'C'; ostrosc = odleglosc ostrego planu w m (C). */
  rysuj(sc, k, {tryb = 'B', ostrosc = 30} = {}) {
    const w = this.r.getDrawingBufferSize(new T.Vector2()), u = this.m.uniforms; if (!this.t || this.t.width !== w.x || this.t.height !== w.y) { this.t?.dispose(); this.t = new T.WebGLRenderTarget(w.x, w.y, {samples: 4, type: T.HalfFloatType, depthTexture: new T.DepthTexture(w.x, w.y)}); }
    u.tK.value = this.t.texture; u.tG.value = this.t.depthTexture; u.px.value.set(1 / w.x, 1 / w.y); u.bl.value.set(k.near, k.far); u.tryb.value = tryb === 'B' ? 1 : 2; u.ost.value = ostrosc; this.r.setRenderTarget(this.t); this.r.render(sc, k); this.r.setRenderTarget(null); this.r.render(this.s, this.c);
  }
}
ustawPalete('podworze_poranek');
