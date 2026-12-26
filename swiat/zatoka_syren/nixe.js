 
 
 
import {T, Model, Spr, kap, el, para, pole, promien, kl, mix, gl, prz, mieszK, ton, dogon, konczyna} from '../../postacie/rdzen.js';
import {Twarz, uvTwarzy, BIALE, MINY} from '../../postacie/twarz.js';
const {sin, cos, PI, max, min, hypot, abs, sqrt, exp} = Math, TAU = PI * 2, STR = [['L', -1], ['P', 1]];
 
MINY.nixe_ulga ??= {b: [1.85, 2.0, 1.45], g: .1, d: 0, r: 1, usta: 'o', szer: .7};
export const LINIA = .66, SKALA = 1.42;  

 
export function grzebien(M, kosc, o, X, Y, N, r, {zebow = 6} = {}) {
  const g = (x, y, z) => [0, 1, 2].map(i => o[i] + X[i] * x + Y[i] * y + N[i] * z), O = [], n = 7; O.push([-r * .9, 0], [r * .9, 0]);
  for (let i = 0; i <= n; i++) { const a = PI * (.06 + .88 * i / n), q = r * (i % 2 ? 1.12 : .98); O.push([cos(a) * q * 1.08, sin(a) * q]); }
  M.plyta(O, r * .3, '#f07a55', kosc, {faza: r * .1, gdzie: g}); const t0 = M.tusz; M.tusz = false;
  for (const s of [-1, 1]) for (let i = 1; i < n; i++) { const a = PI * (.06 + .88 * i / n), c = cos(a), q = sin(a), k = M.p.length / 3, w = r * .055, nn = N.map(v => v * s); for (const [u, v] of [[.12, -1], [.12, 1], [.98, -1], [.98, 1]]) M.pkt(...g(c * r * u - q * w * v, q * r * u + c * w * v + r * .02, s * r * .158), nn, u > .5 ? '#ffd9bd' : '#b8432f', kosc); s < 0 ? (M.tr(k, k + 1, k + 2), M.tr(k + 1, k + 3, k + 2)) : (M.tr(k, k + 2, k + 1), M.tr(k + 1, k + 2, k + 3)); }
  for (let i = 0; i < zebow; i++) { const x = mix(-.74, .74, i / (zebow - 1)) * r; M.rura([{p: g(x, r * .05, 0), a: r * .075, b: r * .075, k: '#ffc49c', w: kosc}, {p: g(x * 1.04, -r * .82, 0), a: r * .03, b: r * .03, k: '#fff3e2', w: kosc}], 3, {zam: [0, 0]}); } M.tusz = t0;
}
 
export function kwiat(M, kosc, c, d, r, kol, sr = '#f3b52c', n = 5) {
  const D = new T.Vector3(...d).normalize(), A = new T.Vector3(.3, .2, .9).cross(D).normalize(), B = new T.Vector3().crossVectors(D, A), t0 = M.tusz; M.tusz = false;
  for (let i = 0; i < n; i++) { const a = i / n * TAU, k = M.p.length / 3, P = (u, w, h) => { const x = cos(a) * u - sin(a) * w, y = sin(a) * u + cos(a) * w; return [c[0] + A.x * x + B.x * y + D.x * h, c[1] + A.y * x + B.y * y + D.y * h, c[2] + A.z * x + B.z * y + D.z * h]; }; for (const [u, w, h, q] of [[0, 0, 0, .75], [r * .62, r * .46, r * .16, 1], [r * 1.05, 0, r * .3, 1.08], [r * .62, -r * .46, r * .16, 1]]) M.pkt(...P(u, w, h), [D.x, D.y, D.z], ton(kol, q), kosc); M.tr(k, k + 2, k + 1); M.tr(k, k + 3, k + 2); }
  M.tusz = t0; M.kula([c[0] + D.x * r * .16, c[1] + D.y * r * .16, c[2] + D.z * r * .16], [r * .3, r * .3, r * .3], sr, kosc, {nx: 4, ny: 3, f1: 1.7});
}
 
function luski(m) {
  const stare = m.onBeforeCompile, kl0 = m.customProgramCacheKey(); m.onBeforeCompile = (s, r) => { stare(s, r); s.fragmentShader = s.fragmentShader.replace('float fKr=0.;', `if(vWlos.z>.1&&vWlos.z<.4){
  vec2 q=vWlos.xy, c; float naj=9., wz=0.; float r0=floor(q.x); for(int i=0;i<2;i++){ float rz=r0-float(i), k=q.y+.5*mod(rz,2.); vec2 d=vec2((q.x-rz)*.62,fract(k)-.5); float l=length(d); if(l<.62&&naj>8.){ naj=l; c=vec2(rz,floor(k)); } }
  float px=fwidth(q.x)+fwidth(q.y), widac=smoothstep(.75,.25,px), h=fract(sin(dot(c,vec2(12.9,78.2)))*437.5); diffuseColor.rgb*=mix(1.,(.86+.3*h)*mix(1.18,.62,smoothstep(.3,.6,naj+b.g*.08)),widac); diffuseColor.rgb+=vec3(.10,.13,.05)*widac*step(.62,h)*smoothstep(.3,.12,naj); }
float fKr=0.;`); }; m.customProgramCacheKey = () => kl0 + 'Luski';
}

 
function swiecenie(m, u) {
  const stare = m.onBeforeCompile, kl0 = m.customProgramCacheKey(); m.onBeforeCompile = (s, r) => { stare(s, r); s.uniforms.uNix = u; s.fragmentShader = s.fragmentShader.replace('void main(){', 'uniform vec2 uNix;\nvoid main(){').replace('k=zamglij(nasyc(k),vSw);', `if(uNix.x>0.){ float wd=smoothstep(1.7,0.,vSw.y-uNix.y); k+=uNix.x*(alb*vec3(.30,.46,.50)*(.55+.9*wd)+vec3(.10,.42,.40)*smoothstep(.5,.85,1.-ndv+szer*.3)*(.35+.65*alb.g)); }
  k=zamglij(nasyc(k),vSw);`); }; m.customProgramCacheKey = () => kl0 + 'Swiec';
}

export function stworzNixe({kontur = true} = {}) {
  const BO = [], bezOdb = f => { const a = M.i.length; f(); BO.push([a, M.i.length]); }, SK = '#f0c6a6', WL = '#1f7f70', wc = '#13504f', wj = '#58bd98', wJ = '#a6ebbe', LI = '#66803a', M = new Model(), K = M.K, tw = new Twarz({skora: SK, wlosy: WL, brwi: '#1f5a50', oczy: '#2f8f7c', rzesy: true, rumieniec: '#e87a6a', tecz: .86, brg: .8, brk: .12, rum: .9, asym: .25}); tw.uk = {oczy: 232, roz: 102, r: 64, usta: 374, nos: 316, wu: 62}; tw.klucz = ''; tw.rysuj('spokoj');
  const zR = .115, RA = s => [0, .935, s * zR], LO = s => [0, .752, s * (zR + .05)], NA = s => [.012, .582, s * (zR + .09)];
  M.kosc('biodra', null, [0, .64, 0]).kosc('piers', 'biodra', [0, .8, 0]).kosc('glowa', 'piers', [.004, 1.0, 0]).kosc('wianek', 'glowa', [0, 1.27, 0]);
  for (const [n, s] of STR) M.kosc('ra' + n, 'piers', RA(s)).kosc('pr' + n, 'ra' + n, LO(s)).kosc('dl' + n, 'pr' + n, NA(s));
   
  const OG = [[0, .665, .1, .124], [0, .6, .118, .138], [-.01, .52, .126, .14], [-.045, .42, .124, .134], [-.12, .32, .117, .124], [-.235, .24, .104, .108], [-.38, .195, .087, .09], [-.53, .185, .068, .069], [-.67, .2, .05, .05], [-.79, .23, .036, .034], [-.86, .255, .028, .025]], OK = [2, 4, 5, 6, 7, 8, 9], LAN = {og: []};
  OK.forEach((i, j) => { M.kosc('og' + j, j ? 'og' + (j - 1) : 'biodra', OG[i]); LAN.og.push(K['og' + j]); }); const wO = i => { if (i < 2) return 'biodra'; let j = 0; while (j < OK.length - 1 && OK[j + 1] <= i) j++; return OK[j] === i ? [['og' + j, .5], [j ? 'og' + (j - 1) : 'biodra', .5]] : 'og' + j; };
  { const st = M.p.length / 3, ist = M.i.length, n = 10, R = []; let dl = 0; OG.forEach(([x, y, a, b], i) => { const A = OG[max(0, i - 1)], B = OG[min(OG.length - 1, i + 1)], l = hypot(B[0] - A[0], B[1] - A[1]), tx = (B[0] - A[0]) / l, ty = (B[1] - A[1]) / l; if (i) dl += hypot(x - OG[i - 1][0], y - OG[i - 1][1]); R.push(M.p.length / 3); for (let j = 0; j <= n; j++) { const f = j / n * TAU, c = cos(f), q = sin(f), g = i / (OG.length - 1), brz = prz(.2, .9, -c * -1 * 1), k = mieszK(mieszK('#2f9a86', '#1f6f8c', prz(.35, 1, g)), '#a9d88a', prz(.35, 1, c) * (1 - g * .6)); M.pkt(x - ty * a * c, y + tx * a * c, b * q, [0, 1, 0], k, wO(i), 0, undefined, [dl / .046, j / n * 10, .25]); } }); for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < n; j++) { const a = R[i] + j, b = a + 1, c = R[i + 1] + j, d = c + 1; M.tr(a, b, c); M.tr(b, d, c); } M.normalne(st, ist); }
  {  
    const o = [-.855, .253], kier = -.42; LAN.koniec = [o[0] - cos(kier), o[1] - sin(kier)]; STR.forEach(([n, s]) => { M.kosc('pl' + n, 'og6', [o[0], o[1], s * .012]); const R = [], m = 6; for (let i = 0; i <= 3; i++) { const u = i / 3; R.push(M.p.length / 3); for (let j = 0; j <= m; j++) { const v = j / m, a = mix(.05, 1.28, v), L = (.41 - .15 * abs(v - .62)) * (j % 2 ? 1 : .86) * u + .006, x = o[0] - cos(a) * L * cos(kier) , z = s * (sin(a) * L + .004), y = o[1] - cos(a) * L * sin(kier) + .035 * u * u * sin(a * 2); M.pkt(x, y, z, [.3, .95, 0], i === 3 ? ton('#1c5a72', .8) : mieszK('#2a8c8c', '#b4ecae', prz(.1, .95, u) * (j % 2 ? 1 : .55)), u < .2 ? [['og6', .5], ['pl' + n, .5]] : 'pl' + n); } } M.tusz = true; for (let i = 0; i < 3; i++) for (let j = 0; j < m; j++) { const a = R[i] + j, b = a + 1, c = R[i + 1] + j, d = c + 1; for (const e of [0, 1]) { M.tusz = false; (s > 0) === !!e ? (M.tr(a, b, c), M.tr(b, d, c)) : (M.tr(a, c, b), M.tr(b, c, d)); } } M.tusz = true; }); }
   
  const TU = [el([0, .665, 0], [.096, .085, .122], 'biodra', {k: .07}), el([.006, .775, 0], [.076, .09, .088], [['biodra', .4], ['piers', .6]], {k: .08}), el([.012, .875, 0], [.086, .088, .104], 'piers', {k: .07}), ...para(s => [kap([0, .943, s * .035], [0, .93, s * .1], .043, .04, 'piers', {k: .05})]), kap([0, .955, 0], [.006, 1.04, 0], .036, .034, 'piers', {k: .035})], Ft = pole(TU);
  M.loft(Ft, {srodki: [.615, .65, .7, .755, .81, .865, .915, .95, .972].map(y => [0, y, 0]), n: 12, off: i => [.02, .017, .013, .012, .013, .015, .015, .012, .008][i], kol: (x, y, z, N, i) => ton(LI, [.6, .7, .8, .84, .9, .96, 1, .9, .7][i]), zam: [0, 1], tau: .035});
  const LK = ['#a9bf48', '#86a23c', '#c9d264', '#98b044'], LT = ['#2f9a86', '#58b48c', '#2a8292', '#7cc48a']; [[.95, .87, 9, .088, 0], [.89, .8, 9, .088, .5], [.82, .73, 9, .08, 0], [.75, .64, 10, .088, .5]].forEach(([y0, y1, ile, w, p], r) => { for (let i = 0; i < ile; i++) { const a = (i + p) / ile * TAU, c = cos(a) * .12, q = sin(a) * .14; M.kreska(Ft, [0, .4, .75, 1].map(u => [c, mix(y0, y1, u), q]), u => w * [.55, 1, .78, .06][Math.round(u * 3)], ton((r === 3 ? LT : LK)[(i * 3 + r) % 4], .92 + .14 * (i % 2)), {off: .021 + .003 * (3 - r) + .002 * (i % 2), tau: .05}); } });
  M.tusz = false; for (const [, s] of STR) M.kula([.0, .945, s * .125], [.05, .02, .046], (x, y, z) => ton('#9db544', y > .2 ? 1.05 : .75), [['piers', .4], ['ra' + (s < 0 ? 'L' : 'P'), .6]], {nx: 8, ny: 3, obr: [s * .85, 0, .05]}); M.tusz = true;  
  kwiat(M, 'piers', [.098, .925, 0], [1, .25, 0], .03, '#f6d24a', '#e2932a');
  M.rura([{p: [0, .955, 0], a: .037, b: .037, k: ton(SK, .9), w: 'piers'}, {p: [.003, 1.0, 0], a: .034, b: .034, k: ton(SK, .86), w: [['piers', .5], ['glowa', .5]]}, {p: [.006, 1.06, 0], a: .038, b: .038, k: ton(SK, .8), w: 'glowa'}], 7, {zam: [0, 0]});
   
  const HE = pole([el([.002, 1.184, 0], [.122, .126, .114], 'glowa', {k: .05}), ...para(s => [el([.066, 1.108, s * .05], [.05, .046, .05], 'glowa', {k: .045})]), kap([.03, 1.1, 0], [.066, 1.052, 0], .078, .03, 'glowa', {k: .04})]), ry = [1.024, 1.038, 1.064, 1.095, 1.118, 1.14, 1.175, 1.215, 1.255, 1.297].map(y => [.006 + (y < 1.07 ? .04 : y < 1.1 ? .02 : 0), y, 0]), os = Object.fromEntries(ry.map((_, i) => [i, [0, 1, 0]]));
  M.loft(HE, {srodki: ry, osie: os, n: 12, kat: [PI, TAU], kol: '#ffffff', uv: uvTwarzy({}), W: 'glowa', zam: [0, 0]}); M.loft(HE, {srodki: ry, osie: os, n: 5, kat: [0, PI], kol: '#ffffff', uv: () => [.012, .03], W: 'glowa', zam: [0, 0]});
  M.tusz = false; { const x0 = promien(HE, [0, 1.108, 0], [1, 0, 0]); M.rura([[-.012, .026, .5, .5], [.012, .008, .8, .85], [.03, .002, 1, 1], [.037, .002, .6, .55]].map(([d, y, a, b], i) => ({p: [x0 + d, 1.108 + y + .4 * d, 0], a: .0125 * a, b: .0135 * b, k: i > 1 ? mieszK(SK, '#e08070', .16) : SK, w: 'glowa'})), 6, {zam: [0, 1], kat0: PI / 6}); } M.tusz = true;
   
  const FW = pole([el([.002, 1.184, 0], [.138, .14, .132], 'glowa', {k: .04}), el([-.03, 1.13, 0], [.114, .112, .122], 'glowa', {k: .06})]);
  M.loft(FW, {srodki: [1.045, 1.09, 1.15, 1.21, 1.265, 1.3].map(y => [-.012, y, 0]), n: 12, off: (i, f) => { const q = sin([.72, .4, .1, -.05, -.35, -1.2][i]); return mix(-.05, 0, prz(q - .3, q, sin(f))); }, kol: (x, y) => mieszK(wc, WL, prz(1.05, 1.24, y)), W: 'glowa'});
  M.loft(FW, {srodki: [1.225, 1.265, 1.312].map(y => [-.012, y, 0]), n: 11, kol: (x, y, z, n) => mieszK(WL, wj, prz(.4, 1, n[1]) * .5), off: .002, W: 'glowa', zam: [0, 1]});
  const lan = (n, P) => { LAN[n] = P.map((p, i) => { M.kosc(n + i, i ? n + (i - 1) : 'glowa', p); return {b: K[n + i], z: new Spr(62 * .72 ** i, 6.4 * .86 ** i), x: new Spr(62 * .72 ** i, 6.4 * .86 ** i)}; }); }; lan('wt', [[-.115, 1.08, 0], [-.145, .95, 0], [-.155, .81, 0], [-.16, .68, 0]]); for (const [n, s] of STR) lan('w' + n, [[.045, 1.075, s * .13], [.078, .94, s * .128], [.09, .8, s * .112], [.095, .68, s * .1]]);
  const wag = n => p => { const t = kl((1.075 - p[1]) / .132, 0, 3.49); if (p[1] > 1.075) return 'glowa'; const i = t | 0, f = t - i; return i > 2 || f < .5 ? [[n + i, .5 + f], [i ? n + (i - 1) : 'glowa', .5 - f]] : [[n + i, 1.5 - f], [n + (i + 1), f - .5]]; }, I = (L, u) => { const q = u * (L.length - 1), i = min(L.length - 2, q | 0); return mix(L[i], L[i + 1], q - i); };
  const kosm = (P, sz, gr, W, n = 5, k0 = wc, k1 = wj) => M.pukiel(P, {szer: u => sz * I([.62, 1, 1.05, .95, .62, .05], u), gr: u => gr * I([.8, 1.1, 1.1, 1, .7, .12], u), k0, k1, W: u => { const q = W(P[Math.round(u * (P.length - 1))]); return q; }, n, kr: 1.3});
  const kula = (x, z, r) => [x - .008, 1.178 + sqrt(max(0, r * r - x * x - z * z)), z]; M.tusz = false; bezOdb(() => { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const u = i / 5, x = mix(.108, -.11, u), p = t => { const z = mix(.004, s * .138, t), xx = x * (1 - .14 * t), m = sqrt(max(1e-4, xx * xx + z * z)), k = min(1, .1385 / m); return kula(xx * k, z * k, .147 + .003 * (i % 2)); }; kosm([p(0), p(.36), p(.72), p(1)], .031, .009, () => 'glowa', 4, i % 3 ? WL : wc, i % 2 ? mieszK(WL, wj, .6) : WL); } }); M.tusz = true;
   
  const fala = (P, f, s = 1) => P.map(([x, y, z], i) => { const g = prz(1.14, .78, y) * .038 * s; return [x + g * sin(y * 12.5 + f), y, z + g * 1.1 * cos(y * 10.5 + f * 1.7)]; });
   
  for (let i = 0; i < 9; i++) { const a = PI * (.02 + .96 * i / 8), c = cos(a), q = sin(a), wew = i % 3 === 1, r = wew ? .88 : 1 + .05 * (i % 2), ro = 1 + .28 * (i % 2), f = () => kosm(fala([[-.012 - q * .1, 1.262, c * .106], [-.012 - q * .15 * r, 1.1, c * .15 * r], [-.014 - q * .165 * r, .94, c * .165 * r], [-.024 - q * .18 * r, .8, c * .175 * r], [-.036 - q * .22 * r, .69, c * .2 * ro], [-.05 - q * .3, .6 - .03 * (i % 3), c * .27 * ro]], i * 1.9, wew ? .7 : 1), .041 - .006 * (i % 3), .02, wag('wt'), 4, wew ? wc : WL, i % 3 === 2 ? wJ : wew ? WL : wj); wew ? bezOdb(f) : f(); }
   
  for (const [dx, dz, l, sz, f] of [[.0, .012, .6, .027, 0], [-.034, .034, .63, .025, 2], [.016, -.02, .73, .017, 4]]) { const w = () => kosm(fala([[.05 + dx * .5, 1.268, .082 + dz * .3], [.066 + dx * 1.3, 1.17, .13 + dz * .6], [.08 + dx, 1.0, .138 + dz], [.108 + dx, .86, .118 + dz], [.118 + dx, .74, .116 + dz * 1.6], [.13 + dx, l, .12 + dz * 2.6]], f, .8), sz, .017, wag('wP'), 5, dx < 0 ? wc : WL, dx > 0 ? wJ : dx < 0 ? WL : wj); dx < 0 ? bezOdb(w) : w(); }
  for (const [dx, dz, l, sz, f] of [[0, 0, .62, .03, 1.3], [-.045, .012, .66, .028, 3.3]]) kosm(fala([[.045 + dx, 1.266, -.084], [.045 + dx * 1.2, 1.17, -.136 - dz], [-.02 + dx, 1.05, -.168 - dz], [-.085 + dx * .7, .92, -.19 - dz], [-.12 + dx * .5, .78, -.2 - dz * 2], [-.15, l, -.26 - dz * 4]], f, .9), sz, .018, wag('wt'), 5, dx < 0 ? wc : WL, dx < 0 ? wj : wJ);
  kwiat(M, 'glowa', [.07, 1.226, -.133], [.8, .3, -.55], .05, '#f6d24a', '#e2932a', 7);  
  for (let i = 0; i < 6; i++) { const a = PI * (.06 + .88 * i / 5), c = cos(a), q = sin(a); M.wstega(fala([[-.012 - q * .168, 1.04, c * .168], [-.018 - q * .182, .88, c * .172], [-.026 - q * .2, .74, c * .176], [-.04 - q * .27, .625, c * .215], [-.05 - q * .36, .6, c * .26]], i * 2.3 + 1), {szer: u => .07 * (.8 + .4 * sin(PI * u)), k0: WL, k1: wj, W: u => wag('wt')([0, mix(1.04, .6, u)]), bok: [-c, 0, q], N: [-q, .3, c], pasm: 3}); }
  M.wst || M.wst++;
   
  for (const [n, s] of STR) {
    const a = RA(s), b = LO(s), c = NA(s), m = (p, q, t) => p.map((v, i) => mix(v, q[i], t)), L = hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2]), d = c.map((v, i) => (v - b[i]) / L), R = (u, v, w) => [c[0] + d[0] * u + v, c[1] + d[1] * u - .3 * w, c[2] + d[2] * u - s * .954 * w], bk = [0, -.3, -s * .954];
    M.rura([{p: [0, .945, s * .085], a: .036, b: .038, k: SK, w: 'piers'}, {p: [0, .937, s * .115], a: .038, b: .038, k: SK, w: [['piers', .4], ['ra' + n, .6]]}, {p: m(a, b, .4), a: .031, b: .032, k: SK, w: 'ra' + n}, {p: b, a: .027, b: .028, k: SK, w: [['ra' + n, .5], ['pr' + n, .5]]}, {p: m(b, c, .35), a: .027, b: .028, k: SK, w: 'pr' + n}, {p: m(b, c, .95), a: .019, b: .02, k: SK, w: [['pr' + n, .7], ['dl' + n, .3]]}], 7, {zam: [0, 0]});
    M.rura([[-.012, .018, .017], [.02, .03, .02], [.055, .032, .018], [.075, .026, .014]].map(([u, w, g]) => ({p: R(u, .002, 0), a: g, b: w, k: SK, w: 'dl' + n, bok: bk, os: d})), 6, {zam: [0, 1]}); for (const [v, l] of [[-.018, .95], [.004, 1.05], [.025, .92]]) M.rura([[.07, 1], [.07 + .045 * l, .92], [.07 + .078 * l, .55]].map(([u, q], i) => ({p: R(u, v * (1 + i * .16), .004 * i), a: .0105 * q, b: .0115 * q, k: ton(SK, 1 + .03 * i), w: 'dl' + n, bok: bk})), 4, {zam: [0, 1]}); M.rura([[.012, .022, 1], [.04, .046, .95], [.066, .056, .5]].map(([u, v, q]) => ({p: R(u, v, .01), a: .0115 * q, b: .0115 * q, k: SK, w: 'dl' + n})), 4, {zam: [0, 1]});
    M.rura([{p: m(b, c, .78), a: .026, b: .027, k: '#e8c79a', w: 'pr' + n}, {p: m(b, c, .9), a: .025, b: .026, k: '#c98f6a', w: 'pr' + n}], 7, {zam: [0, 0]});  
  }
  { const c = NA(1); M.kosc('grz', 'dlP', [c[0] + .05, c[1] - .075, c[2] + .02]); bezOdb(() => grzebien(M, 'grz', [c[0] + .05, c[1] - .075, c[2] + .02], [0, 1, 0], [0, 0, 1], [1, 0, 0], .068)); }  
  M.tusz = false; { const K2 = ['#fbf3dc', '#f6d24a', '#ef8a7a', '#fbf3dc', '#8fb6ea', '#f6d24a', '#fbf3dc', '#ef8a7a', '#f6d24a']; M.rura(Array.from({length: 11}, (_, i) => { const a = i / 10 * TAU; return {p: [-.012 + cos(a) * .148, 1.272 + .024 * -cos(a), sin(a) * .144], a: .015, b: .013, k: i % 2 ? '#4b8c4a' : '#6aab62', w: 'wianek', bok: [0, 1, 0]}; }), 5, {zam: [0, 0]}); bezOdb(() => K2.forEach((k, i) => { const a = i / 9 * TAU + .2, d = [cos(a), .55, sin(a)]; kwiat(M, 'wianek', [-.012 + cos(a) * .156, 1.284 - .024 * cos(a), sin(a) * .152], d, i % 2 ? .034 : .042, k, k === '#f6d24a' ? '#c9782a' : '#f3b52c'); })); } M.tusz = true;
  for (let i = 0; i < M.u.length; i += 2) if (!M.u[i] && !M.u[i + 1]) { M.u[i] = BIALE[0]; M.u[i + 1] = BIALE[1]; }
   
  const io = []; for (let i = 0; i < M.i.length; i += 3) { const T3 = [M.i[i], M.i[i + 1], M.i[i + 2]]; if (T3.every(v => M.p[v * 3 + 1] < .6 || M.wl[v * 3 + 2])) continue; if (M.fi[i / 3] || BO.some(([a, b]) => i >= a && i < b)) continue; io.push(...T3); }
  const grupa = new T.Group(), ciag = new T.Group(), uNix = {value: new T.Vector2(0, 0)}; grupa.name = 'nixe'; grupa.add(ciag); ciag.scale.setScalar(SKALA); ciag.rotation.order = 'YZX'; const siatka = M.gotowe({nazwa: 'nixe', kontur: kontur ? .011 : 0, rim: .6, skala: 1.6, mapa: tw.tex, cien: false}); luski(siatka.material); swiecenie(siatka.material, uNix); ciag.add(siatka);
  const geoOdb = new T.BufferGeometry(); for (const a of ['position', 'color', 'uv', 'skinIndex', 'skinWeight']) geoOdb.setAttribute(a, siatka.geometry.attributes[a]); geoOdb.setIndex(io); geoOdb.boundingSphere = siatka.geometry.boundingSphere;
  siatka.frustumCulled = false; if (M.kontur) M.kontur.frustumCulled = false;  

   
  const KO = {}; for (const [n] of STR) { const v = (a, b) => { a = M.R.get(a + n); b = M.R.get(b + n); return new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]); }; KO[n] = {r1: v('ra', 'pr'), r2: v('pr', 'dl'), p: new T.Vector3(-1, 0, 0)}; KO[n].L1 = KO[n].r1.length(); KO[n].L2 = KO[n].r2.length(); }
  const c1 = new T.Vector3(), c2 = new T.Vector3(), q1 = new T.Quaternion(), mP = new T.Matrix4(), mL = new T.Matrix4(), E = new T.Euler(), sG = [new Spr(70, 12), new Spr(70, 12), new Spr(70, 12)], sT = [new Spr(60, 11), new Spr(60, 11)], H = {L: [.18, .66, -.22], P: [.18, .66, .22]}, st = {wyn: 0, wia: 0, grz: 1, bok: 0, stul: 0};
  let t = 0, mrug = 2, mr = 0, cW = [0, 0], wz = [0, 0], tW = 1, y0 = 0, vy = 0, p0 = 0, vp = 0;
  const POZY = {  
    spoczynek: () => [[.16, .67, -.3], [.16, .67, .3], .02, [0, 0, 0]],
    czesze: () => { const u = t * .42 % 1, g = u < .72 ? gl(u / .72) : 1 - gl((u - .72) / .28), od = u < .72 ? 0 : .06 * sin((u - .72) / .28 * PI); return [[.16, .68, -.29], [.06 + od + .05 * g, mix(1.1, .78, g), mix(.262, .215, g) + od], .04, [.2, -.18, .1]]; },
    spiewa: () => [[.15 + .02 * sin(t * 1.3), .84 + .05 * sin(t * 1.1), -.35 - .04 * sin(t * .9)], [.15 + .02 * sin(t * 1.2 + 1), .85 + .05 * sin(t + 2), .35 + .04 * sin(t * .8)], -.05, [sin(t * .8) * .12, sin(t * .5) * .16, -.12]],
    slucha: () => [[.16, .67, -.3], [.05, 1.12, .2], .05, [.24, .3, -.02]],
    probuje1: () => [[.17, .7, -.24], [.25, .8 + .012 * sin(t * 12), .02 + .19 * sin(t * 3.4)], .1, [-.08 + .06 * sin(t * 3.4), 0, .16]],  
    probuje2: () => [[.1, .98 + .035 * sin(t * 26), -.27], [.1, .98 + .035 * sin(t * 26 + 1), .27], .02, [.05 * sin(t * 5), 0, .02]],  
    probuje3: () => [[.17, .9 + .01 * sin(t * 3), -.05], [.17, .9 + .01 * sin(t * 3 + 1), .05], .13, [-.1, 0, .12]],  
    myje: () => { const u = t * .9 % 1, g = u < .45 ? gl(u / .45) : u < .75 ? 1 : 1 - gl((u - .75) / .25), y = mix(.69, 1.09, g), x = mix(.24, .185, g), z = mix(.09, .135, g) + .014 * sin(t * 15) * g; return [[x, y, -z], [x, y, z], mix(.16, .06, g), [0, 0, mix(.2, .1, g)]]; },
    cieszy: () => [[.08, 1.24 + .05 * sin(t * 8), -.27], [.08, 1.24 + .05 * sin(t * 8 + 1), .27], -.08, [sin(t * 4) * .1, 0, -.14]],
    macha: () => [[.16, .67, -.3], [.07, 1.22, .26 + .07 * sin(t * 6.5)], -.02, [.12, .05, -.04]],
    daje: () => [[.16, .67, -.3], [.33, .82, .15], .14, [.08, 0, .1]],
    nurek: () => { const u = gl((tN - .12) / .4), z = mix(.4, .055, gl((tN - .4) / .3)); return [[.0, mix(.86, 1.3, u), -z], [.0, mix(.86, 1.3, u), z], .06, [0, 0, .12 * u]]; }};  
   
  const OGK = LAN.og, OP = OGK.map((_, i) => M.R.get('og' + i)), mB = new T.Matrix4(), eX = new T.Vector3(), eY = new T.Vector3(), eZ = new T.Vector3(), qT = new T.Quaternion(), qR = new T.Quaternion(), qL = new T.Quaternion(), dK = new T.Vector3(), wK = new T.Vector3();
  const osie = (d, w, q) => { eX.copy(d).normalize(); eZ.copy(w).addScaledVector(eX, -w.dot(eX)).normalize(); eY.crossVectors(eZ, eX); return q.setFromRotationMatrix(mB.makeBasis(eX, eY, eZ)); };
  const OQ = OP.map((p, i) => { const n = OP[i + 1] || LAN.koniec; return osie(dK.set(n[0] - p[0], n[1] - p[1], 0), wK.set(0, 0, 1), new T.Quaternion()).invert(); });
   
  function krzywa(f, moc) { if (moc < .002) return; qR.copy(ciag.quaternion).multiply(K.biodra.quaternion).invert(); OGK.forEach((b, i) => { f(i, dK, wK); osie(dK, wK, qT).multiply(OQ[i]); qL.copy(qR).multiply(qT); b.quaternion.slerp(qL, moc); qR.copy(qT).invert(); }); }
  const BOK = [-.62, -.12, .42, .78, 1.02, 1.2, 1.36], NURKUJE = 3.7; let tN = 0;
  const N = {grupa, siatka, kontur: M.kontur, geoOdb, twarz: tw, model: M, trojkaty: M.trojkaty, trojkatyKonturu: M.kontur ? M.kontur.geometry.index.count / 3 : 0, trojkatyOdbicia: io.length / 3, szkielet: M.szkielet, stan: st,
     
    dlon(v) { return K.dlP.getWorldPosition(v); },
    zniszcz() { M.zniszcz(); geoOdb.dispose(); tw.tex.dispose(); },
     
    nos(v) { return K.glowa.localToWorld(v.set(.185, .112, 0)); }, pletwa(v) { return K.og6.localToWorld(v.set(-.2, .09, 0)); }, NURKUJE,
     
    update(dt, s) {
      dt = min(dt, .1); t += dt; const q = s.spok ? .3 : 1, og = s.ogon ?? null, nu = s.nurek ?? null, skok = nu !== null || og !== null, a = 1 - exp(-dt * (nu !== null ? 13 : 6)); let y = 0, pit = 0, obr = 0, pion = 0; tN = nu !== null ? nu * NURKUJE : 0;
      if (nu !== null) {  
        obr = 1.75 * gl(tN / .5); pit = -2.95 * gl((tN - .42) / .85); pion = gl((tN - .8) / .55); y = -.1 * sin(PI * min(1, tN / .4)) + .42 * sin(PI * kl((tN - .34) / .8, 0, 1)) - .24 * gl((tN - .8) / .5) - 1.55 * gl((tN - 2.75) / .85);
      } else if (og !== null) { pit = -2.95; pion = 1; y = -.24 - 1.4 * (1 - gl(og / .2)) - 1.4 * gl((og - .8) / .2); } else y = -(1 - s.wyn) * .78 + (sin(t * 1.15) * .012 + sin(t * .7 + 1) * .007) * q * s.wyn;
      { const px = 0, py = LINIA - .08, c = cos(pit), z = sin(pit), rx = px * c - py * z, ry = px * z + py * c; ciag.rotation.set(0, obr, pit); if (skok) ciag.position.set(-rx * cos(obr) * SKALA, (y - .08 - ry) * SKALA, rx * sin(obr) * SKALA); else ciag.position.set(0, (y - LINIA) * SKALA, 0); }
      const vyN = dt > 0 ? (y - y0) / dt : 0; vy = dogon(vy, vyN, 9, dt); y0 = y; const vpN = dt > 0 ? (pit - p0) / dt : 0; vp = dogon(vp, vpN, 9, dt); p0 = pit;
      const [hl, hp, poch, gw] = (nu !== null ? POZY.nurek : POZY[s.poza] || POZY.spoczynek)(); for (const [k, h] of [['L', hl], ['P', hp]]) for (let i = 0; i < 3; i++) H[k][i] += (h[i] - H[k][i]) * a;
      K.biodra.rotation.set(sin(t * .9) * .03 * q, sin(t * .6) * .05 * q, sT[0].krok(-poch * .4, dt), 'YXZ'); K.piers.rotation.set(sin(t * .9 + .5) * .035 * q, sin(t * .6 + .4) * .05 * q, sT[1].krok(-poch * .7, dt) + sin(t * 1.6) * .012 * q, 'YXZ');
      const mo = s.mowi || 0; K.glowa.rotation.set(sG[0].krok(gw[0], dt), sG[1].krok(gw[1] + sin(t * .45) * .06 * q, dt), sG[2].krok(-gw[2], dt) + mo * sin(t * 9) * .02, 'YXZ');
      K.biodra.updateMatrix(); K.piers.updateMatrix(); mP.multiplyMatrices(K.biodra.matrix, K.piers.matrix); mL.copy(mP).invert(); q1.setFromRotationMatrix(mP).invert();
      for (const [n, sg] of STR) { c1.set(...H[n]).applyMatrix4(mL); c2.set(-.55, -.55, sg * .9).applyQuaternion(q1); konczyna(K['ra' + n], K['pr' + n], KO[n], c1, c2); const pod = prz(.66, .8, H[n][1]); K['dl' + n].rotation.set(0, 0, mix(1.0, .25, pod) + (n === 'P' && s.poza === 'macha' ? sin(t * 6.5 - .7) * .3 : 0)); }
       
      const mc = (.34 + .5 * abs(vy)) * (s.spok ? .4 : 1), w = 1.9; OGK.forEach((b, i) => { b.rotation.set(0, sin(t * w * .55 - i * .6) * mc * .07, sin(t * w - i * .75) * mc * (.05 + .035 * i) + .03); });
      st.stul = dogon(st.stul, s.stul || 0, 7, dt); st.bok = dogon(st.bok, skok ? 0 : (s.bok || 0) * prz(.6, .95, s.wyn), skok ? 9 : 2.2, dt); const kla = s.klap ? sin(PI * min(1, s.klap * 1.25)) ** 2 : 0;
      if (pion) krzywa((i, d, e) => { const u = i / 6, m = (nu !== null ? prz(1.35, 1.6, tN) : prz(.2, .3, og) * (1 - prz(.75, .85, og))), k = .16 * sin(PI * u) + m * (s.spok ? .1 : .34) * u * sin(t * (nu !== null ? 7 : 3.4) - i * .42); d.set(-.18 * (1 - u), cos(k), sin(k)); e.set(0, -sin(k), cos(k)); }, pion);
      else if (st.bok > .002) krzywa((i, d, e) => { const k = BOK[i] - (1 - st.bok) * (.5 + .3 * i) - st.stul * .09 * i - kla * [0, .1, .28, .5, .8, 1.15, 1.5][i] + sin(t * 1.5 - i * .5) * (.02 + .028 * i) * q; d.set(-.28 + .05 * i, sin(k), -cos(k)); const r = PI * prz(.5, 4.6, i), c = cos(r), o = sin(r); e.set(o, -cos(k) * c, -sin(k) * c); }, prz(0, .4, st.bok));  
      const plywa = 1 - max(pion, st.bok); for (const [n, sg] of STR) K['pl' + n].rotation.set(sg * (.16 + sin(t * w - 5.6) * mc * .3) * mix(.35, 1, plywa), sg * (sin(t * .8 + 1) * .07 * q - st.stul * .5), sin(t * w - 6) * mc * .45 * mix(.4, 1, plywa)); uNix.value.set(s.noc || 0, grupa.position.y);
       
      const wis = -(K.biodra.rotation.z + K.piers.rotation.z + K.glowa.rotation.z) + (skok ? .35 : 0), bok = -(K.glowa.rotation.x + K.piers.rotation.x + K.biodra.rotation.x); for (const n of ['wt', 'wL', 'wP']) LAN[n].forEach((k, i) => { const f = n === 'wt' ? 0 : n === 'wL' ? 1.4 : 2.6, c = i ? .22 : .72; k.b.rotation.z = k.z.krok(wis * c + vy * -.16 * (n === 'wt' ? 1 : -.5) + sin(t * 1.25 - i * .8 + f) * .035 * (1 + i * .5) * q, dt); k.b.rotation.x = k.x.krok(bok * c + sin(t * 1.05 - i * .7 + f) * .04 * (1 + i * .4) * q + (n === 'wP' && s.poza === 'czesze' ? .05 * sin(t * 2.6) : 0), dt); });
      st.wia = dogon(st.wia, s.wianek ? 1 : 0, 5, dt); K.wianek.scale.setScalar(max(.001, st.wia)); st.grz = dogon(st.grz, s.grzebien ? 1 : 0, 9, dt); K.grz.scale.setScalar(max(.001, st.grz)); if (st.grz > .02) { qL.copy(K.biodra.quaternion).multiply(K.piers.quaternion).multiply(K.raP.quaternion).multiply(K.prP.quaternion).multiply(K.dlP.quaternion).invert(); K.grz.quaternion.copy(qL).multiply(qT.setFromAxisAngle(eX.set(1, 0, 0), .35)); K.grz.position.set(.055, .035, -.052).applyQuaternion(qL); }  
      if ((mrug -= dt) < 0) { mrug = 1.6 + Math.random() * 2.8; mr = 1; } mr = max(0, mr - dt * 7); if ((tW -= dt) < 0) { tW = .8 + Math.random() * 1.8; cW = Math.random() < .55 ? [0, 0] : [(Math.random() - .5) * 1.2, (Math.random() - .5) * .5]; } const gz = s.patrz || cW; wz = [dogon(wz[0], gz[0], 14, dt), dogon(wz[1], gz[1], 14, dt)]; tw.rysuj(s.mina || 'spokoj', max(sin(PI * mr) ** .7 || 0, s.oczyZamk || 0), wz, mo ? max(.05, (.5 + .5 * sin(t * (s.wolno ? 3.2 : 19))) * mo) : 0); return N;
    }};
  N.update(0, {wyn: 0}); return N;
}
