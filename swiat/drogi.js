


import * as T from '../lib/three.module.js';
import {M} from './mapa.js';
import * as S from './styl.js';


export const POLE = {x: -372, y: -76, sz: 768, wy: 512};
export const RW = 1024, RH = 683; const SK = RW / POLE.sz, ZAS = 4;


const BRUDNO = new Float32Array(RW * RH);
class Pola {
  constructor(od = -ZAS) { this.d = new Float32Array(RW * RH).fill(od); }

  pas(P, w, petla = false) {
    const {d} = this, r = w / 2 + ZAS, n = petla ? P.length : P.length - 1;
    for (let k = 0; k < n; k++) odcinek(P[k], P[(k + 1) % P.length], r, (i, q) => { const v = w / 2 - q; if (v > d[i]) d[i] = v; }); return this;
  }

  bez(P, w) { const {d} = this; for (let k = 0; k < P.length - 1; k++) odcinek(P[k], P[k + 1], w / 2 + ZAS, (i, q) => { const v = q - w / 2; if (v < d[i]) d[i] = v; }); return this; }
  wielokat(P, wytnij = false) {
    const {d} = this, n = P.length, X0 = P.map(p => p[0]), Y0 = P.map(p => p[1]), i0 = Math.max(0, Math.floor((Math.min(...X0) - ZAS - POLE.x) * SK)), i1 = Math.min(RW - 1, Math.ceil((Math.max(...X0) + ZAS - POLE.x) * SK)), j0 = Math.max(0, Math.floor((Math.min(...Y0) - ZAS - POLE.y) * SK)), j1 = Math.min(RH - 1, Math.ceil((Math.max(...Y0) + ZAS - POLE.y) * SK)), o = BRUDNO;
    for (let j = j0; j <= j1; j++) o.fill(ZAS, j * RW + i0, j * RW + i1 + 1);
    for (let k = 0; k < n; k++) odcinek(P[k], P[(k + 1) % n], ZAS, (i, q) => { if (q < o[i]) o[i] = q; });
    for (let j = j0; j <= j1; j++) {
      const y = POLE.y + (j + .5) / SK, X = []; for (let k = 0, m = n - 1; k < n; m = k++) { const [a, b] = P[k], [c, e] = P[m]; if ((b > y) !== (e > y)) X.push((c - a) * (y - b) / (e - b) + a); } X.sort((a, b) => a - b);
      let k = 0, w = false; for (let i = i0; i <= i1; i++) { const x = POLE.x + (i + .5) / SK; while (k < X.length && X[k] <= x) { k++; w = !w; } const q = j * RW + i, v = w ? o[q] : -o[q]; if (wytnij) { if (-v < d[q]) d[q] = -v; } else if (v > d[q]) d[q] = v; }
    } return this;
  }
}
function odcinek([ax, ay], [bx, by], r, f) {
  const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - r - POLE.x) * SK)), i1 = Math.min(RW - 1, Math.ceil((Math.max(ax, bx) + r - POLE.x) * SK)), j0 = Math.max(0, Math.floor((Math.min(ay, by) - r - POLE.y) * SK)), j1 = Math.min(RH - 1, Math.ceil((Math.max(ay, by) + r - POLE.y) * SK)), ux = bx - ax, uy = by - ay, l2 = ux * ux + uy * uy || 1, r2 = r * r;
  for (let j = j0; j <= j1; j++) { const y = POLE.y + (j + .5) / SK - ay; for (let i = i0; i <= i1; i++) { const x = POLE.x + (i + .5) / SK - ax, t = Math.max(0, Math.min(1, (x * ux + y * uy) / l2)), a = x - ux * t, b = y - uy * t, q = a * a + b * b; if (q < r2) f(j * RW + i, Math.sqrt(q)); } }
}
export const tekstura = (a, w, h, f = T.RGBAFormat, typ = T.UnsignedByteType, mip = true) => { const t = new T.DataTexture(a, w, h, f, typ); t.magFilter = T.LinearFilter; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.generateMipmaps = mip; t.unpackAlignment = 1; t.needsUpdate = true; return t; };

const OSIE = [[[148, 187], [158, 197.5], [167, 206], [176, 213]], [[247, 231], [238, 237], [230, 247], [224, 257], [211, 258]], [[190, 136], [203, 143], [217, 156], [230, 172], [237, 186], [239, 197]], [[205, 121], [214, 131], [224, 146], [238, 160], [247, 166]]];






export async function nawierzchnie(odBrzegu, oddech = async () => {}) {
  const K = {}, k = n => K[n] ||= new Pola(), RODZAJ = {zwir: 'zwir', bruk: 'bruk', rabata: 'mech', piasek_parkur: 'piasek', piasek_plaza: 'piasek', trawnik: 'trawnik', mech: 'mech', zwir_grabiony: 'piasek', ubita_ziemia: 'ziemia', beton: 'beton', piasek: 'piasek', asfalt: 'asfalt'}, DROGA = {asfalt: 'asfalt', beton: 'beton', grunt: 'ziemia', sciezka: 'ziemia', kamien: 'kamien'};
  const duzy = P => Math.abs(P.reduce((s, [x, y], i) => { const [a, b] = P[(i + 1) % P.length]; return s + x * b - a * y; }, 0)) / 2 > 800;
  for (const p of M.powierzchnie) { if (p.rodzaj === 'rabata') k('ziemia').wielokat(p.obrys); const r = p.rodzaj === 'majdan' || p.rodzaj === 'ubita_ziemia' && duzy(p.obrys) ? 'majdan' : RODZAJ[p.rodzaj]; if (r) k(r).wielokat(p.obrys); await oddech(); }
  for (const p of M.powierzchnie) if (p.wytnij) k(p.wytnij).wielokat(p.obrys, true);
  for (const o of M.rzezba) if (o.id === 'krag_ogniska') k('zwir').wielokat(o.obrys);
  for (const d of M.drogi) k(DROGA[d.typ] || 'ziemia').pas(d.splajn.p, d.szer); await oddech();
  for (const t of M.trasy) if (t.id === 'motocross') {
    k('ziemia').pas(t.splajn.p, t.szer + .6, true);
    const w = t.szer / 2 - .3, prog = (s, sz) => { const q = t.splajn.w(s), a = -Math.sin(q.kat) * w, b = Math.cos(q.kat) * w; k('piasek').pas([[q.x - a, q.y - b], [q.x + a, q.y + b]], sz); };
    for (const p of t.hopki) if (p.typ === 'mulda') for (let i = 0; i < p.ile; i++) prog(p.s + ((i + .5) / p.ile - .5) * p.dl, 1.1); else if (p.typ === 'stolik') { prog(p.s - p.dl * .24, 1.7); prog(p.s + p.dl * .24, 1.5); } else prog(p.s, 1.7);
  } else if (t.id === 'owce') k('ziemia').pas(t.splajn.p, .9);
  await oddech();

  for (const n of ['ziemia', 'kamien']) if (K[n]) {
    for (const c of M.cieki) if (!c.suchy) K[n].bez(c.splajn.p, c.szer + (c.m === 'wawoz' ? .7 : 2.4)); for (const w of M.wody) K[n].wielokat(w.obrys, true);
    for (const o of M.pomosty) if (o.typ === 'mostek') { const L = o.splajn, P = L.p.filter((_, i) => i * L.krok >= 1.2 && i * L.krok <= L.dl - 1.2); if (P.length > 1) K[n].bez(P, o.szer + 1.4); }
  }
  for (const c of M.cieki) if (c.suchy) k('piasek').pas(c.splajn.p, c.szer + .6); else k('woda').pas(c.splajn.p, c.szer); for (const w of M.wody) k('woda').wielokat(w.obrys); await oddech();

  { const s = new Pola(9).d, z = k('zwir').d; for (const b of M.budynki) for (let i = 0; i < b.obrys.length; i++) odcinek(b.obrys[i], b.obrys[(i + 1) % b.obrys.length], 3.4, (q, v) => { if (v < s[q]) s[q] = v; }); for (let j = 0, q = 0; j < RH; j++) for (let i = 0; i < RW; i++, q++) if (s[q] < 3.4 && z[q] > -ZAS) z[q] = Math.min(z[q], s[q] * 1.7 - 1.7 - 1.5 * Math.sin(i * .37 + Math.sin(j * .21) * 2) * Math.sin(j * .31 + 1)); }

  const A = new Uint8Array(RW * RH).fill(90), ust = (P, r, v, petla) => { for (let i = 0; i < P.length - (petla ? 0 : 1); i++) odcinek(P[i], P[(i + 1) % P.length], r, q => { A[q] = v; }); };
  for (const o of M.rzezba) if (o.m === 'osada' && o.punkty) ust(o.punkty, o.szer / 2 + (o.skarpa || 0) + 2, 0, o.petla); else if (o.id === 'jar') ust(o.punkty, o.szer / 2 + 5, 200); for (const t of M.trasy) if (t.id === 'motocross') ust(t.splajn.p, t.szer / 2 + 5, 255, true);
  { const o = new Pola(9).d, pk = M.trasy.find(t => t.id === 'parkur'); for (const P of [...OSIE, ...(pk ? [pk.splajn.p] : [])]) for (let i = 0; i < P.length - 1; i++) odcinek(P[i], P[i + 1], ZAS, (q, v) => { if (v < o[q]) o[q] = v; }); for (let i = 0; i < A.length; i++) if (o[i] < ZAS) A[i] = Math.max(1, 255 * (1 - o[i] / ZAS)); }

  await oddech(); const bajt = v => Math.min(127, Math.round(63.75 + Math.max(-1, Math.min(1, v / ZAS)) * 63.75)) * 2, pusty = new Uint8Array(RW * RH), pl = n => K[n] ? Uint8Array.from(K[n].d, bajt) : pusty, G = new Uint8Array(RW * RH);
  for (let j = 0, q = 0; j < RH; j++) for (let i = 0; i < RW; i++, q++) G[q] = Math.max(0, Math.min(255, odBrzegu(POLE.x + (i + .5) / SK, POLE.y + (j + .5) / SK) / 16 * 255)); await oddech();
  const me = K.mech?.d, mech = (x, y) => { if (!me) return -ZAS; const i = Math.round((x - POLE.x) * SK - .5), j = Math.round((y - POLE.y) * SK - .5); return i < 0 || j < 0 || i >= RW || j >= RH ? -ZAS : me[j * RW + i]; };
  return {plany: [...['asfalt', 'beton', 'bruk', 'zwir', 'ziemia', 'trawnik', 'piasek', 'kamien', 'woda'].map(pl), G, pl('majdan'), A], mech};
}

export const zPlanow = (P, w = RW, h = RH) => { const n = w * h, a = new Uint8Array(n * 4), [r, g, b, c] = P; for (let i = 0; i < n; i++) { a[i * 4] = r[i]; a[i * 4 + 1] = g[i]; a[i * 4 + 2] = b[i]; a[i * 4 + 3] = c[i]; } return tekstura(a, w, h); };


export async function rysunekGruntu(N = 512, oddech = async () => {}) {
  let z = 77; const los = () => (z = Math.imul(z, 48271) % 2147483647, (z & 0x7fffffff) / 2147483647), out = new Uint8Array(N * N * 4);
  const warstwa = (k, tlo, rys) => { const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', {willReadFrequently: true}); g.fillStyle = tlo; g.fillRect(0, 0, N, N); rys(g, (x, y, r, f) => { for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) if (x + dx > -r && x + dx < N + r && y + dy > -r && y + dy < N + r) { g.save(); g.translate(x + dx, y + dy); f(g); g.restore(); } }); const d = g.getImageData(0, 0, N, N).data; for (let i = 0; i < N * N; i++) out[i * 4 + k] = d[i * 4]; return oddech(); };
  const sz = v => { v = Math.max(0, Math.min(255, v | 0)); return `rgb(${v},${v},${v})`; };
  await warstwa(1, '#808080', (g, w) => { for (let i = 0; i < 2300; i++) { const r = 1.3 + los() ** 3 * 7, x = los() * N, y = los() * N, a = los() * 6, t = 70 + los() * 130, e = .6 + los() * .4; w(x, y, 10, g => { g.rotate(a); g.fillStyle = sz(t - 45); g.beginPath(); g.ellipse(.8, 1.1, r, r * e, 0, 0, 7); g.fill(); g.fillStyle = sz(t + 20); g.beginPath(); g.ellipse(0, 0, r * .9, r * e * .85, 0, 0, 7); g.fill(); }); } });
  await warstwa(2, '#787878', (g, w) => { for (let i = 0; i < 2600; i++) { const x = los() * N, y = los() * N, a = -1.57 + (los() - .5) * 1.5, L = 12 + los() * 26, b = 1.2 + los() * 2.2, t = 60 + los() * 150, k = (los() - .5) * 12; w(x, y, 40, g => { g.rotate(a); g.fillStyle = sz(t); g.beginPath(); g.moveTo(0, -b); g.quadraticCurveTo(L * .6, -b + k * .4, L, k); g.quadraticCurveTo(L * .5, b + k * .4, 0, b); g.fill(); }); } });

  const komorki = async (k, n, roz, sp, wyp, okr) => {
    const P = Array.from({length: n * n}, (_, i) => [.5 + (Math.floor(i / n) % 2) * .35 + (los() - .5) * roz, .5 + (los() - .5) * roz, los(), .86 + los() * .28]), K = new Float32Array(80), gr = q => Math.ceil(q * N / n);
    for (let cv = 0; cv < n; cv++) { await oddech(); for (let cu = 0; cu < n; cu++) {
      let m = 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 1; i++) { const p = P[(cv + j + n) % n * n + (cu + i + n) % n]; K[m++] = cu + i + p[0]; K[m++] = cv + j + p[1]; K[m++] = p[3] * p[3]; K[m++] = p[2]; }
      for (let y = gr(cv); y < gr(cv + 1); y++) for (let x = gr(cu); x < gr(cu + 1); x++) { const u = x / N * n, v = y / N * n; let a = 81, b = 81, q = 0; for (let i = 0; i < 80; i += 4) { const dx = K[i] - u, dy = K[i + 1] - v, d = (dx * dx + dy * dy) * K[i + 2]; if (d < a) { b = a; a = d; q = i; } else if (d < b) b = d; } a = Math.sqrt(a); const e = Math.min(Math.sqrt(b) - a, (okr - a) * 1.1); out[(y * N + x) * 4 + k] = e < sp ? 26 + e / sp * 44 : Math.max(0, Math.min(255, 104 + K[q + 3] * 88 + (K[q] - u + K[q + 1] - v) * wyp + Math.min(1, (e - sp) * 5) * 32)); }
    } }
  };
  await komorki(0, 16, .72, .1, 46, .68); await komorki(3, 6, .6, .13, 14, .82);
  const t = tekstura(out, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t;
}


const c = h => { const q = new T.Color(h); return `vec3(${[q.r, q.g, q.b].map(v => v.toFixed(5)).join()})`; };

export const G_DAL = `vec3 blizej(vec3 P, float od_, float k){ vec3 v=P-cameraPosition; float d=length(v); return cameraPosition+v*(d>od_?(od_+(d-od_)*k)/d:1.); }`;
export const G_PLAN = `vec2 naMape(vec3 P){ return vec2((P.x+${(205 - POLE.x).toFixed(1)})/${POLE.sz.toFixed(1)},(${(195 - POLE.y).toFixed(1)}-P.z)/${POLE.wy.toFixed(1)}); }`;
const G_GRUNT = `
uniform sampler2D tNaw1,tNaw2,tNaw3,tNorm,tRys;
${G_PLAN}
${G_DAL}
vec4 gNorm; float gKal;
vec3 normGruntu(vec3 P, vec3 zapas){ vec2 u=naMape(P); gNorm=texture2D(tNorm,u); vec2 n=(gNorm.rg*255.-128.)/127.; return normalize(vec3(n.x,sqrt(max(.05,1.-dot(n,n))),n.y)); }
float brzegM(float s, float a, float fw){ return smoothstep(-fw,fw,s+a); }
vec3 grunt(vec3 P, vec3 N, vec4 b, float od, inout float szer){
  vec2 u=naMape(P); vec4 m1=(texture2D(tNaw1,u)-.5)*8., m2=(texture2D(tNaw2,u)-.5)*8., m3=texture2D(tNaw3,u); float woda=(m3.r-.5)*8., jez=m3.g*16., majd=(m3.b-.5)*8., mech=(gNorm.a-.5)*8., las=max(0.,gNorm.b*2.-1.), lak=max(0.,1.-gNorm.b*2.), wys=P.y+6.8;
  vec4 w=texture2D(uPedzel,P.xz*vec2(.0113,.0127)+.37)-.5, d=vec4(0.), e=vec4(0.); vec2 ud=P.xz*.3333, ue=mat2(.8,.6,-.6,.8)*P.xz*.193+.21, dx=dFdx(P.xz), dy=dFdy(P.xz); if(od<60.){ d=textureGrad(tRys,ud,dx*.3333,dy*.3333)-.5; e=textureGrad(tRys,ue,mat2(.8,.6,-.6,.8)*dx*.193,mat2(.8,.6,-.6,.8)*dy*.193)-.5; } float bl=1.-smoothstep(14.,60.,od), bs=1.-smoothstep(30.,130.,od), b2=1.-smoothstep(22.,60.,od); d*=bl; e*=b2; gKal=0.;
  float n1=b.r*.5+b.g*.7, n2=b.g*.5+b.b*.8, fw=max(.04,fwidth(P.x)+fwidth(P.z)); fw=min(fw*.5,.6);

  float traw=brzegM(m2.g,n2*1.6,.25+fw), kep=smoothstep(-.12,.22,w.b*.7+b.a*.55);
  vec3 g=mix(${c('#5b7541')},${c('#85964f')},kep); g=mix(g,mix(${c('#8c9a55')},${c('#b3a968')},smoothstep(-.1,.3,w.g+b.b*.4)),lak); g=mix(g,mix(${c('#6c8b48')},${c('#8ba35b')},smoothstep(-.3,.3,w.a+b.b*.3)),traw);
  g*=1.+(d.b*mix(1.15,.75,traw)+e.b*mix(.6,.4,traw)+b.g*.16)*bs+b.b*.14; szer+=d.b*.5*(1.-smoothstep(.0,.3,max(max(m1.a,m1.b),max(m1.r,m2.r)))); float zi=1.; g=mix(g,uTrawa*(.55+dot(g,vec3(.3,.6,.1))*1.7),uTrawaMoc); g=mix(g,g*vec3(1.13,1.03,.8),clamp(b.a*1.3+w.r*.5,0.,.5));
  { float s=smoothstep(.1,.75,las+n2*.45+w.a*.35)*(1.-traw); vec3 r=mix(${c('#5a4a30')},${c('#84683c')},smoothstep(-.3,.35,b.r+d.g)); r=mix(r,uLisB*.55,uLisMoc*.3*smoothstep(.0,.35,b.g+w.b)); r*=1.+d.g*.6; g=mix(g,mix(g*.72,r,.72),s); zi-=s*.75; }
  g=mix(g,vec3(dot(g,vec3(.25,.65,.1))),.24)*vec3(.98,.94,1.04); vec3 k=g; float tw=0.;


  #define RABEK(s,a,ile) k*=1.-ile*smoothstep(.55,.0,abs((s)+(a)+.18))*bs;
  if(mech>-2.) { float s=mech+n2*1.1, a=brzegM(s,0.,.3+fw); vec3 q=mix(${c('#4f7440')},${c('#7f9d4a')},smoothstep(-.25,.3,b.a*.45*bs+w.b*.8+w.g*.4)); q=mix(q,uTrawa*(.5+dot(q,vec3(.3,.6,.1))*1.5),uTrawaMoc*.8)*(1.+b.g*.28+d.g*.35); k=mix(k,q,a); }

  if(majd>-2.) { float s=majd+n1*1.2, a=brzegM(s,0.,.5+fw); vec3 q=mix(${c('#7f8050')},${c('#a6a068')},smoothstep(-.25,.3,w.b*.6+b.b*.6+w.a*.3)); q=mix(q,uTrawa*(.55+dot(q,vec3(.3,.6,.1))*1.5),uTrawaMoc*.55)*(1.+(d.b*.7+e.b*.5)*bs+b.g*.1); float ld=smoothstep(.2,.42,w.a*.75+w.g*.35+b.a*.45+b.g*.12)*smoothstep(.0,2.5,majd); q=mix(q,mix(${c('#8f7a59')},${c('#ab9672')},smoothstep(-.2,.3,b.b+w.r*.5))*(1.+d.g*.6+e.g*.4),ld*.8); k=mix(k,q,a*.92); zi*=1.-a*ld*.6; }

  if(woda>-2.) { float s=woda+n1*.7+w.g*.9+b.b*.5, a=smoothstep(-.85,-.25,s); vec3 q=mix(${c('#7d6d4e')},${c('#544a36')},smoothstep(-.6,.4,s))*(1.+d.g*.8+b.g*.2); q=mix(q,${c('#5d6a3a')}*(1.+d.b),smoothstep(.0,.3,b.b+w.a*.6)*.55*smoothstep(.3,-.5,s)); float ot=smoothstep(.13,.2,e.g)*smoothstep(-1.,-.5,s)*smoothstep(1.4,.3,s); q=mix(q,mix(${c('#a59c8c')},${c('#c9bda6')},b.r+.5)*(1.+d.g*.3),ot*.85); k=mix(k,q,a*.94); zi*=1.-a; tw=max(tw,a*.3); }
  if(m2.r>-2.) { float s=m2.r+n1*.75, a=brzegM(s,0.,.12+fw); RABEK(m2.r,n1*.75,.2) float gl=smoothstep(-.3,.3,w.b+b.b*.5), rab=step(.25,mech); vec3 q=mix(${c('#98825f')},${c('#baa27e')},gl)*(1.+b.g*.13+b.a*.12+d.g*.6); q=mix(q,q*.7,(smoothstep(.42,.1,abs(m2.r-1.))*.75+smoothstep(.3,.1,b.a+w.a+.35)*.3)*bs); 
    q=mix(q,mix(k,q,.35),smoothstep(1.35,1.9,m2.r+n1*.5)*(1.-smoothstep(2.3,3.,m2.r))*smoothstep(-.15,.25,b.a+w.g)*.8); q=mix(q,${c('#4a3527')}*(1.+d.g*.9),rab*smoothstep(-.6,.1,mech)); k=mix(k,q,a); tw=max(tw,a*.4); zi*=1.-a; }
  if(m2.b>-2.) { float s=m2.b+n1*.8, a=brzegM(s,0.,.1+fw); RABEK(m2.b,n1*.8,.12) vec3 q=mix(${c('#cbb995')},${c('#e5d9ba')},smoothstep(-.3,.3,b.b+w.g*.6))*(1.+b.g*.12+d.g*.3); float gr=smoothstep(1.,2.,mech); q=mix(q,${c('#d9d3c2')}*(1.+d.g*.35),gr); q*=1.-gr*smoothstep(.25,.5,abs(fract(m2.b*2.6)-.5))*.22*bl; k=mix(k,q,a); tw=max(tw,a*.5); zi*=1.-a; }
  if(m1.a>-2.) {
    float s=m1.a+n2*1.5+d.g*.6, os=(1.-m3.a)*4.+b.r*.16+b.g*.12, pk=smoothstep(-.4,.6,m2.b+n1*.6); float ks=smoothstep(.14,.42,w.a+b.a*.6+b.g*.2)*smoothstep(3.,.8,m1.a), a=brzegM(s,0.,.18+fw)*(1.-ks*.8); RABEK(m1.a,n2*1.5,.1)
    vec3 q=mix(${c('#85868a')},${c('#a3a4a5')},smoothstep(-.3,.3,w.b*.7+b.b*.4)); q=mix(q,${c('#8f8980')},smoothstep(.05,.45,w.g+w.a*.4)*.4); q=mix(q,mix(${c('#a19e99')},${c('#b5b2ac')},smoothstep(-.3,.3,b.b+w.r)),pk*.7);
    float jz=step(.004,m3.a), ko=smoothstep(.36,.16,abs(os-.95))*(1.-pk)*jz, gr=(smoothstep(.3,.5,abs(os-.95))*smoothstep(1.,.6,abs(os-.95)))*(1.-pk)*jz, sl=smoothstep(1.7,.3,os+b.g*.7)*pk*jz;
    q*=1.+b.g*.05+b.a*.07; q=mix(q,q*vec3(.72,.69,.66),ko*.75); q=mix(q,q*1.1,gr*.7); q=mix(q,q*vec3(.84,.81,.77),sl*.7);
    float lu=(1.-ko*.6)*mix(1.,.62,pk); q*=1.+(d.g*.95+e.g*.6)*lu; q=mix(q,mix(${c('#c4c0b8')},${c('#a39184')},step(.0,b.r)),smoothstep(.2,.27,e.g)*.5*lu*smoothstep(-.25,.1,b.a+w.a)); q=mix(q,q*.68,smoothstep(-.17,-.25,e.g)*.5*lu);
    float mo=w.a*.62+w.g*.3+b.b*.1+ko*.13; mo*=1.-pk; float wn=smoothstep(1.4,2.8,m1.a); q=mix(q,q*vec3(.7,.67,.66),smoothstep(.2,.33,mo)*wn*.8); gKal=smoothstep(.355,.38,mo+b.g*.03)*wn*a; k=mix(k,q,a); tw=max(tw,a*.6); zi*=1.-a; }
  if(m1.b>-2.) { float s=m1.b+n2*1.5+d.r*.5, zj=smoothstep(.2,.42,w.a+b.b*.5)*.6, a=brzegM(s,0.,.1+fw)*(1.-zj*smoothstep(2.5,.8,m1.b)); vec3 q=mix(${c('#a39a90')},${c('#a8958a')},smoothstep(-.1,.45,b.a+b.r*.6)); q=mix(q,${c('#8c8c8e')},smoothstep(.05,.35,b.b+w.g*.5)*.7); float sp=smoothstep(-.16,-.27,d.r); q*=1.+d.r*1.15+b.g*.12; q=mix(q,mix(${c('#5b5140')},g*.6,smoothstep(-.05,.25,w.b+b.a*.4)),sp*.8); k=mix(k,q,a); tw=max(tw,a*.8); zi*=1.-a; szer+=d.r*.75*a; }
  if(m1.g>-2.) { float s=m1.g+n1*.22, a=brzegM(s,0.,.05+fw); RABEK(m1.g,n1*.3,.25) vec3 q=mix(${c('#a9a498')},${c('#c2bcad')},smoothstep(-.3,.3,w.b+b.b*.5))*(1.+b.g*.12+d.g*.2); vec2 pl=abs(fract(vec2(dot(P.xz,vec2(.7431,.6691)),dot(P.xz,vec2(-.6691,.7431)))/3.)-.5); q*=1.-.35*smoothstep(.487,.495,max(pl.x,pl.y))*bl; q=mix(q,g*.8,smoothstep(.3,.45,b.r+w.a*.4)*.4*smoothstep(.485,.47,min(pl.x,pl.y))*0.); k=mix(k,q,a); tw=max(tw,a*.85); zi*=1.-a; }
  if(m1.r>-2.) { float s=m1.r+n1*.45, a=brzegM(s,0.,.06+fw); RABEK(m1.r,n1*.45,.3) gKal*=1.-a*.999; vec3 q=mix(${c('#6d6e71')},${c('#89898a')},smoothstep(-.3,.3,w.b+b.b*.6))*(1.+b.g*.16+d.g*.34); q=mix(q,q*.76,smoothstep(.55,.2,abs(m1.r-1.15))*.55); q=mix(q,${c('#a0927e')},smoothstep(.75,.0,m1.r+b.g)*.65); q=mix(q,q*.6,smoothstep(.03,.0,abs(b.a+w.g*.6-.18))*.6*bl); k=mix(k,q,a); tw=max(tw,a*.75); zi*=1.-a; }
  if(m2.a>-2.) { float s=m2.a+n1*.5+d.a*.55, a=brzegM(s,0.,.06+fw); vec3 q=mix(${c('#9c978a')},${c('#bab19c')},smoothstep(-.1,.4,d.a+b.b*.3))*(1.+b.g*.14+d.a*.5); q=mix(q,mix(${c('#5d7a3c')},g,.5),smoothstep(-.14,-.24,d.a)*.9*bl); q=mix(q,q*vec3(.86,.98,.8),smoothstep(.0,.35,b.a)*.6); k=mix(k,q,a); tw=max(tw,a*.7); zi*=1.-a; szer+=d.a*.5*a; }

  { float sk=clamp((m3.a-.0)*1.05,0.,1.)*(1.-smoothstep(-.5,.5,m1.a)), st=smoothstep(mix(.8,.93,sk),mix(.64,.84,sk),N.y+n1*mix(.09,.05,sk))*(1.-tw)*smoothstep(.1,.5,wys); k=mix(k,mix(${c('#6d5236')},${c('#a07d50')},smoothstep(-.25,.35,b.g+b.b))*(1.+d.g*.6),st*mix(.45,.72,sk)); zi*=1.-st*.6;
    float su=(1.-step(.004,m3.a))*smoothstep(.96,.86,N.y)*(1.-tw); k=mix(k,mix(${c('#8d8a50')},${c('#a89c62')},smoothstep(-.2,.3,b.b+w.g))*(1.+d.b*.8+e.b*.6),su*.55); }
  { float wj=smoothstep(12.,5.,jez+n1*2.), ba=smoothstep(.55,.05,wys+n1*.25)*(1.-wj)*step(woda,-1.5); k=mix(k,mix(${c('#4d4631')},${c('#66683a')},smoothstep(-.1,.35,b.b+w.g))*(1.+d.b*.7+d.g*.4),ba*.9); zi*=1.-ba;
    float br=smoothstep(.62,.18,wys+n1*.32+w.b*.45)*wj; k=mix(k,mix(${c('#a6967a')},${c('#d9ccab')},smoothstep(-.3,.3,b.b+w.g))*(1.+d.g*.4+b.g*.15),br*.85); zi*=1.-br; k*=mix(1.,.58,smoothstep(.2,.04,wys+b.g*.07)); k=mix(k,${c('#77734c')}*(1.+b.b*.4),smoothstep(-.05,-.7,wys)); }

  k=mix(k,mix(uLisA,uLisB,smoothstep(-.3,.4,b.g))*(1.+d.b*.5),smoothstep(.29-.05*las,.35-.05*las,b.r+b.a*.35)*uOpad*(zi*.75+.12)*bs*step(.1,wys));
  k*=1.-las*.12; szer*=mix(.42,.14,tw); return max(k,vec3(0.));
}`;
let mat;

export function materialGruntu({t1, t2, t3, tNorm, tRys}) {
  if (mat) return mat; const uni = {tNaw1: {value: t1}, tNaw2: {value: t2}, tNaw3: {value: t3}, tNorm: {value: tNorm}, tRys: {value: tRys}};
  mat = S.malowany({name: 'grunt', color: '#ffffff', rim: 0}); mat.defines.TEREN = 1; const zrob = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, r) => {
    zrob.call(mat, s, r); Object.assign(s.uniforms, uni); let f = s.fragmentShader; const zam = (a, b) => { if (!f.includes(a)) console.warn('drogi.js: w styl.js zmienil sie fragment: ' + a); f = f.replace(a, b); };
    zam('float cienMapa(vec2 dr){', G_GRUNT + '\nfloat cienMapa(vec2 dr){');
    zam('vec3 N=normalize(inverseTransformDirection(normal,viewMatrix))', 'vec3 N=normGruntu(vSw,normal)'); zam('vec4 b=pedzel(vPed,N);', 'vec4 b=texture2D(uPedzel,vSw.xz*.125)-.5;');
    zam('vec3 alb=diffuseColor.rgb;', 'vec3 alb=grunt(vSw,N,b,od,szer);'); zam('k=zamglij(nasyc(k),vSw);', 'if(gKal>.01){ vec3 rk=reflect(-V,normalize(vec3(b.g*.02,1.,b.r*.02))); k=mix(k,mix(k*.5,nieboGrad(rk)*.92,.42+.5*pow(1.-max(V.y,0.),3.)),gKal*.92); }\n  k=zamglij(nasyc(k),blizej(vSw,220.,.2));'); s.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => 'malowanyTeren'; return mat;
}
