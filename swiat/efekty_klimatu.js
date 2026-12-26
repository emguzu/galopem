 
 
 
 
 
 
 
 
 
 
 
import * as T from '../lib/three.module.js';
import {U} from './styl.js';
const OX = 205, OY = 195, {sin, cos, PI, random, min, max, hypot, floor} = Math, los = (a, b) => a + random() * (b - a), kl = (v, a, b) => v < a ? a : v > b ? b : v;
const PYL = 0, GRUDKA = 1, KRESKA = 2, ISKRA = 3, LISC = 4, BLYSK = 5, KRAG = 6, ZIEMIA = 7, WACHLARZ = 8, KOL = new Map(), barwa = k => { let q = KOL.get(k); if (!q) KOL.set(k, q = new T.Color(k)); return q; };

 
const V_CZ =  `attribute vec4 aP, aV, aR, aK; uniform float uT, uWys; uniform vec3 uSlonce; varying vec2 vU, vS; varying vec4 vK; varying vec3 vI;
void main(){
  float t=uT-aP.w, f=t/max(aR.z,.001), typ=aR.w; gl_Position=vec4(2.,2.,2.,1.); if(t<0.||f>=1.||aR.z<=0.) return;
  float q=aK.w, zn=exp(-q*t), e=(1.-zn)/q, s=fract(sin(dot(aP.xzw,vec3(12.99,78.23,37.7)))*43758.5), r=max(0.,aR.x+aR.y*e); vec3 p=aP.xyz+aV.xyz*e, w=aV.xyz*zn; p.y-=aV.w*(t-e)/q; w.y-=aV.w*(1.-zn)/q;
  bool pyl=typ<.5||typ>6.5&&typ<7.5, os=typ>1.5&&typ<3.5; float ziem=aP.y-.05; vec2 u=position.xy; vec4 m;
  if(typ>5.5&&typ<6.5){ m=viewMatrix*vec4(p+vec3(u.x,.0,u.y)*r,1.); }
  else {
    if(pyl) p.y=max(p.y,ziem)+r*.72; else if(typ>.5&&typ<1.5) p.y=max(p.y,ziem+r*.4); else if(typ>3.5&&typ<4.5){ p.x+=sin(t*3.1+s*20.)*.25*f; p.z+=cos(t*2.7+s*30.)*.25*f; p.y=max(p.y,ziem+.04); } else if(typ>2.5&&typ<3.5){ p.x+=sin(t*4.+s*40.)*.12*t; p.z+=cos(t*3.3+s*50.)*.12*t; }
    if(typ>7.5){ p.y=aP.y; m=viewMatrix*vec4(p,1.); if(-m.z<2.) return; r=aR.x*clamp(-m.z/7.,.85,1.7); float g=1.-pow(1.-min(f*2.6,1.),3.); m.xy+=vec2(u.x*r*(.45+.55*g),(u.y*.5+.5)*r*.72*(.35+.65*g)-r*.05*f); vS=normalize((mat3(viewMatrix)*uSlonce).xy+vec2(0.,.35)); vU=u; vK=vec4(aK.rgb,f); vI=vec3(typ,s,aR.y); gl_Position=projectionMatrix*m; return; }
    if(typ>4.5&&typ<5.5) p.y+=r*.34; m=viewMatrix*vec4(p,1.); if(typ>4.5&&typ<5.5) m.xyz*=1.+1.1/length(m.xyz);
     if(-m.z<1.3) return;
    if(os){ vec3 d=mat3(viewMatrix)*w; vec2 a=d.xy-m.xy*(d.z/min(m.z,-.3)); float L=length(a), l=typ<2.5?r*clamp(L/max(length(w),.01),.4,1.):r*(1.+min(L*.45,3.)); a=L>1e-3?a/L:vec2(0.,1.); float gr=typ<2.5?r*.05:r*.55; gr=max(gr,-m.z*uWys*(typ<2.5?1.3:1.)); m.xy+=a*u.x*l+vec2(-a.y,a.x)*u.y*gr; }
    else { float a=s*6.283+(typ<.5?(s-.5)*t*.8:typ<1.5?(p.y>ziem+r*.5?t:.0)*(s-.5)*16.:typ<4.5&&typ>3.5?(s-.5)*t*7.:0.); if(typ>4.5&&typ<5.5) r*=.45+.55*smoothstep(0.,.4,f);  vec2 k=u*r; if(typ>3.5&&typ<4.5) k.y*=.25+.75*abs(cos(t*(5.+s*4.)+s*9.)); m.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*k; float c=cos(a), n=sin(a); vec2 h=(mat3(viewMatrix)*uSlonce).xy+vec2(0.,.5); vS=normalize(vec2(c*h.x+n*h.y,-n*h.x+c*h.y)); }
  }
  vU=u; vK=vec4(aK.rgb,f); vI=vec3(typ,s,smoothstep(1.3,2.5,-m.z)); gl_Position=projectionMatrix*m;
}`;
const F_CZ =  `uniform sampler2D uPedzel; uniform vec3 uSwiatlo,uPolcien,uMgla,uEfB,uEfT,uEfG,uOpA,uOpB; varying vec2 vU, vS; varying vec4 vK; varying vec3 vI;
void main(){
  float typ=vI.x, s=vI.y, f=vK.w, a=0., dod=0.; vec3 k=vec3(0.); vec2 u=vU; float d=length(u);
  if(typ>7.5){
    float y=u.y*.5+.5, bok=u.x*vI.z>0.?1.:.72, an=atan(u.x,y*.9+.05), aa=abs(an)/1.5708, l=length(vec2(u.x,y*.95));
    vec4 n=texture2D(uPedzel,vec2(an*.62+s*7.,l*.09-f*.12+s*3.)), o=texture2D(uPedzel,u*.21+s*5.);
    float zas=bok*(.3+.7*smoothstep(.1,.55,aa))*(1.-.35*smoothstep(.8,1.,aa)), q=zas*(.66+.44*n.r)*(.78+.4*n.b)-l, dz=l-f*f*.95-(o.g-.5)*.5*f; if(q<0.||dz<0.) discard;
    float br=smoothstep(.17,.04,q)*smoothstep(-.35,.35,dot(normalize(u+vec2(0.,.3)),vS)+(n.g-.5)*.7); k=mix(mix(uEfG,vK.rgb*.45,.45)*(uPolcien*1.1+.16)*(.75+.7*n.g),mix(vK.rgb,uEfB,.35)*(uSwiatlo*.7+.2),br); k=mix(k,uEfT,step(q,.018)*(1.-br)*.7);
    a=.95*smoothstep(1.,.7,f+(o.a-.5)*.4)*smoothstep(-.02,.07,y-u.x*u.x*.17-(o.r-.5)*.1); if(a<.02) discard;
  } else if(typ<.5||typ>6.5){
    float zi=step(6.5,typ); vec4 n=texture2D(uPedzel,u*.11+s*7.), o=texture2D(uPedzel,u*.07+s*3.); float e=d+(n.g-.5)*.2+(o.a-.5)*.62, br=.88-f*f*.5;
    a=(1.-smoothstep(br-.42,br,e))*mix(.68,.78,zi)*(1.-f)*(1.-f*f*.5)*vI.z*smoothstep(0.,.08,f)*smoothstep(1.,.78,d); if(a<.012) discard;
    float sw=smoothstep(-.14,.14,dot(u,vS)*.6+(n.b-.5)*.4+(o.b-.5)*.3); k=mix(vK.rgb,uMgla,mix(.4,.12,zi)); k*=mix(uPolcien*.8+.08,uSwiatlo*.86+.34,sw);
  } else if(typ<1.5){
    float an=atan(u.y,u.x), e=d/(.82+.1*sin(an*2.+s*20.)+.08*sin(an*5.+s*50.)); if(e>1.) discard; a=.96; k=uEfG*(dot(u,vS)>.12?uSwiatlo*2.6+.3:uPolcien*.9+.1); k=mix(k,uEfT,step(.8,e)*.7);
  } else if(typ<2.5){
    float x=u.x, n=texture2D(uPedzel,vec2(x*.16+s*5.,u.y*.045+s*9.)).r, sz=(1.-x*x)*(.55+.45*x); if(abs(u.y)>sz||x<f*2.2-1.2||n<.2+.45*f+.25*(1.-x)*.5) discard; a=mix(.62,.88,step(.9,vK.r))*(1.-f*f)*vI.z; k=vK.r>.9?uEfB:mix(uEfT,mix(vK.rgb,uMgla,.5)*.55,.45);
  } else if(typ<3.5){ float e=max(0.,1.-length(vec2(u.x,u.y))); a=1.; dod=1.; k=vK.rgb*(e*e*.8+smoothstep(.45,.75,e)*2.2)*(1.-f*f)*(.75+.25*sin(f*40.+s*30.)); }
  else if(typ<4.5){ float b=.5*(1.-u.x*u.x)*(1.-.35*u.x)*(1.+.25*sin(u.x*16.)); if(abs(u.y)>b) discard; a=smoothstep(1.,.82,f); k=mix(uOpA,uOpB,s)*mix(uPolcien,uSwiatlo,step(.4,fract(s*7.)))*(abs(u.y)<.05?.55:1.); }
  else if(typ<5.5){
    float an=atan(u.y,u.x)/6.2832+.5, q=an*(11.+floor(s*5.))+sin(an*18.85+s*40.)*.55, n=texture2D(uPedzel,u*.12+s).r-.5, zab=abs(fract(q)-.5)*2., h=fract(sin(floor(q)*17.+s*90.)*43.7), br=mix(.35+.62*h*h,.2,pow(zab,.55))+n*.1; if(d>br||d<f*f*.75+n*.2*f||(vS.y>-2.&&dot(u,vS)<-.42)) discard; a=.92*(1.-f*f*f); k=uEfB*vK.rgb*.95; }
  else { float n=texture2D(uPedzel,vec2(atan(u.y,u.x)*.6366,d*.3+s)).g-.5, br=.86; a=smoothstep(br-.5,br-.12,d+n*.25)*(1.-smoothstep(br-.02,br+.06,d+n*.3))*.55*(1.-f)*vI.z; if(a<.01) discard; k=mix(vK.rgb,uMgla,.5)*(uSwiatlo*.55+.3); }
  gl_FragColor=vec4(k,1.);
  #include <colorspace_fragment>
  gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-dod));
}`;

 
 
class Gniazda {
  constructor(n, komorka, zasieg, blisko, ziarno) { Object.assign(this, {n, komorka, zasieg, blisko, ziarno, czas: 0}); this.G = Array.from({length: n}, () => ({k: null, a: 0, cel: 0})); }
  los(i, j, q) { const s = sin(i * 127.1 + j * 311.7 + q * 74.7 + this.ziarno) * 43758.5453; return s - floor(s); }
  aktualizuj(dt, x, y, kx, ky, ile, dobry, ustaw, {odstep = 0, bok = 0} = {}) {
    this.czas -= dt; if (this.czas <= 0) {
      this.czas = .25; const K = this.komorka, R = this.zasieg, L = []; for (let i = floor((x - R) / K); i <= floor((x + R) / K); i++) for (let j = floor((y - R) / K); j <= floor((y + R) / K); j++) { const px = (i + .15 + .7 * this.los(i, j, 1)) * K, py = (j + .15 + .7 * this.los(i, j, 2)) * K, d = hypot(px - x, py - y); if (d > R || d < this.blisko * .6 || !dobry(px, py)) continue; const c = ((px - x) * kx + (py - y) * ky) / d; if (c < -.1 || bok && Math.abs((px - x) * ky - (py - y) * kx) < bok) continue; const k = i * 100003 + j; L.push({k, px, py, w: Math.abs(d - this.blisko * 1.6) * (1.8 - c) - (this.G.some(g => g.k === k && g.cel) ? 4 : 0), s: this.los(i, j, 3)}); }
      L.sort((a, b) => a.w - b.w); if (odstep) { const W = []; for (const q of L) { q.kat = Math.atan2(q.py - y, q.px - x); if (W.length < ile && W.every(o => Math.abs(Math.atan2(sin(o.kat - q.kat), cos(o.kat - q.kat))) > odstep)) W.push(q); } L.splice(0, L.length, ...W); } L.length = min(L.length, ile, this.n); for (const g of this.G) g.cel = L.some(q => q.k === g.k) ? 1 : 0; for (const q of L) if (!this.G.some(g => g.k === q.k)) { const g = this.G.find(g => !g.cel && g.a <= .001); if (g) { g.k = q.k; g.cel = 1; ustaw(g, q); } }
    }
    let zyje = 0; for (const g of this.G) { g.a = kl(g.a + (g.cel ? dt : -dt) / .9, 0, 1); if (g.a > 0) zyje++; } return zyje;
  }
  odNowa() { this.czas = 0; for (const g of this.G) { g.k = null; g.a = 0; g.cel = 0; } }
}
const plyta = (n, dolem) => { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(dolem ? [-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0] : [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = n; return g; };
const V_SN = `attribute vec4 gdzie; attribute vec2 los; uniform vec3 uSlonce; uniform float uCzas; varying vec2 vU; varying float vA;
void main(){ float D=20.+6.*los.y; vec3 os=normalize(uSlonce+vec3(0.,.12,0.)), c=gdzie.xyz+os*D*.5, bo=normalize(cross(os,cameraPosition-c)), p=gdzie.xyz+os*(position.y*D-1.)+bo*position.x*(4.2+3.4*los.y)*(1.-position.y*.3); vU=vec2(position.x+.5,position.y); float od=distance(cameraPosition,p);
 vA=gdzie.w*smoothstep(3.,9.,od)*(.75+.25*sin(uCzas*.4+los.x*20.))*smoothstep(-.35,.75,dot(normalize(c-cameraPosition),uSlonce))*smoothstep(.12,.5,length(cross(os,normalize(c-cameraPosition)))); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const F_SN = `uniform vec3 uSnopy; uniform sampler2D uPedzel; uniform float uCzas; varying vec2 vU; varying float vA;
void main(){ float b=texture2D(uPedzel,vec2(vU.y*.12,vU.x*.35+uCzas*.004)).g, x=4.*vU.x*(1.-vU.x), a=x*x*smoothstep(.1,.5,vU.y)*smoothstep(1.,.45,vU.y)*(.35+.8*b); gl_FragColor=vec4(uSnopy*a*vA*.52,1.);\n#include <colorspace_fragment>\n}`;
const V_PA = `attribute vec4 gdzie; attribute vec2 los; uniform float uCzas; uniform vec4 uMglaP; varying vec2 vU; varying float vA,vL;
void main(){ vec3 c=gdzie.xyz+vec3(sin(uCzas*.05+los.x*30.)*3.,0.,cos(uCzas*.04+los.y*30.)*3.), v=cameraPosition-c; vec3 bo=normalize(vec3(v.z,0.,-v.x)); float od=length(v.xz); vec3 p=c+bo*position.x*(30.+16.*los.x)+vec3(0.,position.y*(3.4+2.6*los.y)-.5,0.); vU=vec2(position.x+.5,position.y); vL=los.x*7.+los.y; vA=gdzie.w*smoothstep(max(12.,uMglaP.x*.75),max(24.,uMglaP.x*1.25),od); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const F_PA = `uniform vec3 uMgla,uNDol; uniform float uPasma,uCzas; uniform sampler2D uPedzel; varying vec2 vU; varying float vA,vL;
void main(){ vec4 n=texture2D(uPedzel,vec2(vU.x*.55+vL+uCzas*.0025,vU.y*.13+vL*3.)); float g=4.*vU.y*(1.-vU.y), b=smoothstep(0.,.3,vU.x)*smoothstep(1.,.7,vU.x), a=smoothstep(.45,1.1,n.a*.6+n.b*.45+g*.42)*smoothstep(0.,.35,vU.y)*smoothstep(1.,.5,vU.y+n.g*.18)*b*vA*uPasma*.85; if(a<.01) discard; gl_FragColor=vec4(mix(uMgla,uNDol,.3+.25*vU.y),1.);\n#include <colorspace_fragment>\ngl_FragColor.a=a; }`;

const ILE = [{cz: .5, sn: 0, pa: 0, paOd: 9}, {cz: .75, sn: 3, pa: 4, paOd: .6}, {cz: 1, sn: 5, pa: 7, paOd: .05}];  
export class Klimat {
   
  constructor(scena, {grunt = () => 0, korony = null, jakosc = 1, n = 320} = {}) {
    Object.assign(this, {grunt, korony, n, i: 0, koniec: 0, brudne: false, O: [], oIsk: 0, oDr: 0, oSm: 0, oLi: 0, ile: 6, pal: null}); this.uT = {value: 0};
    const g = plyta(n), at = this.D = {}; for (const k of ['aP', 'aV', 'aR', 'aK']) { at[k] = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(T.DynamicDrawUsage); g.setAttribute(k, at[k]); }
    this.wys = {value: .001}; const U1 = k => Object.fromEntries(k.split(' ').map(q => [q, U[q]])), siatka = (g, vs, fs, u, o, nazwa, rz) => { const m = new T.Mesh(g, new T.ShaderMaterial({name: nazwa, vertexShader: vs, fragmentShader: fs, uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, ...o})); m.frustumCulled = false; m.renderOrder = rz; m.userData.styl = false; m.name = nazwa; m.visible = false; scena.add(m); return m; };
    this.siatka = siatka(g, V_CZ, F_CZ, {...U1('uPedzel uSwiatlo uPolcien uMgla uEfB uEfT uEfG uOpA uOpB uSlonce'), uT: this.uT, uWys: this.wys}, {blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor}, 'klimat_czastki', 13);
    const pl = (n) => { const g = plyta(n, true), a = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(T.DynamicDrawUsage), b = new T.InstancedBufferAttribute(new Float32Array(n * 2), 2); g.setAttribute('gdzie', a); g.setAttribute('los', b); return [g, a, b]; };
    { const [g, a, b] = pl(8); this.sn = {G: new Gniazda(8, 13, 46, 11, 3), a, b, m: siatka(g, V_SN, F_SN, U1('uSlonce uCzas uSnopy uPedzel'), {blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcColorFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor}, 'klimat_snopy', 15)}; }
    { const [g, a, b] = pl(7); this.pa = {G: new Gniazda(7, 24, 78, 24, 11), a, b, m: siatka(g, V_PA, F_PA, U1('uMgla uNDol uPasma uCzas uPedzel uMglaP'), {}, 'klimat_pasma', 11)}; }
    this.ustawJakosc(jakosc);
  }
  ustawJakosc(j) { this.J = ILE[kl(j | 0, 0, 2)]; }
   
  daj(typ, x, y, z, vx, vy, vz, {r = .15, dr = 0, t = .8, k = '#ffffff', g = 0, op = 2, j = 0} = {}) {
    const i = this.i = (this.i + 1) % this.n, D = this.D, c = barwa(k), q = 1 + (random() - .5) * j, T0 = this.uT.value; t *= los(.8, 1.2); D.aP.setXYZW(i, x - OX, z, OY - y, T0); D.aV.setXYZW(i, vx, vz, -vy, g); D.aR.setXYZW(i, r, dr, t, typ); D.aK.setXYZW(i, c.r * q, c.g * q, c.b * q, op); this.koniec = max(this.koniec, T0 + t); this.brudne = true;
  }
  _ile(n) { const v = n * this.J.cz; return floor(v) + (random() < v % 1 ? 1 : 0); }
   
   
  blysk({x, y, z, sila = 1}, r = 1.2) { this.daj(BLYSK, x, y, z, 0, 0, 0, {r: r * (.7 + .5 * sila), t: .17}); }
   
  kreski({x, y, z, kat = 0, sila = 1, kolor = '#8a6a4a'}, ile = 6, tyl = false, jasne = false) { for (let i = this._ile(ile); i--;) { const a = tyl ? kat + PI + los(-.35, .35) : random() * 2 * PI, v = los(3, 6) * (.6 + sila * .6), w = tyl ? los(.1, .5) : los(.35, 1.1); this.daj(KRESKA, x + cos(a) * .5, y + sin(a) * .5, z + los(.1, .4), cos(a) * v * cos(w), sin(a) * v * cos(w), v * sin(w), {r: los(.35, .8) * (.6 + sila * .5), dr: .5, t: los(.2, .34), op: 5, k: jasne ? '#ffffff' : kolor}); } }
  grudki({x, y, z, kat = 0, v = 0, sila = 1}, ile = 10, tyl = 1) { for (let i = this._ile(ile); i--;) { const a = tyl ? kat + PI + los(-.8, .8) : random() * 2 * PI, s = los(.6, 3.2) * (.5 + sila * .7); this.daj(GRUDKA, x + los(-.2, .2), y + los(-.2, .2), z + .05, cos(a) * s + cos(kat) * v * .25, sin(a) * s + sin(kat) * v * .25, los(1.6, 5.6) * (.55 + sila * .5), {r: .026 + .085 * random() ** 2.4, t: los(.7, 1.1), g: 9.8, op: .35}); } }
  pyl({x, y, z, kat = 0, v = 0, sila = 1, kolor = '#c9b58c'}, ile = 8, tyl = 0, ziemi = 0, m = 1) { for (let i = this._ile(ile); i--;) { const a = tyl ? kat + PI + los(-.7, .7) : random() * 2 * PI, s = los(.6, 2.6) * (.5 + sila * .7) * m, zi = i < ile * ziemi; this.daj(zi ? ZIEMIA : PYL, x + cos(a) * .25, y + sin(a) * .25, z + .03, cos(a) * s + cos(kat) * v * .12, sin(a) * s + sin(kat) * v * .12, los(.2, 1.3) * sila * (zi ? 1.9 : 1) * (tyl ? m : 1), {r: los(.16, .27) * m, dr: los(.8, 1.4) * (.6 + sila * .4) * m, t: los(.7, 1.15) * (zi ? .65 : 1), k: kolor, op: 2.1, g: zi ? 3 : -.12, j: .25}); } }
  iskry({x, y, z}, ile = 6, sila = 1) { for (let i = 0; i < ile; i++) { const a = random() * 2 * PI, s = los(.05, .4) * sila; this.daj(ISKRA, x + cos(a) * .18, y + sin(a) * .18, z + los(0, .3), cos(a) * s, sin(a) * s, los(1.1, 2.1) * sila, {r: los(.016, .034), t: los(1.3, 2.3), k: random() < .3 ? '#ffd890' : '#ff8a30', g: -.25, op: .7}); } }
  liscie({x, y, z, kat = 0, v = 0}, ile = 2) { for (let i = this._ile(ile); i--;) { const b = random() < .5 ? -1 : 1, s = los(.6, 2.2); this.daj(LISC, x + los(-.4, .4), y + los(-.4, .4), z + .06, cos(kat) * v * .38 - sin(kat) * b * s, sin(kat) * v * .38 + cos(kat) * b * s, los(1.2, 3), {r: .06 + .12 * random() ** 3, t: los(1.3, 2.3), g: 2.6, op: 1.7}); } }
   
   
  wachlarz({x, y, z, kat = 0, v = 0, kolor = '#8a6a4a'}, szer = 1.6, t = .5, strona = random() < .5 ? -1 : 1) { this.daj(WACHLARZ, x, y, z - .04, cos(kat) * v * .4, sin(kat) * v * .4, 0, {r: szer, dr: strona, t, k: kolor, op: 3}); }
   
  _mocny(e, r) { const t = this.uT.value; if ((e.sila ?? 0) < .7 || t - (this.tBl ?? -9) < 1.5) return; this.tBl = t; this.blysk(e, r); }
  wybicie(e) { const s = e.sila ?? .8, c = cos(e.kat || 0), n = sin(e.kat || 0), q = {...e, sila: s, x: e.x - c * .7, y: e.y - n * .7}; this._mocny({...q, z: q.z + .35}, 1.2); this.wachlarz({...q, x: e.x - c * .4, y: e.y - n * .4}, 1.15 + .5 * s, .46); this.pyl(q, 5 + 5 * s, 1, .3, 1.25); this.grudki(q, 9 + 8 * s, 1); this.kreski(q, 5 + 4 * s, true); if (this.lisciaste()) this.liscie(e, 3); }
  ladowanie(e) { const s = e.sila ?? .6, c = cos(e.kat || 0), n = sin(e.kat || 0), v = e.v || 0; this._mocny({...e, z: e.z + .2}, 1.35); this.daj(KRAG, e.x, e.y, e.z + .07, c * v * .3, n * v * .3, 0, {r: .6, dr: 4 + 4 * s, t: .4, k: e.kolor || '#c9b58c', op: 2.2}); if (s > .25) this.wachlarz({...e, x: e.x + c * .25, y: e.y + n * .25}, 1.2 + .65 * s, .42 + .14 * s); for (const b of [-1, 1]) this.pyl({...e, kat: (e.kat || 0) + b * 1.05, v: v * .4, sila: .4 + s * .7}, 2 + 4 * s, 1, .25, 1.05 + .2 * s); this.grudki({...e, sila: .4 + s * .8}, 5 + 12 * s, 1); this.kreski({...e, sila: s}, 2 + 6 * s, true); if (this.lisciaste()) this.liscie(e, 4 * s); }
  kopyto(e) { const v = e.v || 0; if (v < 2) return; const s = kl(v / 11, .2, 1); this.pyl({...e, sila: .35 + s * .45}, v > 7.5 ? 2 : 1, 1, .2, 1.1); if (v > 6) this.grudki({...e, sila: s * .75}, 1.8, 1); if (v > 4 && this.lisciaste()) this.liscie(e, .5); }
   
  drift(e, dt = 1 / 60) { const p = Math.abs(e.poslizg || 0) * min(1, (e.v || 0) / 5); if (p < .12) return; this.oDr += dt * (10 + 26 * p); while (this.oDr > 1) { this.oDr--; const b = Math.sign(e.bok ?? e.poslizg) || 1, q = {...e, kat: (e.kat || 0) - b * .9, x: e.x - cos(e.kat) * .7, y: e.y - sin(e.kat) * .7, sila: .5 + p * .6}, w = random(); w < .5 ? this.pyl(q, 1, 1, w < .16 ? 1 : 0) : w < .9 ? this.grudki(q, 1.4, 1) : this.kreski(q, 1, true); } }
  start(e) { this._mocny({sila: 1, ...e, x: e.x - cos(e.kat || 0), y: e.y - sin(e.kat || 0), z: e.z + .4}, 1.1); this.wachlarz({...e, x: e.x - cos(e.kat || 0) * .8, y: e.y - sin(e.kat || 0) * .8}, 1.5, .5); this.pyl({...e, sila: .9}, 14, 1, .4, 1.3); this.grudki({...e, sila: .8}, 9, 1); this.kreski({...e, sila: 1}, 6, true); }
  zdarzenie(e) { const t = e.typ || e.co; if (!['wybicie', 'ladowanie', 'kopyto', 'start'].includes(t)) return false; this[t](e); return true; }
   
  ognie(L) { this.O = L || []; }
  lisciaste() { return U.uOpad.value > .3; }
   
  przeskok() { this.sn.G.odNowa(); this.pa.G.odNowa(); this.skok = true; }
  aktualizuj(dt, kamera, g) {
    const t = this.uT.value += dt, x = g?.x ?? kamera.position.x + OX, y = g?.y ?? OY - kamera.position.z;
    if (dt > 0 && g) {
      const k = g.kat || 0, v = g.v || 0; U.uJezP.value.set(x - OX, (g.z || 0) + 1, OY - y, kl((v - 3) / 7, 0, 1)); U.uJezK.value.set(cos(k) * v, 0, -sin(k) * v);
      if (g.poslizg && !g.wPow) this.drift(g, dt);
      if (g.kto === 'motor') { if (g.wPow && v > 4) { this.oSm += dt * 15; while (this.oSm > 1) { this.oSm--; const b = los(-.45, .45); this.daj(KRESKA, x - cos(k) * los(.9, 1.5) - sin(k) * b, y - sin(k) * los(.9, 1.5) + cos(k) * b, (g.z || 0) + los(.05, .9), cos(k) * v * .55, sin(k) * v * .55, los(-.3, .5), {r: los(.5, 1.1), t: .3, op: 4, k: g.kolor || '#8a6a4a'}); } } else if ((g.gaz || 0) > .5 && v > 3) { this.oSm += dt * min(22, 6 + v * 1.4); while (this.oSm > 1) { this.oSm--; const q = {...g, x: x - cos(k) * .8, y: y - sin(k) * .8, sila: .5}; random() < .55 ? this.pyl(q, 1, 1) : this.grudki(q, 1.2, 1); } } }
    }
    if (dt > 0 && this.O.length) { this.oIsk += dt; if (this.oIsk > .1) { for (const o of this.O) if (hypot(o.x - x, o.y - y) < 45) { const n = this.oIsk * 8 * (o.moc ?? 1); this.iskry(o, floor(n) + (random() < n % 1 ? 1 : 0)); } this.oIsk = 0; } }
    const m = this.siatka; m.visible = t < this.koniec; this.wys.value = .0021 / (kamera.projectionMatrix.elements[5] || 1); if (this.brudne) { for (const k in this.D) this.D[k].needsUpdate = true; this.brudne = false; }
    const e = kamera.matrixWorld.elements, kx = -e[8], ky = e[10], h = hypot(kx, ky) || 1, D = this.skok ? (this.skok = false, 1) : dt, cx = kamera.position.x + OX, cy = OY - kamera.position.z, rusz = (S, ile, dobry, gora, op) => { const zyje = ile || S.G.G.some(q => q.a > 0) ? S.G.aktualizuj(D, cx, cy, kx / h, ky / h, ile, dobry, (q, c) => { const i = S.G.G.indexOf(q); S.a.setXYZW(i, c.px - OX, this.grunt(c.px, c.py) + gora, OY - c.py, 0); S.b.setXY(i, c.s, (c.s * 7.7) % 1); S.b.needsUpdate = true; }, op) : 0; S.m.visible = zyje > 0; if (zyje) { S.G.G.forEach((q, i) => S.a.setW(i, q.a * q.a * (3 - 2 * q.a))); S.a.needsUpdate = true; } };
    rusz(this.sn, min(this.J.sn, Math.round(U.uSnIle.value)), (a, b) => !this.korony || this.korony(a, b), 0, {odstep: .22, bok: 3.5}); rusz(this.pa, U.uPasma.value > this.J.paOd ? this.J.pa : 0, () => true, 0);
  }
  zwolnij() { for (const m of [this.siatka, this.sn.m, this.pa.m]) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); } }
}

